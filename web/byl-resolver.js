/* 본문 속 "시행령 별표 2", "시행규칙 제6조제2항", "별표 3" 같은 표기를 (법령 전체 이름, 조·별표 번호)로 풀어 준다.
   법 이름이 생략되면 같은 글 앞쪽의 표기, 카드의 조문 링크 순으로 짐작한다. 짐작이 안 되면 링크를 만들지 않는다. */
(function(g){
  var NAMES=["환경오염시설의 통합관리에 관한 법률","대기관리권역의 대기환경개선에 관한 특별법","대기환경보전법","물환경보전법","폐기물관리법","화학물질관리법","화학물질의 등록 및 평가 등에 관한 법률","토양환경보전법","하수도법","악취방지법","소음ㆍ진동관리법","위험물안전관리법","산업안전보건법","미세먼지 저감 및 관리에 관한 특별법","건설폐기물의 재활용촉진에 관한 법률","순환경제사회 전환 촉진법","환경영향평가법","고압가스 안전관리법","환경분야 시험ㆍ검사 등에 관한 법률","석면안전관리법","수도법"];
  var ALIAS={"대기법":"대기환경보전법","대기":"대기환경보전법","물환경법":"물환경보전법","물환경":"물환경보전법","수질":"물환경보전법","건설폐기물법":"건설폐기물의 재활용촉진에 관한 법률","순환경제법":"순환경제사회 전환 촉진법","소음진동법":"소음ㆍ진동관리법","통합법":NAMES[0],"대기관리권역법":NAMES[1],"권역법":NAMES[1],"화평법":NAMES[6],"화관법":NAMES[5],"미세먼지법":NAMES[13],"시험ㆍ검사법":NAMES[18],"환경분야 시험ㆍ검사법":NAMES[18]};
  var KEYS=NAMES.concat(Object.keys(ALIAS)).sort(function(a,b){return b.length-a.length});
  var KEYSRE=new RegExp("^(?:"+KEYS.join("|")+")(?: 시행령| 시행규칙)?$");
  var RE=new RegExp("(?:("+KEYS.join("|")+"|[가-힣]{2,}(?:법률|법))[\\s\u2018\u2019\u0027\u201c\u201d]*)?(?:(?<![가-힣])(시행령|시행규칙|규칙|영|법)\\s*)?(?:제(\\d+)조(?:의(\\d+))?((?:제\\d+항)?(?:제\\d+호(?:의\\d+)?)?(?:[가-하](?:ㆍ[가-하])*목)?)|별표\\s?(\\d+(?:의\\d+|-\\d+)?)(?![\\d-]))","g");
  var SHORT={"설치관리":"유해화학물질 제조·사용·저장시설 설치 및 관리에 관한 고시","소량 취급시설":"유해화학물질 소량 취급시설에 관한 고시","소량":"유해화학물질 소량 취급시설에 관한 고시","보관시설":"유해화학물질 보관시설 설치 및 관리에 관한 고시","사외배관":"유해화학물질 사외배관 이송시설 설치 및 관리에 관한 고시","검사":"유해화학물질 취급시설의 설치·정기·수시검사 및 안전진단의 방법 등에 관한 규정","거리":"유해화학물질 취급시설 외벽으로부터 보호대상까지의 안전거리 고시","규정수량":"유해화학물질의 규정수량에 관한 규정"};
  var ADMOK={}; ["측정기기 미부착 배출시설의 배출량 산정방법","2025년도 가격변동지수 및 2026년도 폐기물처분부담금 산정지수","순환자원 지정 등에 관한 고시","통합관리사업장의 배출 및 방지시설 운영·관리와 허가조건 이행에 대한 전산 기록·보존에 관한 고시","화학물질의 배출량조사 및 산정계수에 관한 규정","유해화학물질 취급시설의 설치·정기·수시검사 및 안전진단의 방법 등에 관한 규정","유해화학물질 사외배관 이송시설 설치 및 관리에 관한 고시","유해화학물질 제조·사용·저장시설 설치 및 관리에 관한 고시","유해화학물질 소량 취급시설에 관한 고시","유해화학물질 보관시설 설치 및 관리에 관한 고시","유해화학물질 취급시설 외벽으로부터 보호대상까지의 안전거리 고시","유해화학물질의 규정수량에 관한 규정","유해화학물질 차량 운반시설 설치 및 관리에 관한 고시","유해화학물질 운반용기 관리 등에 관한 고시","한강유역 폐수배출시설 설치제한을 위한 대상 지역 및 시설 지정","임진강유역 폐수배출시설 설치제한을 위한 대상 지역 및 시설 지정","금강유역 폐수배출시설 설치제한을 위한 대상 지역 및 시설 지정","낙동강 상·중류유역 폐수배출시설 설치제한을 위한 대상 지역 및 시설 지정","낙동강 하류유역 폐수배출시설 설치제한을 위한 대상 지역 및 시설 지정","영산강·섬진강유역 폐수배출시설 설치제한을 위한 대상 지역 및 시설 지정"].forEach(function(n){ ADMOK[n.replace(/·/g,"ㆍ")]=1; });
  function qkind(n){ var q=g.ENVLAW_QUOTES; return (q&&q[String(n).replace(/ㆍ/g,"·")])||null; }
  var NAMESET={}; NAMES.forEach(function(n){NAMESET[n]=1;});
  function baseOf(name){ return String(name||"").replace(/ 시행(령|규칙)$/,""); }
  function famOf(links){ var c={},best=null; (links||[]).forEach(function(l){ var b=baseOf(l.law); if(!b) return; c[b]=(c[b]||0)+1; if(!best||c[b]>c[best]) best=b; }); return best; }
  function lawName(base,kind){ return base+(kind==="령"?" 시행령":kind==="규칙"?" 시행규칙":""); }
  function suffixOf(l){ return /시행령$/.test(l)?"령":/시행규칙$/.test(l)?"규칙":"법"; }
  /* ctx: 같은 카드 안에서 이미 분명히 나온 표기를 기억한다(tx: 같은 글, seen: 번호별 법령). 짐작으로 채우지 않는다. */
  function refs(text,links,ctx){
    ctx=ctx||{}; ctx.seen=ctx.seen||{}; var out=[],m; text=String(text||""); var tn=text.replace(/·/g,"ㆍ").replace(/「([^」]*(?:법|법률|시행령|시행규칙))」/g,function(w,inn){ return KEYSRE.test(inn)?" "+inn+" ":w; }); RE.lastIndex=0; var qa=[],qall=[],qm,QR=/「([^」]{3,80})」/g; while((qm=QR.exec(text))){ var qq={s:qm.index+1,ne:qm.index+qm[0].length-1,e:qm.index+qm[0].length,n:qm[1].replace(/·/g,"ㆍ")}; qall.push(qq); if(qm[1].length>=4&&(!/(법|법률|시행령|시행규칙)$/.test(qm[1])||ADMOK[qq.n]||qkind(qq.n)==="adm")) qa.push(qq); }
    var bases={}; (links||[]).forEach(function(l){ if(l.law) bases[baseOf(l.law)]=1; }); var bk=Object.keys(bases);
    var lastOrdEnd=-1;
    var ORDR=/(울산광역시|서울특별시|부산광역시|수원시|경기도) 하수도 사용 조례((?:\s*\([^)]*\))?)\s*(제\d+조(?:의\d+)?(?:\s*[ㆍ·,]\s*제\d+조(?:의\d+)?)*)/g, om;
    while((om=ORDR.exec(tn))){ var oname=om[1]+" 하수도 사용 조례", obase=om.index+om[0].length-om[3].length, JR=/제(\d+)조(?:의(\d+))?/g, jm; while((jm=JR.exec(om[3]))){ out.push({s:obase+jm.index,e:obase+jm.index+jm[0].length,law:oname,type:"jo",no:"제"+jm[1]+"조"+(jm[2]?"의"+jm[2]:""),kind:"ord",hang:0}); } }
    while((m=RE.exec(tn))){
      if(!m[0]){ RE.lastIndex++; continue; }
      if(!m[1]&&!m[2]){ var pre0=text.slice(Math.max(0,m.index-40),m.index);
        if(/조례(\([^)]*\))?\s*$/.test(pre0)||/(서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충북|충남|전북|전남|경북|경남|제주)(특별시|광역시|특별자치시|특별자치도|도|시)?\s*$/.test(pre0)||(lastOrdEnd>=0&&/^[ㆍ,~\s]+$/.test(text.slice(lastOrdEnd,m.index)))){ lastOrdEnd=m.index+m[0].length; continue; } }
      var nameG=m[1], kindG=m[2], isJo=!!m[3], jo=isJo?("제"+m[3]+"조"+(m[4]?"의"+m[4]:"")):null, no=isJo?null:("별표 "+m[6].replace("-","의")), key=isJo?jo:no;
      var base=null, kind=null, law=null;
      for(var qj=0;qj<qa.length;qj++){ if(qa[qj].e<=m.index&&!NAMESET[qa[qj].n]) ctx.lastQ=qa[qj].n; }
      var adm=null, pre=text.slice(Math.max(0,m.index-30),m.index);
      var foreign=nameG&&!ALIAS[nameG]&&!NAMESET[nameG];
      if(foreign){ if(typeof window!=="undefined"&&window.__foreign){var fk=nameG+"|"+jo; window.__foreign[fk]=(window.__foreign[fk]||0)+1;} ctx.foreignTx=text; ctx.base=null; continue; }
      if(nameG&&!kindG&&!isJo){ continue; }
      if(!nameG&&!kindG){
        var pre=text.slice(Math.max(0,m.index-60),m.index);
        var q=null; for(var qi=0;qi<qa.length;qi++){ if(qa[qi].e<=m.index&&m.index-qa[qi].e<=40&&/^\s*(\([^)]*\))?\s*(고시|규정|예규)?\s*$/.test(text.slice(qa[qi].e,m.index))) q=qa[qi]; }
        var prev=out.length?out[out.length-1]:null;
        if(q&&NAMESET[q.n]){ law=q.n; }
        else if(q){ adm=q.n; }
        else if(prev&&/^(?:\s|[·,~ㆍ]|제\d+[항호](?:의\d+)?|[가-힣]목)*[·,~ㆍ](?:\s|[·,~ㆍ])*$/.test(text.slice(prev.e,m.index))){ if(prev.adm) adm=prev.adm; else law=prev.law; }
        else if(/(같은|해당)\s*(고시|규정)\s*$/.test(pre)&&(function(){ var lq=null; for(var qz=0;qz<qa.length;qz++){ if(qa[qz].e<=m.index&&!NAMESET[qa[qz].n]) lq=qa[qz]; } var pa=(prev&&prev.adm&&prev.type!=="name")?prev:null; if(lq&&(!pa||lq.e>=pa.e)){ adm=lq.n; return true; } if(pa){ adm=pa.adm; return true; } return false; })()){}
        else if(ctx.lastQ&&/(이|같은|해당)\s*(규정|고시)(의)?\s*$/.test(pre)) adm=ctx.lastQ;
        else if((function(){ var am=/(소량 취급시설|소량|보관시설|사외배관|설치관리|검사|거리|규정수량)\s*(?:고시|규정)\s*(?:\([^)]*\))?\s*\(?\s*$/.exec(pre); if(!am) return false; var pm=/(^|[^가-힣])$/.test(pre.slice(0,am.index)); if(!pm) return false; adm=SHORT[am[1]]; return !!adm; })()){}
        else if(ctx.admNames&&(function(){ var tm=/([가-힣]{2,})\s*(?:고시|규정)\s*(?:\([^)]*\))?\s*$/.exec(pre); if(!tm||/^(이|같은|해당)$/.test(tm[1])) return false; var c=ctx.admNames.filter(function(n){return n.indexOf(tm[1])>=0;}); if(c.length===1){ adm=c[0]; return true;} return false; })()){}
        else if(ctx.admUnique&&/(^|[^가-힣])(같은 |해당 )?(고시|규정)\s*(?:\([^)]*\))?\s*$/.test(pre)) adm=ctx.admUnique;
      }
      if(!adm&&!law&&!nameG&&ctx.foreignTx===text) continue;
      if(!adm&&!law){ if(nameG){ kind=kindG?((kindG==="시행령"||kindG==="영")?"령":(kindG==="법"?"법":"규칙")):"법"; base=ALIAS[nameG]||nameG; }
      else if(kindG){
        kind=(kindG==="시행령"||kindG==="영")?"령":(kindG==="법"?"법":"규칙");
        var cb={}; (links||[]).forEach(function(l){ if(l.law&&suffixOf(l.law)===kind) cb[baseOf(l.law)]=1; }); var ck=Object.keys(cb);
        var multi=false;
        if(ctx.base&&(ctx.tx===text||(multi&&ctx.baseFld===ctx.fld))) base=ctx.base; else if(multi) base=null; else if(ck.length===1) base=ck[0]; else if(bk.length===1) base=bk[0];
      }
      if(base&&nameG){ ctx.foreignTx=null; ctx.baseFld=ctx.fld; }
      var viaL="", pv=out.length?out[out.length-1]:null, listLaw=(pv&&!pv.adm&&pv.type!=="name"&&/^(?:\s|[,ㆍ·~∼]|및|제\d+(?:의\d+)?[항호]|단서|후단|전단|[가-하]목|\([^)0-9]{1,30}\))*$/.test(text.slice(pv.e,m.index)))?pv.law:null;
      var admList=(pv&&pv.adm&&pv.type!=="name"&&/^(?:\s|[,ㆍ·~∼]|및|제\d+(?:의\d+)?[항호]|단서|후단|전단|[가-하]목|\([^)0-9]{1,30}\))*$/.test(text.slice(pv.e,m.index)))?pv.adm:null;
      if(admList&&!nameG&&!kindG){ adm=admList; law=null; }
      else if(base){ law=lawName(base,kind); ctx.base=base; ctx.kind=kind; ctx.tx=text; }
      else if(listLaw&&isJo){ law=listLaw; viaL="list"; }
      else if(isJo&&(ctx.fld==="penalty"||ctx.fldName==="penalty")&&ctx.defLaw&&ctx.admNames&&ctx.admNames.length&&!out.some(function(r){return !r.adm&&r.type!=="name"&&baseOf(r.law)!==baseOf(ctx.defLaw);})){ law=ctx.defLaw; viaL="pen"; }
      else if(isJo&&!(ctx.admNames&&ctx.admNames.length)){
        var cand={}; (links||[]).forEach(function(l){ if(l.jo===jo) cand[l.law]=1; }); var ks=Object.keys(cand);
        if(ks.length===1){ law=ks[0]; ctx.base=baseOf(law); ctx.kind=suffixOf(law); ctx.tx=text; ctx.baseFld=ctx.fld; } else if(ctx.base&&ctx.tx===text) law=lawName(ctx.base,ctx.kind); else if(ctx.seen[key]) law=ctx.seen[key]; else if(ctx.defLaw) law=ctx.defLaw;
      } else if(!(ctx.admNames&&ctx.admNames.length)){ if(ctx.base&&ctx.tx===text) law=lawName(ctx.base,ctx.kind); else if(ctx.seen[key]) law=ctx.seen[key]; }
      }
      if(law&&!adm&&!isJo&&!/ 시행(령|규칙)$/.test(law)) law=null;
      if(!law&&!adm) continue;
      if(adm){ out.push({s:m.index,e:m.index+m[0].length,law:adm,adm:adm,type:isJo?"jo":"byl",no:isJo?jo:no,hang:0});
        if(isJo){ var ae3=m.index+m[0].length, rm3, RR3=/^\s*(?:[~∼]|ㆍ|,)\s*제(\d+)조(?:의(\d+))?((?:제\d+항)?(?:제\d+호(?:의\d+)?)?)/;
          while((rm3=RR3.exec(tn.slice(ae3)))){ var rs3=ae3+rm3[0].indexOf("제"); ae3+=rm3[0].length; out.push({s:rs3,e:ae3,law:adm,adm:adm,type:"jo",no:"제"+rm3[1]+"조"+(rm3[2]?"의"+rm3[2]:""),hang:0}); } }
        if(!isJo){ var an2, AR=/^ㆍ(\d+(?:의\d+)?)(?![\d조항호가-힣\-~]|\.\d)/, ae=m.index+m[0].length; while((an2=AR.exec(tn.slice(ae)))){ var as2=ae+1; ae+=an2[0].length; out.push({s:as2,e:ae,law:adm,adm:adm,type:"byl",no:"별표 "+an2[1],hang:0}); } }
        continue; }
      ctx.seen[key]=law;
      var sp=m[5]||"", h=/제(\d+)항/.exec(sp), ho=/제(\d+(?:의\d+)?)호/.exec(sp), mk=/([가-하](?:ㆍ[가-하])*)목/.exec(sp), eEnd=m.index+m[0].length;
      if(!isJo){ var bm=/^\s*제(\d+)호(?:\s*([가-하](?:ㆍ[가-하])*)목)?/.exec(tn.slice(eEnd)); if(bm){ ho=[0,bm[1]]; mk=bm[2]?[0,bm[2].replace(/ㆍ/g,"")]:null; eEnd+=bm[0].length; } }
      var cur={via:viaL,s:m.index,e:eEnd,law:law,type:isJo?"jo":"byl",no:isJo?jo:no,hang:h?+h[1]:0,ho:ho?ho[1]:"",mok:mk?mk[1].replace(/ㆍ/g,""):""};
      out.push(cur);
      if(!isJo){ var bn, BR=/^ㆍ(\d+(?:의\d+)?)(?![\d조항호가-힣\-~]|\.\d)/; while((bn=BR.exec(tn.slice(eEnd)))){ var bs=eEnd+1; eEnd+=bn[0].length; out.push({s:bs,e:eEnd,law:law,type:"byl",no:"별표 "+bn[1],hang:0,ho:"",mok:""}); } }
      if(isJo){ var rm4=/^\s*[~∼]\s*제(\d+)조(?:의(\d+))?/.exec(tn.slice(eEnd)); if(rm4){ var rs4=eEnd+rm4[0].indexOf("제"); eEnd+=rm4[0].length; out.push({s:rs4,e:eEnd,law:law,type:"jo",no:"제"+rm4[1]+"조"+(rm4[2]?"의"+rm4[2]:""),hang:0,ho:"",mok:""}); } }
      if(isJo){ var cm, lastH=cur.hang, CR=/^\s*[ㆍ,]\s*(제(\d+)항)?(제(\d+(?:의\d+)?)호)?(?:([가-하](?:ㆍ[가-하])*)목)?/;
        while((cm=CR.exec(tn.slice(eEnd)))&&(cm[1]||cm[3])){ var cs=eEnd+cm[0].indexOf("제"); eEnd+=cm[0].length; if(cm[2]) lastH=+cm[2]; out.push({s:cs,e:eEnd,law:law,type:"jo",no:jo,hang:lastH,ho:cm[4]||"",mok:(cm[5]||"").replace(/ㆍ/g,"")}); } }
    }
    for(var qk=0;qk<qa.length;qk++){ if(!NAMESET[qa[qk].n]) ctx.lastQ=qa[qk].n; }
    qall.forEach(function(q){ var kd=ADMOK[q.n]?"adm":qkind(q.n); if(!kd) return; out.push({s:q.s,e:q.ne,law:q.n,adm:kd==="adm"?q.n:undefined,kind:kd,type:"name",no:"",hang:0}); });
    out.sort(function(a,b){return a.s-b.s;});
    var res=[],last=-1; out.forEach(function(r){ if(r.s>=last){ res.push(r); last=r.e; } else if(r.type==="name"){} }); return res;
  }
  g.ENVLAW_FAMS=function(links,text){ var f={}; (links||[]).forEach(function(l){ if(l.law) f[baseOf(l.law)]=1; }); var t=String(text||"").replace(/·/g,"ㆍ"); NAMES.forEach(function(n){ if(t.indexOf(n)>=0) f[n]=1; }); Object.keys(ALIAS).forEach(function(a){ if(a.length>2&&t.indexOf(a)>=0) f[ALIAS[a]]=1; }); return Object.keys(f); };
  g.ENVLAW_BYL_REFS=refs; g.ENVLAW_BASE_OF=function(links){ var b={}; (links||[]).forEach(function(l){ if(l.law) b[baseOf(l.law)]=1; }); var k=Object.keys(b); return k.length===1?k[0]:null; }; if(typeof module!=="undefined") module.exports={refs:refs};
})(typeof window!=="undefined"?window:globalThis);
