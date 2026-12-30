'use strict';
// Todas las fechas del diario corresponden al calendario local del dispositivo.
const Agenda=(()=>{
 const weekIndex=(d=new Date())=>(d.getDay()+6)%7;
 function date(n=0){
  const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d;
 }
 const stamp=(d=date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const log=(n=0)=>db.journal?.[stamp(date(n))]||{};
 const photo=m=>m?.id||Diet.snacks[m?.template??m?.photo]?.image||((m?.template??m?.photo)!=null?313+(m.template??m.photo):0);
 const recipe=id=>by(id)||snackByPhoto.get(id);
 const rating=id=>db.ratings?.[id]||{};
 const allowed=id=>rating(id).taste!=='no'&&!recipe(id)?.crustaceanAlert;
 function rank(id,frozen=false){
  const p=rating(id);
  return (p.taste==='love'?4:p.taste==='yes'?2:0)+(isFav(id)?1:0)+(frozen?(p.thaw==='good'?2:p.thaw==='bad'?-6:0):0)-(p.slow?2:0);
 }
 function pickMeal(list,id,frozen=false){
   const weights=list.map(x=>Math.pow(1.6,rank(id(x),frozen)));
   let n=Math.random()*weights.reduce((a,b)=>a+b,0);
   return list.find((x,i)=>(n-=weights[i])<0)||list.at(-1);
 }
 const euro=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
 const prices=new Map();
 function needs(r,n=1,x=r.sideX,g=r.sideG){
  const rows=new Map();
  function add(name,q,unit,code){
   if(word(name)==='agua'||!q)return;
   if(foodIndex.get(code)?.unit!==unit)code=null;
   const key=code||name+'_'+unit;
   const item=rows.get(key)||{code,name,unit,q:0};
   item.q+=q;rows.set(key,item);
  }
  if(r.snack){
   for(const [code,q] of Diet.breakfast(r.template).items){
    const p=foodIndex.get(code);add(p.name,q*n,p.unit,code);
   }
  }else{
   for(const [q,u,k] of r.ingredients)add(k,q*n/4,u,shoppingPairs[k]);
   if(x&&r.options.includes(x)){
    const a=sidePurchase(x,g*n);add(a.name,a.g,'g',a.code);
   }
  }
  return [...rows.values()];
 }
 function price(r){
  if(!r.sideX&&prices.has(r.id))return prices.get(r.id);
  let cost=0,priced=0;
  const rows=needs(r);
  for(const a of rows){
   const p=foodIndex.get(a.code);
   if(p?.price>0&&p.size>0){priced++;cost+=p.price*a.q/p.size}
  }
  const value={cost,priced,total:rows.length,complete:priced>0&&rows.length===priced};
  if(!r.sideX)prices.set(r.id,value);return value;
 }
 const stock=code=>code?db.pantry?.[code]||0:0;
 function balance(rows){
  const out=[],left=new Map();
  for(const a of rows){
   const available=left.get(a.code)??stock(a.code);
   const n=Math.min(a.q,available);
   left.set(a.code,available-n);
   if(a.q-n<=.00001)continue;
   const b={...a,q:a.q-n,stock:n};
   if(n){delete b.breadCount;delete b.breadLabel}
   out.push(b);
  }
  return out;
 }
 function packs(rows){
  let cost=0,priced=0;
  for(const a of rows){
   const p=foodIndex.get(a.code);
   if(a.breadCount)a.breadLabel=Bread.describe(p,a.breadCount);
   if(!(p?.size>0))continue;
   const count=a.breadCount&&p.slicesPerPack?a.breadCount/p.slicesPerPack:p.packUnit?Math.floor(a.q/p.packUnit)/p.packCount+(a.q%p.packUnit)/p.size:a.q/p.size;
   a.packs=Math.ceil(count-1e-10);
   if(p.price>0){a.cost=a.packs*p.price;cost+=a.cost;priced++}
  }
  return {cost,priced};
 }
 function removeStock(rows){
  const used={};
  for(const a of rows){
   const n=Math.min(stock(a.code),a.q);
   if(n){used[a.code]=(used[a.code]||0)+n;db.pantry[a.code]=Math.round((stock(a.code)-n)*10000)/10000;if(!stock(a.code))delete db.pantry[a.code]}
  }
  return used;
 }
 const pressure=[86,108,177],air=[61,55];
 const micro=r=>/\bmicroondas\b/i.test(r.steps.join(' '));
 const recent=id=>Object.entries(db.journal||{}).some(([k,v])=>k>=stamp(date(-6))&&Object.values(v).some(e=>photo(e.meal)===id))||db.cooked?.[id]>=stamp(date(-6));
 function matches(r,f){
  if(f.liked&&!['love','yes'].includes(rating(r.id).taste)||f.thawed&&rating(r.id).thaw!=='good'||f.avoid&&!allowed(r.id))return false;
  if(f.lunchbox&&(r.sauce||!(isSandwich(r)||r.quick==='Sin cocinar'||r.mode==='full'&&!r.snack||r.batch)))return false;
  if(f.quickHands&&r.active>10||f.coldPrep&&!withoutCooking(r)||f.big&&!r.kids&&(r.mode!=='full'||r.snack))return false;
  if(f.highCarb&&r.carbs<80||f.filling&&(r.protein<35||!r.beans)||f.noSugar&&!r.batch)return false;
  if(f.pot&&(r.oven||!r.stew||/sartén|otra (cazuela|olla)|segunda (cazuela|olla)/i.test(r.steps.join(' '))))return false;
  if(f.roner&&!r.roner)return false;
  if(f.express&&!pressure.includes(r.id)||f.air&&!air.includes(r.id)||f.micro&&!micro(r))return false;
  if(f.unseen&&recent(r.id)||f.affordable&&(!price(r).complete||price(r).cost>3))return false;
  if(f.have&&balance(needs(r)).length)return false;
  return true;
 }
 function costOrder(a,b){
  const x=price(a),y=price(b);
  return Number(y.complete)-Number(x.complete)||(x.complete?x.cost-y.cost:y.priced/y.total-x.priced/x.total);
 }
 // Lo anotado se conserva por fecha aunque se vuelva a generar la semana tipo.
 function day(n=0){
   const done=log(n);
   return Diet.state().week[weekIndex(date(n))].map((m,s)=>done[s]?{...done[s].meal,lock:true}:m);
 }
 function used(d,s){
  const n=(d-weekIndex()+7)%7;
  return log(n)[s];
 }
 function upcoming(){
   const {used}=Diet.reserved(),list=[];
   for(let n=0;n<7;n++)day(n).forEach((m,s)=>{
    if(used.has(weekIndex(date(n))+'-'+s))list.push({n,s,m});
   });
   return list;
 }
 function proposal(slot,m){
   const row=clone(day());
   row[slot]={...m,lock:true};
   Diet.adjust(row);
   return row;
 }
 function apply(row){
   const target=Diet.state().week[weekIndex()];
   row.forEach((m,s)=>{if(!log()[s]&&!target[s]?.lock)target[s]=m});
 }
 function eat(slot,m,frozen,fromPantry){
  if(log()[slot])return false;
  const row=proposal(slot,m),before=clone(Diet.state().week[weekIndex()]);
  let lot=null;
  if(frozen){
    const i=db.ice.reduce((best,x,k)=>!x.previous&&x.id===m.id&&x.n>0&&(best<0||x.date<db.ice[best].date)?k:best,-1);
    if(i===-1)return false;
    lot={...db.ice[i],n:1};if(--db.ice[i].n===0)db.ice.splice(i,1);
  }
  const rows=[];
  if(fromPantry){
    if(m.id){
      const r=by(m.id);
      r.ingredients.forEach(([q,u,k],i)=>{
        if(frozen&&!Diet.freshParts[m.id]?.includes(i))return;
        const code=m.changes?.[i]||shoppingPairs[k];
        if(foodIndex.get(code)?.unit===u)rows.push({code,q:q/4});
      });
      if(m.x){const a=sidePurchase(m.x,m.g);rows.push({code:a.code,q:a.g})}
    }
    for(const [code,q] of m.items)rows.push({code,q});
  }
  db.journal??={};
  db.journal[stamp()]??={};
  const consumed=removeStock(rows);
  db.journal[stamp()][slot]={meal:clone(m),lot,consumed,at:Date.now()};
  apply(row);
  db.undoMeal={stamp:stamp(),slot,before,after:clone(Diet.state().week[weekIndex()])};
  save();return true;
 }
 function undo(slot){
  const entry=log()[slot];if(!entry)return;
  if(entry.lot){
    const prev=db.ice.find(a=>a.date===entry.lot.date&&a.id===entry.lot.id&&!a.previous);
    if(prev)prev.n++;else db.ice.push(entry.lot);
    db.ice.sort((a,b)=>a.date-b.date);
  }
  db.pantry??={};for(const [code,n] of Object.entries(entry.consumed||{}))db.pantry[code]=Math.round((stock(code)+n)*10000)/10000;
  delete log()[slot];
  if(!Object.keys(log()).length)delete db.journal[stamp()];
  const u=db.undoMeal;
  if(u?.stamp===stamp()&&u.slot===slot&&JSON.stringify(u.after)===JSON.stringify(Diet.state().week[weekIndex()]))Diet.state().week[weekIndex()]=u.before;
  else apply(rebalance());
  delete db.undoMeal;save();
 }
 function rebalance(){const row=clone(day());Diet.adjust(row);return row}
 function weekPlan({total,minutes,quantity,weekday,onlyFav}){
   const set=recipes.filter(r=>r.mode==='full'&&!isSandwich(r)&&r.families.includes('Carne o pescado')&&r.protein>=30&&r.fat<=16&&r.lean&&allowed(r.id)&&(!onlyFav||isFav(r.id)));
   const list=[],family=r=>r.families.find(t=>['Pollo','Pavo','Ternera','Pescado','Cerdo'].includes(t));
   const score=new Map(set.map(r=>[r.id,rank(r.id,true)*6+Math.random()*18-(recent(r.id)?12:0)]));
   const factor=n=>1+Math.max(0,n-4)*.1;
   let remaining=total,elapsed=0;
   // Una sola preparación a la vez. Se reserva margen para cortar y repartir las tandas grandes.
   while(remaining>0&&list.length<quantity){
    const n=Math.ceil(remaining/(quantity-list.length));
    const a=set.filter(r=>!list.some(v=>v.id===r.id)).map(r=>({id:r.id,n,minutes:Math.ceil(r.time+(factor(n)-1)*r.active),family:family(r)}));
    const room=(minutes-elapsed)/(quantity-list.length);
    const fits=a.filter(r=>r.minutes<=room);
    const rate=a=>score.get(a.id)-(list.some(t=>t.family===a.family)?22:0);
    const best=fits.length?fits.sort((a,b)=>rate(b)-rate(a))[0]:a.sort((a,b)=>a.minutes-b.minutes)[0];
    if(!best||elapsed+best.minutes>minutes)break;
    elapsed+=best.minutes;list.push(best);remaining-=best.n;
   }
   list.sort((a,b)=>b.minutes-a.minutes);
   return {total,minutes,quantity,weekday,onlyFav,list,elapsed,remaining};
 }
 function rotation(list){
  const left=list.map(x=>({...x})),out=[];
  while(left.some(x=>x.n>0))for(const x of left)if(x.n>0){out.push(x.id);x.n--}
  return out;
 }
 return {weekIndex,date,stamp,log,photo,recipe,rating,allowed,rank,pickMeal,euro,needs,price,stock,balance,packs,removeStock,pressure,air,matches,costOrder,day,used,upcoming,proposal,apply,eat,undo,weekPlan,rotation};
})();
