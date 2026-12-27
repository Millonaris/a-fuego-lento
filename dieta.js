'use strict';
const Planner=(()=>{
 const {state,foods,slots,dayNames,sum,values,round,stock,plate,generate,reserved,shopping}=Diet;
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:1,useGrouping:'always'});
 const euro=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
 const qtyText=(n,p)=>p.unit==='ud'&&n<1?qty(n,p.unit):n.toLocaleString('es-ES',{maximumFractionDigits:2})+' '+p.unit;
 const mrk=ProductCard.source;
 const products=foodsMarket.filter(p=>!p.onlyRecipe&&!(p.cat==='Yogures'&&/\+proteínas/i.test(p.name))).sort((a,b)=>Number(storeReady(b))-Number(storeReady(a)));
 const today=(new Date().getDay()+6)%7,weekDays=dayNames.map((_,i)=>i);
 let active=today,which=1,draft=null,undo=null,range='week',mode=null,filterCat='',phrase='',orderBy='',limit=36;
 const current=()=>state().week[active];
 const allDays=()=>state().week.flat().filter(Boolean);
 const tabList={dieta:'Menú',productos:'Productos',cesta:'Compra',dia:'Mi día'};
 const tabs=()=>'<div class="pTabs" role="navigation" aria-label="Mi dieta">'+Object.entries(tabList).map(([k,t])=>`<a href="#${k}" ${page===k?'aria-current="page"':''}>${t}</a>`).join('')+'</div>';
 const heading=(t,a='')=>tabs()+`<div class="pTitle"><h2>${t}</h2>${a}</div>`;
 const btn=(action,text,icon='',v='',cls='btn')=>`<button type="button" class="${cls}" data-ui="${action}" data-v="${escape(v)}">${icon?ico(icon):''}${text}</button>`;
 const xBtn=(a,n,v='')=>`<button type="button" class="round" data-ui="${a}" data-v="${v}" aria-label="${escape(n)}">${ico('close')}</button>`;
 const macros=v=>`<div class="pMacros">${round(v).map((n,i)=>`<span><b>${fmt(n)}${i?' g':''}</b>${i?names[i]:'kcal'}</span>`).join('')}</div>`;
 const title=m=>m.id?by(m.id).name:m.title||'Comida personalizada';
 function weekNav(){
   return '<div class="pWeek" aria-label="Selecciona un día">'+dayNames.map((n,i)=>`<button type="button" data-ui="day" data-filled="${state().week[i].some(Boolean)}" data-v="${i}" aria-pressed="${active===i}" aria-label="${n}"><span>${n}</span><b>${['L','M','X','J','V','S','D'][i]}</b><small>${state().week[i].some(Boolean)?fmt(Math.round(sum(state().week[i])[0]))+' kcal':'Sin menú'}</small></button>`).join('')+'</div>';
 }
 function balance(){
   const totals=round(sum(current()));
   return `<div class="balance pSummary"><div class="meters">${totals.map((q,i)=>{
     const diff=dec(db.goal[i]-q),u=i?' g':' kcal';
     return `<div><span>${names[i]}</span><div><b>${fmt(q)}</b> / ${fmt(db.goal[i])}${u}</div><progress aria-label="${names[i]}" value="${Math.min(q,db.goal[i])}" max="${db.goal[i]}"></progress><small>${diff===0?'En el objetivo':fmt(Math.abs(diff))+u+(diff>0?' por cubrir':' por encima')}</small></div>`;
   }).join('')}</div></div>`;
 }
 const {snacks,breakfast,replaceMeal,adjust,steviaCode,steviaGrams,recipeItemCount:baseCount}=Diet;
 const categoryImages=['Carne','Pescado','Legumbres','Quesos','Yogures','Pan y tortillas','Cereales','Frutos secos','Fruta','Verduras','Leches y bebidas','Huevos','Pasta y arroz','Salsas y caldos'];
 const catPicture=cat=>categoryImages.includes(cat)?418+categoryImages.indexOf(cat):433;
 const snackTags={H:'Al momento',N:'La víspera',P:'Por partes',F:'100 % congelable'};
 const snackIcons={H:'clock',N:'fridge',P:'split',F:'ice'};
 const tpl=m=>m?.template??m?.photo;
 const picture=(m,s)=>m.id||(tpl(m)!=null?(snacks[tpl(m)].image??313+tpl(m)):m.items.length===1?catPicture(foods.get(m.items[0][0]).cat):s%2?432:433);

 function portionRow(p,q,label,extra=false){
   const units=Bread.label(p,q);
   return `<li>${ProductCard.button(p,q)}<span>${extra?'<small>Aparte · </small>':''}${escape(label||p.name)}${units?` <small>· ${units}</small>`:''}</span><b>${qtyText(q,p)}</b></li>`;
 }
 function ingredients(m){
   return by(m.id).ingredients.map(([q,u,n],i)=>{
     const p=foods.get(m.changes?.[i]);
     return portionRow(p||referenceFor(n),q/4,p?.name||n);
   }).join('');
 }
 function itemList(m,preview=false){
   const count=baseCount(m),r=m.id&&by(m.id);
   const sandwich=snacks[tpl(m)]?.family==='bocadillo';
   const main=r?`<li class="peekBase"><details><summary>${Object.keys(m.changes||{}).length?'Receta adaptada':'Receta base'} · 1 ración</summary><ul class="pPortions">${ingredients(m)}</ul></details></li>`:'';
   return '<ul class="pPortions">'+(preview&&r?'<li>Receta base<b>1 ración</b></li>':main)+
    (m.x?portionRow(referenceFor(shortSides[m.x]),m.g,sideLabel(m.x,m.g)):'')+
    m.items.map(([code,q],i)=>{
      const food=foods.get(code);
      // En la lista de montaje mostramos el ingrediente listo para usar.
      // El botón conserva el código de la ficha original con el formato de venta.
      const display=sandwich&&i<count&&code==='M62228'?{...food,name:'Filete de merluza del Cabo sin piel'}:sandwich&&i<count&&code==='8480000244772'?{...food,name:'Langostino cocido y pelado'}:food;
      return portionRow(display,q,null,i>=count);
    }).join('')+'</ul>';
 }
 function mealStorage(r,b,frozen=false){
   if(isSandwich(r)||b&&snackType(b)==='bocadillo')return '';
   if(frozen)return r.parts?'Base congelada':'De tu congelador';
   return r?storageName[r.mode]:b?snackTags[b.kind[1]]:'Personalizada';
 }
 function mealCard(m,s,used){
   const label=slots[s],r=m?.id&&by(m.id);
   if(!m)return `<article class="pMeal pEmpty"><h3>${label}</h3>${btn('browse','Elegir '+label.toLowerCase(),'book',s)}${btn('edit','Crear con productos','plus',s,'pText')}</article>`;
   const locked=m.lock,b=snacks[tpl(m)],frozen=used.has(active+'-'+s);
   const tags=mealStorage(r,b,frozen);
   const face=`<img src="img/${picture(m,s)}.webp" alt=""><div><h3>${escape(title(m))}</h3><span>${ico(!tags?'clock':frozen?'ice':b?snackIcons[b.kind[1]]:'book')}${r||b?(r||b).time+' min'+(tags?' · ':''):''}${tags}</span>${b?'<em>Ver preparación '+ico('next')+'</em>':''}</div>`;
   return `<article class="pMeal"><div class="pTop"><span class="label">${ico(['grain','pot','grain','bake'][s])}${label}</span>
    <button class="pLock" data-ui="lock" data-v="${s}" aria-pressed="${!!locked}" aria-label="${locked?'Desfijar':'Fijar'} ${label.toLowerCase()}">${ico('pin')}${locked?'Fijada':'Fijar'}</button></div>
    ${r?`<a href="#receta-${r.id}" data-diet-slot="${s}" class="pLink">${face}</a>`:btn(b?'methodSnack':'edit',face,'',s,'pLink')}
    ${itemList(m)}
    <div>${macros(values(m))}<div class="pPair">${btn('browse','Sustituir','exchange',s,'btn dark')}${btn('edit','Editar '+label.toLowerCase(),'sort',s)}</div></div></article>`;
 }
 const snackFamilies={francesa:'Tostadas francesas',bocadillo:'Bocadillos',bizcocho:'Bizcochos'};
 // La familia de lanzamiento identifica las novedades. Cada tipo incluye también las recetas anteriores.
 function snackType(b){
   if(b.family)return b.family;
   const name=word(b.title);
   if(/tostadas? francesas?/.test(name))return 'francesa';
   if(/bizcoch/.test(name))return 'bizcocho';
   if(b.kind[0]==='S'&&/^(bocadillo|sandwich|bagel|panecillo|pan integral con pavo)/.test(name))return 'bocadillo';
   return '';
 }
 const sandwichBreads={chapata:'Cristal · bonÀrea',integral:'Barra integral'};
 const galleryData=()=>[...snacks.filter(b=>b.basic),...snacks.filter(b=>b.family),...snacks.filter(b=>!b.basic&&!b.family)].map(b=>{
   const m=breakfast(b.id),macro=values(m),category=snackType(b);
   const ingredients=m.items.map(([c,q])=>[q,foods.get(c).unit,foods.get(c).name]);
   const group=snackFamilies[category]||'Desayunos y meriendas';
   const breadType=category==='bocadillo'?({'BA-8171':'chapata','8402001058868':'integral'})[m.items[0]?.[0]]:undefined;
   return {...b,category,group,breadType,ingredients,image:picture(m,0),kcal:Math.round(macro[0]),macro,
     key:word([b.title,group,breadType==='chapata'?'chapata de cristal alargada xapata barra de cristal bonarea bon area':breadType==='integral'?'barra integral':'','desayunos y meriendas',b.kind[0]==='D'?'dulces':'saladas',b.batch?'sin azúcar añadido sin azúcares añadidos congelable':'',...ingredients.map(a=>a[2])].join(' '))};
 });
 const initialPicker=()=>({search:'',filter:'all',sort:0,top:0,extras:true});
 let browseState,proposal;
 function browse(s,back=false){
   which=s;
   const short=!(s%2),items=short?galleryData():order;
   if(!back)browseState=initialPicker();
   const st=browseState;
   const filters=short?[['all','Todas'],['basic','Mis básicos'],['nuevas','Nuevas'],...Object.entries(snackFamilies),...Object.entries(sandwichBreads),['D','Dulces'],['S','Saladas'],['quick','Hasta 10 min'],['N','La víspera'],['F','100 % congelables'],['P','Por partes'],['H','Al momento']]:
     [['all','Todas'],['rapidas','Rápidas · 5–15 min'],['roner','Roner'],['market','Con ficha de Mercadona'],['new','Nuevas'],['ice','Mi congelador'],['fav','Favoritas'],['full','100 % congelables'],['parts','Por partes'],['pie','Pasteles'],['cold','Nevera']];
   const inSlot=short?[0,2]:[1,3];
   const el=open(bar(short?'Desayunos y meriendas':'Comidas y cenas')+`<div class="chooseWhen"><b>${dayNames[active]}</b>${inSlot.map(i=>`<button data-ui="switchSlot" data-v="${i}" aria-pressed="${i===s}">${slots[i]}</button>`).join('')}</div>
    <div class="pickerFind"><label class="pFind">${ico('search')}<input type="search" aria-label="Buscar receta o ingrediente" placeholder="Buscar receta…" value="${escape(st.search)}"></label>
    <label class="pSelect"><select aria-label="Ordenar opciones">${['Recomendadas','Menos tiempo','Más proteína','Más hidratos','Menos hidratos','Menos grasa','Menos calorías'].map((t,i)=>`<option value="${i}" ${i===st.sort?'selected':''}>${t}</option>`).join('')}</select>${ico('down')}</label></div>
    <div class="quickTypes">${filters.map(([k,t])=>`<button data-type="${k}" aria-pressed="${st.filter===k}">${t}</button>`).join('')}</div>
    <p class="pHits" aria-live="polite"></p><div class="swapGrid"></div>`);
   const input=el.querySelector('input'),sort=el.querySelector('select');
   function paint(){
     if(short)for(const button of el.querySelectorAll('[data-type]')){
       button.hidden=(st.filter==='bocadillo'||!!sandwichBreads[st.filter])&&['N','F','P','H'].includes(button.dataset.type);
     }
     const q=word(st.search).split(' ');
     const list=items.filter(r=>{
       const f=st.filter;
       return (f==='all'||(short?(f==='basic'?r.basic:f==='nuevas'?!!r.family:f==='quick'?r.time<=10:r.breadType===f||r.category===f||r.kind.includes(f)):
        f==='roner'?!!r.roner:f==='rapidas'?!!r.quick:f==='market'?r.storeReady&&r.breadType!=='chapata':f==='fav'?isFav(r.id):f==='ice'?!isSandwich(r)&&!!stock()[r.id]:f==='pie'?r.pie:f==='new'?r.recent:r.mode===f))&&q.every(k=>r.key.includes(k));
     });
     if(st.filter==='rapidas'&&!st.sort)list.sort((a,b)=>a.time-b.time||a.id-b.id);
     if((st.filter==='bocadillo'||sandwichBreads[st.filter])&&!st.sort){
       const priority=r=>r.image>=542?3:r.image>=530?2:r.image>=494?1:0;
       list.sort((a,b)=>priority(b)-priority(a));
     }
     if(st.sort)list.sort((a,b)=>[0,a.time-b.time,b.macro[1]-a.macro[1],b.macro[2]-a.macro[2],a.macro[2]-b.macro[2],a.macro[3]-b.macro[3],a.kcal-b.kcal][st.sort]);
     el.querySelector('.pHits').textContent=list.length?(list.length===1?'1 receta':list.length+' recetas')+' · '+(short?'Por toma':'Por ración sin extras')+' · Elige para ver el ajuste':'Prueba con otro ingrediente o filtro.';
     el.querySelector('.swapGrid').innerHTML=list.map(r=>{
       const actual=short?tpl(current()[s])===r.id:current()[s]?.id===r.id;
       const tag=isSandwich(r)?'':short?(r.basic?'Básico · Sin cocinar':r.batch?'Sin azúcar añadido · Congelable':snackTags[r.kind[1]]):storageName[r.mode];
       return btn('preview',`<div class="swapPhoto"><img loading="lazy" decoding="async" alt="" src="img/${short?picture({template:r.id},s):r.id}.webp"><span>${ico('clock')}${r.time} min</span>${actual?'<b>En tu menú</b>':''}</div>${tag?'<span class="swapTag">'+tag+'</span>':''}<strong>${escape(short?r.title:r.name)}</strong><small>${r.kcal} kcal · ${fmt(r.macro[1])} g proteína</small>`,'',r.id,'swapPick');
     }).join('');
   }
   input.oninput=()=>{st.search=input.value;paint()};
   sort.onchange=()=>{st.sort=+sort.value;paint()};
   el.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>{
     st.filter=b.dataset.type;
     if(snackFamilies[st.filter]||sandwichBreads[st.filter])st.search=input.value='';
     el.querySelectorAll('[data-type]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
     paint();
   });
   paint();el.scrollTop=back?st.top:0;
 }
 function sweetNote(b,m){
   const p=foods.get(steviaCode),used=m.items.find(([code])=>code===steviaCode);
   const dose=used?.[1]??steviaGrams(b);
   if(!dose||b.kind[0]!=='D')return '';
   const total=dose*(b.batch||1);
   const amount=b.batch?qtyText(total,p)+' por molde de '+b.batch+' porciones · '+qtyText(dose,p)+' por porción':qtyText(dose,p)+' por ración';
   const hint=snackType(b)==='francesa'?'Bátela con el huevo antes de empapar el pan.':
    b.batch||/tortitas de (?!maíz)|bizcoch|tarta de queso|mug cake|galleta|crepes|gofres|pan de plátano|flan/i.test(b.title)?'Mézclala con los ingredientes húmedos antes de cocinar.':
    'Reparte el granulado en la mezcla o la cobertura antes de servir.';
   return `<div class="sweetNote">${ProductCard.button(p,total)}<div>
     <b>Estevia granulada · ${used?'Incluida':'Opcional'}</b><strong>${amount}</strong>
     <span>${hint} Medida para el bote Hacendado de 200 g. Si usas otro producto, revisa su concentración.</span>
   </div></div>`;
 }
 function howTo(m){
   const b=snacks[tpl(m)],r=m.id&&by(m.id);
   if(r)return `<details class="pBase"><summary>Ingredientes y preparación</summary><p>Ingredientes por ración</p><ul class="pPortions">${ingredients(m)}</ul><b>Preparación para ${r.quick?'1 ración':'4 raciones'}</b>${r.steps.map(t=>`<p>${escape(t)}</p>`).join('')}${r.mode==='fresh'?'':`<p>${escape(r.freeze)}</p><p>${escape(r.finish)}</p>`}</details>`;
   if(!b)return '';
   if(b.batch){
     const rows=m.items.slice(0,baseCount(m)).map(([code,q])=>portionRow(foods.get(code),q*b.batch)).join('');
     return `<section class="prepSnack snackBatch">
       <h3>Molde de ${b.batch} porciones</h3>
       <p>La receta original lleva fruta y lácteos con azúcares naturales. Se prepara sin añadir azúcar.</p>
       <ul class="pPortions">${rows}</ul>${sweetNote(b,m)}
       <p class="batchNote">El menú y la compra cuentan una porción. Los extras «Aparte» se sirven fuera del bizcocho.</p>
       <h3>Preparación</h3><p>Precalienta el horno a 175 °C, con calor arriba y abajo. Forra un molde de 22 × 10 cm con papel de horno.</p>
       <p>${escape(b.prep)}</p>
       <p>Comprueba el centro con un palillo. Si sale con masa cruda, hornea unos minutos más. Deja enfriar sobre una rejilla y corta en ${b.batch} partes iguales.</p>
       <b>Para congelar</b><p>Envuelve las porciones frías por separado y congélalas en una bolsa cerrada. Pasa una a la nevera la noche anterior y tuéstala ligeramente al servir.</p>
     </section>`;
   }
   const note=snackType(b)==='bocadillo'?'':{F:'Congela la preparación completa en porciones individuales.',P:'Congela solo la parte indicada. Monta el resto al servir.',N:'Guarda la preparación tapada en la nevera a 4 °C o menos hasta mañana.',H:'Prepárala justo antes de comer para conservar la textura.'}[b.kind[1]];
   const extra=m.items.length>baseCount(m)?'Toma los extras marcados «Aparte» como acompañamiento.':'';
   return `<section class="prepSnack">${sweetNote(b,m)}<h3>Preparación</h3><p>${escape(b.prep)}</p>
    ${note||extra?'<small>'+[note,extra].filter(Boolean).join(' ')+'</small>':''}</section>`;
 }
 function recipeHead(m){
   const b=snacks[tpl(m)],r=m.id&&by(m.id);
   const tag=mealStorage(r,b);
   return `<div class="pLink showRecipe"><button class="recipeZoom" type="button" data-ui="openPhoto" aria-label="Ampliar foto de ${escape(title(m))}" aria-haspopup="dialog" aria-controls="recipePhoto"><img src="img/${picture(m,which)}.webp" alt="${escape(title(m))}"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg></button><div><h3>${escape(title(m))}</h3><span>${ico('clock')}${(b||r).time} min${tag?' · '+tag:''}</span>${r&&!r.storeReady?'<small>Algún ingrediente sin referencia de tienda confirmada.</small>':''}</div></div>`;
 }
 function snackDetails(index){
   const m=breakfast(index),b=snacks[index],tag=mealStorage(null,b);
   return `<div class="snackDetails">
    <p class="tiny">Valores por ${b.batch?'porción':'ración'}${tag?' · '+tag:''}</p>${macros(values(m))}
    <div class="snackMenu"><b>Mi dieta · ${dayNames[active]}</b>
     <div class="pPair">${btn('useBreakfast','Desayuno','grain',index)}${btn('useSnack','Merienda','day',index)}</div>
     <small>Elige una toma para ver el ajuste antes de guardarlo.</small>
    </div>
    ${b.batch?'':'<h3>Ingredientes para una ración</h3>'+itemList(m)}
    ${howTo(m)}</div>`;
 }
 function methodSnack(s){
   which=s;
   const m=current()[s];
   open(bar(slots[s]+' · '+dayNames[active].toLowerCase())+recipeHead(m)+itemList(m)+macros(values(m))+howTo(m)+`<div class="pControls">${btn('browse','Sustituir','exchange',s,'btn dark')}${btn('edit','Editar cantidades','sort',s)}</div>`);
 }
 function adjustments(next){
   const original=current(),today=round(sum(next));
   const changes=next.map((m,i)=>{
     if(!m||i===which)return '';
     if(m.lock)return `<li>${slots[i]} · Fijada, sin cambios</li>`;
     const before=original[i],detail=[];
     if(m.g!==before.g)detail.push(sides[m.x][0]+' de '+before.g+' a '+m.g+' g');
     const start=Math.min(baseCount(m),baseCount(before));
     m.items.slice(0,start).forEach(([c,n],k)=>{
       const p=foods.get(c),q=before.items[k]?.[1];
       if(n!==q)detail.push(escape(p.name)+' de '+q+' a '+qtyText(n,p));
     });
     if(JSON.stringify(m.items.slice(start))!==JSON.stringify(before.items.slice(start))){
       const list=m.items.slice(start).map(([c,n])=>escape(foods.get(c).name)+' '+qtyText(n,foods.get(c)));
       detail.push(list.length?'Aparte · '+list.join(', '):'Se retiran los extras');
     }
     return detail.length?`<li><b>${slots[i]}</b> · ${detail.join(' · ')}</li>`:'';
   }).join('');
   return `<section class="swapSummary"><h3>Así quedaría el ${dayNames[active].toLowerCase()}</h3>
    <div class="pMacros">${today.map((n,i)=>{
      const diff=dec(n-db.goal[i]);
      return `<span>${i?names[i]:'Energía'}<b>${fmt(n)} ${i?'g':'kcal'}</b>de ${fmt(db.goal[i])}<small>${diff?(diff>0?'+':'')+fmt(diff):'Exacto'}</small></span>`;
    }).join('')}</div>
    <p>${next.some(m=>!m)?'El día está incompleto. El ajuste automático se hará cuando las cuatro comidas tengan receta.':next.every((m,i)=>i===which||m.lock)?'Las otras tres comidas están fijadas. Solo se puede ajustar tu elección.':'Se ajustan las cantidades sin cambiar las demás recetas ni tocar las tomas fijadas.'}${next.every(Boolean)&&today.some((v,i)=>Math.abs(v-db.goal[i])>[100,12,20,7][i])?' Con estas raciones queda margen respecto al objetivo. Prueba otra opción o libera una toma fijada.':''}${original[which]?.lock?' Esta toma fijada se sustituirá y seguirá fijada.':''}</p>
    ${changes?`<details><summary>Ver cambios en otras comidas</summary><ul>${changes}</ul></details>`:''}</section>`;
 }
 function preview(id){
   const st=browseState;
   const dose=which%2?0:steviaGrams(snacks[id]);
   const sweeten=!!dose&&st.sweetId===id;
   proposal=replaceMeal(current(),which,id,st.extras,sweeten,st.chosenSide?.id===id?st.chosenSide:null);
   const m=proposal[which];
   const el=open(bar('Cambiar '+slots[which].toLowerCase())+
    btn('backBrowse','‹ Volver a las recetas','','','pText')+recipeHead(m)+adjustments(proposal)+
    `<label class="pCheck swapExtra"><input type="checkbox" ${st.extras?'checked':''}>Permitir fruta, nueces o queso batido aparte</label>
    ${dose?`<label class="pCheck swapExtra"><input type="checkbox" data-sweet ${sweeten?'checked':''}>Incluir ${qtyText(dose,foods.get(steviaCode))} de estevia Hacendado por ración</label>`:''}
    <h3>Tu ración</h3>${itemList(m,true)}${macros(values(m))}${howTo(m)}
    <div class="applyBar">${btn('confirmSwap','Usar y ajustar el día','check','','btn dark')}</div>`);
   el.querySelector('input').onchange=e=>{const y=el.scrollTop;st.extras=e.target.checked;preview(id);el.scrollTop=y};
   if(dose)el.querySelector('[data-sweet]').onchange=e=>{const y=el.scrollTop;st.sweetId=e.target.checked?id:null;preview(id);el.scrollTop=y};
 }

 function menu(){
   const st=state(),filled=allDays().length,used=reserved().used;
   const frozen=Object.values(stock()).reduce((a,b)=>a+b,0);
   personal.innerHTML=heading('Mi dieta',btn('goals','Objetivos','sort'))+`
    <div class="pControls">${btn('new','Generar día','dice','','btn dark')}${btn('week','Generar semana','day')}
    <details class="menuSettings"><summary>${ico('sort')} Preferencias ${ico('down')}</summary><div><label class="pCheck"><input id="pSimple" type="checkbox" ${st.simple!==false?'checked':''}>Priorizar mis básicos</label>
    <label class="pCheck"><input id="pIce" type="checkbox" ${st.frozen?'checked':''}>Usar mi congelador · ${frozen}</label></div></details></div>
    ${st.frozen?`<p class="pNote">${frozen?'Al generar, se priorizan los táperes con referencias de Mercadona. La compra incluye la parte que falta por preparar. Confirma el táper en Hoy para descontarlo una sola vez.':'Anota tus raciones congeladas en Mi congelador. Mientras tanto se usarán las del recetario.'}</p>`:''}
    ${weekNav()}<div class="pWeekLabel"><h3>${dayNames[active]}</h3>${undo?btn('undo','Deshacer último cambio','','','pText'):''}</div>
    ${active===Agenda.weekIndex()&&Object.keys(Agenda.log()).length?'<p class="pNote">Aquí ves la semana tipo. Consulta lo que has comido y reajusta las tomas pendientes en <a class="pText" href="#hoy">Hoy</a>.</p>':''}
    ${balance()}
    <div class="pCards">${current().map((m,s)=>mealCard(m,s,used)).join('')}</div>
    <button class="snackShelf" data-ui="gallery"><span class="shelfPics"><img src="img/${470}.webp" alt=""><img src="img/${446}.webp" alt=""><img src="img/${488}.webp" alt=""></span><span><b>Desayunos y meriendas</b><small>${snacks.length} recetas · Tostadas francesas, bocadillos y bizcochos</small></span>${ico('next')}</button>
    <div class="pControls pBottom">${btn('use','Pasar a Mi día','check','','btn dark')}<a class="btn" href="#cesta">${ico('basket')} Compra del menú</a>${filled?btn('clear','Vaciar día','','','pText'):''}</div>
    <p class="pNote">Es una semana tipo. Los básicos usan un cacito de 30 g cuando llevan Evowhey. Los objetivos son editables y las cantidades orientativas. Los totales se redondean después de sumar. El menú automático usa productos de Mercadona, el pan de cristal de bonÀrea y tu Evowhey de HSN. Algunas cifras son estimaciones o datos colaborativos. Las comidas fijadas se respetan. El menú y el registro de Mi día se guardan por separado en este navegador. La energía declarada puede diferir del cálculo por macros. Las imágenes de los platos son ilustraciones generadas con IA. Las fotos de productos se cargan al abrir su ficha y requieren conexión. Las cantidades corresponden a la lista, y el tiempo indicado no incluye el reposo ni la congelación.</p>`;
   $('#pSimple').onchange=e=>{st.simple=e.target.checked;save();notify(st.simple?'Básicos al generar el menú':'Toda la variedad al generar')};
   $('#pIce').onchange=e=>{st.frozen=e.target.checked;save();menu()};
 }
 const credits=()=>`<p class="pNote">Datos de <a href="https://world.openfoodfacts.org/" target="_blank" rel="noopener">Open Food Facts y sus colaboradores</a> · <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL 1.0</a>. Las fichas incluyen la fuente disponible. El surtido y la composición pueden cambiar. Comprueba el envase. Precios orientativos de Mercadona y bonÀrea del 13/12/2026, sin código postal.</p>`;
 const sections={
   'Panadería':p=>!!p.bakery,
   'Congelados':p=>p.frozen,
   'Mis lácteos':p=>[menuFoods.milk,menuFoods.yogurt,menuFoods.quark].includes(p.code)
 };
 const cats=[...Object.keys(sections),...[...new Set(products.map(p=>p.cat))].sort((a,b)=>a.localeCompare(b,'es'))];
 const categoryOf=t=>t.dataset.section||categoryImages[t.dataset.cat];
 const sideLabel=(x,g)=>{
   const label=ricePack(x)&&sidePresets[x].find(([,weight])=>weight===g)?.[0];
   return sides[x][0]+(label?' · '+label:'');
 };
 const priority=p=>p.code==='8480000137784'?0:p.code==='8402001042041'?1:p.code==='8402001017223'?2:p.bakery||p.cat==='Patatas y boniato'||p.cat==='Verduras'?3:4;
 const productAliases=p=>[p.code===steviaCode?'stevia edulcorante granulado eritritol en polvo':'',p.bakery?'panadería horno pan':'', p.frozen?'congelados congeladas':'',
   p.code==='8480000137784'?'kebav kebap kebab':'',p.code==='BA-8171'?'barra chapata xapata bon area':p.bakery==='rolls'?'minipanecillos panecillos':'',
   p.code==='8402001042041'?'boniato frito tiras':'',p.code==='8402001017223'?'airfryer air fryer':''].join(' ');
 const catalogControls=()=>`<div class="pFilters"><label class="pFind">${ico('search')}<input type="search" aria-label="Buscar producto o código de barras" placeholder="Producto o código de barras" value="${escape(phrase)}"></label><label class="pSelect"><select aria-label="Categoría de producto"><option value="">Todas las categorías</option>${cats.map(c=>`<option ${filterCat===c?'selected':''}>${escape(c)}</option>`).join('')}</select>${ico('down')}</label>
 <label class="pSelect"><select aria-label="Ordenar productos">${['Recomendados','Más proteína','Más hidratos','Menos hidratos','Menos grasa','Menos calorías','Nombre A-Z'].map((t,i)=>`<option value="${i}" ${+orderBy===i?'selected':''}>${t}</option>`).join('')}</select>${ico('down')}</label></div>
 <div class="quickTypes shopSections">${Object.keys(sections).map(title=>`<button type="button" data-section="${title}" aria-pressed="${filterCat===title}">${title==='Congelados'?ico('ice'):title==='Panadería'?ico('bake'):''}${title}</button>`).join('')}</div>
 <label class="pCheck unconfirmed"><input type="checkbox" data-expand-market>Incluir referencias sin tienda confirmada</label><div class="pHits" aria-live="polite"></div><div class="pResults"></div>`;
 function catalog(root,onChoose){
   const [q,c,o]=root.querySelectorAll('.pFilters input,.pFilters select');
   const more=root.querySelector('[data-expand-market]');
   more.onchange=()=>{limit=36;redraw()};
   function redraw(){
     const parts=word(phrase).split(' ').map(t=>t.length>4?t.replace(/s$/,''):t);
     const list=products.filter(p=>(more.checked||storeReady(p))&&(!filterCat||(sections[filterCat]?sections[filterCat](p):p.cat===filterCat))&&parts.every(v=>norm(p.name+' '+p.cat+' '+p.code+' '+(p.shopName||'')+' '+(p.type==='fitia'?'proteina en polvo whey':p.link?(p.store||'Mercadona'):'')+' '+(p.name.includes('Nuez')?'nueces':'')+' '+productAliases(p)).includes(v))&&(!onChoose.unit||p.unit===onChoose.unit));
     if(!+orderBy&&(filterCat==='Congelados'||filterCat==='Pan y tortillas'))list.sort((a,b)=>priority(a)-priority(b));
     const sort=[null,[1,-1],[2,-1],[2,1],[3,1],[0,1]][+orderBy];
     if(sort)list.sort((a,b)=>sort[1]*(a.values[sort[0]]-b.values[sort[0]]));
     if(+orderBy===6)list.sort((a,b)=>a.name.localeCompare(b.name,'es'));
     root.querySelector('.pHits').textContent=list.length?(list.length===1?'1 producto':list.length+' productos')+' · por 100 g, 100 ml o unidad':'Sin coincidencias. Prueba otro término o categoría.';
     const res=root.querySelector('.pResults');
     res.innerHTML=list.slice(0,limit).map(p=>`<button class="pFood" data-code="${p.code}"><div>${(p.bakery||p.frozen||sections['Mis lácteos'](p))&&p.front?`<img loading="lazy" decoding="async" class="catalogPhoto" src="${escape(p.front)}" alt="" referrerpolicy="no-referrer">`:''}<span class="pMeta">${escape(p.cat)} · ${p.link?(p.store||'Mercadona'):p.type==='fitia'?'HSN':'Tienda sin confirmar'} · ${mrk(p)}</span><strong>${escape(p.name)}</strong><small>${p.size?fmt(p.size)+' '+p.unit:'Formato sin confirmar'}${p.price?' · '+euro(p.price):''}</small></div>${macros(p.values)}<span class="pOpen">${ico('plus')}</span></button>`).join('')+(limit<list.length?'<button class="btn" data-more>Mostrar más</button>':'');
     res.onclick=e=>{
       const b=e.target.closest('button');
       if(b?.dataset.code)onChoose(foods.get(b.dataset.code));
       if(b?.hasAttribute('data-more')){limit+=36;redraw()}
     };
   }
   q.oninput=()=>{phrase=q.value;limit=36;redraw()};
   const tabs=root.querySelectorAll('[data-cat],[data-section]');
   c.onchange=()=>{filterCat=c.value;limit=36;tabs.forEach(t=>t.setAttribute('aria-pressed',String(categoryOf(t)===filterCat)));redraw()};
   tabs.forEach(t=>t.onclick=()=>{const cat=categoryOf(t);c.value=filterCat===cat?'':cat;c.onchange()});
   o.onchange=()=>{orderBy=o.value;limit=36;redraw()};
   redraw();
 }
 function shop(){
   personal.innerHTML=heading('Productos')+`<p class="pLead">El catálogo muestra los productos de Mercadona, el pan de cristal de bonÀrea y tu Evowhey de HSN. Abre un producto para ver su envase y calcular tu ración.</p><div class="pCategories">${categoryImages.map((cat,i)=>`<button data-cat="${i}" aria-pressed="${filterCat===cat}"><img loading="lazy" src="img/${418+i}.webp" alt="">${cat}</button>`).join('')}</div>${catalogControls()}${credits()}`;
   catalog(personal,p=>portionBox(p));
 }
 const ref=(u,t)=>/^https:\/\//.test(u||'')?`<a href="${escape(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`:'';
 function productInfo(p){
   return `<div class="pNote"><strong>${mrk(p)}</strong> · ${p.unit==='ud'?'por unidad':'por 100 '+p.unit}${/^\d{13}$/.test(p.code)?' · '+p.code:''}
   ${p.note?'<p>'+escape(p.note)+'</p>':''}${p.type==='base'?'<p>Macros orientativos del alimento. El peso comestible puede ser menor que el peso de compra.</p>':''}
   ${p.type==='off'?'<p>Datos colaborativos. Revisa la variedad y la base de peso en el envase antes de usarlos.</p>':''}
   <div class="pRefs">${p.link!==p.source?ref(p.source,'Ver fuente'):''}${ref(p.photo,'Ver etiqueta')}${ref(p.link,'Ver en '+escape(p.store||'Mercadona'))}${p.frontCredit?ref(p.frontCredit,'Fuente de la foto')+(p.type==='off'?ref('https://creativecommons.org/licenses/by-sa/3.0/','CC BY-SA 3.0'):''):''}</div></div>`;
 }
 // Usa los mismos tamaños de ración en Productos, el menú y las sustituciones.
 function portions(p){
   if(p.code===steviaCode)return [['Suave',.5],['Medio',1],['Intenso',1.5]];
   if(p.code===menuFoods.yogurt)return [['1 yogur',125],['2 yogures',250]];
   if(p.code===menuFoods.quark)return [['¼ tarrina',125],['½ tarrina',250]];
   if(p.code===menuFoods.milk)return [['1 vaso',250],['1 tazón',300]];
   if(p.code==='8480000137784')return [['⅓ bolsa',100],['½ bolsa',150]];
   if(p.code==='8402001043260')return [['2 brochetas',60],['4 brochetas',120]];
   const row=sideRows.find(([, , ,key])=>shoppingPairs[key]===p.code);
   return row?sidePresets[row[0]]:Bread.weights(p).slice(0,3).map(g=>[Bread.label(p,g),g]);
 }
 const portionButtons=(choices,unit='g')=>choices.map(([label,n])=>`<button type="button" data-weight="${n}">${escape(label)}<span>${fmt(n)}&nbsp;${unit}</span></button>`).join('');
 function portionBox(p){

   const box=$('#foodBox'),base=p.unit==='ud'?1:100;
   const before=mode?.index!=null&&mode.kind==='item'?draft.items[mode.index]:null;
   const q=before?(before[0]===p.code?before[1]:p.code===steviaCode?1:Math.max(1,Math.min(p.unit==='ud'?12:2500,Math.round(before[1]*foods.get(before[0]).values[0]*base/((foods.get(before[0]).unit==='ud'?1:100)*p.values[0]))))):p.type==='fitia'?30:base;
   const quick=mode?.kind==='ingredient'?[]:portions(p);
   const rice=sideRows.find(([x,,,key])=>ricePack(x)&&shoppingPairs[key]===p.code);
   const initial=mode?.kind==='ingredient'?by(draft.id).ingredients[mode.index][0]/4:
     before?.[0]===p.code?q:rice?wholeRice(rice[0],q):!before&&quick.length?quick[0][1]:Bread.nearest(p,q);
   box.innerHTML=`<div class="pTop"><div class="label">${escape(p.cat)}</div>${xBtn('foodClose','Cerrar producto')}</div>
   <div class="peekHero">${ProductCard.front(p)}<div><h2 id="foodTitle">${escape(p.name)}</h2><small>${ProductCard.status(p)}${ProductCard.variant(p)?' · '+escape(p.shopName):''}</small></div></div>
   <p class="pLead">${p.size?'Formato de '+fmt(p.size)+' '+p.unit:''}${p.price?' · '+euro(p.price):''}</p>
   <form id="pAmount"><label class="pField">Cantidad (${p.unit})<input type="number" step="any" min="0.01" max="${p.unit==='ud'?24:5000}" required inputmode="decimal" value="${initial}" ${mode?.kind==='ingredient'?'readonly':''}></label>
   ${quick.length?`<div class="sideQuick">${portionButtons(quick,p.unit)}</div>`:''}
   ${Bread.weights(p).length&&mode?.kind!=='ingredient'?'<p class="breadMeasure" aria-live="polite"></p>':''}
   ${before&&before[0]!==p.code?'<p class="pNote">Ración orientativa. Revisa la cantidad y los macros antes de guardar.</p>':''}
   <div id="pMeasure" aria-live="polite">${macros(p.values.map(v=>v*initial/base))}</div>
   <div class="pInline pPeekCompare">${ProductCard.button(p,initial)}Comparar con ${base} ${p.unit}</div>
   ${productInfo(p)}
   ${!mode?`<label class="pField">Añadir a<select name="where"><option value="day">Mi día · registro</option>${slots.map((t,i)=>`<option value="${i}">${dayNames[active]} · ${t}</option>`).join('')}</select></label>`:''}
   <button class="btn dark" type="submit">${ico('check')}${mode?'Usar en esta comida':'Añadir'}</button></form>`;
   const form=$('#pAmount'),input=form.querySelector('input');
   const weights=form.querySelectorAll('[data-weight]');
   input.oninput=()=>{
     const compare=form.querySelector('[data-info]');
     compare.disabled=!input.validity.valid;
     compare.dataset.amount=input.value;
     $('#pMeasure').innerHTML=input.validity.valid?macros(p.values.map(v=>v*+input.value/base)):'';
     weights.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.weight===+input.value)));
     const bread=form.querySelector('.breadMeasure');
     if(bread){
       const n=+input.value,label=Bread.label(p,n);
       bread.textContent=!input.validity.valid?'':label?label+' · '+qtyText(n,p):'Peso manual · '+qtyText(n,p);
     }
   };
   weights.forEach(b=>b.onclick=()=>{input.value=b.dataset.weight;input.oninput()});
   input.oninput();
   form.onsubmit=e=>{
     e.preventDefault();const n=+input.value;
     box.close();
     if(mode){
       if(mode.kind==='ingredient'){draft.changes??={};draft.changes[mode.index]=p.code}
       else{
         if(before)draft.items[mode.index]=[p.code,n];else draft.items.push([p.code,n]);
         if(before?.[0]===p.code){if(tpl(draft)!=null)draft.photo=tpl(draft)}
         else if(!draft.id){delete draft.photo;draft.title='Selección de productos'}
         delete draft.template;delete draft.extraStart;
       }
       mode=null;edit();return;
     }
     const where=form.elements.where.value;
     if(where==='day'){
       db.plan.push({picture:catPicture(p.cat),title:p.name+' · '+qtyText(n,p),values:round(p.values.map(v=>v*n/base))});
       save();location.hash='dia';notify('Producto añadido a Mi día');
     }else{
       checkpoint();const m=current()[+where]??={title:'Selección de productos',items:[]};
       m.items.push([p.code,n]);delete m.extraStart;delete m.template;delete m.photo;m.lock=true;if(!m.id)m.title='Selección de productos';adjust(current());
       save();location.hash='dieta';notify('Comida actualizada y fijada');
     }
   };
   if(!box.open)box.showModal();
   box.scrollTop=0;
 }
 const modal=()=>$('#editMeal');
 function open(content){
   const el=modal();el.innerHTML=content;if(!el.open)el.showModal();el.scrollTop=0;return el;
 }
 const bar=(t,back=false)=>`<div class="pTop"><h2 id="editTitle">${escape(t)}</h2>${xBtn(back?'backEdit':'cancelEdit',back?'Volver a la comida':'Cerrar')}</div>`;
 // La vista previa y el botón Guardar calculan el mismo día, sin tocar el original.
 function dayWithDraft(){
   const row=clone(current());
   row[which]={...clone(draft),lock:true};
   adjust(row);
   return row;
 }
 function sideShelves(choices){
   const kinds=new Set(choices.map(x=>referenceFor(shortSides[x]).bakery?'bakery':['veg','tubers'].includes(sideTypes[x])?'frozen':''));
   const controls=[['bakery','Panadería','bake'],['frozen','Congelados','ice']].filter(([key])=>kinds.has(key));
   return controls.length?`<div class="sideShelves">${controls.map(([key,title,icon])=>`<button type="button" data-shelf="${key}" aria-controls="shelfGrid" aria-expanded="false">${ico(icon)}${title}${ico('down')}</button>`).join('')}</div>
     <div id="shelfGrid" hidden></div>`:'';
 }
 function setupShelves(el,select){
   const buttons=el.querySelectorAll('[data-shelf]'),grid=el.querySelector('#shelfGrid');
   const close=()=>{if(grid){grid.hidden=true;grid.innerHTML=''}buttons.forEach(b=>b.setAttribute('aria-expanded','false'))};
   buttons.forEach(b=>b.onclick=()=>{
     const show=b.getAttribute('aria-expanded')!=='true';
     close();
     if(!show)return;
     b.setAttribute('aria-expanded','true');
     grid.hidden=false;
     const bakery=b.dataset.shelf==='bakery';
     grid.innerHTML=by(draft.id).options.map(x=>{
       const p=referenceFor(shortSides[x]);
       if(bakery?!p.bakery:!['veg','tubers'].includes(sideTypes[x]))return '';
       const g=bakery?p.unitWeight:100;
       return `<button type="button" data-pick-side="${x}" aria-pressed="${draft.x===x}">
         <img loading="lazy" src="${escape(p.front)}" alt="" referrerpolicy="no-referrer">
         <strong>${escape(sides[x][0])}</strong>
         <small>${fmt(g)} g · ${fmt(Math.round(p.values[0]*g/100))} kcal</small>
         <small>${bakery?(p.type==='label'?'Por '+(p.pieces===23?'rebanada':'pieza'):mrk(p)):fmt(p.values[3])+' g de grasa'}</small></button>`;
     }).join('');
     grid.scrollTop=0;
   });
   if(grid)grid.onclick=e=>{
     const pick=e.target.closest('[data-pick-side]');
     if(!pick)return;
     select.value=pick.dataset.pickSide;
     select.onchange();
     select.focus({preventScroll:true});
     select.scrollIntoView({block:'nearest'});
   };
   return close;
 }
 // Cambiar la guarnición solo modifica el borrador hasta guardar la comida.
 function editSide(el){
   const select=el.querySelector('#pSide');
   const fields=el.querySelector('#pSideDetails');
   const apply=el.querySelector('[data-ui="applyMeal"]');
   let anchor=sideReference(draft.x,draft.g);
   const closeShelf=setupShelves(el,select);
   const refresh=()=>{
     $('#pMealTotal').innerHTML=macros(values(draft));
     const preview=el.querySelector('#pDayPreview');
     preview.innerHTML=current().every((m,i)=>m||i===which)?adjustments(dayWithDraft()):'';
   };
   function renderSide(){
     const {x,g}=draft;
     apply.disabled=false;
     if(!x){fields.innerHTML='';refresh();return}
     const product=referenceFor(shortSides[x]);
     const quick=portionButtons(sidePresets[x]);
     fields.innerHTML=`<div class="sideDetail">
      <div class="sideProduct">${ProductCard.button(product,g,true)}<div>
        <strong>${escape(product.shopName||product.name)}</strong>
        <span id="sideHelp"></span>
      </div></div>
      <label class="pField sideQty" for="pSideQ">Gramos por ración
       <input type="number" step="${product.bakery?'0.5':'1'}" inputmode="${product.bakery?'decimal':'numeric'}" min="1" max="500" required id="pSideQ" aria-describedby="sideHelp" value="${g}">
      </label>
      ${quick?`<div class="sideQuick">${quick}</div>`:''}
      <div class="sideSummary" aria-live="polite"></div>
     </div>`;
     const input=fields.querySelector('#pSideQ');
     const picture=fields.querySelector('[data-info]');
     const summary=fields.querySelector('.sideSummary');
     const buttons=fields.querySelectorAll('[data-weight]');
     function details(){
       const q=draft.g;
       picture.dataset.amount=q;
       fields.querySelector('#sideHelp').textContent=sideHint(x,q);
       const [k,,c,f]=product.values.map(v=>v*q/100);
       const switched=anchor&&anchor.x!==x;
       const unit=Bread.label(product,q)||(ricePack(x)&&sidePresets[x].find(([,n])=>q===n)?.[0]);
       summary.innerHTML=`<strong>${unit?unit+' · ':''}${fmt(k)} kcal · ${fmt(c)} g de hidratos · ${fmt(f)} g de grasa</strong>`;
       if(unit)summary.innerHTML+='<span>Al guardar se mantiene esta cantidad. Si el día está completo, se ajustan las otras comidas libres.</span>';
       if(switched){
         const difference=i=>{
           const delta=dec((product.values[i]*q-sides[anchor.x][i+2]*anchor.g)/100);
           return (delta>0?'+':'')+fmt(delta||0);
         };
         summary.innerHTML+=`<span>Respecto a ${fmt(anchor.g)} g de ${escape(shortSides[anchor.x])}</span>
          <span class="sideDelta">${difference(0)} kcal · ${difference(2)} g de hidratos · ${difference(3)} g de grasa</span>`;
       }
       buttons.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.weight===q)));
     }
     input.oninput=()=>{
       const valid=input.validity.valid;
       apply.disabled=picture.disabled=!valid;
       if(!valid){summary.textContent=product.bakery?'Introduce de 1 a 500 g en pasos de medio gramo.':'Introduce de 1 a 500 g, sin decimales.';el.querySelector('#pDayPreview').innerHTML='';return}
       draft.g=+input.value;
       anchor=sideReference(x,draft.g);
       details();refresh();
     };
     buttons.forEach(b=>b.onclick=()=>{input.value=b.dataset.weight;input.oninput()});
     details();refresh();
   }
   select.onchange=()=>{
     closeShelf();
     draft.x=+select.value;
     draft.g=servingSide(anchor?.x,anchor?.g,draft.x);
     anchor??=sideReference(draft.x,draft.g);
     renderSide();
   };
   renderSide();
 }
 function edit(){
   mode=null;
   const r=draft.id?by(draft.id):null;
   const el=open(bar(slots[which])+`<p class="pLead">${dayNames[active]} · ${escape(title(draft))}</p>
   <div id="pMealTotal" aria-live="polite">${macros(values(draft))}</div>
   <div class="pControls">${which%2?btn('chooseRecipe',r?'Cambiar receta':'Elegir receta','book'):btn('browse','Ver desayunos y meriendas','book',which)}${r?btn('noRecipe','Quitar receta','','','pText'):''}</div>
   ${r?`<div class="pBase"><div class="pTop"><strong>${escape(r.name)}</strong><small>1 ración</small></div>
     ${r.options.length?`<label class="pField sideChoice">Guarnición<select id="pSide">${sideSelect(r.options,draft.x)}</select></label>
     ${sideShelves(r.options)}<div id="pSideDetails"></div>`:'<p class="pNote">Plato completo, sin guarnición adicional.</p>'}
     <details id="pIngredients"><summary>Ingredientes de la receta · adaptar productos</summary><p class="pNote">Para usar la etiqueta de un producto, elige la misma variedad, unidad y preparación. La cantidad se mantiene. El resto de los ingredientes conserva su valor original.</p>
     ${r.ingredients.map(([q,u,k],i)=>{
       const code=draft.changes?.[i],match=referenceFor(k);
       return `<div class="pIng">${ProductCard.button(foods.get(code)||match,q/4)}<div>${escape(k)} · ${qty(q/4,u)}
       ${code?`<small>Usando ${escape(foods.get(code).name)}</small>`:match?`<small>${match.link?(match.store||'Mercadona'):mrk(match)} · ${escape(match.name)}</small>`:''}</div>${['g','ml'].includes(u)&&k!=='agua'?btn(code?'restore':'ingredient',code?'Restaurar':'Cambiar','',i,'pText'):''}</div>`;
     }).join('')}</details></div>`:''}
   ${draft.items.map(([code,n],i)=>{const p=foods.get(code),pieces=Bread.label(p,n);return `<div class="pIng">${ProductCard.button(p,n)}<div><strong>${escape(p.name)}</strong><small>${pieces?pieces+' · ':''}${qtyText(n,p)} · ${Math.round(p.values[0]*n/(p.unit==='ud'?1:100))} kcal</small><div class="pInline">${btn('quantity','Cantidad y ficha','',i,'pText')}${btn('swap','Sustituir','',i,'pText')}</div></div>${xBtn('removeItem','Quitar '+p.name,i)}</div>`}).join('')}
   <div class="pControls">${btn('addItem','Añadir producto','plus')}${which%2&&!isSandwich(r)?btn('addItem','Añadir congelado','ice','Congelados'):''}</div>
   <div id="pDayPreview"></div>
   <p class="pNote">Al guardar se fija esta comida. Si el día está completo, se ajustan las cantidades de las demás tomas libres.</p>
   <div class="pControls">${btn('applyMeal','Guardar comida','check','','btn dark')}${current()[which]?btn('dropMeal','Vaciar comida','','','pText'):''}</div>`);
   if(r?.options.length)editSide(el);
   else if(draft.items.length&&current().every((m,i)=>m||i===which))el.querySelector('#pDayPreview').innerHTML=adjustments(dayWithDraft());
   el.querySelector('[data-ui="applyMeal"]').disabled=!r&&!draft.items.length;
 }
 function chooseRecipe(){
   const el=open(bar('Elegir receta',true)+`<label class="pFind">${ico('search')}<input type="search" placeholder="Receta o ingrediente" aria-label="Buscar receta"></label>
   <label class="pField">Mostrar<select><option value="all">Todo el recetario</option><option value="rapidas">Rápidas · 5–15 min</option><option value="roner">Roner</option><option value="ice">Mi congelador</option><option value="fav">Mis favoritas</option><option value="full">100 % congelables</option><option value="pie">Pasteles</option></select></label><div class="pMatches"></div>`);
   const input=el.querySelector('input'),sel=el.querySelector('select');
   function paint(){
     const results=order.filter(r=>({all:true,roner:!!r.roner,rapidas:!!r.quick,ice:!isSandwich(r)&&db.ice.some(f=>!f.previous&&f.id===r.id),fav:isFav(r.id),full:r.mode==='full',pie:r.pie})[sel.value]&&word(input.value).split(' ').every(k=>r.key.includes(k)));
     el.querySelector('.pMatches').innerHTML=results.map(r=>`<button data-ui="selectRecipe" data-v="${r.id}"><img src="img/${r.id}.webp" loading="lazy" alt=""><span>${escape(r.name)}<small>${r.kcal} kcal${isSandwich(r)?'':' · '+storageName[r.mode]}</small></span></button>`).join('')||'<p class="pNote">No hay recetas con estos filtros.</p>';
   }
   input.oninput=sel.onchange=paint;paint();
 }
 function chooseFood(kind,index,section=''){
   mode={kind,index};
   const code=kind==='ingredient'?shoppingPairs[by(draft.id).ingredients[index][2]]:index!=null?draft.items[index][0]:null;
   phrase='';filterCat=section||foods.get(code)?.cat||'';orderBy='';limit=36;
   if(kind==='item'&&sections['Mis lácteos'](foods.get(code)||{}))filterCat='Mis lácteos';
   const el=open(bar('Elegir producto',true)+catalogControls());
   const fn=p=>portionBox(p);
   if(kind==='ingredient')fn.unit=by(draft.id).ingredients[index][1];
   catalog(el,fn);
 }
 function goals(){
   const el=open(bar('Objetivos diarios')+`<p class="pLead">Compartidos con Mi día. Los cambios se aplican al volver a generar el menú.</p><form class="pGoals">
   ${names.map((n,i)=>`<label class="pField">${n} (${i?'g':'kcal'})<input name="goal${i}" type="number" required min="1" max="20000" step="1" inputmode="numeric" value="${db.goal[i]}"></label>`).join('')}
   <p class="pNote" id="pEnergy"></p><button class="btn dark">Guardar objetivos</button></form>`);
   const form=el.querySelector('form');
   const vals=()=>Array.from(form.querySelectorAll('input'),i=>+i.value);
   function check(){const [k,p,c,f]=vals();$('#pEnergy').textContent='Esos macros equivalen a unas '+fmt(4*p+4*c+9*f)+' kcal. El menú usa cuatro comidas y busca la combinación más cercana a tus objetivos.'}
   form.oninput=check;check();form.onsubmit=e=>{e.preventDefault();db.goal=vals();save();el.close();menu();notify('Objetivos guardados')};
 }
 function basket(){
   const indices=range==='week'?weekDays:[active],{rows,price,priced,batches}=shopping(indices);
   const planned=indices.filter(d=>state().week[d].some(Boolean)).length;
   const info=row=>{
     if(!row.packs)return '';
     const p=foods.get(row.code);
     const pack=p.bakery&&p.pieces===1?(row.packs===1?' pieza':' piezas'):(row.packs===1?' envase':' envases');
     const n=p.packUnit&&row.q/p.packUnit;
     const units=Number.isInteger(n)?' · '+n+' '+(p.frozen?'bolsita':'vasito')+(n===1?'':'s'):row.breadLabel?' · '+row.breadLabel:'';
     return units+' · '+row.packs+pack+' de '+fmt(p.size)+' '+row.unit+(row.cost?' · '+euro(row.cost):'');
   };
   const prefix=range==='week'?'week:':active+':';
   const tick=row=>prefix+row.key+'|'+row.q;
   personal.innerHTML=heading('Compra del menú')+`<div class="pControls">${['week','day'].map((r,i)=>btn('range',i?dayNames[active]:'Semana','',''+r,'btn'+(range===r?' dark':''))).join('')}<a class="pText" href="#compra">Compra manual</a><a class="pText" href="#despensa">Despensa</a></div>
    ${rows.length?`${Hogar.budget(price,priced,rows.length,range)}<div class="pCost"><div><span>Coste parcial de envases</span><strong>${euro(price)}</strong></div><div>${priced} de ${rows.length} alimentos con precio<br>${planned} ${planned===1?'día planificado':'días planificados'}</div></div>
    <p class="pNote">Precios orientativos del 13/12/2026. El total incluye envases completos con precio conocido, después de descontar tu despensa y las tomas registradas en Hoy. Los pesos de frescos son aproximados. Revisa mermas y pesos escurridos. Para el arroz que cuezas en casa, la compra indica el peso en seco estimado. Los vasitos y el arroz congelado se cuentan tal como se venden.</p>
    ${batches.size?`<details class="pBase"><summary>Qué cocinar · ${batches.size} recetas</summary>${[...batches.entries()].map(([id,n])=>`<div class="pIng"><a href="#receta-${id}" data-batch="${n}">${escape(by(id).name)}</a><b>× ${n}</b></div>`).join('')}</details>`:''}
    <div class="pTop"><h3>Ingredientes</h3>${btn('copyShop','Copiar pendientes','copy')}</div><textarea hidden readonly id="pCopy"></textarea>
    <div class="pBuy">${rows.map((r,i)=>`<div class="pBuyRow">${ProductCard.button(foods.get(r.code)||referenceFor(r.name),r.q)}<label><input type="checkbox" data-shop="${i}" ${state().ticked.includes(tick(r))?'checked':''}><span>${escape(r.name)}<small>${qty(r.q,r.unit)}${info(r)}</small></span></label></div>`).join('')}</div>
    ${btn('resetShop','Desmarcar todo','','','pText')}<p class="pNote">La lista se actualiza al cambiar el menú. ${state().frozen?'Se omiten los ingredientes ya congelados. Se incluyen las guarniciones y lo que se prepara al servir.':''} Se mantiene separada de la compra manual.</p>`:`<div class="pBase">${planned?'El menú está cubierto. Revisa tus raciones y tu despensa.':'Todavía no hay comidas para este periodo.'} <a class="pText" href="#dieta">Volver a Mi dieta</a></div>`}`;
   $$('[data-shop]').forEach(x=>x.onchange=()=>{const k=tick(rows[+x.dataset.shop]);state().ticked=state().ticked.filter(s=>s!==k);if(x.checked)state().ticked.push(k);save()});
   const reset=personal.querySelector('[data-ui="resetShop"]');
   if(reset)reset.onclick=()=>{state().ticked=state().ticked.filter(s=>!s.startsWith(prefix));save();basket()};
   const copy=personal.querySelector('[data-ui="copyShop"]');
   if(copy)copy.onclick=async()=>{
     const txt=rows.filter(r=>!state().ticked.includes(tick(r))).map(r=>r.name+' · '+qty(r.q,r.unit)+info(r)).join('\n');
     if(!txt){notify('Todo marcado');return}
     try{await navigator.clipboard.writeText(txt);notify('Compra copiada')}
     catch{const a=$('#pCopy');a.hidden=false;a.value=txt;a.select();notify('Selecciona el texto y cópialo')}
   };
 }
 function checkpoint(){undo={week:clone(state().week),active}}
 function commit(){save();menu()}
 function transfer(){
   // Redondear de forma acumulada mantiene el mismo total en la ficha y en Mi día.
   const entries=current().flatMap((m,i)=>{
     if(!m)return [];
     const desc=[title(m),m.x?qty(m.g,'g')+' de '+shortSides[m.x]:'',...m.items.map(([c,n])=>foods.get(c).name+' '+qtyText(n,foods.get(c)))].filter(Boolean).join(' · ');
     const end=round(sum(current().slice(0,i+1))),start=round(sum(current().slice(0,i)));
     return [{picture:picture(m,i),title:slots[i]+' · '+desc,values:end.map((x,j)=>dec(x-start[j]))}];
   });
   if(!entries.length){notify('Elige al menos una comida');return}
   if(db.plan.length&&!confirm('¿Sustituir las '+db.plan.length+' entradas de Mi día por el menú de '+dayNames[active].toLowerCase()+'?'))return;
   db.plan=entries;save();location.hash='dia';
 }
 function reconcile(){
   let changed=false;
   for(const row of state().week)for(const m of row){
     if(!m)continue;
     for(const a of m.items)if(legacyProducts[a[0]]){a[0]=legacyProducts[a[0]];changed=true}
     for(const [i,c] of Object.entries(m.changes||{}))if(legacyProducts[c]){m.changes[i]=legacyProducts[c];changed=true}
     const valid=m.items.filter(([code])=>foods.has(code));
     if(valid.length!==m.items.length){changed=true;m.items=valid;delete m.template}
     for(const [i,c] of Object.entries(m.changes||{}))if(!foods.has(c)){delete m.changes[i];changed=true}
   }
   // Adapta una vez las recetas automáticas anteriores. Conserva los gramos
   // ajustados, los extras y las elecciones manuales. Mi día es un histórico.
   if(!state().portionDefaults){
     for(const row of state().week){
       let updated=false;
       for(const i of [0,2]){
         const meal=row[i];
         if(meal?.template==null||!snacks[meal.template])continue;
         const next=breakfast(meal.template);
         const previous=meal.items;
         const retired=['8480000212566','8480000109224','8480000156624','8480000200419','8402001019067'];
         if(!previous.some(([c])=>retired.includes(c)))continue;
         const count=next.items.length+(previous.some(([code])=>code==='8402001019067')&&meal.template!==79?1:0);
         const original=previous.slice(0,count);
         next.items.forEach(a=>{
           const old=original.find(([code])=>code===a[0]);
           if(old)a[1]=old[1];
           else if(a[0]===menuFoods.milk)a[1]=original.find(([code])=>code==='8480000109224')?.[1]??a[1];
           else if([menuFoods.quark,menuFoods.yogurt].includes(a[0]))a[1]=original.find(([code])=>retired.includes(code)&&code!=='8480000109224')?.[1]??a[1];
         });
         meal.title=next.title;
         meal.items=next.items.concat(previous.slice(count));
         updated=true;
       }
       for(const i of [1,3]){
         const meal=row[i];
         if(!meal?.lock&&meal?.x&&ricePack(meal.x)&&wholeRice(meal.x,meal.g)!==meal.g){
           meal.g=wholeRice(meal.x,meal.g);updated=true;
         }
       }
       if(updated){adjust(row);changed=true}
     }
     state().portionDefaults=true;
     if(!changed)save();
   }
   // Solo se normalizan las propuestas anteriores. Los pesos manuales,
   // las tomas fijadas y el historial de Mi día conservan sus cantidades.
   if(!state().breadDefaults){
     for(const row of state().week){
       let updated=false;
       for(const m of row){
         if(!m||m.lock)continue;
         if(m.x&&sideBread(m.x)){
           const g=Bread.nearest(sideBread(m.x),m.g);
           if(g!==m.g){m.g=g;updated=true}
         }
         if(m.template!=null)for(const item of m.items){
           const g=Bread.nearest(foods.get(item[0]),item[1],m.title);
           if(g!==item[1]){item[1]=g;updated=true}
         }
       }
       if(updated){adjust(row);changed=true}
     }
     state().breadDefaults=true;
     if(!changed)save();
   }
   if(changed){save();notify('Catálogo actualizado. Revisa tus productos y cantidades.')}
 }
 function view(){
   reconcile();
   if(page==='productos'){shop();return}
   if(page==='cesta'){basket();return}
   if(!state().started){state().started=true;if(!allDays().length)generate([active]);save()}
   menu();
 }
 const photoBox=document.getElementById('recipePhoto');
 function cancelEdit(){modal().close();draft=proposal=null}
 // Los clics en el relleno o los gestos que empiezan en la ficha no descartan la propuesta.
 function onBackdrop(box,close){
   const outside=e=>{
     if(e.target!==box)return false;
     const r=box.getBoundingClientRect();
     return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;
   };
   let startedOutside=false;
   box.addEventListener('pointerdown',e=>{startedOutside=outside(e)});
   box.addEventListener('pointercancel',()=>{startedOutside=false});
   box.addEventListener('click',e=>{
     if(startedOutside&&outside(e))close();
     startedOutside=false;
   });
 }
 onBackdrop(document.getElementById('editMeal'),cancelEdit);
 onBackdrop(photoBox,()=>photoBox.close());
 photoBox.querySelector('img').addEventListener('click',()=>photoBox.close());
 function dismiss(){for(const el of [photoBox,$('#productPeek'),$('#foodBox'),modal()])if(el?.open)el.close();mode=draft=proposal=null}
 document.addEventListener('click',e=>{
   const button=e.target.closest('[data-ui]');if(!button)return;
   const {ui,v}=button.dataset,i=+v;
   switch(ui){
     case 'useBreakfast':case 'useSnack':case 'useLunch':case 'useDinner':{
       const chosenSide=cur?.roner&&cur.id===i&&garnish?{id:i,x:garnish,g:grams}:null;
       history.replaceState(null,'','#dieta');route();
       which=({useBreakfast:0,useLunch:1,useSnack:2,useDinner:3})[ui];browseState={...initialPicker(),chosenSide};preview(i);break;
     }
     case 'gallery':
       if(page!=='dieta'){history.pushState(null,'','#dieta');route()}
       browse(0);break;
     case 'browse':browse(i);break;
     case 'switchSlot':browse(i,true);break;
     case 'methodSnack':methodSnack(i);break;
     case 'preview':browseState.top=modal().scrollTop;preview(i);break;
     case 'backBrowse':browse(which,true);break;
     case 'confirmSwap':
       if(!proposal)break;
       checkpoint();state().week[active]=proposal;proposal=null;modal().close();commit();
       notify('Menú actualizado · '+fmt(round(sum(current()))[0])+' kcal');
       personal.querySelector('.pWeekLabel').scrollIntoView({block:'start'});break;
     case 'day':active=i;menu();break;
     case 'goals':goals();break;
     case 'week':case 'new':{
       const indices=ui==='week'?weekDays:[active];
       if(indices.every(d=>state().week[d].every(m=>m?.lock))){notify('Desfija una comida para cambiarla');break}
       checkpoint();generate(indices);commit();notify(ui==='week'?'Semana preparada':'Día actualizado');break;
     }
     case 'undo':if(undo){active=undo.active;state().week=undo.week;undo=null;commit()}break;
     case 'use':transfer();break;
     case 'clear':checkpoint();state().week[active]=[null,null,null,null];commit();break;
     case 'range':range=v;basket();break;
     case 'lock':checkpoint();current()[i].lock=!current()[i].lock;commit();break;
     case 'edit':which=i;draft=clone(current()[which]||{items:[],title:'Selección de productos'});edit();break;
     case 'cancelEdit':cancelEdit();break;
     case 'openPhoto':{
       const src=button.querySelector('img'),big=photoBox.querySelector('img');
       big.src=src.currentSrc||src.src;big.alt=src.alt;
       photoBox.setAttribute('aria-label',src.alt);
       photoBox.showModal();break;
     }
     case 'closePhoto':photoBox.close();break;
     case 'backEdit':edit();break;
     case 'foodClose':$('#foodBox').close();break;
     case 'chooseRecipe':chooseRecipe();break;
     case 'selectRecipe':
       if(!draft.id&&draft.items.length&&!confirm('¿Sustituir los productos de esta comida por la receta?'))break;
       draft={...plate(i),items:draft.id?draft.items:[]};edit();break;
     case 'noRecipe':draft={title:'Selección de productos',items:draft.items};edit();break;
     case 'removeItem':draft.items.splice(i,1);delete draft.template;delete draft.extraStart;delete draft.photo;if(!draft.id)draft.title='Selección de productos';edit();break;
     case 'ingredient':chooseFood('ingredient',i);break;
     case 'restore':delete draft.changes[i];edit();$('#pIngredients').open=true;break;
     case 'swap':chooseFood('item',i);break;
     case 'quantity':mode={kind:'item',index:i};portionBox(foods.get(draft.items[i][0]));break;
     case 'addItem':chooseFood('item',null,v);break;
     case 'applyMeal':case 'dropMeal':
       checkpoint();
       if(ui==='dropMeal')current()[which]=null;
       else state().week[active]=dayWithDraft();
       modal().close();draft=null;commit();break;
   }
 });
 return {view,tabs,escape,dismiss,current,reconcile,itemList,picture,
   selectDay:d=>{active=d},invalidate:()=>{undo=null},
   galleryData,sweetNote,snackDetails,activeDay:()=>dayNames[active]};
})();
