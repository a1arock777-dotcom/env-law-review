const path=require('path');const web=path.join(__dirname,'..','web');
global.window={ENV_RULES:{}};global.document={};
for(const f of ['rules-iep','rules-air','rules-water','rules-waste','rules-chem','data-chem','scenarios-a','scenarios-b','scenarios-c','scenarios-d','scenarios-e']) require(path.join(web,f+'.js'));
const {refs}=require(path.join(web,'byl-resolver.js'));
const S={};
function walk(o,L){ if(!o||typeof o!=='object')return; if(Array.isArray(o)){o.forEach(x=>walk(x,L));return}
 const l=Array.isArray(o.links)?o.links:L; const cx={};{const q={};const R=/「([^」]+(?:고시|규정|기준|지침|예규))」/g;const t=JSON.stringify(o);let m;while((m=R.exec(t)))q[m[1].replace(/·/g,'ㆍ')]=1;cx.admNames=Object.keys(q);cx.admUnique=cx.admNames.length==1?cx.admNames[0]:null}
 for(const k in o){const v=o[k]; if(typeof v==='string'){cx.fld=k;cx.defLaw=(k==='penalty'||k==='check')?window.ENVLAW_BASE_OF(l):null;
  for(const r of refs(v,l,cx)){ if(r.adm&&/미부착/.test(r.adm))console.log(o.id,k,v.slice(Math.max(0,r.s-90),r.e+30)); } for(const r of refs(v,l,cx)) if(r.adm&&r.type!=='name'){const key=r.adm+'|'+r.type+'|'+r.no;S[key]=(S[key]||0)+1}
 } else walk(v,l)} }
walk(window.ENV_RULES);walk(window.ENV_SCEN);
console.log(JSON.stringify(S,null,0).replace(/,"/g,'\n"'));
require('fs').writeFileSync(path.join(__dirname,'adm-refs.json'),JSON.stringify(S));
