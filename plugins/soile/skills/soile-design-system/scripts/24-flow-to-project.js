// 24 · Show a Flow to design feature in the main UX project (pages 02–05), next to the other flows. Run after 20–23.
// The pages of the project are split by theme: 02 Mobile Light, 03 Mobile Dark, 04 Desktop Light, 05 Desktop Dark.
// For each page it copies the frames of that theme (moved into one column), labels, notes, lane headings, entries and arrows
// into a new section under the last flow, relinks arrows and prototype links to the copies and adds flow starting points.
// The page «Feature · <Feature>» stays the source: change screens there, then run this script again (old copies are replaced).
// Returns per page: frames, arrows, links, bad (links that still leave the section — must be 0). Count again in a separate call:
// reactions read back in the same call can be stale. Run 23 before this script: the copies take the links of the feature page.
// ===== DATA (edit) =====
const F={feature:'Speaking task'};
const PAGES=[['02 · Mobile — Light','mobile','light','Flow 9 · Speaking task (exam-style)'],['03 · Mobile — Dark','mobile','dark','Flow 9 · Speaking task (exam-style)'],
 ['04 · Desktop — Light','web','light','Flow D3 · Speaking task (exam-style)'],['05 · Desktop — Dark','web','dark','Flow D3 · Speaking task (exam-style)']];
const STARTS=[['A1','Speaking task'],['D1','Speaking task · My progress']];   // [code, name after «Flow N · »]
// ===== ENGINE (do not edit) =====
const src=figma.root.children.find(p=>p.name==='Feature · '+F.feature);if(!src)throw new Error('Run 20-flow-to-design.js first');await src.loadAsync();
const pageVar=(await figma.variables.getLocalVariablesAsync('COLOR')).find(v=>v.key==='7f9d5f63c9405851cc3fccf547e400355e90bdf2');
const THEME=await figma.variables.getVariableCollectionByIdAsync(pageVar.variableCollectionId),mode=n=>THEME.modes.find(m=>m.name===n).modeId;
const TR={type:'DISSOLVE',easing:{type:'EASE_OUT'},duration:0.2},go=id=>[{type:'NODE',destinationId:id,navigation:'NAVIGATE',transition:TR,preserveScrollPosition:false}];
const out=[];
for(const[pname,plat,th,title]of PAGES){const pg=figma.root.children.find(p=>p.name===pname);if(!pg){out.push('No page '+pname);continue;}await pg.loadAsync();
 const ss=src.children.find(n=>n.type==='SECTION'&&n.name===`${F.feature} — ${plat}`),dx=plat==='web'?1520:415,pre=title.split(' · ')[0];
 const keep=(pg.flowStartingPoints||[]).filter(s=>!s.name.startsWith(pre+' · '));
 for(const old of pg.children.filter(n=>n.name===title)){for(const c of old.children.filter(n=>n.type==='CONNECTOR'))c.remove();old.remove();}
 const bottom=Math.max(0,...pg.children.map(n=>n.y+n.height));
 const sec=figma.createSection();pg.appendChild(sec);sec.name=title;sec.x=0;sec.y=bottom+300;sec.fills=ss.fills;sec.resizeWithoutConstraints(ss.width-dx,ss.height);
 sec.setExplicitVariableModeForCollection(THEME,mode(th==='light'?'Light':'Dark'));   // labels, notes and arrows follow the theme of the page
 const map={},frames=[];
 for(const n of ss.children){if(n.type==='CONNECTOR')continue;
  if(n.type==='FRAME'){if(!n.name.endsWith(' · '+th))continue;const c=n.clone();sec.appendChild(c);c.x=th==='light'?n.x-dx:n.x;c.y=n.y;map[n.id]=c;frames.push(c);
   const twin=ss.children.find(m=>m.type==='FRAME'&&m.name===n.name.replace(/ · (dark|light)$/,th==='light'?' · dark':' · light'));if(twin)map[twin.id]=c;continue;}
  const c=n.clone();sec.appendChild(c);c.x=n.x;c.y=n.y;map[n.id]=c;}
 const h=sec.children.find(n=>n.name==='Section header');if(h){const ks=Object.keys(h.componentProperties);h.setProperties({[ks.find(k=>k.startsWith('Title'))]:title});}
 let arrows=0;for(const n of ss.children.filter(n=>n.type==='CONNECTOR')){const c=n.clone();sec.appendChild(c);
  const fix=e=>{const t=map[e.endpointNodeId];return e.position?{endpointNodeId:t.id,position:e.position}:{endpointNodeId:t.id,magnet:e.magnet};};c.connectorStart=fix(n.connectorStart);c.connectorEnd=fix(n.connectorEnd);arrows++;}
 const ids=new Set(frames.map(f=>f.id)),byCode=c=>frames.find(f=>f.name.includes(' / '+c+' · '));
 const relink=async()=>{for(const f of frames)for(const x of[f,...f.findAll(()=>true)])if(x.reactions&&x.reactions.length){const r=x.reactions[0],a=r.actions&&r.actions[0];if(!a||a.type!=='NODE'||ids.has(a.destinationId))continue;
   const d=await figma.getNodeByIdAsync(a.destinationId),code=d&&(d.name.match(/ \/ ([A-Z]\d+[a-z]?) · /)||[])[1];if(code&&byCode(code))await x.setReactionsAsync([{trigger:r.trigger,actions:go(byCode(code).id)}]);}};
 await relink();await relink();   // links inside nested instances (Empty state action) take a second pass
 for(const n of ss.children.filter(n=>n.type==='FRAME'&&n.name.endsWith(' · '+th)&&n.reactions.length)){const c=map[n.id];   // a clone loses the links of the frame itself (timeouts)
  await c.setReactionsAsync(n.reactions.map(r=>({trigger:r.trigger,actions:(r.actions||[]).map(x=>x.type==='NODE'&&map[x.destinationId]?{...x,destinationId:map[x.destinationId].id}:x)})));}
 pg.flowStartingPoints=[...keep,...STARTS.filter(([c])=>byCode(c)).map(([c,n])=>({nodeId:byCode(c).id,name:pre+' · '+n}))];   // clones bring the starts of the feature page: replace them
 let links=0,bad=0;for(const f of frames)for(const x of[f,...f.findAll(()=>true)])if(x.reactions&&x.reactions.length){links++;for(const r of x.reactions)for(const a of(r.actions||[]))if(a.type==='NODE'&&!ids.has(a.destinationId))bad++;}
 out.push({page:pname,section:sec.id,frames:frames.length,arrows,links,bad});}
return out;
