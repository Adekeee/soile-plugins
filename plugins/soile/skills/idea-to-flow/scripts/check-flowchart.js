// Run in the FigJam file after generate_diagram. 1) spreads the shapes so long labels don't touch them,
// 2) returns the screens and transitions: compare them with the screen table in brief.md and pass "edges" to 21-flow-arrows.js.
// ===== DATA (edit) =====
const FEATURE='Feature name';
const GAP=1.7;          // 1 = don't spread
// ===== ENGINE (do not edit) =====
const page=figma.currentPage,shapes=page.findAllWithCriteria({types:['SHAPE_WITH_TEXT']}),secs=page.findAllWithCriteria({types:['SECTION']});let cons=page.findAllWithCriteria({types:['CONNECTOR']});
const out={screens:{},edges:[],start:[],end:[],lanes:secs.map(s=>s.name),errors:[],spread:false};
const abs=n=>({x:n.absoluteTransform[0][2],y:n.absoluteTransform[1][2],w:n.width,h:n.height});
if(GAP>1&&page.name!==FEATURE+' — flow'){const x0=Math.min(...shapes.map(n=>abs(n).x)),c=shapes.map(n=>({n,...abs(n)})),plan=c.map(o=>({n:o.n,x:x0+(o.x+o.w/2-x0)*GAP-o.w/2,y:o.y,w:o.w,h:o.h}));
 for(const s of secs){const kids=plan.filter(p=>p.n.parent.id===s.id);if(!kids.length)continue;const l=Math.min(...kids.map(k=>k.x))-60,r=Math.max(...kids.map(k=>k.x+k.w))+60;s.x=l;s.resizeWithoutConstraints(r-l,s.height);}
 for(const p of plan){const q=p.n.parent.type==='SECTION'?abs(p.n.parent):{x:0,y:0};p.n.x=p.x-q.x;p.n.y=p.y-q.y;}
 const mid=n=>{const a=abs(n);return{x:a.x+a.w/2,y:a.y+a.h/2};},node=id=>shapes.find(n=>n.id===id);
 for(const k of cons){const a=node(k.connectorStart.endpointNodeId),b=node(k.connectorEnd.endpointNodeId);if(!a||!b)continue;const p=mid(a),q=mid(b);let s='RIGHT',e='LEFT';   // a new arrow has no old bend points
  if(q.x<p.x){s=e=a.shapeType!=='DIAMOND'&&q.y<p.y?'BOTTOM':'TOP';}else if(a.shapeType==='DIAMOND'&&Math.abs(q.y-p.y)>60)s=q.y<p.y?'TOP':'BOTTOM';
  const n=figma.createConnector();page.appendChild(n);n.connectorLineType='ELBOWED';n.connectorStart={endpointNodeId:a.id,magnet:s};n.connectorEnd={endpointNodeId:b.id,magnet:e};n.connectorStartStrokeCap='NONE';n.connectorEndStrokeCap='ARROW_LINES';n.strokeWeight=k.strokeWeight;n.strokes=k.strokes;
  await figma.loadFontAsync(k.text.fontName);n.text.fontName=k.text.fontName;n.text.fontSize=k.text.fontSize;n.text.characters=k.text.characters;k.remove();}
 cons=page.findAllWithCriteria({types:['CONNECTOR']});page.name=FEATURE+' — flow';out.spread=true;}
const by=Object.fromEntries(shapes.map(n=>[n.id,n])),txt=n=>n.text.characters.replace(/\s+/g,' ').trim(),code=n=>(txt(n).match(/^([A-Z]\d+) · /)||[])[1];
for(const n of shapes){const c=code(n),rect=n.shapeType==='SQUARE';if(rect&&!c)out.errors.push(`Rectangle without a code: ${txt(n)}`);if(!rect&&c)out.errors.push(`Only rectangles get codes: ${txt(n)}`);if(c){if(out.screens[c])out.errors.push('Code used twice: '+c);out.screens[c]=txt(n).slice(c.length+3);}}
const links=cons.filter(c=>by[c.connectorStart.endpointNodeId]&&by[c.connectorEnd.endpointNodeId]).map(c=>({a:by[c.connectorStart.endpointNodeId],b:by[c.connectorEnd.endpointNodeId],t:c.text.characters.trim()}));
for(const l of links)if(!l.t)out.errors.push(`Arrow without a label: ${txt(l.a)} → ${txt(l.b)}`);
const go=(from,l,seen)=>{const c=code(l.b);if(c){(from?out.edges:out.start).push(from?[from,c,l.t]:[txt(l.a),c,l.t]);return;}const next=links.filter(k=>k.a===l.b);if(!next.length){out.end.push([from,txt(l.b),l.t]);return;}for(const k of next)if(!seen.includes(k))go(from,k,[...seen,k]);};
for(const l of links){const c=code(l.a);if(c)go(c,l,[l]);else if(!links.some(k=>k.b===l.a))go(null,l,[l]);}
for(const c of Object.keys(out.screens))if(!out.edges.some(e=>e[1]===c)&&!out.start.some(e=>e[1]===c))out.errors.push('Nothing leads to '+c);
return out;
