const fs=require('node:fs'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(name+'.js','utf8');
const src=read('cocina');
const api=new Function('document',read('recetas')+'\n'+read('productos')+'\n'+read('motor')+'\n'+src.slice(0,src.indexOf('try{Object.assign(db'))+'\n'+src.slice(src.indexOf('const proteinFamilies='),src.indexOf('const word='))+'\n'+src.slice(src.indexOf('const sides='),src.indexOf('let garnish='))+'\n'+src.slice(src.indexOf('const shortSides='),src.indexOf('function plannedFat'))+'\nreturn {db,Diet,menuFoods,foodsMarket,recipes,sides,shoppingPairs} ')({querySelector:()=>({}),querySelectorAll:()=>[]})
const {db,Diet:D,menuFoods,foodsMarket:foods,recipes,sides,shoppingPairs:pairs}=api;
const week=[0,1,2,3,4,5,6];
assert.equal(D.foods.size,foods.length);
assert(foods.length>=300&&foods.length<=500);
const linked=recipes.filter(r=>r.ingredients.some(([,u,k])=>D.foods.get(pairs[k])?.unit===u));
console.log('Productos',foods.length,'Precios',foods.filter(p=>p.price).length,'Recetas con alguna equivalencia',linked.length);
assert.equal(linked.length,recipes.length);
for(const p of foods){
 assert(['ud','ml','g'].includes(p.unit));
 assert(!/cusc[uú]s|couscous|hummus/i.test(p.name));
 assert.equal(p.values.length,4);assert(p.values.every(v=>Number.isFinite(v)&&v>=0));
 assert.deepEqual(D.values({items:[[p.code,p.unit==='ud'?1:100]]}),p.values);
 if(p.price) assert(p.size>0&&p.price>0);
 if(p.type!=='base')assert(/^https:/.test(p.source));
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
