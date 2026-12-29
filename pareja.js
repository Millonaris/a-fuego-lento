'use strict';
// Dos perfiles por hogar. La credencial de este navegador nunca forma parte de db ni de las copias.
(() => {
 const panel=$('#pairDialog'), bar=$('#pairBar');
 if(!panel||!bar||!window.isSecureContext||!['https:','http:'].includes(location.protocol))return;
 const endpoint='https://omeyekbagtjxtufkxtre.supabase.co/functions/v1/favoritas';
 const storage='afl.pareja.v1', prefix='#vincular/', validCode=/^[a-f0-9]{32}$/;
 const random=bytes=>Array.from(crypto.getRandomValues(new Uint8Array(bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 const ids=values=>[...new Set(values.filter(id=>Number.isInteger(id)&&Agenda.recipe(id)))].sort((a,b)=>a-b);
 const same=(a,b)=>a.join()===b.join();
 const problem=code=>Object.assign(new Error('Favoritas en pareja'),{code});
 function read(){
   try{
     const value=JSON.parse(localStorage.getItem(storage));
     if(value&&/^[a-f0-9]{64}$/.test(value.token)&&[0,1].includes(value.profile)
       &&Array.isArray(value.mine)&&Array.isArray(value.other)&&value.pending)return value;
   }catch{}
   return null;
 }
 let state=read(),scope='all',problemText='',timerId,working=false,lastUse=Date.now();
 let starting=null,invite=null,remoteIssue=false,screen='',linkExpiry;
 const hasChanges=s=>Object.keys(s.pending).length>0;
 const linked=()=>!!state;
 const includes=(id,mode=scope)=>{
   const mine=isFav(id);
   if(!state||mode==='mine')return mine;
   const other=state.other.includes(id);
   return mode==='both'?mine&&other:mode==='other'?other:mine||other;
 };
 function label(id){
   const text=state.other.includes(id)?isFav(id)?'En común':'Mi pareja':'Mía';
   return '<span class="pairBy">'+ico('heart')+text+'</span>';
 }
 function emptyState(){
   if(!state||db.fav.concat(state.other).some(id=>includes(id)))return '';
   const descriptions={
    all:['Elegid vuestra primera receta','Tocad el corazón de una receta para verla aquí.'],
    mine:['Aquí aparecerán tus favoritas','Pulsa el corazón de las recetas que quieras guardar.'],
    other:['Tu pareja aún no ha guardado recetas','Cuando vincule su móvil y marque un corazón, lo verás aquí.'],
    both:['Todavía no habéis coincidido','En «Mi pareja», toca el corazón de una receta que también te guste.']
   };
   return empty('heart',...descriptions[scope]);
 }
 function updateBar(){
   bar.hidden=page!=='favoritas';
   if(bar.hidden)return;
   bar.classList.toggle('linked',!!state);
   $('#pairScopes').hidden=!state;
   $('#pairTitle').textContent=state?'En pareja':'Favoritas en pareja';
   $('#pairManage').textContent=state?'Gestionar':'Compartir favoritas';
   const offline=navigator.onLine===false;
   const status=!state?'Mirad qué recetas os gustan a los dos desde cualquier móvil.':
     offline?(hasChanges(state)?'Sin conexión · Cambios pendientes':'Sin conexión · Última lista guardada'):
     remoteIssue?'Conexión pendiente · Reintentando':hasChanges(state)?'Guardando cambios…':
     state.devices===1?'Invita a tu pareja para empezar':state.devices+' dispositivos vinculados';
   $('#pairStatus').textContent=problemText||status;
   if(!state)return;
   const all=new Set([...db.fav,...state.other]);
   for(const btn of $$('#pairScopes button')){
     const mode=btn.dataset.scope;
     btn.setAttribute('aria-pressed',mode===scope);
     btn.querySelector('b').textContent=[...all].filter(id=>includes(id,mode)).length;
   }
 }
 // Mantener el resto de datos del navegador intactos, incluso si hay otra pestaña abierta.
 function mirror(mine){
   if(same(db.fav,mine))return;
   db.fav=mine.slice();
   try{
     const saved=JSON.parse(localStorage.getItem(key))||db;
     saved.fav=db.fav;
     localStorage.setItem(key,JSON.stringify(saved));
   }catch{notify('No hay espacio para guardar la copia local.')}
 }
 function apply(s,refresh=true){
   const changed=!!s!==!!state||!!s&&(!same(s.mine,db.fav)||!same(s.other,state.other));
   const joined=state&&s&&state.devices<s.devices;
   state=s;
   if(!s)scope='all';
   if(s)mirror(s.mine);
   if(refresh&&changed){
     for(const heart of $$('[data-fav]')){
       const saved=isFav(Number(heart.dataset.fav));
       heart.classList.toggle('on',saved);
       heart.setAttribute('aria-pressed',saved);
     }
     if(page==='favoritas'||page==='inicio'&&criteria.fav)render();
   }
   updateBar();
   if(joined&&screen==='link'&&panel.open){
     show('Dispositivo vinculado','<p>Ya podéis ver las recetas guardadas en Favoritas. El enlace se ha utilizado.</p>'+button('done','Ver favoritas','dark'));
   }
 }
 function storeState(s,refresh=true){
   try{
     if(s)localStorage.setItem(storage,JSON.stringify(s));
     else localStorage.removeItem(storage);
   }catch{throw problem('storage')}
   apply(s,refresh);
 }
 async function request(op,token,extra={}){
   const control=new AbortController(),timeout=setTimeout(()=>control.abort(),15000);
   try{
     const response=await fetch(endpoint,{method:'POST',credentials:'omit',cache:'no-store',
       redirect:'error',referrerPolicy:'no-referrer',signal:control.signal,
       headers:{'Content-Type':'application/json'},body:JSON.stringify({op,token,...extra})});
     const data=await response.json();
     if(!response.ok||data.error)throw problem(data.error||'server');
     if(op!=='leave'&&(![0,1].includes(data.profile)||!Number.isInteger(data.devices)||
        !Array.isArray(data.mine)||!Array.isArray(data.other)))throw problem('server');
     return data;
   }finally{clearTimeout(timeout)}
 }
 const exclusive=job=>navigator.locks?.request?navigator.locks.request(storage,job):job();
 function build(data,token,pending={}){
   const mine=new Set(ids(data.mine));
   for(const [id,on] of Object.entries(pending))on?mine.add(+id):mine.delete(+id);
   return {token,profile:data.profile,devices:data.devices,mine:ids([...mine]),other:ids(data.other),pending};
 }
 function schedule(delay){
   clearTimeout(timerId);
   if(state&&navigator.onLine!==false&&(!document.hidden||hasChanges(state))){
     const ms=Date.now()-lastUse>180000?90000:page==='favoritas'?10500:30000;
     timerId=setTimeout(sync,delay??(remoteIssue?30000:ms));
   }
 }
 async function flush(){
   const current=read();
   if(!current||current.token!==state?.token){apply(current);return}
   const changes=Object.entries(current.pending).map(([id,on])=>[Number(id),on]);
   const data=await request('sync',current.token,{changes});
   const latest=read();
   if(latest?.token!==current.token)return;
   // Una pulsación durante la petición debe prevalecer sobre la respuesta.
   for(const [id,on] of changes)if(latest.pending[id]===on)delete latest.pending[id];
   remoteIssue=false;problemText='';
   const next=build(data,current.token,latest.pending);
   if(JSON.stringify(next)!==JSON.stringify(latest)||changes.length)storeState(next);
   else apply(next);
 }
 function lost(){
   problemText='Este dispositivo se ha desvinculado. Tus corazones siguen aquí.';
   storeState(null);
   if(panel.open)panel.close();
 }
 async function sync(){
   if(!state||working||managing||navigator.onLine===false)return;
   working=true;
   try{await exclusive(flush)}
   catch(error){
     if(error.code==='denied')lost();
     else{remoteIssue=true;updateBar()}
   }finally{working=false;schedule(state&&hasChanges(state)&&!remoteIssue?100:undefined)}
 }
 function changed(id,on){
   const current=read();
   if(!current)return;
   const mine=new Set(current.mine);
   if(on)mine.add(id);else mine.delete(id);
   current.mine=ids([...mine]);current.pending[id]=on;
   try{storeState(current,false)}
   catch{notify('Sin espacio. No se ha sincronizado el corazón.');return}
   schedule(0);
 }
 function wake(){
   lastUse=Date.now();
   if(!document.hidden){updateBar();schedule(50)}
 }
 window.addEventListener('storage',e=>{
   if(e.key===storage||e.key===null){
     const current=read();
     if(state?.token!==current?.token&&panel.open)panel.close();
     apply(current);schedule();
   }
 });
 window.addEventListener('online',wake);
 window.addEventListener('offline',()=>{clearTimeout(timerId);updateBar()});
 window.addEventListener('pageshow',wake);
 window.addEventListener('focus',wake);
 document.addEventListener('visibilitychange',()=>document.hidden?schedule():wake());
 document.addEventListener('pointerdown',()=>{
   if(Date.now()-lastUse>180000)wake();
   lastUse=Date.now();
 },{passive:true});
 $('#pairScopes').onclick=e=>{
   const btn=e.target.closest('[data-scope]');
   if(!btn)return;
   scope=btn.dataset.scope;
   render();
 };
 const content=$('#pairContent'),msg=$('#pairMessage');
 const button=(action,text,kind='')=>'<button type="button" class="btn '+kind+'" data-pair="'+action+'">'+text+'</button>';
 const back=button('back','Volver');
 const privacy='<p class="pairNote">Solo se comparten los corazones. La dieta, el historial, la compra y las valoraciones se quedan en cada dispositivo.</p>';
 function show(title,html,step=''){
   clearTimeout(linkExpiry);
   screen=step;
   $('#pairHeading').textContent=title;
   content.innerHTML=html;msg.textContent='';
   if(!panel.open)panel.showModal();
   else panel.querySelector('[data-pair="close"]').focus({preventScroll:true});
   panel.scrollTop=0;
 }
 function manage(){
   if(!state){
     show('Favoritas en pareja',
      '<p>Crea una lista para los dos y envía la invitación por WhatsApp. Cuando tu pareja la acepte, veréis los corazones de ambos.</p>'+
      '<div class="pairNote"><b>Se guardarán tus favoritas actuales en Supabase.</b> Al marcar o quitar un corazón solo cambias tu selección.</div>'+
      button('create',ico('heart')+' Crear lista e invitar','dark')+
      button('paste','Ya tengo una invitación')+privacy);
   }else{
     show('Gestionar favoritas',
      '<p><b>'+state.devices+(state.devices===1?' dispositivo vinculado':' dispositivos vinculados')+'</b>. Crea un enlace distinto para cada móvil u ordenador.</p>'+
      button('partner',ico('heart')+' Invitar a mi pareja','dark')+
      button('self',ico('plus')+' Vincular otro dispositivo mío')+
      '<p class="pairNote">Elige bien el perfil. Quien use el enlace podrá ver ambas listas y editar los corazones del perfil elegido. Cada enlace nuevo anula el anterior.</p>'+
      '<div class="pairOptions">'+button('refresh','Sincronizar ahora')+
      button('cancel','Anular invitación')+button('unlink','Desvincular este dispositivo')+
      (state.devices>1?button('revoke','Desconectar los demás dispositivos'):'')+'</div>');
   }
 }
 function joinView(code=''){
   if(state){
     show('Este navegador ya está vinculado','<p>Abre el enlace en el dispositivo que quieras añadir. Si quieres cambiar de lista aquí, desvincula primero este navegador.</p>'+button('back','Gestionar favoritas'));
     return;
   }
   invite=code;
   show('Unirme a la lista',
     (code?'<p>Has recibido una invitación para compartir favoritas. Acéptala solo si conoces a quien te la envió.</p>':
      '<label for="pairInput">Pega aquí el enlace que has recibido</label><input id="pairInput" type="text" spellcheck="false" autocomplete="off" placeholder="Enlace de invitación">')+
     '<div class="pairNote">Se añadirán tus corazones actuales al perfil de la invitación en Supabase. Los dos podréis ver las recetas guardadas. Si ya usas la app, abre el enlace en tu navegador habitual.</div>'+
     button('join','Aceptar invitación','dark')+button('done','Ahora no')+privacy,'join');
 }
 function showLink(code,otherProfile){
   const url=new URL('./',location.href);
   url.hash=prefix+code;
   show(otherProfile?'Invita a tu pareja':'Vincula otro dispositivo',
     '<p>'+(otherProfile?'Envía este enlace a tu pareja. Al abrirlo en su navegador habitual, solo tendrá que pulsar <b>Aceptar invitación</b>.':'Abre este enlace en otro móvil u ordenador tuyo. Podrás editar tus mismos corazones allí.')+'</p>'+
     '<div class="pairNote"><b>Un solo uso · 30 minutos</b><br>Quien use el enlace podrá ver ambas listas y editar '+(otherProfile?'las favoritas de tu pareja.':'tus favoritas.')+'</div>'+
     (navigator.share?button('share','Compartir enlace','dark'):'')+
     button('copy',ico('copy')+' Copiar enlace',navigator.share?'':'dark')+
     '<input type="text" aria-label="Enlace de invitación privado" id="pairLink" readonly>'+
     '<div class="pairOptions">'+button('cancel','Anular invitación')+'</div>','link');
   $('#pairLink').value=url.href;
   linkExpiry=setTimeout(()=>{if(panel.open&&screen==='link'){manage();msg.textContent='El enlace ha caducado. Puedes crear otro.'}},1800000);
 }
 const errors={
   denied:'Este dispositivo ya no tiene acceso. Pide otra invitación.',
   expired:'El enlace ha caducado, se ha anulado o ya se usó. Pide otro enlace.',
   invalid:'El enlace no es válido. Copia la invitación completa.',
   limit:'Se ha alcanzado el límite. Desvincula un dispositivo o prueba más tarde.',
   storage:'Necesitas espacio y permiso para guardar datos en este navegador.',
   linked:'Este navegador ya está vinculado. Cierra y vuelve a abrir Favoritas.'
 };
 let managing=false;
 async function changeLink(action){
   if(action==='create'||action==='join'){
     if(read())throw problem('linked');
     const code=action==='join'?invite||$('#pairInput').value.trim().split(prefix).pop():null;
     if(action==='join'&&!validCode.test(code))throw problem('invalid');
     try{localStorage.setItem(storage+'.check','1');localStorage.removeItem(storage+'.check')}
     catch{throw problem('storage')}
     if(!starting||starting.code!==code)starting={token:random(32),code};
     const token=starting.token,changes=ids(db.fav).map(id=>[id,true]);
     const data=await request(action,token,code?{code,changes}:{changes});
     scope='all';remoteIssue=false;problemText='';
     storeState(build(data,token));
     starting=null;
     if(action==='join'){
       panel.close();notify('Favoritas vinculadas');return;
     }
     action='partner';
   }
   if(!state||read()?.token!==state.token)throw problem('linked');
   if(action==='refresh'||action==='leave'||hasChanges(state))await flush();
   if(action==='refresh'){manage();msg.textContent='Favoritas al día.';return}
   const linking=action==='partner'||action==='self';
   const extra=linking?{code:random(16),profile:action==='self'?state.profile:1-state.profile}:{};
   const token=state.token;
   const data=await request(linking?'invite':action,token,extra);
   if(read()?.token!==token)return;
   if(action==='leave'){
     storeState(null);panel.close();notify('Desvinculado. Conservas tus favoritas en este navegador.');return;
   }
   storeState(build(data,token,read().pending));
   if(linking)showLink(extra.code,action==='partner');
   else{manage();msg.textContent=action==='cancel'?'Invitación anulada.':'Los demás dispositivos ya no tienen acceso.'}
 }
 async function operate(action){
   if(managing)return;
   managing=true;
   const title=state?'Sincronizando…':'Vinculando…';
   msg.textContent=title;
   for(const b of panel.querySelectorAll('button'))b.disabled=true;
   try{await exclusive(()=>changeLink(action))}
   catch(error){
     if(error.code==='denied'&&state){lost();notify(errors.denied);return}
     if(state&&(action==='create'||action==='join'))manage();
     msg.textContent=errors[error.code]||'No se ha podido conectar. Comprueba tu conexión e inténtalo de nuevo.';
   }finally{
     managing=false;
     for(const b of panel.querySelectorAll('button'))b.disabled=false;
     schedule(state&&hasChanges(state)?100:undefined);
   }
 }
 async function shareLink(action){
   const field=$('#pairLink');
   if(!field)return;
   if(action==='share'){
     try{await navigator.share({title:'A fuego lento',text:'Comparte conmigo las favoritas de A fuego lento',url:field.value});return}
     catch(err){if(err.name==='AbortError')return}
   }
   try{await navigator.clipboard.writeText(field.value);msg.textContent='Enlace copiado. Pégalo en un chat privado.'}
   catch{field.select();msg.textContent='Copia el enlace seleccionado y pégalo en un chat privado.'}
 }
 $('#pairManage').onclick=manage;
 panel.addEventListener('cancel',e=>{if(managing)e.preventDefault()});
 panel.addEventListener('close',()=>{
   clearTimeout(linkExpiry);content.replaceChildren();screen='';invite=null;
 });
 panel.onclick=e=>{
   if(managing)return;
   const action=e.target.closest('[data-pair]')?.dataset.pair;
   if(e.target===panel||action==='close'||action==='done'){panel.close();return}
   if(action==='back')manage();
   else if(action==='paste')joinView();
   else if(action==='copy'||action==='share')shareLink(action);
   else if(action==='unlink')show('Desvincular este dispositivo',
     '<p>Tus corazones se conservarán aquí. Dejarás de ver los de tu pareja y se anulará la invitación pendiente.</p>'+
     (state.devices===1?'<p>Es el último dispositivo. Se borrarán las dos listas de la nube.</p>':'')+button('leave','Desvincular','dark')+back);
   else if(action==='revoke')show('Cerrar los demás accesos',
     '<p>Se conservarán las dos listas. Tu pareja y tus otros dispositivos necesitarán una invitación nueva.</p>'+button('reset','Desconectar los demás','dark')+back);
   else if(['create','join','partner','self','cancel','refresh','reset','leave'].includes(action))operate(action);
 };
 function onRoute(){
   if(panel.open&&!managing)panel.close();
   if(location.hash.startsWith(prefix)){
     const code=location.hash.slice(prefix.length);
     history.replaceState(null,'','#favoritas');
     queueMicrotask(()=>{
       joinView(validCode.test(code)?code:'');
       if(!validCode.test(code)&&!state)msg.textContent=errors.invalid;
     });
   }
   if(location.hash==='#favoritas')wake();
 }
 window.Pareja={linked,includes,label,emptyState,updateBar,onRoute,changed,title:()=>state?'Favoritas':'Mis favoritas'};
 if(state){apply(state);schedule(0)}
 if(location.hash.startsWith(prefix))route();
 else if(page==='favoritas')render();
})();
