'use strict';
// El formato contiene exclusivamente datos del recetario. No exportar el almacenamiento de otros sitios.
const Copias=(()=>{
 const listKey='afl.copias.1',beforeKey='afl.anterior.1',format='a-fuego-lento/1';
 let ready=null,warning=false;
 const wrap=()=>({format,time:Date.now(),data:clone(db)});
 function history(){
  try{return JSON.parse(localStorage.getItem(listKey)||'[]')}catch{return []}
 }
 function previous(){try{return JSON.parse(localStorage.getItem(beforeKey))}catch{return null}}
 function snapshot(){
  try{
    const today=Agenda.stamp();
    const items=history();
    if(items.length&&Agenda.stamp(new Date(items[0].time))===today)items.shift();
    const next=[wrap(),...items].slice(0,7);
    while(next.length>1&&JSON.stringify(next).length>950000)next.pop();
    localStorage.setItem(listKey,JSON.stringify(next));
    warning=false;
  }catch{warning=true}
 }
 function validate(file){
  const check=x=>{if(!x)throw Error('Copia incompleta, incompatible o dañada.')};
  const obj=a=>a&&typeof a==='object'&&!Array.isArray(a);
  const number=n=>Number.isFinite(n)&&n>=0&&n<1e8;
  const id=i=>Number.isInteger(i)&&i>0&&!!by(i);
  const vector=a=>Array.isArray(a)&&a.length===4&&a.every(number);
  const day=k=>/^\d{4}-\d\d-\d\d$/.test(k);
  function safe(x,depth=0){
   check(depth<18);
   if(x&&typeof x==='object')for(const [k,v] of Object.entries(x)){
    check(!['__proto__','prototype','constructor'].includes(k)&&!/["<>]/.test(k));safe(v,depth+1);
   }
   if(typeof x==='string')check(x.length<8192&&!/["<>]/.test(x));
   if(typeof x==='number')check(Number.isFinite(x));
  }
  // Las búsquedas pueden incluir comillas o signos de comparación.
  // El buscador los trata como separadores, también al recuperar una copia.
  const preset=file?.data?.searchPreset;
  const term=t=>typeof t==='string'?t.replace(/["<>]/g,' '):t;
  if(obj(preset)){
   preset.search=term(preset.search);
   for(const k of ['inc','exc'])if(Array.isArray(preset.criteria?.[k]))preset.criteria[k]=preset.criteria[k].map(term);
  }
  safe(file);
  check(file?.format===format&&Number.isSafeInteger(file.time)&&file.time>0&&file.time<8640000000000000);
  const x=file.data;
  const lot=l=>obj(l)&&id(l.id)&&Number.isInteger(l.n)&&l.n>0&&l.n<=9999&&Number.isFinite(l.date);
  const items=a=>Array.isArray(a)&&a.every(t=>Array.isArray(t)&&foodIndex.has(t[0])&&number(t[1]));
  const validSide=m=>m.x==null||Number.isInteger(m.x)&&sides[m.x]&&(!m.x||number(m.g??m.grams));
  function meal(m){
   check(obj(m)&&(!m.id||id(m.id)&&!by(m.id).sauce)&&items(m.items)&&validSide(m));
   if(m.actual!=null)check(vector(m.actual));
   if(m.title!=null)check(typeof m.title==='string');
   if(m.photo!=null)check(Number.isInteger(m.photo)&&!!Diet.snacks[m.photo]);
   if(m.template!=null)check(Number.isInteger(m.template)&&!!Diet.snacks[m.template]&&m.items.length>=Diet.breakfast(m.template).items.length);
   for(const [index,c] of Object.entries(m.changes||{}))check(Number.isInteger(+index)&&by(m.id)?.ingredients[index]&&foodIndex.has(c));
  }
  check(obj(x)&&vector(x.goal)&&x.goal.every(n=>n>0)&&Number.isInteger(x.meals)&&x.meals>=1);
  check(Array.isArray(x.fav)&&x.fav.every(i=>Number.isInteger(i)&&i>0&&Agenda.recipe(i)));
  check(Array.isArray(x.ice)&&x.ice.every(lot)&&obj(x.cart)&&obj(x.sides)&&Array.isArray(x.checked));
  for(const [k,v] of Object.entries(x.cart))check(id(+k)&&String(+k)===k&&Number.isInteger(v)&&v>0&&v<=12);
  for(const k of ['pantry','ratings','cooked','journal','diet','batchPlan','searchPreset'])if(x[k]!=null)check(obj(x[k]));
  if(x.budget!=null)check(number(x.budget));
  for(const [k,v] of Object.entries(x.ratings||{}))check(Agenda.recipe(+k)&&obj(v)&&['','no','yes','love'].includes(v.taste)&&['','bad','good'].includes(v.thaw));
  for(const [k,v] of Object.entries(x.cooked||{}))check(Agenda.recipe(+k)&&day(v));
  for(const [k,v] of Object.entries(x.sides))check(id(+k)&&validSide(v));
  check(Array.isArray(x.plan)&&x.plan.every(m=>m.id?id(m.id)&&validSide(m):vector(m.values)));
  if(x.diet){
   check(Array.isArray(x.diet.week)&&x.diet.week.length===7&&Array.isArray(x.diet.ticked)&&x.diet.ticked.every(s=>typeof s==='string'));
   for(const row of x.diet.week){check(Array.isArray(row)&&row.length===4);for(const m of row)if(m)meal(m)}
  }
  if(x.searchPreset){
   const f=x.searchPreset.criteria;
   check(typeof x.searchPreset.search==='string'&&typeof x.searchPreset.filter==='string');
   check(obj(f)&&[f.foods,f.inc,f.exc].every(v=>Array.isArray(v)&&v.every(i=>typeof i==='string'))&&(!f.side||sides[f.side]));
  }
  for(const [c,n] of Object.entries(x.pantry||{}))check(foodIndex.has(c)&&number(n));
  if(x.batchPlan){
   check(Number.isInteger(x.batchPlan.weekday)&&x.batchPlan.weekday<=6);
   check(Array.isArray(x.batchPlan.list)&&x.batchPlan.list.length<=5&&x.batchPlan.list.every(t=>(t.previousCount==null||Number.isInteger(t.previousCount)&&t.previousCount>=0&&t.previousCount<=12)&&id(t.id)&&!by(t.id).sauce&&Number.isInteger(t.n)&&t.n>0&&t.n<=12&&number(t.minutes)));
   check([x.batchPlan.weekday,x.batchPlan.total,x.batchPlan.quantity,x.batchPlan.minutes,x.batchPlan.elapsed,x.batchPlan.remaining].every(number));
  }
  for(const [k,row] of Object.entries(x.journal||{})){
   check(day(k)&&obj(row));for(const [s,e] of Object.entries(row)){
    check(/^[0-3]$/.test(s)&&obj(e)&&(!e.lot||lot(e.lot)));meal(e.meal);
    for(const [c,n] of Object.entries(e.consumed||{}))check(foodIndex.has(c)&&number(n));
   }
  }
  delete x.undoMeal;
  return file;
 }
 function download(name,body,type){
  const a=document.createElement('a'),url=URL.createObjectURL(new Blob([body],{type}));
  a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 }
 function exportFile(){download('A-fuego-lento-'+Agenda.stamp()+'.json',JSON.stringify(wrap()),'application/json')}
 const label=f=>new Date(f.time).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'});
 function stats(x){
  const count=(n,a,b=a+'s')=>n+' '+(n===1?a:b);
  return [count(x.fav.length,'favorita'),count(x.ice.reduce((a,b)=>a+b.n,0),'ración','raciones'),count(Object.keys(x.pantry||{}).length,'producto'),count(x.diet?.week.flat().filter(Boolean).length||0,'comida')+' en el menú',count(Object.keys(x.journal||{}).length,'día')+' de historial'].join(' · ');
 }
 function panel(){
   const list=history(),old=previous();
   const row=(item,n)=>`<div class="jRow"><div><b>${n===-1?'Antes de restaurar · ':''}${label(item)}</b><small>${stats(item.data)}</small></div><button class="btn" data-act="backup" data-n="${n}">Revisar</button></div>`;
   return `<div class="jSplit"><section class="jBox"><h3>De este dispositivo a otro</h3><p>${stats(db)}</p><button class="btn dark" data-act="export">${ico('down')} Descargar copia</button>
    <p>Guarda el archivo JSON en un lugar privado. Pásalo por cable o transferencia directa y ábrelo con el botón de abajo en el otro dispositivo.</p>
    <button class="btn" data-act="import">${ico('up')} Elegir archivo</button><input id="backupFile" type="file" accept=".json,application/json" hidden>
    <p>La copia contiene tus datos en texto legible. Las recetas y fotos se incluyen en la aplicación. Los cambios posteriores se quedan en cada dispositivo.</p><div role="alert" id="backupError"></div></section>
    <section class="jBox"><h3>Copias automáticas</h3><p>Se conserva una copia al día al usar la app, hasta siete según el espacio disponible. Si borras los datos del navegador también se perderán las copias locales.</p>${warning?'<p role="alert">No se pudo crear una copia. Descarga una para conservar tus datos.</p>':''}${old?row(old,-1):''}${list.map(row).join('')}</section></div>`;
 }
 async function review(n,file){
   ready=null;
   try{
    if(file&&file.size>3000000)throw Error('El archivo supera los 3 MB.');
    ready=validate(file?JSON.parse(await file.text()):n===-1?previous():history()[n]);
    return `<p>${label(ready)}</p><h3>Datos de la copia</h3><p>${stats(ready.data)}</p><h3>En este dispositivo</h3><p>${stats(db)}</p><p>Se sustituirán todos los datos del recetario, incluidos objetivos y preferencias. Se guardará una copia del estado anterior.</p><button class="btn dark" data-act="restore">Sustituir y restaurar</button>`;
   }catch{throw Error('Elige una copia válida de A fuego lento. Se han conservado los datos actuales.')}
 }
 function restore(){
   if(!ready)return;
   try{
    localStorage.setItem(beforeKey,JSON.stringify(wrap()));
    localStorage.setItem(key,JSON.stringify(ready.data));
   }catch{throw Error('No hay espacio para restaurar con seguridad. Se conservan tus datos.')}
   location.reload();
 }
 return {snapshot,panel,review,restore,exportFile,download,validate};
})();
