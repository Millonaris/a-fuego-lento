const fs=require('node:fs'),assert=require('node:assert/strict');
const {loadKitchen,checkEntrypoint,assertNutrients,sideIds,ricePacks}=require('./validar.cjs');
const api=loadKitchen();
const {db,Diet:D,ProductCard,document,menuFoods,foodsMarket:foods,recipes,sides,shortSides,shoppingPairs:pairs,referenceFor,storeReady,
       nutrientBase,foodIndex,ingredientEstimates,legacyProducts,snackBook,sideTypes,sidePresets,sideHint,Bread}=api;
const week=[0,1,2,3,4,5,6];
const extras=sideIds(sides);
function verifyRicePack(m){
 if(ricePacks[m.x])assert(ricePacks[m.x].includes(m.g),shortSides[m.x]+' · '+m.g+' g');
}
const breadWeights=new Map(foods.map(p=>[p.code,Bread.weights(p)]).filter(([,weights])=>weights.length));
const sideBread=x=>sideTypes[x]==='bread'?breadWeights.get(pairs[shortSides[x]])?.filter(q=>q<=150):undefined;
function verifyBread(m){
 const choices=sideBread(m.x);
 if(choices)assert(choices.includes(m.g),shortSides[m.x]+' · '+m.g+' g');
 for(const [code,q] of m.items){
   const weights=breadWeights.get(code);
   if(weights)assert(weights.includes(q),foodIndex.get(code).name+' · '+q+' g en '+(m.title||m.id));
 }
}
const linked=recipes.filter(r=>r.ingredients.some(([,u,k])=>D.foods.get(pairs[k])?.unit===u));
const ready=recipes.filter(r=>r.storeReady);
const frontCount=foods.filter(p=>p.front).length;
console.log('Productos',foods.length,'Precios',foods.filter(p=>p.price).length,'Fotos',frontCount,'Recetas con alguna referencia',linked.length,'· completas',ready.length);
assert.equal(linked.length,recipes.length);
assert(ready.length>0&&ready.length<recipes.length);
assert.equal(D.foods.size,foods.length);
assert.equal(foodIndex.size,foods.length);
assert(foods.length>=760&&frontCount>=760);
function checkImage(src,name){
 if(!src.startsWith('https://')){
   assert(!src.startsWith('/')&&!src.includes('..')&&fs.statSync(src).size>500,'Foto local inválida en '+name);
   return;
 }
 const url=new URL(src);
 assert(/\.(jpe?g|png|webp)$/i.test(url.pathname),'Enlace a foto inválido en '+name);
 assert(['images.bonarea.com','prod-mercadona.imgix.net','images.openfoodfacts.org','cdn.idealo.com'].includes(url.hostname),'Origen no identificado en '+name);
}
function proportions(p,q){
 const base=['g','ml'].includes(p.unit)?100:1;
 return p.values.map(n=>q*n/base);
}
function add(a,b){return a.map((n,i)=>n+b[i])}
const itemTotals=items=>items.reduce((tot,[c,q])=>add(tot,proportions(foodIndex.get(c),q)),[0,0,0,0]);
const measuredTypes=new Set(),measuredUnits=new Set();
for(const p of foods){
 assert.equal(foodIndex.get(p.code),p);
 assert.equal(D.foods.get(p.code),p);
 assert(['ud','ml','g','cdita','cda'].includes(p.unit),p.name);
 assert(['label','off','base','secondary','fitia','mix'].includes(p.type),p.name);
 measuredTypes.add(p.type);measuredUnits.add(p.unit);
 assert(!/cusc[uú]s|couscous|hummus/i.test(p.name));
 assert.equal(p.values.length,4);assert(p.values.every(v=>Number.isFinite(v)&&v>=0));
 const base=['g','ml'].includes(p.unit)?100:1;
 assert.equal(nutrientBase(p),base);
 assertNutrients(D.values({items:[[p.code,base]]}),p.values,p.name);
 const sample=base===100?35:p.unit==='ud'?2:0.5;
 assertNutrients(D.values({items:[[p.code,sample]]}),proportions(p,sample),p.name);
 if(p.price!=null)assert(p.size>0&&p.price>0&&p.link&&!p.noPack,p.name);
 if(!['base','fitia'].includes(p.type))assert(/^https:\/\//.test(p.source),p.name);
 if(p.type==='off')assert(/openfoodfacts\.org\//.test(p.source),p.name);
 if(p.type==='mix')assert(p.note&&p.unit==='ml'&&p.size>0&&p.photo&&p.link,p.name);
 if(p.link){
   if(p.code==='BA-8171'){
     assert.equal(p.link,'https://www.bonarea-online.com/online/producto/pan-de-cristal-para-tostar/13_8171');
     assert.equal(p.store,'bonÀrea');
     assert.deepEqual(Bread.automatic(p),[120]);
     assertNutrients(proportions(p,120),[326.4,9.6,62.4,4.32],'Barra de cristal de bonÀrea');
   }else assert(/^https:\/\/tienda\.mercadona\.es\/product\/\d+(?:\.\d+)?\//.test(p.link),p.name);
   assert(p.front&&storeReady(p),p.name);
 }
 if(p.photo)checkImage(p.photo,p.name);
 if(p.front)checkImage(p.front,p.name);
 if(p.front?.includes('openfoodfacts.org')||p.type==='fitia')assert(/^https:\/\//.test(p.frontCredit),p.name);
 if(!p.front)assert(p.type==='off'&&!p.link&&!storeReady(p),p.name);
}
for(const type of ['label','off','base','secondary','fitia','mix'])assert(measuredTypes.has(type));
for(const u of ['g','ml','ud','cdita'])assert(measuredUnits.has(u));
for(const [old,c] of Object.entries(legacyProducts)){
 assert(!foodIndex.has(old)&&foodIndex.has(c),'Migración inválida de '+old);
}
for(const c of Object.values(menuFoods))assert(foodIndex.has(c),'Producto obsoleto del menú '+c);
const milk='8480000103635',yogurt='8402001012051',kebab='8480000137784';
const retiredSnacks=new Set(['8480000212566','8480000109224','8402001019067']);
assert.equal(menuFoods.milk,milk);
assert.equal(menuFoods.yogurt,yogurt);
assert.deepEqual(foodIndex.get(milk).values,[34,3.1,4.7,0.3]);
assert.deepEqual(foodIndex.get(yogurt).values,[60,5.8,4.7,2]);
assert.equal(foodIndex.get(milk).unit,'ml');
assert.equal(foodIndex.get(yogurt).unit,'g');
function checkSnackItems(items){
 for(const [code] of items){
   assert(!retiredSnacks.has(code)&&code!==kebab,code);
   const product=foodIndex.get(code);
   if(/^leche\b/i.test(product.name))assert.equal(code,milk,product.name);
   if(/^yogur\b/i.test(product.name))assert.equal(code,yogurt,product.name);
 }
}
for(const [code,ref] of Object.entries(ingredientEstimates)){
 assert(!foodIndex.has(code)&&code===ref.code);
 assert(['water','pending'].includes(ref.type)&&storeReady(ref)===(ref.type==='water'),ref.name);
 if(ref.type==='water')assert.deepEqual(ref.values,[0,0,0,0]);
}
const peanut=referenceFor('crema de cacahuete 100 %');
assert.equal(peanut,foodIndex.get(menuFoods.peanut));
assert.equal(peanut.code,'8480000168832');
assert.equal(peanut.type,'label');
assert.equal(peanut.unit,'g');
assert.equal(peanut.size,500);
assert(peanut.link.includes('/16883/')&&peanut.front&&peanut.photo&&peanut.front!==peanut.photo);
assert.deepEqual(peanut.values,[608,30,12,47]);
const portion35=D.values({items:[[peanut.code,35]]});
assertNutrients(portion35,[212.8,10.5,4.2,16.45],peanut.name);
assert.deepEqual(D.round(portion35),[213,10.5,4.2,16.5]);
// La ficha muestra dos columnas, la dosis elegida y la base de la etiqueta.
const escAttr=s=>s.replaceAll('&','&amp;');
const info=document.getElementById('productPeek');
for(const p of [...foods,...Object.values(ingredientEstimates)]){
 const base=nutrientBase(p),sample=base===100?35:p.unit==='ud'?2:0.5;
 const button=ProductCard.button(p,sample);
 assert(button.includes('data-info="'+p.code+'"')&&button.includes('data-amount="'+sample+'"'),p.name);
 ProductCard.open(p,sample);
 assert(info.open,p.name);
 const html=info.innerHTML;
 if(p.front&&p.front!==p.photo)assert(html.includes('src="'+escAttr(p.front)+'"'),p.name);
 else assert(!html.includes('<img'),p.name);
 if(p.photo){
   assert(html.includes('href="'+escAttr(p.photo)+'"'),p.name);
   assert(!html.includes('src="'+escAttr(p.photo)+'"'),p.name);
 }
 assert(html.includes('Por '+base+' '+p.unit),p.name);
 const cells=[...html.matchAll(/<td>([^<]+)<\/td>/g)].map(m=>m[1]);
 const display=(n,i)=>n.toLocaleString('es-ES',{maximumFractionDigits:i?2:1,useGrouping:'always'})+(i?' g':' kcal');
 const scaled=proportions(p,sample);
 assert.deepEqual(cells,p.values.flatMap((v,i)=>[display(v,i),display(scaled[i],i)]),p.name);
}
ProductCard.open(peanut,35);
for(const t of ['Por 100 g','35 g','212,8 kcal','10,5 g','4,2 g','16,45 g','href="'+escAttr(peanut.link)+'"'])assert(info.innerHTML.includes(t),t);
info.close();
console.log('Crema de cacahuete 35 g',D.round(portion35),'· formato, foto frontal, etiqueta y valores verificados.');
for(const r of recipes){
 const p=D.plate(r.id);
 assert(!p.x||r.options.includes(p.x));
 verifyRicePack(p);
 verifyBread(p);
 if(r.pie)assert.equal(p.x,0);
 const total=r.ingredients.reduce((v,[q,u,n])=>add(v,proportions(referenceFor(n),q/4)),[0,0,0,0]);
 assertNutrients(D.values({id:r.id}),total,r.name);
 for(const x of r.options){
   const ref=referenceFor(shortSides[x]);
   assert.deepEqual(ref.values,sides[x].slice(2,6));
   assertNutrients(D.values({id:r.id,x,g:125}),add(total,proportions(ref,125)),r.name+' con '+shortSides[x]);
 }
}
const st=D.state();
const blankWeek=()=>week.map(()=>[null,null,null,null]);
st.week=blankWeek();
st.week[0][0]={items:[[peanut.code,35],[peanut.code,475]]};
const peanutBasket=D.shopping([0]);
assert.equal(peanutBasket.rows.length,1);
assert.equal(peanutBasket.rows[0].q,510);
assert.equal(peanutBasket.rows[0].packs,2);
assert.equal(peanutBasket.price,2*peanut.price);
const sourceCode=x=>pairs[shortSides[x]];
const roll=referenceFor(shortSides[12]),rollCode=roll.code;
const roll90=[211.5,8.28,38.7,1.35];
assertNutrients(D.values({items:[[rollCode,90]]}),roll90,'Dos panecillos integrales');
assertNutrients(D.values({id:11,x:12,g:90}),add(recipes[10].macro,roll90),'Guarnición de dos panecillos');
ProductCard.open(roll,90);
for(const t of ['90 g','211,5 kcal','8,28 g','38,7 g','1,35 g'])assert(info.innerHTML.includes(t),t);
info.close();
const chicken=[
 [kebab,13778,300,[211,21.2,1,14],true],
 ['8480000868206',86820,300,[73,8.9,7.3,0.6],true],
 ['8402001043260',19996,240,[166,22,12,3.6],true],
 ['8480000566522',56652,140,[107,23.4,0.6,1.2],false],
 ['8480000566614',56661,140,[107,23.4,0.6,1.2],false]
];
for(const [code,id,size,v,frozen] of chicken){
 const product=foodIndex.get(code);
 assert(product&&product.link.includes('/product/'+id+'/'),code);
 assert.equal(product.type,'label',code);
 assert.equal(product.unit,'g',code);
 assert.equal(product.size,size,code);
 assert.equal(!!product.frozen,frozen,code);
 assert.deepEqual(product.values,v,code);
 assert(product.front&&product.photo&&product.price>0&&!product.onlyRecipe,code);
 st.week[0]=[null,{items:[[code,size]]},null,null];
 const basket=D.shopping([0]);
 assert.equal(basket.rows.length,1);
 const row=basket.rows[0];
 assert.deepEqual([row.code,row.q,row.packs,basket.price],[code,size,1,product.price],code);
}
assert(!extras.some(x=>sourceCode(x)===kebab));
assert(!recipes.some(r=>r.ingredients.some(([,u,key])=>pairs[key]===kebab)));
assert(!Object.values(menuFoods).includes(kebab));
assertNutrients(D.values({items:[[kebab,150]]}),[316.5,31.8,1.5,21],'Kebab · media bolsa');
assert.match(foodIndex.get(kebab).note,/menos de 1 g|<\s?1 g/i);
console.log('Kebab como producto manual y cuatro alternativas con su etiqueta, foto y envase.');
for(const side of extras){
 const buy=side===9?8:side,g=side===9?280:125;
 const r=recipes.find(r=>r.options.includes(side)&&!r.ingredients.some(([,u,k])=>pairs[k]===sourceCode(buy)));
 const m={id:r.id,x:side,g,items:[]};
 st.week[0]=[null,m,null,null];
 const {rows}=D.shopping([0]);
 const row=rows.find(row=>row.code===sourceCode(buy));
 assert(row&&row.unit==='g'&&Math.abs(row.q-(side===9?100:g))<1e-8,shortSides[side]);
 assert(!rows.some(row=>row.code===sourceCode(9)));
 assert.equal(m.g,g);assert.equal(m.x,side);
 assertNutrients(D.values(m),add(r.macro,proportions(referenceFor(shortSides[side]),g)),shortSides[side]);
 // Al fijar las tres tomas restantes, el ajuste solo puede modificar la guarnición.
 const goal=db.goal;
 function adjusted(target){
   db.goal=target;
   const day=[D.breakfast(105),{...m,g:ricePacks[side]?235:100},D.breakfast(106),D.plate(227)];
   for(const i of [0,2,3])day[i].lock=true;
   const score=D.adjust(day,false);
   assert(Number.isFinite(score));
   verifyRicePack(day[1]);
   verifyBread(day[1]);
   return day[1].g;
 }
 const low=adjusted([1,1,1,1]),high=adjusted([10000,500,2000,300]);
 const weights=sideBread(side);
 if(ricePacks[side]||weights)for(const carbs of [180,230,285,340,380])adjusted([2800,180,carbs,80]);
 db.goal=goal;
 const bounds=weights?[weights[0],weights.at(-1)]:sideTypes[side]==='veg'?[100,300]:sideTypes[side]==='tubers'?[75,250]:
   side===8?[25,100]:side===9?[65,280]:side===4?[100,350]:side===7?[30,100]:ricePacks[side]??[30,110];
 assert.deepEqual([low,high],bounds,shortSides[side]);
}
// El arroz en casa comparte el paquete de arroz largo. No duplica el coste,
// no redondea raciones antes de sumar y se sigue comprando con guiso congelado.
const dry=referenceFor(shortSides[8]),cooked=referenceFor(shortSides[9]);
assert.equal(dry.size,1000);assert(dry.price>0);
assert.notEqual(cooked.code,dry.code);
const serving=(x,g)=>({id:11,x,g,items:[]});
// Dos bocadillos de cristal suman dos barras, sin mezclar el pan de Mercadona.
st.week=blankWeek();
const crystalSnacks=D.snacks.filter(s=>s.parts?.[0][0]==='BA-8171');
assert.equal(crystalSnacks.length,30);
st.week[0][0]=D.breakfast(crystalSnacks[0].id);
st.week[1][2]=D.breakfast(crystalSnacks.at(-1).id);
const crystalBread=D.shopping([0,1]).rows.find(r=>r.code==='BA-8171');
assert.deepEqual([crystalBread.q,crystalBread.packs,crystalBread.breadLabel],[240,2,'2 barras']);
// Una bolsa de panecillos contiene once piezas. El mismo código de compra
// debe agrupar la guarnición del plato y el pan tomado en el desayuno.
st.week=blankWeek();
st.week[0]=[{items:[[rollCode,90]]},serving(12,135),null,serving(12,135)];
st.week[1][1]=serving(12,135);
for(const [units,packs] of [[11,1],[12,2]]){
 if(units===12)st.week[1][2]={items:[[rollCode,45]]};
 const rows=D.shopping([0,1]).rows.filter(row=>row.code===rollCode);
 assert.equal(rows.length,1);
 assert.deepEqual([rows[0].q,rows[0].packs,rows[0].cost],[units*45,packs,packs*roll.price]);
 assert.equal(rows[0].breadLabel,units+' panecillos');
}
st.week=blankWeek();
st.week[0]=[0,1,2,3].map(()=>({items:[[menuFoods.bread,116]]}));
const slices=D.shopping([0]).rows[0];
assert.equal(slices.packs,1);
assert.equal(slices.breadLabel,'16 rebanadas');
st.week=blankWeek();
// El editor actualiza el borrador y la cámara de la ficha antes de guardar.
const click=(ui,v)=>document.clickAction(ui,v),field=id=>document.getElementById(id);
click('day','0');
st.week[0]=[null,serving(2,235),null,null];
click('edit','1');
const change=x=>{const el=field('pSide');el.value=String(x);el.onchange()};
const details=field('pSideDetails');
const camera=details.querySelector('[data-info]');
const apply=field('editMeal').querySelector('[data-ui="applyMeal"]');
assert.equal(+camera.dataset.amount,235);
// Los estantes ofrecen las mismas guarniciones compatibles que el selector.
const shelfButtons=field('editMeal').querySelectorAll('[data-shelf]'),grid=field('shelfGrid');
assert.deepEqual(shelfButtons.map(b=>b.dataset.shelf).sort(),['bakery','frozen']);
for(const tab of shelfButtons){
 tab.onclick();
 const bread=tab.dataset.shelf==='bakery';
 const expected=recipes[10].options.filter(x=>bread?referenceFor(shortSides[x]).bakery:['veg','tubers'].includes(sideTypes[x]));
 assert.equal(expected.length,bread?16:17);
 assert.deepEqual([...grid.innerHTML.matchAll(/data-pick-side="(\d+)"/g)].map(m=>+m[1]),expected);
 for(const x of expected){
   const p=referenceFor(shortSides[x]);
   assert(grid.innerHTML.includes('src="'+escAttr(p.front)+'"'),p.name);
   const kcal=Math.round(p.values[0]*(bread?p.unitWeight:100)/100).toLocaleString('es-ES',{useGrouping:'always'});
   assert(grid.innerHTML.includes(kcal+' kcal'),p.name);
 }
 const pickSide=String(expected[0]);
 grid.onclick({target:{closest:()=>({dataset:{pickSide}})}});
 assert(grid.hidden);
 assert(details.innerHTML.includes('data-info="'+sourceCode(+pickSide)+'"'));
}
change(8);assert.equal(+camera.dataset.amount,85);
assert(details.innerHTML.includes('data-info="'+dry.code+'"'));
change(6);assert(details.innerHTML.includes('data-weight="29"'));
change(2);assert.equal(+camera.dataset.amount,235);
change(10);assert(details.innerHTML.includes('data-weight="125"'));
for(const x of extras.filter(x=>recipes[10].options.includes(x))){
 change(x);
 const p=referenceFor(shortSides[x]),g=api.servingSide(2,235,x);
 assert.equal(+camera.dataset.amount,g,p.name);
 assert(details.innerHTML.includes('data-info="'+p.code+'"'),p.name);
 assert(details.innerHTML.includes('step="'+(p.bakery?'0.5':'1')+'"'),p.name);
 assert.equal(field('sideHelp').textContent,sideHint(x,g),p.name);
 const options=details.querySelectorAll('[data-weight]');
 assert.deepEqual(options.map(b=>+b.dataset.weight),sidePresets[x].map(([,n])=>n),p.name);
}
assert.deepEqual(st.week[0][1],serving(2,235));
click('cancelEdit');
assert.deepEqual(st.week[0][1],serving(2,235));
// El cambio de arroz no puede alterar las dos tomas fijadas. La única libre
// debe ajustarse antes de guardar y coincidir con la vista previa.
st.week[0]=[{...D.breakfast(105),lock:true},serving(2,235),D.breakfast(106),{id:10,x:3,g:67,items:[],lock:true}];
const beforeRice=structuredClone(st.week[0]);
click('edit','1');
const q=field('pSideQ');
q.validity={valid:true};
details.querySelectorAll('[data-weight]').find(b=>+b.dataset.weight===334).onclick();
assert.equal(+camera.dataset.amount,334);
change(10);assert.equal(+camera.dataset.amount,250);
assert(details.innerHTML.includes('data-info="'+sourceCode(10)+'"'));
assert.deepEqual(st.week[0],beforeRice);
const expectedDay=structuredClone(beforeRice);
expectedDay[1]={...serving(10,250),lock:true};
const beforeScore=D.score(D.sum(expectedDay));
D.adjust(expectedDay);
assert(D.score(D.sum(expectedDay))<beforeScore);
assert.notDeepEqual(expectedDay[2],beforeRice[2]);
const previewKcal=D.round(D.sum(expectedDay))[0].toLocaleString('es-ES',{useGrouping:'always'});
assert(field('pDayPreview').innerHTML.includes(previewKcal+' kcal'));
click('applyMeal');
assert.deepEqual(st.week[0],expectedDay);
for(const i of [0,3])assert.deepEqual(st.week[0][i],beforeRice[i]);
assert.deepEqual(st.week[0][1],{...serving(10,250),lock:true});
const riceBasket=D.shopping([0]).rows;
assert(!riceBasket.some(r=>r.code===sourceCode(2)));
assert(riceBasket.some(r=>r.code===sourceCode(10)&&r.q===250&&r.packs===1));
st.week[0]=[null,serving(10,250),null,null];
click('edit','1');change(9);
q.validity={valid:false};q.value='501';q.oninput();
assert(apply.disabled&&camera.disabled);
q.validity={valid:true};q.value='280';q.oninput();
assert(!apply.disabled&&!camera.disabled);
assert.equal(+camera.dataset.amount,280);
assert(field('sideHelp').textContent.includes('100 g'));
change(8);assert.equal(+camera.dataset.amount,100);
change(9);assert.equal(+camera.dataset.amount,280);
click('applyMeal');
assert.deepEqual(st.week[0][1],{...serving(9,280),lock:true});
for(const [side,g] of [[26,82.5],[30,62.5],[12,45],[12,90],[12,135]]){
 st.week[0][1]=serving(0,0);
 click('edit','1');change(side);
 const button=details.querySelectorAll('[data-weight]').find(b=>+b.dataset.weight===g);
 assert(button&&typeof button.onclick==='function',shortSides[side]);
 q.validity={valid:true};button.onclick();
 assert.equal(+camera.dataset.amount,g);
 assert(!apply.disabled);
 click('applyMeal');
 assert.deepEqual(st.week[0][1],{...serving(side,g),lock:true});
 const p=referenceFor(shortSides[side]);
 const row=D.shopping([0]).rows.find(r=>r.code===p.code);
 assert(row&&row.q===g&&row.packs===1,p.name);
 assertNutrients(D.values(st.week[0][1]),add(recipes[10].macro,proportions(p,g)),p.name);
}
// Si la persona escribe 105 g en vez de pulsar «2 panecillos», el ajuste
// puede variar las otras comidas, pero conserva esa cantidad hasta desfijarla.
const customSnack=D.breakfast(107);
customSnack.items.find(([code])=>code===rollCode)[1]=120;
customSnack.lock=true;
st.week[0]=[customSnack,serving(12,90),D.breakfast(106),D.plate(227)];
click('edit','1');
q.validity={valid:true};q.value='105';q.oninput();
assert.equal(+camera.dataset.amount,105);
change(12);assert.equal(+camera.dataset.amount,105);
click('applyMeal');
const savedRolls=structuredClone(st.week[0].slice(0,2));
assert.deepEqual(savedRolls[1],{...serving(12,105),lock:true});
assert.equal(savedRolls[0].items.find(([code])=>code===rollCode)[1],120);
D.adjust(st.week[0]);
assert.deepEqual(st.week[0].slice(0,2),savedRolls);
assert.deepEqual(D.replaceMeal(st.week[0],2,108).slice(0,2),savedRolls);
D.generate([0]);
assert.deepEqual(st.week[0].slice(0,2),savedRolls);
console.log('Panecillos de 45 g. Dos y tres unidades, compra de 11 o 12 piezas y pesos manuales fijados comprobados.');
console.log('Edición de guarnición, cantidades, foto, cancelar y guardar comprobados.');
st.week=blankWeek();st.frozen=true;db.ice=[{id:11,n:14}];
// La etiqueta del arroz congelado declara 1 kg y seis bolsitas de unos
// 167 g. Los dos gramos de redondeo no requieren comprar otro paquete.
const frozenRice=referenceFor(shortSides[2]);
assert.equal(frozenRice.size,1000);
for(let d=0;d<3;d++)st.week[d][1]=serving(2,334);
for(const [extra,packages] of [[0,1],[167,2]]){
 if(extra)st.week[3][1]=serving(2,extra);
 const basket=D.shopping(week);
 assert.equal(basket.rows.length,1);
 const row=basket.rows[0];
 assert.equal(row.code,frozenRice.code);
 assert.equal(row.packs,packages,'Bolsitas de arroz congelado · '+(6+extra/167));
 assert.equal(basket.price,packages*frozenRice.price);
}
st.week=blankWeek();
st.week[0]=[null,serving(9,280),null,serving(8,100)];
st.week[1]=[null,serving(9,235),null,serving(9,45)];
const snapshotRice=structuredClone(st.week);
const mixed=D.shopping([0,1]);
assert.deepEqual(st.week,snapshotRice);
assert.equal(mixed.batches.size,0);
assert.equal(mixed.rows.length,1);
assert.equal(mixed.rows[0].code,dry.code);
assert(Math.abs(mixed.rows[0].q-300)<1e-8);
assert.equal(mixed.rows[0].packs,1);
assert.equal(mixed.price,dry.price);
for(let d=0;d<5;d++)st.week[d]=[null,serving(9,280),null,serving(9,280)];
assert.equal(D.shopping(week).rows[0].packs,1);
st.week[5][1]=serving(8,1);
const plusOne=D.shopping(week);
assert.equal(plusOne.rows[0].packs,2);
assert.equal(plusOne.price,2*dry.price);
st.frozen=false;db.ice=[];
console.log(extras.length,'guarniciones comprobadas en dieta, cantidades, límites y compra. Arroz largo servido en casa, 280 g → 100 g en seco.');
st.week=blankWeek();
let stats=[],bad=0;const start=Date.now();
for(let j=0;j<20;j++){
 D.generate(week);
 assert(new Set(st.week.flat().filter(m=>m.id).map(m=>m.id)).size<=4);
 for(const row of st.week){
   assert(row.length===4 && row.every(m=>m&&(!m.x||api.by(m.id).options.includes(m.x))));
   row.forEach(verifyBread);
   assert(D.sum(row).every(n=>Number.isFinite(n)&&n>0));
   for(const m of row.filter(m=>m.id)){
     verifyRicePack(m);
     const r=api.by(m.id);
     assert(r.storeReady&&r.fat<=16&&r.protein>=30&&r.lean&&r.mode==='full'&&r.families.includes('Carne o pescado')&&!r.families.includes('Cordero'));
   }
   for(const m of row.filter(m=>m.template!=null)){
     assert(D.snacks[m.template].storeReady);
     checkSnackItems(m.items);
   }
   assert(!row.some(m=>m.items.some(([code])=>code===kebab)));
   const v=D.round(D.sum(row));stats.push(v.map((x,i)=>Math.abs(x-db.goal[i])));
   if(stats.at(-1).some((n,i)=>n>[100,12,20,7][i]))bad++;
 }
}
console.log('20 semanas en',Date.now()-start,'ms. Desviación media',db.goal.map((_,i)=>Math.round(stats.reduce((s,v)=>s+v[i],0)/stats.length*10)/10),'máxima',db.goal.map((_,i)=>Math.max(...stats.map(v=>v[i]))),'atípicos',bad);
console.log(st.week.map(row=>D.round(D.sum(row))));
const pie={...D.plate(227),lock:true};st.week[3][3]=pie;D.generate(week);
assert.deepEqual(st.week[3][3],pie);
const unavailable=recipes.find(r=>!r.storeReady&&r.mode==='full');
db.ice=[{id:10,n:2},{id:11,n:1},{id:unavailable.id,n:6}];st.frozen=true;
D.generate(week);assert.equal(D.reserved().used.size,3);assert.equal(db.ice[0].n,2);
assert(!st.week.flat().some(m=>m?.id===unavailable.id));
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
console.log('23 recetas por partes y 5 bases históricas, cobertura de puré y sustituciones comprobadas.');

// Probar todas las recetas en ambas tomas compatibles sin escribir en el menú.
st.frozen=false;db.ice=[];
st.week=week.map(()=>[null,null,null,null]);
D.generate(week);
assert.equal(D.snacks.length,221);
assert.equal(new Set(D.snacks.map(s=>s.title)).size,221);
const newSnacks=D.snacks.filter(s=>s.family);
assert.equal(newSnacks.length,104);
for(const [family,count] of Object.entries({francesa:12,bocadillo:80,bizcocho:12})){
 const options=newSnacks.filter(s=>s.family===family);
 assert.equal(options.length,count);
 if(family==='bocadillo')assert.equal(new Set(options.map(s=>s.parts[0][0])).size,20);
 for(const s of options){
   assert(s.storeReady&&s.image>=446);
   const amounts=new Map(s.parts);
   assert(s.parts.every(([c])=>foodIndex.get(c)?.link));
   if(family==='bocadillo')assert(Bread.automatic(foodIndex.get(s.parts[0][0])).includes(s.parts[0][1]));
   if(family==='francesa'){
     assert(amounts.has(milk)&&amounts.get('M31505')===1);
     assert(amounts.get('8480000207166')<=5&&amounts.get('8402001052651')>0);
   }
   if(s.batch){
     assert(family==='bizcocho'&&s.kind==='DF'&&s.batch===4);
     assert(amounts.has('8402001018121')&&amounts.has('8480000802934'));
     assert(!s.parts.some(([c])=>/azúcar|miel|sirope|almíbar/i.test(foodIndex.get(c).name)));
     const batch=s.parts.map(([c,q])=>[c,q*s.batch]);
     assertNutrients(itemTotals(batch),D.values(D.breakfast(s.id)).map(v=>v*s.batch),s.title);
   }
 }
}
const basics=D.snacks.filter(s=>s.basic);
assert.equal(basics.length,12);
assert(basics.every(b=>b.time<=5));
assert(st.week.every(row=>[0,2].every(i=>D.snacks[row[i].template].basic)));
assert.deepEqual(D.round(D.values({items:[['HSN-EVOWHEY-V',30]]})),[110,23,2,1]);
assert.deepEqual(D.breakfast(106).items,[[menuFoods.flakes,80],['8480000103635',300]]);
const rollSnacks=[13,107,108,114,115];
for(const id of rollSnacks){
 const original=D.breakfast(id);
 const rollItem=original.items.filter(([code])=>code===rollCode);
 assert.deepEqual(rollItem,[[rollCode,id===13?90:135]],'Panecillos del desayuno '+id);
 assert.deepEqual(original.items,snackBook[id].parts);
 for(const slot of [0,2]){
   const day=[D.breakfast(105),D.plate(11),D.breakfast(106),D.plate(227)],before=structuredClone(day);
   for(const auto of [true,false]){
     const next=D.replaceMeal(day,slot,id,auto);
     assert.deepEqual(day,before);
     assert.equal(next[slot].template,id);
     assert(next[slot].items.some(([code])=>code===rollCode));
     next.forEach(verifyBread);
     assertNutrients(D.values(next[slot]),itemTotals(next[slot].items),'Propuesta '+id);
   }
   day[slot]=D.breakfast(id);
   D.adjust(day);
   day.forEach(verifyBread);
 }
 assert.deepEqual(D.breakfast(id),original,'La propuesta modificó el desayuno '+id);
}
// La estevia es opcional, solo aparece en dulces y no se reajusta con los extras.
{
 const saved=st.week[0],baseDay=[D.breakfast(105),D.plate(11),D.breakfast(106),D.plate(227)];
 const sweet=m=>m.items.filter(([code])=>code===D.steviaCode);
 let count=0;
 for(const b of D.snacks){
   const dose=D.steviaGrams(b);
   const plain=D.breakfast(b.id),chosen=D.breakfast(b.id,true);
   assert.equal(sweet(plain).length,0);
   if(b.kind[0]!=='D'){
     assert.equal(dose,0);
     assert.deepEqual(chosen,plain);
     continue;
   }
   count++;
   assert([.5,.75,1,1.5].includes(dose));
   assert.deepEqual(sweet(chosen),[[D.steviaCode,dose]]);
   assert.equal(D.recipeItemCount(chosen),plain.items.length+1);
   assertNutrients(D.values(chosen),itemTotals(chosen.items),'Con estevia '+b.title);
   const row=D.replaceMeal(baseDay,2,b.id,true,true);
   D.adjust(row,false);
   assert.deepEqual(sweet(row[2]),sweet(chosen));
 }
 assert.equal(count,96);
 const cake=D.snacks.find(b=>b.image===493);
 assert.equal(D.steviaGrams(cake)*cake.batch,6);
 st.week[0]=D.replaceMeal(baseDay,0,cake.id,false,true);
 assert.equal(D.shopping([0]).rows.find(p=>p.code===D.steviaCode).q,1.5);
 st.week[0]=D.replaceMeal(st.week[0],0,cake.id);
 assert(!D.shopping([0]).rows.some(p=>p.code===D.steviaCode));
 st.week[0]=saved;
 console.log(count,'dulces con estevia opcional. Cantidad por molde, ajuste y compra comprobados.');
}
const images=new Set();
for(let id=0;id<772;id++){
 const img=fs.readFileSync('img/'+id+'.webp');
 assert.equal(img.toString('ascii',8,12),'WEBP');
 const hash=require('node:crypto').createHash('sha256').update(img).digest('hex');
 if(id>=265)assert(!images.has(hash));
 images.add(hash);
}
for(const {id,prep,kind,image} of D.snacks){
 const m=D.breakfast(id);
 checkSnackItems(m.items);
 verifyBread(m);
 assert(!/leche en polvo|leche semidesnatada|postre proteico|postre lácteo|kéfir/i.test(m.title+' '+prep),id+' · '+m.title);
 assert(prep.length>65&&/^[DS][FPNH]$/.test(kind));
 const imageId=image??313+id;
 assert(Number.isInteger(imageId)&&imageId>=313&&(imageId<518||imageId>=530&&imageId<562));
 assert(fs.statSync('img/'+imageId+'.webp').size>10000);
 if(snackBook[id].parts)assert.deepEqual(m.items,snackBook[id].parts);
 assert(m.items.length>=2);
 for(const [code,q] of m.items){
   const p=foodIndex.get(code);
   assert(p&&storeReady(p)&&p.front&&!p.onlyRecipe,id+' · '+code);
   if(p.unit==='ud')assert(Number.isInteger(q*(['M3210','M3897'].includes(code)?4:1)),p.name);
 }
 assertNutrients(D.values(m),itemTotals(m.items),'Desayuno '+id);
 assert(m.items.every(([c,n])=>D.foods.has(c)&&n>0));
 assert(D.values(m).every(v=>v>=0&&Number.isFinite(v)));
}
for(const ref of [milk,yogurt])assert(D.snacks.some(s=>D.breakfast(s.id).items.some(([code])=>code===ref)));
console.log('221 desayunos y meriendas con la leche y el yogur seleccionados, sin las tres referencias retiradas.');
assert.equal(new Set(D.snacks.map(s=>s.image??313+s.id)).size,D.snacks.length);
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
   if(!(slot%2)&&(r.batch||r.family==='francesa')){
     assert.deepEqual(proposal[slot].items.slice(0,r.parts.length),r.parts,'Proporciones de '+r.title);
   }
   assert(D.sum(proposal).every(x=>Number.isFinite(x)&&x>0));
   for(const [i,m] of proposal.entries()){
     verifyBread(m);
     const orig=day[i];
     if(i!==slot){
       assert.equal(m.id??m.template,orig.id??orig.template);
       if(orig.lock)assert.deepEqual(m,orig);
     }
     if(m.x)assert(api.by(m.id).options.includes(m.x));
     for(const [code,n] of m.items){
       if(code==='HSN-EVOWHEY-V')assert.equal(n,30);
       if(D.foods.get(code).unit==='ud')assert(Number.isInteger(n*(['M3210','M3897'].includes(code)?4:1)));
       assert(n>0&&Number.isFinite(n));
     }
   }
   swaps++;
 }
}
const day=[D.breakfast(105),D.plate(266),D.breakfast(106),D.plate(289)];
day[0].lock=true;
for(const r of recipes.filter(r=>r.roner)){
 for(const g of [125,250])for(const extra of [true,false]){
   const adjusted=D.replaceMeal(day,1,r.id,extra,false,{x:10,g});
   assert.equal(adjusted[1].g,g);assert.equal(adjusted[1].x,10);
   assert.deepEqual(adjusted[0],day[0]);
   assert.equal(adjusted[1].id,r.id);
   assert(!adjusted[1].lock);
 }
}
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
console.log(swaps,'sustituciones probadas. 221 desayunos y meriendas, 332 platos, 102 salsas TM6, 100 infantiles, 772 imágenes.');
checkEntrypoint();
