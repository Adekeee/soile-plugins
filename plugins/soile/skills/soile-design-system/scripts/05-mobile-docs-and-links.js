// 05 · Mobile Light — labels, notes (comments), arrows, prototype links, flow starting points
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
const page=await SOILE.page('02 · Mobile — Light'); await figma.setCurrentPageAsync(page);
if(page.findOne(n=>n.name==='doc/label M-01')) return {skipped:true};
const VK={page:'7f9d5f63c9405851cc3fccf547e400355e90bdf2',accent:'2101c417cc19b8ae2231868683d1efedc3f645ec',ts:'7b36624e8c1d053dafaaeac42259c267d3cfd231',tp:'d21eebf2031d8065c4a7b12e2a455a44fed35834',card:'cb1ae822465b67f9bbc12619b03f55c916074e06',border:'5bc281449ebeb88beb356c8c723f283e3b8fb65b',ta:'8d25dacfdabc1bae968ab72c2391147e6fc004af',s4:'067a4f07484ac0d2288d80ae81ba1e4e302d44ff',s8:'6c24a491131704bb2b82e85ab5ba1125964d2723',rmd:'cd334c278c7b389784ad7a67301a970d729fcefa'};
const SK={bodyS:'803dd36c083a56cb64b39b263529fe34df7a6376',labelS:'1eaccd45fbb9a4fe7528646d499531d444ec368e'};
const V={}; for(const [n,k] of Object.entries(VK)) V[n]=await SOILE.v(k);
const S={}; for(const [n,k] of Object.entries(SK)){ S[n]=await SOILE.s(k); await figma.loadFontAsync(S[n].fontName); }
for(const s of ['Regular','Bold','SemiBold','ExtraBold']) await figma.loadFontAsync({family:'Nunito',style:s});
const THEME=await figma.variables.getVariableCollectionByIdAsync(V.page.variableCollectionId); const MODE=THEME.modes.find(m=>m.name==='Light').modeId;
const P=v=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
const LBL=await SOILE.doc('Doc / Screen label'), NOTE=await SOILE.doc('Doc / Note');
const D={
'M-01':['First impression: explain the value in one sentence and start sign-up.','Tap Get started, or go to log in.','No network → retry banner; returning user is sent to Log in.'],
'M-02':['Create an account fast (social or email).','Continue with Google; fill name, email, password; Create account.','Email taken → Input Error + "Log in instead"; weak password → helper text.'],
'M-03':['Returning user logs in.','Apple / email + password; Forgot password.','Wrong password → Input Error; 5 failures → reset link.'],
'M-04':['Learn the motivation to personalise lessons.','Choose one reason, Continue. Back returns to sign-up.','Nothing selected → Continue disabled.'],
'M-05':['Place the learner at the right level.','Choose a level, Continue.','"I can hold a conversation" → offer a placement test later.'],
'M-06':['Set a daily goal that drives the streak.','Choose minutes per day, Start learning.','Goal can be changed later in Settings (M-28).'],
'M-07':['Daily hub: one next lesson, progress, streak.','Continue lesson; open a unit; switch tabs.','New user → "Start your first lesson" card; streak 0 hides the flame.'],
'M-08':['Course map: all units and what is locked.','Open the current unit; Home tab.','Locked units show the unlock rule instead of a chevron.'],
'M-09':['Unit detail: lessons in order with status.','Start lesson 3, or open lessons 4–5; back to Lessons.','Locked lessons are not tappable; finished lessons can be replayed.'],
'M-10':['Recognise a word: choose its meaning.','Select an option, Check. Close (×) exits the lesson.','Check is disabled until an option is selected.'],
'M-11':['Positive feedback after a correct answer.','Continue to the next question.','Sheet blocks the answers so the result cannot be changed.'],
'M-12':['Train listening without seeing the word.','Play audio (repeat), choose, Check.','Muted device → show the word as a hint after 2 plays.'],
'M-13':['Active recall: type the translation.','Type with the keyboard, Check.','Typos within one letter are accepted; punctuation ignored.'],
'M-14':['Explain the mistake without punishment.','Read the correct answer, Got it.','Wrong answers are repeated at the end of the lesson.'],
'M-15':['Celebrate and show progress toward the daily goal.','Continue to Home or Review mistakes.','Goal reached → Progress bar turns success green.'],
'M-16':['Lesson 4 starts: family vocabulary.','Choose the meaning, Check.','Same rules as M-10.'],
'M-17':['Use a word in context (fill the gap).','Choose the missing word, Check.','Wrong → Feedback sheet Wrong with the full sentence.'],
'M-18':['Connect Kazakh words with meanings (match pairs).','Tap a Kazakh word, then its meaning; Check.','Substitute: Chip (no Match pair component in the system yet).'],
'M-19':['Lesson 4 complete, daily goal reached.','Continue back to the unit.','Unlocks lesson 5 in M-09.'],
'M-20':['Lesson 5 starts: numbers.','Choose the meaning, Check.','Same rules as M-10.'],
'M-21':['Quick true/false check of a fact.','Choose True or False, Check.','Only two options → larger tap targets.'],
'M-22':['Produce a sentence (build from words).','Tap words in order; tap again to remove; Check.','Substitute: Chip (no Word tile component yet).'],
'M-23':['Lesson 5 complete, goal exceeded.','Continue to Home.','Exceeding the goal adds a streak bonus.'],
'M-24':['Paywall: compare plans, start a trial.','Choose yearly or monthly; Try Plus free.','Already Plus → manage subscription instead of the CTA.'],
'M-25':['Collect payment for the trial.','Choose method, enter card, Start free trial.','Card declined → Input Error + Feedback sheet Wrong; retry.'],
'M-26':['Confirm success and what was unlocked.','Continue learning.','Payment pending → "Processing" state with spinner.'],
'M-27':['Learner progress and account.','Open Settings; change plan or goal; switch tabs.','Free plan shows Upgrade in the plan row.'],
'M-28':['Preferences: reminders, sound, theme, language.','Toggle options; Log out; back to Profile.','Turning on Dark theme switches the Theme mode.']};
const L=[ // [from, to, trigger node name, label, transition]
['M-01','M-02','button/primary','Get started'],['M-01','M-03','button/ghost','I have an account'],
['M-02','M-03','button/ghost','Log in instead'],['M-02','M-04','button/primary','Create account'],
['M-03','M-07','button/primary','Log in'],['M-04','M-05','button/primary','Continue'],['M-05','M-06','button/primary','Continue'],['M-06','M-07','button/primary','Start learning'],
['M-07','M-08','tab/Lessons','Lessons tab'],['M-07','M-10','lesson card','Continue lesson'],['M-07','M-24','tab/Plans','Plans tab'],['M-07','M-27','tab/Profile','Profile tab'],
['M-08','M-09','unit/2','Open Unit 2'],['M-08','M-07','tab/Home','Home tab'],
['M-09','M-10','button/primary','Start lesson 3'],['M-09','M-16','lesson/4','Lesson 4'],['M-09','M-20','lesson/5','Lesson 5'],['M-09','M-08','back','Back'],
['M-10','M-11','button/primary','Check','SMART'],['M-11','M-12','feedback','Continue'],['M-12','M-13','button/primary','Check'],['M-13','M-14','button/primary','Check','SMART'],['M-14','M-15','feedback','Got it'],['M-15','M-07','button/primary','Continue'],
['M-16','M-17','button/primary','Check'],['M-17','M-18','button/primary','Check'],['M-18','M-19','button/primary','Check'],['M-19','M-09','button/primary','Continue'],
['M-20','M-21','button/primary','Check'],['M-21','M-22','button/primary','Check'],['M-22','M-23','button/primary','Check'],['M-23','M-07','button/primary','Continue'],
['M-24','M-25','button/primary','Try Plus free'],['M-24','M-07','tab/Home','Home tab'],['M-25','M-26','button/primary','Start free trial'],['M-25','M-24','back','Back'],['M-26','M-07','button/primary','Continue learning'],
['M-27','M-28','row/settings','Settings'],['M-27','M-07','tab/Home','Home tab'],['M-28','M-27','back','Back'],['M-28','M-03','button/outline','Log out']];
// collect frames
const frames={}; const secOf={};
for(const s of page.children.filter(n=>n.type==='SECTION')) for(const f of s.children.filter(n=>n.type==='FRAME')){ const id=f.name.split(' · ')[0]; frames[id]=f; secOf[id]=s; }
const nameOf=id=>frames[id].name.split(' · ').slice(1).join(' · ');
const flowShort=id=>secOf[id].name.split(' · ')[0];
const out={labels:0,notes:0,arrows:0,links:0,missing:[]};
// labels & notes
const noteBottom={};
for(const [id,f] of Object.entries(frames)){ const s=secOf[id];
  const l=LBL.createInstance(); s.appendChild(l); l.name='doc/label '+id; l.setExplicitVariableModeForCollection(THEME,MODE);
  const lk=Object.keys(l.componentProperties); l.setProperties({[lk.find(k=>k.startsWith('ID'))]:id,[lk.find(k=>k.startsWith('Name'))]:nameOf(id),[lk.find(k=>k.startsWith('Flow'))]:flowShort(id)});
  l.x=f.x; l.y=f.y-16-l.height; out.labels++;
  const nexts=L.filter(x=>x[0]===id).map(x=>`${x[3]} → ${x[1]} ${nameOf(x[1])}`).join('\n')||'—';
  const n=NOTE.createInstance(); s.appendChild(n); n.name='doc/note '+id; n.setExplicitVariableModeForCollection(THEME,MODE);
  const nk=Object.keys(n.componentProperties); const [g,a,e]=D[id]; n.setProperties({[nk.find(k=>k.startsWith('Goal'))]:g,[nk.find(k=>k.startsWith('User actions'))]:a,[nk.find(k=>k.startsWith('Next'))]:nexts,[nk.find(k=>k.startsWith('Edge'))]:e});
  n.x=f.x; n.y=f.y+f.height+24; noteBottom[id]=n.y+n.height; out.notes++; }
// helpers
async function arrow(sec,pts,name){ const v=figma.createVector(); sec.appendChild(v); v.name=name; const vs=pts.map((p,i)=>({x:p[0],y:p[1],strokeCap:i===pts.length-1?'ARROW_LINES':'NONE'})); const segs=pts.slice(1).map((_,i)=>({start:i,end:i+1})); await v.setVectorNetworkAsync({vertices:vs,segments:segs,regions:[]}); v.strokes=[P(V.accent)]; v.strokeWeight=2; v.strokeJoin='ROUND'; return v; }
async function label(sec,text,x,y,w,center=true){ const t=figma.createText(); sec.appendChild(t); await t.setTextStyleIdAsync(S.bodyS.id); t.characters=text; t.fills=[P(V.ts)]; t.textAutoResize='HEIGHT'; t.resize(w,t.height); if(center) t.textAlignHorizontal='CENTER'; t.x=x; t.y=y; t.name='doc/arrow label'; return t; }
const laneCount={}; const exitCount={};
for(const [from,to,trig,lab,tr] of L){
  const f=frames[from], t=frames[to]; if(!f||!t){ out.missing.push(from+'>'+to); continue; }
  // prototype link
  let node = trig==='back' ? f.findOne(n=>n.name==='top bar')?.findOne(n=>n.name==='back') : trig==='lesson card' ? (f.findOne(n=>n.name==='lesson card')?.findOne(n=>n.type==='INSTANCE'&&/Button|Variant=/.test(n.name))||f.findOne(n=>n.name==='lesson card')) : trig==='feedback' ? (f.findOne(n=>n.name==='feedback')?.findOne(n=>n.type==='INSTANCE'&&/Button|Variant=/.test(n.name))||f.findOne(n=>n.name==='feedback')) : f.findOne(n=>n.name===trig);
  if(node){ const tran = tr==='SMART'?{type:'SMART_ANIMATE',easing:{type:'EASE_OUT'},duration:0.3}:{type:'DISSOLVE',easing:{type:'EASE_OUT'},duration:0.2}; await node.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:[{type:'NODE',destinationId:t.id,navigation:'NAVIGATE',transition:tran,preserveScrollPosition:false}]}]); out.links++; } else out.missing.push('trigger '+from+' '+trig);
  // arrow
  const sec=secOf[from];
  if(secOf[to]===sec && t.x===f.x+590){ const y=f.y+400; await arrow(sec,[[f.x+390+16,y],[t.x-16,y]],`doc/arrow ${from}→${to}`); await label(sec,lab,f.x+390+16,y-28,168); out.arrows++; }
  else if(secOf[to]===sec){ const k=(laneCount[sec.id]=(laneCount[sec.id]||0)+1); const base=Math.max(...Object.keys(frames).filter(i=>secOf[i]===sec).map(i=>noteBottom[i])); const ly=base+24+k*36; const sx=f.x+(t.x>f.x?260:130), tx=t.x+(t.x>f.x?130:260); const sy=noteBottom[from], ty=noteBottom[to];
    await arrow(sec,[[sx,sy+4],[sx,ly],[tx,ly],[tx,ty+6]],`doc/arrow ${from}→${to}`); await label(sec,`${lab} → ${to}`,Math.min(sx,tx)+8,ly-22,Math.abs(tx-sx)-16,false); out.arrows++; }
  else { const k=(exitCount[from]=(exitCount[from]||0)+1); const y=f.y+560+(k-1)*72; await arrow(sec,[[f.x+390+8,y],[f.x+390+36,y]],`doc/arrow ${from}→${to}`);
    const pill=figma.createAutoLayout('VERTICAL',{name:`doc/exit ${from}→${to}`}); sec.appendChild(pill); pill.setExplicitVariableModeForCollection(THEME,MODE); pill.fills=[P(V.card)]; pill.strokes=[P(V.accent)]; pill.strokeWeight=1; pill.cornerRadius=12; pill.setBoundVariable('topLeftRadius',V.rmd); pill.setBoundVariable('topRightRadius',V.rmd); pill.setBoundVariable('bottomLeftRadius',V.rmd); pill.setBoundVariable('bottomRightRadius',V.rmd); pill.paddingLeft=pill.paddingRight=8; pill.paddingTop=pill.paddingBottom=4; ['paddingLeft','paddingRight','paddingTop','paddingBottom'].forEach(p=>pill.setBoundVariable(p,p.includes('Left')||p.includes('Right')?V.s8:V.s4)); pill.itemSpacing=2; pill.setBoundVariable('itemSpacing',V.s4);
    pill.resize(150,40); pill.counterAxisSizingMode='FIXED'; pill.primaryAxisSizingMode='AUTO';
    const a=figma.createText(); pill.appendChild(a); await a.setTextStyleIdAsync(S.labelS.id); a.characters=`→ ${to} · ${nameOf(to)}`; a.fills=[P(V.ta)]; a.layoutSizingHorizontal='FILL'; a.textAutoResize='HEIGHT';
    const b=figma.createText(); pill.appendChild(b); await b.setTextStyleIdAsync(S.bodyS.id); b.characters=`${lab} · ${flowShort(to)}`; b.fills=[P(V.ts)]; b.layoutSizingHorizontal='FILL'; b.textAutoResize='HEIGHT';
    pill.x=f.x+390+40; pill.y=y-16; out.arrows++; }
}
// section sizes + mode
for(const s of page.children.filter(n=>n.type==='SECTION')){ let mb=0, mr=0; for(const c of s.children){ mb=Math.max(mb,c.y+c.height); mr=Math.max(mr,c.x+c.width);} s.resizeWithoutConstraints(Math.max(s.width,mr+80),mb+100); try{ s.setExplicitVariableModeForCollection(THEME,MODE);}catch(e){} }
// restack sections
let y=0; for(const s of page.children.filter(n=>n.type==='SECTION').sort((a,b)=>a.y-b.y)){ s.y=y; y+=s.height+300; }
page.flowStartingPoints=[['M-01','Flow 1 · Onboarding & sign up'],['M-07','Flow 2 · Home & course'],['M-10','Flow 3 · Lesson 3'],['M-16','Flow 4 · Lesson 4'],['M-20','Flow 5 · Lesson 5'],['M-24','Flow 6 · Plans & payment'],['M-27','Flow 7 · Profile & settings']].map(([id,name])=>({nodeId:frames[id].id,name}));
out.starts=page.flowStartingPoints.length;
const s1=page.children.find(n=>n.type==='SECTION'&&n.name.startsWith('Flow 1')); const s2=page.children.find(n=>n.type==='SECTION'&&n.name.startsWith('Flow 2')); return out;