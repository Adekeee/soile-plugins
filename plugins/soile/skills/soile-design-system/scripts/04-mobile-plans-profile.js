// 04 · Mobile Light — Flow 6 Plans & payment (M-24…M-26), Flow 7 Profile & settings (M-27…M-28)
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
if(page.children.some(n=>n.name.startsWith('Flow 6'))) return {skipped:true};
const K={button:'796738bfa6d9f57472aa5471e9902976cc92f736',input:'bb6417f3b50130213ec407dfae4de4b939726112',chip:'66aa74d4b237f32a4d5dba453e4bc7a3119c587c',stat:'6c0d3644fd598f769ab5310592cd8db61b572be4',list:'8a00161078df49c34937cebb42a46a73dba27973',plan:'b51ec4ce1a3f61d5ff2c86d06a8d697c328e02ff',tabbar:'f3750b9aae903f9622e686b7a00f02ed42d2b6d1',topbar:'36afd619d721d178780f1f7b0962b2794b233b00',toggle:'f6a4e9ae8c15536b9d97d64dfde3bb5b981ef40e'};
const KC={sb:'22d00a9309e47adc72925b4dff4b61d6b95438f1',sticker:'7dd41d604ce625ff7d12b084af2091535d96de63',flame:'a40040a21986292ba56bacf7a8437f6dab6fc40f',check:'6256b0cf29d66a33b3a38f55b4410d2fb7e6ffb3',target:'bf82d1cd676f50bb8e2d615a554663d5524300bb',lessons:'f712d8e9da7d62df2a180e52be2fa0d73f8c4543',plans:'1b8b21e2033c3163d8e0f950c980549f9b3b71eb',settings:'58b4f824fb63df27f4e997bb42714e9b81e7cae2',profile:'9c6e50ef0f6f8d08b84293cf9d37b2820fad1253'};
const VK={page:'7f9d5f63c9405851cc3fccf547e400355e90bdf2',border:'5bc281449ebeb88beb356c8c723f283e3b8fb65b',card:'cb1ae822465b67f9bbc12619b03f55c916074e06',tp:'d21eebf2031d8065c4a7b12e2a455a44fed35834',ts:'7b36624e8c1d053dafaaeac42259c267d3cfd231',avatar:'d6cad337ec654d77647f5a16ae0f523d526b1e17',rxl:'55b7af8dc08090465ca7052b5395d455a2af2fea',rfull:'67d8c6574dc75b04494b3172e0e8f97f6de67e9f',s4:'067a4f07484ac0d2288d80ae81ba1e4e302d44ff',s8:'6c24a491131704bb2b82e85ab5ba1125964d2723',s12:'ba705419678258c0220a2be9325a46db2618e74a',s16:'ca8e0b991c7f77dcfc374cbcc7d536c070273f20',s20:'29be74ea70964253fe2b762b671f8fd3d61aa606',s24:'b14e37f6f81d486ba45ed721a1dab12010bb4f2e',s48:'249fc728c32198013cef99b0ba1f36f8075b6592',safe:'485485b332692687bbbdef8c9171f35109c4584b',ctl:'c8ed868da87f8303ead41d1636b91cfbf1ad56c3'};
const SK={h1:'fdee17db247c15dfcaa1fe970de77a83ed262d5b',h2:'5252920c4113e6ba59ffc5024a0c4c300c1b4e4c',h3:'59e979690cf09c9e881a27484f03ca31d5943f67',bodyL:'78c38b67676f1efe8b21ca13e274a8334adaa4dc',bodyM:'cd422e932f3fb0bf370afe73a05fc11c291dec0c',bodyS:'803dd36c083a56cb64b39b263529fe34df7a6376'};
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
function content(f,top=8,g=16){ const c=AL('VERTICAL','content'); add(f,c); c.layoutSizingVertical='FILL'; c.clipsContent=true; pad(c,20,20,top,24,V.s20,V.s20,top===48?V.s48:V.s8,V.s24); gap(c,g,g===16?V.s16:V.s12); return c; }
function bottom(f,items,pb=34){ const b=AL('VERTICAL','bottom actions'); add(f,b); pad(b,20,20,12,pb,V.s20,V.s20,V.s12,pb===34?V.safe:V.s16); gap(b,12,V.s12); for(const [kind,label] of items){ const v={primary:'Variant=Primary, Size=L, State=Default',ghost:'Variant=Ghost, Size=M, State=Default',outline:'Variant=Outline, Size=L, State=Default'}[kind]; add(b,inst(C.button,v,{'Label':label},'button/'+kind)); } return b; }
function group(c,name){ const g=AL('VERTICAL',name); add(c,g); g.fills=[P(V.card)]; g.strokes=[P(V.border)]; g.strokeWeight=1; g.cornerRadius=16; bind(g,['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'],V.rxl); pad(g,0,0,4,4,null,null,V.s4,V.s4); return g; }
const ids={};
const s6=section('Flow 6 · Plans & payment',5,3);
{ const f=screen(s6,0,'M-24','Plans'); add(f,inst(C.topbar,'Type=Title',{'Title':'Plans','Show action':false},'top bar')); const c=content(f,8,12);
  await txt(c,'Learn without limits with Soile Plus. Change or cancel any time.','bodyM','ts','intro');
  add(c,inst(C.plan,'Selected=On',{'Title':'Soile Plus · Yearly','Price':'24 990 ₸ / year · about 2 083 ₸ a month','Badge':'Save 30%'},'plan/yearly'));
  add(c,inst(C.plan,'Selected=Off',{'Title':'Soile Plus · Monthly','Price':'2 990 ₸ / month','Show badge':false},'plan/monthly'));
  await txt(c,'Plus includes','h3','tp','section title'); const g=group(c,'benefits');
  for(const b of ['Unlimited lessons','Offline mode','Pronunciation feedback']) add(g,inst(C.list,'State=Default',{'Title':b,'Icon':C.check.id,'Show value':false,'Show chevron':false}));
  bottom(f,[['primary','Try Plus free for 7 days']],16); add(f,inst(C.tabbar,'Active=Plans',{},'tab bar')); ids['M-24']=f.id; }
{ const f=screen(s6,1,'M-25','Checkout'); add(f,inst(C.topbar,'Type=Back',{'Title':'Checkout','Show action':false},'top bar')); const c=content(f,8,16);
  const g=group(c,'order summary'); add(g,inst(C.list,'State=Default',{'Title':'Soile Plus · Yearly','Value':'24 990 ₸','Icon':C.plans.id,'Show chevron':false}));
  await txt(c,'Payment method','h3','tp','section title');
  const pm=AL('HORIZONTAL','payment methods'); add(c,pm); gap(pm,8,V.s8); for(const [l,s] of [['Card','Selected'],['Kaspi','Default'],['Apple Pay','Default']]){ const ch=inst(C.chip,'State='+s,{'Label':l},'method/'+l); pm.appendChild(ch); ch.layoutSizingHorizontal='FILL'; ch.resize(ch.width,56); ch.setBoundVariable('height',V.ctl); }
  add(c,inst(C.input,'State=Default',{'Label':'Card number','Value':'0000 0000 0000 0000','Show helper':false},'input/card'));
  const r=AL('HORIZONTAL','expiry and cvc'); add(c,r); gap(r,12,V.s12); for(const [l,v] of [['Expiry','MM / YY'],['CVC','123']]){ const i=inst(C.input,'State=Default',{'Label':l,'Value':v,'Show helper':false},'input/'+l.toLowerCase()); r.appendChild(i); i.layoutSizingHorizontal='FILL'; }
  await txt(c,'Free for 7 days, then 24 990 ₸ / year. Cancel any time in Profile.','bodyS','ts','terms');
  bottom(f,[['primary','Start free trial']]); ids['M-25']=f.id; }
{ const f=screen(s6,2,'M-26','Payment success'); const c=content(f,48,16); c.counterAxisAlignItems='CENTER';
  const s=inst(C.sticker,null,{'Text':'Құттықтаймыз!'},'sticker'); c.appendChild(s); s.rotation=-3;
  await txt(c,'Welcome to Soile Plus','h1','tp','title',true); await txt(c,'Your 7-day free trial has started. Unlimited lessons and offline mode are unlocked.','bodyL','ts','subtitle',true);
  const g=group(c,'what next'); for(const [t,ic] of [['Unlimited lessons',C.lessons],['Offline mode',C.check],['Pronunciation feedback',C.target]]) add(g,inst(C.list,'State=Default',{'Title':t,'Icon':ic.id,'Show value':false,'Show chevron':false}));
  bottom(f,[['primary','Continue learning']]); ids['M-26']=f.id; }
const s7=section('Flow 7 · Profile & settings',6,2);
{ const f=screen(s7,0,'M-27','Profile'); add(f,inst(C.topbar,'Type=Title',{'Title':'Profile','Show action':true},'top bar')); const c=content(f,8,16);
  const u=AL('HORIZONTAL','user'); add(c,u); u.counterAxisAlignItems='CENTER'; gap(u,16,V.s16);
  const av=AL('HORIZONTAL','avatar'); av.resize(64,64); av.primaryAxisSizingMode='FIXED'; av.counterAxisSizingMode='FIXED'; av.primaryAxisAlignItems='CENTER'; av.counterAxisAlignItems='CENTER'; av.fills=[P(V.avatar)]; av.cornerRadius=999; bind(av,['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'],V.rfull); const ai=figma.createText(); await ai.setTextStyleIdAsync(S.h2.id); ai.characters='A'; ai.fills=[P(V.tp)]; av.appendChild(ai); u.appendChild(av);
  const nm=AL('VERTICAL','name'); u.appendChild(nm); nm.layoutSizingHorizontal='FILL'; gap(nm,4,V.s4); await txt(nm,'Aset','h2','tp','name'); await txt(nm,'Learning Kazakh since October 2026','bodyS','ts','since');
  const st=AL('VERTICAL','stats'); add(c,st); gap(st,12,V.s12);
  for(const pair of [[['Day streak','7',C.flame],['Total XP','840',C.target]],[['Lessons done','10',C.lessons],['Words learned','126',C.check]]]){ const r=AL('HORIZONTAL','row'); add(st,r); gap(r,12,V.s12); for(const [l,v,ic] of pair){ const x=inst(C.stat,'Type=Value',{'Label':l,'Value':v,'Icon':ic.id}); r.appendChild(x); x.layoutSizingHorizontal='FILL'; } }
  const g=group(c,'account'); for(const [t,v,ic,n] of [['Your plan','Free',C.plans,'plan'],['Daily goal','10 min',C.target,'goal'],['Settings',null,C.settings,'settings']]) add(g,inst(C.list,'State=Default',v?{'Title':t,'Value':v,'Icon':ic.id}:{'Title':t,'Show value':false,'Icon':ic.id},'row/'+n));
  add(f,inst(C.tabbar,'Active=Profile',{},'tab bar')); ids['M-27']=f.id; }
{ const f=screen(s7,1,'M-28','Settings'); add(f,inst(C.topbar,'Type=Back',{'Title':'Settings','Show action':false},'top bar')); const c=content(f,8,16);
  for(const [title,rows] of [['Learning',[['Daily reminder · 20:00','On'],['Sound effects','On'],['Listening exercises','On']]],['App',[['Dark theme','Off']]]]){
    await txt(c,title,'h3','tp','group title'); const g=group(c,'group/'+title);
    for(const [t,state] of rows){ const r=AL('HORIZONTAL','row/'+t); add(g,r); r.counterAxisAlignItems='CENTER'; pad(r,0,16,0,0,null,V.s16,null,null); const li=inst(C.list,'State=Default',{'Title':t,'Show value':false,'Show chevron':false,'Icon':C.settings.id}); r.appendChild(li); li.layoutSizingHorizontal='FILL'; r.appendChild(inst(C.toggle,'State='+state,{},'toggle')); } }
  const g2=group(c,'account'); for(const [t,v,ic] of [['Interface language','English',C.profile],['Daily goal','10 min',C.target]]) add(g2,inst(C.list,'State=Default',{'Title':t,'Value':v,'Icon':ic.id}));
  bottom(f,[['outline','Log out']]); ids['M-28']=f.id; }
return ids;