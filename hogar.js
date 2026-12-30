'use strict';
const Hogar=(()=>{
 const A=Agenda,D=Diet,esc=Planner.escape,fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:1,useGrouping:'always'});
 const actions={};
 const btn=(act,text,n='',cls='',icon='')=>`<button type="button" class="btn ${cls}" data-act="${act}" data-n="${esc(n)}">${icon?ico(icon):''}${text}</button>`;
 const link=(url,text,icon='',cls='')=>`<a class="btn ${cls}" href="#${url}">${icon?ico(icon):''}${text}</a>`;
 const pic=(id,alt='')=>`<img src="img/${id}.webp" alt="${esc(alt)}">`;
 const box=()=>$('#actionBox');
 const total=v=>D.round(v).map((a,i)=>fmt(a)+(i?['',' g prot.',' g hidr.',' g grasa'][i]:' kcal')).join(' · ');
 const name=m=>m.id?by(m.id).name:m.title||'Comida personalizada';

 let release=()=>{},lastDate='',scanner=null;
 function open(title,html,wide=false){
   const el=box();
   el.classList.toggle('kitchen',wide);
   el.innerHTML=`<div class="jTop"><h2 id="boxTitle">${esc(title)}</h2><button class="round" data-act="close" aria-label="Cerrar">${ico('close')}</button></div><div class="jInside">${html}<p role="alert" id="boxError"></p></div>`;
   if(!el.open)el.showModal();
   el.scrollTop=0;
 }
 function close(){if(box().open)box().close();release();release=()=>{};stopCamera()}
 function onRoute(){if(box().open)close()}
 const sub={hoy:'Hoy',lotes:'Tandas',despensa:'Despensa',historial:'Historial',copias:'Copias'};
 function view(){
   lastDate=A.stamp();
   const st=D.state();
   if(page==='hoy'){
    Planner.reconcile();
    Planner.selectDay(A.weekIndex());
    if(!st.started){st.started=true;if(!st.week.flat().some(Boolean))D.generate([A.weekIndex()]);save()}
   }
   const head={hoy:'Hoy',lotes:'Cocinar en tandas',copias:'Copias locales',historial:'Historial',despensa:'Mi despensa'};
   personal.innerHTML=`<div class="jWrap"><div class="jTabs" role="navigation" aria-label="Organización">${Object.entries(sub).map(([k,t])=>`<a href="#${k}" ${page===k?'aria-current="page"':''}>${t}</a>`).join('')}</div>
    <div class="jTitle"><h1>${head[page]}</h1>${page==='hoy'?`<span>${A.date().toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})}</span>`:''}</div>
    ${({hoy:today,lotes:batch,despensa:pantry,copias:Copias.panel,historial:journal})[page]()}</div>`;
   if(page==='despensa')initPantry();
   if(page==='copias')$('#backupFile').onchange=async e=>{
    const f=e.target.files[0];e.target.value='';if(!f)return;
    try{open('Restaurar copia',await Copias.review(null,f))}
    catch(err){$('#backupError').textContent=err.message}
   };
 }
 function saveView(){save();view()}
 function levels(row,done){
   const sum=D.round(D.sum(row)),eaten=D.round(D.sum(done));
   return `<div class="jSummary"><div><strong>${fmt(eaten[0])}<small> / ${fmt(db.goal[0])} kcal</small></strong><span>${done.length} de 4 tomas</span></div>
    <progress max="${db.goal[0]}" value="${eaten[0]}"></progress>
    <section>${['Proteína','Hidratos','Grasa'].map((t,i)=>`<div>${t}<b>${fmt(eaten[i+1])} <small>/ ${db.goal[i+1]} g</small></b></div>`).join('')}</section>
    <details><summary>Con lo previsto · ${fmt(sum[0])} kcal</summary><p>${total(sum)}</p></details></div>`;
 }
 function today(){
  const row=A.day(),done=A.log(),reserve=A.upcoming(),tomo=reserve.filter(x=>x.n===1);
  const count=Object.values(D.stock()).reduce((a,b)=>a+b,0);
  const kidsInFreezer=db.ice.reduce((n,f)=>n+(!f.previous&&by(f.id)?.kids?f.n:0),0);
  const saucesInFreezer=db.ice.reduce((n,f)=>n+(!f.previous&&by(f.id)?.sauce?f.n:0),0);
  const stockAlert=Object.entries(D.stock()).filter(([,n])=>n<=3).sort((a,b)=>a[1]-b[1]);
  const missing=D.shopping([A.weekIndex()]).rows.filter(x=>x.code&&A.stock(x.code)>0);
  return `<div class="jMain"><section class="jDay">${levels(row,Object.values(done).map(e=>e.meal))}
   <div class="jHeading"><h3>Tu menú</h3>${btn('menu','Editar en Mi dieta','','jText','sort')}</div>
   ${row.some(Boolean)?'':btn('createToday','Proponer menú para hoy','','dark','dice')}
   ${row.map((m,s)=>{
    const frozen=reserve.find(x=>x.n===0&&x.s===s);
    const id=A.photo(m),image=id?Planner.picture(m,s):0;
    const caption=m?`${image?pic(image):''}<div><small>${D.slots[s]}${done[s]?' · Hecho':frozen?' · Del congelador':''}</small><h3>${esc(name(m))}</h3>
      <span>${fmt(D.values(m)[0])} kcal${m.x?' · '+qty(m.g,'g')+' de '+shortSides[m.x]:''}</span></div>`:`<div><small>${D.slots[s]}</small><h3>Elegir ${D.slots[s].toLowerCase()}</h3></div>`;
    const face=id?`<a href="#receta-${id}">${caption}</a>`:done[s]?`<div class="jFace">${caption}</div>`:btn('menu',caption,s,'jFace');
    return `<article class="jDish ${done[s]?'isDone':''}"><div>${face}
     ${done[s]?btn('undoEat','Deshacer',s,'jText'):m?btn('eat','Registrar',s,'jEat','check'):btn('menu','Elegir',s)}</div>
     <div class="jFoot">${m?`<details><summary>Ver cantidades</summary>${Planner.itemList(m)}<p>${total(D.values(m))}</p></details>`:''}
     ${done[s]?'':btn('outside','He comido otra cosa',s,'jText')}</div></article>`;
   }).join('')}
   ${Object.keys(done).length&&row.every(Boolean)&&row.some(m=>!m.lock)?btn('readjust','Reajustar lo que queda del día','','','sort'):''}
   <p class="jNote">Hoy registra lo que has comido por fecha. El simulador «Mi día» sigue siendo independiente.</p></section>
   <aside>
    ${!done[3]?`<button class="jCta" data-act="dinner">${pic(265)}<span><small>Según tus macros</small>¿Qué puedo cenar hoy?</span>${ico('next')}</button>`:''}
    ${link('rapidas','Comidas en 5–15 min','clock','jQuickLink')}
    <section class="jBox"><h3>Para mañana</h3>
    ${tomo.map(x=>`<div class="jRow">${pic(x.m.id)}<div><b>${esc(name(x.m))}</b><small>Pasa ${by(x.m.id).parts?'la base':'una ración'} a la nevera.</small></div></div>`).join('')}
    ${A.day(1).map(m=>m?.x?`<p>Prepara ${qty(m.g,'g')} de ${shortSides[m.x]}.</p>`:'').join('')}
    ${!A.day(1).some(Boolean)?'<p>Organiza el menú de mañana para ver qué preparar.</p>':!tomo.length?'<p>No hay táperes reservados para mañana.</p>':''}
    <div class="jActions">${btn('tomorrow','Ver menú') }${reserve.some(x=>x.n>0)?btn('calendar','Avisos','', '','day'):''}</div></section>
    <section class="jBox"><h3>${count+saucesInFreezer+kidsInFreezer} ${count+saucesInFreezer+kidsInFreezer===1?'ración congelada':'raciones congeladas'}</h3>
    ${saucesInFreezer||kidsInFreezer?`<p>Menú de adultos · ${count} · Salsas · ${saucesInFreezer} · Infantil · ${kidsInFreezer}</p>`:''}
    ${stockAlert.length?'<p>Quedan pocas raciones de estos platos.</p>':''}${stockAlert.slice(0,3).map(([id,n])=>`<p>${n} × ${by(+id).name}</p>`).join('')}
    ${!count?'<p>Planifica tu próxima tanda y anota los táperes cuando estén listos.</p>':!D.state().frozen?btn('priority','Usar mi congelador','','jText','ice'):''}
    <div class="jActions">${link('lotes','Cocinar en tandas','pot')}${link('infantil','Infantil','pot')}${link('roner','Roner','thermo')}${link('salsas','Salsas','pot')}${link('congelador','Ver todo')}</div></section>
    <section class="jBox"><h3>Para la compra</h3>${missing.slice(0,3).map(a=>`<p>Faltan ${qty(a.q,a.unit)} de ${esc(a.name)}.</p>`).join('')||'<p>Consulta qué necesitas para las tomas pendientes.</p>'}
    ${link('cesta','Compra del menú','basket')}</section>
   </aside></div>`;
 }
 function journal(){
  const entries=Object.entries(db.journal||{}).filter(([,row])=>Object.keys(row).length).sort(([a],[b])=>b.localeCompare(a));
  return entries.map(([k,v])=>`<details class="jBox"><summary>${new Date(k+'T12:00:00').toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long',year:'numeric'})} · ${fmt(Math.round(D.sum(Object.values(v).map(t=>t.meal))[0]))} kcal</summary>
   ${Object.entries(v).map(([s,{meal:m}])=>`<div class="jRow">${A.photo(m)?pic(A.photo(m)):''}<div><b>${D.slots[s]} · ${esc(name(m))}</b><small>${total(D.values(m))}</small></div></div>`).join('')}</details>`).join('')||'<p>Las comidas que registres en Hoy aparecerán aquí por fecha.</p>';
 }
 function preview(row){
   const v=D.round(D.sum(row));
   return `<div class="jPreview"><b>Previsión del día</b><p>${total(v)}</p>
    <p>${row.every(Boolean)?'Solo se ajustan las cantidades pendientes que no estén fijadas.':'Faltan comidas por elegir. Los totales son parciales.'}</p>
    ${row.map((m,s)=>m&&JSON.stringify(m)!==JSON.stringify(A.day()[s])?`<details><summary>${D.slots[s]} · ${fmt(D.values(m)[0])} kcal</summary>${Planner.itemList(m)}</details>`:'').join('')}</div>`;
 }
 let pending=null,dinners=[];
 function confirmFood(s,m,external=false){
  pending={s,m,day:A.stamp()};
  const ice=m.id&&!Object.keys(m.changes||{}).length&&D.stock()[m.id]>0;
  const frozen=A.upcoming().some(x=>!x.n&&x.s===s);
  open('Registrar '+D.slots[s].toLowerCase(),`<h3>${esc(name(m))}</h3>${Planner.itemList(m)}<p>${total(D.values(m))}</p>
  ${ice?`<label class="jCheck"><input id="takeLot" type="checkbox" ${frozen?'checked':''}> Descontar un táper de esta receta</label>`:''}
  ${!external&&Object.keys(db.pantry||{}).length?'<label class="jCheck"><input id="takeStock" type="checkbox" checked> Descontar los ingredientes disponibles de mi despensa</label>':''}
  ${preview(A.proposal(s,m))}
  ${btn('confirmFood','Registrar y ajustar','','dark','check')}`);
 }
 function outside(s){
   const items=[];
   open('He comido otra cosa',`<p>Registra lo que has tomado en esta comida. El resto del día se ajustará al confirmar.</p>
    <div class="jForm"><label>Buscar un producto<input type="search" id="realSearch" autocomplete="off" placeholder="Producto o código de barras"></label>
    <div id="realMatches"></div><div id="realList"></div></div>
    <details id="manualMacros"><summary>Introducir los macros a mano</summary>
    <form id="otherForm" class="jForm"><label>Descripción<input required maxlength="90" name="title" placeholder="Bocadillo en el taller"></label>
    <div class="jFields">${['Energía (kcal)','Proteína (g)','Hidratos (g)','Grasa (g)'].map((t,i)=>`<label>${t}<input name="v${i}" required min="${i?0:1}" max="${i?1000:10000}" type="number" step="0.1" inputmode="decimal"></label>`).join('')}</div>
    <button class="btn dark">Revisar el día</button></form></details>`);
   const input=$('#realSearch'),matches=$('#realMatches');
   const render=()=>{
    $('#realList').innerHTML=items.map(([code,q],i)=>{
     const p=foodIndex.get(code);
     return `<div class="jRow"><div><b>${esc(p.name)}</b><small>${qty(q,p.unit)}</small></div>${btn('dropReal','Quitar',i,'jText')}</div>`;
    }).join('')+(items.length?`<p>${total(D.values({items}))}</p>${btn('realReview','Revisar el día','','dark')}`:'');
    $('#manualMacros').hidden=!!items.length;
   };
   input.oninput=()=>{
    const options=lookup(input.value).slice(0,8);
    matches.innerHTML=options.map(p=>`<button class="jRow jOption" data-act="realProduct" data-n="${esc(p.code)}"><span>${esc(p.name)}</span>${ico('plus')}</button>`).join('')||(!input.value?'':'<p>Sin resultados. Puedes indicar los macros a mano.</p>');
   };
   actions.realProduct=code=>{
    const p=foodIndex.get(code);
    matches.innerHTML=`<form id="realQty" class="jForm"><label>${esc(p.name)} (${p.unit})<input name="amount" required type="number" min="0.01" max="5000" inputmode="decimal" step="0.01" value="${nutrientBase(p)}"></label><button class="btn">Añadir producto</button></form>`;
    $('#realQty').onsubmit=e=>{
     e.preventDefault();items.push([code,+e.target.elements.amount.value]);matches.replaceChildren();input.value='';render();
    };
   };
   actions.dropReal=i=>{items.splice(+i,1);render()};
   actions.realReview=()=>confirmFood(s,{title:items.map(([code])=>foodIndex.get(code).name).join(' + '),items});
   $('#otherForm').onsubmit=e=>{
    e.preventDefault();const f=new FormData(e.target);
    confirmFood(s,{title:f.get('title').trim().replace(/[<>"]/g,'')||'Comida personalizada',actual:[0,1,2,3].map(i=>+f.get('v'+i)),items:[]},true);
   };
 }

 function dinner(){
  const row=clone(A.day());
  if(row[3]?.lock){open('Cena fijada','<p>Desfija la cena en Mi dieta para poder sustituirla.</p>'+btn('menu','Ir a Mi dieta'));return}
  row[3]=null;
  const left=D.round(D.sum(row).map((q,i)=>db.goal[i]-q));
  const stock=D.stock();
  dinners=recipes.filter(r=>A.allowed(r.id)&&r.families.includes('Carne o pescado')).map(r=>{
    const options=[D.plate(r.id),{id:r.id,x:0,g:0,items:[]}];
    if(r.options.includes(8))options.push({id:r.id,x:8,g:Math.max(25,Math.min(100,5*Math.round((left[2]-r.carbs)*20/sides[8][4]))),items:[]});
    const score=m=>D.score(D.sum([...row.slice(0,3),m]));
    const best=options.sort((a,b)=>score(a)-score(b))[0];
    return {best,score:score(best)-A.rank(r.id)*.15-(stock[r.id]?1:0)};
  }).sort((a,b)=>a.score-b.score).slice(0,8).map(x=>x.best);
  open('¿Qué puedo cenar hoy?',`<p>Margen tras las tres primeras tomas registradas o previstas. Los valores negativos indican exceso.</p><b>${total(left)}</b>
    ${row.slice(0,3).some(m=>!m)?'<p>Faltan tomas por planificar. El margen puede cambiar.</p>':''}
    ${dinners.map((m,i)=>`<button class="jRow jOption" data-act="offer" data-n="${i}">${pic(m.id)}<span><b>${esc(name(m))}</b><small>${m.x?qty(m.g,'g')+' de '+shortSides[m.x]+' · ':''}${stock[m.id]?'Hay táper · ':''}${total(D.values(m))}</small></span>${ico('next')}</button>`).join('')}`);
 }
 function offer(i){
   const row=clone(A.day());row[3]=dinners[i];D.adjust(row);
   pending={row,day:A.stamp()};
   open('Propuesta de cena',`<div class="jRow">${pic(row[3].id)}<h3>${esc(name(row[3]))}</h3></div>${preview(row)}<div class="jActions">${btn('dinner','Volver')}${btn('chooseDinner','Usar esta cena','','dark')}</div>`);
 }

 function budget(price,priced,n,range){
  if(!db.budget||range!=='week')return '';
  const rem=db.budget-price;
  return `<div class="jPreview"><b>Presupuesto semanal de ${A.euro(db.budget)}</b><p>${rem>=0?'Margen':'Exceso'} de ${A.euro(Math.abs(rem))} con los precios conocidos.${n>priced?' Faltan '+(n-priced)+' precios.':''}</p>${link('despensa','Ajustar presupuesto')}</div>`;
 }
 function pantry(){
  const list=Object.keys(db.pantry||{}).map(c=>foodIndex.get(c)).filter(Boolean);
  const uses=libraryOrder.map(r=>{
    const v=A.needs(r);
    return {r,have:v.filter(a=>A.stock(a.code)>=a.q).length,missing:A.balance(v).length};
  }).filter(x=>x.have&&A.allowed(x.r.id)).sort((a,b)=>a.missing-b.missing||b.have-a.have).slice(0,6);
  return `<div class="jSplit"><div>
   <section class="jBox"><h3>Añadir existencias</h3><div class="jForm"><label>Nombre o código de barras<input type="search" id="panQuery" placeholder="Leche desnatada, avena…" autocomplete="off"></label>${btn('scan','Escanear código','','','search')}</div>
    <div id="panMatches"></div><p>Introduce lo que queda del envase. El menú y la compra manual descuentan las existencias por separado.</p></section>
   <section class="jBox"><h3>Presupuesto semanal</h3><form id="budgetForm" class="jActions"><input type="number" step=".01" min="0" max="5000" value="${+db.budget||''}" placeholder="Euros" aria-label="Presupuesto en euros"><button class="btn">Guardar</button></form>
   <p>La compra del menú muestra el margen según los precios disponibles. Deja el importe en blanco para quitar el límite.</p>${link('cesta','Revisar la compra','basket')}</section>
   </div><div><section class="jBox"><h3>En casa · ${list.length}</h3>
   ${list.map(p=>`<div class="jRow">${ProductCard.button(p,A.stock(p.code))}<div><b>${esc(p.name)}</b><small>${qty(A.stock(p.code),p.unit)}</small></div>${btn('product','Editar',p.code,'jText')}</div>`).join('')||'<p>Añade el primer producto para ver qué puedes preparar.</p>'}</section>
   ${uses.length?`<section class="jBox"><h3>Aprovecha lo que tienes</h3>${uses.map(({r,missing})=>`<a class="jRow" href="#receta-${r.id}">${pic(r.id)}<div><b>${esc(r.name)}</b><small>${missing?'Te falta'+(missing===1?' 1 ingrediente':'n '+missing+' ingredientes'):'Tienes todo para una ración'}</small></div></a>`).join('')}</section>`:''}</div></div>`;
 }
 const bar=p=>[p.code,p.ean,p.barcode].filter(Boolean).map(String);
 const pantryFoods=foodsMarket.filter(p=>!p.onlyRecipe&&!/^\+?proteínas|postre lácteo.*proteínas/i.test(p.name));
 function lookup(value){
   const q=word(value);
   return q?pantryFoods.filter(p=>bar(p).includes(q)||q.split(' ').every(t=>word([p.name,p.shopName,p.code].join(' ')).includes(t))).slice(0,15):[];
 }
 function initPantry(){
  const input=$('#panQuery');
  input.oninput=()=>{
   const q=word(input.value),options=lookup(input.value);
   $('#panMatches').innerHTML=options.map(p=>`<button class="jRow jOption" data-act="product" data-n="${esc(p.code)}"><span><b>${esc(p.name)}</b><small>${p.size?qty(p.size,p.unit):p.unit}${p.price?' · '+A.euro(p.price):''}</small></span>${ico('plus')}</button>`).join('')||(q?'<p>Sin coincidencias en el catálogo local. Prueba con el nombre.</p>':'');
  };
  $('#budgetForm').onsubmit=e=>{e.preventDefault();db.budget=+e.target.querySelector('input').value;saveView();notify('Presupuesto guardado')};
 }
 function product(code){
  const p=foodIndex.get(code);if(!p)return;
  stopCamera();
  open('Cantidad en casa',`<h3>${esc(p.name)}</h3><form id="panQty" class="jForm"><label>Cantidad total (${p.unit})<input required type="number" inputmode="decimal" min="0" max="999999" step="0.0001" value="${A.stock(code)||p.size||''}" id="available"></label>
   ${p.size?btn('pack','Añadir otro envase · '+qty(p.size,p.unit),p.size):''}
   <div class="jActions"><button class="btn dark">Guardar cantidad</button>${A.stock(code)?btn('removePan','Quitar',code,'jText'):''}</div></form>`);
  $('#panQty').onsubmit=e=>{
   e.preventDefault();const n=+$('#available').value;
   db.pantry??={};if(n)db.pantry[code]=n;else delete db.pantry[code];
   close();saveView();notify('Despensa actualizada');
  };
 }
 function stopCamera(){if(scanner){scanner.getTracks().forEach(t=>t.stop());scanner=null}}
 async function scan(){
  if(!window.BarcodeDetector||!navigator.mediaDevices?.getUserMedia){
   notify('Cámara no compatible. Escribe el código o el nombre.');$('#panQuery').focus();return;
  }
  open('Escanear producto','<video id="scanner" playsinline muted></video><p>Enfoca el código del envase. La imagen se procesa en el dispositivo.</p>');
  const video=$('#scanner');
  try{
   const detector=new BarcodeDetector({formats:['ean_13','ean_8','upc_a']});
   const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
   if(!video.isConnected||!box().open){stream.getTracks().forEach(t=>t.stop());return}
   scanner=stream;video.srcObject=stream;await video.play();
   while(scanner===stream&&box().open){
     const result=await detector.detect(video);if(scanner!==stream)return;
     const c=result[0]?.rawValue;
     if(c){const p=pantryFoods.find(p=>bar(p).includes(c));
      if(p)product(p.code);else{close();$('#panQuery').value=c;$('#panQuery').oninput();$('#panQuery').select()}
      return;
     }
     await new Promise(ok=>setTimeout(ok,240));
   }
  }catch{if(box().open&&video.isConnected){close();notify('No se pudo leer la cámara. Usa el buscador.');$('#panQuery').focus()}}
 }
 function batch(){
   const b=db.batchPlan;
   const opts=(list,n)=>list.map((t,i)=>`<option value="${i}" ${i===n?'selected':''}>${t}</option>`).join('');
   return `<div class="jSplit"><div><section class="jBox"><h3>Una sesión de cocina</h3>
   <form id="batchForm" class="jForm"><div class="jFields"><label>Día<select name="weekday">${opts(D.dayNames,b?.weekday??6)}</select></label>
   <label>Tiempo (min)<input type="number" required min="20" max="720" name="minutes" value="${b?.minutes||210}"></label>
   <label>Raciones totales<input type="number" required name="total" min="1" max="60" value="${b?.total||24}"></label>
   <label>Platos distintos<input type="number" required name="quantity" min="1" max="5" value="${b?.quantity||3}"></label></div>
   <label class="jCheck"><input name="onlyFav" type="checkbox" ${b?.onlyFav?'checked':''}>Solo mis favoritos</label>
   <button class="btn dark">${ico('dice')} ${b?'Proponer otra tanda':'Organizar mi tanda'}</button><span role="alert"></span></form>
   <p>Platos completos para congelar con carne o pescado. Hasta 12 raciones por plato. Los tiempos se estiman cocinando en serie y pueden aumentar si divides la tanda en varias ollas.</p>
   <div class="jActions">${link('tandas','Plan de 3 días')}${link('plan-invierno','Plan de invierno')}</div></section>
   ${b?.list.length?distribution(b):''}</div><div>${b?session(b):`<section class="jBox jIntro">${pic(265)}<h3>Del domingo al congelador</h3><p>Elige cuántas raciones quieres preparar. Aquí verás el orden de cocina, los ingredientes compartidos y la propuesta de reparto.</p></section>`}</div></div>`;
 }
 function distribution(b){
   const ids=A.rotation(b.list);
   return `<section class="jBox"><h3>Reparto sugerido</h3><p>Desde el ${D.dayNames[b.weekday].toLowerCase()}, primero comida y luego cena. Elige qué semana pasar al menú. Se respetan las tomas fijadas y las ya registradas.</p>
   ${ids.map((id,i)=>i%2?'':`<div class="jRow"><div><small>Día ${i/2+1} · ${D.dayNames[(b.weekday+i/2)%7]}</small><b>${by(id).name}</b>${ids[i+1]?'<br>'+by(ids[i+1]).name:''}</div></div>`).join('')}
   <div class="jActions">${Array.from({length:Math.ceil(ids.length/14)},(_,i)=>btn('useBatch','Revisar semana '+(i+1),i)).join('')}</div></section>`;
 }
 function session(b){
   let t=0;
   return `<section class="jBox"><h3>${D.dayNames[b.weekday]} · ${b.total-b.remaining} raciones</h3><p>Unos ${b.elapsed} min de ${b.minutes} disponibles.${b.remaining?' Quedan '+b.remaining+' raciones sin cubrir. Amplía el tiempo o los platos disponibles.':''}</p>
   ${b.list.map(({id,n,minutes,saved},i)=>{
    const start=t;t+=minutes;
    return `<div class="jBatch"><a class="jRow" href="#receta-${id}">${pic(id)}<div><small>Min ${start}–${t} · ${n} raciones</small><b>${by(id).name}</b></div>${ico('next')}</a>
     <div class="jActions">${btn('cookBatch','Cocinar',i,'','pot')}${saved?'<small>Ya anotado en el congelador</small>':btn('storeBatch','Ya lo he cocinado',i,'jText')}</div></div>`;
   }).join('')}
   ${b.list.length?`<p>Al anotar la tanda se descontarán de la despensa los ingredientes que marques. La lista incluye solo lo que quede por preparar.</p>${btn('buyBatch','Revisar ingredientes','','dark','basket')}`:''}</section>`;
 }
 function buyBatch(){
   const rows=new Map();
   for(const t of db.batchPlan.list.filter(x=>!x.saved))for(const a of A.needs(by(t.id),t.n)){
    const k=a.code||a.name+'_'+a.unit;
    if(rows.has(k))rows.get(k).q+=a.q;else rows.set(k,a);
   }
   const missing=A.balance([...rows.values()]),{cost,priced}=A.packs(missing);
   open('Compra de la tanda',`<p>${A.euro(cost)} en envases · ${priced} de ${missing.length} con precio. Ya se ha descontado tu despensa.</p>
    ${missing.map(a=>`<div class="jRow"><div><b>${esc(foodIndex.get(a.code)?.name||a.name)}</b><small>${qty(a.q,a.unit)} ${a.packs?'· '+a.packs+' env.':''}</small></div><b>${a.cost?A.euro(a.cost):'—'}</b></div>`).join('')||'<p>No falta nada para los platos pendientes.</p>'}
    ${missing.length?btn('buyConfirm','Añadir a mi compra','','dark'):''}<p>Al añadir platos, se conserva la mayor cantidad entre la tanda y tu lista manual. Al guardar las raciones en el congelador se retirará lo añadido, salvo si cambias la cantidad.</p>`);
 }
 function storeBatch(i){
   const t=db.batchPlan.list[i];if(!t||t.saved)return;
   const frozen=A.needs(by(t.id),t.n).filter(a=>A.stock(a.code));
   open('Anotar la tanda',`<h3>${by(t.id).name}</h3><p>Se guardarán ${t.n} raciones en tu congelador y se activará su uso en el menú.</p>
    ${frozen.map(a=>`<label class="jCheck"><input type="checkbox" data-consume="${esc(a.code)}" checked>Descontar ${qty(Math.min(A.stock(a.code),a.q),a.unit)} de ${esc(a.name)}</label>`).join('')}
    ${btn('storeConfirm','Confirmar raciones',i,'dark')}`);
 }
 function useBatch(k){
   const b=db.batchPlan,ids=A.rotation(b.list).slice(+k*14,(+k+1)*14),week=clone(D.state().week);
   let pos=0,summary='';
   for(let j=0;j<7&&pos<ids.length;j++){
    const d=(b.weekday+j)%7,row=week[d];
    for(const s of [1,3]){
     if(row[s]?.lock||A.used(d,s)||pos>=ids.length)continue;
     row[s]=D.plate(ids[pos++]);
     summary+=`<p>${D.dayNames[d]} · ${D.slots[s]} · ${name(row[s])}</p>`;
    }
    for(const s of [0,2])if(!row[s]&&!A.used(d,s)){
      const opt=D.snacks.filter(t=>A.allowed(t.image??(313+t.id))&&t.storeReady);
      const snack=opt.find(t=>t.id===(s===0?105:106))||opt.find(t=>t.id!==row[2-s]?.template);
      if(snack)row[s]=D.breakfast(snack.id);
    }
    const working=row.map((m,s)=>A.used(d,s)?{...A.used(d,s).meal,lock:true}:m);
    D.adjust(working);
   }
   pending={week};
   open('Revisar reparto',`<p>Se cambiarán ${pos} comidas y cenas libres. Se ajustarán las cantidades del día y se completarán los desayunos y meriendas que falten.</p>${summary}${pos?btn('commitBatch','Aplicar al menú','','dark'):''}`);
 }

 function tools(r){
   const c=A.price(r);
   return `<div class="jRecipe"><div class="jActions">${btn('cook','Modo cocina',r.id,'dark','pot')}${btn('rate',A.rating(r.id).taste?'Mi valoración':'Valorar',r.id,'','star')}</div>
    ${c.priced?`<small>${A.euro(c.cost)} por ración · ${c.complete?'estimación de la base':'coste parcial, '+c.priced+' de '+c.total+' ingredientes con precio'}</small>`:''}</div>`;
 }
 function rate(id){
   const current=A.rating(id),r=A.recipe(id);
   const options=(key,values)=>Object.entries(values).map(([v,t])=>`<label class="jCheck"><input type="radio" name="${key}" value="${v}" ${(current[key]||'')===v?'checked':''}>${t}</label>`).join('');
   open('Mi valoración',`<h3>${esc(r.name)}</h3><form id="rateForm">
   ${options('taste',{love:'Me encanta',yes:'La repetiría',no:'No me gusta','':'Sin valorar'})}
   ${['full','parts'].includes(r.mode)&&!isSandwich(r)?`<h4>Después de descongelar</h4>${options('thaw',{good:'Queda muy bien',bad:'Pierde textura','':'Sin probar'})}`:''}
   <label class="jCheck"><input type="checkbox" name="slow" ${current.slow?'checked':''}>Demasiado trabajo</label>
   <p>${r.kids?'La valoración se guarda en este dispositivo.':'El menú automático tendrá en cuenta tus valoraciones. Las recetas que no te gustan seguirán disponibles en el recetario.'}</p>
   <button class="btn dark">Guardar valoración</button></form>`);
   $('#rateForm').onsubmit=e=>{
    e.preventDefault();const f=new FormData(e.target);db.ratings??={};
    db.ratings[id]={taste:f.get('taste'),thaw:f.get('thaw')||'',slow:f.has('slow')};
    save();close();$('#sheet [data-act="rate"]').innerHTML=ico('star')+' Mi valoración';
   };
 }
 const reference='https://www.tefal.es/Ollas-a-presion/como-usar-una-olla-a-presion';
 function pressure(r){
   const step1='Trocea la ternera en dados de 3 cm. Para esta variante, cuece a presión solo la carne con el caldo líquido. Reserva las verduras y los espesantes para la cocción sin presión.';
   const step2='Aplica el mínimo de líquido y el límite de llenado del manual de tu olla. Si hace falta añade agua o divide la tanda. Para ternera estofada, la tabla de Tefal orienta a 35 min en nivel 2 desde que alcanza presión. Usa el programa y los tiempos de tu modelo.';
   const step3='Apaga y deja que pierda toda la presión según el manual antes de abrir. Comprueba que la carne esté tierna y alcance 75 °C en el centro. Si hace falta, termina sin presión. Retira la carne y conserva el caldo.';
   const steps=r.id===86?['En el caldo recuperado pon la cebolla, el apio y el ajo picados con el tomate concentrado. Cuece 15 minutos sin presión y tritura.','Incorpora el laurel y la zanahoria en rodajas. Cuece 20–25 minutos hasta que esté tierna. Devuelve la ternera a la cazuela.',r.steps.at(-1)]:
    r.id===108?['Pica la cebolla, el ajo y los tallos de perejil. Cuécelos con el tomate en el caldo recuperado 12 minutos sin presión y tritura.','Añade el laurel, la alcachofa y los guisantes por orden de tiempo de cocción, siguiendo los envases. Incorpora la carne, calienta bien el conjunto y añade el perejil. Retira el laurel.']:
    ['Tritura el pimiento sin semillas con el tomate, la cebolla, el ajo, el jengibre y la cayena. Pon la mezcla en una cazuela con el tomillo, el curry y el concentrado de tomate.','Cuece la salsa sin presión 15–20 minutos. Añade la carne y su caldo. Hierve suavemente 10 minutos más sin tapa y deja reducir al gusto.'];
   return [step1,step2,step3,...steps];
 }
 function air(r){
  if(r.id===61)return [...r.steps.slice(0,-1),'Para el gratinado final, reparte la mozzarella y coloca las mitades ya cocinadas en una sola capa en la freidora. Dora a 180 °C en tandas, revisando a los 3 minutos y después cada minuto hasta fundir el queso.'];
  return [...r.steps.slice(0,2).map((s,i)=>i?s:s.replace(/^Precalienta[^.]+\. /,'')),'Divide la masa en bases pequeñas que quepan planas en la cesta. Colócalas en un molde apto para tu freidora, sin papel suelto. Sigue el programa de pizza del fabricante para la masa fresca.','Reparte la salsa restante, el queso, la cebolla y el pollo cocinado. Hornea las pizzas de una en una según la guía de tu freidora. Comprueba el centro de la masa y prolonga la cocción hasta que esté completamente hecha.'];
 }
 function cook(id,n){
  const r=A.recipe(id),cooked=r.snack?(r.batch||1):n;
  const variants={base:r.batch?['Precalienta el horno a 175 °C con calor arriba y abajo. Forra un molde de 22 × 10 cm con papel de horno.',...r.steps,'Comprueba el centro con un palillo y hornea unos minutos más si sale con masa cruda. Deja enfriar y corta en '+cooked+' partes iguales.']:r.steps};
  if(r.roner)variants.base=[...r.steps,r.freeze,r.finish];
  if(r.sauce){
   variants.base=r.tm6;
   if(r.traditional)variants.traditional=r.traditional;
   if(r.mode!=='fresh')variants.freeze=[r.freeze];
   variants.serve=[r.finish,r.side];
  }
  if(r.kids){
   variants.freeze=[r.freeze,'Enfría en porciones pequeñas y congela a −18 °C o menos. Si lleva arroz cocido, enfríalo y congélalo en la primera hora.'];
   variants.serve=['Descongela la ración en la nevera.',r.finish,'Recalienta una sola vez hasta alcanzar 75 °C en el centro. Deja templar la comida y corta los bocados antes de servir.'];
  }
  if(A.pressure.includes(id))variants.pressure=pressure(r);
  if(A.air.includes(id))variants.air=air(r);
  const title={base:r.sauce?'TM6':r.kids?'Preparar':'Original',traditional:'Tradicional',freeze:'Congelar',serve:'Al servir',pressure:'Olla exprés',air:'Freidora de aire'};
  let step=0,mode='base',wake=null,alive=true,interval=null,end=0;
  const summary=r.snack?`<small>${cooked} ${cooked===1?'ración':'raciones'}${r.batch?' · Un molde':''}</small>`:`<label class="kSize">Raciones <select id="cookCount">${Array.from({length:12},(_,i)=>`<option ${i+1===n?'selected':''}>${i+1}</option>`).join('')}</select></label>`;
  open('Modo cocina',`<div class="jRow">${pic(r.id)}<div><b>${esc(r.name)}</b>${summary}</div></div>
    ${Object.keys(variants).length>1?`<div class="jActions">${Object.keys(variants).map(v=>btn('method',title[v],v)).join('')}</div>`:''}
    ${allergenNotice(r)}${r.sauce?sauceAllergy+'<p class="tm6Guide">'+tm6Guide+'</p><div class="tm6Batch" id="kBatch"></div>':''}
    <details class="kItems"></details>
    <div id="kStep"></div>
    <section class="kTimer"><div class="jActions"><label><span id="kUnit">Min</span> <input aria-label="Minutos del temporizador" type="number" value="${r.roner?ronerBase.minutes:5}" min="0.1" max="480" step="0.1" inputmode="decimal" id="kMin"></label>${btn('timer','Iniciar','','','clock')}<strong id="kLeft"></strong></div>
    ${r.roner?'<small>Para el baño, inicia los 90 minutos cuando el agua vuelva a 65 °C tras la última bolsa.</small>':''}
    <p id="kAlert" role="status"></p></section><small id="wake"></small><small> El temporizador funciona mientras mantengas abierto el modo cocina.</small>`,true);
  function quantities(count){
   if(r.sauce)$('#kBatch').innerHTML=tm6Batch(r,count);
   const items=r.snack?A.needs(r,cooked):r.ingredients.map(([q,unit,name])=>({q:q*count/4,unit,name}));
   $('.kItems').innerHTML=`<summary>Ingredientes · <span id="kItems">0</span>/${items.length}</summary>
    ${items.map(a=>`<label class="jCheck"><input type="checkbox"><span>${esc(a.name)}</span><b>${qty(a.q,a.unit)}</b></label>`).join('')}
    ${r.snack?Planner.sweetNote(D.snacks[r.template],D.breakfast(r.template)):''}`;
  }
  quantities(n);
  if(!r.snack)$('#cookCount').onchange=e=>{quantities(+e.target.value);$('.kItems').open=true};
  function paint(){
    const a=variants[mode],final=step===a.length-1;
    if(r.sauce&&!interval){
     const duration=mode==='base'&&a[step].match(/ · (\d+) (min|s) \/ /);
     const sec=duration?.[2]==='s',field=$('#kMin');
     $('#kUnit').textContent=sec?'Seg':'Min';
     field.setAttribute('aria-label',(sec?'Segundos':'Minutos')+' del temporizador');
     field.max=sec?'3600':'480';
     field.min=sec?'1':'0.1';
     field.step=sec?'1':'0.1';
     field.value=duration?duration[1]:'';
     $('#kAlert').textContent='';
    }
    for(const b of $$('[data-act=method]'))b.setAttribute('aria-pressed',String(b.dataset.n===mode));
    $('#kStep').innerHTML=`<div><span>Paso ${step+1} de ${a.length}</span><progress max="${a.length}" value="${step+1}"></progress></div>${r.sauce&&mode==='base'?tm6Step(a[step],'p'):'<p>'+esc(a[step])+'</p>'}
     ${mode==='pressure'?`<a target="_blank" rel="noopener" href="${reference}">Tabla orientativa de Tefal</a>`:''}
     <div class="jActions">${step?btn('prev','Anterior'):''}${btn('nextStep',final?'He terminado':'Siguiente',id,'dark',final?'check':'next')}</div>`;
  }
  async function keep(){
    if(!alive||wake||document.hidden)return;
    try{
     const active=await navigator.wakeLock.request('screen');
     if(!alive){active.release();return}
     wake=active;
     active.onrelease=()=>{wake=null;if(alive)$('#wake').textContent='La pantalla puede apagarse.'};
     $('#wake').textContent='Pantalla activa.';
    }catch{if(alive)$('#wake').textContent='No se ha podido mantener la pantalla encendida.'}
  }
  function stop(){
    clearInterval(interval);interval=null;$('#kLeft').textContent='';$('[data-act=timer]').textContent='Iniciar';
  }
  function tick(){
    const seconds=Math.max(0,Math.ceil((end-Date.now())/1000));
    $('#kLeft').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    if(!seconds){stop();$('#kAlert').textContent='Tiempo cumplido';navigator.vibrate?.([400,100,400])}
  }
  actions.timer=()=>{
   if(interval){stop();return}
   const field=$('#kMin');if(!field.reportValidity()||!+field.value)return;
   end=Date.now()+($('#kUnit').textContent==='Seg'?1000:60000)*Number(field.value);$('#kAlert').textContent='';$('[data-act=timer]').textContent='Parar';interval=setInterval(tick,500);tick();
  };
  actions.method=v=>{mode=v;step=0;paint()};
  actions.prev=()=>{step--;paint()};
  actions.nextStep=()=>{
    if(step<variants[mode].length-1){step++;paint();return}
    db.cooked??={};db.cooked[id]=A.stamp();save();close();notify('Preparación terminada');
  };
  $('.kItems').onchange=()=>$('#kItems').textContent=$$('.kItems input:checked').length;
  release=()=>{alive=false;clearInterval(interval);wake?.release();document.removeEventListener('visibilitychange',keep)};
  document.addEventListener('visibilitychange',keep);paint();keep();
 }
 function reminders(){
  const tasks=A.upcoming().filter(x=>x.n>0);
  open('Avisos para descongelar',`<p>Importa el archivo en tu calendario para recibir avisos a las 20:00 de la víspera, aunque la app esté cerrada. Es una copia de los próximos seis días. Si cambias el menú, revisa los avisos en tu calendario.</p>
    ${tasks.map(x=>`<p>${A.date(x.n-1).toLocaleDateString('es-ES')} · ${esc(name(x.m))}</p>`).join('')}
    ${tasks.length?btn('ics','Descargar calendario','','dark','day'):'<p>Activa «Usar mi congelador» y reserva táperes en el menú.</p>'}`);
 }
 function calendar(){
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//A fuego lento//ES'];
  const utc=d=>d.toISOString().replace(/[-:]|\.\d{3}/g,'');
  for(const {n,s,m} of A.upcoming()){
    if(!n)continue;
    const d=A.date(n-1);d.setHours(20);
    const msg='Pasar a la nevera · '+name(m).replace(/[,;\\]/g,'\\$&');
    lines.push('BEGIN:VEVENT','UID:'+A.stamp(d)+'-'+s+'@afuegolento','DTSTAMP:'+utc(new Date()),'DTSTART:'+utc(d),'DURATION:PT10M','SUMMARY:'+msg,'BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY','DESCRIPTION:'+msg,'END:VALARM','END:VEVENT');
  }
  lines.push('END:VCALENDAR','');
  Copias.download('Taperes-'+A.stamp()+'.ics',lines.join('\r\n'),'text/calendar');
 }
 function labels(){
  const lots=db.ice.filter(x=>!x.previous);
  if(!lots.length)return;
  const preview=()=>lots.filter((_,i)=>$('#lot'+i).checked).flatMap(f=>{
   const r=by(f.id);
   return Array(f.n).fill(`<article><b>${esc(r.name)}</b><p>${new Date(f.date).toLocaleDateString('es-ES')} · 1 ración</p>${r.kids?'Infantil · '+esc(r.base?'Solo base · '+r.base+' · Valores del plato servido':'Plato completo'):r.sauce?(r.parts?'Salsa · '+porPartes[r.id][1]:'Solo salsa'):r.parts?'Solo base · macros del plato terminado':'Sin guarnición extra'}<p>${total(r.macro)}</p></article>`);
  }).join('');
  open('Etiquetas por ración',`<p>Selecciona las tandas para imprimir una etiqueta por táper.</p>${lots.map((f,i)=>`<label class="jCheck"><input type="checkbox" id="lot${i}" checked> ${esc(by(f.id).name)} · ${new Date(f.date).toLocaleDateString('es-ES')} × ${f.n}</label>`).join('')}${btn('print','Imprimir etiquetas','','dark')}`);
  actions.print=()=>{const html=preview();if(!html)return;close();$('#labels').innerHTML=html;$('#labels').hidden=false;document.body.classList.add('printing');window.print()};
 }
 function links(frozen){
  return `<div class="jActions jLinks">${link('lotes','Cocinar en tandas','pot')}${frozen?(db.ice.some(x=>!x.previous)?btn('labels','Etiquetas')+btn('calendar','Avisos','','','day'):''):link('despensa','Despensa','basket')}</div>`;
 }

 function menu(d=A.weekIndex(),slot,edit=false){
  close();Planner.selectDay(d);location.hash='dieta';
  if(edit)window.addEventListener('hashchange',()=>$('.pCards [data-ui="edit"][data-v="'+slot+'"]').click(),{once:true});
 }
 Object.assign(actions,{
  close,menu:s=>menu(A.weekIndex(),s,s!=null&&s!==''&&!A.log()[s]),tomorrow:()=>menu(A.weekIndex(A.date(1))),
  createToday:()=>{if(!A.day().some(Boolean)){D.generate([A.weekIndex()]);Planner.invalidate();saveView()}},
  readjust:()=>{
   pending={row:A.rebalance(),day:A.stamp()};
   open('Reajustar el día',preview(pending.row)+btn('applyRemaining','Aplicar ajuste','','dark'));
  },
  applyRemaining:()=>{
    if(pending?.day!==A.stamp())throw Error('Ha cambiado el día. Revisa el menú.');
    A.apply(pending.row);pending=null;Planner.invalidate();close();saveView();notify('Cantidades actualizadas');
  },
  eat:s=>confirmFood(+s,A.day()[s]),outside:s=>outside(+s),
  confirmFood:()=>{
    if(!pending||pending.day!==A.stamp())throw Error('Ha cambiado el día. Revisa el menú.');
    const {s,m}=pending;
    if(!A.eat(s,m,!!$('#takeLot')?.checked,!!$('#takeStock')?.checked))throw Error('Revisa la toma y las existencias.');
    close();pending=null;Planner.invalidate();view();notify('Toma registrada');
  },
  undoEat:s=>{A.undo(+s);Planner.invalidate();view();notify('Registro deshecho')},
  priority:()=>{D.state().frozen=true;saveView()},
  dinner,offer:i=>offer(+i),chooseDinner:()=>{
    if(pending?.day!==A.stamp()||A.log()[3]||A.day()[3]?.lock)throw Error('Revisa la cena de hoy.');
    A.apply(pending.row);pending=null;Planner.invalidate();close();saveView();notify('Cena y cantidades actualizadas');
  },
  product,scan,pack:n=>{$('#available').value=+$('#available').value + Number(n)},
  removePan:c=>{delete db.pantry[c];close();saveView()},
  useBatch,buyBatch,storeBatch,cookBatch:i=>{const t=db.batchPlan.list[i];cook(t.id,t.n)},
  storeConfirm:i=>{
    const t=db.batchPlan.list[i];if(t.saved)return;
    const codes=$$('[data-consume]:checked').map(el=>el.dataset.consume);
    A.removeStock(A.needs(by(t.id),t.n).filter(a=>codes.includes(a.code)));
    if(t.previousCount!=null&&db.cart[t.id]===t.n){
     if(t.previousCount)db.cart[t.id]=t.previousCount;else delete db.cart[t.id];
    }
    t.saved=true;db.ice.push({id:t.id,n:t.n,date:Date.now()});db.cooked??={};db.cooked[t.id]=A.stamp();
    D.state().frozen=true;close();saveView();notify('Tanda guardada en el congelador');
  },
  commitBatch:()=>{
   D.state().week=pending.week;pending=null;Planner.invalidate();D.state().started=true;save();menu(db.batchPlan.weekday);
  },
  buyConfirm:()=>{
   for(const t of db.batchPlan.list)if(!t.saved&&(db.cart[t.id]||0)<t.n){
    t.previousCount=db.cart[t.id]||0;db.cart[t.id]=t.n;
   }
   save();close();location.hash='compra';
  },
  rate:id=>rate(+id),cook:id=>cook(+id,count),calendar:reminders,ics:calendar,labels,
  export:Copias.exportFile,import:()=>$('#backupFile').click(),
  backup:async i=>open('Restaurar copia',await Copias.review(+i)),restore:Copias.restore
 });
 function init(){
   Copias.snapshot();
   document.addEventListener('click',async e=>{
    const b=e.target.closest('button[data-act]');if(!b)return;
    try{await actions[b.dataset.act](b.dataset.n)}
    catch(err){if(box().open)$('#boxError').textContent=err.message;else notify(err.message)}
   });
   box().addEventListener('close',()=>{if(!box().open)close()});
   box().onclick=e=>{
    if(e.target!==box())return;
    const rect=box().getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)close();
   };
   window.addEventListener('afterprint',()=>{document.body.classList.remove('printing');$('#labels').hidden=true;$('#labels').replaceChildren()});
   document.addEventListener('visibilitychange',()=>{
    if(!document.hidden&&lastDate!==A.stamp()&&page==='hoy'&&!$('dialog[open]'))view();
    if(document.hidden)stopCamera();
   });
   setInterval(()=>{
    if(!document.hidden&&lastDate!==A.stamp()&&page==='hoy'&&!$('dialog[open]'))view();
   },30000);
   document.addEventListener('submit',e=>{
    if(e.target.id!=='batchForm')return;e.preventDefault();
    const f=new FormData(e.target),total=+f.get('total'),quantity=+f.get('quantity');
    if(total<quantity||total>12*quantity){
     e.target.querySelector('[role=alert]').textContent='Elige entre 1 y 12 raciones por plato. Para '+total+' raciones necesitas al menos '+Math.ceil(total/12)+' platos.';return;
    }
    const b=A.weekPlan({total,quantity,weekday:+f.get('weekday'),minutes:+f.get('minutes'),onlyFav:f.has('onlyFav')});
    if(!b.list.length){e.target.querySelector('[role=alert]').textContent='No hay platos que encajen. Amplía el tiempo o desactiva «Solo mis favoritos».';return}
    db.batchPlan=b;saveView();$('.jBatch').scrollIntoView({block:'center'});
   });
 }
 return {init,view,onRoute,tools,budget,links};
})();
