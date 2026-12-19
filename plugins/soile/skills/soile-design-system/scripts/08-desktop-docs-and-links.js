// 08 · Desktop Light — labels, notes, arrows, prototype links, flow starts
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
const page=await SOILE.page('04 · Desktop — Light'); await figma.setCurrentPageAsync(page);
// Lesson logic (1.4.2): a lesson bar = answered questions / questions in this lesson (Q1 starts empty);
// the daily goal bar is Success only when the goal is reached. h = lesson header, g = goal or stat card, u = any other bar.
const BARS={'M-04':{h:[0,30]},'M-05':{h:[0,70]},'M-06':{h:[0,100]},'M-07':{g:['Accent',70],u:[0,30]},'M-35':{u:[0,30]},
 'M-10':{h:[0,0]},'M-11':{h:[0,30]},'M-12':{h:[0,30]},'M-13':{h:[0,70]},'M-14':{h:[0,100]},'M-39':{h:[0,100]},'M-15':{g:['Accent',90]},
 'M-16':{h:[0,0]},'M-17':{h:[0,30]},'M-18':{h:[0,50]},'M-40':{h:[0,80]},'M-41':{h:[0,100]},'M-19':{g:['Success',100]},
 'M-20':{h:[0,0]},'M-21':{h:[0,30]},'M-22':{h:[0,50]},'M-42':{h:[0,80]},'M-23':{g:['Success',100]},
 'M-55':{h:[0,30]},'M-56':{h:[0,30]},'M-57':{h:[0,50]},'M-58':{h:[0,80]},
 'D-01':{g:['Accent',70],u:[0,30]},'D-02':{g:[0,30]},'D-03':{u:[0,0]},'D-04':{u:[0,30]},'D-05':{g:['Accent',90]}};
for(const f of page.findAll(n=>n.type==='FRAME'&&/^[MD]-\d+ · /.test(n.name))){ const w=BARS[f.name.split(' ')[0]]; if(!w) continue;
 for(const b of f.findAll(n=>n.type==='INSTANCE'&&/progress/i.test(n.name)&&n.componentProperties&&n.componentProperties.Value)){ const k=/header/i.test(b.parent.name)?'h':/goal|Stat card/i.test(b.parent.name)?'g':'u'; const t=w[k]; if(t) b.setProperties({Tone:t[0]||b.componentProperties.Tone.value,Value:String(t[1])}); } }
if(page.findOne(n=>n.name==='doc/label D-01')) return {skipped:true};
const VK={page:'7f9d5f63c9405851cc3fccf547e400355e90bdf2',accent:'2101c417cc19b8ae2231868683d1efedc3f645ec',ts:'7b36624e8c1d053dafaaeac42259c267d3cfd231',card:'cb1ae822465b67f9bbc12619b03f55c916074e06',ta:'8d25dacfdabc1bae968ab72c2391147e6fc004af',s4:'067a4f07484ac0d2288d80ae81ba1e4e302d44ff',s8:'6c24a491131704bb2b82e85ab5ba1125964d2723',rmd:'cd334c278c7b389784ad7a67301a970d729fcefa'};
const SK={bodyS:'803dd36c083a56cb64b39b263529fe34df7a6376',labelS:'1eaccd45fbb9a4fe7528646d499531d444ec368e'};
const V={}; for(const [n,k] of Object.entries(VK)) V[n]=await SOILE.v(k);
const S={}; for(const [n,k] of Object.entries(SK)){ S[n]=await SOILE.s(k); await figma.loadFontAsync(S[n].fontName); }
for(const s of ['Regular','Bold','SemiBold','ExtraBold']) await figma.loadFontAsync({family:'Nunito',style:s});
const THEME=await figma.variables.getVariableCollectionByIdAsync(V.page.variableCollectionId); const MODE=THEME.modes.find(m=>m.name==='Light').modeId;
const P=v=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
const LBL=await SOILE.doc('Doc / Screen label'), NOTE=await SOILE.doc('Doc / Note');
const D={'D-01':['Desktop daily hub: next lesson, course, stats in a sidebar.','Continue lesson; open a unit; use Top nav.','Mobile equivalent: M-07. New user → first-lesson card.'],
'D-02':['Unit detail with all lessons and unit progress.','Start the current lesson; Home via Top nav.','Mobile equivalent: M-09. Locked lessons not clickable.'],
'D-03':['Lesson question in a 600 px column; global nav hidden.','Select an answer, Check; × closes the lesson.','Mobile equivalent: M-10 (there × asks first: M-37). Check disabled until a choice.'],
'D-04':['Result feedback pinned to the bottom of the column.','Continue to the next step.','Mobile equivalent: M-11; Wrong variant like M-14.'],
'D-05':['Lesson summary and daily goal.','Continue to Home.','Mobile equivalent: M-15. No mistakes → Review mistakes is hidden.'],
'D-06':['Paywall with plans side by side.','Choose a plan, start the trial; Profile/Home via Top nav.','Mobile equivalent: M-24. Plus users see Manage subscription.'],
'D-07':['Profile: stats in one row, settings and plan.','Check stats and settings, Upgrade to Plus.','Mobile equivalent: M-27 + M-28. Settings are read-only rows here; they are changed in the app (M-51, M-52).'],
'D-08':['Confirm that the Plus trial started and what is unlocked.','Start learning.','Mobile equivalent: M-26. Desktop demo skips the payment form (mobile: M-25 → M-46).']};
const L=[['D-01','D-02','unit/2','Open Unit 2'],['D-01','D-03','lesson card','Continue lesson'],['D-01','D-06','link/Plans','Plans'],['D-01','D-07','link/Profile','Profile'],
['D-02','D-03','button/primary','Start lesson 3'],['D-02','D-01','link/Home','Home'],['D-03','D-04','button/primary','Check','SMART'],['D-04','D-05','feedback','Continue'],['D-05','D-01','button/primary','Continue'],
['D-06','D-07','link/Profile','Profile'],['D-06','D-01','link/Home','Home'],['D-07','D-06','button/primary','Upgrade to Plus'],['D-07','D-01','link/Home','Home'],['D-06','D-08','button/primary','Try Plus free'],['D-08','D-01','button/primary','Start learning']];
// X · prototype links without canvas arrows (1.4.3 flow audit): the rest of Top nav, lesson row, × in lessons
const X=[['D-01','D-02','link/Lessons','Lessons'],['D-01','D-07','avatar','Avatar'],['D-02','D-03','lesson/3','Lesson 3'],['D-02','D-06','link/Plans','Plans'],['D-02','D-07','link/Profile|avatar','Profile'],['D-03','D-01','close','Close ×'],['D-04','D-01','close','Close ×'],
['D-06','D-02','link/Lessons','Lessons'],['D-06','D-07','avatar','Avatar'],['D-07','D-02','link/Lessons','Lessons'],['D-07','D-06','link/Plans','Plans']];
const frames={}, secOf={};
for(const s of page.children.filter(n=>n.type==='SECTION')) for(const f of s.children.filter(n=>n.type==='FRAME')){ const id=f.name.split(' · ')[0]; frames[id]=f; secOf[id]=s; }
const nameOf=id=>frames[id].name.split(' · ').slice(1).join(' · '), flowShort=id=>secOf[id].name.split(' · ')[0];
const out={labels:0,notes:0,arrows:0,links:0,missing:[]}; const noteBottom={};
for(const [id,f] of Object.entries(frames)){ const s=secOf[id];
  const l=LBL.createInstance(); s.appendChild(l); l.name='doc/label '+id; l.setExplicitVariableModeForCollection(THEME,MODE); const lk=Object.keys(l.componentProperties); l.setProperties({[lk.find(k=>k.startsWith('ID'))]:id,[lk.find(k=>k.startsWith('Name'))]:nameOf(id),[lk.find(k=>k.startsWith('Flow'))]:flowShort(id)}); l.x=f.x; l.y=f.y-16-l.height; out.labels++;
  const n=NOTE.createInstance(); s.appendChild(n); n.name='doc/note '+id; n.setExplicitVariableModeForCollection(THEME,MODE); const nk=Object.keys(n.componentProperties); const [g,a,e]=D[id]; n.setProperties({[nk.find(k=>k.startsWith('Goal'))]:g,[nk.find(k=>k.startsWith('User actions'))]:a,[nk.find(k=>k.startsWith('Next'))]:[...L,...X].filter(x=>x[0]===id).map(x=>`${x[3]} → ${x[1]} ${nameOf(x[1])}`).join('\n'),[nk.find(k=>k.startsWith('Edge'))]:e}); n.resize(480,n.height); n.x=f.x; n.y=f.y+f.height+24; noteBottom[id]=n.y+n.height; out.notes++; }
async function arrow(sec,pts,name){ const v=figma.createVector(); sec.appendChild(v); v.name=name; await v.setVectorNetworkAsync({vertices:pts.map((p,i)=>({x:p[0],y:p[1],strokeCap:i===pts.length-1?'ARROW_LINES':'NONE'})),segments:pts.slice(1).map((_,i)=>({start:i,end:i+1})),regions:[]}); v.strokes=[P(V.accent)]; v.strokeWeight=2; v.strokeJoin='ROUND'; }
async function label(sec,text,x,y,w,center=true){ const t=figma.createText(); sec.appendChild(t); await t.setTextStyleIdAsync(S.bodyS.id); t.characters=text; t.fills=[P(V.ts)]; t.textAutoResize='HEIGHT'; t.resize(w,t.height); if(center) t.textAlignHorizontal='CENTER'; t.x=x; t.y=y; t.name='doc/arrow label'; }
const lane={}, ex={};
for(const [from,to,trig,lab,tr] of L){ const f=frames[from], t=frames[to];
  let node = trig==='lesson card' ? (f.findOne(n=>n.name==='lesson card')?.findOne(n=>n.type==='INSTANCE'&&/Button|Variant=/.test(n.name))||f.findOne(n=>n.name==='lesson card')) : trig==='feedback' ? (f.findOne(n=>n.name==='feedback')?.findOne(n=>n.type==='INSTANCE'&&/Button|Variant=/.test(n.name))||f.findOne(n=>n.name==='feedback')) : f.findOne(n=>n.name===trig);
  if(node){ await node.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:[{type:'NODE',destinationId:t.id,navigation:'NAVIGATE',transition:tr==='SMART'?{type:'SMART_ANIMATE',easing:{type:'EASE_OUT'},duration:0.3}:{type:'DISSOLVE',easing:{type:'EASE_OUT'},duration:0.2},preserveScrollPosition:false}]}]); out.links++; } else out.missing.push(from+' '+trig);
  const sec=secOf[from];
  if(secOf[to]===sec && t.x===f.x+1640){ const y=f.y+512; await arrow(sec,[[f.x+1440+16,y],[t.x-16,y]],`doc/arrow ${from}→${to}`); await label(sec,lab,f.x+1440+16,y-28,168); out.arrows++; }
  else if(secOf[to]===sec){ const k=(lane[sec.id]=(lane[sec.id]||0)+1); const base=Math.max(...Object.keys(frames).filter(i=>secOf[i]===sec).map(i=>noteBottom[i])); const ly=base+24+k*36; const sx=f.x+(t.x>f.x?1100:340), tx=t.x+(t.x>f.x?340:1100);
    await arrow(sec,[[sx,(sx<f.x+480?noteBottom[from]:f.y+f.height)+4],[sx,ly],[tx,ly],[tx,(tx<t.x+480?noteBottom[to]:t.y+t.height)+6]],`doc/arrow ${from}→${to}`); await label(sec,`${lab} → ${to}`,Math.min(sx,tx)+8,ly-22,Math.abs(tx-sx)-16,false); out.arrows++; }
  else { const k=(ex[from]=(ex[from]||0)+1); const y=f.y+600+(k-1)*72; await arrow(sec,[[f.x+1440+8,y],[f.x+1440+36,y]],`doc/arrow ${from}→${to}`);
    const pill=figma.createAutoLayout('VERTICAL',{name:`doc/exit ${from}→${to}`}); sec.appendChild(pill); pill.setExplicitVariableModeForCollection(THEME,MODE); pill.fills=[P(V.card)]; pill.strokes=[P(V.accent)]; pill.strokeWeight=1; pill.cornerRadius=12; for(const r of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) pill.setBoundVariable(r,V.rmd); pill.paddingLeft=pill.paddingRight=8; pill.paddingTop=pill.paddingBottom=4; pill.setBoundVariable('paddingLeft',V.s8); pill.setBoundVariable('paddingRight',V.s8); pill.setBoundVariable('paddingTop',V.s4); pill.setBoundVariable('paddingBottom',V.s4); pill.itemSpacing=4; pill.setBoundVariable('itemSpacing',V.s4); pill.resize(150,40); pill.counterAxisSizingMode='FIXED'; pill.primaryAxisSizingMode='AUTO';
    for(const [st,tx2,col] of [['labelS',`→ ${to} · ${nameOf(to)}`,'ta'],['bodyS',`${lab} · ${flowShort(to)}`,'ts']]){ const a=figma.createText(); pill.appendChild(a); await a.setTextStyleIdAsync(S[st].id); a.characters=tx2; a.fills=[P(V[col])]; a.layoutSizingHorizontal='FILL'; a.textAutoResize='HEIGHT'; }
    pill.x=f.x+1440+40; pill.y=y-16; out.arrows++; } }
for(const [from,to,trig] of X) for(const one of trig.split('|')){ const node=frames[from].findOne(n=>n.name===one); if(!node){ out.missing.push('X '+from+' '+one); continue; }
  await node.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:[{type:'NODE',destinationId:frames[to].id,navigation:'NAVIGATE',transition:{type:'DISSOLVE',easing:{type:'EASE_OUT'},duration:0.2},preserveScrollPosition:false}]}]); out.links++; }
for(const s of page.children.filter(n=>n.type==='SECTION')){ let mb=0,mr=0; for(const c of s.children){ mb=Math.max(mb,c.y+c.height); mr=Math.max(mr,c.x+c.width);} s.resizeWithoutConstraints(Math.max(s.width,mr+80),mb+100); }
let y=0; for(const s of page.children.filter(n=>n.type==='SECTION').sort((a,b)=>a.y-b.y)){ s.y=y; y+=s.height+300; }
page.flowStartingPoints=[{nodeId:frames['D-01'].id,name:'Flow D1 · Learning'},{nodeId:frames['D-06'].id,name:'Flow D2 · Plans & profile'}];
return out;