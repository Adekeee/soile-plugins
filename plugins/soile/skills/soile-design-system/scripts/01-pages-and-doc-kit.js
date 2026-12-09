// 01 · Create the UX-project pages and the Doc kit (Doc / Screen label, Doc / Note)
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
const names=['——— UX project','00 · Read me','01 · User flow','02 · Mobile — Light','03 · Mobile — Dark','04 · Desktop — Light','05 · Desktop — Dark','Doc kit'];
const existed=new Set(figma.root.children.map(p=>p.name));
const pages={}; for(const n of names) pages[n]=await SOILE.page(n);   // missing pages are appended at the end, in this order
// if the file has an archive separator, put the NEW pages just before it (existing pages keep their order)
const arch=figma.root.children.find(p=>/^———.*archive/i.test(p.name));
if(arch) for(const n of names) if(!existed.has(n)) figma.root.insertChild(figma.root.children.indexOf(arch),pages[n]);
await figma.setCurrentPageAsync(pages['Doc kit']);
const out={pages:figma.root.children.map(p=>p.id+' '+p.name)};
if(!pages['Doc kit'].findOne(n=>n.type==='COMPONENT'&&n.name==='Doc / Screen label')){
 const VK={card:'cb1ae822465b67f9bbc12619b03f55c916074e06',border:'5bc281449ebeb88beb356c8c723f283e3b8fb65b',strong:'4c16c04fa57512ecab747c0010848ace037b7b4a',tp:'d21eebf2031d8065c4a7b12e2a455a44fed35834',ts:'7b36624e8c1d053dafaaeac42259c267d3cfd231',ta:'8d25dacfdabc1bae968ab72c2391147e6fc004af',s4:'067a4f07484ac0d2288d80ae81ba1e4e302d44ff',s8:'6c24a491131704bb2b82e85ab5ba1125964d2723',s12:'ba705419678258c0220a2be9325a46db2618e74a',s16:'ca8e0b991c7f77dcfc374cbcc7d536c070273f20',rmd:'cd334c278c7b389784ad7a67301a970d729fcefa',rxl:'55b7af8dc08090465ca7052b5395d455a2af2fea',rfull:'67d8c6574dc75b04494b3172e0e8f97f6de67e9f'};
 const SK={h3:'59e979690cf09c9e881a27484f03ca31d5943f67',bodyS:'803dd36c083a56cb64b39b263529fe34df7a6376',labelS:'1eaccd45fbb9a4fe7528646d499531d444ec368e'};
 const V={}; for(const [n,k] of Object.entries(VK)) V[n]=await SOILE.v(k);
 const S={}; for(const [n,k] of Object.entries(SK)){ S[n]=await SOILE.s(k); await figma.loadFontAsync(S[n].fontName); }
 const P=v=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
 const bind=(n,props,v)=>{for(const p of props) n.setBoundVariable(p,v);};
 const rad=(n,v)=>{n.cornerRadius=1; bind(n,['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'],v);};
 const txt=async(c,st,col,name)=>{const t=figma.createText(); await t.setTextStyleIdAsync(st.id); t.characters=c; t.fills=[P(col)]; t.name=name; return t;};
 // Screen label
 const L=figma.createComponent(); L.name='Doc / Screen label'; L.layoutMode='HORIZONTAL'; L.primaryAxisSizingMode='AUTO'; L.counterAxisSizingMode='AUTO'; L.counterAxisAlignItems='CENTER'; L.itemSpacing=12; bind(L,['itemSpacing'],V.s12); L.paddingLeft=L.paddingRight=12; L.paddingTop=L.paddingBottom=8; bind(L,['paddingLeft','paddingRight'],V.s12); bind(L,['paddingTop','paddingBottom'],V.s8); L.fills=[P(V.card)]; L.strokes=[P(V.border)]; L.strokeWeight=1; rad(L,V.rmd);
 const pill=figma.createAutoLayout('HORIZONTAL',{name:'id pill'}); pill.fills=[P(V.strong)]; rad(pill,V.rfull); pill.paddingLeft=pill.paddingRight=8; pill.paddingTop=pill.paddingBottom=4; bind(pill,['paddingLeft','paddingRight'],V.s8); bind(pill,['paddingTop','paddingBottom'],V.s4); L.appendChild(pill);
 const idT=await txt('M-01',S.labelS,V.tp,'id'); pill.appendChild(idT);
 const nm=await txt('Screen name',S.h3,V.tp,'name'); L.appendChild(nm);
 const fl=await txt('Flow 1 · Onboarding',S.bodyS,V.ts,'flow'); L.appendChild(fl);
 const lk={id:L.addComponentProperty('ID','TEXT','M-01'),name:L.addComponentProperty('Name','TEXT','Screen name'),flow:L.addComponentProperty('Flow','TEXT','Flow 1 · Onboarding')};
 idT.componentPropertyReferences={characters:lk.id}; nm.componentPropertyReferences={characters:lk.name}; fl.componentPropertyReferences={characters:lk.flow};
 L.description='Documentation only. Placed 16 px above every screen frame: screen ID, name, flow. Not product UI.';
 L.x=0; L.y=0;
 // Note
 const N=figma.createComponent(); N.name='Doc / Note'; N.layoutMode='VERTICAL'; N.counterAxisSizingMode='FIXED'; N.resize(390,100); N.primaryAxisSizingMode='AUTO'; N.itemSpacing=8; bind(N,['itemSpacing'],V.s8); N.paddingLeft=N.paddingRight=N.paddingTop=N.paddingBottom=16; bind(N,['paddingLeft','paddingRight','paddingTop','paddingBottom'],V.s16); N.fills=[P(V.card)]; N.strokes=[P(V.border)]; N.strokeWeight=1; rad(N,V.rxl);
 const head=await txt('💬 Comment',S.labelS,V.ta,'header'); N.appendChild(head); head.layoutSizingHorizontal='FILL';
 const nk={};
 for(const [key,title,def] of [['Goal','Goal','Why this screen exists.'],['Actions','User actions','What the user can do here.'],['Next','Next','Where each action leads (screen IDs).'],['Edge','Edge cases','Errors, empty and offline states.']]){
   const row=figma.createAutoLayout('VERTICAL',{name:'row/'+key}); row.fills=[]; row.itemSpacing=2; N.appendChild(row); row.layoutSizingHorizontal='FILL';
   const t1=await txt(title,S.labelS,V.tp,'title'); row.appendChild(t1); t1.layoutSizingHorizontal='FILL';
   const t2=await txt(def,S.bodyS,V.ts,'text'); row.appendChild(t2); t2.layoutSizingHorizontal='FILL'; t2.textAutoResize='HEIGHT';
   nk[key]=N.addComponentProperty(title,'TEXT',def); t2.componentPropertyReferences={characters:nk[key]};
 }
 N.description='Documentation only. The "comment" under every screen: goal, user actions, next screens, edge cases. Figma 💬 comments cannot be created by plugins, so notes are visible cards.';
 N.x=0; N.y=80;
 out.label=L.id; out.note=N.id;
}
return out;
