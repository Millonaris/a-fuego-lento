const fs=require('fs'), assert=require('node:assert/strict');
const src=fs.readFileSync('recetas.js','utf8'),js=fs.readFileSync('cocina.js','utf8');
const run=src+'\n'+js.split("const key=")[0]+'\nreturn {recipes,order,porPartes,featuredMeals,recentCount,winterCount};';
const {recipes,order,porPartes,featuredMeals,recentCount,winterCount}=Function('document',run)({querySelector:()=>({}),querySelectorAll:()=>[]});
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
 const db={fav:[257,233,266,289],ice:[{id:257,n:2},{id:233,n:0},{id:289,n:2},{id:266,n:0}],goal:[2800,180,340,80],plan:[]};
 const isFav=id=>db.fav.includes(id),plannedFat=()=>0;
 const kind={value:''},query={value:''},country={value:''},zone={value:''};
 let page='inicio',filter='Todas',showNew=false;
 ${part(js,'function pairings(r)','const countries=')}
 ${matchingCode}
 ${part(js,'function plateIntro(', 'function prepView(')}
 ${filterCode}
 return {
   satisfies:(r,f,b={fat:80,kcal:2800})=>satisfies(r,{...blankFilters(),...f},b),
   find:(f={},category='Todas',mode='',q='')=>{
     filter=category;kind.value=mode;query.value=q;
     return forMode(matching({...blankFilters(),...f}));
   },
   naturalQuery,hasIngredient,compareOrder,compareDish,pairing,plateIntro
 };
`)(recipes,order,portion,sides);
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
assert(previous.every(r=>r.stew&&r.mode==='full'&&r.macro[1]>=35&&r.macro[3]<=10&&!r.recent));
assert.equal(previous.filter(r=>r.families.includes('Pescado')).length,9);
assert.deepEqual(ids(engine.find()),ids(recipes));
assert.deepEqual(ids(engine.find({},'Guisos')),ids(guisos));
for(const [mode,count] of Object.entries({full:272,parts:28,cold:12}))assert.equal(engine.find({},'Todas',mode).length,count);
assert.equal(engine.find({},'Guisos','full').length,254);
assert.deepEqual(ids(engine.find(objective,'Nuevas','full')),ids(recent));
for(const r of recent){
 const tag='#'+r.id+' '+r.name;
 assert(r.stew&&r.mode==='full'&&r.lean&&!r.veg,tag);
 assert(r.macro[1]>=35&&r.macro[1]<=55&&r.macro[3]<=12,tag+' · proteína '+r.macro[1]+' · grasa '+r.macro[3]);
 assert(engine.satisfies(r,objective),tag+' · filtros combinados');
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
const quick=engine.find({...objective,time:'30',active:'15'},'Nuevas','full');
assert.deepEqual(ids(quick),ids(recent.filter(r=>r.time<=30&&r.active<=15)));
assert.deepEqual(ids(quick),[272,275,285,297]);
const lowFat=engine.find({...objective,fat:'10'},'Nuevas','full');
assert.deepEqual(ids(lowFat),ids(recent.filter(r=>r.fat<=10)));
for(const r of previous.filter(r=>r.families.includes('Pescado'))){
 assert(r.finish.includes('75')&&r.steps.join(' ').includes('75')&&engine.plateIntro(r).includes('Congela el pescado'),'Pescado '+r.id);
}
console.log(recent.length,'novedades de carne o pescado · 35–55 g de proteína · hasta 12 g de grasa · sin aceite añadido.');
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
for(const side of [0,1,2,3,4,6,7]){
 for(const grams of [1,125,200,500]){
  const settings={side,grams};
  const items=engine.find(settings);
  assert.equal(items.length,312);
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
