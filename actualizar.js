'use strict';
// Si la página viene de la red y el JS de una caché anterior, espera a la
// activación de la versión nueva. Nunca recargar una ficha que ya funciona.
(()=>{
 const sw=navigator.serviceWorker;
 if(!sw)return;
 let controller=sw.controller;
 let ready=false,failed=false,activated=false,requested=false;
 let lastCheck=Date.now();
 const el=id=>document.getElementById(id);
 function reload(){
   if(requested)return;
   requested=true;
   location.reload();
 }
 function offerUpdate(){
   if(!ready||!activated||requested)return;
   if(failed){reload();return}
   const update=el('updateApp');
   if(update)update.hidden=false;
   const main=el('main');
   if(!main||el('appUpdateNotice'))return;
   const notice=document.createElement('aside');
   notice.id='appUpdateNotice';
   notice.setAttribute('aria-label','Actualización del recetario');
   notice.innerHTML=`<span role="status">Nueva versión disponible</span>
     <button type="button" class="btn dark" aria-label="Actualizar recetario">Actualizar</button>
     <button type="button" class="round" aria-label="Ocultar aviso de actualización">
       <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg>
     </button>`;
   notice.querySelector('.btn').onclick=reload;
   notice.querySelector('.round').onclick=()=>{notice.hidden=true};
   main.prepend(notice);
 }
 function checkController(){
   const next=sw.controller;
   if(!next||next===controller)return;
   const first=!controller;
   controller=next;
   if(first)return; // La primera instalación toma el control sin cambiar de versión.
   activated=true;
   offerUpdate();
 }
 sw.addEventListener('controllerchange',checkController);
 document.addEventListener('DOMContentLoaded',()=>{
   const update=el('updateApp');
   if(update)update.onclick=reload;
   failed=!!controller&&el('compareSide')?.options.length===1;
   ready=true;
   if(failed){
     const msg=el('appState');
     if(msg)msg.textContent='Actualizando el recetario…';
   }
   offerUpdate();
 },{once:true});
 // Al volver desde otra aplicación, comprueba la versión sin interrumpir una edición.
 document.addEventListener('visibilitychange',async()=>{
   if(document.visibilityState!=='visible')return;
   checkController();
   if(!controller||activated||requested||navigator.onLine===false||Date.now()-lastCheck<5*60*1000)return;
   lastCheck=Date.now();
   try{
     const reg=await sw.getRegistration();
     if(reg?.active&&!reg.installing&&!reg.waiting)await reg.update();
   }catch{/* La pestaña sigue funcionando sin conexión. */}
 });
})();
