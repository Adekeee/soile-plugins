// 10 · User flow — block diagram of the whole product (60 mobile screens, 8 flows)
const REBUILD=false;  // true = replace the existing diagram; false = skip when it exists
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
const old=page.children.find(n=>n.name==='User flow — Soile (block diagram)'); if(old){ if(!REBUILD) return {skipped:true}; old.remove(); }
const VK={page:'7f9d5f63c9405851cc3fccf547e400355e90bdf2',card:'cb1ae822465b67f9bbc12619b03f55c916074e06',raised:'40ed1cbbca486f3f0e90376566e0a405f84f1c6f',strong:'4c16c04fa57512ecab747c0010848ace037b7b4a',border:'5bc281449ebeb88beb356c8c723f283e3b8fb65b',accent:'2101c417cc19b8ae2231868683d1efedc3f645ec',primary:'db03365069d29c515c3913f7443a9f1e583fcfdb',onp:'827dec657a2ec259335d444838e4654360ae20f7',tp:'d21eebf2031d8065c4a7b12e2a455a44fed35834',ts:'7b36624e8c1d053dafaaeac42259c267d3cfd231',ta:'8d25dacfdabc1bae968ab72c2391147e6fc004af',success:'a5b2e35a00140167d3a95b90bb8f1657bca69731',error:'e42b1e6bb37b7164eb7d40cc56a0bd6d5a4f0358',rmd:'cd334c278c7b389784ad7a67301a970d729fcefa',rfull:'67d8c6574dc75b04494b3172e0e8f97f6de67e9f',s4:'067a4f07484ac0d2288d80ae81ba1e4e302d44ff',s8:'6c24a491131704bb2b82e85ab5ba1125964d2723',s12:'ba705419678258c0220a2be9325a46db2618e74a',s16:'ca8e0b991c7f77dcfc374cbcc7d536c070273f20'};
const SK={h1:'fdee17db247c15dfcaa1fe970de77a83ed262d5b',h3:'59e979690cf09c9e881a27484f03ca31d5943f67',bodyM:'cd422e932f3fb0bf370afe73a05fc11c291dec0c',bodyS:'803dd36c083a56cb64b39b263529fe34df7a6376',labelS:'1eaccd45fbb9a4fe7528646d499531d444ec368e'};
const V={}; for(const [n,k] of Object.entries(VK)) V[n]=await SOILE.v(k);
const S={}; for(const [n,k] of Object.entries(SK)){ S[n]=await SOILE.s(k); await figma.loadFontAsync(S[n].fontName); }
const THEME=await figma.variables.getVariableCollectionByIdAsync(V.page.variableCollectionId); const MODE=THEME.modes.find(m=>m.name==='Light').modeId;
const P=v=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
const rad=(n,v)=>{n.cornerRadius=1; for(const r of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) n.setBoundVariable(r,v);};
const OX=200, OY=430, CW=300, RH=190; const W=OX+15*CW+260, H=OY+7*RH+140; // rows -1…7
const root=figma.createFrame(); page.appendChild(root); root.name='User flow — Soile (block diagram)'; root.resize(W,H); root.fills=[P(V.page)]; root.setExplicitVariableModeForCollection(THEME,MODE);
async function text(p,c,st,col,x,y,w,align='LEFT'){ const t=figma.createText(); p.appendChild(t); await t.setTextStyleIdAsync(S[st].id); t.characters=c; t.fills=[P(V[col])]; t.textAutoResize='HEIGHT'; t.resize(w,t.height); t.textAlignHorizontal=align; t.x=x; t.y=y; return t; }
await text(root,'Soile — user flow (block diagram)','h1','tp',80,56,2000);
await text(root,'How a learner moves through the app. White boxes = screens (IDs match the labels on pages 02–05), diamonds = decisions, yellow pills = start / end, grey boxes = system actions. Arrow labels = the user action or the answer to a decision.','bodyM','ts',80,112,2000);
const N={};
async function node(id,type,col,row,l1,l2){ const cx=OX+col*CW, cy=OY+row*RH; let w,h;
  if(type==='decision'){ w=160; h=124; const g=figma.createPolygon(); root.appendChild(g); g.pointCount=4; g.resize(w,h); g.x=cx-w/2; g.y=cy-h/2; g.fills=[P(V.raised)]; g.strokes=[P(V.accent)]; g.strokeWeight=2; g.name='decision/'+id; await text(root,l1,'labelS','tp',cx-56,cy-20,112,'CENTER'); }
  else { const f=figma.createAutoLayout('VERTICAL',{name:type+'/'+id}); root.appendChild(f); f.counterAxisAlignItems='CENTER'; f.primaryAxisAlignItems='CENTER'; f.itemSpacing=4; f.setBoundVariable('itemSpacing',V.s4); f.paddingLeft=f.paddingRight=12; f.paddingTop=f.paddingBottom=8; for(const [p,v] of [['paddingLeft',V.s12],['paddingRight',V.s12],['paddingTop',V.s8],['paddingBottom',V.s8]]) f.setBoundVariable(p,v);
    w=type==='terminal'?170:200; h=64; f.resize(w,h); f.primaryAxisSizingMode='FIXED'; f.counterAxisSizingMode='FIXED';
    if(type==='terminal'){ f.fills=[P(V.primary)]; rad(f,V.rfull); } else if(type==='screen'){ f.fills=[P(V.card)]; f.strokes=[P(V.accent)]; f.strokeWeight=1.5; rad(f,V.rmd); } else { f.fills=[P(V.strong)]; rad(f,V.rmd); }
    for(const [c,st,col] of [[l1,'labelS',type==='terminal'?'onp':type==='screen'?'ta':'tp'],[l2,'bodyS',type==='terminal'?'onp':'tp']]){ if(!c) continue; const a=figma.createText(); f.appendChild(a); await a.setTextStyleIdAsync(S[st].id); a.characters=c; a.fills=[P(V[col])]; a.textAlignHorizontal='CENTER'; a.layoutSizingHorizontal='FILL'; a.textAutoResize='HEIGHT'; }
    f.x=cx-w/2; f.y=cy-h/2; }
  N[id]={cx,cy,l:cx-w/2,r:cx+w/2,t:cy-h/2,b:cy+h/2}; }
const nodes=[ // [id, type, column, row, line 1, line 2]
['start','terminal',0,2,'START','Open the app'],['acc','decision',1,2,'Has an account?'],['m01','screen',2,1,'M-01','Welcome'],['m02','screen',3,1,'M-02','Sign up'],['m04','screen',4,1,'M-04 → M-06 · M-33','Onboarding + reminder'],
['m03','screen',2,3,'M-03','Log in'],['cred','decision',3,3,'Credentials OK?'],['m29','screen',3,4,'M-29','Log in · Error'],['m30','screen',4,4,'M-30 → M-32','Reset password by email'],
['m07','screen',5,2,'M-07 · M-34','Home · Streak'],['m27','screen',5,0,'M-27','Profile'],['m48','screen',5,-1,'M-48 → M-51','Words, awards, daily goal'],['m28','screen',6,0,'M-28 · M-52','Settings · Language'],['out','terminal',7,0,'END','Log out → M-03'],
['m08','screen',6,2,'M-08 · M-09 · M-36','Lessons → Unit → Preview'],['m35','screen',6,3,'M-35','Unit is locked'],['q','screen',7,2,'M-10 … M-42','Question (8 types)'],['m37','screen',7,3,'M-37','Leave the lesson?'],['chk','process',8,2,'Check answer','system'],['ok','decision',9,2,'Answer correct?'],['m11','screen',10,1,'M-11 · M-41','Correct sheet'],['m14','screen',10,3,'M-14','Wrong sheet'],['more','decision',11,2,'More questions?'],['m15','screen',12,2,'M-15 · M-19 · M-23','Lesson complete'],['m38','screen',12,3,'M-38 → M-39','Review mistakes'],['goal','decision',13,2,'Daily goal reached?'],['streak','screen',14,1,'M-43','Streak extended'],['end','terminal',15,2,'END','Back to Home'],
['m24','screen',5,4,'M-24 · M-44','Plans · Details'],['m25','screen',6,4,'M-25 · M-45','Checkout: card or Kaspi'],['m46','process',7,4,'M-46 Processing','system asks the bank'],['pay','decision',8,4,'Payment OK?'],['m26','screen',9,4,'M-26','Payment success'],['end2','terminal',10,4,'END','Back to Home'],['m47','screen',8,5,'M-47','Card declined'],
['m53','screen',5,6,'M-53 → M-54','Situation → Brief'],['m55','screen',6,6,'M-55 · M-58','Dialogue: your turn'],['m56','screen',7,6,'M-56','Speak aloud'],['pron','process',8,6,'Check pronunciation','system'],['m57','screen',9,6,'M-57','Word-by-word feedback'],['turns','decision',10,6,'More turns?'],['m59','screen',11,6,'M-59','Dialogue complete'],['lim','decision',12,6,'One more dialogue?'],['end3','terminal',13,6,'END','Back to Home'],['m60','screen',12,7,'M-60','Free limit reached'],['plus','terminal',13,7,'TO PLANS','See Plus → M-24']];
for(const n of nodes) await node(...n);
let arrows=0; const RY=r=>OY+r*RH;
async function edge(a,b,lab,mode,arg){ const A=N[a],B=N[b]; let pts, seg=0;
  if(mode==='down') pts=[[A.cx,A.b],[B.cx,B.t]]; else if(mode==='up') pts=[[A.cx,A.t],[B.cx,B.b]];
  else if(mode==='ret') pts=A.cy>B.cy?[[A.cx+60,A.t],[A.cx+60,B.b]]:[[A.cx+60,A.b],[A.cx+60,B.t]]; // parallel way back
  else if(mode==='back'){ const o=arg.off||0; pts=arg.y<A.cy?[[A.cx,A.t],[A.cx,arg.y],[B.cx+o,arg.y],[B.cx+o,B.t]]:[[A.cx,A.b],[A.cx,arg.y],[B.cx+o,arg.y],[B.cx+o,B.b]]; seg=1; }
  else if(mode==='via'){ pts=arg; seg=2; }
  else if(mode==='branch') pts=B.cy<A.cy?[[A.cx,A.t],[A.cx,B.cy],[B.l,B.cy]]:[[A.cx,A.b],[A.cx,B.cy],[B.l,B.cy]];
  else if(mode==='merge') pts=[[A.r,A.cy],[B.cx,A.cy],[B.cx,B.cy<A.cy?B.b:B.t]];
  else if(mode==='mergeL') pts=[[A.l,A.cy],[B.cx,A.cy],[B.cx,B.cy<A.cy?B.b:B.t]];
  else if(A.cy===B.cy) pts=[[A.r,A.cy],[B.l,B.cy]];
  else { const mx=arg||(A.r+B.l)/2; pts=[[A.r,A.cy],[mx,A.cy],[mx,B.cy],[B.l,B.cy]]; }
  const v=figma.createVector(); root.appendChild(v); v.name=`arrow ${a}→${b}`; await v.setVectorNetworkAsync({vertices:pts.map((p,i)=>({x:p[0],y:p[1],strokeCap:i===pts.length-1?'ARROW_LINES':'NONE'})),segments:pts.slice(1).map((_,i)=>({start:i,end:i+1})),regions:[]}); v.strokes=[P(V.ts)]; v.strokeWeight=2; v.strokeJoin='ROUND'; arrows++;
  if(lab){ const col=/^Yes/.test(lab)?'success':/^No/.test(lab)?'error':'ts'; const p0=pts[seg], p1=pts[seg+1]; const t=figma.createText(); root.appendChild(t); await t.setTextStyleIdAsync(S.labelS.id); t.characters=lab; t.fills=[P(V[col])]; t.name='arrow label';
    if(p0[1]===p1[1]){ t.x=Math.min(p0[0],p1[0])+10; t.y=p0[1]-24; } else if(mode==='down'&&arg==='left'){ t.x=p0[0]-10-t.width; t.y=(p0[1]+p1[1])/2-10; } else { t.x=p0[0]+10; t.y=(mode==='via'?RY(5):(p0[1]+p1[1])/2)-10; } } }
const hx=N.m07.cx;
const E=[['start','acc'],['acc','m01','No','branch'],['acc','m03','Yes','branch'],['m01','m02','Get started'],['m02','m04','Sign up'],['m04','m07','Start learning','merge'],['m03','cred','Log in'],['cred','m07','Yes','elbow',hx-150],['cred','m29','No','down'],['m29','m03','Try again','mergeL'],['m29','m30','Forgot'],['m30','m07','','elbow',hx-150],
['m07','m27','Profile tab','up'],['m27','m48','Open a card','up'],['m27','m28','Settings'],['m28','out','Log out'],['m07','m08','Lessons tab'],['m08','m35','Locked unit','down','left'],['m35','m08','','ret'],['m08','q','Start lesson'],['q','m37','Close ×','down','left'],['m37','q','Stay','ret'],['m37','m07','Leave lesson','back',{y:RY(3.42),off:88}],['q','chk','Check'],['chk','ok'],['ok','m11','Yes','branch'],['ok','m14','No','branch'],['m11','more','Continue','merge'],['m14','more','Got it','merge'],['more','q','Yes: next question','back',{y:RY(0.55)}],['more','m15','No'],['m15','m38','Review','down'],['m38','goal','Fixed','merge'],['m15','goal'],['goal','streak','Yes','branch'],['goal','end','No'],['streak','end','Home','merge'],
['m07','m24','Plans tab','down'],['m24','m25','Try Plus'],['m25','m46','Pay'],['m46','pay'],['pay','m26','Yes'],['pay','m47','No','down'],['m47','m25','Retry or Kaspi','mergeL'],['m26','end2','Continue'],
['m07','m53','Speaking practice','via',[[hx-60,N.m07.b],[hx-60,RY(3.42)],[hx-125,RY(3.42)],[hx-125,RY(6)],[N.m53.l,RY(6)]]],['m53','m55','Start'],['m55','m56','Tap to speak'],['m56','pron','Done'],['pron','m57'],['m57','m56','Say it again','back',{y:RY(5.55)}],['m57','turns','Continue'],['turns','m55','Yes: next turn','back',{y:RY(6.55)}],['turns','m59','No'],['m59','lim'],['lim','end3','No'],['lim','m60','Yes','down'],['m60','plus','See Plus']];
for(const e of E) await edge(...e);
const lg=figma.createAutoLayout('VERTICAL',{name:'legend'}); root.appendChild(lg); lg.fills=[P(V.card)]; lg.strokes=[P(V.border)]; lg.strokeWeight=1; rad(lg,V.rmd); for(const p of ['paddingLeft','paddingRight','paddingTop','paddingBottom']){ lg[p]=16; lg.setBoundVariable(p,V.s16); } lg.itemSpacing=8; lg.setBoundVariable('itemSpacing',V.s8); lg.x=80; lg.y=RY(5.6);
for(const [t,st] of [['Legend','h3'],['Yellow pill — start / end','bodyS'],['White box with ID — screen (see pages 02–05)','bodyS'],['Diamond — decision with Yes / No branches','bodyS'],['Grey box — system action','bodyS'],['Arrow + label — user action that leads to the next step','bodyS'],['Bottom row — new feature «Сөйлесу», speaking practice','bodyS']]){ const x=figma.createText(); lg.appendChild(x); await x.setTextStyleIdAsync(S[st].id); x.characters=t; x.fills=[P(V[st==='h3'?'tp':'ts'])]; }
return {root:root.id,nodes:nodes.length,arrows};
