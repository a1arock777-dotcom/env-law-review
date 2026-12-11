"""고시·규정(행정규칙)의 별표를 법제처 일반 페이지에서 받아 web/admByl.js 로 만든다.
사용: node admlist.js 후 python -X utf8 -I refresh_adm.py (tools 에서)"""
import urllib.request,urllib.parse,re,json,time,html,os,datetime
import pymupdf
HERE=os.path.dirname(os.path.abspath(__file__)); WEB=os.path.join(HERE,'..','web'); CAP=45000
S=json.load(open(os.path.join(HERE,'adm-refs.json'),encoding='utf-8'))
need={}
for k in S:
    n,t,no=k.split('|')
    if t=='byl' and not n.endswith('시행령') and not n.endswith('시행규칙'): need.setdefault(n.replace('ㆍ','·'),set()).add(no)
def get(u,raw=False):
    for i in range(3):
        try:
            b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=120).read()
            return b if raw else b.decode('utf-8','replace')
        except Exception as e: err=e; time.sleep(2)
    raise err
def page_text(p):
    out=[]
    for b in p.get_text('rawdict')['blocks']:
        for l in b.get('lines',[]):
            s='';prev=None
            for sp in l['spans']:
                for ch in sp['chars']:
                    if prev is not None and ch['bbox'][0]-prev['bbox'][2]>0.18*sp['size'] and ch['c']!=' ' and prev['c']!=' ': s+=' '
                    s+=ch['c'];prev=ch
            out.append(s)
    return '\n'.join(out)
res={};fail=[]
for n,nos in sorted(need.items()):
    seq=None
    for cand in (n,n.replace('·','ㆍ')):
        sh=get('https://www.law.go.kr/'+urllib.parse.quote('행정규칙/'+cand))
        m=re.search(r'admRulSeq:"(\d+)"',sh)
        if m and cand in re.sub(r'\s+',' ',html.unescape(sh)): seq=m.group(1); break
    if not seq: fail.append(f'고시 못 찾음: {n}'); continue
    h=get('https://www.law.go.kr/LSW/admRulInfoR.do?admRulSeq='+seq)
    items={}
    for u in dict.fromkeys(re.findall(r'flDownload\.do\?[^"]*',h)):
        u=u.replace('&amp;','&'); fm=re.search(r'flNm=([^&]*)',u)
        if not fm: continue
        nm=urllib.parse.unquote_plus(fm.group(1))
        mm=re.match(r'\[(별표 ?\d+(?:의\d+|-\d+)?)\]\s*(.*)',nm)
        if mm: items.setdefault(mm.group(1).replace(' ',''),[mm.group(2),[]])[1].append(u)
    for k,(t,us) in list(items.items()):
        pdf=None
        for u in us:
            try:
                bt=get('https://www.law.go.kr/LSW/'+u,True)
                if bt[:4]==b'%PDF': pdf=bt; break
            except Exception: pass
        items[k]=(t,pdf)
    ef=re.search(r'시행\s*(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})',re.sub(r'<[^>]+>',' ',h))
    efs='%s%02d%02d'%(ef.group(1),int(ef.group(2)),int(ef.group(3))) if ef else datetime.date.today().strftime('%Y%m%d')
    res[n]={'ef':efs,'a':{}}
    for no in sorted(nos):
        key=no.replace(' ','')
        if key not in items: fail.append(f'별표 없음: {n} {no} (페이지에 있는 별표: {sorted(items)})'); continue
        title,pdf=items[key]
        if not pdf: fail.append(f'PDF 없음: {n} {no}'); continue
        try:
            d=pymupdf.open(stream=pdf,filetype='pdf')
            txt=re.sub(r'\n{3,}','\n\n','\n'.join(page_text(p) for p in d)).strip()
        except Exception as e: fail.append(f'PDF 실패: {n} {no} ({e})'); continue
        res[n]['a'][no]={'t':title,'x':txt[:CAP],'cut':len(txt)>CAP}
    print(n,efs,len(res[n]['a']),flush=True)
open(os.path.join(WEB,'admByl.js'),'w',encoding='utf-8').write('window.ENVLAW_ADMBYL='+json.dumps(res,ensure_ascii=False,separators=(',',':'))+';')
open(os.path.join(HERE,'adm-report.txt'),'w',encoding='utf-8').write('\n'.join(fail) or '모두 받음')
print('실패',len(fail)); print('\n'.join(fail))
