'use strict';
// Si la página viene de la red y el JS de una caché anterior, espera a la
// activación de la versión nueva. Nunca recargar una ficha que ya funciona.
(()=>{
 const sw=navigator.serviceWorker;
 if(!sw)return;
 const initial=sw.controller;
 let failed=false,activated=false,requested=false;
 function recover(){
   if(requested||!failed||!activated)return;
   requested=true;
   location.reload();
 }
 sw.addEventListener('controllerchange',()=>{
   if(!initial||sw.controller===initial)return;
   activated=true;
   if(failed){recover();return}
   if(document.readyState!=='loading'&&document.getElementById('compareSide')?.options.length>1){
     const update=document.getElementById('updateApp');
     if(update)update.hidden=false;
   }
 });
 document.addEventListener('DOMContentLoaded',()=>{
   const update=document.getElementById('updateApp');
   if(update)update.onclick=()=>location.reload();
   failed=!!initial&&document.getElementById('compareSide')?.options.length===1;
   if(failed){
     const msg=document.getElementById('appState');
     if(msg)msg.textContent='Actualizando el recetario…';
     recover();
   }
 },{once:true});
})();
