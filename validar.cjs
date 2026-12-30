const fs=require('node:fs'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync(name,'utf8');
const src=read('recetas.js'),js=read('cocina.js');
const files=['productos.js','recetas.js','infantil.js','bocados.js','motor.js','agenda.js','fichas.js','dieta.js','copias.js','cocina.js'];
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
  showModal(){this.open=true},close(){this.open=false},append(){},add(option){this.options.push(option)},
  attributes:{},setAttribute(k,v){this.attributes[k]=v},getAttribute(k){return this.attributes[k]},addEventListener(){},focus(){},scrollIntoView(){},
  replaceChildren(){},insertAdjacentHTML(){},querySelector(q){return document.querySelector(q)},
  querySelectorAll(q){
   if(q!=='[data-weight]'&&q!=='[data-shelf]')return [];
   if(this.buttonsHTML!==this.innerHTML){
     this.buttonsHTML=this.innerHTML;
     this.buttons=[...this.innerHTML.matchAll(/data-(weight|shelf)="([^"]+)"/g)].map(([,k,v])=>({...make(),dataset:{[k]:v}}));
   }
   return this.buttons.filter(b=>q.slice(6,-1) in b.dataset);
  }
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
 const store=new Map([['a-fuego-lento.v1',JSON.stringify(saved)]]);
 const localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
 const window={addEventListener(){},scrollTo(){}};
 const matchMedia=()=>({matches:false,addEventListener(){}});
 const code=files.map(read).join('\n;\n')+`
 return {by,ProductCard,Agenda,Copias,localStorage,document,recipes,order,porPartes,featuredMeals,recentCount,libraryRecentCount,winterCount,db,Diet,menuFoods,foodsMarket,foodIndex,
  snackBook,sides,shortSides,shoppingPairs,legacyProducts,ingredientEstimates,storeReady,referenceFor,nutrientBase,
  preferred,portion,sauceServing,tm6Step,tm6Batch,compareOrder,compareDish,pairing,plateIntro,naturalQuery,hasIngredient,card,reset,
  equivalentSide,servingSide,fit,getFoods,recipe,sideTypes,sidePresets,sideSelect,sideHint,sideGroups,Planner,Bread,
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
const ricePacks={1:[125,250],2:[167,334],10:[125,250]};
module.exports={loadKitchen,checkEntrypoint,assertNutrients,sideIds,ricePacks};
if(require.main!==module)return;
const engine=loadKitchen({fav:[257,233,266,289],ice:[{id:257,n:2},{id:233,n:0},{id:289,n:2},{id:266,n:0}]});
const {recipes,order,porPartes,featuredMeals,recentCount,winterCount,preferred,sides,shortSides,portion,foodIndex,
 referenceFor,ingredientEstimates,shoppingPairs,storeReady,nutrientBase,equivalentSide,
 servingSide,sideTypes,sidePresets,sideSelect,sideHint,sideGroups,Bread}=engine;
assert(!/Organiza tu tanda|splitBatch|splitgrid|del reparto|storageBox/.test(js));
const counts=rs=>rs.reduce((o,r)=>{o[r.mode]=(o[r.mode]||0)+1;return o},{});
const guisos=recipes.filter(r=>r.stew),nuevos=recipes.filter(r=>r.isNew);
assert.deepEqual(counts(recipes),{full:283,parts:23,cold:12,fresh:14});
assert.deepEqual(counts(guisos),{full:257,parts:5});
assert.deepEqual(counts(nuevos),{full:24});
assert(!guisos.some(r=>r.ingredients.some(i=>i[2].includes("aceite"))));
// El índice de búsqueda de guisos añade «sin sofrito». Se revisa todo el plato salvo ese índice.
assert(!/sofri|sofrí|pocha la|calienta el aceite/i.test(JSON.stringify(recipes.map(({key,...dish})=>dish))));
assert.equal(order.length,332);assert.equal(new Set(order).size,332);
assert.equal(recipes.length,332);
assert.equal(guisos.length,262);
assert.deepEqual(order.map(r=>r.id).sort((a,b)=>a-b),recipes.map(r=>r.id));
for(let i=0;i<recipes.length;i++){
 const r=recipes[i];
 assert.equal(r.id,i<312?i+1:i<324?518+i-312:562+i-324);assert.equal(engine.by(r.id),r);assert.equal(r.macro.length,4);assert(r.macro.every(v=>Number.isFinite(v)&&v>=0));assert(r.time>=r.active&&r.active>0)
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
 if((r.id>72&&r.id<=220)||r.id>=233&&!r.roner&&(!r.quick||r.stew))assert(r.stew&&r.mode==='full'&&r.steps.length>=3&&r.freeze.length>50&&r.finish.length>50);
 assert(fs.statSync('img/'+r.id+'.webp').size>10000,'Imagen inválida para '+r.id);
 for(let n=1;n<=12;n++)assert(r.ingredients.every(([q])=>Number.isFinite(q*n/4)&&q*n/4>0));

}
assert.equal(new Set(recipes.map(r=>r.name)).size,332);
assert(featuredMeals.every(([id,name,tail])=>engine.by(id)?.id===id&&name&&tail));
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
const extras=sideIds(sides),family=t=>extras.filter(x=>sideTypes[x]===t);
const breads=family('bread'),rice=family('rice'),veg=family('veg'),tubers=family('tubers');
const frozenExtras=extras.filter(x=>veg.includes(x)||tubers.includes(x));
assert.deepEqual(extras,Array.from({length:sides.length-1},(_,i)=>i+1).filter(x=>x!==5));
assert.deepEqual(breads,[6,...Array.from({length:25},(_,i)=>11+i)]);
assert.deepEqual(rice,[1,2,8,9,10]);
assert.deepEqual(family('other'),[3,4,7]);
assert.equal(veg.length,11);assert.equal(tubers.length,6);
assert.deepEqual(frozenExtras,Array.from({length:17},(_,i)=>36+i));
assert.equal(extras.length,51);
assert.equal(new Set(extras.map(x=>shortSides[x])).size,extras.length);
assert.equal(new Set(extras.map(x=>shoppingPairs[shortSides[x]])).size,extras.length);
const sideProduct=x=>referenceFor(shortSides[x]);
const bakery=extras.filter(x=>sideProduct(x).bakery);
assert.equal(bakery.length,16);
assert(bakery.every(x=>breads.includes(x)));
assert.equal([...foodIndex.values()].filter(p=>p.bakery).length,17);
assert.deepEqual(extras.filter(x=>sideProduct(x).frozen),[2,...frozenExtras]);
assert.deepEqual(Object.keys(sideGroups).sort(),['bars','bread','other','rice','rolls','tubers','veg']);
const choiceIds=html=>[...html.matchAll(/<option value="(\d+)"/g)].map(m=>+m[1]).sort((a,b)=>a-b);
const grouped=sideSelect(extras);
for(const [kind,title] of Object.entries(sideGroups)){
 const options=grouped.split('<optgroup label="'+title+'">')[1]?.split('</optgroup>')[0];
 assert(options,kind);
 assert.deepEqual(choiceIds(options),extras.filter(x=>(sideProduct(x).bakery||sideTypes[x])===kind),kind);
}
for(const family of [breads,rice,veg,tubers]){
 const html=sideSelect(family,family[0]);
 assert.deepEqual(choiceIds(html),[0,...family]);
 assert(html.includes('value="'+family[0]+'" selected'));
}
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
// Referencias de tienda, kcal por 100 g y peso del envase comprobados al
// incorporar el surtido. Los índices identifican las guarniciones guardadas.
const catalogue={
 rolls:[[22,6459,299,284],[23,5850,228,240],[12,17813,235,495],[24,83284,289,80],[25,21576,273,70],
        [26,60354,223,165],[27,5841,243,495],[28,17649,263,130],[29,92998,245,85]],
 bars:[[30,83202.1,267,250],[11,17912.1,238,230],[31,83230,268,250],[32,21596.1,232,250],
       [33,9660.1,277,240],[34,23086.1,240,800],[35,83560,249,700]],
 tubers:[[36,15287,163,750],[37,7879,151,750],[38,17581,79,600],[39,61405,116,2000],[40,61421,146,1000],[41,61416,150,750]],
 veg:[[42,52534,47,1000],[43,61034,55,400],[44,16334,46,450],[45,11617,59,450],[46,61065,31,600],
      [47,61006,32,1000],[48,61261,29,1000],[49,61282,31,1000],[50,35773,20,450],[51,35653,60,450],[52,61279,27,450]]
};
for(const [category,entries] of Object.entries(catalogue))for(const [id,shop,kcal,size] of entries){
 const product=sideProduct(id),title=shortSides[id];
 assert.equal(product.bakery||sideTypes[id],category,title);
 assert(product.link.includes('/product/'+shop+'/'),title);
 assert.equal(product.values[0],kcal,title);
 assert.equal(product.size,size,title);
 if(product.bakery){
   assert(product.pieces>0&&product.unitWeight>0&&sidePresets[id].length>0,title);
   assert(Math.abs(product.size-product.pieces*product.unitWeight)<=product.pieces*0.5,title);
 }else{
   assert.equal(sides[id][1],category==='veg'?200:150);
   assert.match(sideHint(id,sides[id][1]),/congelad/i);
 }
}
for(const [side,q] of [[26,82.5],[30,62.5],[11,57.5],[32,62.5]]){
 assert(sidePresets[side].some(([,g])=>g===q),shortSides[side]);
 assert.equal(equivalentSide(side,q,side),q);
}
// Contrasta el redondeo con todos los pesos admisibles del producto, incluidas
// las fracciones de barra. Una cantidad escrita a mano conserva sus gramos.
const breadWeights=x=>Bread.weights(sideProduct(x));
for(const side of breads){
 const product=sideProduct(side),weights=breadWeights(side);
 assert(Array.isArray(weights),product.name);
 if(side!==20||product.unitWeight)assert(weights.length,product.name);
 assert(weights.every((q,i)=>Number.isFinite(q)&&q>0&&q<=500&&(!i||q>weights[i-1])),product.name);
 if(weights.length)assert(weights.some(g=>g<=150),product.name);
 for(const g of weights){
   assert.equal(Bread.nearest(product,g),g,product.name);
   assert(Bread.label(product,g).trim(),product.name+' · '+g);
 }
 for(const q of [1,37,62.5,90,105,120,164,300,499,500]){
   const g=Bread.nearest(product,q);
   assert.equal(servingSide(side,q,side),q,product.name);
   if(!weights.includes(q))assert.equal(Bread.label(product,q),'',product.name);
   if(!weights.length){assert.equal(g,q,product.name);continue}
   assert(weights.includes(g),product.name);
   assert.equal(Math.abs(g-q),Math.min(...weights.map(n=>Math.abs(n-q))),product.name);
 }
}
const roll=sideProduct(12);
assert.equal(roll.code,'8402001058561');
assert.equal(roll.unitWeight,45);assert.equal(roll.pieces,11);
assert.deepEqual(Bread.weights(roll),Array.from({length:11},(_,i)=>45*(i+1)));
for(const [g,label] of [[45,'1 panecillo'],[90,'2 panecillos'],[135,'3 panecillos']]){
 assert.equal(Bread.label(roll,g),label);
 assert(sidePresets[12].some(([,n])=>n===g),label);
}
assert.equal(Bread.nearest(roll,105),90);assert.equal(Bread.nearest(roll,120),135);
assert.equal(Bread.label(roll,105),'');assert.equal(servingSide(12,105,12),105);
const noBread=sideProduct(8);
assert.deepEqual(Bread.weights(noBread),[]);
assert.equal(Bread.nearest(noBread,105),105);
assert.equal(Bread.label(noBread,105),'');
for(const i of extras){
 const k=shortSides[i],p=referenceFor(k);
 assert.equal(p,foodIndex.get(shoppingPairs[k]),k);
 assert.equal(p.unit,'g',k);
 assert(storeReady(p)&&p.front&&p.link,k);
 assert.deepEqual(sides[i].slice(2,6),p.values,k);
 assert(sides[i][1]>0&&sides[i][1]<=500,k);
 if(breads.includes(i))assert.match(p.name,/pan|bagel|barra|molde|chapata|bocadillo|hogaza|tostada|baguette/i);
 if(frozenExtras.includes(i))assert(p.type==='label'&&p.photo&&p.front!==p.photo&&p.price>0,k);
 assert(sideHint(i,sides[i][1]).trim(),k);
 assert(Array.isArray(sidePresets[i]),k);
 for(const [label,q] of sidePresets[i]){
   assert(label&&q>0&&q<=500&&Number.isInteger(q*(p.bakery?2:1)),k+' · '+q);
 }
 assert.equal(equivalentSide(0,0,i),sides[i][1],k);
 assert(Number.isInteger(sides[i][1]*(p.bakery?2:1)),k);
 for(const g of [1,37,85,235,500])assert.equal(equivalentSide(i,g,i),g,k);
 assert.equal(equivalentSide(i,100,0),0,k);
 const compatible=recipes.find(r=>r.options.includes(i));
 assert(compatible,k);
 for(const [grams,g] of [[-7,1],[1,1],[500,500],[999,500]]){
   assert.deepEqual(engine.pairing(compatible,{side:i,grams}),{x:i,g},k);
 }
 const fallback=engine.pairing(compatible,{side:i});
 assert.equal(fallback.x,i);
 assert([sides[i][1],Math.round(sides[i][1])].includes(fallback.g),k);
 assert.deepEqual(engine.pairing(recipes[226],{side:i,grams:250}),{x:0,g:0},k);
}
assert.equal(equivalentSide(2,235,8),85);
assert.equal(equivalentSide(8,100,9),280);
assert.equal(equivalentSide(9,280,8),100);
assert.equal(servingSide(2,334,10),250);
assert.equal(servingSide(2,235,2),235);
for(const side of extras){
 const g=sides[side][1];
 assert.equal(servingSide(0,0,side),breads.includes(side)?Bread.nearest(sideProduct(side),g):g);
 if(ricePacks[side])assert.deepEqual(sidePresets[side].map(([,q])=>q),ricePacks[side]);
}
// Las verduras conservan su porción entre sí. Para los demás cambios se
// minimiza el error conjunto de energía e hidratos dentro de los límites.
for(const from of extras)for(const to of extras){
 for(const grams of [1,80,125,235,334,500]){
   const g=equivalentSide(from,grams,to),tag=shortSides[from]+' → '+shortSides[to];
   assert(Number.isInteger(g)&&g>0&&g<=500,tag);
   const serving=servingSide(from,grams,to),packs=ricePacks[to];
   if(packs&&from!==to){
     assert(packs.includes(serving),tag);
     assert.equal(Math.abs(serving-g),Math.min(...packs.map(w=>Math.abs(w-g))),tag);
   }else if(breads.includes(to)&&from!==to){
     assert.equal(serving,Bread.nearest(sideProduct(to),g),tag);
   }else assert.equal(serving,g,tag);
   if(from===to){assert.equal(g,grams,tag);continue}
   if(veg.includes(to)){assert.equal(g,veg.includes(from)?grams:200,tag);continue}
   const cap=tubers.includes(to)?300:500;
   assert(g<=cap,tag);
   const cost=n=>[2,4].reduce((v,k)=>v+(n*sides[to][k]/(grams*sides[from][k])-1)**2,0);
   if(g>1)assert(cost(g)<=cost(g-1)+1e-10,tag);
   if(g<cap)assert(cost(g)<=cost(g+1)+1e-10,tag);
 }
}
for(const r of recipes){
 assert.equal(new Set(r.options).size,r.options.length,r.name);
 assert(r.options.every(x=>x>0&&sides[x]),r.name);
 for(const x of [8,9,10])assert.equal(r.options.includes(x),r.options.includes(2),r.name);
 for(const x of breads)assert.equal(r.options.includes(x),r.options.includes(6),r.name);
 for(const x of frozenExtras)assert.equal(r.options.includes(x),r.options.includes(4),r.name+' · '+shortSides[x]);
 sides.forEach((s,x)=>{const a=portion(r,x,x?75:0);assert(a.every(n=>isFinite(n)))});
}
for(const i of [52,63,64])assert.deepEqual(recipes[i-1].options.slice().sort((a,b)=>a-b),breads);
for(const i of [61,62])assert.deepEqual(recipes[i-1].options.slice().sort((a,b)=>a-b),extras.filter(x=>x!==3&&x!==7));
const originalGoal=engine.db.goal;
engine.db.goal=[10000,500,2000,300];
for(const i of extras){
 const r=recipes.find(r=>r.options.includes(i));
 const {x,g}=engine.fit(r,i);
 assert.equal(x,i);
 const breadMax=breads.includes(i)?breadWeights(i).filter(q=>q<=150).at(-1):undefined;
 const cap=i===8?90:i===2?334:veg.includes(i)?300:rice.includes(i)||tubers.includes(i)?250:i===4?350:i===3?110:100;
 assert.equal(g,breadMax??cap,shortSides[i]);
 assert.deepEqual(engine.fit(recipes[226],i),{x:0,g:0});
}
engine.db.goal=originalGoal;
console.log('Ingredientes y',extras.length,'guarniciones verificados frente al catálogo.',recipes.filter(r=>r.storeReady).length,'platos con todas las referencias.');
const ids=list=>list.map(r=>r.id).sort((a,b)=>a-b);
const roner=recipes.filter(r=>r.roner);
const recent=recipes.filter(r=>r.recent&&!r.quick&&!r.roner),quickMains=recipes.filter(r=>r.quick);
const recentMains=[...recent,...quickMains,...roner],recentFreezable=recentMains.filter(r=>r.mode==='full');
assert.deepEqual(ids(engine.find({},'Rápidas')),Array.from({length:12},(_,i)=>518+i));
assert.deepEqual(ids(engine.find({coldPrep:true},'Rápidas')),[519,520,521]);
assert.deepEqual(ids(engine.find({},'Rápidas','full')),[523,527,529]);
for(const [time,n] of [[5,4],[10,8],[15,12]]){
 assert.equal(engine.find({time:String(time)},'Rápidas').length,n);
}
for(const r of quickMains){
 assert(r.storeReady&&r.steps.length===3&&r.ingredients.length<=5&&r.protein>=30&&r.fat<=15,r.name);
 assert(!r.options.length&&r.time<=15&&r.time>=5);
 assert.equal(!!(r.freeze&&r.finish),r.mode==='full');
}
// El catálogo comparte las recetas del menú, pero el generador de platos conserva su orden propio.
const {Diet}=engine,allRecipes=engine.find(),snacks=allRecipes.filter(r=>r.snack);
const findPlates=(...args)=>engine.find(...args).filter(r=>!r.snack&&!r.sauce&&!r.kids);
const photoIds=Array.from({length:221},(_,i)=>i<105?313+i:i<189?434+(i-105):530+(i-189));
assert.equal(allRecipes.length,755);
assert.equal(new Set(ids(allRecipes)).size,755);
// Comidas y cenas infantiles: mismo catálogo, compras y congelador, fuera del plan automático.
{
 const kids=engine.find({},'Infantil');
 const latest=engine.find({kidsNew:true},'Infantil');
 assert.deepEqual(ids(latest),Array.from({length:38},(_,i)=>664+i));
 assert.equal(engine.find({kidsNew:true},'Infantil','full').length,28);
 assert.equal(engine.find({kidsNew:true},'Infantil','parts').length,10);
 for(const [kidsType,count] of [['Carne',12],['Pescado',12]]){
  assert.equal(engine.find({kidsNew:true,kidsType},'Infantil').length,count);
 }
 const pastas=ids(engine.find({kidsNew:true,kidsType:'Pasta'},'Infantil'));
 assert(pastas.includes(700)&&pastas.includes(688)&&!pastas.includes(698));
 assert.deepEqual(ids(kids),Array.from({length:100},(_,i)=>602+i));
 for(const kidsMeal of ['comidas','cenas']){
  const rows=engine.find({kidsMeal},'Infantil');
  assert.equal(engine.find({kidsMeal,kidsNew:true},'Infantil').length,19);
  assert.equal(rows.length,50);
  assert(rows.every(r=>r.kids===kidsMeal));
  assert.deepEqual(ids(rows),ids(engine.find({},'Todas','','infantil '+kidsMeal)));
 }
 assert.deepEqual(ids(engine.find({},'Todas','','meal prep')),ids(kids));
 assert.equal(engine.find({},'Infantil','full').length,64);
 assert.equal(engine.find({},'Infantil','parts').length,36);
 assert.deepEqual(ids(engine.find({big:true},'Infantil')),ids(kids));
 for(const kidsType of ['Carne','Pescado','Arroz','Pasta','Rápidas','Legumbres']){
  const hits=engine.find({kidsType},'Infantil');
  assert(hits.length&&hits.length<100,kidsType);
  if(kidsType==='Rápidas')assert(hits.every(r=>r.time<=20));
 }
 for(const r of kids){
  assert(fs.existsSync('img/'+r.id+'.webp')&&r.steps.length>=3&&r.tip&&r.freeze&&r.finish,r.name);
  assert.equal(r.mode,r.base?'parts':'full');
  assert(!r.base||engine.porPartes[r.id][0]===r.base);
  assert(r.macro.every(v=>Number.isFinite(v)&&v>=0)&&r.kcal>0);
  assert(r.ingredients.every(([q,u,name])=>q>0&&engine.referenceFor(name)?.unit===u));
 }
 for(const n of [1,2,4,8,10,12]){
  const batch=engine.Agenda.needs(engine.by(620),n);
  assert.equal(batch.find(row=>row.name==='arroz largo en seco').q,n*30);
  assert.equal(batch.find(row=>row.name==='pechuga de pavo picada').q,n*55);
 }
 const prev=engine.Diet.stock();
 engine.db.ice.push({id:620,n:8,date:Date.now()},{id:649,n:10,date:Date.now()});
 assert.deepEqual(engine.Diet.stock(),prev);
 engine.db.ice.splice(-2);
 console.log('Infantil · 50 comidas y 50 cenas · 64 platos completos y 36 bases. Compra y stock verificados.');
}


assert.equal(Diet.snacks.length,221);
assert.deepEqual(ids(snacks),photoIds);
assert.deepEqual(ids(engine.find({},'Desayunos y meriendas')),photoIds);
assert.deepEqual(ids(engine.find({},'Comidas y cenas')),ids(recipes));
assert.deepEqual(counts(snacks),{fresh:154,cold:20,parts:17,full:30});
for(const mode of ['fresh','cold','parts','full']){
 assert.deepEqual(ids(engine.find({},'Todas',mode)),ids(allRecipes.filter(r=>r.mode===mode)),mode);
}
for(const r of snacks){
 const t=Diet.snacks[r.template],tag='#'+r.id+' '+r.name;
 assert.equal(r.snack,true,tag);
 assert(t&&t.id===r.template,tag);
 assert.equal(r.id,t.image??313+t.id,tag);
 assert.equal(r.name,t.title,tag);
 assert.equal(r.time,t.time,tag);
 assert.equal(r.mode,({H:'fresh',N:'cold',P:'parts',F:'full'})[t.kind[1]],tag);
 assert.equal(r.baseCarb,true,tag);
 assert.deepEqual(r.options,[],tag);
 const macro=Diet.values(Diet.breakfast(t.id));
 assertNutrients(r.macro,macro,tag);
 assert.deepEqual([r.kcal,r.protein,r.carbs,r.fat],Diet.round(macro),tag);
}
const fixedSnacks=engine.find({side:2,grams:125,plate:'fixed'},'Desayunos y meriendas');
assert.deepEqual(ids(fixedSnacks),photoIds);
assert(fixedSnacks.every(r=>!r.sideX));
assert.deepEqual(engine.find({plate:'flex'},'Desayunos y meriendas'),[]);
assert.deepEqual(ids(engine.find({protein:'25',time:'10'},'Desayunos y meriendas')),ids(snacks.filter(r=>r.protein>=25&&r.time<=10)));

// Las familias nuevas amplían las categorías anteriores, incluidos los bocadillos del recetario de platos.
const newSnacks=snacks.filter(r=>Diet.snacks[r.template].family);
assert.equal(newSnacks.length,104);
const flagged=allRecipes.filter(r=>r.crustaceanAlert);
assert.deepEqual(ids(flagged.filter(r=>r.crustaceanAlert==='contains')),[45,534,556]);
assert.deepEqual(ids(flagged.filter(r=>r.crustaceanAlert==='check')),[19,131,132,133,134,136,139,140,150]);
for(const r of flagged){
 assert(!engine.Agenda.allowed(r.id),r.name);
 assert.match(engine.card(r),/crustáceos/,r.name);
}
const sauceList=engine.find({},'Salsas');
const originalSauces=sauceList.filter(r=>r.id<=601),latestSauces=sauceList.filter(r=>r.id>=722);
assert.deepEqual(ids(sauceList),[...Array.from({length:32},(_,i)=>570+i),...Array.from({length:70},(_,i)=>702+i)]);
assert.equal(new Set(sauceList.map(r=>r.name)).size,102);
assert.deepEqual(ids(engine.find({},'Todas','','salsas')),ids(sauceList));
for(const term of ['tm6','thermomix'])assert.deepEqual(ids(engine.find({},'Todas','',term)),ids(sauceList));
assert.deepEqual(counts(originalSauces),{full:29,parts:3});
assert.deepEqual(counts(sauceList),{full:70,parts:22,fresh:10});
assert.deepEqual(ids(engine.find({sauceNew:true},'Salsas')),ids(latestSauces));
assert.deepEqual(ids(engine.find({market:true},'Salsas')),ids(sauceList.filter(r=>r.storeReady)));
for(const saucePair of ['carne','pescado','pollo','pavo','cerdo','ternera']){
 const match=r=>r.pairs.some(p=>saucePair==='carne'?p!=='pescado':p===saucePair);
 assert.deepEqual(ids(engine.find({saucePair},'Salsas')),ids(sauceList.filter(match)),saucePair);
 assert.deepEqual(ids(engine.find({},'Todas','','salsas para '+saucePair)),ids(sauceList.filter(match)),saucePair);
 assert.deepEqual(ids(engine.find({saucePair,sauceNew:true},'Salsas')),ids(latestSauces.filter(match)),saucePair);
}
for(const [group,term,n] of [['rapidas','rápidas',7],['fruta','con fruta',9],['cremosas','cremosas',17],['huerta','de la huerta',17],['ligeras','ligeras',17]]){
 const filtered=engine.find({sauce:group},'Salsas');
 assert.equal(filtered.filter(r=>r.id<=601).length,n,group);
 const matches=r=>group==='rapidas'?r.time<=20:group==='ligeras'?r.macro[0]<=50:r.tags.includes(group);
 assert.deepEqual(ids(filtered.filter(r=>r.id>=702)),ids(sauceList.filter(r=>r.id>=702&&matches(r))),group);
 assert.deepEqual(ids(engine.find({},'Todas','','salsas '+term)),ids(filtered));
}
assert(engine.find({},'Todas','','salsas para pollo').some(r=>r.id===570));
// Control del texto y de las referencias del catálogo. Las trazas dependen de la etiqueta de cada envase.
const crustaceans=/crust[aá]ce[oa]|gamb[ao]|langost|kril|cangrej|carabiner[oa]|n[eé]cora|bogavant|galera|camar[oó]n|cigala|centoll|buey de mar|percebe|marisc|bisque|fumet|caldo de pescado|shrimp|prawn|crab|lobster/i;
const tm6Program=/\b(\d+) (min|s) \/ (?:(\d+) °C \/ )?(?:giro inverso \/ )?vel\. (\d+)(?: a (\d+))?\./;
for(const r of sauceList){
 const label=r.id+' · '+r.name;
 assert(r.sauce&&r.active>0&&r.active<=r.time&&!r.options.length&&r.side&&r.finish&&r.freeze,label);
 assert.equal(r.latestSauce,r.id>=722,label);
 assert.equal(!!r.base,r.mode==='parts',label);
 assert(r.pairs.length&&r.pairs.every(p=>['pollo','pavo','cerdo','ternera','pescado'].includes(p)),label);
 assert(Array.isArray(r.tm6)&&r.tm6.length>=3,label);
 assert.deepEqual(r.steps,r.tm6,label);
 assert.doesNotMatch(JSON.stringify(r),crustaceans,label);
 let seconds=0,programs=0;
 for(const step of r.tm6){
  assert(typeof step==='string'&&step.trim(),label);
  assert.doesNotMatch(step,/\bturbo\b/i,label);
  if(!step.includes('vel.'))continue; // También hay acabados manuales, horno y sartén.
  assert.match(step,tm6Program,label+' · '+step);
  const [,duration,unit,temp,speed,end=speed]=step.match(tm6Program);
  assert(+duration>0&&+speed>=1&&+speed<=+end&&+end<=10,label);
  if(temp)assert(+temp<=120&&+end<=3,label);
  assert(engine.tm6Step(step).includes(+temp>=95?'Cestillo sobre la tapa':'Cubilete'),label+' · '+step);
  seconds+=duration*(unit==='min'?60:1);
  programs++;
 }
 assert(programs>=2&&seconds<=60*r.time,label);
 assert(r.macro[0]>0&&r.macro.every(v=>Number.isFinite(v)&&v>=0),label);
 if(r.id<=601)assert(r.storeReady&&r.lean&&r.macro[0]<100&&r.macro[3]<7,label);
 if(r.id>=722)assert(r.storeReady,label);
 assert.equal(engine.by(r.id),r);
 const macros=[0,0,0,0];
 let complete=true;
 for(const [q,u,k,...values] of r.ingredients){
  const p=referenceFor(k),ingredient=label+' · '+k;
  assert(p&&Number.isFinite(q)&&q>0,ingredient);
  assert.equal(p.unit,u,ingredient);
  assert.deepEqual(values,p.values,ingredient);
  assert.doesNotMatch(JSON.stringify(p),crustaceans,ingredient);
  complete&&=storeReady(p);
  p.values.forEach((v,i)=>macros[i]+=v*q/nutrientBase(p)/4);
 }
 assert.equal(r.storeReady,complete,label);
 assertNutrients(r.macro,macros,r.name);
 assert.deepEqual(engine.sauceServing(r,'',0,0).values,Diet.round(macros));
 for(const rice of [0,125,250]){
  const expected=macros.map((q,i)=>q+referenceFor('pechuga de pollo sin piel').values[i]*1.8+referenceFor('arroz blanco en vasito').values[i]*rice/100);
  assert.deepEqual(engine.sauceServing(r,'pollo',180,rice).values,Diet.round(expected));
 }
 assert(!order.includes(r)&&fs.statSync('img/'+r.id+'.webp').size>10000,r.name);
}
assert.match(engine.tm6Batch(engine.by(722),8),/2 tandas de 4/);
assert.match(engine.tm6Batch(engine.by(722),10),/2 tandas de 4 y otra de 2/);
assert.match(engine.tm6Batch(engine.by(722),12),/3 tandas de 4/);
const savedLots=engine.db.ice;
engine.db.ice=sauceList.map(r=>({id:r.id,n:2}));
assert.deepEqual(Object.keys(Diet.stock()),[]);
engine.db.ice=savedLots;
assert.equal(engine.libraryRecentCount,374);
const newFamilyIds=family=>ids(newSnacks.filter(r=>Diet.snacks[r.template].family===family));
const categories=[
 ['Roner',8,ids(roner)],
 ['Infantil',100,Array.from({length:100},(_,i)=>602+i)],
 ['Nuevas',374,ids([...recentMains,...newSnacks,...sauceList,...engine.find({},'Infantil')])],
 ['Rápidas',12,ids(quickMains)],
 ['Bocadillos',100,[37,38,39,40,41,318,323,326,333,363,367,376,380,395,403,436,437,442,443,444,...newFamilyIds('bocadillo')]],
 ['Tostadas francesas',13,[348,...newFamilyIds('francesa')]],
 ['Bizcochos',14,[347,392,...newFamilyIds('bizcocho')]]
];
const search=q=>ids(engine.find({},'Todas','',q));
assert.deepEqual(ids(roner),[562,563,564,565,566,567,568,569]);
for(const q of ['ronner','sous vide','al vacío','baja temperatura'])assert.deepEqual(search(q),ids(roner),q);
assert.deepEqual(ids(engine.find({roner:true})),ids(roner));
assert.deepEqual(ids(engine.find({roner:true,foods:['Pavo']})),[564,567]);
for(const r of roner){
 assert(r.storeReady&&r.mode==='full'&&!r.stew&&!r.winter&&r.lean&&r.protein>=40&&r.fat<=10,r.name);
 assert.equal(r.ingredients[0][0]/4,180);
 assert.match(r.steps[0],/3 cm/);
 assert.match(r.steps[1],/plancha/);
 assert.match(r.steps[2],/90 minutos.*65 °C/);
 assert.match(r.freeze,/hielo.*5 °C.*−18 °C/);
 assert.match(r.finish,/70 °C.*2 minutos/);
 assert.deepEqual(engine.fit(r),{x:10,g:250});
 for(const n of [4,8,10]){
   const rows=engine.Agenda.needs(r,n,10,250);
   assert.equal(rows[0].q,n*180);
   assert.equal(rows.at(-1).q,n*250);
 }
}
for(const alias of ['bocata','sándwich','sandwiches'])assert.deepEqual(search(alias),ids(engine.find({},'Bocadillos')),alias);
assert.deepEqual(search('french toast'),search('tostadas francesas'));
assert.deepEqual(ids(engine.find({sweet:true})),ids(engine.find({},'Dulces')));
assert.deepEqual(ids(engine.find({basic:true})),ids(engine.find({},'Mis básicos')));
assert.equal(engine.find({sweet:true}).length+engine.find({savory:true}).length,allRecipes.length);
assert.deepEqual(ids(engine.find({sweet:true,savory:true})),ids(allRecipes));
for(const [category,n,expected] of categories){
 assert.equal(expected.length,n,category);
 assert.deepEqual(ids(engine.find({},category)),expected,category);
 assert.deepEqual(search(category.toLowerCase()),expected,'Búsqueda de '+category);
}
assert.deepEqual(search('sin recientes'),ids(allRecipes.filter(r=>r.snack?!Diet.snacks[r.template].family:!r.recent)));
assert.deepEqual(search('tostadas francesas sin canela'),[348]);
assert.deepEqual(search('bizcochos con cacao sin plátano'),[485]);
assert.deepEqual(search('bocadillos con merluza'),[463,508,553]);
// Los bocadillos se montan directamente. La compra histórica conserva las cinco bases antiguas.
const sandwiches=engine.find({},'Bocadillos');
assert.deepEqual(counts(sandwiches),{fresh:sandwiches.length});
assert.deepEqual(ids(sandwiches.filter(r=>!r.snack&&r.parts)),[37,38,39,40,41]);
const newBocatas=sandwiches.filter(r=>r.id>=530);
assert.deepEqual(ids(newBocatas),Array.from({length:32},(_,i)=>530+i));
assert.deepEqual(ids(sandwiches.filter(r=>r.breadType==='chapata')),[446,459,494,509,530,532,534,536,538,540,...Array.from({length:20},(_,i)=>542+i)]);
const crystal=sandwiches.filter(r=>r.breadType==='chapata');
assert.deepEqual(search('bonarea'),ids(crystal));
for(const r of crystal){
 assert.deepEqual(Diet.breakfast(r.template).items[0],['BA-8171',120]);
 assert(!engine.satisfies(r,{market:true}));
}
assert.deepEqual(ids(sandwiches.filter(r=>r.breadType==='integral')),[455,511,531,533,535,537,539,541]);
for(const r of newBocatas){
 assert(!r.veg&&r.storeReady&&r.time<=15&&r.fat<=15&&r.protein>=27,r.name);
 assert.deepEqual(Diet.breakfast(r.template).items[0],r.breadType==='integral'?['8402001058868',115]:['BA-8171',120]);
}
const storageText=/congel|nevera|por partes|al momento|la víspera|conservar la textura|data-addice|data-jump|class="(?:mode |chill|nextday)|undefined/i;
for(const r of sandwiches){
 assert.doesNotMatch(engine.card(r),storageText,r.name);
 engine.recipe(r);
 const html=engine.document.getElementById('sheet').innerHTML;
 assert.match(html,/Preparación/,r.name);
 assert.doesNotMatch(html,storageText,r.name);
}
for(const [path,n] of [['nuevos',20],['rapidos',46],['calientes',45],['chapata',30],['integral',8]]){
 engine.reset('bocadillos/'+path);
 assert.equal(engine.document.getElementById('grid').innerHTML.match(/<article class="card">/g).length,n,path);
}
engine.reset('bocadillos/por-partes');
assert(engine.document.getElementById('methods').hidden);
assert(engine.document.querySelector('[data-extra="ice"]').hidden);
assert.equal(engine.document.getElementById('grid').innerHTML.match(/<article class="card">/g).length,sandwiches.length);
engine.reset();
assert(!engine.document.getElementById('methods').hidden);
assert(!engine.document.querySelector('[data-extra="ice"]').hidden);
assert.match(engine.card(recipes[30]),/Congela/);
console.log(allRecipes.length,'recetas en el buscador, con',snacks.length,'desayunos y meriendas.');

const objective={foods:['Carne o pescado'],fat:'12',protein:'35',lean:true};
assert.deepEqual(ids(recent), Array.from({length:48},(_,i)=>265+i));
assert.deepEqual(counts(recent),{full:48});assert.equal(recentCount,recentMains.length);
assert.deepEqual(ids(engine.find({},'Invierno')),ids(winter));
assert.deepEqual(ids(findPlates({},'Todas','','invierno')),ids(winter));
assert.deepEqual(ids(findPlates({},'Nuevas')),ids(recentMains));
assert.deepEqual(ids(findPlates({},'Todas','','nuevas')),ids(recentMains));
assert.equal(findPlates({},'Todas','','-nuevas').length,264);
assert.deepEqual(ids(findPlates({},'Todas','','sin recientes')),ids(recipes.filter(r=>!r.recent)));
const previous=recipes.slice(232,264);
assert(previous.every(r=>r.stew&&r.mode==='full'&&!r.recent));
const objectiveMatch=(r,f=objective)=>r.protein>=+f.protein&&r.fat<=+f.fat;
const prevLimit={...objective,fat:'10'};
assert.deepEqual(ids(engine.find(prevLimit,'Guisos','full').filter(r=>r.id>=233&&r.id<=264)),ids(previous.filter(r=>objectiveMatch(r,prevLimit))));
console.log('Fuera de los antiguos objetivos de su edición',ids(previous.filter(r=>!objectiveMatch(r,prevLimit))),ids(recentFreezable.filter(r=>!objectiveMatch(r))));
assert.equal(previous.filter(r=>r.families.includes('Pescado')).length,9);
assert.deepEqual(ids(findPlates()),ids(recipes));
assert.deepEqual(ids(findPlates({market:true})),ids(recipes.filter(r=>r.storeReady)));
assert.deepEqual(ids(findPlates({market:true,...objective},'Nuevas','full')),ids(recentFreezable.filter(r=>r.storeReady&&objectiveMatch(r))));
assert.deepEqual(ids(engine.find({},'Guisos')),ids(guisos));
for(const [mode,count] of Object.entries({full:283,parts:23,cold:12,fresh:14}))assert.equal(findPlates({},'Todas',mode).length,count);
assert.equal(engine.find({},'Guisos','full').length,257);
assert.deepEqual(ids(findPlates(objective,'Nuevas','full')),ids(recentFreezable.filter(r=>objectiveMatch(r))));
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
 Pescado:[...fish,523,529],Merluza:[289,292,295,296,299,529],Abadejo:[291,297],Pescadilla:[294,298],Bacalao:[290,293,300],
 Pollo:[265,266,267,268,269,270,277,279,280,281,283,285,287,562,563,565,566,568,569],Pavo:[271,272,273,274,275,276,278,282,284,286,288,564,567],
 Ternera:[301,302,305,306,308,309,311],Cerdo:[303,304,307,310],Cordero:[312],
 Lentejas:[277,278,279,280,292,295,312,527],Garbanzos:[281,282,283,284,290,306,523],Alubias:[285,286,287,288,298,300,302,304,305,529]
};
for(const [food,expected] of Object.entries(families)){
 assert.deepEqual(ids(findPlates({foods:[food]},'Nuevas','full')),expected,food);
}
assert.deepEqual(ids(findPlates({fav:true},'Nuevas')),[266,289]);
assert.deepEqual(ids(findPlates({ice:true},'Nuevas')),[289]);
assert.deepEqual(ids(findPlates({veg:true},'Nuevas')),[]);
assert.deepEqual(ids(findPlates({inc:['Merluza','Lentejas']},'Nuevas')),[292,295]);
assert.deepEqual(ids(findPlates({foods:['Merluza'],exc:['Lentejas']},'Nuevas')),[289,296,299,529]);
assert.deepEqual(ids(findPlates({},'Nuevas','full','merluza sin lentejas')),[289,296,299,529]);
assert.deepEqual(ids(findPlates({},'Nuevas','full','abadejo con tomate')),[291]);
assert.deepEqual(ids(findPlates({},'Nuevas','full','merluza con puerro')),[289,295]);
assert.deepEqual(ids(findPlates({inc:['Calabaza']},'Nuevas')),[266,293,304]);
assert(!findPlates({exc:['Calabaza']},'Nuevas').some(r=>r.id===266));
assert.deepEqual(ids(findPlates({side:7,plate:'flex'},'Nuevas')),[276,298,304]);
assert.deepEqual(ids(findPlates({side:3,plate:'flex'},'Nuevas')),[266,267,270,272,273,289,291,305,564,569]);
assert.equal(preferred[305],3);
for(const i of [276,298,304])assert.equal(preferred[i],7);
const quick=findPlates({time:'30',active:'15'},'Nuevas','full');
assert.deepEqual(ids(quick),ids(recentFreezable.filter(r=>r.time<=30&&r.active<=15)));
assert.deepEqual(ids(quick),[272,275,285,297,523,527,529]);
const lowFat=findPlates({fat:'10'},'Nuevas','full');
assert.deepEqual(ids(lowFat),ids(recentFreezable.filter(r=>r.fat<=10)));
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
const prep=findPlates({plate:'fixed'}), accepts=findPlates({plate:'flex'});
assert.equal(prep.length+accepts.length,332);
assert(prep.every(r=>!r.options.length&&preferred[r.id]===0));
assert(accepts.every(r=>r.options.includes(preferred[r.id])));
assert(pies.every(r=>r.baseCarb));
assert([31,37,43,47,49,53,54,55,60,65,66,67,69,72,221,222,223,227,228,229,231].every(id=>engine.by(id).baseCarb));
assert.deepEqual(recipes[9].options,[3]);
assert.deepEqual(recipes[25].options,[3]);
const baseline=recipes.map(r=>[r.kcal,r.protein,r.carbs,r.fat]);
for(const side of [0,...extras]){
 for(const grams of [1,125,200,500]){
  const settings={side,grams};
  const items=findPlates(settings);
  assert.equal(items.length,332);
  for(const item of items){
    const base=engine.by(item.id),active=base.options.includes(side);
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
    assert.deepEqual(ids(findPlates({...settings,...f})),ids(items.filter(fn)));
  }
  assert.deepEqual(ids(findPlates({...settings,plate:'flex'})),ids(items.filter(r=>side?r.options.includes(side):!r.baseCarb)));
 }
}
assert.deepEqual(recipes.map(r=>[r.kcal,r.protein,r.carbs,r.fat]),baseline);
assert.equal(engine.find({side:2,grams:125},'Pasteles').length,12);
assert.equal(engine.find({side:2,grams:125,plate:'flex'},'Pasteles').length,0);
for(const side of rice)assert(!engine.find({side,grams:125,exc:['arroz']}).some(r=>r.sideX),shortSides[side]);
for(const id of [11,227]){
 const r=engine.by(id);
 console.log(r.name,'· base',r.carbs,'· arroz 125 g',engine.compareDish(r,{side:2,grams:125}).carbs,'· patata 200 g',engine.compareDish(r,{side:4,grams:200}).carbs);
}
console.log('Platos que se sirven tal cual',prep.length,'· admiten guarnición',accepts.length);
// Ejercita los manejadores de la lista y de la receta, no solo el conversor.
const input=id=>engine.document.getElementById(id);
const chooser=input('compareSide'),amount=input('compareGrams');
assert.deepEqual(choiceIds(chooser.innerHTML),[0,...extras]);
chooser.value='2';chooser.onchange();
amount.value='235';amount.onchange();
chooser.value='8';chooser.onchange();
assert.equal(+amount.value,85);
for(const side of [17,9,10,6,12,2]){
 chooser.value=String(side);chooser.onchange();
 assert.equal(+amount.value,servingSide(2,235,side));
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
for(const side of [17,9,10,6,12,2]){
 changeSide(side);
 assert.equal(+gramsField.value,servingSide(2,235,side));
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
