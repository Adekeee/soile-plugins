// 03 · Mobile Light — Flows 3–5: three lessons (M-10…M-23)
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
if(page.children.some(n=>n.name.startsWith('Flow 3'))) return {skipped:true};
const K={answer:'7eb2787e0ec532089223c179b0041b59648f9c70',button:'796738bfa6d9f57472aa5471e9902976cc92f736',input:'bb6417f3b50130213ec407dfae4de4b939726112',chip:'66aa74d4b237f32a4d5dba453e4bc7a3119c587c',iconBtn:'ba862eeb6611df64d9f070c799f8560de33484ff',feedback:'b09489175e3a06702cb7b0963f8e3a2ae288a066',stat:'6c0d3644fd598f769ab5310592cd8db61b572be4'};
const KC={sb:'22d00a9309e47adc72925b4dff4b61d6b95438f1',lh:'87755311c88f2fba26df66932ed55590804c93c4',sticker:'7dd41d604ce625ff7d12b084af2091535d96de63',speaker:'2b43349c8ec06c5daf2b50f148a234be8ae18223'};
const VK={page:'7f9d5f63c9405851cc3fccf547e400355e90bdf2',border:'5bc281449ebeb88beb356c8c723f283e3b8fb65b',tp:'d21eebf2031d8065c4a7b12e2a455a44fed35834',ts:'7b36624e8c1d053dafaaeac42259c267d3cfd231',ta:'8d25dacfdabc1bae968ab72c2391147e6fc004af',s4:'067a4f07484ac0d2288d80ae81ba1e4e302d44ff',s8:'6c24a491131704bb2b82e85ab5ba1125964d2723',s12:'ba705419678258c0220a2be9325a46db2618e74a',s16:'ca8e0b991c7f77dcfc374cbcc7d536c070273f20',s20:'29be74ea70964253fe2b762b671f8fd3d61aa606',s24:'b14e37f6f81d486ba45ed721a1dab12010bb4f2e',s32:'21bad4f32e3d56ab116f5d784034a4b92bc37e37',s48:'249fc728c32198013cef99b0ba1f36f8075b6592',safe:'485485b332692687bbbdef8c9171f35109c4584b',ctl:'c8ed868da87f8303ead41d1636b91cfbf1ad56c3'};
const SK={display:'4ac23631c1f0a7c91fbb3bafa47e8f5ce14dc3ce',h1:'fdee17db247c15dfcaa1fe970de77a83ed262d5b',bodyM:'cd422e932f3fb0bf370afe73a05fc11c291dec0c',bodyS:'803dd36c083a56cb64b39b263529fe34df7a6376',labelS:'1eaccd45fbb9a4fe7528646d499531d444ec368e'};
const C={}; for(const [n,k] of Object.entries(K)) C[n]=await SOILE.cs(k); for(const [n,k] of Object.entries(KC)) C[n]=await SOILE.c(k);
const V={}; for(const [n,k] of Object.entries(VK)) V[n]=await SOILE.v(k);
const S={}; for(const [n,k] of Object.entries(SK)){ S[n]=await SOILE.s(k); await figma.loadFontAsync(S[n].fontName); }
const THEME=await figma.variables.getVariableCollectionByIdAsync(V.page.variableCollectionId); const MODE=THEME.modes.find(m=>m.name==='Light').modeId;
const P=v=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
const bind=(n,props,v)=>{for(const p of props) n.setBoundVariable(p,v);};
const pad=(n,l,r,t,b,vl,vr,vt,vb)=>{n.paddingLeft=l;n.paddingRight=r;n.paddingTop=t;n.paddingBottom=b; if(vl)bind(n,['paddingLeft'],vl); if(vr)bind(n,['paddingRight'],vr); if(vt)bind(n,['paddingTop'],vt); if(vb)bind(n,['paddingBottom'],vb);};
const gap=(n,g,v)=>{n.itemSpacing=g; bind(n,['itemSpacing'],v);};
const AL=(dir,name)=>{const f=figma.createAutoLayout(dir,{name}); f.fills=[]; return f;};
const inst=(s,variant,props={},name)=>{const c=s.type==='COMPONENT_SET'?s.children.find(x=>x.name===variant):s; if(!c) throw new Error('variant '+variant+' / '+s.name); const i=c.createInstance(); const keys=Object.keys(i.componentProperties); const m={}; for(const [k,v] of Object.entries(props)){const key=keys.find(x=>x.split('#')[0]===k); if(!key) throw new Error('prop '+k+' on '+s.name); m[key]=v;} if(Object.keys(m).length) i.setProperties(m); if(name) i.name=name; return i;};
const add=(p,n)=>{p.appendChild(n); n.layoutSizingHorizontal='FILL'; return n;};
const txt=async(p,c,st,col,name,center)=>{const t=figma.createText(); await t.setTextStyleIdAsync(S[st].id); t.characters=c; t.fills=[P(V[col])]; t.name=name||'text'; p.appendChild(t); t.layoutSizingHorizontal='FILL'; t.textAutoResize='HEIGHT'; if(center) t.textAlignHorizontal='CENTER'; return t;};
function section(name,idx,n){ const s=figma.createSection(); s.name=name; page.appendChild(s); s.x=0; s.y=idx*1800; s.resizeWithoutConstraints(120+n*590+260,1500); return s; }
function screen(sec,i,id,name){ const f=figma.createFrame(); sec.appendChild(f); f.name=`${id} · ${name}`; f.resize(390,844); f.layoutMode='VERTICAL'; f.primaryAxisSizingMode='FIXED'; f.counterAxisSizingMode='FIXED'; f.fills=[P(V.page)]; f.clipsContent=true; f.x=120+i*590; f.y=160; f.setExplicitVariableModeForCollection(THEME,MODE); f.appendChild(C.sb.createInstance()); return f; }
function lessonScreen(sec,i,id,name){ const f=screen(sec,i,id,name); add(f,inst(C.lh,null,{},'lesson header')); const c=AL('VERTICAL','content'); add(f,c); c.layoutSizingVertical='FILL'; c.clipsContent=true; pad(c,20,20,32,24,V.s20,V.s20,V.s32,V.s24); gap(c,24,V.s24); const pr=AL('VERTICAL','prompt'); add(c,pr); pr.counterAxisAlignItems='CENTER'; gap(pr,8,V.s8); return {f,c,pr}; }
function bottom(f,items){ const b=AL('VERTICAL','bottom actions'); add(f,b); pad(b,20,20,12,34,V.s20,V.s20,V.s12,V.safe); gap(b,12,V.s12); for(const [kind,label] of items){ const v={primary:'Variant=Primary, Size=L, State=Default',ghost:'Variant=Ghost, Size=M, State=Default'}[kind]; add(b,inst(C.button,v,{'Label':label},'button/'+kind)); } return b; }
async function answers(c,items){ const o=AL('VERTICAL','answers'); add(c,o); gap(o,12,V.s12); for(const [l,s] of items) add(o,inst(C.answer,'State='+s,{'Label':l},'answer/'+l)); return o; }
const chip=(l,s)=>{const ch=inst(C.chip,'State='+s,{'Label':l},'chip/'+l); return ch;};
function fb(f,type,title,msg){ add(f,inst(C.feedback,'Type='+type,{'Title':title,'Message':msg},'feedback')); }
async function q(sec,i,id,name,instr,word,ws,opts,fbk){ const {f,c,pr}=lessonScreen(sec,i,id,name); await txt(pr,instr,'bodyM','ts','instruction',true); if(word) await txt(pr,word,ws||'display','tp','word',true); await answers(c,opts); if(fbk) fb(f,...fbk); else bottom(f,[['primary','Check']]); return f; }
async function complete(sec,i,id,lesson,xp,acc,time,goal,goalTone){ const f=screen(sec,i,id,'Lesson complete'); const c=AL('VERTICAL','content'); add(f,c); c.layoutSizingVertical='FILL'; c.counterAxisAlignItems='CENTER'; pad(c,20,20,48,24,V.s20,V.s20,V.s48,V.s24); gap(c,16,V.s16);
  const s=inst(C.sticker,null,{'Text':'Керемет!'},'sticker'); c.appendChild(s); s.rotation=-3; await txt(c,'Lesson complete!','h1','tp','title',true); await txt(c,lesson,'bodyM','ts','subtitle',true);
  const r=AL('HORIZONTAL','results'); add(c,r); gap(r,8,V.s8); for(const [l,v] of [['XP earned',xp],['Accuracy',acc],['Time',time]]){ const x=inst(C.stat,'Type=Value',{'Label':l,'Value':v,'Show icon':false}); r.appendChild(x); x.layoutSizingHorizontal='FILL'; }
  add(c,inst(C.stat,'Type=Progress',{'Label':goalTone==='Success'?'Daily goal reached':'Daily goal','Value':goal},'daily goal'));
  bottom(f,acc==='100%'?[['primary','Continue']]:[['primary','Continue'],['ghost','Review mistakes']]); return f; }
const ids={};
// Flow 3 · Lesson 3 Introducing yourself
const s3=section('Flow 3 · Lesson 3 «Introducing yourself»',2,6);
ids['M-10']=(await q(s3,0,'M-10','L3 · Q1 Choose meaning','Choose the right meaning','Сәлем',null,[['Thank you','Default'],['Hello','Selected'],['Goodbye','Default'],['Please','Default']])).id;
ids['M-11']=(await q(s3,1,'M-11','L3 · Q1 Correct','Choose the right meaning','Сәлем',null,[['Thank you','Default'],['Hello','Correct'],['Goodbye','Default'],['Please','Default']],['Correct','Дұрыс! Correct','Сәлем — Hello'])).id;
{ const {f,c,pr}=lessonScreen(s3,2,'M-12','L3 · Q2 Listen'); await txt(pr,'Tap to listen and choose what you hear','bodyM','ts','instruction',true); pr.appendChild(inst(C.iconBtn,'Style=Filled, State=Default',{'Icon':C.speaker.id},'play audio')); await answers(c,[['Қайырлы кеш','Default'],['Қайырлы таң','Selected'],['Сау болыңыз','Default'],['Қош келдіңіз','Default']]); bottom(f,[['primary','Check']]); ids['M-12']=f.id; }
{ const {f,c,pr}=lessonScreen(s3,3,'M-13','L3 · Q3 Type'); await txt(pr,'Translate into English','bodyM','ts','instruction',true); await txt(pr,'Менің атым Әсет','h1','tp','word',true); add(c,inst(C.input,'State=Focus',{'Label':'Your answer','Value':'My name Aset','Show helper':false},'input/answer')); bottom(f,[['primary','Check']]); ids['M-13']=f.id; }
{ const {f,c,pr}=lessonScreen(s3,4,'M-14','L3 · Q3 Wrong'); await txt(pr,'Translate into English','bodyM','ts','instruction',true); await txt(pr,'Менің атым Әсет','h1','tp','word',true); add(c,inst(C.input,'State=Error',{'Label':'Your answer','Value':'My name Aset','Show helper':true,'Helper text':'Almost — a word is missing.'},'input/answer')); fb(f,'Wrong','Not quite','Correct: My name is Aset.'); ids['M-14']=f.id; }
ids['M-15']=(await complete(s3,5,'M-15','Introducing yourself · Lesson 3 of 8','+20','67%','3:42','9 / 10 min','Accent')).id;
// Flow 4 · Lesson 4 My family
const s4=section('Flow 4 · Lesson 4 «My family»',3,4);
ids['M-16']=(await q(s4,0,'M-16','L4 · Q1 Choose meaning','Choose the right meaning','Ана',null,[['Father','Default'],['Sister','Default'],['Mother','Selected'],['Grandmother','Default']])).id;
{ const {f,c,pr}=lessonScreen(s4,1,'M-17','L4 · Q2 Fill the gap'); await txt(pr,'Fill in the blank','bodyM','ts','instruction',true); await txt(pr,'Бұл менің ___ .','h1','tp','sentence',true); await txt(pr,'This is my father.','bodyM','ts','translation',true); await answers(c,[['Ана','Default'],['Әке','Selected'],['Аға','Default'],['Әпке','Default']]); bottom(f,[['primary','Check']]); ids['M-17']=f.id; }
{ const {f,c,pr}=lessonScreen(s4,2,'M-18','L4 · Q3 Match pairs'); await txt(pr,'Tap the matching pairs','bodyM','ts','instruction',true);
  const g=AL('HORIZONTAL','pairs'); add(c,g); gap(g,12,V.s12); // a matched pair turns Correct and locks, the current tap is Selected, Check unlocks when all 4 pairs are matched
  for(const col of [[['Ана','Correct'],['Әке','Selected'],['Аға','Default'],['Әпке','Default']],[['Older sister','Default'],['Mother','Correct'],['Father','Default'],['Older brother','Default']]]){ const cl=AL('VERTICAL','column'); g.appendChild(cl); cl.layoutSizingHorizontal='FILL'; gap(cl,12,V.s12); for(const [l,s] of col){ const a=inst(C.answer,'State='+s,{'Label':l},'answer/'+l); add(cl,a); a.primaryAxisAlignItems='CENTER'; bind(a,['paddingLeft','paddingRight'],V.s12); } }
  bottom(f,[['primary','Check']]); f.findOne(n=>n.name==='button/primary').setProperties({State:'Disabled'}); ids['M-18']=f.id; }
ids['M-19']=(await complete(s4,3,'M-19','My family · Lesson 4 of 8','+15','100%','2:58','10 / 10 min','Success')).id;
// Flow 5 · Lesson 5 Numbers
const s5=section('Flow 5 · Lesson 5 «Numbers 1–10»',4,4);
ids['M-20']=(await q(s5,0,'M-20','L5 · Q1 Choose meaning','Choose the right meaning','Бес',null,[['Five','Selected'],['Three','Default'],['Eight','Default'],['Ten','Default']])).id;
ids['M-21']=(await q(s5,1,'M-21','L5 · Q2 True or false','True or false?','Үш = 3',null,[['True','Selected'],['False','Default']])).id;
{ const {f,c,pr}=lessonScreen(s5,2,'M-22','L5 · Q3 Build sentence'); await txt(pr,'Translate by tapping the words','bodyM','ts','instruction',true); await txt(pr,'I have two brothers.','h1','tp','sentence',true);
  const a=AL('HORIZONTAL','answer line'); add(c,a); gap(a,8,V.s8); pad(a,0,0,0,12,null,null,null,V.s12); a.strokes=[P(V.border)]; a.strokeTopWeight=0; a.strokeLeftWeight=0; a.strokeRightWeight=0; a.strokeBottomWeight=1; a.minHeight=68;
  for(const w of ['Менің','екі']){ const ch=chip(w,'Selected'); a.appendChild(ch); ch.resize(104,56); ch.setBoundVariable('height',V.ctl); }
  const bk=AL('HORIZONTAL','word bank'); add(c,bk); bk.layoutWrap='WRAP'; bk.itemSpacing=8; bk.counterAxisSpacing=8; bind(bk,['itemSpacing','counterAxisSpacing'],V.s8);
  for(const w of ['бар','ағам','бес','әке']){ const ch=chip(w,'Default'); bk.appendChild(ch); ch.resize(104,56); ch.setBoundVariable('height',V.ctl); }
  bottom(f,[['primary','Check']]); ids['M-22']=f.id; }
ids['M-23']=(await complete(s5,3,'M-23','Numbers 1–10 · Lesson 5 of 8','+20','100%','4:10','14 / 10 min','Success')).id;
return ids;