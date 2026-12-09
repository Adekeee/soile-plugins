// export-keys · Run INSIDE your copy of the Soile library file. Returns name → key for component sets, components, variables and styles.
// Use it when the library was duplicated into another account: keys of a copy differ, so replace the keys in references/*.md and scripts/*.js.
const out={componentSets:{},components:{},variables:{},textStyles:{}};
for(const p of figma.root.children){ await p.loadAsync(); for(const n of p.findAllWithCriteria({types:['COMPONENT_SET','COMPONENT']})){ if(n.type==='COMPONENT'&&n.parent&&n.parent.type==='COMPONENT_SET') continue; (n.type==='COMPONENT_SET'?out.componentSets:out.components)[n.name]=n.key; } }
for(const v of await figma.variables.getLocalVariablesAsync()) out.variables[v.name]=v.key;
for(const s of await figma.getLocalTextStylesAsync()) out.textStyles[s.name]=s.key;
return out;
