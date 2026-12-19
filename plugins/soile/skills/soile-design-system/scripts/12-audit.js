// 12 · Audit one page of screens against the skill + UX-documentation rules. Set PAGE, run, fix, re-run.
// ===== Soile prelude (do not edit) =====
// Resolves library assets by key. Works in the library file itself (local assets)
// and in any file where the Soile library is enabled (import by key).
// Pages are found or created by name and appended at the end; existing pages are never moved.
const SOILE=(()=>{ let idx=null;
 const skip=p=>/^draft|^0\d · |^——— /.test(p.name);   // screen pages and the original draft hold no library components
 const index=async()=>{ if(idx) return idx; idx={sets:{},comps:{},vars:{},styles:{}};
  for(const p of figma.root.children){ if(skip(p)) continue; await p.loadAsync(); for(const n of p.findAllWithCriteria({types:['COMPONENT_SET','COMPONENT']})){ try{ (n.type==='COMPONENT_SET'?idx.sets:idx.comps)[n.key]=n; }catch(e){} } }
  for(const v of await figma.variables.getLocalVariablesAsync()) idx.vars[v.key]=v;
  for(const s of [...await figma.getLocalTextStylesAsync(),...await figma.getLocalPaintStylesAsync(),...await figma.getLocalEffectStylesAsync()]) idx.styles[s.key]=s;
  return idx; };
 const fail=(what,k,e)=>{ throw new Error(`Soile library asset not found (${what} ${k}). Enable the Soile library in this file (Assets → Libraries) or run scripts/export-keys.js in your copy of the library and update the keys. ${e&&e.message||''}`); };
 return {
  cs:async k=>(await index()).sets[k]||figma.importComponentSetByKeyAsync(k).catch(e=>fail('component set',k,e)),
  c:async k=>(await index()).comps[k]||figma.importComponentByKeyAsync(k).catch(e=>fail('component',k,e)),
  v:async k=>(await index()).vars[k]||figma.variables.importVariableByKeyAsync(k).catch(e=>fail('variable',k,e)),
  s:async k=>(await index()).styles[k]||figma.importStyleByKeyAsync(k).catch(e=>fail('style',k,e)),
  page:async name=>{ await index(); let p=figma.root.children.find(x=>x.name===name); if(!p){ p=figma.createPage(); p.name=name; } await p.loadAsync(); return p; },
  doc:async name=>{ const kit=figma.root.children.find(p=>p.name==='Doc kit'); if(kit) await kit.loadAsync(); const n=kit&&kit.findOne(x=>x.type==='COMPONENT'&&x.name===name); if(!n) throw new Error(`"${name}" not found — run 01-pages-and-doc-kit.js first`); return n; }
 };})();
// ===== end prelude =====
const PAGE='02 · Mobile — Light';            // or '04 · Desktop — Light', '03 · Mobile — Dark', ...
const page=await SOILE.page(PAGE); await figma.setCurrentPageAsync(page);
const LIB=!!(await SOILE.cs('796738bfa6d9f57472aa5471e9902976cc92f736').then(b=>!b.remote).catch(()=>false)); // true inside the library file itself
const pageOf=n=>{ while(n&&n.type!=='PAGE') n=n.parent; return n; };
const frames=[]; for(const s of page.children.filter(n=>n.type==='SECTION')) for(const f of s.children.filter(n=>n.type==='FRAME'&&/^[MD]-\d+/.test(n.name))) frames.push(f);
let layers=0, local=0, issues=[], primaryBad=[], noPrimary=[], noLabel=[], noNote=[];
const idOf=Object.fromEntries(frames.map(f=>[f.id,f.name.split(' · ')[0]])), pairs=new Set(), broken=[]; // several triggers may lead to the same screen — one pair, one arrow
const unbound=(n,k)=>Array.isArray(n[k])&&n[k].some(p=>p.visible!==false&&p.type==='SOLID'&&!p.boundVariables?.color);
const backs=new Set(), noLink=[];
for(const f of frames){ const sec=f.parent; const id=f.name.split(' · ')[0];
  if(!sec.findOne(n=>n.name==='doc/label '+id)) noLabel.push(id); if(!sec.findOne(n=>n.name==='doc/note '+id)) noNote.push(id);
  const walk=(n,inside)=>{ layers++; if(!inside){ if(unbound(n,'fills')) issues.push(id+' raw fill '+n.name); if(unbound(n,'strokes')) issues.push(id+' raw stroke '+n.name); if(n.type==='TEXT'&&!n.textStyleId) issues.push(id+' no style '+n.name); if(n.type==='FRAME'&&n.layoutMode!=='NONE'&&n!==f){ const bv=n.boundVariables||{}; for(const k of ['paddingLeft','paddingRight','paddingTop','paddingBottom','itemSpacing']) if(n[k]>0&&!bv[k]) issues.push(`${id} raw ${k}=${n[k]} ${n.name}`);} } if(n.type==='TEXT'&&n.fontSize<13) issues.push(id+' <13px'); if('children' in n) for(const c of n.children) walk(c,inside||n.type==='INSTANCE'); };
  walk(f,false);
  for(const i of f.findAll(n=>n.type==='INSTANCE'&&n.parent.type!=='INSTANCE')){ const mc=await i.getMainComponentAsync(); const ok=mc&&(mc.remote||(LIB&&!/^0\d · /.test(pageOf(mc).name))); if(!ok) local++; }
  const prim=f.findAll(n=>n.type==='INSTANCE'&&/Variant=Primary/.test(n.mainComponent?.name||'')).length; const hasFb=!!f.findOne(n=>n.name==='feedback'); if(prim>1) primaryBad.push(id+':'+prim); else if(prim===0&&!hasFb) noPrimary.push(id); // 0 is allowed (lists, tabs, settings) — check by eye
  for(const n of [f,...f.findAll(n=>'reactions' in n && n.reactions && n.reactions.length)]) for(const r of n.reactions||[]) for(const a of r.actions||[]){ if(a.type==='NODE'){ const to=idOf[a.destinationId]; if(!to) broken.push(id+' '+n.name); else pairs.add(id+'>'+to); } else if(a.type==='BACK') backs.add(id); }
  // visible controls with no link (back, ×, buttons); hidden layers and their children are skipped
  for(const c of f.findAll(n=>n.type==='INSTANCE'&&/^(back|close|button\/.*|Button)$/.test(n.name)&&!(n.reactions&&n.reactions.length))){ let h=false; for(let q=c;q&&q!==f;q=q.parent) if(q.visible===false) h=true; if(!h) noLink.push(id+' '+c.name); } }
const ids=Object.values(idOf), from=new Set([...pairs].map(p=>p.split('>')[0])), to=new Set([...pairs].map(p=>p.split('>')[1]));
return {page:PAGE, screens:frames.length, layers, notFromLibrary:local, issues:issues.slice(0,20), issueCount:issues.length, morePrimaryThanOne:primaryBad, noPrimaryInfo:noPrimary, noLabel, noNote, links:pairs.size, broken, unreachable:ids.filter(i=>!to.has(i)&&!page.flowStartingPoints.some(sp=>idOf[sp.nodeId]===i)), deadEnds:ids.filter(i=>!from.has(i)&&!backs.has(i)), controlsWithoutLink:noLink, arrows:page.findAll(n=>n.type==='VECTOR'&&n.name.startsWith('doc/arrow ')).length, flowStarts:page.flowStartingPoints.length};
