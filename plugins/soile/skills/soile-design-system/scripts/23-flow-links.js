// 23-flow-links.js — prototype links for a Flow to design feature (after 20 and 21).
// Every button, list row and back arrow of every screen gets a link to a screen of the same platform and theme,
// so the feature can be clicked through in Present. Replace only the DATA block.
// LINKS: [from, label, to]. label = text on the control (button, list row, empty-state action) or 'back'.
//   to = screen code, 'BACK' (return to the previous screen) or '@timeout' with to as [code, seconds].
//   One label can match several controls (all rows with that title get the link).
// OUT: controls that lead outside the feature (Home, Plans, settings): they stay unlinked on purpose and are listed in `external`.
// START: screens that open a flow in Present: [code, name, 'both'|'dark'].
// Returns linked counts, `unlinked` (controls with no link and not in OUT) and `missing` (a label not found on a screen). Both must be empty.

// ===== DATA (edit) =====
const F={feature:'Speaking task',area:'Speaking',platforms:['mobile','web']};
const LINKS=[
 ['A1','Record','A2'],['A2','Allow microphone','B1'],['A2','Not now','A1'],['A3','Try again','A1'],
 ['B1','Stop','B2'],['B2','Send for feedback','C1'],['B2','Record again','B1'],
 ['B3','Back to the task','A1'],['B4','Record again','B1'],
 ['C1','@timeout',['C2',2]],['C2','Try again','B1'],['C2','Back to tasks','A1'],['C2','Full transcript','C3'],
 ['C4','Try again','C1'],['C4','Record again','B1'],
 ['D1','Tell about your family','C2'],['D1','My day','C2'],['D2','Choose a task','A1']];
const OUT=[['A1','Another task'],['A3','Open settings'],['B3','See Plus'],['C1','Continue'],['C2','Corrected version']];
const START=[['A1','Speaking task','both'],['D1','My progress','both'],['A3','Microphone blocked','dark'],['B3','No sends left','dark'],['B4','Too short or quiet','dark'],['C4','Feedback failed','dark'],['D2','No attempts yet','dark']];
// ===== ENGINE (do not edit) =====
const page=figma.root.children.find(p=>p.name==='Feature · '+F.feature);if(!page)throw new Error('Run 20-flow-to-design.js first');await figma.setCurrentPageAsync(page);
const TR={type:'DISSOLVE',easing:{type:'EASE_OUT'},duration:0.2};
const go=id=>[{type:'NODE',destinationId:id,navigation:'NAVIGATE',transition:TR,preserveScrollPosition:false}];
const out={linked:{},unlinked:[],missing:[],external:OUT.map(o=>o.join(' · ')),starts:0};const starts=[];
const control=t=>{let n=t.parent;while(n&&n.type!=='INSTANCE')n=n.parent;return n;};
for(const plat of F.platforms){const sec=page.children.find(n=>n.type==='SECTION'&&n.name===`${F.feature} — ${plat}`);if(!sec)throw new Error('No section '+plat);
 for(const theme of['dark','light']){const fr={};for(const n of sec.children)if(n.type==='FRAME'&&n.name.startsWith(F.area+' / ')&&n.name.endsWith(' · '+theme))fr[n.name.slice(F.area.length+3).split(' · ')[0]]=n;
  let count=0;const done=new Set();
  for(const f of Object.values(fr))for(const n of f.findAll(n=>n.type==='INSTANCE'&&n.reactions&&n.reactions.length))await n.setReactionsAsync([]);
  for(const f of Object.values(fr)){await f.setReactionsAsync([]);const b=f.findAll(n=>n.type==='INSTANCE'&&n.name==='back');for(const n of b){await n.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:[{type:'BACK'}]}]);done.add(n.id);count++;}}
  for(const[a,label,to]of LINKS){const f=fr[a];if(!f){out.missing.push(`${plat} ${theme}: no screen ${a}`);continue;}
   if(label==='@timeout'){const t=fr[to[0]];await f.setReactionsAsync([{trigger:{type:'AFTER_TIMEOUT',timeout:to[1]},actions:go(t.id)}]);count++;continue;}
   const hits=f.findAll(n=>n.type==='TEXT'&&n.characters===label).map(control).filter(Boolean);
   if(!hits.length){if(plat==='mobile'||theme==='dark')out.missing.push(`${plat} ${theme}: ${a} has no "${label}"`);continue;}
   const t=to==='BACK'?null:fr[to];if(to!=='BACK'&&!t){out.missing.push(`${plat}: no screen ${to}`);continue;}
   for(const n of hits){await n.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:t?go(t.id):[{type:'BACK'}]}]);done.add(n.id);count++;}}
  const out_=new Set(OUT.map(o=>o.join('|')));
  for(const[code,f]of Object.entries(fr))for(const n of f.findAll(n=>n.type==='INSTANCE'&&(n.name.startsWith('button/')||n.name.startsWith('item/')||n.name==='action'))){if(done.has(n.id))continue;
   const txt=(n.findOne(x=>x.type==='TEXT')||{}).characters||n.name;const chev=n.name.startsWith('item/')?Object.entries(n.componentProperties).some(([k,v])=>k.startsWith('Show chevron')&&v.value===true):true;
   if(!chev||out_.has(code+'|'+txt))continue;out.unlinked.push(`${plat} ${theme} ${code}: ${txt}`);}
  for(const[c,name,th]of START)if(fr[c]&&(th==='both'||th===theme))starts.push({nodeId:fr[c].id,name:`${plat==='web'?'Web':'Mobile'} ${theme} · ${name}`});
  out.linked[plat+' '+theme]=count;}}
page.flowStartingPoints=starts;out.starts=starts.length;return out;
