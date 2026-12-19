// 20 · Flow to design: builds "<Feature> — mobile" and "<Feature> — web" from the brief and the flowchart.
// Edit only DATA. One call builds both platforms and both themes. Safe to run again: existing screens are skipped;
// codes listed in F.rebuild are refilled in place, so arrows attached to them survive.
// ===== DATA (edit) =====
const F={feature:'Feature name',area:'Area',desc:'One line about the feature',platforms:['mobile','web'],rebuild:[]};
// main: the main path, left to right. branches: one row each, under the screen "from".
const LANES=[{id:'A',name:'Lane name',main:['A1'],branches:[]}];
// S: code → {n name, w "When:", notes [[tone,title,text]], top {type Title|Back,title}, lesson 0…100 (answered of all, so the first question is 0), tab, center, b blocks, act [[variant,label]], web {w 600|1040, b, aside}}
const S={A1:{n:'Screen',w:'opened the app',notes:[['Info','Why','…']],top:{type:'Title',title:'…'},tab:'Lessons',b:[['body','…']],act:[['Primary','Continue']]}};
// ===== ENGINE (do not edit) =====
const LIB=(()=>{let x=null;const skip=p=>/^draft|^0\d · |^——— |^Feature · |^UX Research/.test(p.name);
 const index=async()=>{if(x)return x;x={};for(const p of figma.root.children){if(skip(p))continue;await p.loadAsync();for(const n of p.findAllWithCriteria({types:['COMPONENT_SET','COMPONENT']})){try{x[n.key]=n;}catch(e){}}}
  for(const v of await figma.variables.getLocalVariablesAsync())x[v.key]=v;for(const s of await figma.getLocalTextStylesAsync())x[s.key]=s;return x;};
 const imp={cs:k=>figma.importComponentSetByKeyAsync(k),c:k=>figma.importComponentByKeyAsync(k),v:k=>figma.variables.importVariableByKeyAsync(k),s:k=>figma.importStyleByKeyAsync(k)};
 return async(t,k)=>(await index())[k]||(x[k]=await imp[t](k).catch(e=>{throw new Error(`Soile asset not found (${t} ${k}): publish the library and enable it in this file. ${e.message}`);}));})();
const SETS={Button:'796738bfa6d9f57472aa5471e9902976cc92f736',Input:'bb6417f3b50130213ec407dfae4de4b939726112',Answer:'7eb2787e0ec532089223c179b0041b59648f9c70',Chip:'66aa74d4b237f32a4d5dba453e4bc7a3119c587c',Toggle:'f6a4e9ae8c15536b9d97d64dfde3bb5b981ef40e','Icon button':'ba862eeb6611df64d9f070c799f8560de33484ff','Tab bar':'f3750b9aae903f9622e686b7a00f02ed42d2b6d1','Top bar':'36afd619d721d178780f1f7b0962b2794b233b00','Top nav':'36d804acb123d7f2337e341c8920fb563b1980a2','Progress bar':'2debbb2d4195fe145e483bf65b449b2343b7b89a','Feedback sheet':'b09489175e3a06702cb7b0963f8e3a2ae288a066','Unit row':'1f4460ee047e7864ab9df45299c60a678bc0cf07','Stat card':'6c0d3644fd598f769ab5310592cd8db61b572be4','List item':'8a00161078df49c34937cebb42a46a73dba27973','Plan card':'b51ec4ce1a3f61d5ff2c86d06a8d697c328e02ff',Heading:'5625827f5a0b47f5a0dcb9570c03304780a7803d',Alert:'633835507cea52c20bcf1ab1ba443d7b7da53e51','Empty state':'cc64eb21f14a4c12e7d26b8b4955c95db5fe1bf8',Skeleton:'2cd5d5395b8a79875f30315b60d7d679255bf781'};
const COMPS={'Status bar':'22d00a9309e47adc72925b4dff4b61d6b95438f1','Lesson header':'87755311c88f2fba26df66932ed55590804c93c4','Lesson card':'19b76d66d8d87871f9248c3a0642302fd78da470',Sticker:'7dd41d604ce625ff7d12b084af2091535d96de63',
 Home:'47a63c37c5a7ef402b751c87c9901f42cea43ee1',Lessons:'f712d8e9da7d62df2a180e52be2fa0d73f8c4543',Plans:'1b8b21e2033c3163d8e0f950c980549f9b3b71eb',Profile:'9c6e50ef0f6f8d08b84293cf9d37b2820fad1253','Chevron left':'9b5564bb01b1fc4d065836246efd8a8144c90c3b',Close:'c0b6e265d6e47dd8f3222befdf20e1b900f51049',Settings:'58b4f824fb63df27f4e997bb42714e9b81e7cae2',Check:'6256b0cf29d66a33b3a38f55b4410d2fb7e6ffb3',Flame:'a40040a21986292ba56bacf7a8437f6dab6fc40f',Target:'bf82d1cd676f50bb8e2d615a554663d5524300bb',Play:'39dc56b3273af2f62d780fb8dec8841110c743c5',Speaker:'2b43349c8ec06c5daf2b50f148a234be8ae18223',Lock:'798558f88a7ba1515e985246adacf1f84323ae45',AlertIcon:'1aa7cf5b1cb3e1f120dc132371d922ad4d1a56e6',Info:'768ccd12690eb1fb54044e2e8f312c5879384b18',Offline:'b629b54db3a1b137a4618cf06b5944d7aeaf490c',Clock:'4a196815585ca66c0195cc00aebd544753cf205f',Bell:'f539682693fa7a3aee275ea257a4996af10c8206',Calendar:'1fc3cb91eb1b13a681141a1f56eb7c850e2139ae',Plus:'2e3dace58e41841af63d5a521faf28619558d963',Search:'774dcb838087e2388d41aec32309df6255e0e75f',Retry:'c99331cf49ef22bfe98236b64dafd127a5279021',Bookmark:'a32898253627547b8371b1fb0e70e02ecef3b58b',Trash:'fb2e6aa693971e3351f4f4d48df7b70e8e976073',Microphone:'bfbeda368734f0f0970e47aaf76d8ef54cab4c55',People:'2aa40ff4b69c2366e28bcfb5d90b36228ff4a94b'};
const VK={page:'7f9d5f63c9405851cc3fccf547e400355e90bdf2',card:'cb1ae822465b67f9bbc12619b03f55c916074e06',raised:'40ed1cbbca486f3f0e90376566e0a405f84f1c6f',border:'5bc281449ebeb88beb356c8c723f283e3b8fb65b',tp:'d21eebf2031d8065c4a7b12e2a455a44fed35834',ts:'7b36624e8c1d053dafaaeac42259c267d3cfd231',ta:'8d25dacfdabc1bae968ab72c2391147e6fc004af',rxl:'55b7af8dc08090465ca7052b5395d455a2af2fea',safe:'485485b332692687bbbdef8c9171f35109c4584b',4:'067a4f07484ac0d2288d80ae81ba1e4e302d44ff',8:'6c24a491131704bb2b82e85ab5ba1125964d2723',12:'ba705419678258c0220a2be9325a46db2618e74a',16:'ca8e0b991c7f77dcfc374cbcc7d536c070273f20',20:'29be74ea70964253fe2b762b671f8fd3d61aa606',24:'b14e37f6f81d486ba45ed721a1dab12010bb4f2e',32:'21bad4f32e3d56ab116f5d784034a4b92bc37e37',48:'249fc728c32198013cef99b0ba1f36f8075b6592',80:'9710aa51f613ac082d2ba33b424fb6ed59439fd9',h1size:'7e5aca7d56ec3b12707dae6a77d015b6532810f1'};
const TK={display:['4ac23631c1f0a7c91fbb3bafa47e8f5ce14dc3ce','tp'],h1:['fdee17db247c15dfcaa1fe970de77a83ed262d5b','tp'],h2:['5252920c4113e6ba59ffc5024a0c4c300c1b4e4c','tp'],h3:['59e979690cf09c9e881a27484f03ca31d5943f67','tp'],lead:['78c38b67676f1efe8b21ca13e274a8334adaa4dc','ts'],body:['cd422e932f3fb0bf370afe73a05fc11c291dec0c','ts'],small:['803dd36c083a56cb64b39b263529fe34df7a6376','ts'],over:['1eaccd45fbb9a4fe7528646d499531d444ec368e','ta']};
const V={};for(const[k,v]of Object.entries(VK))V[k]=await LIB('v',v);
const T={};for(const[k,v]of Object.entries(TK)){T[k]=await LIB('s',v[0]);await figma.loadFontAsync(T[k].fontName);}
const THEME=await figma.variables.getVariableCollectionByIdAsync(V.page.variableCollectionId),PLAT=await figma.variables.getVariableCollectionByIdAsync(V.h1size.variableCollectionId);
const mode=(c,n)=>c.modes.find(m=>m.name===n).modeId;
const P=k=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',V[k]);
const num=(n,props,k)=>{const val=k==='safe'?34:k==='rxl'?16:+k;for(const p of props){n[p]=val;n.setBoundVariable(p,V[k]);}};
const AL=(p,dir,name,gap,fill=true)=>{const f=figma.createAutoLayout(dir,{name});f.fills=[];p.appendChild(f);if(gap)num(f,['itemSpacing'],gap);if(fill)f.layoutSizingHorizontal='FILL';return f;};
const inst=async(comp,variant,props={},name)=>{const set=SETS[comp]?await LIB('cs',SETS[comp]):await LIB('c',COMPS[comp]);let c=set;
 if(set.type==='COMPONENT_SET'){const want=(variant||'').split(', ');c=set.children.find(x=>x.name===variant)||set.children.find(x=>want.every(w=>x.name.split(', ').includes(w)));if(!c)throw new Error(`No variant "${variant}" in ${comp}`);}
 const i=c.createInstance(),keys=Object.keys(i.componentProperties),m={};for(const[k,v]of Object.entries(props)){const key=keys.find(x=>x.split('#')[0]===k);if(!key)throw new Error(`No property "${k}" in ${comp}`);m[key]=k==='Icon'?(await LIB('c',COMPS[v])).id:v;}
 if(Object.keys(m).length)i.setProperties(m);i.name=name||comp;return i;};
const add=(p,n)=>{p.appendChild(n);n.layoutSizingHorizontal='FILL';return n;};
const text=async(p,st,chars,center)=>{const t=figma.createText();await t.setTextStyleIdAsync(T[st].id);t.characters=chars;t.fills=[P(TK[st][1])];t.name=st;p.appendChild(t);t.layoutSizingHorizontal='FILL';t.textAutoResize='HEIGHT';if(center)t.textAlignHorizontal='CENTER';return t;};
const box=(p,name,pad,gap)=>{const g=AL(p,'VERTICAL',name,gap);g.fills=[P('card')];g.strokes=[P('border')];g.strokeWeight=1;num(g,['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'],'rxl');num(g,['paddingTop','paddingBottom'],pad);if(pad>4)num(g,['paddingLeft','paddingRight'],pad);return g;};
const theme=(f,n)=>{f.clearExplicitVariableModeForCollection(THEME);f.setExplicitVariableModeForCollection(THEME,mode(THEME,n));}; // clear first: a refilled frame keeps raw colors otherwise
const button=(v,l)=>inst('Button',`Variant=${v}, Size=${v==='Ghost'||v==='Danger outline'?'M':'L'}, State=Default`,{Label:l},'button/'+v.toLowerCase());
// blocks: text ['h1'|'h2'|'h3'|'lead'|'body'|'small'|'over'|'display', text] · ['c',component,variant,props] · ['list',[[title,value,icon,chevron]]] · ['row',[blocks]] · ['grid',columnsOnWeb,[blocks]]
// ['card',[blocks]] · ['alert',tone,title,message] · ['empty',Type,icon,title,message,action] · ['skel',Type,count] · ['progress',tone,value] · ['btn',variant,label] · ['sound'] · ['space']
async function draw(p,b,web,ctr){const[k,...a]=b;
 if(T[k])return text(p,k,a[0],ctr||a[1]);
 if(k==='c'){const i=await inst(a[0],a[1],a[2]||{});p.appendChild(i);if(!['Sticker','Icon button','Toggle'].includes(a[0]))i.layoutSizingHorizontal='FILL';if(a[0]==='Sticker')i.rotation=-3;return i;}
 if(k==='list'){const g=box(p,'list',4);for(const[t,v,ic,ch]of a[0])add(g,await inst('List item','State=Default',{Title:t,'Show value':!!v,...(v?{Value:v}:{}),'Show icon':!!ic,...(ic?{Icon:ic}:{}),'Show chevron':ch!==false},'item/'+t));return g;}
 if(k==='row'||k==='grid'){const cols=k==='row'?a[0].length:(web?a[0]:1),items=k==='row'?a[0]:a[1];let r=null;const w=AL(p,'VERTICAL',k,12);for(let i=0;i<items.length;i++){if(i%cols===0)r=AL(w,'HORIZONTAL','cells',12);const n=await draw(r,items[i],web,ctr);if('layoutSizingHorizontal'in n)n.layoutSizingHorizontal='FILL';}return w;}
 if(k==='card'){const g=box(p,'card',web?24:20,8);if(ctr)g.counterAxisAlignItems='CENTER';for(const x of a[0])await draw(g,x,web,ctr);return g;}
 if(k==='alert')return add(p,await inst('Alert','Tone='+a[0],{Title:a[1],...(a[2]?{Message:a[2]}:{'Show message':false})}));
 if(k==='empty'){const i=add(p,await inst('Empty state','Type='+a[0],{Icon:a[1],Title:a[2],Message:a[3],'Show action':!!a[4]}));if(a[4]){const n=i.findOne(x=>x.name==='action'),key=Object.keys(n.componentProperties).find(x=>x.startsWith('Label'));n.setProperties({[key]:a[4]});}if(web){i.layoutSizingHorizontal='FIXED';i.resize(400,i.height);}return i;}
 if(k==='skel'){const w=AL(p,'VERTICAL','loading',12);for(let i=0;i<(a[1]||1);i++)add(w,await inst('Skeleton','Type='+a[0]));return w;}
 if(k==='progress')return add(p,await inst('Progress bar',`Tone=${a[0]}, Value=${a[1]}`));
 if(k==='btn')return add(p,await button(a[0],a[1]));
 if(k==='sound'){const i=await inst('Icon button','Style=Filled, State=Default',{Icon:a[0]||'Speaker'});p.appendChild(i);return i;}
 if(k==='space'){const f=AL(p,'VERTICAL','space');f.layoutSizingVertical='FILL';return f;}
 throw new Error('Unknown block '+k);}
const setLesson=(h,v)=>h.findOne(n=>n.name==='Progress bar').setProperties({Value:String(v)});
async function fillMobile(f,s){add(f,await inst('Status bar'));
 if(s.lesson!==undefined)setLesson(add(f,await inst('Lesson header')),s.lesson);else if(s.top)add(f,await inst('Top bar','Type='+s.top.type,{Title:s.top.title,'Show action':!!s.top.action}));
 const c=AL(f,'VERTICAL','content',16);c.layoutSizingVertical='FILL';c.clipsContent=true;num(c,['paddingLeft','paddingRight'],20);num(c,['paddingTop'],8);num(c,['paddingBottom'],24);if(s.center){c.counterAxisAlignItems='CENTER';c.primaryAxisAlignItems='CENTER';}
 for(const b of s.b)await draw(c,b,false,s.center);
 if(s.act){const a=AL(f,'VERTICAL','bottom actions',12);num(a,['paddingLeft','paddingRight'],20);num(a,['paddingTop'],12);num(a,['paddingBottom'],s.tab?16:'safe');for(const[v,l]of s.act)add(a,await button(v,l));}
 if(s.tab)add(f,await inst('Tab bar','Active='+s.tab));}
async function fillWeb(f,s){const w=s.web||{},W=w.w||(w.aside?1040:600);f.counterAxisAlignItems='CENTER';const col=(name,width,pad)=>{const c=AL(f,'VERTICAL',name,24,false);c.resize(width,100);c.counterAxisSizingMode='FIXED';c.primaryAxisSizingMode='AUTO';num(c,['paddingTop'],pad);return c;};
 if(s.lesson!==undefined){const h=col('header',1040,24);setLesson(add(h,await inst('Lesson header')),s.lesson);}else add(f,await inst('Top nav','Active='+(s.tab||s.nav||'Home')));
 const c=col('container',W,48);
 if(s.center&&!w.aside){f.primaryAxisAlignItems='MIN';c.counterAxisAlignItems='CENTER';}
 if(s.top&&s.lesson===undefined){const r=AL(c,'HORIZONTAL','page title',8);r.counterAxisAlignItems='CENTER';if(s.top.type==='Back')r.appendChild(await inst('Icon button','Style=Plain, State=Default',{Icon:'Chevron left'},'back'));await text(r,'h1',s.top.title);}
 let m=c,side=c;if(w.aside){const r=AL(c,'HORIZONTAL','columns',24);m=AL(r,'VERTICAL','main',16);side=AL(r,'VERTICAL','sidebar',16,false);side.resize(320,100);side.counterAxisSizingMode='FIXED';side.primaryAxisSizingMode='AUTO';}else m=AL(c,'VERTICAL','main',16);
 if(s.center){m.counterAxisAlignItems='CENTER';num(m,['paddingTop'],80);}
 for(const b of(w.b||s.b))if(b[0]!=='space')await draw(m,b,true,s.center);
 if(w.aside)for(const b of w.aside)await draw(side,b,true,false);
 if(s.act){const a=w.aside?side:AL(c,'VERTICAL','actions',12);for(const[v,l]of s.act)add(a,await button(v,l));}}
const pos={};{let r=0,c0=0;for(const l of LANES){l.row=r;l.col=c0;l.main.forEach((k,i)=>pos[k]={c:c0+i,r,l:l.id});r++;const used=new Set();for(const b of l.branches||[]){b.codes.forEach((k,i)=>{pos[k]={c:pos[b.from].c+1+i,r,l:l.id};used.add(pos[k].c);});r++;}const last=c0+l.main.length-1;c0=used.has(last)?last+1:last;}}
for(const k of Object.keys(S))if(!pos[k])throw new Error(`${k} is not in LANES`);for(const k of Object.keys(pos))if(!S[k])throw new Error(`${k} is in LANES but has no screen`);
let page=figma.root.children.find(p=>p.name==='Feature · '+F.feature);if(!page){page=figma.createPage();page.name='Feature · '+F.feature;}await figma.setCurrentPageAsync(page);
const out={page:page.id,built:[],skipped:[],overflow:[]};let topY=0;
for(const plat of F.platforms){const web=plat==='web',M=web?{w:1440,h:1024,dx:1520,cx:3400,ry:1700}:{w:375,h:812,dx:415,cx:1100,ry:1412},X=c=>100+c*M.cx,Y=r=>400+r*M.ry;
 const sn=`${F.feature} — ${plat}`;let sec=page.children.find(n=>n.type==='SECTION'&&n.name===sn);if(!sec){sec=figma.createSection();sec.name=sn;page.appendChild(sec);sec.x=0;sec.y=topY;sec.fills=[P('raised')];}
 const put=async(name,comp,v,props,width,x,y,bottom)=>{let i=sec.children.find(n=>n.name===name);if(i)i.remove();i=await inst(comp,v,props,name);sec.appendChild(i);i.resize(width,i.height);i.x=x;i.y=bottom?y-i.height:y;return i;};
 const rows=Math.max(...Object.values(pos).map(p=>p.r))+1,cols=Math.max(...Object.values(pos).map(p=>p.c));
 sec.resizeWithoutConstraints(X(cols)+M.dx+M.w+100,Y(rows-1)+M.h+500);
 await put('Section header','Heading','Size=L',{Title:sn,Subtitle:F.desc},1200,100,40);
 for(const l of LANES)await put('Lane · '+l.id,'Heading','Size=L',{Title:`${l.id} · ${l.name}`,'Show subtitle':false},M.w,X(l.col),Y(l.row)-190);
 for(const[code,s]of Object.entries(S)){const x=X(pos[code].c),y=Y(pos[code].r),nm=t=>`${F.area} / ${code} · ${s.n} · ${t}`,find=t=>sec.children.find(n=>n.type==='FRAME'&&n.name.startsWith(`${F.area} / ${code} · `)&&n.name.endsWith(' · '+t));
  let d=find('dark'),li=find('light');const redo=F.rebuild.includes(code)||F.rebuild.includes('*');if(d&&li&&!redo){out.skipped.push(plat+' '+code);continue;}
  if(!d){d=figma.createFrame();sec.appendChild(d);}else for(const n of[...d.children])n.remove();
  d.name=nm('dark');d.resize(M.w,M.h);d.layoutMode='VERTICAL';d.primaryAxisSizingMode='FIXED';d.counterAxisSizingMode='FIXED';d.clipsContent=true;d.fills=[P('page')];d.x=x;d.y=y;theme(d,'Dark');d.setExplicitVariableModeForCollection(PLAT,mode(PLAT,web?'Desktop':'Mobile'));
  await(web?fillWeb:fillMobile)(d,s);theme(d,'Dark');
  if(!li){li=d.clone();sec.appendChild(li);}else{for(const n of[...li.children])n.remove();li.counterAxisAlignItems=d.counterAxisAlignItems;for(const n of d.children)li.appendChild(n.clone());}
  li.name=nm('light');li.x=x+M.dx;li.y=y;theme(li,'Light');
  await put('Label · '+code,'Heading','Size=M',{Title:`${code} · ${s.n}`,Subtitle:'When: '+s.w},480,x,y-18,true);
  for(const n of sec.children.filter(n=>n.name.startsWith('Note · '+code+' ')))n.remove();
  let ny=y+M.h+32,i=1;for(const[tone,t,msg]of s.notes){const a=await put(`Note · ${code} ${i++}`,'Alert','Tone='+tone,{Title:t,Message:msg},320,x,ny);ny+=a.height+12;}
  for(const c of d.findAll(n=>n.type==='FRAME'&&['content','container'].includes(n.name))){const h=c.name==='content'?c.height-32:M.h-c.y-48,k=c.children.reduce((m,n)=>Math.max(m,n.y+n.height),0)-(c.name==='content'?8:0);if(k>h+1)out.overflow.push(`${plat} ${code}: ${Math.round(k)}/${Math.round(h)}`);}
  out.built.push(`${plat} ${code} ${d.id} ${li.id}`);}
 topY=sec.y+sec.height+400;out[plat]=sec.id;}
return out;
