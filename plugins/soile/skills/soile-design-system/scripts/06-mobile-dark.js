// 06 · Clone Mobile Light → Mobile Dark: Theme = Dark, re-link prototype links and flow starts to the clones
const REBUILD=false;  // true = delete the dark clones and make them again from the light page (after any change in 02–05)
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
const light=await SOILE.page('02 · Mobile — Light'), dark=await SOILE.page('03 · Mobile — Dark');
await figma.setCurrentPageAsync(light);
if(dark.children.length){ if(!REBUILD) return {skipped:true,count:dark.children.length}; for(const n of [...dark.children]) n.remove(); }
const pv=await SOILE.v('7f9d5f63c9405851cc3fccf547e400355e90bdf2');
const THEME=await figma.variables.getVariableCollectionByIdAsync(pv.variableCollectionId); const DARK=THEME.modes.find(m=>m.name==='Dark').modeId;
const map={}; const clones=[];
for(const s of light.children.filter(n=>n.type==='SECTION')){ const c=s.clone(); dark.appendChild(c); c.x=s.x; c.y=s.y; clones.push(c);
  const of=s.children.filter(n=>n.type==='FRAME'), nf=c.children.filter(n=>n.type==='FRAME'); for(const o of of){ const n=nf.find(x=>x.name===o.name); if(n) map[o.id]=n.id; } }
let modes=0, links=0;
const raised=await SOILE.v('40ed1cbbca486f3f0e90376566e0a405f84f1c6f'); for(const c of clones) c.fills=[figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',raised)]; // dark section background, so arrow labels stay readable
for(const c of clones){ const all=[c,...c.findAll(n=>!!n.explicitVariableModes && n.explicitVariableModes[THEME.id]!==undefined)]; for(const n of all){ try{ n.setExplicitVariableModeForCollection(THEME,DARK); modes++; }catch(e){} }
  for(const n of c.findAll(n=>'reactions' in n && n.reactions && n.reactions.length)){ const rs=n.reactions.map(r=>({...r,actions:(r.actions||[]).map(a=>a.type==='NODE'&&map[a.destinationId]?{...a,destinationId:map[a.destinationId]}:a)})); await n.setReactionsAsync(rs); links++; }
  c.name=c.name; }
dark.flowStartingPoints=light.flowStartingPoints.map(p=>({nodeId:map[p.nodeId],name:p.name}));
// verify no link points back to light page
let leaks=0; for(const c of clones) for(const n of c.findAll(n=>'reactions' in n && n.reactions && n.reactions.length)) for(const r of n.reactions) for(const a of r.actions||[]) if(a.type==='NODE' && !Object.values(map).includes(a.destinationId)) leaks++;
return {sections:clones.length, frames:Object.keys(map).length, modes, links, leaks, starts:dark.flowStartingPoints.length};