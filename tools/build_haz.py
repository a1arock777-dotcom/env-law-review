"""유해화학물질 지정 목록을 법제처 첨부파일에서 받아 web/data-haz.js 를 만든다.
사용: python -X utf8 -I build_haz.py  (tools 에서). 고시가 개정되면 아래 첨부파일 번호를 바꿔야 한다."""
import urllib.request,io,re,json,os,datetime
import openpyxl,pymupdf
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'..','web','data-haz.js')
LISTS=[('2026-07-01','화학물질안전원고시 제2026-5호','2100000276378',162837753),
       ('2026-12-19','화학물질안전원고시 개정본(2026-09-18 공포)','2100000285142',169398093)]
BAN=('2026-01-01','기후에너지환경부고시 제2025-28호 「제한물질·금지물질의 지정」','2100000268296',158305557)
CAS=re.compile(r'(?<!\d)(\d{2,7})-(\d\d)-(\d)(?!\d)')
def get(i):
    return urllib.request.urlopen(urllib.request.Request('https://www.law.go.kr/LSW/flDownload.do?flSeq=%d'%i,headers={'User-Agent':'Mozilla/5.0'}),timeout=180).read()
def cas(s): return ['-'.join(m) for m in CAS.findall(s)]
def lst(fid):
    ws=openpyxl.load_workbook(io.BytesIO(get(fid)),read_only=True,data_only=True).worksheets[0]
    rows=[[('' if c is None else str(c).strip()) for c in r] for r in ws.iter_rows(values_only=True)][4:]
    out=[];last=None;parent=None
    for r in rows:
        if not any(r): continue
        rid=r[0] or (last or '')
        th=[x.split('\n')[0] if x not in ('','-') else '' for x in r[5:8]]
        if r[0]: last=r[0]; parent=None
        if not any(th) and parent and not r[0]: th=parent
        if any(th): parent=th
        out.append([rid,r[2],r[3],cas(r[4])]+th)
    return out
def ban():
    d=pymupdf.open(stream=get(BAN[3]),filetype='pdf')
    full='\n'.join(p.get_text() for i,p in enumerate(d) if i>=11)
    full=re.sub(r'(\d)-\s*\n\s*(\d)',r'\1-\2',full)
    marks=[(m.start(),m.group(1)) for m in re.finditer(r'\[별표\s*(\d)\]',full)]
    items={}
    for k,(s,n) in enumerate(marks):
        if n=='1': continue
        seg=full[s:marks[k+1][0] if k+1<len(marks) else len(full)]
        ids=[(m.start(),m.group(1)) for m in re.finditer(r'(?m)^\s*(\d\d-[345]-\d+(?:-\d+)?)\s*$',seg)]
        for j,(p,i) in enumerate(ids):
            chunk=seg[p:ids[j+1][0] if j+1<len(ids) else len(seg)]
            body=' '.join(chunk.split('\n')[1:])
            it=items.setdefault(i,{'id':i,'kind':'금지' if n in '45' else '제한','name':'','cas':[],'pct':''})
            if n in '24':
                it['name']=re.split(r'\[',body)[0].strip()[:60] or body[:60]
                m=re.search(r'(\d+(?:\.\d+)?)\s*%\s*(이상|초과)',body); it['pct']=(m.group(1)+m.group(2)) if m else ''
            for c in cas(chunk):
                if c not in it['cas']: it['cas'].append(c)
    return list(items.values())
data={'made':datetime.date.today().isoformat(),
 'lists':[{'from':f,'src':s,'seq':q,'rows':lst(i)} for f,s,q,i in LISTS],
 'ban':{'from':BAN[0],'src':BAN[1],'seq':BAN[2],'items':ban()}}
open(OUT,'w',encoding='utf-8',newline='\n').write('/* 법제처 국가법령정보센터 고시 첨부파일에서 tools/build_haz.py 로 만든 자료 */\nwindow.ENV_HAZ='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
for l in data['lists']: print(l['from'],len(l['rows']),'rows',len({r[0] for r in l['rows']}),'ids',len({c for r in l['rows'] for c in r[3]}),'cas','no-threshold',sum(not any(r[4:7]) for r in l['rows']))
b=data['ban']['items']; print('ban',len(b),sum(x['kind']=='금지' for x in b),len({c for x in b for c in x['cas']}),'noname',sum(not x['name'] for x in b),'nocas',sum(not x['cas'] for x in b))
