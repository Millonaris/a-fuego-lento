const fs=require('node:fs'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(name+'.js','utf8');
const src=read('cocina');
const api=new Function('document',read('recetas')+'\n'+read('productos')+'\n'+read('bocados')+'\n'+read('motor')+'\n'+src.slice(0,src.indexOf('try{Object.assign(db'))+'\n'+src.slice(src.indexOf('const proteinFamilies='),src.indexOf('const word='))+'\n'+src.slice(src.indexOf('const sides='),src.indexOf('let garnish='))+'\n'+src.slice(src.indexOf('const shortSides='),src.indexOf('function plannedFat'))+'\nreturn {db,Diet,menuFoods,foodsMarket,recipes,sides,shoppingPairs} ')({querySelector:()=>({}),querySelectorAll:()=>[]})
const {db,Diet:D,menuFoods,foodsMarket:foods,recipes,sides,shoppingPairs:pairs}=api;
const week=[0,1,2,3,4,5,6];
assert.equal(D.foods.size,foods.length);
assert(foods.length===760);
const linked=recipes.filter(r=>r.ingredients.some(([,u,k])=>D.foods.get(pairs[k])?.unit===u));
console.log('Productos',foods.length,'Precios',foods.filter(p=>p.price).length,'Recetas con alguna equivalencia',linked.length);
assert.equal(linked.length,recipes.length);
for(const p of foods){
 assert(['ud','ml','g'].includes(p.unit));
 assert(!/cusc[uú]s|couscous|hummus/i.test(p.name));
 assert.equal(p.values.length,4);assert(p.values.every(v=>Number.isFinite(v)&&v>=0));
 assert.deepEqual(D.values({items:[[p.code,p.unit==='ud'?1:100]]}),p.values);
 if(p.price) assert(p.size>0&&p.price>0);
 if(!['base','fitia'].includes(p.type))assert(/^https:/.test(p.source));
}
for(const r of recipes){
 const p=D.plate(r.id);
 assert(!p.x||r.options.includes(p.x));
 if(r.pie)assert.equal(p.x,0);
 assert.deepEqual(D.values({id:r.id}),r.macro);
}
const st=D.state();let stats=[],bad=0;const start=Date.now();
for(let j=0;j<20;j++){
 D.generate(week);
 assert(new Set(st.week.flat().filter(m=>m.id).map(m=>m.id)).size<=4);
 for(const row of st.week){
   assert(row.length===4 && row.every(m=>m&&(!m.x||recipes[m.id-1].options.includes(m.x))));
   const v=D.round(D.sum(row));stats.push(v.map((x,i)=>Math.abs(x-db.goal[i])));
   if(stats.at(-1).some((n,i)=>n>[100,12,20,7][i]))bad++;
 }
}
console.log('20 semanas en',Date.now()-start,'ms. Desviación media',db.goal.map((_,i)=>Math.round(stats.reduce((s,v)=>s+v[i],0)/stats.length*10)/10),'máxima',db.goal.map((_,i)=>Math.max(...stats.map(v=>v[i]))),'atípicos',bad);
console.log(st.week.map(row=>D.round(D.sum(row))));
const pie={...D.plate(227),lock:true};st.week[3][3]=pie;D.generate(week);
assert.deepEqual(st.week[3][3],pie);
db.ice=[{id:10,n:2},{id:11,n:1}];st.frozen=true;
D.generate(week);assert.equal(D.reserved().used.size,3);assert.equal(db.ice[0].n,2);
assert([...D.shopping(week).batches.values()].reduce((s,n)=>s+n,0)===11);
st.week=week.map(()=>[null,null,null,null]);
st.week[0]=[null,{id:10,x:3,g:100,items:[[menuFoods.oats,80]]},null,null];
const list=D.shopping([0]);
assert(list.rows.length===2);assert(list.rows.find(r=>r.code===menuFoods.oats).q===80);
assert(list.rows.find(r=>r.code===pairs['pasta seca']).q===100);
assert(D.round(D.values({items:[[menuFoods.oats,80],[menuFoods.quark,250]]}))[0]===411);
console.log('Correcto. Raciones y reservas, envases, bloqueo y pasta por separado.');
for(const recipe of recipes.filter(r=>r.parts)){
 const fields=D.freshParts[recipe.id];assert(Array.isArray(fields)&&fields.every(i=>recipe.ingredients[i]));
 db.ice=[{id:recipe.id,n:1}];
 st.week[0]=[null,{id:recipe.id,items:[]},null,null];
 assert(!D.shopping([0]).batches.size);
 assert.equal(D.shopping([0]).rows.length,fields.filter(i=>recipe.ingredients[i][2]!=='agua').length);
}
const p=recipes[226];
db.ice=[{id:p.id,n:1}];st.week[0]=[null,{id:p.id,items:[]},null,null];
assert(D.shopping([0]).rows.some(r=>r.name.toLowerCase().includes("patata")));
st.week[0][1].changes={1:menuFoods.oats};
assert.equal(D.reserved().used.size,0);
assert.equal(D.shopping([0]).batches.get(p.id),1);
console.log('28 recetas por partes, cobertura de puré y sustituciones comprobadas.');

// Probar todas las recetas en ambas tomas compatibles sin escribir en el menú.
st.frozen=false;db.ice=[];
st.week=week.map(()=>[null,null,null,null]);
D.generate(week);
assert.equal(D.snacks.length,117);
assert.equal(new Set(D.snacks.map(s=>s.title)).size,117);
const basics=D.snacks.filter(s=>s.basic);
assert.equal(basics.length,12);
assert(basics.every(b=>b.time<=5));
assert(st.week.every(row=>[0,2].every(i=>D.snacks[row[i].template].basic)));
assert.deepEqual(D.round(D.values({items:[['HSN-EVOWHEY-V',30]]})),[110,23,2,1]);
assert.deepEqual(D.breakfast(106).items,[[menuFoods.flakes,80],['8480000103635',300]]);
const images=new Set();
for(let id=0;id<446;id++){
 const img=fs.readFileSync('img/'+id+'.webp');
 assert.equal(img.toString('ascii',8,12),'WEBP');
 const hash=require('node:crypto').createHash('sha256').update(img).digest('hex');
 if(id>=265)assert(!images.has(hash));
 images.add(hash);
}
for(const {id,prep,kind,image} of D.snacks){
 const m=D.breakfast(id);
 assert(prep.length>65&&/^[DS][FPNH]$/.test(kind));
 assert((image??313+id)<446);
 assert(m.items.every(([c,n])=>D.foods.has(c)&&n>0));
 assert(D.values(m).every(v=>v>=0&&Number.isFinite(v)));
}
let swaps=0;
for(const slot of [0,1,2,3]){
 const day=st.week[slot];
 day[(slot+1)%4].lock=true;
 const snapshot=structuredClone(day);
 for(const r of slot%2?recipes:D.snacks){
   const proposal=D.replaceMeal(day,slot,r.id);
   assert.deepEqual(day,snapshot);
   const raw=structuredClone(snapshot);
   raw[slot]=slot%2?D.plate(r.id):D.breakfast(r.id);
   assert.equal(proposal[slot].id??proposal[slot].template,r.id);
   assert(D.sum(proposal).every(x=>Number.isFinite(x)&&x>0));
   for(const [i,m] of proposal.entries()){
     const orig=day[i];
     if(i!==slot){
       assert.equal(m.id??m.template,orig.id??orig.template);
       if(orig.lock)assert.deepEqual(m,orig);
     }
     if(m.x)assert(recipes[m.id-1].options.includes(m.x));
     for(const [code,n] of m.items){
       if(code==='HSN-EVOWHEY-V')assert.equal(n,30);
       if(D.foods.get(code).unit==='ud')assert(Number.isInteger(n));
       assert(n>0&&Number.isFinite(n));
     }
   }
   swaps++;
 }
}
const day=[D.breakfast(105),D.plate(266),D.breakfast(106),D.plate(289)];
day[0].lock=true;
const next=D.replaceMeal(day,2,108),plain=D.replaceMeal(day,2,108,false);
assert.deepEqual(next[0],day[0]);
assert(plain.every(m=>m.extraStart==null));
assert.deepEqual(D.round(D.sum(next)),D.round(D.sum(structuredClone(next))));
const manual=structuredClone(day);manual[2]={...D.breakfast(108),lock:true};
const origScore=D.score(D.sum(manual));
D.adjust(manual);
assert(D.score(D.sum(manual))<=origScore+1e-6);
assert.deepEqual(manual[2],{...D.breakfast(108),lock:true});
assert.equal(D.replaceMeal(day,1,227)[1].x,0);
st.simple=false;D.generate(week);
assert.equal(new Set(st.week.flat().filter(m=>m.template!=null).map(m=>m.template)).size,14);
console.log(swaps,'sustituciones probadas. 117 desayunos y meriendas, 312 platos, 446 imágenes.');
