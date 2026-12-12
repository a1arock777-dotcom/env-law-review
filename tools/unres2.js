const path=require('path');const web=path.join(__dirname,'..','web');
global.window={ENV_RULES:{}};global.document={};
for(const f of ['rules-iep','rules-air','rules-water','rules-waste','rules-chem','data-chem','scenarios-a','scenarios-b','scenarios-c','scenarios-d','scenarios-e']) require(path.join(web,f+'.js'));
const {refs}=require(path.join(web,'byl-resolver.js'));
const T=JSON.parse(require('fs').readFileSync(path.join(web,'lawtext.js'),'utf8').replace(/^[^=]*=/,'').replace(/;\s*$/,''));
const B=JSON.parse(require('fs').readFileSync(path.join(web,'bylS.js'),'utf8').replace(/^[^=]*=/,'').replace(/;\s*$/,''));
const rows=[];
function walk(o,L){ if(!o||typeof o!=='object')return; if(Array.isArray(o)){o.forEach(x=>walk(x,L));return}
 const l=Array.isArray(o.links)?o.links:L; const cx={};{const q={};const R=/「([^」]+(?:고시|규정|기준|지침|예규))」/g;const t=JSON.stringify(o);let m;while((m=R.exec(t)))q[m[1].replace(/·/g,'ㆍ')]=1;cx.admNames=Object.keys(q);cx.admUnique=cx.admNames.length==1?cx.admNames[0]:null}
 for(const k in o){const v=o[k]; if(typeof v==='string'){cx.fld=k;cx.defLaw=(k==='penalty'||k==='check')?window.ENVLAW_BASE_OF(l):null;
  const rs=refs(v,l,cx); const cov=rs.map(r=>[r.s,r.e]);
  const RX=/제\d+조(?:의\d+)?|별표\s?\d+(?:의\d+)?/g;let m;
  while((m=RX.exec(v.replace(/·/g,'ㆍ')))){ const s=m.index; if(cov.some(c=>s>=c[0]&&s<c[1]))continue;
    rows.push({id:o.id||'?',k,ref:m[0],ctx:v.slice(Math.max(0,s-40),s+m[0].length+15).replace(/\n/g,' ')}) }
  // resolved but missing in snapshot
  for(const r of rs){ if(r.adm) continue; const rec=(r.type==='jo'?T:B)[r.law]; if(!rec||!rec.a[r.no]) rows.push({id:o.id||'?',k,ref:r.law+' '+r.no,ctx:'(스냅샷에 없음) '+v.slice(Math.max(0,r.s-30),r.e)}) }
 } else walk(v,l)} }
walk(window.ENV_RULES);walk(window.ENV_SCEN);
require('fs').writeFileSync(path.join(__dirname,'unres2.json'),JSON.stringify(rows));
console.log(rows.length);
