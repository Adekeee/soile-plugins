// 05 · Mobile Light — screen order, labels, notes (comments), arrows, prototype links, flow starting points
const REBUILD=false;  // true = remove the generated doc/* layers and build them again (after adding screens or links); false = skip when they exist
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
if(page.findOne(n=>n.name==='doc/label M-01')){ if(!REBUILD) return {skipped:true}; for(const s of page.children.filter(n=>n.type==='SECTION')) for(const n of [...s.children]) if(n.name.startsWith('doc/')) n.remove(); }
const VK={page:'7f9d5f63c9405851cc3fccf547e400355e90bdf2',accent:'2101c417cc19b8ae2231868683d1efedc3f645ec',ts:'7b36624e8c1d053dafaaeac42259c267d3cfd231',card:'cb1ae822465b67f9bbc12619b03f55c916074e06',ta:'8d25dacfdabc1bae968ab72c2391147e6fc004af',s4:'067a4f07484ac0d2288d80ae81ba1e4e302d44ff',s8:'6c24a491131704bb2b82e85ab5ba1125964d2723',rmd:'cd334c278c7b389784ad7a67301a970d729fcefa'};
const SK={bodyS:'803dd36c083a56cb64b39b263529fe34df7a6376',labelS:'1eaccd45fbb9a4fe7528646d499531d444ec368e'};
const V={}; for(const [n,k] of Object.entries(VK)) V[n]=await SOILE.v(k);
const S={}; for(const [n,k] of Object.entries(SK)){ S[n]=await SOILE.s(k); await figma.loadFontAsync(S[n].fontName); }
for(const s of ['Regular','Bold','SemiBold','ExtraBold']) await figma.loadFontAsync({family:'Nunito',style:s});
const THEME=await figma.variables.getVariableCollectionByIdAsync(V.page.variableCollectionId); const MODE=THEME.modes.find(m=>m.name==='Light').modeId;
const P=v=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
const LBL=await SOILE.doc('Doc / Screen label'), NOTE=await SOILE.doc('Doc / Note');
// left-to-right order of screens in every section: the main path first, side branches after it
const ORDER={'Flow 1':'01 02 03 04 05 06 33 29 30 31 32','Flow 2':'07 08 09 36 35 34','Flow 3':'10 11 12 13 14 15 38 39 37','Flow 4':'16 17 18 40 41 19','Flow 5':'20 21 22 42 23 43','Flow 6':'24 44 25 45 46 26 47','Flow 7':'27 28 52 48 49 50 51','Flow 8':'53 54 55 56 57 58 59 60'};
const D={ // id: [goal, user actions, edge cases]
'M-01':['First impression: explain the value in one sentence and start sign-up.','Tap Get started, or go to log in.','No network → retry banner; returning user is sent to Log in.'],
'M-02':['Create an account fast (social or email).','Continue with Google; fill name, email, password; Create account.','Email taken → Input Error + "Log in instead"; weak password → helper text.'],
'M-03':['Returning user logs in.','Apple / email + password; Forgot password.','Wrong password → M-29; 5 failures → reset link only.'],
'M-04':['Learn the motivation to personalise lessons.','Choose one reason, Continue. Back returns to sign-up.','Nothing selected → Continue disabled.'],
'M-05':['Place the learner at the right level.','Choose a level, Continue.','"I can hold a conversation" → offer a placement test later.'],
'M-06':['Set a daily goal that drives the streak.','Choose minutes per day, Start learning.','Goal can be changed later in Profile (M-51).'],
'M-07':['Daily hub: one next lesson, progress, streak, speaking.','Continue lesson; open speaking practice or streak; scroll to units; switch tabs.','New user → "Start your first lesson" card; streak 0 hides the flame.'],
'M-08':['Course map: all units and what is locked.','Open the current unit; tap a locked unit to see how to unlock it; Home tab.','Locked units stay tappable so the rule is never a surprise.'],
'M-09':['Unit detail: lessons in order with status.','Start lesson 3, preview it, or open lessons 4–5; back to Lessons.','Locked lessons are not tappable; finished lessons can be replayed.'],
'M-10':['Recognise a word: choose its meaning.','Select an option, Check. Close (×) asks before leaving.','Check is disabled until an option is selected.'],
'M-11':['Positive feedback after a correct answer.','Continue to the next question.','Sheet blocks the answers so the result cannot be changed.'],
'M-12':['Train listening without seeing the word.','Play audio (repeat), choose, Check.','Muted device → show the word as a hint after 2 plays.'],
'M-13':['Active recall: type the translation.','Type with the keyboard, Check.','Typos within one letter are accepted; punctuation ignored.'],
'M-14':['Explain the mistake without punishment.','Read the correct answer, Got it.','Wrong answers are collected for Review mistakes (M-38).'],
'M-15':['Celebrate and show progress toward the daily goal.','Continue to Home or Review mistakes.','Goal reached → Progress bar turns success green.'],
'M-16':['Lesson 4 starts: family vocabulary.','Choose the meaning, Check.','Same rules as M-10.'],
'M-17':['Use a word in context (fill the gap).','Choose the missing word, Check.','Wrong → Feedback sheet Wrong with the full sentence.'],
'M-18':['Connect Kazakh words with meanings (match pairs).','Tap a Kazakh word, then its meaning. A correct pair turns green and locks; Check unlocks when all 4 pairs are matched.','Wrong pair → both tiles flash red (Answer · Wrong) and reset. Matched tiles cannot be tapped again.'],
'M-19':['Lesson 4 complete, daily goal reached.','Continue back to the unit.','Unlocks lesson 5 in M-09. No mistakes → Review mistakes is hidden.'],
'M-20':['Lesson 5 starts: numbers.','Choose the meaning, Check.','Same rules as M-10.'],
'M-21':['Quick true/false check of a fact.','Choose True or False, Check.','Only two options → larger tap targets.'],
'M-22':['Produce a sentence (build from words).','Tap words in order; tap again to remove; Check.','Substitute: Chip (no Word tile component yet).'],
'M-23':['Lesson 5 complete, goal exceeded.','Continue to the streak bonus.','If the goal was already reached today → skip M-43. No mistakes → Review mistakes is hidden.'],
'M-24':['Paywall: compare plans, start a trial.','Open plan details, choose yearly or monthly; Try Plus free.','Already Plus → manage subscription instead of the CTA.'],
'M-25':['Collect payment for the trial.','Choose card or Kaspi, fill the fields, Start free trial.','Empty or invalid field → Input Error before sending.'],
'M-26':['Confirm success and what was unlocked.','Continue learning.','Receipt is also sent by email.'],
'M-27':['Learner progress and account.','Open words, achievements, goal, plan or settings; switch tabs.','Free plan shows Upgrade in the plan row.'],
'M-28':['Preferences: reminders, sound, theme, language.','Toggle options; change language; Log out; back to Profile.','Turning on Dark theme switches the Theme mode.'],
'M-29':['Tell what went wrong and give a way out.','Fix the password and try again, or reset it.','The message never says which field an attacker guessed right; after 5 attempts login pauses for 15 min.'],
'M-30':['Start password recovery with one field.','Check the email (already filled in), Send link.','Unknown email → the same next screen, so accounts are not exposed.'],
'M-31':['Confirm that the link was sent and what to do next.','Open the email app; send again after 45 seconds.','Link expired → back to M-30 with an explanation.'],
'M-32':['Create a new password and go straight into the app.','Enter it twice, Save and log in.','Passwords do not match → Input Error on the second field.'],
'M-33':['Build the habit: agree on a reminder before the first lesson.','Choose a time, Turn on reminder, or Not now.','The system permission dialog appears only after Turn on reminder.'],
'M-34':['Make the streak meaningful: what is next and why continue.','Continue lesson; back to Home.','Streak lost → "Start again" text and the best result stay.'],
'M-35':['Explain why a unit is locked and how to open it.','Go to Unit 2; back to Lessons.','Plus does not skip units — the order is a learning rule.'],
'M-36':['Set expectations before a lesson: time, reward, phrases.','Listen to phrases, Start lesson.','Replay of a finished lesson → reward shows +5 XP.'],
'M-37':['Prevent losing progress by accident.','Keep learning (main) or Leave lesson.','Shown from any question once the lesson has started. Full screen: no Dialog component yet.'],
'M-38':['Turn a mistake into a short explanation.','Compare the answers, listen, Try again.','No mistakes → the button on M-15 is hidden.'],
'M-39':['Confirm that the mistake is fixed.','Continue to Home.','Wrong again → the phrase goes to My words → To review.'],
'M-40':['Use words in a real dialogue, not alone.','Read the question, choose a reply, Check.','Substitute: bubble from a card (no Dialogue bubble component yet).'],
'M-41':['Show that the reply fits and what it means.','Continue to the summary.','Wrong reply → Feedback sheet Wrong with the reason.'],
'M-42':['Hear numbers at normal speed.','Play audio, choose the number, Check.','Audio can be repeated without limits.'],
'M-43':['Reward going over the goal, once a day.','Back to Home.','Reminder permission is off → offer to turn it on here.'],
'M-44':['Honest comparison: what stays free, what Plus adds.','Start the trial; back to Plans.','Monthly plan selected → the same page with the monthly price.'],
'M-45':['Pay the way most people in Kazakhstan do.','Enter the phone, send the invoice; switch back to Card.','Invoice not confirmed in 10 min → it is cancelled, nothing is charged.'],
'M-46':['Keep the user calm while the bank answers.','Wait, or cancel. Prototype: wait = success, tap the progress bar = declined.','Longer than 30 s → "We will notify you" and return to Home.'],
'M-47':['Explain the refusal and offer another way.','Fix the card and try again, or choose Kaspi.','Second refusal → suggest Kaspi first.'],
'M-48':['Personal dictionary: what to repeat today.','Filter, open a word, Review words.','Empty → "Finish your first lesson to collect words".'],
'M-49':['One word with sound and examples.','Listen, mark how well you remember it, Next word.','Not yet → the word returns tomorrow; Yes → in 7 days.'],
'M-50':['Show long-term progress and the next target.','Read; start the first dialogue; back.','New achievement → Sticker on Lesson complete.'],
'M-51':['Change the goal without losing the streak.','Choose minutes, Save goal.','A lower goal today does not complete the day automatically.'],
'M-52':['Use the app in a familiar language.','Choose a language, Save.','Text can be 30% longer in Russian — labels wrap, not cut.'],
'M-53':['NEW FEATURE. Choose a real-life situation to talk about.','Open a situation; Plus ones and free ones after today’s dialogue lead to M-60.','Microphone permission is asked on the first Tap to speak, not here.'],
'M-54':['Prepare: role, goal and useful phrases.','Listen to phrases, Start dialogue.','Finished before → shows the best pronunciation result.'],
'M-55':['Hear the model and say the phrase aloud.','Listen, Tap to speak; or choose a reply without voice.','No microphone permission → explanation and link to settings.'],
'M-56':['Show that the app is listening.','Speak, then Done (or stop automatically after silence).','Too quiet → "We can’t hear you, move closer".'],
'M-57':['Concrete feedback: which word to improve.','Say it again or Continue.','Below 50% → no red screen, the phrase is played slowly.'],
'M-58':['Keep the dialogue alive with own choice.','Choose a reply and say it.','Every reply is correct — the barista answers differently.'],
'M-59':['Celebrate a real result: you ordered a coffee.','Continue, or one more dialogue.','Phrases are saved to My words automatically.'],
'M-60':['Explain the free limit honestly at the moment of interest.','See Plus, or back to Home.','Plus user never sees this screen.']};
const L=[ // [from, to, trigger layer(s) split by |, label, transition]
['M-01','M-02','button/primary','Get started'],['M-01','M-03','button/ghost','I have an account'],['M-02','M-03','button/ghost','Log in instead'],['M-02','M-04','button/primary','Create account'],
['M-03','M-07','button/primary','Log in'],['M-03','M-29','input/password','Wrong password'],['M-03','M-30','button/forgot','Forgot password'],['M-04','M-05','button/primary','Continue'],['M-05','M-06','button/primary','Continue'],['M-06','M-33','button/primary','Start learning'],['M-33','M-07','button/primary|button/ghost','Turn on / Not now'],
['M-29','M-07','button/primary','Try again'],['M-29','M-30','button/ghost','Reset password'],['M-30','M-31','button/primary','Send link'],['M-30','M-03','back','Back'],['M-31','M-32','button/primary','Open link'],['M-31','M-30','back|button/ghost','Back / Send again'],['M-32','M-07','button/primary','Save and log in'],['M-32','M-31','back','Back'],
['M-07','M-08','tab/Lessons','Lessons tab'],['M-07','M-34','text:Day streak','Day streak'],['M-07','M-10','lesson card','Continue lesson'],['M-07','M-53','row/speaking','Speaking practice'],['M-07','M-24','tab/Plans','Plans tab'],['M-07','M-27','tab/Profile','Profile tab'],
['M-08','M-09','unit/2','Open Unit 2'],['M-08','M-35','unit/3','Locked unit'],['M-08','M-07','tab/Home','Home tab'],['M-09','M-36','lesson/3','Lesson 3 preview'],['M-09','M-10','button/primary','Start lesson 3'],['M-09','M-16','lesson/4','Lesson 4'],['M-09','M-20','lesson/5','Lesson 5'],['M-09','M-08','back','Back'],
['M-36','M-10','button/primary','Start lesson'],['M-36','M-09','back','Back'],['M-35','M-09','button/primary','Go to Unit 2'],['M-35','M-08','back','Back'],['M-34','M-10','button/primary','Continue lesson'],['M-34','M-07','back','Back'],
['M-10','M-11','button/primary','Check','SMART'],['M-10','M-37','close','Close ×'],['M-11','M-12','feedback','Continue'],['M-12','M-13','button/primary','Check'],['M-13','M-14','button/primary','Check','SMART'],['M-14','M-15','feedback','Got it'],['M-15','M-38','button/ghost','Review mistakes'],['M-15','M-07','button/primary','Continue'],
['M-38','M-39','button/primary','Try again'],['M-38','M-15','back','Back'],['M-39','M-07','feedback','Continue'],['M-37','M-07','button/danger','Leave lesson'],
['M-16','M-17','button/primary','Check'],['M-17','M-18','button/primary','Check'],['M-18','M-40','button/primary','Check'],['M-40','M-41','button/primary','Check','SMART'],['M-41','M-19','feedback','Continue'],['M-19','M-09','button/primary','Continue'],
['M-20','M-21','button/primary','Check'],['M-21','M-22','button/primary','Check'],['M-22','M-42','button/primary','Check'],['M-42','M-23','button/primary','Check'],['M-23','M-43','button/primary','Continue'],['M-43','M-07','button/primary','Back to Home'],
['M-24','M-44','plan/yearly','Plan details'],['M-24','M-25','button/primary','Try Plus free'],['M-24','M-07','tab/Home','Home tab'],['M-44','M-25','button/primary','Try Plus free'],['M-44','M-24','back','Back'],['M-25','M-45','method/Kaspi','Choose Kaspi'],['M-25','M-46','button/primary','Start free trial'],['M-25','M-24','back','Back'],['M-45','M-46','button/primary','Send invoice'],['M-45','M-25','back|chip/Card','Back / Card'],
['M-46','M-26','screen','Paid (1.5 s)','DELAY'],['M-46','M-47','progress','Declined'],['M-46','M-25','button/ghost','Cancel'],['M-47','M-46','button/primary','Try again'],['M-47','M-45','chip/Kaspi','Choose Kaspi'],['M-47','M-25','back','Back'],['M-26','M-07','button/primary','Continue learning'],
['M-27','M-28','row/settings','Settings'],['M-27','M-48','text:Words learned','Words learned'],['M-27','M-50','text:Lessons done|text:Day streak|text:Total XP','Achievements'],['M-27','M-51','row/goal','Daily goal'],['M-27','M-24','row/plan','Your plan'],['M-27','M-07','tab/Home','Home tab'],
['M-28','M-52','text:Interface language','Language'],['M-28','M-27','back','Back'],['M-28','M-03','button/outline','Log out'],['M-52','M-28','button/primary|back','Save / Back'],['M-48','M-49','button/primary|row/word 1','Open a word'],['M-48','M-27','back','Back'],['M-49','M-48','button/primary|back','Next / Back'],['M-50','M-53','row/First dialogue','First dialogue'],['M-50','M-27','back','Back'],
['M-53','M-54','row/cafe','At a café'],['M-53','M-60','row/market|row/doctor|row/job','Plus situation'],['M-53','M-07','back','Back'],['M-54','M-55','button/primary','Start dialogue'],['M-54','M-53','back','Back'],['M-55','M-56','button/primary','Tap to speak'],['M-55','M-58','button/ghost','No voice now'],['M-55','M-54','close','Close ×'],['M-56','M-57','button/primary','Done'],['M-57','M-58','feedback','Continue'],['M-57','M-56','button/repeat','Say it again'],['M-58','M-59','button/primary','Say this reply'],['M-59','M-60','button/ghost','One more dialogue'],['M-59','M-07','button/primary','Continue'],['M-60','M-24','button/primary','See Plus'],['M-60','M-07','button/ghost','Back to Home']];
// X · prototype links without canvas arrows (1.4.3 flow audit): tabs, back, close, alternative entries. 'BACK' = Figma "Back" action (returns to the screen it came from)
const X=[['M-08','M-24','tab/Plans','Plans tab'],['M-08','M-27','tab/Profile','Profile tab'],['M-24','M-08','tab/Lessons','Lessons tab'],['M-24','M-27','tab/Profile','Profile tab'],['M-27','M-08','tab/Lessons','Lessons tab'],['M-27','M-24','tab/Plans','Plans tab'],
['M-02','M-04','button/google','Continue with Google'],['M-03','M-07','button/apple','Continue with Apple'],['M-04','M-02','back','Back'],['M-05','M-04','back','Back'],['M-06','M-05','back','Back'],['M-31','M-32','row/Open the link on this phone','Open the link'],
['M-07','M-09','unit/2','Unit 2'],['M-28','M-51','text:Daily goal','Daily goal'],['M-51','BACK','button/primary|back','Save / Back'],['M-53','M-60','row/family|row/taxi','Free dialogue already used today'],
['M-37','BACK','button/primary','Keep learning'],['M-39','M-15','close','Close ×'],
...['M-11','M-12','M-13','M-14','M-16','M-17','M-18','M-40','M-41','M-20','M-21','M-22','M-42'].map(id=>[id,'M-37','close','Close ×']),
...['M-56','M-57','M-58'].map(id=>[id,'M-54','close','Close ×'])];
// collect and order frames
const frames={}; const secOf={}; const secs=page.children.filter(n=>n.type==='SECTION');
for(const s of secs){ for(const f of s.children.filter(n=>n.type==='FRAME')){ const id=f.name.split(' · ')[0]; frames[id]=f; secOf[id]=s; }
  const ord=(ORDER[s.name.split(' · ')[0]]||'').split(' ').map(x=>'M-'+x).filter(id=>secOf[id]===s); ord.forEach((id,i)=>{ frames[id].x=120+i*590; frames[id].y=160; }); }
const nameOf=id=>frames[id].name.split(' · ').slice(1).join(' · ');
const flowShort=id=>secOf[id].name.split(' · ')[0];
const out={labels:0,notes:0,arrows:0,links:0,missing:[]};
// labels & notes
const noteBottom={};
for(const [id,f] of Object.entries(frames)){ const s=secOf[id]; if(!D[id]){ out.missing.push('note text '+id); continue; }
  const l=LBL.createInstance(); s.appendChild(l); l.name='doc/label '+id; l.setExplicitVariableModeForCollection(THEME,MODE);
  const lk=Object.keys(l.componentProperties); l.setProperties({[lk.find(k=>k.startsWith('ID'))]:id,[lk.find(k=>k.startsWith('Name'))]:nameOf(id),[lk.find(k=>k.startsWith('Flow'))]:flowShort(id)});
  l.x=f.x; l.y=f.y-16-l.height; out.labels++;
  const nexts=[...L,...X].filter(x=>x[0]===id).map(x=>x[1]==='BACK'?`${x[3]} → back to the previous screen`:`${x[3]} → ${x[1]} ${nameOf(x[1])}`).join('\n')||'—';
  const n=NOTE.createInstance(); s.appendChild(n); n.name='doc/note '+id; n.setExplicitVariableModeForCollection(THEME,MODE);
  const nk=Object.keys(n.componentProperties); const [g,a,e]=D[id]; n.setProperties({[nk.find(k=>k.startsWith('Goal'))]:g,[nk.find(k=>k.startsWith('User actions'))]:a,[nk.find(k=>k.startsWith('Next'))]:nexts,[nk.find(k=>k.startsWith('Edge'))]:e});
  n.x=f.x; n.y=f.y+f.height+24; noteBottom[id]=n.y+n.height; out.notes++; }
// helpers
async function arrow(sec,pts,name){ const v=figma.createVector(); sec.appendChild(v); v.name=name; const vs=pts.map((p,i)=>({x:p[0],y:p[1],strokeCap:i===pts.length-1?'ARROW_LINES':'NONE'})); const segs=pts.slice(1).map((_,i)=>({start:i,end:i+1})); await v.setVectorNetworkAsync({vertices:vs,segments:segs,regions:[]}); v.strokes=[P(V.accent)]; v.strokeWeight=2; v.strokeJoin='ROUND'; out.arrows++; return v; }
async function label(sec,text,x,y,w,center=true){ const t=figma.createText(); sec.appendChild(t); await t.setTextStyleIdAsync(S.bodyS.id); t.characters=text; t.fills=[P(V.ts)]; t.textAutoResize='HEIGHT'; t.resize(w,t.height); if(center) t.textAlignHorizontal='CENTER'; t.x=x; t.y=y; t.name='doc/arrow label'; return t; }
const btnIn=b=>b&&(b.findOne(n=>n.type==='INSTANCE'&&/Button|Variant=/.test(n.name))||b);
// trigger: layer name · back (Top bar) · close (Lesson header) · lesson card / feedback (their button) · screen (whole frame) · text:… (component instance that holds this text)
const find=(f,t)=> t==='screen'?f : t==='back'?f.findOne(n=>n.name==='top bar')?.findOne(n=>n.name==='back') : t==='close'?f.findOne(n=>n.name==='lesson header')?.findOne(n=>n.name==='close') : t==='lesson card'||t==='feedback'?btnIn(f.findOne(n=>n.name===t)) : t.startsWith('text:')?f.findOne(n=>n.type==='INSTANCE'&&n.parent.type!=='INSTANCE'&&n.findOne&&!!n.findOne(x=>x.type==='TEXT'&&x.characters===t.slice(5))) : f.findOne(n=>n.name===t);
const TR={SMART:{type:'SMART_ANIMATE',easing:{type:'EASE_OUT'},duration:0.3},DEF:{type:'DISSOLVE',easing:{type:'EASE_OUT'},duration:0.2}};
const lane={}, exitY={}, port={}; const nextPort=id=>{ const k=(port[id]=(port[id]??-1)+1); return frames[id].x+36+(k*46)%330; };
for(const [from,to,trig,lab,tr] of L){
  const f=frames[from], t=frames[to]; if(!f||!t){ out.missing.push(from+'>'+to); continue; }
  for(const one of trig.split('|')){ const node=find(f,one); if(!node){ out.missing.push('trigger '+from+' '+one); continue; }
    await node.setReactionsAsync([{trigger:tr==='DELAY'?{type:'AFTER_TIMEOUT',timeout:1.5}:{type:'ON_CLICK'},actions:[{type:'NODE',destinationId:t.id,navigation:'NAVIGATE',transition:TR[tr]||TR.DEF,preserveScrollPosition:false}]}]); out.links++; }
  const sec=secOf[from];
  if(secOf[to]===sec && t.x===f.x+590){ const y=f.y+400; await arrow(sec,[[f.x+406,y],[t.x-16,y]],`doc/arrow ${from}→${to}`); await label(sec,lab,f.x+406,y-28,168); }
  else if(secOf[to]===sec){ const k=(lane[sec.id]=(lane[sec.id]||0)+1); const base=Math.max(...Object.keys(frames).filter(i=>secOf[i]===sec).map(i=>noteBottom[i])); const ly=base+24+k*36; const sx=nextPort(from), tx=nextPort(to);
    await arrow(sec,[[sx,noteBottom[from]+4],[sx,ly],[tx,ly],[tx,noteBottom[to]+6]],`doc/arrow ${from}→${to}`); await label(sec,`${from} → ${to} · ${lab}`,Math.min(f.x,t.x)+398,ly-22,224,false); /* in the gap between screens, clear of vertical lines */ }
  else { const y=exitY[from]||f.y+456; await arrow(sec,[[f.x+398,y+16],[f.x+426,y+16]],`doc/arrow ${from}→${to}`);
    const pill=figma.createAutoLayout('VERTICAL',{name:`doc/exit ${from}→${to}`}); sec.appendChild(pill); pill.setExplicitVariableModeForCollection(THEME,MODE); pill.fills=[P(V.card)]; pill.strokes=[P(V.accent)]; pill.strokeWeight=1; pill.cornerRadius=12; for(const r of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) pill.setBoundVariable(r,V.rmd); pill.paddingLeft=pill.paddingRight=8; pill.paddingTop=pill.paddingBottom=4; for(const [p,v] of [['paddingLeft',V.s8],['paddingRight',V.s8],['paddingTop',V.s4],['paddingBottom',V.s4]]) pill.setBoundVariable(p,v); pill.itemSpacing=4; pill.setBoundVariable('itemSpacing',V.s4);
    pill.resize(150,40); pill.counterAxisSizingMode='FIXED'; pill.primaryAxisSizingMode='AUTO';
    for(const [c,st,col] of [[`→ ${to} · ${nameOf(to)}`,'labelS','ta'],[`${lab} · ${flowShort(to)}`,'bodyS','ts']]){ const a=figma.createText(); pill.appendChild(a); await a.setTextStyleIdAsync(S[st].id); a.characters=c; a.fills=[P(V[col])]; a.layoutSizingHorizontal='FILL'; a.textAutoResize='HEIGHT'; }
    pill.x=f.x+430; pill.y=y; exitY[from]=y+pill.height+8; }
}
// section sizes + mode, restack
for(const s of secs){ let mb=0, mr=0; for(const c of s.children){ mb=Math.max(mb,c.y+c.height); mr=Math.max(mr,c.x+c.width);} s.resizeWithoutConstraints(mr+120,mb+100); try{ s.setExplicitVariableModeForCollection(THEME,MODE);}catch(e){} }
let y=0; for(const s of [...secs].sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true}))){ s.x=0; s.y=y; y+=s.height+300; }
for(const [from,to,trig] of X){ const f=frames[from], t=to==='BACK'?null:frames[to]; if(!f||(to!=='BACK'&&!t)){ out.missing.push('X '+from+'>'+to); continue; }
  for(const one of trig.split('|')){ const node=one.startsWith('text:')?find(f,one):f.findOne(n=>n.name===one); if(!node){ out.missing.push('X trigger '+from+' '+one); continue; }
    await node.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:[to==='BACK'?{type:'BACK'}:{type:'NODE',destinationId:t.id,navigation:'NAVIGATE',transition:TR.DEF,preserveScrollPosition:false}]}]); out.links++; } }
page.flowStartingPoints=[['M-01','Flow 1 · Onboarding & sign up'],['M-07','Flow 2 · Home & course'],['M-10','Flow 3 · Lesson 3'],['M-16','Flow 4 · Lesson 4'],['M-20','Flow 5 · Lesson 5'],['M-24','Flow 6 · Plans & payment'],['M-27','Flow 7 · Profile & settings'],['M-53','Flow 8 · Speaking practice']].filter(([id])=>frames[id]).map(([id,name])=>({nodeId:frames[id].id,name}));
out.starts=page.flowStartingPoints.length; out.screens=Object.keys(frames).length; out.pairs=L.length; out.sections=secs.map(s=>s.id+' '+Math.round(s.width)+'x'+Math.round(s.height)+' y'+Math.round(s.y)); out.exitOver=Object.entries(exitY).filter(([i,v])=>v>frames[i].y+860).map(x=>x[0]);
return out;
