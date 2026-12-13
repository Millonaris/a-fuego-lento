'use strict';
// La portada procede exclusivamente del catálogo o del campo de imagen frontal.
// No se usa la imagen de la tabla nutricional como sustituta.
const ProductCard=(()=>{
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const url=u=>/^https:\/\//.test(u||'')?esc(u):'';
 const link=(u,t)=>url(u)?`<a href="${url(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`:'';
 const dialog=()=>document.getElementById('productPeek');
 const types={label:'Etiqueta del producto',base:'Valores estimados',off:'Open Food Facts',secondary:'Fuente externa',mix:'Mezcla preparada',fitia:'Fitia · HSN',pending:'Referencia pendiente',water:'Agua'};
 const source=p=>types[p.type]||'Valores orientativos';
 const fmt=(n,d=2)=>n.toLocaleString('es-ES',{maximumFractionDigits:d,useGrouping:'always'});
 const camera='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5.5 9.5 3.5h5L16 5.5h3.5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z"/><circle cx="12" cy="12.8" r="4.1"/></svg>';
 const info='<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 16v-5m0-3.5v.2"/></svg>';
 function photo(p){
   const path=p.front?.split('?')[0];
   if(!path||path===p.photo?.split('?')[0]||/\/(nutrition|ingredients|packaging)[_.]/i.test(path))return '';
   if(path.includes('openfoodfacts.org/')&&!path.includes('/front_'))return '';
   return url(p.front);
 }
 // Solo repetir el nombre del ingrediente si explica la preparación o la unidad.
 function variant(p){
   const key=n=>n.toLowerCase().replace(/hacendado|uht|\s+/g,'');
   return p.shopName&&key(p.shopName)!==key(p.name)?p.name:'';
 }
 const status=p=>p.type==='fitia'?'HSN':p.link?(p.store||'Mercadona'):p.type==='water'?'Ingrediente':p.type==='pending'?'Sin producto confirmado':'Sin ficha de tienda confirmada';
 function button(p,q,thumbnail=false){
   if(!p)return '';
   const title=(photo(p)?'Ver producto y nutrientes de ':'Ver nutrientes de ')+p.name;
   const thumb=thumbnail&&photo(p);
   const preview=thumb?`<img src="${thumb}" alt="" referrerpolicy="no-referrer">`:'';
   return `<button type="button" class="seeLabel${thumb?' sideThumb':''}" data-info="${esc(p.code)}" data-amount="${Number(q)}" aria-label="${esc(title)}" title="${esc(title)}">${preview}${photo(p)?camera:info}</button>`;
 }
 function front(p){
   if(!photo(p))return p.type==='water'?'':'<p class="peekMissing">Foto del producto sin confirmar</p>';
   return `<div class="peekPhoto"><button type="button" class="peekZoom" aria-expanded="false" aria-label="Ampliar foto del producto"><img src="${photo(p)}" alt="${esc(p.shopName||p.name)}" referrerpolicy="no-referrer"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6"/><path d="M10 7v6"/></svg></button><p class="peekMissing" hidden>Foto no disponible. Comprueba tu conexión.</p></div>`;
 }
 function open(p,q){
   if(!p||!(q>0&&Number.isFinite(q)))return;
   const box=dialog(),base=nutrientBase(p);
   const name=p.shopName||p.name;
   const fmtPack=p.size&&p.type!=='mix'&&!p.onlyRecipe?fmt(p.size)+' '+p.unit:'';
   const ean=/^\d{8,14}$/.test(p.code)?'Código '+p.code:'';
   const detail=[fmtPack,ean].filter(Boolean).join(' · ');
   const bread=Bread.label(p,q);
   const note={
    pending:'No se ha identificado este producto en la tienda. Se usa una estimación del recetario.',
    off:'Datos colaborativos. Comprueba el código y la variedad del envase.',
    base:'Aporte aproximado para la cantidad comestible indicada.',
    mix:'Los valores corresponden a la mezcla preparada.',
    fitia:'',
    secondary:'Valores de una fuente externa. Contrasta la composición con el envase.'
   }[p.type];
   const photoSource=p.frontCredit?(p.type==='fitia'?link(p.frontCredit,'Foto de referencia · Idealo'):link(p.frontCredit,'Foto · Open Food Facts')+' · '+link('https://creativecommons.org/licenses/by-sa/3.0/','CC BY-SA 3.0')):'';
   box.innerHTML=`<div class="pTop"><span class="label">${status(p)}</span><button type="button" class="round" data-close-peek aria-label="Cerrar ficha" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button></div>
     <div class="peekHero">${front(p)}<div><h2 id="peekTitle">${esc(name)}</h2>${variant(p)?'<p>'+esc(variant(p))+'</p>':''}${detail?'<small>'+esc(detail)+'</small>':''}</div></div>
     <table class="peekTable"><caption>Información nutricional</caption><thead><tr><th scope="col">Nutriente</th><th scope="col">Por ${base} ${esc(p.unit)}</th><th scope="col">${fmt(q,3)} ${esc(p.unit)}<small>${bread||'Tu cantidad'}</small></th></tr></thead>
     <tbody>${p.values.map((n,i)=>{
       const unit=i?' g':' kcal',format=v=>fmt(v,i?2:1)+unit;
       return `<tr><th scope="row">${['Energía','Proteína','Hidratos','Grasa'][i]}</th><td>${format(n)}</td><td>${format(n*q/base)}</td></tr>`;
     }).join('')}</tbody></table>
     <div class="peekNotes"><strong>${source(p)}</strong>${[note,p.note].filter(Boolean).map(t=>'<p>'+esc(t)+'</p>').join('')}
     <div class="pRefs">${link(p.link,'Ver en '+esc(p.store||'Mercadona'))}${p.source!==p.link?link(p.source,'Fuente nutricional'):''}${link(p.photo,'Consultar etiqueta')}</div>
     ${photoSource?'<small>'+photoSource+'</small>':''}</div>`;
   if(!box.open)box.showModal();
   box.scrollTop=0;
 }
 document.addEventListener('error',e=>{
   if(e.target.matches?.('#shelfGrid img,.pFood img')){e.target.hidden=true;return}
   if(e.target.matches?.('.sideThumb img')){e.target.hidden=true;e.target.parentElement.classList.remove('sideThumb');return}
   const fig=e.target.closest?.('.peekPhoto');
   if(fig){fig.querySelector('.peekZoom').hidden=true;fig.querySelector('p').hidden=false}
 },true);
 document.addEventListener('click',e=>{
   const zoom=e.target.closest('.peekZoom');
   if(zoom){
     const big=zoom.closest('.peekHero').classList.toggle('peekBig');
     zoom.setAttribute('aria-expanded',String(big));
     zoom.setAttribute('aria-label',(big?'Reducir':'Ampliar')+' foto del producto');
     return;
   }
   const b=e.target.closest('[data-info]');
   if(b){
     e.preventDefault();e.stopPropagation();
     const {info:code,amount}=b.dataset;
     open(foodIndex.get(code)||ingredientEstimates[code],+amount);
   }else if(e.target.closest('[data-close-peek]'))dialog().close();
   else if(e.target===dialog()){
     const {left,right,top,bottom}=e.target.getBoundingClientRect();
     if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)dialog().close();
   }
 },true);
 return {button,front,open,source,status,variant};
})();
