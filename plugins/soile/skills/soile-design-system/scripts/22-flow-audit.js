// 22 · Audit of the feature sections: brief = flowchart = Figma. Run last; hand in only when "errors" is empty.
// ===== DATA (edit) =====
const F={feature:'Feature name',area:'Area',platforms:['mobile','web']};
const BRIEF={A1:'Screen name'};                 // code → name from the screen table of brief.md
const EDGES=[['A1','A2','tapped Continue']];    // the same list as in 21
// ===== ENGINE (do not edit) =====
const page=figma.root.children.find(p=>p.name==='Feature · '+F.feature);await figma.setCurrentPageAsync(page);const out={errors:[],info:[],counts:{}};const E=t=>out.errors.push(t);
for(const plat of F.platforms){const sec=page.children.find(n=>n.type==='SECTION'&&n.name===`${F.feature} — ${plat}`);if(!sec){E('No section '+plat);continue;}
 const W=plat==='web'?1440:375,H=plat==='web'?1024:812,fr=sec.children.filter(n=>n.type==='FRAME');let layers=0;
 for(const f of fr){const m=f.name.match(/^(.+) \/ ([A-Z]\d+) · (.+) · (dark|light)$/);if(!m){E(`${plat}: bad frame name "${f.name}"`);continue;}if(BRIEF[m[2]]!==m[3])E(`${plat}: ${m[2]} "${m[3]}" differs from the brief "${BRIEF[m[2]]}"`);
  if(Math.round(f.width)!==W||Math.round(f.height)!==H)E(`${plat} ${m[2]}: size ${f.width}×${f.height}`);let prim=0;
  const lum=n=>{const x=n.fills&&n.fills[0];return x&&x.type==='SOLID'&&x.visible!==false&&(x.opacity??1)>.5?x.color.r+x.color.g+x.color.b:null;};for(const n of[f,...f.children]){const v=lum(n);if(v!==null&&(m[4]==='dark'?v===0||v>1.5:v<1.5))E(`${plat} ${m[2]} ${m[4]}: wrong theme color in ${n.name}. Clear the Theme mode of the frame and set it again`);}
  for(const n of f.findAll(()=>true)){layers++;let inst=false;for(let q=n;q&&q!==f;q=q.parent)if(q.type==='INSTANCE'&&q!==n){inst=true;break;}
   if(n.type==='INSTANCE'&&n.visible&&n.name==='button/primary'||n.type==='INSTANCE'&&n.visible&&n.name==='action')prim++;
   if(n.type==='TEXT'&&/^(Title|Label|Heading|Button|Subtitle|Message|Text|Lorem)/.test(n.characters)&&n.characters.length<14)E(`${plat} ${m[2]} ${m[4]}: placeholder "${n.characters}"`);
   if(inst)continue;if(n.type==='TEXT'&&!n.textStyleId)E(`${plat} ${m[2]}: text without a style "${n.characters}"`);
   for(const p of['fills','strokes'])if(p in n&&Array.isArray(n[p])&&n.type!=='INSTANCE')for(const x of n[p])if(x.visible!==false&&x.type==='SOLID'&&!(x.boundVariables&&x.boundVariables.color))E(`${plat} ${m[2]}: raw color in ${n.name}`);}
  if(prim>1)E(`${plat} ${m[2]} ${m[4]}: ${prim} Primary buttons`);if(!prim&&m[4]==='dark')out.info.push(`${plat} ${m[2]}: no Primary button`);}
 for(const[c,name]of Object.entries(BRIEF)){for(const t of['dark','light'])if(!fr.some(f=>f.name===`${F.area} / ${c} · ${name} · ${t}`))E(`${plat}: no screen ${c} ${t}`);
  const l=sec.children.find(n=>n.name==='Label · '+c),tx=l?l.findAllWithCriteria({types:['TEXT']}).map(t=>t.characters):[];if(tx[0]!==`${c} · ${name}`)E(`${plat} ${c}: label "${tx[0]}"`);if(!/^When: \S/.test(tx[1]||''))E(`${plat} ${c}: no "When:" line`);
  if(!sec.children.some(n=>n.name.startsWith('Note · '+c+' ')))E(`${plat} ${c}: no note`);}
 const ar=sec.children.filter(n=>n.type==='CONNECTOR'&&!n.name.startsWith('Entry · ')),code=id=>{const f=fr.find(f=>f.id===id);return f?f.name.match(/\/ ([A-Z]\d+) /)[1]:'?';},have=ar.map(a=>[code(a.connectorStart.endpointNodeId),code(a.connectorEnd.endpointNodeId),a.text.characters].join('|')),want=EDGES.map(e=>e.join('|'));
 for(const a of ar)if(a.connectorLineType!=='STRAIGHT'||a.strokeWeight!==4||a.connectorStartStrokeCap!=='NONE'||a.connectorEndStrokeCap!=='ARROW_LINES'||a.text.fontName.family!=='Nunito'||a.text.fontSize!==(plat==='web'?32:24)||!(a.strokes[0].boundVariables&&a.strokes[0].boundVariables.color)||a.name!=='Arrow · '+a.text.characters)E(`${plat}: wrong arrow style in ${a.name}`);
 if(ar.length!==EDGES.length)E(`${plat}: ${ar.length} arrows, ${EDGES.length} expected`);
 for(const w of want)if(!have.includes(w))E(`${plat}: no arrow ${w}`);for(const h of have)if(!want.includes(h))E(`${plat}: extra arrow ${h}`);
 out.counts[plat]={screens:fr.length,codes:Object.keys(BRIEF).length,arrows:ar.length,layers};}
return out;
