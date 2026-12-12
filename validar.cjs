const fs=require('fs'), assert=require('node:assert/strict');
const src=fs.readFileSync('recetas.js','utf8'),js=fs.readFileSync('cocina.js','utf8');
const run=src+'\n'+js.split("const key=")[0]+'\nreturn {recipes,order,porPartes};';
const {recipes,order,porPartes}=Function('document',run)({querySelector:()=>({}),querySelectorAll:()=>[]});
assert(!/Organiza tu tanda|splitBatch|splitgrid|del reparto|storageBox/.test(js));
const counts=rs=>rs.reduce((o,r)=>{o[r.mode]=(o[r.mode]||0)+1;return o},{});
const guisos=recipes.filter(r=>r.stew),nuevos=recipes.filter(r=>r.isNew);
assert.deepEqual(counts(recipes),{full:224,parts:28,cold:12});
assert.deepEqual(counts(guisos),{full:206,parts:5});
assert.deepEqual(counts(nuevos),{full:24});
assert(!guisos.some(r=>r.ingredients.some(i=>i[2].includes("aceite"))));
assert(!/sofri|sofrí|pocha la|calienta el aceite/i.test(src));
assert.equal(order.length,264);assert.equal(new Set(order).size,264);
assert.equal(recipes.length,264);
assert.equal(guisos.length,211);
assert.deepEqual(order.map(r=>r.id).sort((a,b)=>a-b),recipes.map(r=>r.id));
for(let i=0;i<recipes.length;i++){
 const r=recipes[i];
 assert.equal(r.id,i+1);assert.equal(r.macro.length,4);assert(r.macro.every(v=>Number.isFinite(v)&&v>=0));assert(r.time>=r.active&&r.active>0)
 assert(r.ingredients.length>0&&r.ingredients.every(k=>k[0]>0 && k.length===7 && Number.isFinite(k[0])&&k.slice(3).every(n=>Number.isFinite(n)&&n>=0)), 'Ingredientes inválidos en '+r.id);
 if(r.parts)assert(porPartes[r.id].length===2);
 if((r.id>72&&r.id<=220)||r.id>=233)assert(r.stew&&r.mode==='full'&&r.steps.length>=3&&r.freeze.length>50&&r.finish.length>50);
 assert(fs.statSync('img/'+r.id+'.webp').size>10000,'Imagen inválida para '+r.id);
 for(let n=1;n<=12;n++)assert(r.ingredients.every(([q])=>Number.isFinite(q*n/4)&&q*n/4>0));

}
console.log('264 recetas correctas, 3168 tamaños de receta comprobados. Guisos',counts(guisos),'Nuevos',counts(nuevos))

const winter=recipes.filter(r=>r.winter);
assert.deepEqual(counts(winter),{full:24});
assert(!winter.some(r=>r.macro[3]>20||r.steps.join(' ').includes('sofríe')));
for(const batch of [winter,guisos,recipes])console.log(batch.length, [10,15,20,25].map(max=>batch.filter(r=>r.fat<=max).length), 'Grasa mínima/máxima',Math.min(...batch.map(r=>r.fat)),Math.max(...batch.map(r=>r.fat)));
for(let i of [97,102,108,110,116,119])console.log(i,recipes[i-1].name,recipes[i-1].fat,recipes[i-1].protein)

const world=recipes.filter(r=>r.world),pies=recipes.filter(r=>r.pie);
assert.deepEqual(counts(world),{full:100});assert.deepEqual(counts(pies),{full:9,parts:3});
for(const list of [world,pies]){console.log(list.length,counts(list),'Grasa',Math.min(...list.map(r=>r.fat)),Math.max(...list.map(r=>r.fat)),'Proteína',Math.min(...list.map(r=>r.protein)),Math.max(...list.map(r=>r.protein)), 'Países',new Set(list.map(r=>r.origin)).size);for(let r of list){assert(r.macro[3]<=20);assert(r.finish.includes('75'));assert(r.steps.length>=3);assert(!r.ingredients.some(i=>i[2].includes('aceite')))}}
assert(!/c[uúo]+s[c-k][uúo]|kebab|hanut|árabe|marroqu|hummus|shawarma|falafel/i.test(src+js))
const target=js.slice(js.indexOf('const sides=['),js.indexOf('let garnish='))+js.slice(js.indexOf('const shortSides='),js.indexOf('function dayView'))+';return {preferred,sides,portion};';
const {preferred,sides,portion}=Function('recipes','norm','dec',target)(recipes,s=>s.toLowerCase(),n=>Math.round(n*10)/10);
assert(!preferred.includes(5));assert(!sides[5]);
for(let r of recipes){sides.forEach((s,x)=>{const a=portion(r,x,x?75:0);assert(a.every(n=>isFinite(n)))})}
console.log('Guarniciones verificadas');

// Verificar las funciones reales de la edición publicada, sin arrancar la interfaz.
const part=(text,start,end)=>{
 const i=text.indexOf(start),j=text.indexOf(end,i+start.length);
 assert(i>=0&&j>i,'Bloque no encontrado: '+start+' ... '+end);
 return text.slice(i,j);
};
const filterCode=part(js,'const proteinFamilies=', 'const refine=');
const matchingCode=part(js,'function matches(r)', 'function locality(');
const engine=Function('recipes','order','portion','sides',`
 const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');
 const dec=n=>Math.round(n*10)/10,by=id=>recipes[id-1];
 const db={fav:[257,233],ice:[{id:257,n:2},{id:233,n:0}],goal:[2800,180,340,80],plan:[]};
 const isFav=id=>db.fav.includes(id),plannedFat=()=>0;
 const kind={value:''},query={value:''},country={value:''},zone={value:''};
 let page='inicio',filter='Todas',showNew=false;
 ${part(js,'function pairings(r)','const countries=')}
 ${matchingCode}
 ${filterCode}
 return {
   satisfies:(r,f,b={fat:80,kcal:2800})=>satisfies(r,{...blankFilters(),...f},b),
   find:(f={},category='Todas',mode='',q='')=>{
     filter=category;kind.value=mode;query.value=q;
     return forMode(matching({...blankFilters(),...f}));
   },
   naturalQuery,hasIngredient,compareOrder,compareDish,pairing
 };
`)(recipes,order,portion,sides);
const ids=list=>list.map(r=>r.id).sort((a,b)=>a-b);
const recent=recipes.filter(r=>r.recent);
const objective={foods:['Carne o pescado'],fat:'10',protein:'35',lean:true};
assert.deepEqual(ids(recent), Array.from({length:32},(_,i)=>233+i));
assert.deepEqual(counts(recent),{full:32});
assert.deepEqual(ids(engine.find()),ids(recipes));
assert.deepEqual(ids(engine.find({},'Guisos')),ids(guisos));
for(const [mode,count] of Object.entries({full:224,parts:28,cold:12}))assert.equal(engine.find({},'Todas',mode).length,count);
assert.equal(engine.find({},'Guisos','full').length,206);
assert.deepEqual(ids(engine.find(objective,'Nuevas','full')),ids(recent));
for(const r of recent){
 const tag='#'+r.id+' '+r.name;
 assert(r.stew&&r.mode==='full'&&r.lean&&!r.veg,tag);
 assert(r.macro[1]>=35&&r.macro[3]<=10,tag+' · proteína '+r.macro[1]+' · grasa '+r.macro[3]);
 assert(engine.satisfies(r,objective),tag+' · filtros combinados');
 assert(r.families.includes('Carne o pescado'),tag+' · grupo incorrecto');
 assert(!r.ingredients.some(i=>/\baceite\b/i.test(i[2])),tag);
 assert.equal(r.amount,r.ingredients.filter(i=>i[2]!=='agua').length,tag);
 assert(engine.satisfies(r,{protein:String(r.protein),fat:String(r.fat),active:String(r.active),time:String(r.time),amount:String(r.amount),kcal:String(r.kcal)}),tag);
 assert(!engine.satisfies(r,{protein:String(r.protein+1)}),tag);
 assert(!engine.satisfies(r,{fat:String(r.fat-0.1)}),tag);
 assert(!engine.satisfies(r,{active:String(r.active-1)}),tag);
 assert(!engine.satisfies(r,{amount:String(r.amount-1)}),tag);
 assert(!engine.satisfies(r,{time:String(r.time-1)}),tag);
 assert(!engine.satisfies(r,{kcal:String(r.kcal-1)}),tag);
 assert(engine.satisfies(r,{day:true},{fat:r.fat,kcal:r.kcal}),tag);
 assert(!engine.satisfies(r,{day:true},{fat:r.fat,kcal:r.kcal-1}),tag);
 assert(!engine.satisfies(r,{fat:'remaining'},{fat:r.fat-0.1,kcal:2800}),tag);
}
const fish=[253,257,258,259,260,261,262,263,264];
for(const [food,expected] of Object.entries({'Pescado':fish,'Merluza':[253,257,258,259,261,263],'Abadejo':[260,264],'Pescadilla':[262]})){
 assert.deepEqual(ids(engine.find({foods:[food]},'Nuevas','full')),expected,food);
}
assert.deepEqual(ids(engine.find({fav:true},'Nuevas')),[233,257]);
assert.deepEqual(ids(engine.find({ice:true},'Nuevas')),[257]);
assert.deepEqual(ids(engine.find({veg:true},'Nuevas')),[]);
assert.deepEqual(ids(engine.find({inc:['Merluza','Guisantes']},'Nuevas')),[258]);
assert.deepEqual(ids(engine.find({foods:['Merluza'],exc:['Guisantes']},'Nuevas')),[253,257,259,261,263]);
assert.deepEqual(ids(engine.find({},'Nuevas','full','merluza sin guisantes')),[253,257,259,261,263]);
assert.deepEqual(ids(engine.find({},'Nuevas','full','abadejo con tomate')),[260,264]);
assert.deepEqual(ids(engine.find({},'Nuevas','full','merluza con champiñones')),[263]);
const quick=engine.find({...objective,time:'30',active:'15'},'Nuevas','full');
assert.deepEqual(ids(quick),ids(recent.filter(r=>r.time<=30&&r.active<=15)));
assert.deepEqual(ids(quick.filter(r=>r.id>=257)),[257,259,260,262,263,264]);
for(const i of fish){
 const r=recipes[i-1];
 assert(r.finish.includes('75')&&r.steps.join(' ').includes('75'),'Temperatura de pescado '+i);
}
console.log('32 novedades verificadas · carne o pescado · 35 g de proteína o más · hasta 10 g de grasa · sin aceite añadido.');
console.log('Filtros de pescado, ingredientes, tiempos, favoritas, congelador y límites de Mi día verificados.',quick.length,'novedades de 30 min o menos con hasta 15 min activos.');

// Cada orden debe usar exactamente los mismos valores por ración que la ficha.
const goal=85;
const prep=engine.find({plate:'fixed'}), accepts=engine.find({plate:'flex'});
assert.equal(prep.length+accepts.length,264);
assert(prep.every(r=>!r.options.length&&preferred[r.id]===0));
assert(accepts.every(r=>r.options.includes(preferred[r.id])));
assert(pies.every(r=>r.baseCarb));
assert([31,37,43,47,49,53,54,55,60,65,66,67,69,72,221,222,223,227,228,229,231].every(id=>recipes[id-1].baseCarb));
assert.deepEqual(recipes[9].options,[3]);
assert.deepEqual(recipes[25].options,[3]);
const baseline=recipes.map(r=>[r.kcal,r.protein,r.carbs,r.fat]);
for(const side of [0,1,2,3,4,6,7]){
 for(const grams of [1,125,200,500]){
  const settings={side,grams};
  const items=engine.find(settings);
  assert.equal(items.length,264);
  for(const item of items){
    const base=recipes[item.id-1],active=base.options.includes(side);
    assert.deepEqual([item.kcal,item.protein,item.carbs,item.fat],active?portion(base,side,grams):baseline[item.id-1],item.name);
    assert.equal(item.sideX||0,active?side:0);
  }
  for(const key of ['carbs','carbsLow','carbsGoal']){
    const sorted=items.slice().sort(engine.compareOrder(key,goal));
    const score=r=>key==='carbs'?-r.carbs:key==='carbsLow'?r.carbs:Math.abs(r.carbs-goal);
    assert(sorted.every((r,i)=>!i||score(sorted[i-1])<=score(r)));
  }
  for(const [f,fn] of [[{carbs:'40+'},r=>r.carbs>=40],[{carbs:'20-40'},r=>r.carbs>=20&&r.carbs<=40],[{fat:'8',kcal:'450'},r=>r.fat<=8&&r.kcal<=450],[{protein:'40'},r=>r.protein>=40]]){
    assert.deepEqual(ids(engine.find({...settings,...f})),ids(items.filter(fn)));
  }
  assert.deepEqual(ids(engine.find({...settings,plate:'flex'})),ids(items.filter(r=>side?r.options.includes(side):!r.baseCarb)));
 }
}
assert.deepEqual(recipes.map(r=>[r.kcal,r.protein,r.carbs,r.fat]),baseline);
assert.equal(engine.find({side:2,grams:125},'Pasteles').length,12);
assert.equal(engine.find({side:2,grams:125,plate:'flex'},'Pasteles').length,0);
assert(!engine.find({side:2,grams:125,exc:['arroz']}).some(r=>r.sideX));
for(const id of [11,227]){
 const r=recipes[id-1];
 console.log(r.name,'· base',r.carbs,'· arroz 125 g',engine.compareDish(r,{side:2,grams:125}).carbs,'· patata 200 g',engine.compareDish(r,{side:4,grams:200}).carbs);
}
console.log('Platos que se sirven tal cual',prep.length,'· admiten guarnición',accepts.length);
