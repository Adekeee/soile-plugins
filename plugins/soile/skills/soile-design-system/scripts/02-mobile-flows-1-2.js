// 02 · Mobile Light — Flow 1 Onboarding & sign up (M-01…M-06), Flow 2 Home & course (M-07…M-09)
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
if(page.children.some(n=>n.name.startsWith('Flow 1'))) return {skipped:true};
const K={answer:'7eb2787e0ec532089223c179b0041b59648f9c70',button:'796738bfa6d9f57472aa5471e9902976cc92f736',input:'bb6417f3b50130213ec407dfae4de4b939726112',iconBtn:'ba862eeb6611df64d9f070c799f8560de33484ff',unit:'1f4460ee047e7864ab9df45299c60a678bc0cf07',stat:'6c0d3644fd598f769ab5310592cd8db61b572be4',list:'8a00161078df49c34937cebb42a46a73dba27973',tabbar:'f3750b9aae903f9622e686b7a00f02ed42d2b6d1',topbar:'36afd619d721d178780f1f7b0962b2794b233b00',progress:'2debbb2d4195fe145e483bf65b449b2343b7b89a'};
const KC={sb:'22d00a9309e47adc72925b4dff4b61d6b95438f1',lc:'19b76d66d8d87871f9248c3a0642302fd78da470',sticker:'7dd41d604ce625ff7d12b084af2091535d96de63',flame:'a40040a21986292ba56bacf7a8437f6dab6fc40f',check:'6256b0cf29d66a33b3a38f55b4410d2fb7e6ffb3',google:'05974ffae565a98c853d7e89f5cea685ceada606',apple:'3cb7337f94cbc68b3e206450e14bea42f27bbc47',lock:'798558f88a7ba1515e985246adacf1f84323ae45',play:'39dc56b3273af2f62d780fb8dec8841110c743c5'};
const VK={page:'7f9d5f63c9405851cc3fccf547e400355e90bdf2',border:'5bc281449ebeb88beb356c8c723f283e3b8fb65b',card:'cb1ae822465b67f9bbc12619b03f55c916074e06',tp:'d21eebf2031d8065c4a7b12e2a455a44fed35834',ts:'7b36624e8c1d053dafaaeac42259c267d3cfd231',ta:'8d25dacfdabc1bae968ab72c2391147e6fc004af',primary:'db03365069d29c515c3913f7443a9f1e583fcfdb',avatar:'d6cad337ec654d77647f5a16ae0f523d526b1e17',rxl:'55b7af8dc08090465ca7052b5395d455a2af2fea',rfull:'67d8c6574dc75b04494b3172e0e8f97f6de67e9f',s2:'6c113d5c58a4a6889105aa92ddd368264e4a1e29',s4:'067a4f07484ac0d2288d80ae81ba1e4e302d44ff',s8:'6c24a491131704bb2b82e85ab5ba1125964d2723',s12:'ba705419678258c0220a2be9325a46db2618e74a',s16:'ca8e0b991c7f77dcfc374cbcc7d536c070273f20',s20:'29be74ea70964253fe2b762b671f8fd3d61aa606',s24:'b14e37f6f81d486ba45ed721a1dab12010bb4f2e',s32:'21bad4f32e3d56ab116f5d784034a4b92bc37e37',safe:'485485b332692687bbbdef8c9171f35109c4584b'};
const SK={h1:'fdee17db247c15dfcaa1fe970de77a83ed262d5b',h3:'59e979690cf09c9e881a27484f03ca31d5943f67',bodyL:'78c38b67676f1efe8b21ca13e274a8334adaa4dc',bodyM:'cd422e932f3fb0bf370afe73a05fc11c291dec0c',bodyS:'803dd36c083a56cb64b39b263529fe34df7a6376',labelS:'1eaccd45fbb9a4fe7528646d499531d444ec368e',labelM:'130616602f4cd9ab0277d3e6173311220808539c'};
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
function content(f,top=8,g=16,center=false){ const c=AL('VERTICAL','content'); add(f,c); c.layoutSizingVertical='FILL'; c.clipsContent=true; pad(c,20,20,top,24,V.s20,V.s20,top===8?V.s8:top===32?V.s32:V.s24,V.s24); gap(c,g,g===16?V.s16:g===24?V.s24:V.s12); if(center) c.counterAxisAlignItems='CENTER'; return c; }
function bottom(f,items){ const b=AL('VERTICAL','bottom actions'); add(f,b); pad(b,20,20,12,34,V.s20,V.s20,V.s12,V.safe); gap(b,12,V.s12); for(const [kind,label] of items){ const v={primary:'Variant=Primary, Size=L, State=Default',ghost:'Variant=Ghost, Size=M, State=Default',outline:'Variant=Outline, Size=L, State=Default'}[kind]; add(b,inst(C.button,v,{'Label':label},'button/'+kind)); } return b; }
async function answers(c,items){ const o=AL('VERTICAL','answers'); add(c,o); gap(o,12,V.s12); for(const [l,s] of items) add(o,inst(C.answer,'State='+s,{'Label':l},'answer/'+l)); return o; }
function sticker(c,t){ const s=inst(C.sticker,null,{'Text':t},'sticker'); c.appendChild(s); s.rotation=-3; return s; }
async function brand(c){ const b=AL('HORIZONTAL','brand'); c.appendChild(b); b.counterAxisAlignItems='CENTER'; gap(b,8,V.s8); const d=figma.createEllipse(); d.name='dot'; d.resize(16,16); d.fills=[P(V.primary)]; b.appendChild(d); const t=figma.createText(); await t.setTextStyleIdAsync(S.h3.id); t.characters='Soile'; t.fills=[P(V.tp)]; t.name='wordmark'; b.appendChild(t); return b; }
function onbHeader(f,step){ const h=AL('HORIZONTAL','header'); add(f,h); h.counterAxisAlignItems='CENTER'; pad(h,8,20,4,4,V.s8,V.s20,V.s4,V.s4); gap(h,12,V.s12); h.appendChild(inst(C.iconBtn,'Style=Plain, State=Default',{},'back')); const p=inst(C.progress,'Tone=Accent, Value=40',{},'progress'); h.appendChild(p); p.layoutSizingHorizontal='FILL'; const fl=p.findOne(n=>n.name==='fill'); if(fl) fl.resize(Math.round(p.width*step/3),fl.height); return h; }
function tab(f,a){ add(f,inst(C.tabbar,'Active='+a,{},'tab bar')); }
const ids={};
// ===== Flow 1
const s1=section('Flow 1 · Onboarding & sign up',0,6);
{ const f=screen(s1,0,'M-01','Welcome'); const c=content(f,48,24); await brand(c); sticker(c,'Қош келдің!'); await txt(c,'Learn Kazakh in 5 minutes a day','h1','tp','title'); await txt(c,'Short lessons, real phrases and a streak that keeps you going. Free to start.','bodyL','ts','subtitle');
  bottom(f,[['primary','Get started'],['ghost','I already have an account']]); ids['M-01']=f.id; }
{ const f=screen(s1,1,'M-02','Sign up'); const c=content(f,8,16); await brand(c); const h=AL('VERTICAL','heading'); add(c,h); gap(h,4,V.s4); await txt(h,'Бастайық!','h1','tp','title'); await txt(h,'Create your account — it takes a minute.','bodyM','ts','subtitle');
  add(c,inst(C.button,'Variant=Outline, Size=L, State=Default',{'Label':'Continue with Google','Show icon':true,'Icon':C.google.id},'button/google'));
  for(const [l,v] of [['Name','Your name'],['Email','name@example.com'],['Password','At least 8 characters']]) add(c,inst(C.input,'State=Default',{'Label':l,'Value':v,'Show helper':false},'input/'+l.toLowerCase()));
  bottom(f,[['primary','Create account'],['ghost','Log in instead']]); ids['M-02']=f.id; }
{ const f=screen(s1,2,'M-03','Log in'); const c=content(f,8,16); await brand(c); const h=AL('VERTICAL','heading'); add(c,h); gap(h,4,V.s4); await txt(h,'Қош келдің!','h1','tp','title'); await txt(h,'Welcome back. Log in to keep your streak.','bodyM','ts','subtitle');
  add(c,inst(C.button,'Variant=Outline, Size=L, State=Default',{'Label':'Continue with Apple','Show icon':true,'Icon':C.apple.id},'button/apple'));
  for(const [l,v] of [['Email','aset@mail.kz'],['Password','••••••••']]) add(c,inst(C.input,'State=Default',{'Label':l,'Value':v,'Show helper':false},'input/'+l.toLowerCase()));
  c.appendChild(inst(C.button,'Variant=Ghost, Size=M, State=Default',{'Label':'Forgot password?'},'button/forgot'));
  bottom(f,[['primary','Log in']]); ids['M-03']=f.id; }
const onb=[['M-04','Onboarding · Why','Step 1 of 3','Why do you want to learn Kazakh?','Отбасым-байлығым!',[['Family and friends','Selected'],['Work or study','Default'],['Culture and curiosity','Default'],['Travelling around Kazakhstan','Default']],'Continue'],
 ['M-05','Onboarding · Level','Step 2 of 3','How much Kazakh do you know?','Ап бәрекелді!',[['Starting from zero','Selected'],['I know a few words','Default'],['Some phrases about myself','Default'],['I can hold a conversation','Default']],'Continue'],
 ['M-06','Onboarding · Daily goal','Step 3 of 3','Pick your daily goal','Дайынбыз!',[['5 min a day · Casual','Default'],['10 min a day · Regular','Selected'],['15 min a day · Serious','Default'],['20 min a day · Intense','Default']],'Start learning']];
for(const [k,[id,name,step,q,stk,opts,cta]] of onb.entries()){ const f=screen(s1,3+k,id,name); onbHeader(f,k+1); const c=content(f,8,12); sticker(c,stk); await txt(c,step,'labelS','ta','step'); await txt(c,q,'h1','tp','question'); await answers(c,opts); bottom(f,[['primary',cta]]); ids[id]=f.id; }
// ===== Flow 2
const s2=section('Flow 2 · Home & course',1,3);
{ const f=screen(s2,0,'M-07','Home'); const c=content(f,8,16);
  const hr=AL('HORIZONTAL','greeting'); add(c,hr); hr.counterAxisAlignItems='CENTER'; gap(hr,12,V.s12); const gt=AL('VERTICAL','text'); hr.appendChild(gt); gt.layoutSizingHorizontal='FILL'; await txt(gt,'Good evening','bodyS','ts','overline'); await txt(gt,'Сәлем, Әсет!','h1','tp','title');
  const av=AL('HORIZONTAL','avatar'); av.resize(44,44); av.primaryAxisSizingMode='FIXED'; av.counterAxisSizingMode='FIXED'; av.primaryAxisAlignItems='CENTER'; av.counterAxisAlignItems='CENTER'; av.fills=[P(V.avatar)]; av.cornerRadius=999; bind(av,['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'],V.rfull); const ai=figma.createText(); await ai.setTextStyleIdAsync(S.labelM.id); ai.characters='A'; ai.fills=[P(V.tp)]; av.appendChild(ai); hr.appendChild(av);
  const st=AL('HORIZONTAL','stats'); add(c,st); gap(st,12,V.s12); const a=inst(C.stat,'Type=Progress',{'Label':'Daily goal','Value':'7 / 10 min'}); st.appendChild(a); a.layoutSizingHorizontal='FILL'; const b=inst(C.stat,'Type=Value',{'Label':'Day streak','Value':'7 days','Icon':C.flame.id}); st.appendChild(b); b.layoutSizingHorizontal='FILL'; b.layoutSizingVertical='FILL';
  add(c,inst(C.lc,null,{'Overline':'Unit 2 · Lesson 3 of 8','Title':'Introducing yourself','Description':'Say your name and greet people in Kazakh'},'lesson card'));
  await txt(c,'Your course','h3','tp','section title'); const u=AL('VERTICAL','units'); add(c,u); gap(u,8,V.s8);
  add(u,inst(C.unit,'State=Done',{'Title':'Unit 1 · Basics','Subtitle':'8 of 8 lessons'},'unit/1')); add(u,inst(C.unit,'State=Current',{'Title':'Unit 2 · Greetings & family','Subtitle':'2 of 8 lessons'},'unit/2'));
  tab(f,'Home'); ids['M-07']=f.id; }
{ const f=screen(s2,1,'M-08','Lessons'); add(f,inst(C.topbar,'Type=Title',{'Title':'Lessons','Show action':false},'top bar')); const c=content(f,8,12);
  await txt(c,'10 of 48 lessons done · keep your 7-day streak','bodyM','ts','summary');
  for(const [st,t,s,n] of [['Done','Unit 1 · Basics','8 of 8 lessons','1'],['Current','Unit 2 · Greetings & family','2 of 8 lessons','2'],['Locked','Unit 3 · Food & café','Finish Unit 2 to unlock','3'],['Locked','Unit 4 · City & travel','Finish Unit 3 to unlock','4'],['Locked','Unit 5 · Work & study','Finish Unit 4 to unlock','5'],['Locked','Unit 6 · Holidays','Finish Unit 5 to unlock','6']]) add(c,inst(C.unit,'State='+st,{'Title':t,'Subtitle':s},'unit/'+n));
  tab(f,'Lessons'); ids['M-08']=f.id; }
{ const f=screen(s2,2,'M-09','Unit 2 · Greetings & family'); add(f,inst(C.topbar,'Type=Back',{'Title':'Unit 2','Show action':false},'top bar')); const c=content(f,8,16);
  const h=AL('VERTICAL','heading'); add(c,h); gap(h,4,V.s4); await txt(h,'Greetings & family','h1','tp','title'); await txt(h,'8 lessons · about 40 minutes','bodyM','ts','subtitle');
  const g=AL('VERTICAL','lessons'); add(c,g); g.fills=[P(V.card)]; g.strokes=[P(V.border)]; g.strokeWeight=1; g.cornerRadius=16; bind(g,['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'],V.rxl); pad(g,0,0,4,4,null,null,V.s4,V.s4);
  for(const [n,t,v,ic] of [['1','Hello & goodbye','Done',C.check],['2','Polite words','Done',C.check],['3','Introducing yourself','Start',C.play],['4','My family','8 min',C.play],['5','Numbers 1–10','6 min',C.play],['6','How are you?','Locked',C.lock],['7','Where are you from?','Locked',C.lock],['8','Review','Locked',C.lock]]) add(g,inst(C.list,'State=Default',{'Title':`${n} · ${t}`,'Value':v,'Icon':ic.id},'lesson/'+n));
  bottom(f,[['primary','Start lesson 3']]); ids['M-09']=f.id; }
return ids;