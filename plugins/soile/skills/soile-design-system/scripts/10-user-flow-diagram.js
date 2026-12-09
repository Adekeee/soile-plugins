// 10 · User-flow block diagram (page 01 · User flow): screens, decisions (diamonds), start/end, labelled arrows, legend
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
const page=await SOILE.page('01 · User flow'); await figma.setCurrentPageAsync(page);
if(page.children.some(n=>n.name==='User flow — Soile (block diagram)')) return {skipped:true};
const VK={page:'7f9d5f63c9405851cc3fccf547e400355e90bdf2',card:'cb1ae822465b67f9bbc12619b03f55c916074e06',raised:'40ed1cbbca486f3f0e90376566e0a405f84f1c6f',strong:'4c16c04fa57512ecab747c0010848ace037b7b4a',border:'5bc281449ebeb88beb356c8c723f283e3b8fb65b',accent:'2101c417cc19b8ae2231868683d1efedc3f645ec',primary:'db03365069d29c515c3913f7443a9f1e583fcfdb',onp:'827dec657a2ec259335d444838e4654360ae20f7',tp:'d21eebf2031d8065c4a7b12e2a455a44fed35834',ts:'7b36624e8c1d053dafaaeac42259c267d3cfd231',ta:'8d25dacfdabc1bae968ab72c2391147e6fc004af',success:'a5b2e35a00140167d3a95b90bb8f1657bca69731',error:'e42b1e6bb37b7164eb7d40cc56a0bd6d5a4f0358',rmd:'cd334c278c7b389784ad7a67301a970d729fcefa',rfull:'67d8c6574dc75b04494b3172e0e8f97f6de67e9f',s4:'067a4f07484ac0d2288d80ae81ba1e4e302d44ff',s8:'6c24a491131704bb2b82e85ab5ba1125964d2723',s12:'ba705419678258c0220a2be9325a46db2618e74a',s16:'ca8e0b991c7f77dcfc374cbcc7d536c070273f20'};
const SK={h1:'fdee17db247c15dfcaa1fe970de77a83ed262d5b',h3:'59e979690cf09c9e881a27484f03ca31d5943f67',bodyM:'cd422e932f3fb0bf370afe73a05fc11c291dec0c',bodyS:'803dd36c083a56cb64b39b263529fe34df7a6376',labelS:'1eaccd45fbb9a4fe7528646d499531d444ec368e'};
const V={}; for(const [n,k] of Object.entries(VK)) V[n]=await SOILE.v(k);
const S={}; for(const [n,k] of Object.entries(SK)){ S[n]=await SOILE.s(k); await figma.loadFontAsync(S[n].fontName); }
const THEME=await figma.variables.getVariableCollectionByIdAsync(V.page.variableCollectionId); const MODE=THEME.modes.find(m=>m.name==='Light').modeId;
const P=v=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
const rad=(n,v)=>{n.cornerRadius=1; for(const r of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) n.setBoundVariable(r,v);};
const OX=200, OY=320, CW=300, RH=190; const W=OX+15*CW+260, H=1560;
const root=figma.createFrame(); page.appendChild(root); root.name='User flow — Soile (block diagram)'; root.resize(W,H); root.fills=[P(V.page)]; root.setExplicitVariableModeForCollection(THEME,MODE);
async function text(p,c,st,col,x,y,w,align='LEFT'){ const t=figma.createText(); p.appendChild(t); await t.setTextStyleIdAsync(S[st].id); t.characters=c; t.fills=[P(V[col])]; t.textAutoResize='HEIGHT'; t.resize(w,t.height); t.textAlignHorizontal=align; t.x=x; t.y=y; return t; }
await text(root,'Soile — user flow (block diagram)','h1','tp',80,56,2000);
await text(root,'How a learner moves through the app. White boxes = screens (IDs match the labels on pages 02–05), diamonds = decisions, yellow pills = start / end, grey boxes = system actions. Arrow labels = the user action or the answer to a decision.','bodyM','ts',80,112,2000);
const N={};
async function node(id,type,col,row,l1,l2){ const cx=OX+col*CW, cy=OY+row*RH; let w,h;
  if(type==='decision'){ w=160; h=124; const g=figma.createPolygon(); root.appendChild(g); g.pointCount=4; g.resize(w,h); g.x=cx-w/2; g.y=cy-h/2; g.fills=[P(V.raised)]; g.strokes=[P(V.accent)]; g.strokeWeight=2; g.name='decision/'+id; await text(root,l1,'labelS','tp',cx-56,cy-20,112,'CENTER'); }
  else { const f=figma.createAutoLayout('VERTICAL',{name:type+'/'+id}); root.appendChild(f); f.counterAxisAlignItems='CENTER'; f.primaryAxisAlignItems='CENTER'; f.itemSpacing=2; f.setBoundVariable('itemSpacing',V.s4); f.paddingLeft=f.paddingRight=12; f.paddingTop=f.paddingBottom=8; for(const [p,v] of [['paddingLeft',V.s12],['paddingRight',V.s12],['paddingTop',V.s8],['paddingBottom',V.s8]]) f.setBoundVariable(p,v);
    w=type==='terminal'?170:190; h=64; f.resize(w,h); f.primaryAxisSizingMode='FIXED'; f.counterAxisSizingMode='FIXED';
    if(type==='terminal'){ f.fills=[P(V.primary)]; rad(f,V.rfull); } else if(type==='screen'){ f.fills=[P(V.card)]; f.strokes=[P(V.accent)]; f.strokeWeight=1.5; rad(f,V.rmd); } else { f.fills=[P(V.strong)]; rad(f,V.rmd); }
    const a=figma.createText(); f.appendChild(a); await a.setTextStyleIdAsync(S.labelS.id); a.characters=l1; a.fills=[P(type==='terminal'?V.onp:type==='screen'?V.ta:V.tp)]; a.textAlignHorizontal='CENTER'; a.layoutSizingHorizontal='FILL'; a.textAutoResize='HEIGHT';
    if(l2){ const b=figma.createText(); f.appendChild(b); await b.setTextStyleIdAsync(S.bodyS.id); b.characters=l2; b.fills=[P(type==='terminal'?V.onp:V.tp)]; b.textAlignHorizontal='CENTER'; b.layoutSizingHorizontal='FILL'; b.textAutoResize='HEIGHT'; }
    f.x=cx-w/2; f.y=cy-h/2; }
  N[id]={cx,cy,l:cx-w/2,r:cx+w/2,t:cy-h/2,b:cy+h/2}; }
const nodes=[['start','terminal',0,2,'START','Open the app'],['acc','decision',1,2,'Has an account?'],['m01','screen',2,1,'M-01','Welcome'],['m02','screen',3,1,'M-02','Sign up'],['m04','screen',4,1,'M-04 → M-06','Onboarding (3 steps)'],['m03','screen',2,3,'M-03','Log in'],['cred','decision',3,3,'Credentials OK?'],['m07','screen',5,2,'M-07','Home'],['m27','screen',5,0,'M-27','Profile'],['m28','screen',6,0,'M-28','Settings'],['out','terminal',7,0,'END','Log out → M-03'],['m08','screen',6,2,'M-08 → M-09','Lessons → Unit'],['q','screen',7,2,'M-10 · M-12 · M-13','Question (6 types)'],['chk','process',8,2,'Check answer','system'],['ok','decision',9,2,'Answer correct?'],['m11','screen',10,1,'M-11','Correct sheet'],['m14','screen',10,3,'M-14','Wrong sheet'],['more','decision',11,2,'More questions?'],['m15','screen',12,2,'M-15 · M-19 · M-23','Lesson complete'],['goal','decision',13,2,'Daily goal reached?'],['streak','process',14,1,'Streak +1','system'],['end','terminal',15,2,'END','Back to Home'],['m24','screen',5,4,'M-24','Plans'],['m25','screen',6,4,'M-25','Checkout'],['pay','decision',7,4,'Payment OK?'],['m26','screen',8,4,'M-26','Payment success'],['dec','process',7,5,'Card declined','Input Error + retry'],['end2','terminal',9,4,'END','Back to Home']];
for(const n of nodes) await node(...n);
let arrows=0;
async function edge(a,b,lab,mode,lane){ const A=N[a],B=N[b]; let pts;
  if(mode==='down') pts=[[A.cx,A.b],[B.cx,B.t]]; else if(mode==='up') pts=[[A.cx,A.t],[B.cx,B.b]];
  else if(mode==='back') pts=lane<A.cy?[[A.cx,A.t],[A.cx,lane],[B.cx,lane],[B.cx,B.t]]:[[A.cx,A.b],[A.cx,lane],[B.cx,lane],[B.cx,B.b]];
  else if(A.cy===B.cy) pts=[[A.r,A.cy],[B.l,B.cy]];
  else if(mode==='branch') pts=B.cy<A.cy?[[A.cx,A.t],[A.cx,B.cy],[B.l,B.cy]]:[[A.cx,A.b],[A.cx,B.cy],[B.l,B.cy]];
  else if(mode==='merge') pts=[[A.r,A.cy],[B.cx,A.cy],[B.cx,B.cy<A.cy?B.b:B.t]];
  else { const mx=(A.r+B.l)/2; pts=[[A.r,A.cy],[mx,A.cy],[mx,B.cy],[B.l,B.cy]]; }
  const v=figma.createVector(); root.appendChild(v); v.name=`arrow ${a}→${b}`; await v.setVectorNetworkAsync({vertices:pts.map((p,i)=>({x:p[0],y:p[1],strokeCap:i===pts.length-1?'ARROW_LINES':'NONE'})),segments:pts.slice(1).map((_,i)=>({start:i,end:i+1})),regions:[]}); v.strokes=[P(V.ts)]; v.strokeWeight=2; v.strokeJoin='ROUND'; arrows++;
  if(lab){ const col=/^Yes/.test(lab)?'success':/^No/.test(lab)?'error':'ts'; let [p0,p1]=pts; if(mode==='branch'||mode==='merge'){ p0=pts[pts.length-2]; p1=pts[pts.length-1]; if(mode==='branch'){p0=pts[0];p1=pts[1];} }
    const t=figma.createText(); root.appendChild(t); await t.setTextStyleIdAsync(S.labelS.id); t.characters=lab; t.fills=[P(V[col])]; t.name='arrow label';
    if(p0[1]===p1[1]){ t.x=Math.min(p0[0],p1[0])+10; t.y=p0[1]-24; } else { t.x=p0[0]+10; t.y=(p0[1]+p1[1])/2-10; } } }
const E=[['start','acc'],['acc','m01','No','branch'],['acc','m03','Yes','branch'],['m01','m02','Get started'],['m02','m04','Create account'],['m04','m07','Start learning','merge'],['m03','cred','Log in'],['cred','m07','Yes','merge'],['cred','m03','No: show error','back',N.cred.b+50],['m07','m27','Profile tab','up'],['m27','m28','Settings'],['m28','out','Log out'],['m07','m08','Lessons tab'],['m08','q','Start lesson'],['q','chk','Check'],['chk','ok'],['ok','m11','Yes','branch'],['ok','m14','No','branch'],['m11','more','Continue','merge'],['m14','more','Got it','merge'],['more','q','Yes: next question','back',N.m11.t-70],['more','m15','No'],['m15','goal'],['goal','streak','Yes','branch'],['goal','end','No'],['streak','end','Home','merge'],['m07','m24','Plans tab','down'],['m24','m25','Try Plus'],['m25','pay','Start trial'],['pay','m26','Yes'],['pay','dec','No','down'],['dec','m25','Retry','merge'],['m26','end2','Continue']];
for(const e of E) await edge(...e);
const lg=figma.createAutoLayout('VERTICAL',{name:'legend'}); root.appendChild(lg); lg.fills=[P(V.card)]; lg.strokes=[P(V.border)]; lg.strokeWeight=1; rad(lg,V.rmd); lg.paddingLeft=lg.paddingRight=lg.paddingTop=lg.paddingBottom=16; for(const p of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) lg.setBoundVariable(p,V.s16); lg.itemSpacing=8; lg.setBoundVariable('itemSpacing',V.s8); lg.x=80; lg.y=1280;
for(const [t,st] of [['Legend','h3'],['Yellow pill — start / end','bodyS'],['White box with ID — screen (see pages 02–05)','bodyS'],['Diamond — decision with Yes / No branches','bodyS'],['Grey box — system action','bodyS'],['Arrow + label — user action that leads to the next step','bodyS']]){ const x=figma.createText(); lg.appendChild(x); await x.setTextStyleIdAsync(S[st].id); x.characters=t; x.fills=[P(V[st==='h3'?'tp':'ts'])]; }
return {root:root.id,nodes:nodes.length,arrows};