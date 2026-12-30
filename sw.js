'use strict';
// Todas las URL se resuelven desde la carpeta de la aplicación, incluso en Pages.
const BASE=self.registration.scope;
const at=path=>new URL(path,BASE).href;
const PREFIX='afuegolento-'+new URL(BASE).pathname+'-';
const VERSION=PREFIX+'db55ddab720f';
const GALLERY=PREFIX+'galeria-80d04372455be569';
const files=["./", "productos.js", "recetas.js", "infantil.js", "bocados.js", "motor.js", "agenda.js", "fichas.js", "dieta.js", "copias.js", "hogar.js", "cocina.js", "pareja.js", "hogar.css", "dieta.css", "interfaz.css", "actualizar.js", "estilo.css", "app.js", "manifest.webmanifest", "olla.svg", "icono-192.png", "icono-512.png", "icono-adaptable.png", "fonts/dm-sans-latin-wght-normal.woff2", "fonts/fraunces-latin-standard-normal.woff2", "fonts/fraunces-latin-standard-italic.woff2"];
const main=new Set(files.map(at));
// Estos diez bocadillos ahora llevan el pan de bonÀrea. El resto de fotos se puede reutilizar.
const changedPhotos=new Set([446,459,494,509,530,532,534,536,538,540].map(i=>at('img/'+i+'.webp')));
const images=new Set(Array.from({length:772},(_,i)=>at('img/'+i+'.webp')));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(VERSION);
 await Promise.all(files.map(async path=>{
   const url=at(path),res=await fetch(url,{cache:'reload',redirect:'error'});
   if(!res.ok||res.redirected)throw Error('Falta '+path);
   if(path==='./'&&!(await res.clone().text()).includes('id="appPanel"'))throw Error('Documento no disponible');
   if(path!=='./'&&res.headers.get('content-type')?.includes('text/html'))throw Error('Recurso no disponible');
   await cache.put(url,res);
 }));
 await self.skipWaiting();
})()));
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==VERSION&&!key.startsWith(PREFIX+'galeria-'))await caches.delete(key);
 await self.clients.claim();
})()));
// Una foto antigua es solo un respaldo sin conexión. No cuenta como descarga nueva.
async function previousPhoto(href){
 for(const key of (await caches.keys()).reverse()){
   if(key===GALLERY||!key.startsWith(PREFIX+'galeria-'))continue;
   const old=await caches.match(href,{cacheName:key});
   if(old)return old;
 }
}
self.addEventListener('fetch',ev=>{
 const req=ev.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin||!url.href.startsWith(BASE))return;
 url.search='';url.hash='';
 if(url.href===at('index.html'))url.href=BASE;
 const href=url.href;
 if(main.has(href)){
   ev.respondWith((async()=>{
     const cached=await (await caches.open(VERSION)).match(href);
     if(req.mode==='navigate'&&url.hostname.endsWith('.chatgpt.site')){
       // Comprueba primero la sesión privada. Mantén juntos HTML y scripts
       // mientras el navegador instala la nueva versión en segundo plano.
       try{
         const live=await fetch(req);
         if(!cached||!live.ok||live.redirected||!live.headers.get('content-type')?.includes('text/html'))return live;
         const text=await live.clone().text();
         return text.includes('id="appPanel"')?cached:live;
       }catch{if(cached)return cached}
     }
     return cached||fetch(req);
   })());
 }else if(images.has(href)){
   ev.respondWith((async()=>{
    const cache=await caches.open(GALLERY);
    const cached=await cache.match(href);
    if(cached)return cached;
    // Las nuevas tandas infantiles conservan las fotos de las ediciones anteriores.
    if(GALLERY===PREFIX+'galeria-80d04372455be569'){
      const prior=await caches.match(href,{cacheName:PREFIX+'galeria-7fa5fc881eab2ec9'})
        ||await caches.match(href,{cacheName:PREFIX+'galeria-b97c3cfe0d7d2d7a'})
        ||await caches.match(href,{cacheName:PREFIX+'galeria-167630a7cdc21e88'})
        ||await caches.match(href,{cacheName:PREFIX+'galeria-4aaf60f2aefd762a'})
        ||await caches.match(href,{cacheName:PREFIX+'galeria-d89a176440f8c3b3'})
        ||await caches.match(href,{cacheName:PREFIX+'galeria-6eac090c7c3ad8a3'})
        ||(!changedPhotos.has(href)&&(
          await caches.match(href,{cacheName:PREFIX+'galeria-b6fead02075caaac'})
          ||await caches.match(href,{cacheName:PREFIX+'galeria-411ce016314dbe00'})
          ||await caches.match(href,{cacheName:PREFIX+'galeria-8ad0b9a7fe983c8a'})));
      if(prior){
        if(!req.headers.has('X-Guardar-Foto'))await cache.put(href,prior.clone()).catch(()=>{});
        return prior;
      }
    }
    try{
      // La URL de red cambia aunque se mantengan los identificadores de receta.
      const fresh=new URL(href);
      fresh.searchParams.set('foto',GALLERY.slice(PREFIX.length));
      const res=await fetch(fresh,{cache:'reload',redirect:'error'});
      if(!res.ok||res.redirected||!res.headers.get('content-type')?.startsWith('image/webp'))throw Error('Imagen');
      if(!req.headers.has('X-Guardar-Foto'))await cache.put(href,res.clone()).catch(()=>{});
      return res;
    }catch{
      if(req.headers.has('X-Guardar-Foto'))return Response.error();
      return (await previousPhoto(href))||(await (await caches.open(VERSION)).match(at('olla.svg')))||Response.error();
    }
   })());
 }
});
