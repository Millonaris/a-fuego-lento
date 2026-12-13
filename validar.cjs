const fs=require('node:fs'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync(name,'utf8');
const src=read('recetas.js'),js=read('cocina.js');
const files=['productos.js','recetas.js','bocados.js','motor.js','fichas.js','dieta.js','cocina.js'];
function checkEntrypoint(){
 const declared=[...read('index.html').matchAll(/<script\b[^>]*\bsrc=["'](?:\.\/)?([^"'?]+)(?:\?[^"']*)?["']/gi)].map(m=>m[1]).filter(x=>files.includes(x));
 assert.deepEqual(declared,files,'El HTML debe cargar el catálogo antes de las recetas y del motor');
}
// Ejecuta los mismos scripts de la página en un entorno sin red. Solo se simulan
// los controles HTML y el almacenamiento. Los filtros y cálculos son los publicados.
function loadKitchen(saved={}){
 const nodes=new Map(),clicks=[];
 const make=()=>({
  value:'',dataset:{},selectedOptions:[],options:[],innerHTML:'',hidden:false,
  classList:{toggle(){},contains(){return false},add(){},remove(){}},
  showModal(){this.open=true},close(){this.open=false},append(){},add(option){this.options.push(option)},setAttribute(){},addEventListener(){},
  replaceChildren(){},insertAdjacentHTML(){},querySelector(q){return document.querySelector(q)},querySelectorAll(){return []}
 });
 const document={
  createElement:make,getElementById(id){return this.querySelector('#'+id)},
  querySelector(q){if(!nodes.has(q))nodes.set(q,make());return nodes.get(q)},
  querySelectorAll:()=>[],
  addEventListener(type,fn){if(type==='click')clicks.push(fn)},
  clickAction(ui,v=''){
   const target={dataset:{ui,v},closest(q){return q==='[data-ui]'||q==='button'?this:null}};
   for(const listener of clicks)listener({target});
  }
 };
 const localStorage={getItem:()=>JSON.stringify(saved),setItem(){}};
 const window={addEventListener(){},scrollTo(){}};
 const matchMedia=()=>({matches:false,addEventListener(){}});
 const code=files.map(read).join('\n;\n')+`
 return {ProductCard,document,recipes,order,porPartes,featuredMeals,recentCount,winterCount,db,Diet,menuFoods,foodsMarket,foodIndex,
  snackBook,sides,shortSides,shoppingPairs,legacyProducts,ingredientEstimates,storeReady,referenceFor,nutrientBase,
  preferred,portion,compareOrder,compareDish,pairing,plateIntro,naturalQuery,hasIngredient,
  equivalentSide,fit,getFoods,recipe,
  satisfies:(r,f,b={fat:80,kcal:2800})=>satisfies(r,{...blankFilters(),...f},b),
  find:(f={},category='Todas',mode='',q='')=>{
    filter=category;kind.value=mode;query.value=q;
    return forMode(matching({...blankFilters(),...f}));
  }
 };`;
 return Function('document','localStorage','window','matchMedia','location','history','Option',code)(
    document,localStorage,window,matchMedia,{hash:''},{state:null},function(text,value){this.text=text;this.value=value});
}
function assertNutrients(actual,expected,tag){
 assert.equal(actual.length,4,tag);
 expected.forEach((value,k)=>assert(Math.abs(actual[k]-value)<1e-8,tag+' · nutriente '+k+': '+actual[k]+' ≠ '+value));
}
const sideIds=sides=>sides.flatMap((s,i)=>s&&i?[i]:[]);
module.exports={loadKitchen,checkEntrypoint,assertNutrients,sideIds};
if(require.main!==module)return;
const engine=loadKitchen({fav:[257,233,266,289],ice:[{id:257,n:2},{id:233,n:0},{id:289,n:2},{id:266,n:0}]});
const {recipes,order,porPartes,featuredMeals,recentCount,winterCount,preferred,sides,shortSides,portion,foodIndex,
 referenceFor,ingredientEstimates,shoppingPairs,storeReady,nutrientBase,equivalentSide}=engine;
assert(!/Organiza tu tanda|splitBatch|splitgrid|del reparto|storageBox/.test(js));
const counts=rs=>rs.reduce((o,r)=>{o[r.mode]=(o[r.mode]||0)+1;return o},{});
const guisos=recipes.filter(r=>r.stew),nuevos=recipes.filter(r=>r.isNew);
assert.deepEqual(counts(recipes),{full:272,parts:28,cold:12});
assert.deepEqual(counts(guisos),{full:254,parts:5});
assert.deepEqual(counts(nuevos),{full:24});
assert(!guisos.some(r=>r.ingredients.some(i=>i[2].includes("aceite"))));
assert(!/sofri|sofrí|pocha la|calienta el aceite/i.test(src));
assert.equal(order.length,312);assert.equal(new Set(order).size,312);
assert.equal(recipes.length,312);
assert.equal(guisos.length,259);
assert.deepEqual(order.map(r=>r.id).sort((a,b)=>a-b),recipes.map(r=>r.id));
for(let i=0;i<recipes.length;i++){
 const r=recipes[i];
 assert.equal(r.id,i+1);assert.equal(r.macro.length,4);assert(r.macro.every(v=>Number.isFinite(v)&&v>=0));assert(r.time>=r.active&&r.active>0)
 assert(r.ingredients.length>0&&r.ingredients.every(k=>k[0]>0 && k.length===7 && Number.isFinite(k[0])&&k.slice(3).every(n=>Number.isFinite(n)&&n>=0)), 'Ingredientes inválidos en '+r.id);
 const macros=[0,0,0,0];
 let complete=true;
 for(const [q,u,name,...v] of r.ingredients){
   const code=shoppingPairs[name],ref=referenceFor(name),label=r.id+' · '+name;
   assert(code&&ref,label);
   assert.equal(ref.code,code,label);
   assert.equal(ref.unit,u,label);
   assert.equal(ref,foodIndex.get(code)??ingredientEstimates[code],label);
   assert.deepEqual(v,ref.values,label);
   const base=['g','ml'].includes(u)?100:1;
   assert.equal(nutrientBase(ref),base,label);
   for(let j=0;j<4;j++)macros[j]+=q*ref.values[j]/base/4;
   if(!foodIndex.has(code))assert(['pending','water'].includes(ref.type),label);
   const verified=!!(ref.link&&ref.front)||ref.type==='water'||ref.type==='fitia';
   assert.equal(storeReady(ref),verified,label);
   complete&&=verified;
 }
 assert.equal(r.storeReady,complete,r.name);
 assertNutrients(r.macro,macros,r.name);
 assert.deepEqual([r.kcal,r.protein,r.carbs,r.fat],macros.map((x,i)=>i===3?Math.round(x*10)/10:Math.round(x)),r.name);
 if(r.parts)assert(porPartes[r.id].length===2);
 if((r.id>72&&r.id<=220)||r.id>=233)assert(r.stew&&r.mode==='full'&&r.steps.length>=3&&r.freeze.length>50&&r.finish.length>50);
 assert(fs.statSync('img/'+r.id+'.webp').size>10000,'Imagen inválida para '+r.id);
 for(let n=1;n<=12;n++)assert(r.ingredients.every(([q])=>Number.isFinite(q*n/4)&&q*n/4>0));

}
assert.equal(new Set(recipes.map(r=>r.name)).size,312);
assert(featuredMeals.every(([id,name,tail])=>recipes[id-1]?.id===id&&name&&tail));
assert.equal(featuredMeals[0][0],order[0].id);
assert(order.slice(0,12).filter(r=>r.recent).length>=5);
assert(order.slice(0,12).some(r=>r.world)&&order.slice(0,12).some(r=>r.pie));
console.log(recipes.length,'recetas correctas,',recipes.length*12,'tamaños de receta comprobados. Guisos',counts(guisos),'Selección',counts(nuevos));

const winter=recipes.filter(r=>r.winter);
assert.deepEqual(counts(winter),{full:72});assert.equal(winterCount,winter.length);
assert(!winter.some(r=>r.steps.join(' ').includes('sofríe')));
for(const batch of [winter,guisos,recipes])console.log(batch.length, [10,15,20,25].map(max=>batch.filter(r=>r.fat<=max).length), 'Grasa mínima/máxima',Math.min(...batch.map(r=>r.fat)),Math.max(...batch.map(r=>r.fat)));
for(let i of [97,102,108,110,116,119])console.log(i,recipes[i-1].name,recipes[i-1].fat,recipes[i-1].protein)

const world=recipes.filter(r=>r.world),pies=recipes.filter(r=>r.pie);
assert.deepEqual(counts(world),{full:100});assert.deepEqual(counts(pies),{full:9,parts:3});
for(const list of [winter,world,pies]){
 const lean=list.filter(r=>r.fat<=20);
 assert.deepEqual(list.filter(r=>engine.satisfies(r,{fat:'20'})),lean);
 console.log(list.length,counts(list),'Hasta 20 g de grasa',lean.length,'· Fuera del límite',list.filter(r=>r.fat>20).map(r=>r.id));
 for(const r of list){
   assert(r.finish.includes('75'));assert(r.steps.length>=3);assert(!r.ingredients.some(i=>i[2].includes('aceite')));
 }
}
assert(!/c[uúo]+s[c-k][uúo]|kebab|hanut|árabe|marroqu|hummus|shawarma|falafel/i.test(src+js))
assert(!preferred.includes(5));assert(!sides[5]);
const extras=sideIds(sides),breads=extras.filter(x=>x>=11),rice=[1,2,8,9,10];
assert.deepEqual(extras,Array.from({length:sides.length-1},(_,i)=>i+1).filter(x=>x!==5));
assert(breads.length>=11);
assert.equal(new Set(extras.map(x=>shortSides[x])).size,extras.length);
assert.equal(new Set(extras.map(x=>shoppingPairs[shortSides[x]])).size,extras.length);
const sideProduct=x=>referenceFor(shortSides[x]);
assert.equal(sideProduct(2).code,'8480000613028');
assert.equal(sideProduct(6).code,'8402001024184');
assert.deepEqual(sideProduct(2).values,[126,2.7,28,0.3]);
assert.deepEqual(sideProduct(8).values,[347,6.5,78,0.8]);
assert.deepEqual(sideProduct(10).values,[148,2.6,28,2.7]);
assert.match(sideProduct(8).link,/\/product\/5063\//);
assert.match(sideProduct(10).link,/\/product\/22279\//);
assert.equal(sideProduct(9).link,sideProduct(8).link);
assert.equal(sideProduct(9).front,sideProduct(8).front);
assert.match(sideProduct(9).note,/2[.,]8/);
assert.equal(sideProduct(9).yieldFactor,2.8);
assert.equal(sideProduct(9).dryCode,sideProduct(8).code);
assertNutrients(sideProduct(9).values,sideProduct(8).values.map(v=>v/2.8),'Rendimiento del arroz cocido');
for(const i of extras){
 const k=shortSides[i],p=referenceFor(k);
 assert.equal(p,foodIndex.get(shoppingPairs[k]),k);
 assert.equal(p.unit,'g',k);
 assert(storeReady(p)&&p.front&&p.link,k);
 assert.deepEqual(sides[i].slice(2,6),p.values,k);
 assert(sides[i][1]>0&&sides[i][1]<=500,k);
 if(i>=11)assert.match(p.name,/pan|bagel|barra|molde|chapata|bocadillo|hogaza|tostada/i);
 for(const g of [1,37,85,235,500])assert.equal(equivalentSide(i,g,i),g,k);
 assert.equal(equivalentSide(i,100,0),0,k);
 const compatible=recipes.find(r=>r.options.includes(i));
 assert(compatible,k);
 for(const [grams,g] of [[-7,1],[1,1],[500,500],[999,500],[undefined,sides[i][1]]]){
   assert.deepEqual(engine.pairing(compatible,{side:i,grams}),{x:i,g},k);
 }
 assert.deepEqual(engine.pairing(recipes[226],{side:i,grams:250}),{x:0,g:0},k);
}
assert.equal(equivalentSide(2,235,8),85);
assert.equal(equivalentSide(8,100,9),280);
assert.equal(equivalentSide(9,280,8),100);
// La equivalencia de un alimento con más grasa no puede preservar a la vez
// energía e hidratos. Debe quedar entre ambos cálculos salvo redondeo o tope.
for(const from of extras)for(const to of extras){
 for(const grams of [80,125,235]){
   const g=equivalentSide(from,grams,to),tag=shortSides[from]+' → '+shortSides[to];
   assert(Number.isInteger(g)&&g>0&&g<=500,tag);
   const cost=n=>[2,4].reduce((v,k)=>v+(n*sides[to][k]/(grams*sides[from][k])-1)**2,0);
   if(g>1)assert(cost(g)<=cost(g-1)+1e-10,tag);
   if(g<500)assert(cost(g)<=cost(g+1)+1e-10,tag);
 }
}
for(const r of recipes){
 assert.equal(new Set(r.options).size,r.options.length,r.name);
 assert(r.options.every(x=>x>0&&sides[x]),r.name);
 for(const x of [8,9,10])assert.equal(r.options.includes(x),r.options.includes(2),r.name);
 for(const x of breads)assert.equal(r.options.includes(x),r.options.includes(6),r.name);
 sides.forEach((s,x)=>{const a=portion(r,x,x?75:0);assert(a.every(n=>isFinite(n)))});
}
for(const i of [52,63,64])assert.deepEqual(recipes[i-1].options.slice().sort((a,b)=>a-b),[6,...breads]);
for(const i of [61,62])assert.deepEqual(recipes[i-1].options.slice().sort((a,b)=>a-b),[1,2,4,6,8,9,10,...breads]);
const originalGoal=engine.db.goal;
engine.db.goal=[10000,500,2000,300];
for(const i of extras){
 const r=recipes.find(r=>r.options.includes(i));
 const {x,g}=engine.fit(r,i);
 assert.equal(x,i);
 assert.equal(g,i===8?90:rice.includes(i)?250:i===4?350:i===3?110:100,shortSides[i]);
 assert.deepEqual(engine.fit(recipes[226],i),{x:0,g:0});
}
engine.db.goal=originalGoal;
console.log('Ingredientes y',extras.length,'guarniciones verificados frente al catálogo.',recipes.filter(r=>r.storeReady).length,'platos con todas las referencias.');
const ids=list=>list.map(r=>r.id).sort((a,b)=>a-b);
const recent=recipes.filter(r=>r.recent);
const objective={foods:['Carne o pescado'],fat:'12',protein:'35',lean:true};
assert.deepEqual(ids(recent), Array.from({length:48},(_,i)=>265+i));
assert.deepEqual(counts(recent),{full:48});assert.equal(recentCount,recent.length);
assert.deepEqual(ids(engine.find({},'Invierno')),ids(winter));
assert.deepEqual(ids(engine.find({},'Todas','','invierno')),ids(winter));
assert.deepEqual(ids(engine.find({},'Nuevas')),ids(recent));
assert.deepEqual(ids(engine.find({},'Todas','','nuevas')),ids(recent));
assert.equal(engine.find({},'Todas','','-nuevas').length,264);
assert.deepEqual(ids(engine.find({},'Todas','','sin recientes')),ids(recipes.filter(r=>!r.recent)));
const previous=recipes.slice(232,264);
assert(previous.every(r=>r.stew&&r.mode==='full'&&!r.recent));
const objectiveMatch=(r,f=objective)=>r.protein>=+f.protein&&r.fat<=+f.fat;
const prevLimit={...objective,fat:'10'};
assert.deepEqual(ids(engine.find(prevLimit,'Guisos','full').filter(r=>r.id>=233&&r.id<=264)),ids(previous.filter(r=>objectiveMatch(r,prevLimit))));
console.log('Fuera de los antiguos objetivos de su edición',ids(previous.filter(r=>!objectiveMatch(r,prevLimit))),ids(recent.filter(r=>!objectiveMatch(r))));
assert.equal(previous.filter(r=>r.families.includes('Pescado')).length,9);
assert.deepEqual(ids(engine.find()),ids(recipes));
assert.deepEqual(ids(engine.find({market:true})),ids(recipes.filter(r=>r.storeReady)));
assert.deepEqual(ids(engine.find({market:true,...objective},'Nuevas','full')),ids(recent.filter(r=>r.storeReady&&objectiveMatch(r))));
assert.deepEqual(ids(engine.find({},'Guisos')),ids(guisos));
for(const [mode,count] of Object.entries({full:272,parts:28,cold:12}))assert.equal(engine.find({},'Todas',mode).length,count);
assert.equal(engine.find({},'Guisos','full').length,254);
assert.deepEqual(ids(engine.find(objective,'Nuevas','full')),ids(recent.filter(r=>objectiveMatch(r))));
for(const r of recent){
 const tag='#'+r.id+' '+r.name;
 assert(r.stew&&r.mode==='full'&&r.lean&&!r.veg,tag);
 assert(r.macro[1]>0&&r.macro[3]>=0,tag);
 assert.equal(engine.satisfies(r,objective),objectiveMatch(r),tag+' · filtros combinados');
 assert(r.winter&&r.finish.includes('75')&&r.steps.join(' ').includes('75'),tag);
 assert(!r.ingredients.some(([,u,n])=>/\b(patata|pasta|macarrones|espaguetis)\b/i.test(n)),tag);
 assert.equal(engine.plateIntro(r).includes('Congela el pescado'),r.families.includes('Pescado'),tag);
 if(r.beans||[271,309].includes(r.id))assert(!r.options.includes(4),tag);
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
const fish=Array.from({length:12},(_,i)=>289+i);
const families={
 Pescado:fish,Merluza:[289,292,295,296,299],Abadejo:[291,297],Pescadilla:[294,298],Bacalao:[290,293,300],
 Pollo:[265,266,267,268,269,270,277,279,280,281,283,285,287],Pavo:[271,272,273,274,275,276,278,282,284,286,288],
 Ternera:[301,302,305,306,308,309,311],Cerdo:[303,304,307,310],Cordero:[312],
 Lentejas:[277,278,279,280,292,295,312],Garbanzos:[281,282,283,284,290,306],Alubias:[285,286,287,288,298,300,302,304,305]
};
for(const [food,expected] of Object.entries(families)){
 assert.deepEqual(ids(engine.find({foods:[food]},'Nuevas','full')),expected,food);
}
assert.deepEqual(ids(engine.find({fav:true},'Nuevas')),[266,289]);
assert.deepEqual(ids(engine.find({ice:true},'Nuevas')),[289]);
assert.deepEqual(ids(engine.find({veg:true},'Nuevas')),[]);
assert.deepEqual(ids(engine.find({inc:['Merluza','Lentejas']},'Nuevas')),[292,295]);
assert.deepEqual(ids(engine.find({foods:['Merluza'],exc:['Lentejas']},'Nuevas')),[289,296,299]);
assert.deepEqual(ids(engine.find({},'Nuevas','full','merluza sin lentejas')),[289,296,299]);
assert.deepEqual(ids(engine.find({},'Nuevas','full','abadejo con tomate')),[291]);
assert.deepEqual(ids(engine.find({},'Nuevas','full','merluza con puerro')),[289,295]);
assert.deepEqual(ids(engine.find({inc:['Calabaza']},'Nuevas')),[266,293,304]);
assert(!engine.find({exc:['Calabaza']},'Nuevas').some(r=>r.id===266));
assert.deepEqual(ids(engine.find({side:7,plate:'flex'},'Nuevas')),[276,298,304]);
assert.deepEqual(ids(engine.find({side:3,plate:'flex'},'Nuevas')),[266,267,270,272,273,289,291,305]);
assert.equal(preferred[305],3);
for(const i of [276,298,304])assert.equal(preferred[i],7);
const quick=engine.find({time:'30',active:'15'},'Nuevas','full');
assert.deepEqual(ids(quick),ids(recent.filter(r=>r.time<=30&&r.active<=15)));
assert.deepEqual(ids(quick),[272,275,285,297]);
const lowFat=engine.find({fat:'10'},'Nuevas','full');
assert.deepEqual(ids(lowFat),ids(recent.filter(r=>r.fat<=10)));
for(const r of previous.filter(r=>r.families.includes('Pescado'))){
 assert(r.finish.includes('75')&&r.steps.join(' ').includes('75')&&engine.plateIntro(r).includes('Congela el pescado'),'Pescado '+r.id);
}
console.log(recent.length,'novedades de carne o pescado sin aceite añadido.',recent.filter(r=>objectiveMatch(r)).length,'con 35 g de proteína o más y hasta 12 g de grasa.');
console.log(winter.length,'de invierno,',lowFat.length,'novedades de hasta 10 g de grasa y',quick.length,'de 30 min o menos con hasta 15 min activos.');

// Las búsquedas de las ediciones anteriores conservan sus resultados al filtrar por ID.
const previousIds=(f,q)=>ids(engine.find(f,'Guisos','full',q).filter(r=>r.id>=233&&r.id<=264));
assert.deepEqual(previousIds({fav:true}),[233,257]);
assert.deepEqual(previousIds({ice:true}),[257]);
assert.deepEqual(previousIds({inc:['Merluza','Guisantes']}),[258]);
assert.deepEqual(previousIds({foods:['Merluza'],exc:['Guisantes']}),[253,257,259,261,263]);
assert.deepEqual(previousIds({},'merluza sin guisantes'),[253,257,259,261,263]);
assert.deepEqual(previousIds({},'abadejo con tomate'),[260,264]);
assert.deepEqual(previousIds({},'merluza con champiñones'),[263]);
assert.deepEqual(previousIds({time:'30',active:'15'}).filter(i=>i>=257),[257,259,260,262,263,264]);

// Cada orden debe usar exactamente los mismos valores por ración que la ficha.
const goal=85;
const prep=engine.find({plate:'fixed'}), accepts=engine.find({plate:'flex'});
assert.equal(prep.length+accepts.length,312);
assert(prep.every(r=>!r.options.length&&preferred[r.id]===0));
assert(accepts.every(r=>r.options.includes(preferred[r.id])));
assert(pies.every(r=>r.baseCarb));
assert([31,37,43,47,49,53,54,55,60,65,66,67,69,72,221,222,223,227,228,229,231].every(id=>recipes[id-1].baseCarb));
assert.deepEqual(recipes[9].options,[3]);
assert.deepEqual(recipes[25].options,[3]);
const baseline=recipes.map(r=>[r.kcal,r.protein,r.carbs,r.fat]);
for(const side of [0,...extras]){
 for(const grams of [1,125,200,500]){
  const settings={side,grams};
  const items=engine.find(settings);
  assert.equal(items.length,312);
  for(const item of items){
    const base=recipes[item.id-1],active=base.options.includes(side);
    const extra=active?referenceFor(shortSides[side]).values:[0,0,0,0];
    const expected=base.macro.map((n,k)=>n+grams*extra[k]/100).map((n,k)=>k===3?Math.round(n*10)/10:Math.round(n));
    assert.deepEqual([item.kcal,item.protein,item.carbs,item.fat],expected,item.name);
    if(active)assert.deepEqual(portion(base,side,grams),expected,item.name);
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
for(const side of rice)assert(!engine.find({side,grams:125,exc:['arroz']}).some(r=>r.sideX),shortSides[side]);
for(const id of [11,227]){
 const r=recipes[id-1];
 console.log(r.name,'· base',r.carbs,'· arroz 125 g',engine.compareDish(r,{side:2,grams:125}).carbs,'· patata 200 g',engine.compareDish(r,{side:4,grams:200}).carbs);
}
console.log('Platos que se sirven tal cual',prep.length,'· admiten guarnición',accepts.length);
// Ejercita los manejadores de la lista y de la receta, no solo el conversor.
const input=id=>engine.document.getElementById(id);
const chooser=input('compareSide'),amount=input('compareGrams');
const choiceIds=html=>[...html.matchAll(/<option value="(\d+)"/g)].map(m=>+m[1]).sort((a,b)=>a-b);
assert.deepEqual(choiceIds(chooser.innerHTML),[0,...extras]);
chooser.value='2';chooser.onchange();
amount.value='235';amount.onchange();
chooser.value='8';chooser.onchange();
assert.equal(+amount.value,85);
for(const side of [17,9,10,6,2]){
 chooser.value=String(side);chooser.onchange();
 assert.equal(+amount.value,equivalentSide(2,235,side));
}
assert.equal(+amount.value,235);
const dish=recipes[10];
engine.recipe(dish);
assert.deepEqual(choiceIds(input('sheet').innerHTML),[0,...dish.options].sort((a,b)=>a-b));
const select=input('selection'),gramsField=input('grams');
function changeSide(x){
 select.value=String(x);
 select.onchange({target:select});
}
changeSide(2);
gramsField.validity={valid:true};gramsField.value='235';gramsField.oninput({target:gramsField});
changeSide(8);
assert.equal(+gramsField.value,85);
assert(input('servingCaption').textContent.includes('85 g'));
for(const side of [17,9,10,6,2]){
 changeSide(side);
 assert.equal(+gramsField.value,equivalentSide(2,235,side));
}
changeSide(9);
gramsField.value='280';gramsField.oninput({target:gramsField});
assert(input('extra').textContent.includes('400 g de '+shortSides[8]));
changeSide(8);assert.equal(+gramsField.value,100);
// La compra de una tanda se expresa en arroz seco, no en peso servido.
engine.db.cart={[dish.id]:3};engine.db.sides={};
const baseBasket=new Map(engine.getFoods());
engine.db.sides[dish.id]={x:9,grams:280};
const added=engine.getFoods().filter(([name])=>!baseBasket.has(name));
assert.equal(added.length,1);
assert.match(added[0][0],/arroz/i);
assert.equal(added[0][1].u,'g');
assert(Math.abs(added[0][1].q-300)<1e-8);
console.log('Comparador, ficha y compra de tanda correctos. 235 g de arroz congelado → 85 g en seco.');
checkEntrypoint();
