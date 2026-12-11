"""법제처 조문·별표 스냅샷을 새로 만든다.
사용: python -X utf8 -I refresh_snapshots.py   (env-law-review/tools 에서)
결과: web/lawtext.js, web/bylS.js 를 덮어쓰고, 바뀐 조문·별표를 snapshot-report.txt 에 적는다.
개정이 없으면 '변경 없음'으로 끝난다. 이전 파일은 tools/backup/ 에 보관한다."""
import urllib.request,urllib.parse,re,json,time,html,os,shutil,subprocess,datetime,sys
from bs4 import BeautifulSoup
import pymupdf
HERE=os.path.dirname(os.path.abspath(__file__)); WEB=os.path.join(HERE,'..','web')
TODAY=datetime.date.today().isoformat(); CAP=45000
subprocess.run(['node',os.path.join(HERE,'extract-refs.js'),HERE],check=True)
JO=json.load(open(os.path.join(HERE,'refs-jo.json'),encoding='utf-8'))
BYL=json.load(open(os.path.join(HERE,'refs-byl.json'),encoding='utf-8'))
def get(u,raw=False):
    for k in range(3):
        try:
            r=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'})
            b=urllib.request.urlopen(r,timeout=120).read()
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
def load_js(name,var):
    p=os.path.join(WEB,name)
    if not os.path.exists(p): return {}
    t=open(p,encoding='utf-8').read(); i=t.index(var+'=')+len(var)+1
    return json.loads(t[i:t.rindex(';')])
oldT=load_js('lawtext.js','window.ENVLAW_LAWTEXT'); oldB=load_js('bylS.js','window.ENVLAW_BYL')
newT={};newB={};rep=[];fail=[]
for n in sorted(set(JO)|set(BYL)):
    try:
        sh=get('https://www.law.go.kr/'+urllib.parse.quote('법령/'+n))
        seq=re.findall(r"lsiSeq\s*:\s*'(\d+)'",sh)[0]; ef=re.findall(r"efYd\s*:\s*'(\d+)'",sh)[0]
        h=get(f'https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq={seq}&chrClsCd=010202&urlMode=lsInfoR&efYd={ef}')
    except Exception as e:
        fail.append(f'법령 조회 실패: {n} ({e})'); continue
    soup=BeautifulSoup(h,'html.parser'); arts={}
    for d in soup.select('div.lawcon'):
        ps=d.find_all('p',recursive=False) or d.find_all('p')
        lab=ps[0].find('label') if ps else None
        if not lab: continue
        m=re.match(r'\s*(제\d+조(?:의\d+)?)',lab.get_text())
        if not m: continue
        lines=[re.sub(r'\s+',' ',p.get_text()).strip() for p in ps]
        arts.setdefault(m.group(1),'\n'.join(x for x in lines if x))
    if n in JO:
        newT[n]={'ef':ef,'a':{}}
        for j in JO[n]:
            if j.startswith('별표'): continue
            if j in arts: newT[n]['a'][j]=arts[j]
            else: fail.append(f'조문 없음: {n} {j}')
    if n in BYL:
        items={}
        for m in re.finditer(r'\[(별표 ?\d+(?:의\d+)?)\]\s*([^<]*?)\s*</a>\s*<a href="(flDownload\.do\?[^"]*?)"[^>]*>\s*<img alt="HWP.*?</a>\s*<a href="(flDownload[^"]*)"',h,re.S):
            items.setdefault(m.group(1).replace(' ',''),(html.unescape(m.group(2)),m.group(4).replace('&amp;','&')))
        newB[n]={'ef':ef,'a':{}}
        for no in BYL[n]:
            key=no.replace(' ','')
            if key not in items: fail.append(f'별표 없음: {n} {no}'); continue
            title,u=items[key]
            try:
                d=pymupdf.open(stream=get('https://www.law.go.kr/LSW/'+u,True),filetype='pdf')
                txt=re.sub(r'\n{3,}','\n\n','\n'.join(page_text(p) for p in d)).strip()
            except Exception as e:
                fail.append(f'별표 PDF 실패: {n} {no} ({e})'); continue
            cut=len(txt)>CAP
            newB[n]['a'][no]={'t':title,'x':txt[:CAP],'cut':cut}
    print(n,ef,flush=True)
# 차이 보고
def norm(t): return re.sub(r'\s+','',t)
for n,v in newT.items():
    for j,t in v['a'].items():
        o=oldT.get(n,{}).get('a',{}).get(j)
        if o is None: rep.append(f'[조문 새로 추가] {n} {j}')
        elif norm(o)!=norm(t): rep.append(f'[조문 내용 변경] {n} {j} (시행 {oldT.get(n,{}).get("ef")} → {v["ef"]})')
for n,v in newB.items():
    for no,a in v['a'].items():
        o=oldB.get(n,{}).get('a',{}).get(no)
        if o is None: rep.append(f'[별표 새로 추가] {n} {no}')
        elif norm(o['x'])!=norm(a['x']): rep.append(f'[별표 내용 변경] {n} {no}')
for n in oldT:
    for j in oldT[n]['a']:
        if j not in newT.get(n,{}).get('a',{}): rep.append(f'[조문 빠짐] {n} {j}')
bk=os.path.join(HERE,'backup',TODAY); os.makedirs(bk,exist_ok=True)
for f in ('lawtext.js','bylS.js'):
    if os.path.exists(os.path.join(WEB,f)): shutil.copy(os.path.join(WEB,f),bk)
fatal=[f for f in fail if '실패' in f]
if len(fatal)>5: print('실패가 너무 많아 덮어쓰지 않습니다'); rep.append('덮어쓰기 중단')
else:
    open(os.path.join(WEB,'lawtext.js'),'w',encoding='utf-8').write(f'/* 법제처 국가법령정보센터 조문 스냅샷(조회일 {TODAY}). 법령이 개정되면 달라질 수 있습니다. */\nwindow.ENVLAW_LAWTEXT='+json.dumps(newT,ensure_ascii=False,separators=(',',':'))+';\n')
    open(os.path.join(WEB,'bylS.js'),'w',encoding='utf-8').write(f'/* 법제처 국가법령정보센터 별표 스냅샷(조회일 {TODAY}, PDF에서 추출한 글이라 표 모양이 다를 수 있음). */\nwindow.ENVLAW_BYL='+json.dumps(newB,ensure_ascii=False,separators=(',',':'))+';\n')
r=[f'스냅샷 갱신 {TODAY}', f'조문 {sum(len(v["a"]) for v in newT.values())}개, 별표 {sum(len(v["a"]) for v in newB.values())}개', '']
r+= (rep or ['변경 없음'])
if fail: r+=['','확인 필요:']+fail
open(os.path.join(HERE,'snapshot-report.txt'),'w',encoding='utf-8').write('\n'.join(r)+'\n')
print('\n'.join(r))
