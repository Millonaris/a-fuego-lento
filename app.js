'use strict';
(()=>{
 const el=id=>document.getElementById(id);
 const open=el('appOpen'),panel=el('appPanel'),install=el('installNow'),state=el('appState');
 const status=el('photoStatus'),photos=el('savePhotos'),progress=el('photoProgress');
 const appMode=window.matchMedia('(display-mode: standalone)');
 const scope=new URL('./',location.href);
 const name='afuegolento-'+scope.pathname+'-galeria-8ad0b9a7fe983c8a';
 const all=Array.from({length:518},(_,i)=>new URL('img/'+i+'.webp',scope).href);
 let promptEvent,standalone=appMode.matches,cache,downloading=false;
 function controls(){
   open.hidden=false;
   open.setAttribute('aria-label',standalone?'Guardar sin conexión':'Instalar y guardar sin conexión');
   open.querySelector('span').textContent=standalone?'Sin conexión':'Instalar';
   el('howInstall').hidden=standalone;
   install.hidden=standalone||!promptEvent;
   el('manualInstall').hidden=!!promptEvent;
 }
 controls();
 window.addEventListener('beforeinstallprompt',event=>{
   event.preventDefault();promptEvent=event;controls();
 });
 window.addEventListener('appinstalled',()=>{standalone=true;promptEvent=null;controls()});
 appMode.addEventListener('change',()=>{standalone=appMode.matches;controls()});
 install.onclick=async()=>{
   if(!promptEvent)return;
   const pending=promptEvent;promptEvent=null;install.disabled=true;
   try{await pending.prompt();if((await pending.userChoice).outcome==='accepted')standalone=true}
   finally{install.disabled=false;controls()}
 };
 open.onclick=()=>{panel.showModal();if(cache&&!downloading)summary().catch(failed)};
 el('appClose').onclick=()=>panel.close();
 panel.onclick=e=>{if(e.target===panel)panel.close()};
 const failed=()=>{status.textContent='No se han podido guardar todas las fotos. Comprueba el espacio disponible y vuelve a intentarlo.'};
 async function missing(){
  const stored=new Set((await cache.keys()).map(item=>item.url));
  return all.filter(url=>!stored.has(url));
 }
 // Mantén la copia anterior hasta completar la nueva. Nunca borres galerías
 // más recientes que puedan estar usando otras pestañas de esta aplicación.
 async function cleanOldPhotos(){
   const keys=await caches.keys(),end=keys.indexOf(name);
   if(end<=0)return;
   const prefix='afuegolento-'+scope.pathname+'-galeria-';
   await Promise.all(keys.slice(0,end).filter(k=>k.startsWith(prefix)).map(k=>caches.delete(k)));
 }
 async function summary(){
   const n=(await missing()).length;
   photos.hidden=!n;
   status.textContent=n===0?'Todas las fotos están guardadas en este dispositivo.':n===all.length?'También puedes descargar las fotos con wifi.':'Hay '+(all.length-n)+' de '+all.length+' fotos guardadas en este dispositivo.';
   photos.textContent=n===all.length?'Guardar todas las fotos · 36,0 MB':'Guardar las '+n+' fotos restantes';
   if(n===1)photos.textContent='Guardar la última foto';
   if(n<all.length)status.textContent+=' Galería completa · 36,0 MB.';
   if(!n)await cleanOldPhotos().catch(()=>{});
 }
 photos.onclick=async()=>{
   if(downloading||!cache)return;
   downloading=true;photos.disabled=true;
   try{
    const pending=await missing();
    progress.hidden=false;progress.value=all.length-pending.length;
    status.textContent='Guardando las fotos. Deja abierta la aplicación.';
    async function worker(){
      while(pending.length){
        const url=pending.shift();
        try{
         const fresh=new URL(url);
         fresh.searchParams.set('foto','galeria-8ad0b9a7fe983c8a');
         const r=await fetch(fresh,{headers:{'X-Guardar-Foto':'1'},cache:'reload',redirect:'error'});
         if(!r.ok||!r.headers.get('content-type')?.startsWith('image/webp'))throw Error();
         await cache.put(url,r);
         progress.value++;
         photos.textContent=progress.value+' / '+all.length;
        }catch{}
      }
    }
    await Promise.all(Array.from({length:5},worker));await summary();
    if(!photos.hidden)status.textContent+=' Revisa la conexión y el espacio disponible antes de reintentar.';
   }catch{failed()}
   finally{downloading=false;photos.disabled=false;progress.hidden=true}
 };
 const unavailable=()=>{state.textContent='No se ha podido activar el modo sin conexión. Abre la web con internet en Chrome y recarga la página.'};
 if(!('serviceWorker' in navigator)||!('caches' in window)||!window.isSecureContext){unavailable();return}
 async function init(){
    const reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
    const wait=new Promise((_,reject)=>setTimeout(reject,30000));
    await Promise.race([navigator.serviceWorker.ready,wait]);
    cache=await caches.open(name);
    state.textContent='Las 501 recetas ya están disponibles sin internet. Las fotos se guardan al verlas.';
    await summary();
    if(reg.installing&&reg.active)reg.installing.addEventListener('statechange',e=>{
      if(e.target.state==='activated')state.textContent='Hay una versión nueva. Vuelve a abrir la aplicación para usarla.';
    });
 }
 init().catch(unavailable);
})();
