const path=require('path');const web=path.join(__dirname,'..','web');
global.window={ENV_RULES:{}};global.document={};
for(const f of ['rules-iep','rules-air','rules-water','rules-waste','rules-chem','data-chem','scenarios-a','scenarios-b','scenarios-c','scenarios-d','scenarios-e']) require(path.join(web,f+'.js'));
const {refs}=require(path.join(web,'byl-resolver.js'));
const [id,...flds]=process.argv.slice(2);
function walk(o,L){ if(!o||typeof o!=='object')return; if(Array.isArray(o)){o.forEach(x=>walk(x,L));return}
 const l=Array.isArray(o.links)?o.links:L;
 if(o.id===id){ console.log('LINKS',JSON.stringify((o.links||[]).map(x=>(window.ENVLAW_NAMES?x.law:x.law)+' '+(x.jo||x.byl||''))).slice(0,300)); const cx={};{const q={};const R=/「([^」]+(?:고시|규정|기준|지침|예규))」/g;const t=JSON.stringify(o);let m;while((m=R.exec(t)))q[m[1].replace(/·/g,'ㆍ')]=1;cx.admNames=Object.keys(q);cx.admUnique=cx.admNames.length==1?cx.admNames[0]:null} for(const k of flds){const v=o[k];if(typeof v==='string'){cx.fld=k;cx.defLaw=(k==='penalty'||k==='check')?window.ENVLAW_BASE_OF(l):null;console.log('['+k+'] '+v);if(process.env.R)console.log(refs(v,l,cx).map(r=>v.slice(r.s,r.e)+'→'+(r.adm||r.law)+' '+r.no).join(' | '))}} return }
 for(const k in o)walk(o[k],l)}
walk(window.ENV_RULES);walk(window.ENV_SCEN);
