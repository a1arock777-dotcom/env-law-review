// 앱 데이터에서 (1) 조문 링크 목록 (2) 본문 속 별표 표기를 뽑아 JSON으로 저장한다.
const fs=require('fs'),path=require('path');
const web=path.join(__dirname,'..','web'), out=process.argv[2]||__dirname;
global.window={ENV_RULES:{}};global.document={};
for(const f of ['rules-iep','rules-air','rules-water','rules-waste','rules-chem','data-chem','scenarios-a','scenarios-b','scenarios-c','scenarios-d','scenarios-e']) require(path.join(web,f+'.js'));
const {refs}=require(path.join(web,'byl-resolver.js'));
const jo={},byl={};
function add(m,l,j){ (m[l]=m[l]||new Set()).add(j) }
function walk(o,links){ if(!o||typeof o!=='object')return; if(Array.isArray(o)){o.forEach(x=>walk(x,links));return}
  if(typeof o.law==='string'&&typeof o.jo==='string'&&o.jo) add(jo,o.law,o.jo);
  const L=Array.isArray(o.links)?o.links:links; const cx={};
  for(const k in o){const v=o[k]; if(typeof v==='string'){ {cx.defLaw=(k==='penalty'||k==='check')?window.ENVLAW_BASE_OF(L):null; refs(v,L,cx).filter(r=>!r.adm&&r.kind!=='ord'&&r.type!=='name').forEach(r=>add(r.type==='byl'?byl:jo,r.law,r.no))} } else if(typeof v==='object') walk(v,L) } }
walk(window.ENV_RULES,null);walk(window.ENV_SCEN,null);walk(window.ENV_DATA,null);
const cv=m=>Object.fromEntries(Object.entries(m).map(([k,v])=>[k,[...v]]));
fs.writeFileSync(path.join(out,'refs-jo.json'),JSON.stringify(cv(jo)));
fs.writeFileSync(path.join(out,'refs-byl.json'),JSON.stringify(cv(byl)));
console.log('법령(조문)',Object.keys(jo).length,'조문',Object.values(jo).reduce((a,b)=>a+b.size,0),'| 법령(별표)',Object.keys(byl).length,'별표',Object.values(byl).reduce((a,b)=>a+b.size,0));
