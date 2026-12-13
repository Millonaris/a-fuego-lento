'use strict';
// Los planes, las listas y el registro de lo comido funcionan de forma independiente.
const Diet = (() => {
 const foods = new Map(foodsMarket.map(p=>[p.code,p]));
 const dayNames=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
 const slots=['Desayuno','Comida','Merienda','Cena'];
 const zero=()=>[0,0,0,0];
 const add=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k);
 const round=v=>v.map((q,i)=>i?Math.round(q*10)/10:Math.round(q));
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const state=()=>db.diet??={week:Array.from({length:7},()=>[null,null,null,null]),frozen:false,ticked:[]};
 const stock=()=>db.ice.reduce((a,f)=>{
   if(!f.previous && by(f.id)&&!by(f.id).cold)a[f.id]=(a[f.id]||0)+f.n;
   return a;
 },{});
 function values(meal){
   let a=zero();
   if(!meal)return a;
   if(meal.id){
     const r=by(meal.id);
     a=r.macro.slice();
     if(meal.x && r.options.includes(meal.x))a=add(a,sides[meal.x].slice(2,6),meal.g/100);
     for(const [index,code] of Object.entries(meal.changes||{})){
       const [q,u,,...v]=r.ingredients[index],food=foods.get(code);
       if(food?.unit===u)a=add(a,add(food.values,v,-1),q/400);
     }
   }
   for(const [code,q] of meal.items||[])a=add(a,foods.get(code).values,q/(foods.get(code).unit==='ud'?1:100));
   return a;
 }
 const sum=day=>day.reduce((a,m)=>add(a,values(m)),zero());
 const toItem=([alias,q])=>[menuFoods[alias],q];
 // La cantidad es por toma. Los límites son de presentación y no una prescripción.
 const bases=[
   ['Avena con queso batido y plátano',['oats',80,45,115,5],['quark',300,175,400,25],['banana',120,80,180,10],['peanut',25,10,40,5]],
   ['Avena con leche, manzana y nueces',['oats',75,45,110,5],['milk',250,150,350,25],['quark',150,100,250,25],['apple',150,100,200,10],['walnuts',25,10,45,5]],
   ['Tostadas con pavo y fruta',['bread',110,65,155,5],['turkey',70,40,100,10],['milk',250,150,350,25],['apple',150,90,200,10],['almonds',30,15,45,5]],
   ['Queso batido con manzana y almendras',['quark',275,175,400,25],['oats',70,30,105,5],['apple',140,100,220,10],['almonds',30,15,50,5]],
   ['Pan con crema de cacahuete y plátano',['bread',100,55,145,5],['peanut',30,15,45,5],['banana',120,70,170,10],['quark',250,150,350,25]],
   ['Bocadillo de pavo y nueces de postre',['bread',110,60,155,5],['turkey',80,40,110,10],['quark',175,100,250,25],['walnuts',30,10,45,5],['apple',130,80,180,10]],
   ['Copos de maíz con leche y plátano',['flakes',70,45,95,5],['milk',250,150,350,25],['yogurt',175,125,275,25],['banana',100,70,160,10],['almonds',30,20,45,5]],
   ['Muesli con manzana y postre proteico',['muesli',70,40,100,5],['yogurt',250,150,325,25],['apple',125,85,195,10],['walnuts',20,10,40,5]],
   ['Crema de cacahuete con manzana y cereales',['apple',150,100,200,10],['peanut',30,15,45,5],['yogurt',225,150,300,25],['flakes',55,25,90,5]]
 ];
 function breakfast(t){
   const b=bases[t];
   return {title:b[0],items:b.slice(1).map(toItem),template:t};
 }
 const caps=[0,250,250,110,350,0,100,100];
 function plate(id,variant=false){
   const r=by(id);
   const x=!r.options.length?0:variant?pick(r.options):preferred[id]||r.options[0];
   return {id,x,g:x?Math.min(caps[x],Math.max(40,Math.round((db.goal[2]/4-r.macro[2])*20/sides[x][4])*5)):0,items:[]};
 }
 function score(v){
   return v.reduce((s,n,i)=>s+((n-db.goal[i])/[40,7,9,4][i])**2,0);
 }
 function adjust(row){
   const knobs=[];
   for(const m of row){
     if(!m||m.lock)continue;
     if(m.x)knobs.push({a:m,k:'g',min:[0,65,65,30,100,0,30,30][m.x],max:caps[m.x],step:5,v:sides[m.x].slice(2,6)});
     if(m.template!=null)m.items.forEach((a,i)=>{
       const [,,min,max,step]=bases[m.template][i+1];
       knobs.push({a,k:1,min,max,step,v:foods.get(a[0]).values});
     });
   }
   let total=sum(row);
   for(let pass=0;pass<6;pass++){
     let changed=false;
     for(const {a,k,min,max,step,v} of knobs.reverse()){
       let best=score(total),q=a[k];
       for(let n=min;n<=max;n+=step){
         const s=score(add(total,v,(n-a[k])/100));
         if(s<best-1e-8){q=n;best=s}
       }
       if(a[k]!==q){total=add(total,v,(q-a[k])/100);a[k]=q;changed=true}
     }
     if(!changed)break;
   }
   return score(total);
 }
 // Posiciones de lo que se añade al servir en cada receta por partes.
 // Las guarniciones opcionales se computan fuera de la receta, incluso con una salsa congelada.
 const freshParts={
   10:[],22:[7],25:[9],26:[],30:[10],31:[1,9],32:[1],33:[1,4],34:[1,8,9,10],35:[1,3],
   36:[1,2,3,4,5,6,7,8],37:[1,5,6],38:[1,2,3,4,5,6],39:[6,7,8,9],40:[1,2,3,7,8,9],41:[1],
   58:[3],65:[0],66:[0],67:[1,2,3,4,5,6],68:[1,2,3,4,5,6],69:[1,2,3,4,5,6,7],70:[1,2,3,4,5,6,7],
   71:[1,2,3,4],72:[1,2,3,4,5,6,7,8],227:[1,2,3,9],228:[1,2],229:[1,2,3,9]
 };
 function reserved(week=state().week){
   const left=stock(),used=new Set();
   if(state().frozen)week.forEach((day,d)=>day.forEach((m,s)=>{
     if(m?.id && !Object.keys(m.changes||{}).length && left[m.id]>0){left[m.id]--;used.add(d+'-'+s)}
   }));
   return {left,used};
 }
 const mains=()=>recipes.filter(r=>r.families.includes('Carne o pescado') && !r.families.includes('Cordero') && r.mode==='full' && r.fat<=16 && r.protein>=30 && r.lean);
 function generate(indices){
   const w=state().week;
   for(const i of indices)w[i]=w[i].map(m=>m?.lock?m:null);
   const {left}=reserved(w);
   const pool=mains(),batch=[];
   for(const all of [pool.filter(r=>/merluza|pescadilla|abadejo/.test(r.products)),pool.filter(r=>r.beans),pool.filter(r=>r.families.includes('Pollo')),pool.filter(r=>r.families.includes('Pavo'))]){
     const opts=all.filter(r=>!batch.includes(r.id));
     batch.push(pick(opts.length?opts:pool).id);
   }
   for(const d of indices){
     const row=w[d];
     const fixed=new Set(row.filter(m=>m?.id).map(m=>m.id));
     const pairs={};
     for(const s of [1,3]){
       if(row[s])continue;
       const available=state().frozen?Object.keys(left).map(Number).filter(id=>left[id]>0&&!fixed.has(id)):[];
       if(available.length){
         pairs[s]=available[0];left[pairs[s]]--;
       }else if(indices.length>1){
         const idx=[[0,1],[2,3],[1,2],[3,0],[2,0],[1,3],[0,2]][d][s===1?0:1];
         pairs[s]=[...batch.slice(idx),...batch.slice(0,idx)].find(id=>!fixed.has(id));
       }
       if(pairs[s])fixed.add(pairs[s]);
     }
     let best=Infinity,winner;
     for(let trial=0;trial<38;trial++){
       const out=row.slice(),taken=new Set(fixed);
       for(const s of [1,3]){
         if(out[s])continue;
         let id=pairs[s];
         if(!id){
           const candidates=pool.filter(r=>!taken.has(r.id));
           id=pick(candidates).id;
         }
         taken.add(id);out[s]=plate(id,trial%3===2);
       }
       if(!out[0])out[0]=breakfast(pick([0,1,2,3,4,6,7].filter(i=>i!==out[2]?.template)));
       if(!out[2])out[2]=breakfast(pick([2,3,4,5,7,8].filter(i=>i!==out[0]?.template && !(out[0]?.template===2&&i===5))));
       const fit=adjust(out);
       const yesterday=d>0?w[d-1]:null;
       // Evita repetir el mismo desayuno o merienda en días consecutivos si hay un ajuste similar.
       const cost=fit+(indices.length>1&&yesterday?[0,2].filter(s=>!out[s].lock&&out[s].template===yesterday[s]?.template).length*2:0);
       if(cost<best){best=cost;winner=out}
     }
     w[d]=winner;
   }
 }
 function shopping(indices){
   const rows=new Map(),{used}=reserved(),batches=new Map();
   function put(name,q,unit,code){
     if(name==='agua'||!q)return;
     const food=foods.get(code);
     if(food?.unit!==unit)code=null;
     const key=(code||name)+'_'+unit;
     let item=rows.get(key)||{key,name:code?food.name:name,unit,q:0,code};
     item.q+=q;rows.set(key,item);
   }
   for(const d of indices)state().week[d].forEach((m,s)=>{
     if(!m)return;
     if(m.id){
       const r=by(m.id);
       if(!used.has(d+'-'+s)){
         batches.set(m.id,(batches.get(m.id)||0)+1);
         r.ingredients.forEach(([q,u,k],i)=>put(k,q/4,u,m.changes?.[i]||shoppingPairs[k]));
       }else if(r.parts){
         for(const i of freshParts[m.id]){
           const [q,u,k]=r.ingredients[i];put(k,q/4,u,shoppingPairs[k]);
         }
       }
       if(m.x)put(sides[m.x][0],m.g,'g',shoppingPairs[shortSides[m.x]]);
     }
     for(const [code,q] of m.items){
       const p=foods.get(code);put(p.name,q,p.unit,code);
     }
   });
   let price=0,priced=0;
   for(const row of rows.values()){
     const p=foods.get(row.code);
     if(p?.size>0){row.packs=Math.ceil(row.q/p.size);if(p.price>0){row.cost=row.packs*p.price;price+=row.cost;priced++}}
   }
   return {rows:[...rows.values()].sort((a,b)=>a.name.localeCompare(b.name,'es')),price,priced,batches};
 }
 return {freshParts,state,foods,slots,dayNames,sum,values,round,stock,plate,generate,reserved,shopping,adjust};
})();
