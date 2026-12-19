// 07 · Desktop Light — D-01…D-08 in two flows (Platform = Desktop, Theme = Light)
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
if(page.children.length) return {skipped:true};
const K={button:'796738bfa6d9f57472aa5471e9902976cc92f736',answer:'7eb2787e0ec532089223c179b0041b59648f9c70',iconBtn:'ba862eeb6611df64d9f070c799f8560de33484ff',topnav:'36d804acb123d7f2337e341c8920fb563b1980a2',unit:'1f4460ee047e7864ab9df45299c60a678bc0cf07',stat:'6c0d3644fd598f769ab5310592cd8db61b572be4',list:'8a00161078df49c34937cebb42a46a73dba27973',plan:'b51ec4ce1a3f61d5ff2c86d06a8d697c328e02ff',feedback:'b09489175e3a06702cb7b0963f8e3a2ae288a066'};
const KC={lh:'87755311c88f2fba26df66932ed55590804c93c4',lc:'19b76d66d8d87871f9248c3a0642302fd78da470',sticker:'7dd41d604ce625ff7d12b084af2091535d96de63',speaker:'2b43349c8ec06c5daf2b50f148a234be8ae18223',flame:'a40040a21986292ba56bacf7a8437f6dab6fc40f',check:'6256b0cf29d66a33b3a38f55b4410d2fb7e6ffb3',target:'bf82d1cd676f50bb8e2d615a554663d5524300bb',lessons:'f712d8e9da7d62df2a180e52be2fa0d73f8c4543',plans:'1b8b21e2033c3163d8e0f950c980549f9b3b71eb',settings:'58b4f824fb63df27f4e997bb42714e9b81e7cae2',profile:'9c6e50ef0f6f8d08b84293cf9d37b2820fad1253',play:'39dc56b3273af2f62d780fb8dec8841110c743c5',lock:'798558f88a7ba1515e985246adacf1f84323ae45'};
const VK={page:'7f9d5f63c9405851cc3fccf547e400355e90bdf2',tp:'d21eebf2031d8065c4a7b12e2a455a44fed35834',ts:'7b36624e8c1d053dafaaeac42259c267d3cfd231',card:'cb1ae822465b67f9bbc12619b03f55c916074e06',border:'5bc281449ebeb88beb356c8c723f283e3b8fb65b',avatar:'d6cad337ec654d77647f5a16ae0f523d526b1e17',rxl:'55b7af8dc08090465ca7052b5395d455a2af2fea',rfull:'67d8c6574dc75b04494b3172e0e8f97f6de67e9f',s4:'067a4f07484ac0d2288d80ae81ba1e4e302d44ff',s8:'6c24a491131704bb2b82e85ab5ba1125964d2723',s12:'ba705419678258c0220a2be9325a46db2618e74a',s16:'ca8e0b991c7f77dcfc374cbcc7d536c070273f20',s24:'b14e37f6f81d486ba45ed721a1dab12010bb4f2e',s32:'21bad4f32e3d56ab116f5d784034a4b92bc37e37',s48:'249fc728c32198013cef99b0ba1f36f8075b6592',h1size:'7e5aca7d56ec3b12707dae6a77d015b6532810f1'};
const SK={display:'4ac23631c1f0a7c91fbb3bafa47e8f5ce14dc3ce',h1:'fdee17db247c15dfcaa1fe970de77a83ed262d5b',h2:'5252920c4113e6ba59ffc5024a0c4c300c1b4e4c',h3:'59e979690cf09c9e881a27484f03ca31d5943f67',bodyM:'cd422e932f3fb0bf370afe73a05fc11c291dec0c',bodyS:'803dd36c083a56cb64b39b263529fe34df7a6376'};
const C={}; for(const [n,k] of Object.entries(K)) C[n]=await SOILE.cs(k); for(const [n,k] of Object.entries(KC)) C[n]=await SOILE.c(k);
const V={}; for(const [n,k] of Object.entries(VK)) V[n]=await SOILE.v(k);
const S={}; for(const [n,k] of Object.entries(SK)){ S[n]=await SOILE.s(k); await figma.loadFontAsync(S[n].fontName); }
const THEME=await figma.variables.getVariableCollectionByIdAsync(V.page.variableCollectionId), PLAT=await figma.variables.getVariableCollectionByIdAsync(V.h1size.variableCollectionId);
const MODE=THEME.modes.find(m=>m.name==='Light').modeId, DESK=PLAT.modes.find(m=>m.name==='Desktop').modeId;
const P=v=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
const bind=(n,props,v)=>{for(const p of props) n.setBoundVariable(p,v);};
const gap=(n,g,v)=>{n.itemSpacing=g; bind(n,['itemSpacing'],v);};
const AL=(dir,name)=>{const f=figma.createAutoLayout(dir,{name}); f.fills=[]; return f;};
const inst=(s,variant,props={},name)=>{const c=s.type==='COMPONENT_SET'?s.children.find(x=>x.name===variant):s; if(!c) throw new Error('variant '+variant+' / '+s.name); const i=c.createInstance(); const keys=Object.keys(i.componentProperties); const m={}; for(const [k,v] of Object.entries(props)){const key=keys.find(x=>x.split('#')[0]===k); if(!key) throw new Error('prop '+k+' on '+s.name); m[key]=v;} if(Object.keys(m).length) i.setProperties(m); if(name) i.name=name; return i;};
const add=(p,n)=>{p.appendChild(n); n.layoutSizingHorizontal='FILL'; return n;};
const txt=async(p,c,st,col,name,center)=>{const t=figma.createText(); await t.setTextStyleIdAsync(S[st].id); t.characters=c; t.fills=[P(V[col])]; t.name=name||'text'; p.appendChild(t); t.layoutSizingHorizontal='FILL'; t.textAutoResize='HEIGHT'; if(center) t.textAlignHorizontal='CENTER'; return t;};
function section(name,idx,n){ const s=figma.createSection(); s.name=name; page.appendChild(s); s.x=0; s.y=idx*1900; s.resizeWithoutConstraints(120+n*1640+260,1700); return s; }
function screen(sec,i,id,name){ const f=figma.createFrame(); sec.appendChild(f); f.name=`${id} · ${name}`; f.resize(1440,1024); f.layoutMode='VERTICAL'; f.primaryAxisSizingMode='FIXED'; f.counterAxisSizingMode='FIXED'; f.counterAxisAlignItems='CENTER'; f.fills=[P(V.page)]; f.clipsContent=true; f.x=120+i*1640; f.y=160; f.setExplicitVariableModeForCollection(THEME,MODE); f.setExplicitVariableModeForCollection(PLAT,DESK); return f; }
function container(f,w=1040){ const c=AL('VERTICAL','container '+w); f.appendChild(c); c.resize(w,100); c.counterAxisSizingMode='FIXED'; c.primaryAxisSizingMode='AUTO'; c.paddingTop=48; bind(c,['paddingTop'],V.s48); gap(c,24,V.s24); return c; }
function cols(c){ const r=AL('HORIZONTAL','columns'); add(c,r); gap(r,24,V.s24); const m=AL('VERTICAL','main'); r.appendChild(m); m.layoutSizingHorizontal='FILL'; gap(m,16,V.s16); const s=AL('VERTICAL','sidebar 320'); r.appendChild(s); s.resize(320,100); s.counterAxisSizingMode='FIXED'; s.primaryAxisSizingMode='AUTO'; gap(s,16,V.s16); return [m,s]; }
function group(c,name){ const g=AL('VERTICAL',name); add(c,g); g.fills=[P(V.card)]; g.strokes=[P(V.border)]; g.strokeWeight=1; g.cornerRadius=16; bind(g,['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'],V.rxl); g.paddingTop=g.paddingBottom=4; bind(g,['paddingTop','paddingBottom'],V.s4); return g; }
function lessonFrame(sec,i,id,name){ const f=screen(sec,i,id,name); const hdr=AL('VERTICAL','header 1040'); f.appendChild(hdr); hdr.resize(1040,56); hdr.counterAxisSizingMode='FIXED'; hdr.paddingTop=24; bind(hdr,['paddingTop'],V.s24); add(hdr,inst(C.lh,null,{},'lesson header'));
  const body=AL('VERTICAL','content'); f.appendChild(body); body.layoutSizingHorizontal='FILL'; body.layoutSizingVertical='FILL'; body.counterAxisAlignItems='CENTER'; body.paddingTop=48; bind(body,['paddingTop'],V.s48);
  const col=AL('VERTICAL','column 600'); body.appendChild(col); col.resize(600,100); col.counterAxisSizingMode='FIXED'; col.primaryAxisSizingMode='AUTO'; gap(col,32,V.s32); const pr=AL('VERTICAL','prompt'); add(col,pr); pr.counterAxisAlignItems='CENTER'; gap(pr,8,V.s8); return {f,col,pr}; }
function bar(f,node){ const b=AL('VERTICAL','bottom actions'); f.appendChild(b); b.layoutSizingHorizontal='FILL'; b.counterAxisAlignItems='CENTER'; b.paddingTop=24; b.paddingBottom=32; bind(b,['paddingTop'],V.s24); bind(b,['paddingBottom'],V.s32); b.strokes=[P(V.border)]; b.strokeTopWeight=1; b.strokeBottomWeight=0; b.strokeLeftWeight=0; b.strokeRightWeight=0; const w=AL('VERTICAL','width 600'); b.appendChild(w); w.resize(600,56); w.counterAxisSizingMode='FIXED'; add(w,node); return b; }
const ids={};
const s1=section('Flow D1 · Learning (desktop)',0,5);
{ const f=screen(s1,0,'D-01','Home'); add(f,inst(C.topnav,'Active=Home',{},'top nav')); const c=container(f);
  const gr=AL('VERTICAL','greeting'); add(c,gr); gap(gr,4,V.s4); await txt(gr,'Good evening','bodyM','ts','overline'); await txt(gr,'Сәлем, Әсет!','h1','tp','title');
  const [m,s]=cols(c); add(m,inst(C.lc,null,{'Overline':'Unit 2 · Lesson 3 of 8','Title':'Introducing yourself','Description':'Say your name and greet people in Kazakh'},'lesson card'));
  await txt(m,'Your course','h3','tp','section title'); const u=AL('VERTICAL','units'); add(m,u); gap(u,12,V.s12);
  for(const [st,t,sub,n] of [['Done','Unit 1 · Basics','8 of 8 lessons','1'],['Current','Unit 2 · Greetings & family','2 of 8 lessons','2'],['Locked','Unit 3 · Food & café','Finish Unit 2 to unlock','3']]) add(u,inst(C.unit,'State='+st,{'Title':t,'Subtitle':sub},'unit/'+n));
  add(s,inst(C.stat,'Type=Progress',{'Label':'Daily goal','Value':'7 / 10 min'})); add(s,inst(C.stat,'Type=Value',{'Label':'Day streak','Value':'7 days','Icon':C.flame.id})); add(s,inst(C.stat,'Type=Value',{'Label':'Words learned','Value':'126','Icon':C.check.id}));
  ids['D-01']=f.id; }
{ const f=screen(s1,1,'D-02','Unit 2 · Greetings & family'); add(f,inst(C.topnav,'Active=Lessons',{},'top nav')); const c=container(f);
  const h=AL('VERTICAL','heading'); add(c,h); gap(h,4,V.s4); await txt(h,'Greetings & family','h1','tp','title'); await txt(h,'Unit 2 · 8 lessons · about 40 minutes','bodyM','ts','subtitle');
  const [m,s]=cols(c); const g=group(m,'lessons');
  for(const [n,t,v,ic] of [['1','Hello & goodbye','Done',C.check],['2','Polite words','Done',C.check],['3','Introducing yourself','Start',C.play],['4','My family','8 min',C.play],['5','Numbers 1–10','6 min',C.play],['6','How are you?','Locked',C.lock],['7','Where are you from?','Locked',C.lock],['8','Review','Locked',C.lock]]) add(g,inst(C.list,'State=Default',{'Title':`${n} · ${t}`,'Value':v,'Icon':ic.id},'lesson/'+n));
  add(s,inst(C.stat,'Type=Progress',{'Label':'Unit progress','Value':'2 / 8 lessons'})); add(s,inst(C.button,'Variant=Primary, Size=L, State=Default',{'Label':'Start lesson 3'},'button/primary'));
  ids['D-02']=f.id; }
{ const {f,col,pr}=lessonFrame(s1,2,'D-03','Lesson · Question'); await txt(pr,'Choose the right meaning','bodyM','ts','instruction',true); await txt(pr,'Рахмет','display','tp','word',true); pr.appendChild(inst(C.iconBtn,'Style=Filled, State=Default',{'Icon':C.speaker.id},'play audio'));
  const a=AL('VERTICAL','answers'); add(col,a); gap(a,12,V.s12); for(const [l,s] of [['Hello','Default'],['Thank you','Selected'],['Goodbye','Default'],['Please','Default']]) add(a,inst(C.answer,'State='+s,{'Label':l},'answer/'+l));
  bar(f,inst(C.button,'Variant=Primary, Size=L, State=Default',{'Label':'Check'},'button/primary')); ids['D-03']=f.id; }
{ const {f,col,pr}=lessonFrame(s1,3,'D-04','Lesson · Correct'); await txt(pr,'Choose the right meaning','bodyM','ts','instruction',true); await txt(pr,'Рахмет','display','tp','word',true); pr.appendChild(inst(C.iconBtn,'Style=Filled, State=Default',{'Icon':C.speaker.id},'play audio'));
  const a=AL('VERTICAL','answers'); add(col,a); gap(a,12,V.s12); for(const [l,s] of [['Hello','Default'],['Thank you','Correct'],['Goodbye','Default'],['Please','Default']]) add(a,inst(C.answer,'State='+s,{'Label':l},'answer/'+l));
  const fb=inst(C.feedback,'Type=Correct',{'Title':'Дұрыс! Correct','Message':'Рахмет — Thank you'},'feedback'); const sp=AL('VERTICAL','spacer'); f.appendChild(sp); sp.layoutSizingVertical='HUG'; const w=AL('VERTICAL','feedback 600'); f.appendChild(w); w.resize(600,100); w.counterAxisSizingMode='FIXED'; w.primaryAxisSizingMode='AUTO'; add(w,fb); sp.remove(); ids['D-04']=f.id; }
{ const f=screen(s1,4,'D-05','Lesson complete'); const c=container(f,600); c.counterAxisAlignItems='CENTER'; c.paddingTop=96; c.setBoundVariable('paddingTop',V.s48); gap(c,16,V.s16);
  const st=inst(C.sticker,null,{'Text':'Керемет!'},'sticker'); c.appendChild(st); st.rotation=-3; await txt(c,'Lesson complete!','h1','tp','title',true); await txt(c,'Introducing yourself · Lesson 3 of 8','bodyM','ts','subtitle',true);
  const r=AL('HORIZONTAL','results'); add(c,r); gap(r,12,V.s12); for(const [l,v] of [['XP earned','+20'],['Accuracy','100%'],['Time','3:42']]){ const x=inst(C.stat,'Type=Value',{'Label':l,'Value':v,'Show icon':false}); r.appendChild(x); x.layoutSizingHorizontal='FILL'; }
  add(c,inst(C.stat,'Type=Progress',{'Label':'Daily goal','Value':'9 / 10 min'})); add(c,inst(C.button,'Variant=Primary, Size=L, State=Default',{'Label':'Continue'},'button/primary')); // desktop flow shows no wrong answer → 100 %, no Review mistakes (lesson logic 1.4.2)
  ids['D-05']=f.id; }
const s2=section('Flow D2 · Plans & profile (desktop)',1,3);
{ const f=screen(s2,0,'D-06','Plans'); add(f,inst(C.topnav,'Active=Plans',{},'top nav')); const c=container(f);
  const h=AL('VERTICAL','heading'); add(c,h); gap(h,4,V.s4); await txt(h,'Choose your plan','h1','tp','title'); await txt(h,'Learn without limits with Soile Plus. Change or cancel any time.','bodyM','ts','subtitle');
  const pl=AL('HORIZONTAL','plans'); add(c,pl); gap(pl,16,V.s16); for(const [sel,pr] of [['On',{'Title':'Soile Plus · Yearly','Price':'24 990 ₸ / year · about 2 083 ₸ a month','Badge':'Save 30%'}],['Off',{'Title':'Soile Plus · Monthly','Price':'2 990 ₸ / month','Show badge':false}]]){ const p=inst(C.plan,'Selected='+sel,pr); pl.appendChild(p); p.layoutSizingHorizontal='FILL'; }
  const [m,s]=cols(c); await txt(m,'Plus includes','h3','tp','section title'); const g=group(m,'benefits'); for(const b of ['Unlimited lessons','Offline mode','Pronunciation feedback']) add(g,inst(C.list,'State=Default',{'Title':b,'Icon':C.check.id,'Show value':false,'Show chevron':false}));
  add(s,inst(C.button,'Variant=Primary, Size=L, State=Default',{'Label':'Try Plus free for 7 days'},'button/primary')); await txt(s,'Then 24 990 ₸ / year. Cancel any time in Profile.','bodyS','ts','note');
  ids['D-06']=f.id; }
{ const f=screen(s2,1,'D-07','Profile'); add(f,inst(C.topnav,'Active=Profile',{},'top nav')); const c=container(f);
  const u=AL('HORIZONTAL','user'); add(c,u); u.counterAxisAlignItems='CENTER'; gap(u,24,V.s24); const av=AL('HORIZONTAL','avatar'); av.resize(80,80); av.primaryAxisSizingMode='FIXED'; av.counterAxisSizingMode='FIXED'; av.primaryAxisAlignItems='CENTER'; av.counterAxisAlignItems='CENTER'; av.fills=[P(V.avatar)]; av.cornerRadius=999; bind(av,['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'],V.rfull); const ai=figma.createText(); await ai.setTextStyleIdAsync(S.h2.id); ai.characters='A'; ai.fills=[P(V.tp)]; av.appendChild(ai); u.appendChild(av);
  const nm=AL('VERTICAL','name'); u.appendChild(nm); nm.layoutSizingHorizontal='FILL'; gap(nm,4,V.s4); await txt(nm,'Aset','h1','tp','name'); await txt(nm,'Learning Kazakh since October 2026','bodyM','ts','since'); // no Edit profile: not in the concept (1.4.3)
  const st=AL('HORIZONTAL','stats'); add(c,st); gap(st,16,V.s16); for(const [l,v,ic] of [['Day streak','7',C.flame],['Total XP','840',C.target],['Lessons done','10',C.lessons],['Words learned','126',C.check]]){ const x=inst(C.stat,'Type=Value',{'Label':l,'Value':v,'Icon':ic.id}); st.appendChild(x); x.layoutSizingHorizontal='FILL'; }
  const [m,s]=cols(c); await txt(m,'Settings','h3','tp','section title'); const g=group(m,'settings'); for(const [t,v,ic] of [['Daily goal','10 min',C.target],['Notifications','On',C.settings],['Interface language','English',C.profile]]) add(g,inst(C.list,'State=Default',{'Title':t,'Value':v,'Icon':ic.id,'Show chevron':false})); // read-only on desktop; edited in the app (M-51, M-52)
  await txt(s,'Your plan','h3','tp','plan title'); add(s,inst(C.plan,'Selected=Off',{'Title':'Free','Price':'5 lessons a day','Show badge':false})); add(s,inst(C.button,'Variant=Primary, Size=L, State=Default',{'Label':'Upgrade to Plus'},'button/primary'));
  ids['D-07']=f.id; }
{ const f=screen(s2,2,'D-08','Plus trial started'); f.primaryAxisAlignItems='CENTER'; const c=container(f,600); c.counterAxisAlignItems='CENTER'; gap(c,16,V.s16);
  const st=inst(C.sticker,null,{'Text':'Құттықтаймыз!'},'sticker'); c.appendChild(st); st.rotation=-3; await txt(c,'Welcome to Soile Plus','h1','tp','title',true); await txt(c,'Your 7-day free trial has started. Unlimited lessons and offline mode are unlocked.','bodyM','ts','subtitle',true);
  add(c,inst(C.button,'Variant=Primary, Size=L, State=Default',{'Label':'Start learning'},'button/primary'));
  ids['D-08']=f.id; }
return ids;