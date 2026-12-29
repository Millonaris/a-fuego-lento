'use strict';
// Los planes, las listas y el registro de lo comido funcionan de forma independiente.
const Diet = (() => {
 const foods = foodIndex;
 const dayNames=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
 const slots=['Desayuno','Comida','Merienda','Cena'];
 const zero=()=>[0,0,0,0];
 const add=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k);
 const round=v=>v.map((q,i)=>i?Math.round(q*10)/10:Math.round(q));
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const state=()=>db.diet??={week:Array.from({length:7},()=>[null,null,null,null]),frozen:false,ticked:[]};
 const stock=()=>db.ice.reduce((a,f)=>{
   if(!f.previous && by(f.id)&&!by(f.id).sauce&&!by(f.id).kids&&!by(f.id).cold&&(by(f.id).parts||by(f.id).mode==='full'))a[f.id]=(a[f.id]||0)+f.n;
   return a;
 },{});
 function values(meal){
   let a=zero();
   if(!meal)return a;
   if(meal.actual)return meal.actual.slice();
   if(meal.id){
     const r=by(meal.id);
     a=r.macro.slice();
     if(meal.x && r.options.includes(meal.x))a=add(a,sides[meal.x].slice(2,6),meal.g/100);
     for(const [index,code] of Object.entries(meal.changes||{})){
       const [q,u,,...v]=r.ingredients[index],food=foods.get(code);
       if(food?.unit===u)a=add(a,add(food.values,v,-1),q/(4*nutrientBase(food)));
     }
   }
   for(const [code,q] of meal.items||[])a=add(a,foods.get(code).values,q/nutrientBase(foods.get(code)));
   return a;
 }
 const sum=day=>day.reduce((a,m)=>add(a,values(m)),zero());
 const toItem=([alias,q])=>[menuFoods[alias]??alias,q];
 // La cantidad es por toma. Los límites son de presentación y no una prescripción.
 const bases=[
   ['Avena con queso batido y plátano',['oats',80,45,115,5],['quark',300,175,400,25],['banana',120,80,180,10],['peanut',25,10,40,5]],
   ['Avena con leche, manzana y nueces',['oats',75,45,110,5],['milk',250,150,350,25],['quark',150,100,250,25],['apple',150,100,200,10],['walnuts',25,10,45,5]],
   ['Tostadas con pavo y fruta',['bread',116,58,145,29],['turkey',70,40,100,10],['milk',250,150,350,25],['apple',150,90,200,10],['almonds',30,15,45,5]],
   ['Queso batido con manzana y almendras',['quark',275,175,400,25],['oats',70,30,105,5],['apple',140,100,220,10],['almonds',30,15,50,5]],
   ['Pan con crema de cacahuete y plátano',['bread',87,58,145,29],['peanut',30,15,45,5],['banana',120,70,170,10],['quark',250,150,350,25]],
   ['Bocadillo de pavo y nueces de postre',['bread',116,58,116,58],['turkey',80,40,110,10],['quark',175,100,250,25],['walnuts',30,10,45,5],['apple',130,80,180,10]],
   ['Copos de maíz con leche y plátano',['flakes',70,45,95,5],['milk',250,150,350,25],['yogurt',175,125,275,25],['banana',100,70,160,10],['almonds',30,20,45,5]],
   ['Muesli con manzana y yogur griego ligero',['muesli',70,40,100,5],['yogurt',250,150,325,25],['apple',125,85,195,10],['walnuts',20,10,40,5]],
   ['Crema de cacahuete con manzana y cereales',['apple',150,100,200,10],['peanut',30,15,45,5],['yogurt',225,150,300,25],['flakes',55,25,90,5]]
 ];
 // Propuesta culinaria por toma, específica para el granulado Hacendado de 200 g.
 const steviaCode='8480000198174';
 function steviaGrams(b){
   if(b?.kind[0]!=='D')return 0;
   if(b.batch)return /cacao puro|remolinos de cacahuete/i.test(b.title)?1.5:/plátano|piña|manzana/.test(b.title) ? .75 : 1;
   if(/plátano|pasas|vainilla|mango|piña|dátiles/.test(b.title))return .5;
   if(/cacao|limón|calabaza|bizcocho|torrijas/.test(b.title))return 1;
   return .75;
 }
 const snacks=snackBook.map((entry,i)=>{
   // Las masas y los platos congelados conservan sus proporciones.
   if(entry.parts){
     const precise=entry.family==='francesa'||entry.batch>1||/gofre|bizcoch|crepe|tarta|tortita[s]? de (?!maíz)|barrita|quiche|hornead|al horno|mug cake|galleta|flan|trufa|crumble|pan de plátano|torrija/i.test(entry.title)||entry.kind[1]==='F';
     bases.push([entry.title,...entry.parts.map(([code,q])=>{
       const p=foods.get(code);
       if(entry.basic&&code==='8480000103635')return [code,q,200,350,25];
       if(entry.basic&&code===menuFoods.flakes)return [code,q,50,95,5];
       if(code==='HSN-EVOWHEY-V'||precise||q<15||p.unit==='ud'||/tortilla de trigo|arroz precocido/i.test(p.name))return [code,q,q,q,1];
       const pieces=Bread.automatic(p);
       if(pieces.length){
         const pairs=Bread.paired(p,entry.title);
         const choices=pieces.filter((g,i)=>(!pairs||i%2===1)&&g>=q*.65&&g<=q*1.5);
         return [code,q,choices[0]??q,choices.at(-1)??q,1,choices];
       }
       const step=q>=100?10:5, snack=p.cat==='Frutos secos';
       return [code,q,Math.max(step,Math.ceil(q*(snack ? .5 : .7)/step)*step),Math.floor(q*(snack?1.8:1.4)/step)*step,step];
     })]);
   }
   return {...entry,title:bases[i][0],id:i,storeReady:bases[i].slice(1).map(toItem).every(([c])=>storeReady(foods.get(c)))};
 });
 function breakfast(t,sweeten=false){
   const b=bases[t],items=b.slice(1).map(toItem);
   const dose=sweeten&&steviaGrams(snacks[t]);
   if(dose)items.push([steviaCode,dose]);
   return {title:b[0],items,template:t};
 }
 function recipeItemCount(m){
   if(m.template==null)return m.extraStart??Infinity;
   const n=bases[m.template].length-1;
   return n+Number(m.items[n]?.[0]===steviaCode);
 }
 function bounds(x){
   const pieces=Bread.automatic(sideBread(x));
   if(pieces.length)return [pieces[0],pieces.at(-1)];
   if(ricePack(x))return [ricePack(x),2*ricePack(x)];
   if(x===8)return [25,100];
   if(sideTypes[x]==='rice')return [65,280];
   if(x===4)return [100,350];
   if(sideTypes[x]==='tubers')return [75,250];
   if(sideTypes[x]==='veg')return [100,300];
   return [30,x===7?100:110];
 }
 function plate(id,variant=false){
   const r=by(id);
   const x=!r.options.length?0:variant?pick(r.autoSides):preferred[id]||r.autoSides[0];
   const grams=x?Math.min(bounds(x)[1],Math.max(x===8?25:40,Math.round((db.goal[2]/4-r.macro[2])*20/sides[x][4])*5)):0;
   return {id,x,g:Bread.closest(Bread.automatic(sideBread(x)),wholeRice(x,grams)),items:[]};
 }
 const weight=[38,6,9,4];
 const score=v=>v.reduce((s,n,i)=>s+((n-db.goal[i])/weight[i])**2,0);
 const dot=(v,w)=>v.reduce((s,x,i)=>s+x*w[i]/(weight[i]**2),0);
 // Ajuste por mínimos cuadrados en pasos de cocina. No altera platos ni tomas fijadas.
 function adjust(row,extras=true,fine=true,fixedSide=null){
   if(row.some(m=>!m))return score(sum(row));
   const knobs=[],options=[];
   for(const m of row){
     if(m.lock)continue;
     if(m.x&&m!==fixedSide){
       const [min,max]=bounds(m.x);
       const choices=Bread.automatic(sideBread(m.x));
       m.g=Bread.closest(choices,wholeRice(m.x,m.g));
       if(max>min)knobs.push({a:m,k:'g',min,max,step:ricePack(m.x)||5,choices,v:sides[m.x].slice(2,6)});
     }
     if(m.extraStart!=null){m.items=m.items.slice(0,m.extraStart);delete m.extraStart}
     if(m.template==null)continue;
     const b=bases[m.template];
     m.items=m.items.slice(0,recipeItemCount(m));
     m.items.forEach((a,i)=>{
       if(a[0]===steviaCode)return;
       const [,,min,max,step,choices]=b[i+1],p=foods.get(a[0]);
       if(Bread.weights(p).length)a[1]=Bread.nearest(p,a[1],b[0]);
       if(max>min&&p.unit!=='ud')knobs.push({a,k:1,min,max,step,choices,v:p.values});
     });
     if(extras&&!snacks[m.template].basic)options.push(m);
   }
   // Deja los tazones y bocadillos básicos sin añadidos. Los extras se sirven de postre.
   if(extras)for(const m of row){
     if(options.length===2)break;
     if(m.id&&!m.lock)options.push(m);
   }
   let total=sum(row);
   // Complementos separados de la receta, solo si ayudan a cubrir el objetivo.
   // Se reparten entre las tomas disponibles y los que queden a cero no se compran.
   const bonus=[];
   if(options.length){
     options.sort((a,b)=>values(a)[3]-values(b)[3]);
     for(const m of options){
       const nuts=m.items.some(([code])=>foods.get(code).cat==='Frutos secos');
       const cap=nuts?20:35;
       const a=[menuFoods.walnuts,0];
       bonus.push({m,a,k:1,min:0,max:cap,step:5,v:foods.get(a[0]).values});
     }
     for(const [alias,max,step,idx] of [['banana',180,30,2],['quark',225,25,1]]){
       const m=options.slice().sort((a,b)=>values(a)[idx]-values(b)[idx])[0];
       const a=[menuFoods[alias],0];
       if(m.items.some(([c])=>c===a[0]))continue;
       bonus.push({m,a,k:1,min:0,max,step,v:foods.get(a[0]).values});
     }
   }
   // Una propuesta de pan siempre compite con otras raciones completas,
   // incluso al optimizar dos cantidades juntas. Los gramos libres no cambian.
   function proposal({min,max,step,choices},ideal){
     return choices?.length?Bread.closest(choices,ideal):Math.max(min,Math.min(max,min+Math.round((ideal-min)/step)*step));
   }
   function refine(list,passes){
     for(let pass=0;pass<passes;pass++){
       let changed=false;
       for(const knob of list.reverse()){
         const {a,k,v}=knob;
         const need=add(db.goal,total,-1),delta=100*dot(v,need)/dot(v,v);
         if(!Number.isFinite(delta))continue;
         const n=proposal(knob,a[k]+delta);
         if(a[k]===n)continue;
         const next=add(total,v,(n-a[k])/100);
         if(score(next)<score(total)-1e-8){total=next;a[k]=n;changed=true}
       }
       if(!changed)break;
     }
   }
   refine(knobs,10);
   const expanded=bonus.length&&score(total)>.7;
   const all=expanded?[...knobs,...bonus]:knobs;
   if(expanded)refine(all,18);
   // Dos cantidades a la vez pueden compensarse aunque por separado empeoren el día.
   if(fine){
     for(let round=0;round<4;round++){
       let best=score(total),move;
       for(const x of all)for(const y of all){
         if(x===y)continue;
         const yy=dot(y.v,y.v);
         if(!yy)continue;
         const size=x.choices?.length||1+Math.floor((x.max-x.min)/x.step);
         for(let i=0;i<size;i++){
           const q=x.choices?.length?x.choices[i]:x.min+i*x.step;
           const trial=add(total,x.v,(q-x.a[x.k])/100);
           const target=y.a[y.k]+100*dot(y.v,add(db.goal,trial,-1))/yy;
           const n=proposal(y,target);
           const next=add(trial,y.v,(n-y.a[y.k])/100);
           const cost=score(next);
           if(cost<best-1e-8){best=cost;move={x,y,q,n,next}}
         }
       }
       if(!move)break;
       const {x,y,q,n,next}=move;
       x.a[x.k]=q;y.a[y.k]=n;total=next;
     }
   }
   for(const {m,a} of bonus)if(a[1]){
     if(m.id)m.extraStart??=m.items.length;
     m.items.push(a);
   }
   return score(total);
 }
 function replaceMeal(day,slot,id,extras=true,sweeten=false,chosenSide=null){
   const make=()=>slot%2?plate(id):breakfast(id,sweeten);
   const meal=make();
   // Respeta la guarnición elegida en la ficha. Ajusta las tomas libres sin
   // cambiar el producto o los gramos, incluso al activar los complementos.
   if(meal.id&&chosenSide&&by(id).options.includes(chosenSide.x)&&chosenSide.g>0&&chosenSide.g<=500){
     const row=JSON.parse(JSON.stringify(day));
     row[slot]={...meal,x:chosenSide.x,g:chosenSide.g};
     adjust(row,extras,true,row[slot]);
     if(day[slot]?.lock)row[slot].lock=true;
     return row;
   }
   const previous=day[slot]?.x;
   const keep=meal.id&&by(id).options.includes(previous)?[previous]:[];
   const variants=meal.id&&meal.x?[...new Set([...keep,meal.x,...by(id).autoSides,0])]:[0];
   let best=Infinity,proposal;
   for(const x of variants){
     const row=JSON.parse(JSON.stringify(day));
     row[slot]=make();
     if(meal.id&&meal.x!==x)Object.assign(row[slot],{x,g:x?sides[x][1]:0});
     const cost=adjust(row,extras);
     if(cost<best){proposal=row;best=cost}
   }
   if(day[slot]?.lock)proposal[slot].lock=true;
   return proposal;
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
   // Las reservas empiezan hoy, en el mismo orden que los avisos.
   if(state().frozen)for(let n=0;n<7;n++){
    const d=(Agenda.weekIndex()+n)%7;
    week[d].forEach((m,s)=>{
     if(!Agenda.used(d,s)&&m?.id && !Object.keys(m.changes||{}).length && left[m.id]>0){left[m.id]--;used.add(d+'-'+s)}
    });
   }
   return {left,used};
 }
 const mains=()=>recipes.filter(r=>r.storeReady && r.families.includes('Carne o pescado') && !r.families.includes('Cordero') && r.mode==='full' && r.fat<=16 && r.protein>=30 && r.lean);
 // Si los pesos por sí solos dejan margen de mejora, prueba un solo
 // acompañamiento alternativo sin cambiar recetas ni comidas fijadas.
 function refineSides(day){
   let best=day,cost=score(sum(day));
   if(cost<=4)return day;
   for(const i of [1,3]){
     const m=day[i];
     if(!m?.id||!m.x||m.lock)continue;
     for(const x of by(m.id).options){
       if(x===m.x||x===9||['veg','tubers'].includes(sideTypes[x]))continue; // El arroz de casa y el seco compran el mismo grano.
       const [min,max]=bounds(x);
       const proposed=servingSide(m.x,m.g,x);
       const g=Math.min(max,Math.max(min,sideBread(x)||ricePack(x)?proposed:5*Math.round(proposed/5)));
       const next=JSON.parse(JSON.stringify(day));
       Object.assign(next[i],{x,g});
       const value=adjust(next);
       if(value<cost){best=next;cost=value}
     }
   }
   return best;
 }
 function generate(indices){
   const w=state().week,previousWeek=clone(w);
   for(const i of indices)w[i]=w[i].map(m=>m?.lock?m:null);
   const {left}=reserved(w);
   const pool=mains().filter(r=>Agenda.allowed(r.id)),batch=[];
   const chooseMain=arr=>Agenda.pickMeal(arr,r=>r.id,true);
   const nameId=b=>b.image??313+b.id;
   const goodSnacks=snacks.filter(b=>b.storeReady&&Agenda.allowed(nameId(b)));
   if(pool.length<3||goodSnacks.length<2){
     state().week=previousWeek;
     notify('Faltan opciones. Revisa las valoraciones de tus recetas.');return false;
   }
   for(const all of [pool.filter(r=>/merluza|pescadilla|abadejo/.test(r.products)),pool.filter(r=>r.beans),pool.filter(r=>r.families.includes('Pollo')),pool.filter(r=>r.families.includes('Pavo'))]){
     const opts=all.filter(r=>!batch.includes(r.id));
     batch.push(chooseMain(opts.length?opts:pool).id);
   }
   const used=new Set(w.flat().map(m=>m?.template));
   for(const d of indices){
     const row=w[d];
     const fixed=new Set(row.filter(m=>m?.id).map(m=>m.id));
     const pairs={};
     for(const s of [1,3]){
       if(row[s])continue;
       const available=state().frozen?Object.keys(left).map(Number).filter(id=>left[id]>0&&Agenda.allowed(id)&&Agenda.rating(id).thaw!=='bad'&&by(id).storeReady&&!fixed.has(id)):[];
       if(available.length){
         pairs[s]=available.sort((a,b)=>Agenda.rank(b,true)-Agenda.rank(a,true))[0];left[pairs[s]]--;
       }else if(indices.length>1){
         const idx=[[0,1],[2,3],[1,2],[3,0],[2,0],[1,3],[0,2]][d][s===1?0:1];
         pairs[s]=[...batch.slice(idx),...batch.slice(0,idx)].find(id=>!fixed.has(id));
       }
       if(pairs[s])fixed.add(pairs[s]);
     }
     let best=Infinity,winner;
     const simple=state().simple!==false;
     for(let trial=0;trial<48;trial++){
       const out=row.slice(),taken=new Set(fixed);
       for(const s of [1,3]){
         if(out[s])continue;
         let id=pairs[s];
         if(!id){
           const candidates=pool.filter(r=>!taken.has(r.id));
           id=chooseMain(candidates).id;
         }
         taken.add(id);out[s]=plate(id,trial%3===2);
       }
       for(const s of [0,2])if(!out[s]){
         const options=goodSnacks.filter(b=>b.id!==out[2-s]?.template);
         const rotation=[[106,111,112],[107,108,114],[106,111],[108,113,115],[106,112],[107,114,116],[106,108,115]];
         const preferred=s===0?[105,109,110]:indices.length>1?rotation[d]:[106,107,108,113,114,115,116];
         const favourites=options.filter(b=>preferred.includes(b.id));
         const available=simple?(trial<12&&s===0&&options.includes(snacks[105])?[snacks[105]]:favourites):options.filter(b=>!used.has(b.id));
         out[s]=breakfast(Agenda.pickMeal(available.length?available:options,nameId).id);
       }
       const cost=adjust(out,true,false)+(simple&&out[0].template!==105 ? .9 : 0)+(simple&&out[2].template===w[d-1]?.[2]?.template?1:0);
       if(cost<best){best=cost;winner=out}
     }
     adjust(winner);
     w[d]=refineSides(winner);
     for(const s of [0,2])used.add(winner[s].template);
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
     if(code&&Bread.weights(food).length){
       const count=Bread.count(food,q);
       // Una cantidad manual parcial impide expresar toda la fila en piezas.
       item.breadCount=count&&item.breadCount!==0?(item.breadCount||0)+count:0;
     }
     item.q+=q;rows.set(key,item);
   }
   for(const d of indices)state().week[d].forEach((m,s)=>{
     if(!m||Agenda.used(d,s))return;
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
       if(m.x){
         const purchase=sidePurchase(m.x,m.g);
         put(purchase.name,purchase.g,'g',purchase.code);
       }
     }
     for(const [code,q] of m.items){
       const p=foods.get(code);put(p.name,q,p.unit,code);
     }
   });
   const missing=Agenda.balance([...rows.values()]),{cost:price,priced}=Agenda.packs(missing);
   return {rows:missing.sort((a,b)=>a.name.localeCompare(b.name,'es')),price,priced,batches};
 }
 return {steviaCode,steviaGrams,recipeItemCount,freshParts,state,foods,slots,dayNames,sum,values,round,stock,plate,generate,reserved,shopping,adjust,score,breakfast,snacks,replaceMeal};
})();
