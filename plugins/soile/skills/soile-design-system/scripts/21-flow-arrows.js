// 21 · Arrows of the feature sections. Clones the one arrow pasted from FigJam (page _service) for every transition.
// Edit only DATA. EDGES come from idea-to-flow/scripts/check-flowchart.js ("edges"). Safe to run again: old arrows are replaced.
// ===== DATA (edit) =====
const F={feature:'Feature name',area:'Area',platforms:['mobile','web']};
const EDGES=[['A1','A2','tapped Continue']];   // [from, to, label exactly as on the FigJam arrow]
// ===== ENGINE (do not edit) =====
let src=null;for(const p of[...figma.root.children].sort((a,b)=>(b.name==='_service')-(a.name==='_service'))){await p.loadAsync();src=p.findAllWithCriteria({types:['CONNECTOR']})[0];if(src)break;}
if(!src)throw new Error('No arrow in this file: copy any arrow from the FigJam flowchart (Ctrl+C) and paste it on the page _service (Ctrl+V)');
const page=figma.root.children.find(p=>p.name==='Feature · '+F.feature);if(!page)throw new Error('Run 20-flow-to-design.js first');await figma.setCurrentPageAsync(page);
const local=Object.fromEntries((await figma.variables.getLocalVariablesAsync('COLOR')).map(v=>[v.key,v]));const V=async k=>local[k]||figma.variables.importVariableByKeyAsync(k);
const paint=v=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:.55,g:.6,b:1}},'color',v);
const LINE=paint(await V('2101c417cc19b8ae2231868683d1efedc3f645ec')),TEXT=paint(await V('d21eebf2031d8065c4a7b12e2a455a44fed35834')),BACK=paint(await V('40ed1cbbca486f3f0e90376566e0a405f84f1c6f'));
const FONT={family:'Nunito',style:'Bold'};await figma.loadFontAsync(FONT);await figma.loadFontAsync({family:'Inter',style:'Medium'});if(src.text.fontName.family)await figma.loadFontAsync(src.text.fontName);
const base=src.clone();page.appendChild(base);   // a copy of the sample: the old arrows below can be removed safely
const out={arrows:{},problems:[]};
for(const plat of F.platforms){const sec=page.children.find(n=>n.type==='SECTION'&&n.name===`${F.feature} — ${plat}`);if(!sec)throw new Error('No section '+plat);
 const cx=plat==='web'?3400:1100,ry=plat==='web'?1700:1412;
 for(const n of sec.children.filter(n=>n.type==='CONNECTOR'&&n.name.startsWith('Arrow · ')))n.remove();
 const get=(c,t)=>sec.children.find(n=>n.type==='FRAME'&&n.name.startsWith(`${F.area} / ${c} · `)&&n.name.endsWith(' · '+t));
 const frames=sec.children.filter(n=>n.type==='FRAME'),docs=sec.children.filter(n=>n.type==='INSTANCE'),segs=[];let count=0;
 const hit=(x1,y1,x2,y2,r)=>{for(let i=1;i<200;i++){const t=i/200,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;if(x>r.x+3&&x<r.x+r.width-3&&y>r.y+3&&y<r.y+r.height-3)return true;}return false;};
 for(const[a,b,label]of EDGES){const fd=get(a,'dark'),fl=get(a,'light'),td=get(b,'dark'),tl=get(b,'light');if(!fd||!td){out.problems.push(`${plat}: no screen ${fd?b:a}`);continue;}
  const dc=Math.round((td.x-fd.x)/cx),dr=Math.round((td.y-fd.y)/ry),low=f=>f.height*.75;let s,e;
  if(dc===1)s=[fl,dr>=3?{x:fl.width*.85,y:fl.height}:dr===2?{x:fl.width,y:fl.height*.9}:'RIGHT'],e=[td,'LEFT'];   // far branches start lower, so labels don't cover lines
  else if(dc===0&&dr>0)s=[fl,'BOTTOM'],e=[tl,'TOP'];
  else if(dc===0&&dr<0)s=[fl,'TOP'],e=[tl,'BOTTOM'];
  else if(dc===-1&&dr<0&&!frames.some(f=>Math.abs(f.x-td.x)<5&&f.y>td.y+5&&f.y<=fd.y+5))s=[fd,{x:0,y:low(fd)}],e=[tl,{x:tl.width*.3,y:tl.height}];
  else if(dc===-1)s=[fd,{x:0,y:low(fd)}],e=[tl,{x:tl.width,y:low(tl)}];
  else{out.problems.push(`${plat}: ${a}→${b} is ${dc} columns away. Move the screens, or end this path with an oval on the flowchart`);continue;}
  const end=([n,m])=>typeof m==='string'?{endpointNodeId:n.id,magnet:m}:{endpointNodeId:n.id,position:m};
  const pt=([n,m])=>typeof m==='object'?[n.x+m.x,n.y+m.y]:{RIGHT:[n.x+n.width,n.y+n.height/2],LEFT:[n.x,n.y+n.height/2],TOP:[n.x+n.width/2,n.y],BOTTOM:[n.x+n.width/2,n.y+n.height]}[m];
  const c=base.clone();sec.appendChild(c);c.connectorLineType='STRAIGHT';c.connectorStart=end(s);c.connectorEnd=end(e);c.connectorStartStrokeCap='NONE';c.connectorEndStrokeCap='ARROW_LINES';c.strokeWeight=4;c.strokes=[LINE];
  c.text.characters=label;if(c.text.fontName.family)await figma.loadFontAsync(c.text.fontName);c.text.fontName=FONT;c.text.fontSize=plat==='web'?32:24;   // text first: an empty label ignores the font
  c.text.fills=[TEXT];try{c.textBackground.fills=[BACK];}catch(x){}
  c.name='Arrow · '+label;count++;const[x1,y1]=pt(s),[x2,y2]=pt(e),fs=plat==='web'?32:24,lw=label.length*fs*.5+24;segs.push({label,l:[x1,y1,x2,y2],r:{x:(x1+x2)/2-lw/2,y:(y1+y2)/2-fs*.8,width:lw,height:fs*1.6}});
  for(const f of frames)if(f.id!==s[0].id&&f.id!==e[0].id&&hit(x1,y1,x2,y2,f))out.problems.push(`${plat}: arrow ${a}→${b} crosses ${f.name}`);
  for(const d of docs)if(hit(x1,y1,x2,y2,{x:d.x,y:d.y,width:d.name.startsWith('Label')||d.name.startsWith('Lane')?Math.min(d.width,420):d.width,height:d.height}))out.problems.push(`${plat}: arrow ${a}→${b} crosses ${d.name}`);}
 for(const a of segs)for(const b of segs)if(a!==b&&hit(...b.l,a.r))out.problems.push(`${plat}: label "${a.label}" covers the arrow "${b.label}"`);
 out.arrows[plat]=count;}
base.remove();return out;
