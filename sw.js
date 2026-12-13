'use strict';
// Todas las URL se resuelven desde la carpeta de la aplicación, incluso en Pages.
const BASE=self.registration.scope;
const at=path=>new URL(path,BASE).href;
const PREFIX='afuegolento-'+new URL(BASE).pathname+'-';
const VERSION=PREFIX+'bb99c0da19bf';
const GALLERY=PREFIX+'galeria-264-v1';
const files=["./", "productos.js", "recetas.js", "bocados.js", "motor.js", "fichas.js", "dieta.js", "cocina.js", "dieta.css", "actualizar.js", "estilo.css", "app.js", "manifest.webmanifest", "olla.svg", "icono-192.png", "icono-512.png", "icono-adaptable.png", "fonts/dm-sans-latin-wght-normal.woff2", "fonts/fraunces-latin-standard-normal.woff2", "fonts/fraunces-latin-standard-italic.woff2"];
const main=new Set(files.map(at));
const images=new Set(Array.from({length:446},(_,i)=>at('img/'+i+'.webp')));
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
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==VERSION&&key!==GALLERY)await caches.delete(key);
 await self.clients.claim();
})()));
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
    try{
      const res=await fetch(req);
      if(!res.ok||res.redirected||!res.headers.get('content-type')?.startsWith('image/'))throw Error('Imagen');
      if(!req.headers.has('X-Guardar-Foto'))await cache.put(href,res.clone()).catch(()=>{});
      return res;
    }catch{
      if(req.headers.has('X-Guardar-Foto'))return Response.error();
      return (await (await caches.open(VERSION)).match(at('olla.svg')))||Response.error();
    }
   })());
 }
});
