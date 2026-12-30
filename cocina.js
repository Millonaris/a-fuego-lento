"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icons={
thermo:'M8 13.5V5a3 3 0 0 1 6 0v8.5a5 5 0 1 1-6 0ZM11 9v8m0-1a1 1 0 1 1 0 2 1 1 0 1 1 0-2M17 5h3m-3 4h2',
home:'M3 11 12 3l9 8v9h-6v-6H9v6H3z',
order:'M7 20V4m-4 4 4-4 4 4m6-4v16m-4-4 4 4 4-4',
tiles:'M4 3h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1V4q0-1 1-1Zm11 0h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1V4q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1Zm11 0h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1Z',
list:'M3 5h4v4H3zM3 15h4v4H3zM11 7h10M11 17h10',
up:'m5 11 7-7 7 7M12 4v16',
variety:'M3 5Q3 3 5 3h3q2 0 2 2v3q0 2-2 2H5Q3 10 3 8ZM21 6.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM3 17.5l3.5-4 3.5 4-3.5 4zM14 16q0-2 2-2h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2Z',
exchange:'M3 7h17m-4-4 4 4-4 4M21 17H4l4 4m-4-4 4-4',
dice:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM8 8h.6v.6H8zM15.5 15.5h.6v.6h-.6zM11.7 11.7h.6v.6h-.6z',
bookmark:'M6 4q0-2 2-2h8q2 0 2 2v17l-6-4-6 4Z',
globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2C6 7 6 17 12 22M12 2C18 7 18 17 12 22',
bake:'M3 11h18l-2 8H5zM1 11h22M7 7l1-3m4 3 1-3m4 3 1-3',
pin:'M12 22C9 18 5 14 5 9a7 7 0 1 1 14 0c0 5-4 9-7 13M14.4 9a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0',
split:'M3 5h18v15H3zM12 5v15M6 2h12M6 10h3m6 0h3m-12 5h3',
fridge:'M5 10h14M5 3q0-1 1-1h12q1 0 1 1v18q0 1-1 1H6q-1 0-1-1ZM8 6v1m0 7v3',
day:'M4 5h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM2 10h20M7 3v4m10-4v4m-9 8 3 3 5-5',
heart:'M20.7 5.6a5.6 5.6 0 0 0-7.9 0l-.8.8-.8-.8a5.6 5.6 0 0 0-7.9 7.9l.8.8 7.9 7.3 7.9-7.3.8-.8a5.6 5.6 0 0 0 0-7.9Z',
book:'M12 6C9 4 5 4 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14M6 9h2m-2 4h2m8-4h2m-2 4h2',
ice:'M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4',
basket:'M2 9h20l-2.6 11H4.6L2 9Zm4 0 4-6m8 6-4-6m-2 10v3m-4-3 .5 3m7.5-3-.5 3',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5.5 5.5',
sort:'M4 7h8m4 0h4M4 17h3m4 0h9M16 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM11 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
down:'m6 9 6 6 6-6',next:'m9 6 6 6-6 6',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
flame:'M12 22c5 0 8-3.4 8-8 0-2.7-1.6-5.7-3.1-7.2.1 2.8-1 3.9-2.3 4.6C16 6.4 12.5 3.4 10 2c1 6-6 7.1-6 13 0 4 3.5 7 8 7Zm0 0c-4-.5-4-4 0-8 3.5 4 3.5 7 0 8Z',
meat:'M7 13C6 3 16 0 20 4s1 14-9 13Zm0 0-3 2c-3-1-4 4 0 4-1 4 4 4 4 1l3-3',
star:'m12 2 3.1 6.5 7.1 1-5.1 5 .9 7-6-3.4-6.2 3.4 1.1-7-5.1-5 7.1-1Z',
grain:'M12 21V10m0 9c-6 0-9-3-9-7 6 0 9 3 9 7Zm0 0c6 0 9-3 9-7-6 0-9 3-9 7Zm0-6c-5-5-3-8 0-11 3 3 5 6 0 11Z',
pot:'M3 10h18v7q0 4-4 4H7q-4 0-4-4ZM1 13h2m18 0h2M4 6h16M9 3h6',
grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
plus:'M4 12h16M12 4v16',minus:'M4 12h16',close:'M5 5l14 14m0-14L5 19',check:'m4 12 5 5 11-11',copy:'M8 8h13v13H8zM15 5V3H3v12h2'
};
const ico=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';
$$('[data-ico]').forEach(x=>x.insertAdjacentHTML('afterbegin',ico(x.dataset.ico)));
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
// Los identificadores de las recetas se comparten con desayunos y meriendas.
const recipesById=new Map([...recipes,...sauces,...kidsBook].map(r=>[r.id,r]));
const by=id=>recipesById.get(Number(id));
// Cada par distingue la preparación que se congela de la que se acaba al servir.
const porPartes={
 574:['La salsa de naranja y jengibre','Espolvorea el sésamo tostado.'],
 581:['La salsa de pimientos y cayena','Añade el cilantro fresco.'],
 588:['La crema de cacahuete y lima','Pica los cacahuetes y repártelos por encima.'],
 227:['La ternera en salsa de tomate','Haz el puré de patata, monta las capas y gratina con parmesano.'],
 228:['El pollo con los pimientos','Prepara el puré de patata y hornea las capas con el relleno.'],
 229:['El pavo y las setas con crema de puerro','Haz el puré de patata y gratina el pastel con parmesano.'],
 10:['La boloñesa de pollo','Cuece la pasta y mézclala con la salsa.'],
 22:['Las lentejas con pavo y espinacas','Exprime el limón sobre el guiso caliente.'],
 25:['El dal con leche de coco','Pica el cilantro y añádelo al final.'],
 26:['La boloñesa de lentejas','Cuece la pasta y mezcla con la boloñesa.'],
 30:['El chili de pollo y alubias','Añade el cilantro recién picado.'],
 31:['El pollo con los pimientos y su jugo','Calienta las tortillas y termina con lima.'],
 32:['La ternera con pimientos y chipotle','Calienta las tortillas y rellénalas.'],
 33:['El pavo con las alubias y el maíz','Rellena las tortillas, añade cheddar y tuesta.'],
 34:['El pollo desmechado con su salsa','Monta los tacos con lombarda, cilantro y lima.'],
 35:['El pollo con los champiñones','Añade mozzarella, rellena las tortillas y tuéstalas.'],
 36:['Las tiras de pollo cocinadas','Prepara la salsa y monta el wrap con romana y parmesano.'],
 37:['La hamburguesa de pavo con cebolla','Tuesta el pan y añade tomate y rúcula.'],
 38:['La hamburguesa de ternera cocinada','Monta el pan con cheddar, mostaza, lechuga, tomate y pepinillos.'],
 39:['Las hamburguesas de garbanzos','Tuesta el pan y prepara la salsa de yogur.'],
 40:['El pollo asado con sus jugos','Prepara la salsa de yogur y monta el bocadillo con pollo y verduras.'],
 41:['El lomo con pimientos','Tuesta la baguette y monta el bocadillo.'],
 58:['La pizza horneada con tomate y mozzarella','Añade la albahaca fresca al salir del horno.'],
 65:['La salsa de tomate con atún','Cuece los macarrones y mézclalos con la salsa.'],
 66:['Las albóndigas con la salsa de tomate','Cuece los espaguetis y añade las albóndigas.'],
 67:['Las tiras de ternera con su jugo','Cuece la patata y añade pimiento, cebolla y vinagreta.'],
 68:['La carne picada con las especias','Añade alubias, maíz, tomate, aguacate y aliño de lima.'],
 69:['Los dados de pavo cocinados','Cuece la pasta y añade tomate, mozzarella, aceitunas y aliño.'],
 70:['El pollo desmechado con su jugo','Mezcla alubias, maíz, tomate y cebolla con la vinagreta.'],
 71:['Los dados de ternera','Escurre el maíz y añade pepino, tomate y limón.'],
 72:['Las tiras de pollo asado','Mezcla garbanzos, pepino, tomate y cebolla con el aliño.']
};
const enFrio={
 43:'Guarda las verduras y los huevos por separado. Incorpora el atún y la mayonesa al servir.',
 44:'Separa el pollo y las verduras del aliño. Corta la manzana al servir.',
 45:'Guarda los langostinos y la mayonesa aparte hasta el montaje.',
 46:'Guarda la patata y el huevo aparte. Abre el atún y aliña al servir.',
 47:'Enfría la pasta y el pollo por separado. Mezcla con el pesto al servir.',
 48:'Guarda los garbanzos aparte. Añade el feta y el aliño al servir.',
 49:'Cuaja bien el huevo. La patata pierde textura al congelarse.',
 50:'Cuaja bien el huevo. El calabacín puede soltar agua al descongelarse.',
 51:'Guarda la tortilla bien cuajada y cortada en raciones.',
 52:'Cuaja la frittata por completo y refrigérala en porciones.',
 53:'Refrigera los huevos cocidos y prepara el relleno al servir.',
 54:'Guarda el pastel en porciones. El calabacín puede soltar agua al descongelarse.'
};
const conservation=[
 ['','Ver todo','grid',''],
 ['full','100 % congelables','ice','Congela la receta completa. Solo tendrás que descongelar y recalentar. Las guarniciones opcionales van aparte.'],
 ['parts','Por partes','split','Congela la base que indica cada ficha y completa el plato el día que lo comas.'],
 ['cold','Mejor en nevera','fridge','Para cuidar la textura, evita congelar estos platos. Guárdalos a 4 °C o menos y tómalos en 24 horas.'],
 ['fresh','Al momento','clock','Monta estas recetas al servir para conservar la textura.']
];
for(const dish of kidsBook)if(dish.base)porPartes[dish.id]=[dish.base,dish.finish];
for(const sauce of sauces)if(sauce.base&&!porPartes[sauce.id])porPartes[sauce.id]=[sauce.base,sauce.acabado];
function whenServing(id){const t=porPartes[id][1];return t[0].toLowerCase()+t.slice(1)}
function splitText(r){
 const [first]=porPartes[r.id];
 return `<span><b>Congela</b> ${first.charAt(0).toLowerCase()+first.slice(1)}.</span><span><b>Al servir,</b> ${whenServing(r.id)}</span>`;
}
function dec(n){return Math.round(n*10)/10}
function gramsText(n){return dec(n).toLocaleString('es-ES',{maximumFractionDigits:1})+' g'}
const choices=[73,84,89,85,78,87,95,76,92,86,75,90,81,91,83,74,96,88,77,82,94,80,93,79];
const winterIds=[97,100,106,116,114,105,98,120,112,101,108,113,99,110,115,104,111,118,102,107,119,103,109,117];
const featuredMeals=[
 [266,'Albóndigas de pollo','con calabaza'],
 [289,'Merluza al limón','con puerro'],
 [278,'Lentejas con pavo','y berenjena'],
 [301,'Ternera al chocolate','con portobello'],
 [233,'Pollo en salsa','de piquillos'],[257,'Merluza con','pimientos asados'],[246,'Lentejas rojas','con pavo'],[122,'Pollo jalfrezi','con pimientos'],[221,'Pastel de ternera','y boniato'],[191,'Ropa vieja','de ternera'],[171,'Mafé de pollo','y cacahuete'],[224,'Pastel de choclo','y ternera'],[131,'Curry rojo','de pollo'],[97,'Pollo con castañas','y setas'],[116,'Lentejas con pavo','y boniato'],[106,'Ternera a la','bourguignon'],[100,'Albóndigas de pavo','en salsa de setas'],[114,'Alubias con pollo','y berza'],[85,'Pavo con calabaza','y garbanzos'],[90,'Lentejas con pollo','y pimiento asado'],[86,'Ternera a la','jardinera'],[80,'Pollo con boniato','y jengibre'],[31,'Fajitas de pollo','y pimientos'],[55,'Pizza de pollo','barbacoa'],[49,'Tortilla de patata','y cebolla']];

// Identificador estable, familia, nombre, clave de compra, porción, pesaje y unidades rápidas.
// 2 sigue siendo el arroz congelado y 6 el pan de molde integral de los menús guardados.
const sideRows=[
 [8,"rice","Arroz largo en seco","arroz largo en seco",85,"Pésalo en seco, antes de cocerlo.",[]],
 [9,"rice","Arroz cocido en casa","arroz cocido en casa",235,"Pésalo después de cocerlo en agua, sin aceite.",[]],
 [2,"rice","Arroz blanco congelado","arroz blanco congelado",167,"Ya está cocido. Pésalo congelado, antes de calentarlo.",[["1 bolsa",167],["2 bolsas",334]]],
 [10,"rice","Arroz blanco en vasito","arroz blanco en vasito",125,"Pésalo ya cocido. Cada vasito Sabroz contiene 125 g.",[["1 vasito",125],["2 vasitos",250]]],
 [1,"rice","Arroz integral en vasito","arroz integral en vasito",125,"Pésalo ya cocido. Cada vasito contiene 125 g. Lleva aceite de girasol y sal.",[["1 vasito",125],["2 vasitos",250]]],
 [22,"bread","Chapata de cristal","chapata de cristal",71,"Cada chapata pesa unos 71 g. Ajusta el peso si tu pieza es distinta.",[["1 chapata",71],["2 chapatas",142]]],
 [23,"bread","Pan de cristal redondo","pan de cristal redondo",60,"Cada pan pesa unos 60 g. Ajusta el peso si tu pieza es distinta.",[["1 pan",60],["2 panes",120]]],
 [12,"bread","Panecillo 100 % integral","panecillo integral",45,"Cada panecillo pesa unos 45 g. Ajusta el peso si tu pieza es distinta.",[["1 panecillo",45],["2 panecillos",90],["3 panecillos",135]]],
 [24,"bread","Panecillo 50 % integral con semillas","panecillo 50 % integral con semillas",80,"Cada panecillo pesa unos 80 g. Ajusta el peso si tu pieza es distinta.",[["1 panecillo",80],["2 panecillos",160]]],
 [25,"bread","Panecillo 30 % integral","panecillo 30 % integral",70,"Cada panecillo pesa unos 70 g. Ajusta el peso si tu pieza es distinta.",[["1 panecillo",70],["2 panecillos",140]]],
 [26,"bread","Pan fino 100 % integral","pan fino 100 % integral",82.5,"Cada pan pesa unos 82,5 g. Ajusta el peso si tu pieza es distinta.",[["1 pan",82.5],["2 panes",165.0]]],
 [27,"bread","Panecillo blanco","panecillo blanco",45,"Cada panecillo pesa unos 45 g. Ajusta el peso si tu pieza es distinta.",[["1 panecillo",45],["2 panecillos",90],["3 panecillos",135]]],
 [28,"bread","Pan blanco de bocadillo","pan blanco de bocadillo",130,"Cada pan pesa unos 130 g. Ajusta el peso si tu pieza es distinta.",[["1 pan",130],["2 panes",260]]],
 [29,"bread","Panecillo blanco sin sal añadida","panecillo blanco sin sal añadida",85,"Cada panecillo pesa unos 85 g. Ajusta el peso si tu pieza es distinta.",[["1 panecillo",85],["2 panecillos",170]]],
 [30,"bread","Barra de pan blanco","barra de pan blanco",62.5,"La barra pesa unos 250 g. Puedes pesar solo el trozo que vayas a comer.",[["¼ barra",62.5],["½ barra",125.0],["1 barra",250]]],
 [11,"bread","Barra de pan 100 % integral","barra de pan 100 % integral",57.5,"La barra pesa unos 230 g. Puedes pesar solo el trozo que vayas a comer.",[["¼ barra",57.5],["½ barra",115.0],["1 barra",230]]],
 [31,"bread","Baguette de masa madre","baguette de masa madre",62.5,"La barra pesa unos 250 g. Puedes pesar solo el trozo que vayas a comer.",[["¼ barra",62.5],["½ barra",125.0],["1 barra",250]]],
 [32,"bread","Barra de espelta integral","barra de espelta integral",62.5,"La barra pesa unos 250 g. Puedes pesar solo el trozo que vayas a comer.",[["¼ barra",62.5],["½ barra",125.0],["1 barra",250]]],
 [33,"bread","Barra de pan de agua","barra de pan de agua",60.0,"La barra pesa unos 240 g. Puedes pesar solo el trozo que vayas a comer.",[["¼ barra",60.0],["½ barra",120.0],["1 barra",240]]],
 [34,"bread","Barra de pan de pueblo","barra de pan de pueblo",100.0,"La barra pesa unos 800 g. Puedes pesar solo el trozo que vayas a comer.",[["⅛ barra",100.0],["¼ barra",200.0],["½ barra",400.0]]],
 [35,"bread","Barra tradicional cortada","barra tradicional cortada",60,"La barra pesa 700 g. Se estiman unos 30 g por rebanada.",[["1 rebanada",30],["2 rebanadas",60],["3 rebanadas",90]]],
 [36,"tubers","Boniato en tiras","boniato en tiras",150,"Pesa la ración congelada antes de cocinarla. Ya lleva aceite. Si añades aceite, anótalo aparte.",[]],
 [37,"tubers","Patatas para horno y freidora de aire","patatas para horno y freidora de aire",150,"Pesa la ración congelada antes de cocinarla. Ya lleva aceite. Si añades aceite, anótalo aparte.",[]],
 [38,"tubers","Patatas troceadas sin aceite","patatas troceadas sin aceite",150,"Pesa la ración congelada antes de cocinarla. Solo patata. Si añades aceite, anótalo aparte.",[]],
 [39,"tubers","Patatas prefritas de corte grueso","patatas prefritas de corte grueso",150,"Pesa la ración congelada antes de cocinarla. Ya lleva aceite. Si añades aceite, anótalo aparte.",[]],
 [40,"tubers","Patatas prefritas de corte fino","patatas prefritas de corte fino",150,"Pesa la ración congelada antes de cocinarla. Ya lleva aceite. Si añades aceite, anótalo aparte.",[]],
 [41,"tubers","Patatas prefritas en gajos","patatas prefritas en gajos",150,"Pesa la ración congelada antes de cocinarla. Ya lleva aceite. Si añades aceite, anótalo aparte.",[]],
 [42,"veg","Menestra de verduras","menestra de verduras",200,"Pesa la ración congelada antes de cocinarla. Si añades aceite, anótalo aparte.",[]],
 [43,"veg","Parrillada de verduras con patata","parrillada de verduras con patata",200,"Pesa la ración congelada antes de cocinarla. Incluye patata. Si añades aceite, anótalo aparte.",[]],
 [44,"veg","Salteado de verduras asadas","salteado de verduras asadas",200,"Pesa la ración congelada antes de cocinarla. Si añades aceite, anótalo aparte.",[]],
 [45,"veg","Wok de verduras con shiitake","wok de verduras con shiitake",200,"Pesa la ración congelada antes de cocinarla. Ya lleva aceite. Si añades aceite, anótalo aparte.",[]],
 [46,"veg","Salteado de verduras con champiñones","salteado de verduras con champiñones",200,"Pesa la ración congelada antes de cocinarla. Si añades aceite, anótalo aparte.",[]],
 [47,"veg","Coliflor, brócoli y zanahoria","coliflor, brócoli y zanahoria",200,"Pesa la ración congelada antes de cocinarla. Si añades aceite, anótalo aparte.",[]],
 [48,"veg","Brócoli congelado","brócoli congelado",200,"Pesa la ración congelada antes de cocinarla. Si añades aceite, anótalo aparte.",[]],
 [49,"veg","Judías verdes redondas congeladas","judías verdes redondas congeladas",200,"Pesa la ración congelada antes de cocinarla. Si añades aceite, anótalo aparte.",[]],
 [50,"veg","Migas de coliflor","migas de coliflor",200,"Pesa la ración congelada antes de cocinarla. Si añades aceite, anótalo aparte.",[]],
 [51,"veg","Pisto de verduras congelado","pisto de verduras congelado",200,"Pesa la ración congelada antes de cocinarla. Ya lleva aceite. Si añades aceite, anótalo aparte.",[]],
 [52,"veg","Espinacas congeladas en porciones","espinacas congeladas en porciones",200,"Pesa la ración congelada antes de cocinarla. Si añades aceite, anótalo aparte.",[]],
 [6,"bread","Pan de molde 100 % integral","pan de molde 100 % integral",58,"Una rebanada pesa unos 29 g.",[["1 rebanada",29],["2 rebanadas",58],["4 rebanadas",116]]],
 [13,"bread","Pan de molde blanco","pan de molde blanco",57,"Una rebanada pesa unos 28,7 g.",[["1 rebanada",29],["2 rebanadas",57]]],
 [14,"bread","Pan bagel de trigo","pan bagel de trigo",75,"Un bagel pesa 75 g.",[["1 bagel",75]]],
 [15,"bread","Pan de hamburguesa maxi","pan de hamburguesa maxi",75,"Cada panecillo pesa 75 g.",[["1 pan",75]]],
 [16,"bread","Pan de molde de semillas","pan de molde de semillas",41,"Una rebanada pesa unos 41 g. Comprueba el envase de 580 g.",[["1 rebanada",41],["2 rebanadas",82]]],
 [17,"bread","Pan tostado de espelta integral","pan tostado de espelta integral",29,"Cada tostada pesa unos 7,3 g.",[["2 tostadas",15],["4 tostadas",29]]],
 [18,"bread","Pan tostado multicereales","pan tostado multicereales",39,"Cada panecillo tostado pesa unos 9,8 g.",[["2 unidades",20],["4 unidades",39]]],
 [19,"bread","Pan de molde sin corteza","pan de molde sin corteza",56,"Una rebanada pesa unos 28 g.",[["1 rebanada",28],["2 rebanadas",56]]],
 [20,"bread","Hogaza sin gluten","hogaza sin gluten",50,"La hogaza pesa 300 g. Pesa las rebanadas que vayas a comer.",[]],
 [21,"bread","Pan de molde de rebanada gruesa","pan de molde de rebanada gruesa",51,"Una rebanada pesa unos 51,3 g.",[["1 rebanada",51],["2 rebanadas",103]]],
 [3,"other","Pasta en seco","pasta seca",60,"Pésala en seco, antes de cocerla.",[]],
 [4,"other","Patata cruda","patata cruda",200,"Pésala en crudo antes de cocinarla.",[]],
 [7,"other","Tortillas de maíz","tortillas de maíz",50,"Pésalas antes de calentarlas en la sartén.",[]]
];
const sides=[['Sin guarnición extra',0,0,0,0,0,'']];
const shortSides=[''],sideTypes=[],sidePresets=[];
for(const [x,kind,name,key,g,hint,presets] of sideRows){
 const product=referenceFor(key);
 if(product?.unit!=='g'||!product.link||sides[x])throw Error('Guarnición inválida '+name);
 sides[x]=[name,g,...product.values,hint];
 shortSides[x]=key;
 sideTypes[x]=kind;
 sidePresets[x]=presets;
}
const sideGroups={
 rice:'Arroz',rolls:'Panadería · Cristal y panecillos',bars:'Panadería · Barras',
 bread:'Pan de molde, tostados y otros',tubers:'Congelados · Patatas y boniato',
 veg:'Congelados · Verduras',other:'Otras guarniciones'
};
function sideSelect(choices,active=0,empty=sides[0][0]){
 const option=x=>`<option value="${x}"${x===active?' selected':''}>${x?sides[x][0]:empty}</option>`;
 return option(0)+Object.entries(sideGroups).map(([type,title])=>{
   const ids=choices.filter(x=>(referenceFor(shortSides[x])?.bakery||sideTypes[x])===type);
   return ids.length?`<optgroup label="${title}">${ids.map(option).join('')}</optgroup>`:'';
 }).join('');
}
function expandSides(base){
 return sideRows.map(([x])=>x).filter(x=>base.includes(x)||sideTypes[x]==='bread'&&base.includes(6)||
     sideTypes[x]==='rice'&&base.includes(2)||['tubers','veg'].includes(sideTypes[x])&&base.includes(4));
}
// Se minimiza el error relativo de energía e hidratos. Las proteínas y grasas
// se vuelven a sumar con los datos del nuevo producto al calcular el plato.
function equivalentSide(from,grams,to){
 if(!to||!sides[to])return 0;
 if(!from||!sides[from]||!(grams>0))return sides[to][1];
 if(from===to)return grams;
 // Las verduras no sustituyen los hidratos del arroz o del pan. Ofrece una
 // ración normal y deja que el usuario vea la diferencia antes de guardar.
 if(sideTypes[to]==='veg')return sideTypes[from]==='veg'?grams:sides[to][1];
 const limit=sideTypes[to]==='tubers'?300:500;
 const e=sides[to][2]/sides[from][2],h=sides[to][4]/sides[from][4];
 return Math.max(1,Math.min(limit,Math.round(grams*(e+h)/(e*e+h*h))));
}
// Se conserva la referencia inicial mientras se prueban alternativas para evitar
// acumular redondeos. Al escribir un peso, este pasa a ser la nueva referencia.
function sideReference(x,g){return x&&g>0?{x,g}:null}
// La equivalencia teórica y la porción que se puede abrir son distintas.
// Los arroces de casa y los pesos escritos a mano conservan sus gramos.
function ricePack(x){
 return sideTypes[x]==='rice'&&sidePresets[x].length ? sidePresets[x][0][1] : 0;
}
function wholeRice(x,g){
 const unit=ricePack(x);
 if(!unit||g<=0)return g;
 return g>1.5*unit?2*unit:unit;
}
const sideBread=x=>sideTypes[x]==='bread'?referenceFor(shortSides[x]):null;
function servingSide(from,g,to){
 const grams=equivalentSide(from,g,to);
 if(from===to)return grams;
 return sideBread(to)?Bread.nearest(sideBread(to),grams):wholeRice(to,grams);
}
function sideHint(x,g){
 if(!x)return '';
 const product=referenceFor(shortSides[x]);
 const yieldText=product.yieldFactor?' Se estiman '+qty(Math.round(g/product.yieldFactor*10)/10,'g')+' en seco por ración.':'';
 const source=product.type==='base'?' Nutrientes estimados.':product.type==='secondary'?' Datos de una fuente externa.':'';
 return sides[x][6]+yieldText+source;
}
function sidePurchase(x,g){
 const p=referenceFor(shortSides[x]);
 if(!p.dryCode)return {name:shortSides[x],code:p.code,g};
 return {name:shortSides[8],code:p.dryCode,g:g/p.yieldFactor};
}
// Cada plato admite solo las guarniciones que encajan con su preparación.
// Los índices son estables para que las compras y comidas guardadas se conserven.
function pairings(r){
 if(r.roner)return r.id===569||r.id===564?[1,2,4,6,3]:[1,2,4,6];
 if(r.quick||r.sauce||r.kids)return [];
 if(r.pie||r.id===54)return [];
 if([10,26].includes(r.id))return [3];
 if([52,63,64].includes(r.id))return [6];
 if([61,62].includes(r.id))return [1,2,4,6];
 if(!r.stew)return [];
 // Los potajes nuevos ya incluyen legumbres. Evita sumarles otra base de patata.
 const options=r.recent&&(r.beans||[271,309].includes(r.id))?[1,2,6]:[1,2,4,6];
 if([6,12,14,42,78,100,110,233,238,240,244,257,260,263,264,266,267,270,272,273,289,291,305].includes(r.id))options.push(3);
 if([7,18,30,96].includes(r.id)||r.zone==='México y Centroamérica'||/tortillas? de maíz/i.test(r.side))options.push(7);
 return options;
}
function fixedText(r){
 if(r.quick)return 'Plato completo';
 if([227,228,229].includes(r.id))return 'Puré de patata incluido';
 if([221,230].includes(r.id))return 'Boniato incluido';
 if(r.pie||r.id===54)return 'Pastel sin guarnición extra';
 if([43,44,45,46,49,50,51,67].includes(r.id))return 'Patata incluida';
 if([47,65,66,69].includes(r.id))return 'Pasta incluida';
 if(r.group==='Fajitas')return 'Tortillas incluidas';
 if(r.group==='Pizzas')return 'Masa incluida';
 if(isSandwich(r)||r.id===53)return 'Pan incluido';
 return 'Se sirve tal cual';
}
function pairing(r,f){
 const x=Number(f.side);
 if(!x||!r.options.includes(x)||!sides[x])return {x:0,g:0};
 return {x,g:Math.max(1,Math.min(500,Math.round(2*(Number(f.grams)||sides[x][1]))/2))};
}
function compareDish(r,f){
 const {x,g}=pairing(r,f);
 if(!x)return r;
 const [kcal,protein,carbs,fat]=portion(r,x,g);
 const sideName=norm(sides[x][0]);
 return {...r,kcal,protein,carbs,fat,sideX:x,sideG:g,products:r.products+' '+sideName,key:r.key+' '+sideName};
}
function compareOrder(key,goal){
 return {
  price:Agenda.costOrder,
  amount:(a,b)=>a.amount-b.amount,
  fat:(a,b)=>a.fat-b.fat,
  active:(a,b)=>a.active-b.active,
  time:(a,b)=>a.time-b.time,
  kcal:(a,b)=>a.kcal-b.kcal,
  protein:(a,b)=>b.protein-a.protein,
  carbs:(a,b)=>b.carbs-a.carbs,
  carbsLow:(a,b)=>a.carbs-b.carbs,
  carbsGoal:(a,b)=>Math.abs(a.carbs-goal)-Math.abs(b.carbs-goal),
  az:(a,b)=>a.name.localeCompare(b.name,'es')
 }[key];
}

function isSandwich(r){return r?.group==='Bocadillos'}
const countries=[...new Set(recipes.filter(r=>r.origin).map(r=>r.origin))].sort((a,b)=>a.localeCompare(b,'es'));
const zoneNames=['Asia del Sur','Sudeste Asiático','Asia Oriental','África','México y Centroamérica','Caribe','Sudamérica','Europa y Cáucaso'];
function region(id){
 if(id<=130||id===159)return zoneNames[0];
 if(id<=140)return zoneNames[1];
 if(id<=150)return zoneNames[2];
 if(id>=171&&id<=180)return zoneNames[3];
 if(id>=181&&id<=190||id===164)return zoneNames[4];
 if(id>=191&&id<=200)return zoneNames[5];
 if(id>=201&&id<=210||id===151||id===168)return zoneNames[6];
 return zoneNames[7];
}
for(const r of recipesById.values()){
 r.macro=[3,4,5,6].map(pos=>r.ingredients.reduce((s,i)=>s+i[0]*i[pos]/(['g','ml'].includes(i[1])?100:1),0)/4);
 [r.kcal,r.protein,r.carbs,r.fat]=r.macro.map(Math.round);
 if(r.sauce)[r.kcal,r.protein,r.carbs,r.fat]=Diet.round(r.macro);
 r.isNew=choices.includes(r.id);
 r.recent=!!r.kids||!!r.sauce||!!r.roner||!!r.quick||r.id>=265&&r.id<=312;
 r.winter=!r.kids&&!r.sauce&&!r.roner&&!r.quick&&(r.recent||winterIds.includes(r.id));
 r.fat=dec(r.macro[3]);
 r.world=r.id>=121&&r.id<=220;
 r.zone=r.world?region(r.id):'';
 r.pie=r.id>=221&&r.id<=232;
 r.stew=r.section==='Guisos'||r.id<=30||r.id===42||r.isNew||r.winter||r.world||(r.id>=233&&r.id<=264);
 r.group=r.section?r.section:r.pie?'Horno':r.stew?'Guisos':r.id<=36?'Fajitas':r.id<=41?'Bocadillos':r.id<=48||r.id===53||r.id>=67?'Ensaladas':r.id<=52?'Tortillas':r.id>=55&&r.id<=60?'Pizzas':r.id<=64?'Horno':'Pasta';
 r.cold=!!enFrio[r.id];r.parts=!!porPartes[r.id];
 // Los pedidos anteriores aún usan r.parts para calcular el contenido de la compra.
 r.mode=(r.sauce&&r.mode==='fresh')||isSandwich(r)||r.quick&&!r.stew?'fresh':r.cold?'cold':r.parts?'parts':'full';
 const foodNames=r.ingredients.filter(i=>!i[2].startsWith('caldo')).map(i=>i[2]).join(' ');
 r.beans=/frijoles|gandules|carillas|judías rojas|habichuelas|garbanzos|alubias|lentejas|judiones|judías (blancas|pintas)|habas/.test(foodNames);
 const base=pairings(r);
 r.options=expandSides(base);r.baseCarb=!base.length;
 // La cantidad de panes disponibles no cambia la frecuencia de elegir pan al azar.
 r.autoSides=base.map(x=>x===2?8:x);
 r.key=norm([r.name,foodNames,r.quick?'rápidas rápida rápidos rápido fácil fáciles sencilla sencillas exprés '+r.quick+' '+r.time+' min':'',r.recent?'nuevas recientes nuevas recetas':'',r.group,r.origin||'',r.zone,r.world?'cocinas del mundo internacionales':'',r.pie?'pastel pasteles de carne sin aceite añadido '+r.format:'',/frijoles|habichuelas|judías rojas|carillas/.test(foodNames)?'alubias':'',r.stew?'guisos estofados sin aceite añadido sin sofrito':'',r.winter?'invierno invernal':'',r.beans?'legumbres':'',/judiones|judías (blancas|pintas)/.test(foodNames)?'alubias':'',/champiñ|seta/.test(foodNames)?'setas':''].join(' '));
}
for(const r of recipes)if(r.roner)r.key+=' ronner sous vide baja temperatura al vacio plancha';
const recentCount=recipes.filter(r=>r.recent).length;
const winterCount=recipes.filter(r=>r.winter).length;
const order=[
 266,562,518,289,233,522,278,564,257,272,122,227,290,285,245,301,
 563,565,566,567,568,569,
 519,520,521,523,524,525,526,527,528,529,191,307,97,131,275,221,241,293,171,100,283,224,
 211,311,31,116,265,249,184,299,125,55,286,223,49,304,174,258,273,106,73,84,89,205,297,114,
 239,105,147,153,277,182,196,219,253,128,308,98,120,112,168,173,269,236,201,85,78,87,300,156,
 135,262,212,101,284,108,113,159,203,248,305,181,43,67,21,137,271,158,240,183,99,110,291,115,
 213,194,235,130,280,95,76,92,179,164,310,259,217,104,111,118,270,140,150,251,160,10,294,12,
 32,170,180,264,288,190,102,107,119,225,302,200,238,210,220,86,274,75,90,121,254,141,292,151,
 103,109,117,161,281,237,132,142,47,4,309,71,226,260,152,162,268,172,81,91,83,246,298,192,
 202,123,74,96,282,88,234,133,143,163,312,77,82,94,261,222,276,193,124,134,80,93,296,250,
 79,144,154,204,287,68,37,242,59,214,303,145,155,11,62,252,267,35,228,165,175,185,295,45,
 263,69,2,195,279,215,126,66,244,34,306,25,136,146,166,1,255,57,51,229,176,186,206,243,
 16,38,30,216,127,157,247,7,46,61,167,177,187,256,23,56,13,230,197,207,138,36,22,17,
 148,178,188,5,40,58,198,208,218,14,24,3,231,129,139,149,15,44,28,169,189,199,6,26,
 19,209,8,27,18,232,9,29,20,33,39,41,42,48,50,52,53,54,60,63,64,65,70,72
].map(by);
const kind={value:''};
const storageName={fresh:'Al momento',full:'100 % congelable',parts:'Por partes',cold:'Nevera · 24 h'};
const storageTitle={fresh:'Al momento',full:'100 % congelable',parts:'Congelar por partes',cold:'Mejor en la nevera · 24 h'};
const hashByMode={full:'completas',parts:'por-partes',cold:'nevera',fresh:'al-momento'};
// Los accesos y el selector completo comparten nombre, foto y enlace.
const collections=[
 ['Todas',0,'inicio'],['Infantil',620,'infantil'],['Roner',562,'roner'],['Salsas',570,'salsas'],['Rápidas',522,'rapidas'],['Desayunos y meriendas',357,'desayunos','Desayunos'],
 ['Bocadillos',530,'bocadillos'],['Tostadas francesas',470,'tostadas-francesas','Tostadas'],
 ['Guisos',265,'guisos'],['Bizcochos',482,'bizcochos'],['Pizzas',55,'pizzas'],
 ['Fajitas',31,'fajitas'],['Pasta',66,'pasta'],['Pasteles',221,'pasteles'],
 ['Mundo',131,'mundo','Del mundo'],['Tortillas',49,'tortillas'],['Ensaladas',43,'ensaladas'],
 ['Horno',227,'horno'],['Invierno',97,'invierno'],['Nuevas',495,'recientes'],
 ['Comidas y cenas',289,'comidas','Platos'],['Destacadas',266,'destacadas'],
 ['Dulces',485,'dulces'],['Mis básicos',434,'basicos']
];
const collectionPaths=Object.fromEntries(collections.slice(1).map(([name,,path])=>[name,path]));
let showNew=false,sandwichView='';
const sandwichFilters={
 nuevos:r=>r.id>=542,
 chapata:r=>r.breadType==='chapata',
 integral:r=>r.breadType==='integral',
 rapidos:r=>r.time<=5,
 calientes:r=>r.hot||[37,38,39,40,41,323,367,376,380,403,450,452,457,462,463,465,466,468,495,497,499,501,503,506,508,509,511,512,516].includes(r.id)
};
function libraryPath(){
 const category=showNew?'nuevos':collectionPaths[filter];
 const target=[category,filter==='Salsas'&&criteria.sauceNew&&'nuevas',filter==='Salsas'&&criteria.saucePair,filter==='Infantil'&&criteria.kidsMeal,filter==='Infantil'&&criteria.kidsNew&&'nuevas',filter==='Bocadillos'?sandwichView:hashByMode[kind.value]].filter(Boolean).join('/')||'inicio';
 return target;
}
function setLibraryHash(){
 if(page==='inicio')history.replaceState(null,'','#'+libraryPath());
}
const ronerSources=`<div class="ronerLinks" aria-label="Fuentes de la guía">
 <a href="https://douglasbaldwin.com/sous-vide.html#Poultry" target="_blank" rel="noopener">Cocción de aves · Baldwin</a>
 <a href="https://www.foodauthority.nsw.gov.au/sites/default/files/2026-10/Sous_vide_food_safety_precautions_for_businesses.pdf#page=20" target="_blank" rel="noopener">Enfriado · NSW</a>
 <a href="https://aesan.gob.es/actualidad/campanyas-seguridad-alimentaria/campania_verano" target="_blank" rel="noopener">Recalentado · AESAN</a>
 </div>`;
$('#ronerTips').innerHTML=`<div><b>Prepara las bolsas</b><p>${ronerBase.prep}</p><p>${ronerBase.sear}</p></div>
 <div><b>Cocina la tanda</b><p>${ronerBase.cook}</p><p>Prepara la salsa aparte mientras se cocina la carne. Si vas a comer ahora, abre la bolsa y sirve directamente con la salsa.</p></div>
 <div><b>Guarda y recalienta</b><p>${ronerBase.chill} ${ronerBase.freeze}</p><p>${ronerBase.reheat}</p></div>${ronerSources}`;
const saucePairs={carne:'Carnes',pescado:'Pescados',pollo:'Pollo',pavo:'Pavo',cerdo:'Cerdo',ternera:'Ternera'};
function sauceMatches(r,pair){
 return pair==='carne'?r.pairs.some(p=>p!=='pescado'):r.pairs.includes(pair);
}
const sauceAllergy=`<div class="tm6Allergy" role="note"><strong>Alergia a crustáceos</strong> · Revisa cada envase, también caldos, condimentos y salsas. Descarta los que indiquen crustáceos, posibles trazas o te generen dudas. Evita el contacto cruzado en la pescadería, en el vaso, la tapa y los utensilios.</div>`;
$('#sauceAllergy').innerHTML=sauceAllergy;
const sauceFilters={
 cremosas:r=>r.tags?.includes('cremosas')||[570,571,572,573,576,578,582,585,588,589,593,594,596,597,599,600,601].includes(r.id),
 fruta:r=>r.tags?.includes('fruta')||[574,580,582,583,584,585,586,587,591].includes(r.id),
 huerta:r=>r.tags?.includes('huerta')||(r.id>=592&&r.id<=601)||[571,572,575,577,578,579,581].includes(r.id),
 rapidas:r=>r.time<=20,
 ligeras:r=>r.macro[0]<=50
};
const kidsTypes={
 Pasta:r=>/macarrones|espirales|espaguetis|fideos|canelones|lasana(?! blanca de patata)|coditos|noquis|fideua|raviol|triangulos de pasta/.test(norm(r.name)),
 Arroz:r=>/arroz|risotto/.test(norm(r.name)),
 Carne:r=>hasIngredient(r,'carne'),
 Pescado:r=>hasIngredient(r,'pescado'),
 Legumbres:r=>r.beans||r.products.includes('guisantes'),
 Rápidas:r=>r.time<=20
};
function updateBar(list){
 const kids=filter==='Infantil';
 $('#kidsBar').hidden=!kids;
 if(kids){
   $('#kidsNew').setAttribute('aria-pressed',String(!!criteria.kidsNew));
   for(const el of $$('#kidsBar [data-meal-kids]'))el.setAttribute('aria-pressed',String((criteria.kidsMeal||'')===el.dataset.mealKids));
   for(const el of $$('#kidsBar [data-keep-kids]'))el.setAttribute('aria-pressed',String(kind.value===el.dataset.keepKids));
   for(const el of $$('#kidsBar [data-kids]'))el.setAttribute('aria-pressed',String(criteria.kidsType===el.dataset.kids));
 }else $('#kidsGuide').open=false;
 // Los objetivos de Mi día pertenecen al menú de adultos.
 $('[data-filters="macro"]').hidden=kids;
 $('#byTarget').hidden=kids;
 for(const el of $$('#quickFilters [data-fast="day"],#quickFilters [data-fast="fat"],#quickFilters [data-fast="protein"],[data-extra="highCarb"],[data-extra="filling"]'))el.hidden=kids;
 $('#sauceBar').hidden=filter!=='Salsas';
 if(filter==='Salsas')for(const el of $$('#sauceBar [data-sauce]')){
   el.setAttribute('aria-pressed',String((criteria.sauce||'')===el.dataset.sauce));
 }
 if(filter==='Salsas'){
   $('[data-sauce-new]').setAttribute('aria-pressed',String(!!criteria.sauceNew));
   for(const el of $$('[data-sauce-pair]'))el.setAttribute('aria-pressed',String(criteria.saucePair===el.dataset.saucePair));
   for(const el of $$('[data-sauce-keep]'))el.setAttribute('aria-pressed',String(kind.value===el.dataset.sauceKeep));
 }
 const showRoner=filter==='Roner';
 $('#ronerBar').hidden=!showRoner;
 if(showRoner){
   for(const button of $$('[data-roner-food]'))button.setAttribute('aria-pressed',String(criteria.foods.join()===button.dataset.ronerFood));
   for(const button of $$('[data-roner-rice]')){
     const g=Number(button.dataset.ronerRice);
     button.setAttribute('aria-pressed',String(g?criteria.side===10&&criteria.grams===g:!criteria.side));
   }
 }else $('#ronerGuide').open=false;
 const quick=filter==='Rápidas';
 $('#quickBar').hidden=!quick;
 if(quick)for(const button of $$('[data-quick]')){
   const value=criteria.coldPrep?'cold':[5,10].includes(+criteria.time)?String(criteria.time):'';
   const active=value===button.dataset.quick;
   button.setAttribute('aria-pressed',String(active));
   button.classList.toggle('active',active);
 }
 const sandwiches=filter==='Bocadillos';
 $('#sandwichBar').hidden=!sandwiches;
 $('[data-filters="storage"]').hidden=sandwiches;
 $('[data-pane="storage"]').hidden=sandwiches;
 if(sandwiches)for(const button of $$('[data-sandwich]')){
   const active=sandwichView===button.dataset.sandwich;
   button.setAttribute('aria-pressed',String(active));
   button.classList.toggle('active',active);
 }
 $('#methods').hidden=sandwiches;
 for(const name of ['ice','thawed','big'])$('[data-extra="'+name+'"]').hidden=sandwiches;
 const info=$('#methodinfo'),help=conservation.find(row=>row[0]===kind.value)?.[3];
 const extra=filter==='Nuevas'?'Platos, desayunos y meriendas añadidos recientemente.':filter==='Invierno'?'Guisos de invierno sin aceite añadido. Se congelan completos.':filter==='Guisos'?(showNew?'Selección de 24 guisos sin aceite añadido.':'Guisos sin aceite añadido.'):'';
 const link=page!=='inicio'?'':filter==='Invierno'?'<a href="#plan-invierno" class="mini">Plan de 3 días</a>':filter==='Guisos'?(showNew?'<a class="mini" href="#guisos">Ver todos los guisos</a>':'<a class="mini" href="#invierno">Ver los '+winterCount+' de invierno</a>'):'';
 info.hidden=sandwiches||(!help&&!extra)||isEdition();
 info.innerHTML='<span>'+(extra?'<strong>'+extra+'</strong> ':'')+(['Invierno','Nuevas'].includes(filter)?'':help||'')+'</span>'+link;
}
$('#methods').innerHTML=conservation.map(([key,title,icon])=>`<button data-method="${key}">${ico(icon)}<span>${title}</span><b></b></button>`).join('');

const key='a-fuego-lento.v1';let db={fav:[],ice:[],cart:{},checked:[],sides:{},goal:[2800,180,340,80],meals:4,plan:[]};
try{Object.assign(db,JSON.parse(localStorage.getItem(key))||{})}catch{}
// Los índices de los acompañamientos guardados se mantienen estables.
if(!db.edition232){
 for(const [id,s] of Object.entries(db.sides))if(s?.x===5)delete db.sides[id];
 for(const p of db.plan)if(p.id&&p.x===5){p.x=0;p.g=0}
 for(const item of db.ice)if([8,17,28,40,71,79,111].includes(item.id))item.previous=true;
 db.edition232=true;
 try{localStorage.setItem(key,JSON.stringify(db))}catch{}
}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(db));if(typeof Copias!=='undefined')Copias.snapshot()}catch{notify('Los cambios solo durarán esta sesión')}badge()};
function badge(){let b=$('.badge');b.textContent=Object.keys(db.cart).length;b.hidden=!+b.textContent}
let timer;
function notify(s){clearTimeout(timer);let t=$('#toast');t.textContent=s;t.classList.add('visible');timer=setTimeout(()=>t.classList.remove('visible'),2400)}
const isFav=id=>db.fav.includes(id);
// Los corazones, el menú y las valoraciones siempre pertenecen a la persona actual.
const inFavorites=id=>window.Pareja?.includes(id)??isFav(id);
function fav(r){return '<button class="round fav '+(isFav(r.id)?'on':'')+'" data-fav="'+r.id+'" aria-label="Favorita, '+r.name+'" aria-pressed="'+isFav(r.id)+'">'+ico('heart')+'</button>'}
function stats(r,clock=true){
 if(!clock)return `<div class="nutrients"><span><b>${r.kcal}</b> kcal</span><span><b>${gramsText(r.protein)}</b> proteína</span><span><b>${gramsText(r.carbs)}</b> hidratos</span><span><b>${gramsText(r.fat)}</b> grasa</span></div>`;
 return '<div class="stats"><span>'+ico('clock')+r.time+' min</span><span>'+ico('flame')+r.kcal+' kcal</span><span>'+ico('meat')+r.protein+' g proteína</span></div>';
}
let page='inicio',slide=0,filter='Todas',count=4,cur=null;
const hero=$('#hero'),grid=$('#grid'),query=$('#query'),sort=$('#sort'),personal=$('#personal'),dialog=$('#detail');
function featured(){
 const [id,lead,tail]=featuredMeals[slide],r=by(id);
 hero.innerHTML=`<img class="heroimg" src="img/${id}.webp" alt="${r.name}" fetchpriority="high"><svg viewBox="0 0 100 100" class="wave" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H63Q13 42 57 100H0Z"/></svg>
 <div class="heroText"><a href="${r.recent?'#recientes':r.pie?'#pasteles':r.winter?'#invierno':r.world?'#mundo':'#completas'}" class="label fresh">${r.recent?ico('star')+' '+libraryRecentCount+' recetas nuevas':r.pie?ico('bake')+' 12 pasteles de carne':r.winter?ico('pot')+' '+winterCount+' guisos de invierno':r.world?ico('globe')+' 100 recetas del mundo':ico('ice')+' Ver recetas congelables'} ${ico('next')}</a>
 <h1 class="${id!==106?'longer':''}">${lead} <br><em>${tail}</em></h1>${stats(r)}
 <div class="actions"><a href="#receta-${id}" class="btn butter">Ver receta</a>${fav(r)}<a class="preplink" href="${r.winter?'#plan-invierno':'#tandas'}">${ico('day')} Plan de 3 días</a></div></div>
 <div class="pager"><button class="round" data-slide="-1" aria-label="Receta anterior">${ico('next')}</button><button class="round" data-slide="1" aria-label="Siguiente receta">${ico('next')}</button></div>`;
}
const zone=$('#zone'),country=$('#country');
function isEdition(){return filter==='Mundo'||filter==='Pasteles'}
function options(a,all){return '<option value="">'+all+'</option>'+a.map(n=>'<option>'+n+'</option>').join('')}
zone.innerHTML=options(zoneNames,'Todas las regiones');
function setCountries(){
 const available=zone.value?countries.filter(n=>recipes.some(r=>r.origin===n&&r.zone===zone.value)):countries;
 country.innerHTML=options(available,'Todos los países');
}
function edition(){
 zone.value='';country.value='';
 $('#collection').hidden=!isEdition();
 if(!isEdition())return;
 const world=filter==='Mundo';
 $('#symbol').innerHTML=ico(world?'globe':'bake');
 $('#zoneBox').hidden=!world;
 $('#edition').textContent=world?'Sabores de '+countries.length+' países y territorios':'Pasteles de carne al horno';
 $('#editionDesc').textContent=world?'Versiones adaptadas para congelar el plato entero. Solo tienes que recalentar.':'Puedes congelar 9 ya montados. En los 3 de patata, el puré queda más cremoso si lo preparas al servir.';
 $('#chooser').textContent=world?'País':'Tipo de pastel';
 if(world)setCountries();
 else country.innerHTML=options([...new Set(recipes.filter(r=>r.pie).map(r=>r.format))],'Todos los tipos');
}
zone.onchange=()=>{setCountries();render()};
country.onchange=()=>render();
function matches(r,category=filter,scoped=true){
 if(category==='Rápidas')return !!r.quick;
 if(category==='Destacadas')return featuredMeals.some(([id])=>id===r.id);
 if(category==='Dulces')return r.snack&&r.kind[0]==='D';
 if(category==='Mis básicos')return !!r.basic;
 if(category==='Bocadillos')return isSandwich(r)&&(!scoped||!sandwichView||sandwichFilters[sandwichView](r));
 if(category==='Desayunos y meriendas')return r.snack;
 if(category==='Comidas y cenas')return !r.kids&&!r.snack&&!r.sauce;
 if(category==='Nuevas')return r.recent;
 if(category==='Mundo')return r.world&&(!scoped||!zone.value||zone.value===r.zone)&&(!scoped||!country.value||country.value===r.origin);
 if(category==='Pasteles')return r.pie&&(!scoped||!country.value||country.value===r.format);
 return category==='Todas'||r.group===category||(category==='Invierno'&&r.winter);
}
function locality(r){
 if(r.recent)return '<span class="origin newdish">'+ico('star')+'Nueva · '+r.active+' min activos</span>';
 if(!r.world&&!r.pie)return '';
 return '<span class="origin">'+ico(r.world?'pin':'bake')+(r.world?r.origin:r.format)+'</span>';
}
const rail=$('#collectionsBar'),categories=$('#categories');
function railState(){
 $('.railBack').hidden=rail.scrollLeft<=1;
 $('.railNext').hidden=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
}
function revealCategory(){
 const button=rail.querySelector('.active');
 if(!button||!rail.clientWidth)return;
 const left=button.offsetLeft-rail.scrollLeft,right=left+button.offsetWidth;
 if(left<30||right>rail.clientWidth-30)rail.scrollLeft+=left+(button.offsetWidth-rail.clientWidth)/2;
 railState();
}
rail.addEventListener('scroll',railState,{passive:true});
window.addEventListener('resize',revealCategory);
for(const [button,sign] of [['.railNext',1],['.railBack',-1]]){
 $(button).onclick=()=>rail.scrollBy({left:sign*rail.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
$('#moreTypes').onclick=()=>{
 $('#categoryChoices').innerHTML=collections.map(([name,id])=>{
   const n=libraryOrder.filter(r=>matches(r,name,false)&&(page!=='favoritas'||inFavorites(r.id))).length;
   return `<button data-category="${name}" aria-pressed="${filter===name}" ${n||name==='Todas'?'':'disabled'}>${categoryIcon(id)}<span>${name}</span><b>${n}</b></button>`;
 }).join('');
 categories.showModal();categories.scrollTop=0;
};
$('#closeCategories').onclick=()=>categories.close();
categories.onclick=e=>{if(e.target===categories||e.target.closest('a'))categories.close()};
function categoryIcon(id){
 return id?`<img src="img/${id}.webp" alt="" width="76" height="76">`:`<i>${ico('variety')}</i>`;
}
function chips(){
 edition();
 for(const button of $$('#library [data-filter]')){
   const active=filter===button.dataset.filter;
   button.classList.toggle('active',active);
   button.setAttribute('aria-pressed',String(active));
 }
 hero.hidden=filter!=='Destacadas'||page!=='inicio';
 if(!hero.hidden)featured();
 revealCategory();
}
function storageBadge(r){
 if(isSandwich(r))return '';
 if(r.kids)return `<span class="mode ${r.mode}">${ico(r.parts?'split':'ice')}${r.parts?'Solo base':'Completo'}</span>`;
 const icon=r.snack?r.symbol:r.mode==='fresh'?'clock':r.cold?'fridge':r.parts?'split':'ice';
 return `<span class="mode ${r.mode}">${ico(icon)}${r.snack?r.storage:storageName[r.mode]}</span>`;
}
function storageNote(r,detail=false){
 if(r.kids||isSandwich(r)||!r.parts&&!r.cold)return '';
 return `<div class="nextday${detail?' breakdown':''}${r.cold?' fridgeNote':''}">${r.cold?enFrio[r.id]:splitText(r)}</div>`;
}
function allergenNotice(r){
 if(!r.crustaceanAlert)return '';
 const label=r.crustaceanAlert==='contains'?'Contiene crustáceos':'Revisa el preparado por posible presencia de crustáceos';
 return '<div class="tm6Allergy" role="note"><strong>'+label+'</strong></div>';
}
function card(r){
 const context=r.kids?'Infantil · '+(r.kids==='comidas'?'Comida':'Cena'):r.sauce?'Salsa · TM6':r.roner?'Roner · 65 °C':r.quick?r.quick:r.world?r.origin:r.pie?'Pastel de carne':r.snack?(r.basic?'Básico':r.group):r.group;
 const tag=r.breadType==='chapata'?'Cristal · bonÀrea':isSandwich(r)?(r.families.find(f=>!['Carne o pescado','Pescado'].includes(f))||'Bocadillo'):context;
 const label=r.sideX?pairingNote(r):'';
 const cost=sort.value==='price'||criteria.affordable?Agenda.price(r):null;
 return `<article class="card"><a href="#receta-${r.id}"><div class="picture"${r.breadType==='chapata'?' data-cristal':''}>
  <img src="img/${r.id}.webp" loading="lazy" decoding="async" alt="">
  <span class="time">${ico('clock')}${r.time} min</span></div>
  <div class="cardBody">
   <div class="cardKind${r.sauce?' sauceKind':''}"><span>${tag}</span>${storageBadge(r)}</div>
   <h3>${r.name}</h3>${allergenNotice(r)}
   ${page==='favoritas'&&window.Pareja?.linked()?window.Pareja.label(r.id):''}
   ${r.kids?`<p class="kidsMeta">${r.base?'Congela · '+r.base:'Congela el plato completo'}</p>`:`<div class="facts">
    <strong>${ico('flame')}${r.kcal} kcal</strong>
    <span title="Proteína" aria-label="${gramsText(r.protein)} de proteína"><i></i>${gramsText(r.protein)} <b>prot.</b></span>
    <span title="Hidratos" aria-label="${gramsText(r.carbs)} de hidratos"><i></i>${gramsText(r.carbs)} <b>hidr.</b></span>
    <span title="Grasa" aria-label="${gramsText(r.fat)} de grasa"><i></i>${gramsText(r.fat)} <b>grasa</b></span>
   </div>`}
   ${cost?'<small class="costFlag">'+(cost.complete?'≈ '+Agenda.euro(cost.cost)+' / ración':'Precio incompleto')+'</small>':''}
   ${label}${r.snack?'':storageNote(r)}
  </div></a>${fav(r)}</article>`;
}
// Índices de ingredientes. Un caldo por sí solo no hace que un plato sea de pollo.
const proteinFamilies={
 'Carne o pescado':s=>/\b(pollo|pavo|ternera|vacuno|jamon|cordero|cerdo|merluza|abadejo|pescadilla|salmon|atun|bonito|bacalao|melva|sardinillas|anchoa|caballa|langostinos?)\b/.test(s),
 'Pollo':s=>/\bpollo\b/.test(s),'Pavo':s=>/\bpavo\b/.test(s),'Ternera':s=>/\b(ternera|vacuno)\b/.test(s),
 'Cerdo':s=>/\bcerdo\b/.test(s),'Cordero':s=>/\bcordero\b/.test(s),
 'Pescado':s=>/\b(merluza|abadejo|pescadilla|salmon|atun|bacalao|bonito|melva|sardinillas|anchoa|caballa)\b/.test(s),
 'Merluza':s=>/\bmerluza\b/.test(s),'Abadejo':s=>/\babadejo\b/.test(s),
 'Marisco':s=>/\blangostinos?\b/.test(s),
 'Pescadilla':s=>/\bpescadilla\b/.test(s),'Bacalao':s=>/\bbacalao\b/.test(s),'Atún':s=>/\batun\b/.test(s),
 'Lentejas':s=>/\blentejas?\b/.test(s),'Garbanzos':s=>/\bgarbanzos?\b/.test(s),
 'Alubias':s=>/\balubias|judiones|gandules|frijoles|judias (blancas|pintas|rojas)|habichuelas/.test(s),
 'Huevo':s=>/\bhuevos? m|\byema de huevo/.test(s)
};
const techniques={coldPrep:'Sin cocinar',pot:'Una olla',roner:'Roner',express:'Olla exprés',air:'Freidora de aire',micro:'Microondas',quickHands:'≤ 10 min activos'};
const practical={lunchbox:'Para el taller',big:'Tandas de 8 a 10',highCarb:'≥ 80 g de hidratos',filling:'Legumbres y ≥ 35 g de proteína',noSugar:'Bizcochos sin azúcar añadido',affordable:'Hasta 3 € por ración',have:'Tengo los ingredientes',unseen:'Sin repetir en 7 días',liked:'Me gustan',thawed:'Quedan bien al descongelar',avoid:'Ocultar las que no me gustan'};
const extras={...techniques,...practical,basic:'Mis básicos',sweet:'Dulces',savory:'Saladas',market:'Con ficha de Mercadona',lean:'Sin aceite añadido',veg:'Sin carne ni pescado',noHot:'Sin chile',fav:'Solo favoritas',ice:'En mi congelador'};
const limits={time:['Tiempo total',[5,10,15,20,30,45,60,90,120],' min'],active:['Trabajo activo',[10,15,20,25,30],' min'],amount:['Ingredientes',[5,6,7,8,10,12,15],''],fat:['Grasa',[5,8,10,12,15,20,25],' g'],protein:['Proteína',[20,25,30,35,40,45,50],' g'],kcal:['Calorías',[250,300,350,400,450,500,550,600,700],' kcal'],carbs:['Hidratos'],oven:['Horno'],plate:['Tipo de plato']};
const suggested=['Pollo','Pavo','Ternera','Cerdo','Cordero','Pescado','Merluza','Pescadilla','Abadejo','Atún','Bacalao','Lentejas','Garbanzos','Alubias','Judiones','Legumbres','Setas','Champiñones','Guisantes','Brócoli','Tomate','Cebolla','Pimiento','Ajo','Zanahoria','Calabaza','Boniato','Patata','Calabacín','Berenjena','Maíz','Puerro','Espinacas','Alcachofas','Coliflor','Huevo','Queso','Cilantro','Limón','Curry','Coco','Almendra','Castañas','Mostaza','Vino','Pimentón','Jengibre'];
function enrich(r){
 if(r.kids)r.key+=' recetas infantiles ninos ninas 5 anos infantil familiar mealprep meal prep '+r.kids+(r.kids==='comidas'?' comida':' cena')+(r.base?' por partes solo base':' plato completo congelable');
 const names=r.ingredients.map(i=>norm(i[2]));
 const core=names.filter(s=>!s.startsWith('caldo')).join(' ');
 r.products=names.join(' ');
 // Alerta sobre los ingredientes identificados, sin clasificar otros platos como libres de alérgenos.
 if(/\b(langostinos?|gambas?|crustaceos?|bogavante|cigalas?|camarones?|cangrejos?)\b/.test(r.products))r.crustaceanAlert='contains';
 else if(/\bpasta de curry|curry (rojo|massaman)|kimchi|salsa de pescado\b/.test(r.products))r.crustaceanAlert='check';
 r.families=Object.keys(proteinFamilies).filter(name=>proteinFamilies[name](core));
 r.veg=!/\b(pollo|pavo|ternera|vacuno|jamon|melva|sardinillas|cordero|cerdo|atun|salmon|bonito|bacalao|merluza|abadejo|pescadilla|langostinos?|caballa|anchoa|pescado|kimchi)\b/.test(r.products);
 r.lean=!names.some(s=>s.startsWith('aceite '));
 r.noHot=!/\b(chile|aji|cayena|gochugaru|doubanjiang|berbere|chipotle|kimchi|jalapeno|guindilla)\b|curry (rojo|verde|massaman)/.test(r.products);
 r.oven=/\b(horno|hornea\w*|gratina\w*)/.test(norm(r.steps.join(' ')).replaceAll('papel de horno',''));
 r.amount=names.filter(s=>s!=='agua').length;
 if(r.sauce){
   r.key+=' salsa salsas thermomix tm6 '+r.pairs.join(' ')+(sauceFilters.cremosas(r)?' cremosa cremosas':'')+(sauceFilters.fruta(r)?' fruta frutas':'')+(sauceFilters.huerta(r)?' huerta':'')+(sauceFilters.ligeras(r)?' ligera ligeras':'');
 }
 r.key+=(r.sauce||r.snack||r.kids?'':' comidas y cenas')+' '+norm(r.families.filter(f=>f!=='Carne o pescado').join(' '))+(r.veg?' sin carne':'')+(r.oven?' horno':' sin horno')+(r.lean?' sin aceite':'');
}
recipesById.forEach(enrich);
const word=s=>norm(s).trim().replace(/\s+/g,' ');
// Las fotos tienen identificadores únicos en la biblioteca. El menú usa el índice de plantilla.
const snackCards=Planner.galleryData().map(b=>{
 const [kcal,protein,carbs,fat]=Diet.round(b.macro);
 const [mode,symbol,storage]={
   F:['full','ice','100 % congelable'],P:['parts','split','Por partes'],
   N:['cold','fridge','La víspera'],H:['fresh','clock','Al momento']
 }[b.kind[1]];
 const r={...b,snack:true,template:b.id,id:b.image,name:b.title,recent:!!b.family,
   mode,symbol,storage,active:b.time,steps:[b.prep],options:[],baseCarb:true,kcal,protein,carbs,fat};
 enrich(r);
 return r;
});
const snackByPhoto=new Map(snackCards.map(r=>[r.id,r]));
// Alternar platos y tomas ligeras sin modificar el orden usado por el planificador.
const featuredSnacks=[470,542,482,544,543,550,531,530,494,495,496,497,434,435,436];
const snackOrder=[...featuredSnacks.map(id=>snackByPhoto.get(id)),...snackCards.filter(r=>!featuredSnacks.includes(r.id))];
const dishOrder=snackOrder.flatMap((r,i)=>[...order.slice(2*i,2*i+2),r]).concat(order.slice(2*snackOrder.length));
// Alterna las salsas sin cambiar el orden del menú ni el de las otras colecciones.
const libraryOrder=dishOrder.slice();
const interval=Math.max(1,Math.floor(dishOrder.length/sauces.length));
sauces.forEach((sauce,i)=>libraryOrder.splice(4+(interval+1)*i,0,sauce));
// Alternar comidas y cenas infantiles sin modificar el orden de Mi dieta.
const kidsLunch=kidsBook.filter(r=>r.kids==='comidas'),kidsDinner=kidsBook.filter(r=>r.kids==='cenas');
const kidsOrder=kidsLunch.flatMap((r,i)=>[r,kidsDinner[i]]);
const kidsInterval=(libraryOrder.length-5)/kidsOrder.length;
kidsOrder.forEach((r,i)=>libraryOrder.splice(5+i+Math.floor(i*kidsInterval),0,r));
const libraryRecentCount=libraryOrder.filter(r=>r.recent).length;
rail.innerHTML=collections.map(([name,id,,short])=>
 `<button type="button" aria-label="${name}" title="${name}" data-filter="${name}">${categoryIcon(id)}<span>${short||name}</span></button>`
).join('');
const aliases={
  'legumbre':r=>r.beans,'legumbres':r=>r.beans,'pescado':r=>r.families.includes('Pescado')||/anchoa|salsa de pescado/.test(r.products),
  'carne':r=>/\b(pollo|cerdo|ternera|pavo|cordero)\b/.test(r.products),
  'alubias':r=>r.families.includes('Alubias'),'judias':r=>r.families.includes('Alubias')||r.products.includes('judias verdes'),
  'setas':r=>/setas|champinon|shiitake/.test(r.products),'queso':r=>/queso|mozzarella|ricota|parmesano/.test(r.products),
  'cebolla':r=>/cebolla|cebolleta|cebollita/.test(r.products),'tomate':r=>/tomates?\b/.test(r.products),
  'calabaza':r=>/\bcalabaza pelada\b/.test(r.products)
};
function hasIngredient(r,t,exclude=false){
 const v=word(t);
 if(/^(fresas?|freson(es)?)$/.test(v))return /\b(fresas?|freson(es)?)\b/.test(r.products);
 if(Object.prototype.hasOwnProperty.call(aliases,v))return aliases[v](r);
 if(!exclude&&['pollo','pavo','ternera','cerdo','cordero'].includes(v))return r.families.some(f=>word(f)===v);
 const singular=v==='champinones'?'champinon':v.replace(/([aeiou])s$/,'$1');
 return (' '+r.products).includes(' '+singular);
}
function withoutCooking(r){return r.quick==='Sin cocinar'||!!(r.snack&&(r.basic||r.hot===false&&r.time<=5))}
function naturalQuery(r,input){
 const words=word(input);
 if(/\bsin cocinar\b/.test(words)&&!withoutCooking(r))return false;
 const terms=words.replace(/\bsin cocinar\b/g,' ')
   .replace(/\b(bocata|bocatas|bocadillo|sandwiches|sandwich)\b/g,'bocadillos')
   .replace(/\b(french toast|torrijas? francesas?)\b/g,'tostadas francesas');
 const phrases=terms.split(/\s*,\s*|\s+/).filter(Boolean);
 let invert=false;
 for(const token of phrases){
  if(token==='sin'){invert=true;continue}
  if(token==='para')continue;
  if(token==='con'){invert=false;continue}
  if(['y','de','al','a','la','el','los','las','ni'].includes(token))continue;
  const term=token.replace(/^-/,'');
  if(!term)continue;
  if(/^rapid[oa]s?$/.test(term)){
   const fast=r.quick||r.kids&&kidsTypes.Rápidas(r)&&(filter==='Infantil'||words.includes('infantil'))||r.sauce&&sauceFilters.rapidas(r)&&(filter==='Salsas'||/\bsalsas?\b/.test(words));
   if((invert||token.startsWith('-'))?fast:!fast)return false;
   continue;
  }
  if(term==='salsas'&&!invert){if(!r.sauce)return false;continue}
  if(term==='bocadillos'&&!invert){if(!isSandwich(r))return false;continue}
  if(term==='nuevas'||term==='recientes'){if((invert||token.startsWith('-'))?r.recent:!r.recent)return false;continue}
  if(r.sauce&&!invert&&['pollo','pavo','merluza','ternera','cerdo','carne','carnes','pescado','pescados'].includes(term)&&words.includes('para '+term)){
    if(term==='merluza'?!norm(r.side).includes(term):!sauceMatches(r,term.replace(/s$/,'')))return false;
    continue;
  }
  if(invert||token.startsWith('-')){
    if(term==='horno'?r.oven:term==='aceite'?!r.lean:hasIngredient(r,term,true))return false;
  }else if(['pollo','pavo','cerdo','cordero','ternera','merluza','ajo','atun','abadejo','pescadilla','bacalao','garbanzos'].includes(term)){
    if(!hasIngredient(r,term))return false;
  }else if(!r.key.includes(term)&&!hasIngredient(r,term))return false;
 }
 return true;
}
function blankFilters(){return {foods:[],inc:[],exc:[]}}
function balanceLeft(){
 return {kcal:db.goal[0]-db.plan.reduce((n,a)=>n+(a.id&&by(a.id)?portion(by(a.id),a.x||0,a.g||0)[0]:a.values[0]),0),fat:dec(db.goal[3]-plannedFat())};
}
function satisfies(r,f,b){
 if(!Agenda.matches(r,f))return false;
 if(filter==='Infantil'&&f.kidsNew&&!r.kidsNew)return false;
 if(filter==='Infantil'&&(f.kidsMeal&&r.kids!==f.kidsMeal||Object.hasOwn(kidsTypes,f.kidsType)&&!kidsTypes[f.kidsType](r)))return false;
 if(r.kids&&(f.day||f.fat==='remaining'))return false;
 if(filter==='Salsas'&&(f.sauceNew&&!r.latestSauce||f.saucePair&&!sauceMatches(r,f.saucePair)))return false;
 if(filter==='Salsas'&&Object.hasOwn(sauceFilters,f.sauce)&&!sauceFilters[f.sauce](r))return false;
 if(f.basic&&!r.basic)return false;
 const sweet=r.snack&&r.kind[0]==='D';
 if(f.sweet&&!f.savory&&!sweet||f.savory&&!f.sweet&&sweet)return false;
 if(f.plate==='flex'&&(f.side?!r.sideX:r.baseCarb)||f.plate==='fixed'&&!r.baseCarb)return false;
 if(f.foods.length&&!f.foods.some(k=>r.families.includes(k)))return false;
 if(f.inc.some(x=>!hasIngredient(r,x))||f.exc.some(x=>hasIngredient(r,x,true)))return false;
 if(f.time&&r.time>+f.time||f.active&&r.active>+f.active||f.amount&&r.amount>+f.amount||f.oven&&r.oven!==(f.oven==='yes'))return false;
 if(f.protein&&r.protein<+f.protein||f.kcal&&r.kcal>+f.kcal||f.fat&&r.fat>(f.fat==='remaining'?b.fat:+f.fat))return false;
 if(f.day&&(r.fat>b.fat||r.kcal>b.kcal))return false;
 if(f.carbs){
  const c=r.carbs;
  if(f.carbs==='20-40'?(c<20||c>40):f.carbs.endsWith('+')?c<parseInt(f.carbs,10):c>+f.carbs)return false;
 }
 if(f.fav&&!isFav(r.id)||f.ice&&(isSandwich(r)||!db.ice.some(x=>x.n>0&&x.id===r.id)))return false;
 return (!f.market||r.storeReady&&r.breadType!=='chapata')&&(!f.lean||r.lean)&&(!f.veg||r.veg)&&(!f.noHot||r.noHot);
}
function matching(f){
 const b=balanceLeft();
 return (f.side?libraryOrder.map(r=>compareDish(r,f)):libraryOrder).filter(r=>(page!=='favoritas'||inFavorites(r.id))&&matches(r)&&(!showNew||r.isNew)&&satisfies(r,f,b)&&(!query.value.trim()||naturalQuery(r,query.value)));
}
function forMode(list){return kind.value?list.filter(r=>r.mode===kind.value):list}
const refine=$('#refine'),applyButton=$('#applyCriteria'),strip=$('#selections'),familyBox=$('#families');
let criteria=blankFilters(),draft=null,pool=[],lastPick=null;
const clone=x=>JSON.parse(JSON.stringify(x));
const elements={inc:$('#inclText'),exc:$('#exclText')};
const countLabel=n=>n+(n===1?' receta':' recetas');
const toggleItem=(arr,k)=>arr.includes(k)?arr.filter(x=>x!==k):[...arr,k];
function pill(label,fn,clear=false){
 const el=document.createElement('button');el.type='button';el.textContent=label;
 if(clear){el.insertAdjacentHTML('beforeend',ico('close'));el.setAttribute('aria-label','Quitar '+label)}
 el.onclick=fn;return el;
}
function entries(f){
 const e=[];
 if(filter==='Infantil'){
  if(f.kidsNew)e.push(['Infantiles nuevas',()=>{delete f.kidsNew}]);
  if(f.kidsMeal)e.push([f.kidsMeal==='comidas'?'Comidas':'Cenas',()=>{delete f.kidsMeal}]);
  if(Object.hasOwn(kidsTypes,f.kidsType))e.push([f.kidsType,()=>{delete f.kidsType}]);
 }
 if(filter==='Salsas'&&f.sauceNew)e.push(['50 salsas nuevas',()=>{delete f.sauceNew}]);
 if(filter==='Salsas'&&f.saucePair)e.push([saucePairs[f.saucePair],()=>{delete f.saucePair}]);
 if(filter==='Salsas'&&Object.hasOwn(sauceFilters,f.sauce)){
   const label=$('#sauceBar [data-sauce="'+f.sauce+'"]').textContent;
   e.push([label,()=>{delete f.sauce}]);
 }
 for(const a of ['foods','inc','exc'])for(const x of f[a])e.push([(a==='inc'?'Con ':a==='exc'?'Sin ':'')+x,()=>{f[a]=f[a].filter(y=>y!==x)}]);
 for(const [k,[label]] of Object.entries(limits)){
  if(!f[k])continue;
  const sel=$('[data-limit="'+k+'"]');
  const op=[...sel.options].find(o=>o.value===f[k]);
  if(op)e.push([(k==='oven'?'':label+' · ')+op.text,()=>{delete f[k]}]);
 }
 for(const [k,v] of Object.entries({...extras,day:'Cabe en mi día'}))if(f[k])e.push([v,()=>{delete f[k]}]);
 return e;
}
for(const name of Object.keys(proteinFamilies)){
 const b=pill(name,()=>{draft.foods=toggleItem(draft.foods,name);refreshDraft()});
 b.dataset.family=name;familyBox.append(b);
}
for(const [k,label] of Object.entries(extras)){
 const b=pill(label,()=>{draft[k]=!draft[k];refreshDraft()});
 b.dataset.extra=k;$(k in techniques?'#techniques':k in practical?'#practical':'#extras').append(b);
}
$('#knownFoods').innerHTML=suggested.map(s=>'<option value="'+s+'"></option>').join('');
for(const el of $$('[data-limit]')){
 const k=el.dataset.limit,[,values,unit]=limits[k];
 if(values){
  el.add(new Option('Sin límite',''));
  for(const n of values)el.add(new Option((k==='protein'?'Desde ':'Hasta ')+n+unit,n));
  if(k==='fat')el.add(new Option('Lo que queda en Mi día','remaining'));
 }
 el.onchange=()=>{draft[k]=el.value;refreshDraft()};
}
$('[data-flag="day"]').onchange=e=>{draft.day=e.target.checked;refreshDraft()};
function pending(){
 const f=clone(draft);
 for(const [k,el] of Object.entries(elements)){
  for(const item of el.value.split(/[,;]+/).map(x=>x.trim()).filter(Boolean)){
   if(!f[k].some(i=>word(i)===word(item)))f[k].push(item);
  }
 }
 return f;
}
function addTerm(k){draft=pending();for(const el of Object.values(elements))el.value='';refreshDraft();elements[k].focus()}
for(const [k,el] of Object.entries(elements)){
 el.oninput=preview;
 el.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addTerm(k)}};
 $('[data-addterm="'+k+'"]').onclick=()=>addTerm(k);
}
let draftMethod='',panel='',opener=null;
const sideDraft=$('#sideDraft');
sideDraft.onchange=()=>{
 const x=Number(sideDraft.value);
 if(x){
   draft.grams=servingSide(draft.side,draft.grams,x);
   draft.side=x;
 }else{delete draft.side;delete draft.grams}
 refreshDraft();
};
const disclosureLabels={
 ingredient:['Ingredientes','Pollo, pescado, legumbres…','meat'],
 macro:['Macros y calorías','Proteína, hidratos y grasa','flame'],
 time:['Tiempo y preparación','Minutos, ingredientes y horno','clock'],
 storage:['Conservación','Congelador, nevera o al momento','ice'],
 side:['Guarnición','Compara los platos con un extra','plus'],
 more:['Preferencias','Dulces, saladas y favoritas','heart']
};
const groups=$$('#refine details[data-group]');
for(const group of groups){
 group.addEventListener('toggle',()=>{
   if(group.open&&!panel&&refine.open&&!group.hidden)group.scrollIntoView({block:'start',behavior:'instant'});
 });
 const [title,hint,icon]=disclosureLabels[group.dataset.group];
 group.querySelector('summary').innerHTML=ico(icon)+'<span>'+title+'<small>'+hint+'</small></span><i data-ico="down">'+ico('down')+'</i>';
}
function previewLabels(){
 for(const group of groups){
   const key=group.dataset.group;
   const n=key==='storage'?Number(!!draftMethod):key==='side'?Number(!!draft.side):
     (key==='more'?Object.keys(extras):panelFields[key]).reduce((acc,k)=>acc+(Array.isArray(draft[k])?draft[k].length:Number(!!draft[k])),0);
   const target=group.querySelector('small');
   target.textContent=n===0?disclosureLabels[key][1]:key==='storage'?storageTitle[draftMethod]:
     key==='side'?draft.grams+' g de '+shortSides[draft.side]:n===1?'1 filtro activo':n+' filtros activos';
   group.classList.toggle('hasChoice',!!n);
 }
}
const panelNames={ingredient:'Ingredientes',time:'Tiempo y preparación',macro:'Macros y calorías',storage:'Conservación'};
const panelFields={ingredient:['foods','inc','exc'],time:['time','active','amount','oven'],macro:['protein','fat','kcal','carbs','plate','day']};
function preview(){
 const list=matching(pending());
 const n=draftMethod?list.filter(r=>r.mode===draftMethod).length:list.length;
 for(const [key] of conservation){
   const b=$('#methods [data-method="'+key+'"]');
   const total=key?list.filter(r=>r.mode===key).length:list.length;
   b.querySelector('b').textContent=total;
   b.setAttribute('aria-pressed',String(key===draftMethod));
   b.disabled=!total&&key!==draftMethod&&!!key;
 }
 applyButton.disabled=!n;
 applyButton.textContent=n?'Ver '+countLabel(n):'Sin coincidencias';
}
function refreshDraft(){
 sideDraft.value=String(draft.side||0);
 previewLabels();
 for(const el of $$('[data-fast]'))el.setAttribute('aria-pressed',String(draft[el.dataset.fast]===(el.dataset.v||true)));
 for(const b of $$('[data-family]'))b.setAttribute('aria-pressed',String(draft.foods.includes(b.dataset.family)));
 for(const b of $$('[data-extra]'))b.setAttribute('aria-pressed',String(!!draft[b.dataset.extra]));
 for(const el of $$('[data-limit]'))el.value=draft[el.dataset.limit]||'';
 $('[data-flag="day"]').checked=!!draft.day;
 for(const k of ['inc','exc']){
  const box=$(k==='inc'?'#inclList':'#exclList');box.replaceChildren();
  for(const x of draft[k])box.append(pill(x,()=>{draft[k]=toggleItem(draft[k],x);refreshDraft()},true));
 }
 preview();
}
function displayPanel(name){
 panel=name;
 refine.classList.toggle('specific',!!panel);
 $('#refineTitle').textContent=panelNames[panel]||'Filtros';
 $('#allCriteria').hidden=!panel;
 $('[data-pane="quick"]').hidden=!!panel;
 for(const group of groups){
   const key=group.dataset.group;
   group.hidden=panel?key!==panel:key==='macro'?filter==='Infantil':key==='storage'?filter==='Bocadillos':key==='side'?$('.sideSelect').hidden:false;
   group.open=!!panel&&panel===key;
 }
 $('#clearCriteria').textContent=panel?'Limpiar':'Limpiar todo';
 $('.scrollFilters').scrollTop=0;
}
function openFilters(name,button){
 draft=clone(criteria);draftMethod=kind.value;opener=button;
 displayPanel(name);
 const b=balanceLeft();
 $('#myBalance').textContent='Mi día · Quedan '+Math.max(b.kcal,0).toLocaleString('es-ES',{useGrouping:'always'})+' kcal y '+gramsText(Math.max(b.fat,0))+' de grasa';
 const scope=[page==='favoritas'?'Favoritas':'',filter!=='Todas'?filter:'',zone.value,country.value,query.value].filter(Boolean);
 $('#scope').hidden=!scope.length;$('#scope').textContent='Buscando dentro de '+scope.join(' · ');
 for(const el of Object.values(elements))el.value='';
 refreshDraft();refine.showModal();opener.setAttribute('aria-expanded','true');
}
$('#allCriteria').onclick=()=>{displayPanel('');$('#cancelFilters').focus()};
$('#clearCriteria').onclick=()=>{
 if(!panel||panel==='storage')draftMethod='';
 if(!panel)draft=blankFilters();
 else for(const field of panelFields[panel]||[]){
   if(Array.isArray(draft[field]))draft[field]=[];else delete draft[field];
 }
 if(!panel||panel==='ingredient')for(const el of Object.values(elements))el.value='';
 refreshDraft();
};
$('#cancelFilters').onclick=()=>refine.close();
refine.onclose=()=>opener?.setAttribute('aria-expanded','false');
refine.onclick=e=>{if(e.target===refine)refine.close()};
applyButton.onclick=()=>{
 if(draft.side!==criteria.side)comparisonRef=null;
 criteria=pending();kind.value=draftMethod;refine.close();setLibraryHash();render();
 window.scrollTo(0,0);
};
$('#times').innerHTML=[5,10,15,30,45,60].map(n=>`<button data-fast="time" data-v="${n}">≤ ${n} min</button>`).join('');
$('#macroChoices').innerHTML=[['protein',30,'≥ 30 g proteína'],['protein',40,'≥ 40 g proteína'],['fat',10,'≤ 10 g grasa'],['kcal',500,'≤ 500 kcal']].map(([key,v,label])=>`<button data-fast="${key}" data-v="${v}">${label}</button>`).join('');
for(const el of $$('[data-fast]'))el.onclick=()=>{
 const k=el.dataset.fast,v=el.dataset.v||true;
 if(draft[k]===v)delete draft[k];else draft[k]=v;
 refreshDraft();
};
let comparisonRef=null;
const sideChoice=$('#compareSide'),sideAmount=$('#compareGrams'),onlyMatches=$('#onlyMatches');
function updateComparison(list){
 const x=Number(criteria.side)||0;
 const target=average()[2];
 $('#byTarget').textContent='Cerca de '+target+' g de hidratos';
 const carbOrder=['carbs','carbsLow','carbsGoal'].includes(sort.value);
 $('#library').classList.toggle('carbOrder',carbOrder);
 $('#plateBar').classList.toggle('withSide',!!x);
 sideChoice.value=String(x);
 if(!x)comparisonRef=null;
 $('#weighCompare').hidden=$('#pairOnly').hidden=!x;
 onlyMatches.checked=criteria.plate==='flex';
 if(x&&document.activeElement!==sideAmount)sideAmount.value=criteria.grams||sides[x][1];
 $('#sortText').textContent=sort.selectedOptions[0]?.text||'Recomendadas';
 $('#sideText').textContent=sideChoice.selectedOptions[0]?.text||'Sin extra';
 const text=[];
 $('.sideSelect').hidden=!x&&((!!list.length&&list.every(r=>!r.options.length))||filter==='Bocadillos');
 if(x){
   const count=list.filter(r=>r.sideX).length;
   text.push(sideHint(x,criteria.grams));
   if(!list.length)text.push('La guarnición solo se suma a las recetas compatibles.');
   else if(!count)text.push('Ninguna de estas recetas combina con esa guarnición. Se muestran tal cual.');
   else text.push('Extra incluido en '+count+' de '+list.length+(list.length===1?' plato.':' platos.')+(count===list.length?'':' El resto se sirve tal cual.'));
 }
 if(sort.value==='carbsGoal')text.push('Tu media es de '+target+' g de hidratos por comida según Mi día.');
 $('#plateHint').textContent=text.join(' ');
 $('#plateHint').hidden=!text.length;
}
sideChoice.onchange=()=>{
 const x=Number(sideChoice.value);
 if(x){
   comparisonRef??=sideReference(criteria.side,criteria.grams);
   criteria.side=x;criteria.grams=servingSide(comparisonRef?.x,comparisonRef?.g,x);
   comparisonRef??=sideReference(x,criteria.grams);
 }
 else{delete criteria.side;delete criteria.grams}
 render();
};
onlyMatches.onchange=()=>{criteria.plate=onlyMatches.checked?'flex':'';render()};
sideAmount.oninput=()=>{
 if(!criteria.side||!sideAmount.value||!sideAmount.validity.valid)return;
 criteria.grams=Number(sideAmount.value);comparisonRef=sideReference(criteria.side,criteria.grams);render();
};
sideAmount.onchange=()=>{
 if(!criteria.side)return;
 criteria.grams=Math.max(1,Math.min(500,Math.round(2*(+sideAmount.value||criteria.grams))/2));
 sideAmount.value=criteria.grams;comparisonRef=sideReference(criteria.side,criteria.grams);render();
};
function pairingNote(r){
 const label=r.sideX?'Con '+qty(r.sideG,'g')+' de '+shortSides[r.sideX]:
  r.baseCarb?fixedText(r):criteria.side?'Sin ese extra':r.options.length===1?'Admite '+shortSides[r.options[0]]:'Admite guarnición';
 return '<div class="pairNote '+(r.sideX?'added':r.baseCarb?'fixed':'')+'">'+ico(r.sideX?'check':r.baseCarb?'bake':'plus')+label+'</div>';
}

function currentPreset(){
 return {criteria:clone(criteria),filter,method:kind.value,showNew,sandwichView,zone:zone.value,country:country.value,sort:sort.value,search:query.value};
}
$('#useSaved').onclick=()=>{
 const s=db.searchPreset;if(!s)return;
 criteria=clone(s.criteria);filter=s.filter;kind.value=s.method;showNew=s.showNew;sandwichView=Object.hasOwn(sandwichFilters,s.sandwichView)?s.sandwichView:'';
 if(filter==='Bocadillos'){kind.value='';delete criteria.ice;delete criteria.thawed;delete criteria.big}
 query.value=s.search;sort.value=s.sort;chips();
 if(filter==='Mundo'){zone.value=s.zone;setCountries()}
 if(isEdition())country.value=s.country;
 setLibraryHash();render();notify('Filtros guardados aplicados');
};
function activeFilters(){
 const labels=entries(criteria);
 const n=labels.length+Number(!!kind.value)+Number(!!criteria.side);
 $('.filtersBtn').innerHTML=ico('sort')+'Filtros'+(n?'<b>'+n+'</b>':'');
 $('.filtersBtn').classList.toggle('dark',n>0);
 for(const el of $$('.focusBtn[data-filters]')){
   const section=el.dataset.filters;
   const active=section==='storage'?!!kind.value:panelFields[section].some(k=>Array.isArray(criteria[k])?criteria[k].length:criteria[k]);
   el.classList.toggle('active',active);
 }
 $('.sideSelect').classList.toggle('active',!!criteria.side);
 if(query.value.trim())labels.unshift(['«'+query.value.trim()+'»',()=>{query.value=''}]);
 if(criteria.side)labels.push([criteria.grams+' g de '+shortSides[criteria.side],()=>{delete criteria.side;delete criteria.grams}]);
 if(sort.value!=='default')labels.push([sort.selectedOptions[0].text,()=>{sort.value='default'}]);
 if(zone.value)labels.push([zone.value,()=>{zone.value='';const keep=country.value;setCountries();country.value=keep}]);
 if(country.value)labels.push([country.value,()=>{country.value=''}]);
 if(kind.value)labels.unshift([conservation.find(row=>row[0]===kind.value)[1],()=>{kind.value=''}]);
 if(filter!=='Todas')labels.unshift([showNew?'Selección de guisos':filter,()=>{filter='Todas';sandwichView='';delete criteria.sauce;delete criteria.saucePair;delete criteria.sauceNew;delete criteria.kidsNew;delete criteria.kidsMeal;delete criteria.kidsType;showNew=false;chips()}]);
 $('#useSaved').hidden=!db.searchPreset;strip.replaceChildren();strip.hidden=!labels.length||(labels.length===1&&filter!=='Todas'&&!db.searchPreset);
 if(strip.hidden)return;
 for(const [label,remove] of labels)strip.append(pill(label,()=>{remove();setLibraryHash();render()},true));
 const saved=db.searchPreset&&JSON.stringify(currentPreset())===JSON.stringify(db.searchPreset);
 const storeBtn=pill(saved?'Olvidar filtros guardados':db.searchPreset?'Actualizar mis filtros':'Guardar mis filtros',()=>{
  if(saved)delete db.searchPreset;else db.searchPreset=currentPreset();
  save();activeFilters();notify(saved?'Filtros guardados eliminados':'Recupera estos filtros con el marcador del buscador');
 });
 storeBtn.className='savequery';storeBtn.insertAdjacentHTML('afterbegin',ico('bookmark'));
 const removeAll=pill('Limpiar todo',()=>{reset();setLibraryHash()});removeAll.className='removeall';
 strip.append(removeAll,storeBtn);
}
$('#lottery').onclick=()=>{
 if(!pool.length)return;
 const eligible=pool.length===1?pool:pool.filter(r=>r.id!==lastPick);
 const pick=eligible[Math.floor(Math.random()*eligible.length)];
 lastPick=pick.id;history.pushState({viaRecipe:true},'','#receta-'+pick.id);route();
};
function render(){
 let list=matching(criteria);
 updateBar(list);list=forMode(list);
 updateComparison(list);
 if(filter==='Rápidas'&&sort.value==='default')list.sort((a,b)=>a.time-b.time||a.id-b.id);
 if(filter==='Bocadillos'){
   const priority=r=>sandwichFilters.nuevos(r)?2:r.id>=494&&r.id<=517?1:0;
   list.sort((a,b)=>priority(b)-priority(a)||(priority(a)===2?a.id-b.id:0));
 }
 const sorter=compareOrder(sort.value,average()[2]);
 if(sorter)list.sort(sorter);
 pool=list.filter(r=>!r.crustaceanAlert);$('#lottery').disabled=!pool.length;
 activeFilters();
 $('#results').textContent=criteria.day?'Se tienen en cuenta las calorías y la grasa disponibles en Mi día para el plato que ves.':'';
 $('#heading').innerHTML=(page==='favoritas'?(window.Pareja?.title()||'Mis favoritas'):filter==='Nuevas'?'Recetas nuevas':filter==='Mundo'?'Cocinas del mundo':filter==='Pasteles'?'Pasteles de carne':showNew?'Selección de guisos':filter==='Invierno'?'Guisos de invierno':filter==='Guisos'?'Guisos y estofados':filter!=='Todas'?filter:'Recetario')+'<span class="resultnum">'+list.length+'</span>';
 $('#heading').classList.toggle('wideTitle',filter!=='Todas'&&filter.length>11||page==='favoritas'||filter==='Guisos'||filter==='Mundo'||filter==='Invierno'||filter==='Pasteles');
 grid.classList.toggle('fullFacts',!!(criteria.fat||criteria.carbs||criteria.day||criteria.side||['carbs','carbsGoal','carbsLow','fat'].includes(sort.value)));
 const pairEmpty=page==='favoritas'&&window.Pareja?.emptyState();
 grid.innerHTML=list.map(card).join('')||(pairEmpty||(page==='favoritas'&&!window.Pareja?.linked()&&!db.fav.length?empty('heart','Guarda tus platos favoritos','Pulsa el corazón de una receta para encontrarla aquí.'):empty('search','Sin coincidencias','Quita un filtro o prueba con otro ingrediente.',true)));
 window.Pareja?.updateBar();
 if(!list.length&&query.value.trim()&&(filter!=='Todas'||kind.value||entries(criteria).length)){
   const all=libraryOrder.filter(r=>(page!=='favoritas'||inFavorites(r.id))&&naturalQuery(r,query.value));
   if(all.length){
     const shortcut=pill('Ver '+countLabel(all.length)+' sin filtros',()=>{
       const term=query.value;reset();query.value=term;setLibraryHash();render();
     });
     shortcut.className='btn dark';$('#grid .empty').append(shortcut);
   }
 }
}

function empty(icon,title,msg,reset=false){return `<div class="empty">${ico(icon)}<h3>${title}</h3><p>${msg}</p>${reset?'<button class="btn dark" data-reset>Quitar filtros</button>':'<a class="btn dark" href="#inicio">Explorar recetas</a>'}</div>`}
function reset(to='inicio'){
 const path=to.split('/');
 kind.value=Object.keys(hashByMode).find(key=>path.includes(hashByMode[key]))||'';
 criteria=blankFilters();query.value='';showNew=path[0]==='nuevos';
 sandwichView=path[0]==='bocadillos'&&Object.hasOwn(sandwichFilters,path[1])?path[1]:'';
 filter=showNew?'Guisos':Object.keys(collectionPaths).find(k=>path.includes(collectionPaths[k]))||'Todas';
 if(filter==='Bocadillos')kind.value='';
 if(filter==='Salsas'){
   if(path.includes('nuevas'))criteria.sauceNew=true;
   const pair=path.find(p=>Object.hasOwn(saucePairs,p));
   if(pair)criteria.saucePair=pair;
 }
 if(filter==='Infantil'){
   if(path.includes('nuevas'))criteria.kidsNew=true;
   const meal=path.find(part=>part==='comidas'||part==='cenas');
   if(meal)criteria.kidsMeal=meal;
 }
 sort.value='default';chips();render();
}
function route(){
 if(refine.open)refine.close();
 if(categories.open)categories.close();
 window.Pareja?.onRoute();
 const path=location.hash.slice(1).replace(/^infantiles(?=\/|$)/,'infantil')||(typeof Hogar==='undefined'?'inicio':'hoy');
 if(typeof Hogar!=='undefined')Hogar.onRoute();
 if(/^receta-\d+$/.test(path)){
   const id=+path.slice(7),r=by(id)||snackByPhoto.get(id);
   if(r){
     if(!grid.innerHTML){chips();render()}
     recipe(r);return;
   }
 }
 const closed=dialog.open;if(closed)dialog.close();
 if(closed&&grid.innerHTML&&path===(page==='inicio'?libraryPath():page)){if(page==='inicio'||page==='favoritas')render();else dashboard();return}
 if(typeof Planner!=='undefined')Planner.dismiss();
 page=['hoy','lotes','despensa','copias','historial','dieta','productos','cesta','tandas','plan-invierno','dia','favoritas','compra','congelador','guia'].includes(path)?path:'inicio';
 $$('nav a').forEach(a=>a.classList.toggle('selected',a.hash==='#'+(['dia','productos','cesta'].includes(page)?'dieta':['lotes','despensa','copias','historial'].includes(page)?'hoy':page)));
 hero.hidden=true;$('#library').hidden=!['inicio','favoritas'].includes(page);personal.hidden=!$('#library').hidden;
 $('#heading').textContent=page==='favoritas'?'Mis favoritas':'Explora las recetas';
 if(!personal.hidden)dashboard();else reset(path);
 window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.fav){const id=+d.fav;db.fav=isFav(id)?db.fav.filter(x=>x!==id):[...db.fav,id];save();window.Pareja?.changed(id,isFav(id));$$('[data-fav="'+id+'"]').forEach(x=>{x.classList.toggle('on',isFav(id));x.setAttribute('aria-pressed',isFav(id))});if((page==='favoritas'||criteria.fav)&&!dialog.open)render()}
 else if(d.slide){slide=(slide+featuredMeals.length+Number(d.slide))%featuredMeals.length;featured();hero.querySelector('[data-slide="'+d.slide+'"]').focus({preventScroll:true})}
 else if('method' in d){draftMethod=d.method;refreshDraft()}
 else if('kidsNew' in d){
   if(criteria.kidsNew)delete criteria.kidsNew;else criteria.kidsNew=true;
   setLibraryHash();render();
 }
 else if('mealKids' in d){
   if(d.mealKids)criteria.kidsMeal=d.mealKids;else delete criteria.kidsMeal;
   setLibraryHash();render();
 }
 else if('keepKids' in d){
   kind.value=kind.value===d.keepKids?'':d.keepKids;
   setLibraryHash();render();
 }
 else if('kids' in d){
   if(d.kids===criteria.kidsType)delete criteria.kidsType;else criteria.kidsType=d.kids;
   render();
 }
 else if('sauceNew' in d){
   if(criteria.sauceNew)delete criteria.sauceNew;else criteria.sauceNew=true;
   setLibraryHash();render();
 }
 else if('saucePair' in d){
   if(criteria.saucePair===d.saucePair)delete criteria.saucePair;else criteria.saucePair=d.saucePair;
   setLibraryHash();render();
 }
 else if('sauceKeep' in d){
   kind.value=kind.value===d.sauceKeep?'':d.sauceKeep;
   setLibraryHash();render();
 }
 else if('sauce' in d){
   if(!d.sauce||criteria.sauce===d.sauce)delete criteria.sauce;
   else criteria.sauce=d.sauce;
   render();
 }
 else if('ronerFood' in d){
   criteria.foods=d.ronerFood?[d.ronerFood]:[];
   render();
 }
 else if('ronerRice' in d){
   const g=Number(d.ronerRice);
   if(g){criteria.side=10;criteria.grams=g}
   else{delete criteria.side;delete criteria.grams}
   comparisonRef=sideReference(criteria.side,g);render();
 }
 else if('quick' in d){
   delete criteria.time;delete criteria.coldPrep;
   if(d.quick==='cold')criteria.coldPrep=true;
   else if(d.quick)criteria.time=d.quick;
   render();
 }
 else if('sandwich' in d){
   sandwichView=d.sandwich===sandwichView?'':d.sandwich;
   setLibraryHash();render();
 }
 else if(d.filter||d.category){
   const next=d.filter||d.category;
   if(categories.open)categories.close();
   reset(next===filter&&!d.category?'inicio':collectionPaths[next]||'inicio');
   setLibraryHash();window.scrollTo(0,0);
 }
 else if('reset'in d){reset();setLibraryHash()}
 else act(d,b);
});

document.addEventListener('click',e=>{
 const home=e.target.closest('a[href="#inicio"]');
 if(!home||page!=='inicio'||e.metaKey||e.ctrlKey||e.shiftKey)return;
 e.preventDefault();reset();setLibraryHash();window.scrollTo(0,0);
});
const mobileQuery=matchMedia('(max-width: 760px)');
function queryHint(){query.placeholder=mobileQuery.matches?'Busca una receta o ingrediente':'Buscar receta o ingrediente…'}
queryHint();mobileQuery.addEventListener('change',queryHint);
function chooseLayout(view){
 grid.classList.toggle('listView',view==='list');
 for(const b of $$('[data-layout]'))b.setAttribute('aria-pressed',String(view===b.dataset.layout));
}
chooseLayout(db.layout==='list'?'list':'grid');
for(const b of $$('[data-layout]'))b.onclick=()=>{
 db.layout=b.dataset.layout;chooseLayout(db.layout);save();
};
const backTop=$('#backTop');
window.addEventListener('scroll',()=>{backTop.hidden=window.scrollY<540},{passive:true});
backTop.onclick=()=>{window.scrollTo(0,0);query.focus({preventScroll:true})};
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!$('#library').hidden&&!$('dialog[open]')&&!e.target.closest('input,textarea,select,[contenteditable]')){
   e.preventDefault();query.focus();query.select();
 }
});
query.oninput=render;sort.onchange=render;window.addEventListener('hashchange',route);

function qty(q,u){let a=Math.floor(q),b=['','⅛','¼','⅜','½','⅝','¾','⅞'][Math.round((q-a)*8)];return (['ud','cdita','cda'].includes(u)&&b&&Number.isInteger(8*q)?(a||'')+b:q.toLocaleString('es-ES',{maximumFractionDigits:2}))+' '+u}
function stepper(n,key,max=12,min=1){return `<div class="stepper"><button aria-label="Quitar una ración" data-${key}="-1" ${n<=min?'disabled':''}>${ico('minus')}</button><strong>${n}</strong><button aria-label="Añadir una ración" data-${key}="1" ${n>=max?'disabled':''}>${ico('plus')}</button></div>`}
function ing(){
 $('#portions').innerHTML=stepper(count,'count');
 if(cur.roner||cur.sauce||cur.kids){
   for(const b of $$('#sheet [data-roner-batch]'))b.setAttribute('aria-pressed',String(Number(b.dataset.ronerBatch)===count));
   for(const b of $$('#sheet [data-roner-portion]'))b.setAttribute('aria-pressed',String(garnish===10&&Number(b.dataset.ronerPortion)===grams));
 }
 $('#foods').innerHTML=cur.ingredients.map(([n,u,k])=>`<li>${ProductCard.button(referenceFor(k),n*count/4)}<span>${k}</span><b>${qty(n*count/4,u)}</b></li>`).join('');
 $('#addcart').innerHTML=ico('basket')+(db.cart[cur.id]?(db.cart[cur.id]===count&&garnish===(db.sides[cur.id]?.x||0)&&(!garnish||grams===db.sides[cur.id]?.grams)?'Ver lista de la compra':'Actualizar la compra'):'Añadir a la compra');
 const btn=$('#addice');
 if(btn)btn.innerHTML=ico('ice')+'Anotar '+count+(count===1?' ración':' raciones');
 if(cur.sauce){sauceYield();$('#tm6Batch').innerHTML=tm6Batch(cur,count)}else if(!cur.kids)total();
}
function recipeCover(r){
 return `<div class="bar"><button class="round" data-back aria-label="Cerrar receta">${ico('close')}</button>${fav(r)}</div>
   <button type="button" class="dishCover" ${r.breadType?'data-loaf="'+r.breadType+'"':''} data-ui="openPhoto" aria-label="Ampliar foto de ${r.name}" aria-haspopup="dialog" aria-controls="recipePhoto">
    <img class="cover" src="img/${r.id}.webp" alt="${r.name}"><span>${ico('search')}</span>
   </button>`;
}
// Una ración de salsa se combina únicamente con ingredientes simples.
// El peso final puede variar al reducir. Las raciones y los macros no cambian.
const sauceBases={
 pollo:['pechuga de pollo sin piel',180],
 pavo:['pechuga de pavo fresca',180],
 cerdo:['lomo de cerdo fresco sin grasa visible',180],
 ternera:['filetes de ternera para plancha',180],
 bacalao:['lomo de bacalao al punto de sal descongelado',200],
 merluza:['merluza fresca sin piel ni espinas',200]
};
function sauceServing(r,base,weight,rice){
 const values=r.macro.slice(),parts=['Salsa · '+r.name];
 function add(key,n){
   const ref=referenceFor(key);
   for(let i=0;i<4;i++)values[i]+=ref.values[i]*n/nutrientBase(ref);
 }
 if(base){add(sauceBases[base][0],weight);parts.push(weight+' g de '+base)}
 if(rice){add('arroz blanco en vasito',rice);parts.push(rice+' g de arroz cocido')}
 return {title:parts.join(' + '),picture:r.id,values:Diet.round(values)};
}
function sauceYield(){
 const weight=$('#sauceWeight');
 const net=Number(weight.value);
 $('#sauceYield').textContent=net>0&&net<=50000?'≈ '+qty(net/count,'g')+' por ración':'Divide el peso neto entre '+count+'.';
}
const tm6Guide='Estos programas son para 4 raciones. Respeta el máximo de 2,2 l. A partir de 95 °C coloca el cestillo sobre la tapa en lugar del cubilete. Antes de triturar en caliente, para el motor, espera a que cese el hervor, quita el cestillo y coloca el cubilete. Sube la velocidad poco a poco, sin calor ni Turbo.';
function tm6Batch(r,n){
 const times=Math.floor(n/4),extra=n%4;
 const intro=times>0?times+(times===1?' tanda':' tandas')+' de 4'+(extra?' y otra de '+extra:'')+'.':'Tanda de '+n+'.';
 const note=extra?' Para menos de 4 raciones, comprueba que las cuchillas alcancen la mezcla y vigila la reducción. Si hay muy poca cantidad, prepara 4 raciones.':'';
 if(n<=4)return '<p>'+intro+note+'</p>';
 const list=size=>'<strong>Por tanda de '+size+'</strong><ul>'+r.ingredients.map(([q,u,k])=>'<li><span>'+k+'</span><b>'+qty(q*size/4,u)+'</b></li>').join('')+'</ul>';
 return '<p>'+intro+' Mantén los tiempos de cada tanda.'+note+'</p><details><summary>Ver ingredientes por tanda</summary>'+list(4)+(extra?list(extra):'')+'</details>';
}
function tm6Step(step,tag='li'){
 const text=step.replace(/ · (\d+ (?:min|s) \/ [^.]*vel\. \d+(?: a \d+)?)\./,(_,program)=>{
   const lid=/(?:95|100|105|110|115|120)\s*°C/.test(program)?'Cestillo sobre la tapa':'Cubilete';
   return '.<strong class="tm6Program">'+program+' · '+lid+'</strong>';
 });
 return '<'+tag+'>'+text+'</'+tag+'>';
}
function sauceSheet(r){
 garnish=0;grams=0;recipeRef=null;
 $('#sheet').innerHTML=`${recipeCover(r)}<div class="inset sauceSheet">
 <div class="label">${ico('clock')} TM6 · ${r.time} min · ${r.active} min activos</div>
 <h2 id="rtitle">${r.name}</h2><p>${r.desc}</p>
 <p class="tm6Pairs"><strong>Para</strong> ${r.pairs.map(p=>saucePairs[p].toLowerCase()).join(' · ')}</p>
 ${sauceAllergy}
 <div class="sauceStats"><strong>Una ración de salsa</strong>${stats(r,false)}</div>
 <button class="jump" data-jump>${ico(r.mode==='fresh'?'clock':r.parts?'split':'ice')} ${storageTitle[r.mode]}</button>${storageNote(r,true)}
 ${typeof Hogar!=='undefined'?Hogar.tools(r):''}
 <div class="goRecipe"><button data-recipe-part="aside">Ingredientes</button><button data-recipe-part="section">Preparación</button><button data-jump>Conservación</button></div>
 <div class="cols"><aside><h3>Ingredientes</h3><div class="line"><strong>Raciones</strong><div id="portions"></div></div>
 <div class="ronerPills" role="group" aria-label="Raciones de salsa">${[4,8,12].map(n=>'<button data-roner-batch="'+n+'">'+n+' raciones</button>').join('')}</div>
 <div class="tm6Batch" id="tm6Batch"></div><ul id="foods"></ul><p class="tiny">Pulsa la cámara para consultar el producto y sus nutrientes. La compra incluye solo los ingredientes de la salsa.</p>
 <button class="btn dark" id="addcart" data-addcart></button></aside>
 <section><h3>Thermomix TM6</h3><p class="tm6Guide">${tm6Guide}</p>
 <ol>${r.tm6.map(tm6Step).join('')}</ol>
 ${r.traditional?'<details class="tm6Other"><summary>Preparación tradicional</summary><ol>'+r.traditional.map(t=>'<li>'+t+'</li>').join('')+'</ol></details>':''}
 <h3>Cómo servirla</h3><p>${r.side}</p></section></div>
 <div class="build sauceMix"><h3>Combina tu salsa</h3>
 <p>Elige carne o pescado sin salsa y añade arroz si quieres. Las recetas de Roner ya cuentan su propia salsa.</p>
 <div class="ronerPills" role="group" aria-label="Carne o pescado">
 <button data-base="">Sin extra</button><button data-base="pollo">Pollo</button><button data-base="pavo">Pavo</button><button data-base="cerdo">Cerdo</button><button data-base="ternera">Ternera</button><button data-base="merluza">Merluza</button><button data-base="bacalao">Bacalao</button></div>
 <div class="sauceField" id="baseRow" hidden><label for="baseWeight">Peso en crudo (g)</label><input id="baseWeight" type="number" min="1" max="2000" step="1" inputmode="numeric" required></div>
 <strong>Arroz blanco cocido</strong>
 <div class="ronerPills" role="group" aria-label="Arroz cocido por ración"><button data-rice="0">Sin arroz</button><button data-rice="125">1 vasito <span>125 g</span></button><button data-rice="250">2 vasitos <span>250 g</span></button></div>
 <strong id="mixTitle"></strong><div id="macros" aria-live="polite"></div><button class="btn dark" id="saveSauce">${ico('day')} Añadir a Mi día</button></div>
 <div class="chill"><h3>${r.mode==='fresh'?ico('clock')+' Al momento':ico('ice')+' Del congelador al plato'}</h3>
 <p>${r.freeze}</p>

 <div class="sauceField"><label for="sauceWeight">Peso final de la salsa (g)</label><input type="number" id="sauceWeight" inputmode="decimal" min="0.1" max="50000" step="any" placeholder="Opcional"></div>
 <output id="sauceYield" for="sauceWeight"></output>
 <h4>${r.mode==='fresh'?'Cómo servirla':'Cómo recalentarla'}</h4><p>${r.finish}</p>
 <div class="ronerLinks"><a href="https://globalsupport.vorwerk.com/hc/es/articles/5615387394460-Lo-que-hay-que-saber-sobre-el-uso-del-cubilete-TM6" target="_blank" rel="noopener">Uso del cubilete · Vorwerk</a><a href="https://portal-public.aesan.gob.es/dam/jcr%3Aba066bf6-210a-4533-9a62-0491ae37a388/Cuadriptico_Alergias_Alimentarias_interactivo.pdf" target="_blank" rel="noopener">Alergias · AESAN</a></div>
 ${r.mode==='fresh'?'':`<div class="ronerLinks"><a href="https://www.aesan.gob.es/AECOSAN/docs/documentos/publicaciones/seguridad_alimentaria/congelar_descongelar.pdf" target="_blank" rel="noopener">Congelación · AESAN</a><a href="https://aesan.gob.es/actualidad/campanyas-seguridad-alimentaria/campania_verano" target="_blank" rel="noopener">Recalentado · AESAN</a></div>
 <div class="line"><strong>Mi congelador</strong><div class="iceBtns"><button class="btn dark" id="addice" data-addice="all"></button></div></div>
 <p class="tiny">Guarda solo la salsa. Cuando uses una ración, réstala en Mi congelador.</p>`}</div></div>`;
 let base='',rice=0,entry;
 const field=$('#baseWeight'),submit=$('#saveSauce');
 function calculate(){
   for(const b of $$('#sheet [data-base]'))b.setAttribute('aria-pressed',String(b.dataset.base===base));
   for(const b of $$('#sheet [data-rice]'))b.setAttribute('aria-pressed',String(+b.dataset.rice===rice));
   $('#baseRow').hidden=!base;
   submit.disabled=!!base&&!field.validity.valid;
   if(submit.disabled){$('#macros').textContent='Indica el peso en gramos, entre 1 y 2000.';return}
   entry=sauceServing(r,base,+field.value,rice);
   $('#macros').innerHTML=macroCells(entry.values);
   $('#mixTitle').textContent=base||rice?'Total por plato':'Solo la salsa';
 }
 for(const b of $$('#sheet [data-base]'))b.onclick=()=>{
   if(base===b.dataset.base)return;
   base=b.dataset.base;field.value=base?sauceBases[base][1]:'';calculate();
 };
 for(const b of $$('#sheet [data-rice]'))b.onclick=()=>{rice=+b.dataset.rice;calculate()};
 field.oninput=calculate;
 $('#sauceWeight').oninput=sauceYield;
 submit.onclick=()=>{
   if(submit.disabled)return;
   db.plan.push(entry);save();location.replace('#dia');notify('Una ración añadida a Mi día');
 };
 ing();calculate();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function macroCells(values){
 return values.map((x,i)=>'<div><b>'+(i?gramsText(x):x)+'</b><span>'+['kcal','Proteína','Hidratos','Grasa'][i]+'</span></div>').join('');
}
function kidsSheet(r){
 cur=r;count=db.cart[r.id]||2;garnish=0;grams=0;
 const rice=/\barroz\b/.test(r.products);
 const portion=r.base?'Solo la base · '+r.base:'Plato completo';
 $('#sheet').innerHTML=`${recipeCover(r)}<div class="inset kidsSheet">
  <div class="label">${ico('clock')} Infantil · ${r.kids==='comidas'?'Comida':'Cena'} · ${r.time} min</div>
  <h2 id="rtitle">${r.name}</h2><p>${r.desc}</p>
  <button class="jump" data-jump>${ico('ice')} ${portion}</button>
  ${typeof Hogar!=='undefined'?Hogar.tools(r):''}
  <div class="cols"><aside><h3>Ingredientes</h3>
   <div class="line"><strong>Raciones infantiles</strong><div id="portions"></div></div>
   <div class="ronerPills" role="group" aria-label="Raciones por tanda">${[2,4,8,10].map(n=>'<button data-roner-batch="'+n+'">'+n+' raciones</button>').join('')}</div>
   <ul id="foods"></ul>
   <p class="tiny">Pesos en crudo salvo indicación. Sirve según el apetito. El tiempo es para dos raciones, cocina en varias tandas si hace falta.</p>
   <p class="tiny">${r.allergens.length?'<strong>Alérgenos a revisar</strong> · '+r.allergens.join(', ')+'. ':''}Comprueba las etiquetas y posibles trazas. Usa lácteos pasteurizados.</p>
   <button class="btn dark" id="addcart" data-addcart></button>
   <details class="kidsStats"><summary>Información por ración</summary>${stats(r,false)}<p class="tiny">Estimación del plato servido. Ajusta la cantidad a su apetito.</p></details>
  </aside>
  <section><h3>Preparación</h3>${r.base?'<p class="kidsBatchTip"><strong>Si cocinas para congelar</strong> · '+r.freeze+'</p>':''}<ol>${r.steps.map(t=>'<li>'+t+'</li>').join('')}</ol>
   <h3>Truco de cocina</h3><p>${r.tip}</p>
   </section>
  </div>
  <div class="chill"><h3>${ico('ice')} ${portion}</h3>
   <h4>Para congelar</h4><p>${r.freeze}</p>
   <p class="tiny">Usa recipientes bajos, uno por ración. Enfría rápidamente. ${rice?'Si congelas arroz cocido, enfríalo y congélalo en la primera hora.':'Refrigera enseguida, siempre antes de dos horas, y congela en cuanto esté frío.'} Etiqueta con la fecha y guarda a −18 °C o menos.</p>
   <h4>El día de servir</h4><p>Descongela en la nevera. ${r.finish}</p>
   <p class="tiny">Recalienta la parte descongelada una sola vez, hasta alcanzar 75 °C en el centro. Deja templar la ración y corta los bocados antes de servir. No vuelvas a congelarla.</p>
   <div class="line"><strong>Mi congelador</strong><button class="btn dark" id="addice" data-addice="all"></button></div>
   <p class="tiny">${r.base?'Se anota solo la base. ':''}Resta las raciones en Mi congelador al consumirlas.</p>
  </div>
 </div>`;
 ing();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}

function recipe(r){
 if(r.kids){kidsSheet(r);return}
 if(r.snack){
   cur=null;
   $('#sheet').innerHTML=`${recipeCover(r)}
   <div class="inset snackInset"><div class="label">${ico('clock')} ${r.time} min · Desayuno o merienda</div>
    <h2 id="rtitle">${r.name}</h2>${allergenNotice(r)}${typeof Hogar!=='undefined'?Hogar.tools(r):''}${Planner.snackDetails(r.template)}</div>`;
   if(!dialog.open)dialog.showModal();
   dialog.scrollTop=0;return;
 }
 cur=r;count=page==='lotes'&&db.batchPlan?.list?.some(t=>t.id===r.id)?db.batchPlan.list.find(t=>t.id===r.id).n:['tandas','plan-invierno'].includes(page)?2:(db.cart[r.id]||(r.quick?1:r.cold?2:4));
 if(r.sauce){sauceSheet(r);return}
 const edit=history.state?.mealIndex;
 const menuPlate=page==='dieta'?Planner.current()[history.state?.dietSlot]:null;
 if(page==='cesta'&&history.state?.batch)count=+history.state.batch;
 if(menuPlate)count=1;
 const old=edit!=null&&page==='dia'&&db.plan[edit]?.id===r.id?db.plan[edit]:null;
 const saved=page==='compra'?db.sides[r.id]:null;
 const fromLibrary=page==='inicio'||page==='favoritas';
 const selected=old||saved||menuPlate||pairing(r,fromLibrary?criteria:{});
 garnish=sides[selected.x]?+selected.x:0;
 grams=garnish?(selected.g||selected.grams||sides[garnish][1]):0;
 recipeRef=sideReference(garnish,grams);
 const legacy=garnish&&!r.options.includes(garnish);
 const available=[...r.options,...(legacy?[garnish]:[])];
 const flexible=!r.baseCarb||legacy;
 $('#sheet').innerHTML=`${recipeCover(r)}<div class="inset">
 <div class="label">${ico(r.roner?'thermo':'pot')} ${r.roner?'Roner · ':''}${r.active} min de trabajo activo${r.stew||r.pie||r.roner?' · Sin aceite añadido':''}</div>${r.recent?"":locality(r)}<h2 id="rtitle">${r.name}</h2>${allergenNotice(r)}<p>${r.desc}</p>
 ${r.roner?'<div class="ronerFacts">'+ico('thermo')+'65 °C · 90 min de baño · Máx. 3 cm</div>':''}<div id="servingStats"></div>
 <p class="tiny" id="servingCaption"></p>
 ${r.mode==='fresh'?'':`<button class="jump" data-jump>${ico(r.cold?'fridge':r.parts?'split':'ice')} ${storageTitle[r.mode]}</button>`}
 ${storageNote(r,true)}

 ${typeof Hogar!=='undefined'?Hogar.tools(r):''}<div class="goRecipe"><button data-recipe-part="aside">Ingredientes</button><button data-recipe-part="section">Preparación</button><button data-recipe-part="diet">Mi dieta</button></div>
 <div class="build"><div class="line"><h3>Tu plato</h3><span class="tiny">Por ración</span></div>
 <p>${plateIntro(r)}</p>
 ${r.roner?'<div class="ronerPills" role="group" aria-label="Arroz blanco cocido por ración"><button data-roner-portion="125">1 vasito · 125 g</button><button data-roner-portion="250">2 vasitos · 250 g</button></div>':''}
 ${menuPlate?.items?.length||Object.keys(menuPlate?.changes||{}).length||page==='cesta'?'<p class="tiny">Ficha de la receta base. Consulta los cambios de productos y extras en Mi dieta.</p>':''}
 ${legacy?'<p class="legacySide">Conservamos la guarnición que guardaste antes. Elige «Sin guarnición extra» para retirarla de esta ración.</p>':''}
 <div class="line gauge" ${flexible?'':'hidden'}><label>Guarnición opcional<select id="selection">${sideSelect(available,garnish)}</select></label>
 <div id="portion-extra" ${garnish?'':'hidden'}><label for="grams">Gramos por persona</label><div class="stepper"><button data-grams="-5" aria-label="Restar cinco gramos">${ico('minus')}</button><input id="grams" type="number" step="0.5" min="1" max="500" inputmode="decimal" value="${grams||50}"><button data-grams="5" aria-label="Sumar cinco gramos">${ico('plus')}</button></div></div></div>
 <div id="macros" aria-live="polite"></div><p class="tiny" id="extra"></p>
 <div id="targetBand"></div><div class="dayactions"><button class="btn fit" data-fit></button><button class="btn dark" data-plan>${ico('day')} Añadir a mi día</button></div></div>
 <div class="planFromCard"><span><strong>${ico('day')} Mi dieta · ${Planner.activeDay()}</strong><small>Revisa la receta base y los ajustes del menú antes de confirmar.</small></span><div><button class="btn" data-ui="useLunch" data-v="${r.id}">Comida</button><button class="btn" data-ui="useDinner" data-v="${r.id}">Cena</button></div></div>
 <div class="cols"><aside><h3>Ingredientes</h3><div class="line"><strong>Raciones</strong><div id="portions"></div></div>
 ${r.roner?`<div class="ronerPills" role="group" aria-label="Raciones por tanda">${[4,8,10].map(n=>'<button data-roner-batch="'+n+'">'+n+' raciones</button>').join('')}</div>`:''}
 <ul id="foods"></ul><p class="tiny">${r.storeReady?'Toca la cámara para ver el producto de Mercadona y su aporte para las raciones elegidas.':'Algunos ingredientes no tienen una referencia de Mercadona confirmada. Pulsa su icono para consultar la estimación.'}</p><p class="tiny">Prueba antes de añadir sal. Pesos en crudo salvo indicación. Ajusta el tamaño del recipiente y cocina por tandas si hace falta.</p><button class="btn dark" id="addcart" data-addcart></button></aside>
 <section><h3>Preparación</h3><ol>${r.steps.map(t=>'<li>'+t+'</li>').join('')}</ol><h3>Idea para servir</h3><p>${r.side}</p><p class="tiny">${r.baseCarb?'Los acompañamientos sugeridos fuera de la receta no se suman al cálculo.':'La idea para servir es opcional. Solo se suma la guarnición elegida en Tu plato.'}</p></section></div>
 ${r.mode==='fresh'?'':`<div class="chill"><h3>${ico(r.cold?'fridge':r.parts?'split':'ice')} ${r.cold?'De la nevera al plato':r.parts?'Qué congelar y qué dejar aparte':'Del congelador al plato'}</h3>
 <h4>${r.cold?'Guarda en frío':'Al congelar'}</h4><p>${r.freeze}</p>
 ${r.mode==='full'&&r.products.includes('garbanzos cocidos')?'<p><strong>Textura de los garbanzos.</strong> Congélalos cubiertos de caldo o salsa. Pueden ablandarse un poco, así que procura que sigan enteros al terminar el guiso.</p>':''}
 ${r.pie&&r.products.includes('boniato')?'<p><strong>Truco para el boniato.</strong> El puré de boniato asado suele quedar cremoso al descongelarse. Déjalo espeso al montar las capas y destapa el pastel los últimos minutos del recalentado.</p>':''}
 ${r.roner?'':`<p>${r.cold?'Guarda en la nevera a 4 °C o menos cuanto antes, siempre antes de dos horas. Para estas recetas, prepara solo lo que vayas a consumir en 24 horas.':'Refrigera la parte cocinada en recipientes poco profundos cuanto antes, siempre antes de dos horas. Una vez fría, tapa, etiqueta y congela a −18 °C o menos.'}</p>`}
 <h4>${r.cold?'Al servir':'Al descongelar'}</h4>
 ${r.cold||r.roner?'':'<p>Pasa una ración del congelador a la nevera la víspera. Espera a que se descongele por completo.</p>'}
 <p>${r.finish}</p>${r.roner?ronerSources:`<p class="tiny">${r.cold?'Si recalientas, hazlo una sola vez, hasta 75 °C en el centro. Mantén fríos los ingredientes que se sirven en frío.':'Recalienta una sola vez, hasta alcanzar 75 °C en el centro.'+(r.parts&&!r.pie?' Añade después los ingredientes reservados.':'')}</p>`}
 <div ${r.cold?'hidden':''}><div class="line"><strong>Mi congelador</strong><div class="iceBtns"><button class="btn dark" id="addice" data-addice="all"></button></div></div><p class="tiny">Puedes ajustar el número de raciones en Mi congelador.</p></div></div>`}</div>`;
 if(old){const pb=$('[data-plan]');pb.removeAttribute('data-plan');pb.dataset.pending=edit;pb.innerHTML=ico('check')+'Actualizar mi día'}
 ing();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
 $('#selection').onchange=e=>{
   garnish=+e.target.value;
   grams=servingSide(recipeRef?.x,recipeRef?.g,garnish);
   recipeRef??=sideReference(garnish,grams);
   $('#portion-extra').hidden=!garnish;$('#grams').value=grams||50;ing();
 };
 $('#grams').oninput=e=>{if(e.target.value&&e.target.validity.valid){grams=+e.target.value;recipeRef=sideReference(garnish,grams);ing()}};
 $('#grams').onchange=e=>{e.target.value=grams};
}
function closeR(){if(history.state?.viaRecipe){history.back()}else{location.replace('#'+page)}}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#receta-"]');
 if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;
 e.preventDefault();history.pushState({viaRecipe:true,mealIndex:a.dataset.index,dietSlot:a.dataset.dietSlot,batch:a.dataset.batch},'',a.hash);route();
});
dialog.oncancel=e=>{e.preventDefault();closeR()};dialog.onclick=e=>{if(e.target===dialog)closeR()};
let garnish=0,grams=0,recipeRef=null;
function total(){
 const v=portion(cur,garnish,grams),buy=garnish&&sidePurchase(garnish,grams*count);
 $('#servingStats').innerHTML=stats({...cur,kcal:v[0],protein:v[1]});
 $('#servingCaption').textContent=(cur.roner?'Tiempo estimado para 4 raciones, sin contar el enfriado. ':cur.quick?'Tiempo para 1 ración. ':'Tiempo para 4 raciones. ')+'Por persona, '+v[2]+' g de hidratos y '+gramsText(v[3])+' de grasa'+(garnish?' con '+qty(grams,'g')+' de '+shortSides[garnish]+'.':cur.baseCarb?'. '+fixedText(cur)+'.':' sin guarnición extra.');
 $('#macros').innerHTML=macroCells(v);
 const a=Math.round(grams*sides[garnish][2]/100),c=Math.round(grams*sides[garnish][4]/100);
 const avg=average();
 $('#targetBand').innerHTML='<b>Referencia para '+db.meals+' comidas</b><span>'+brief(avg)+'</span>'+fatPreview(v[3]);
 const target=fit();
 const button=$('[data-fit]');
 if(target.g)$('#targetBand').insertAdjacentHTML('beforeend','<small>La cantidad sugerida acerca el plato a tu media de '+avg[2]+' g de hidratos, con un límite para cada guarnición. Puedes cambiarla.</small>');
 button.disabled=garnish===target.x&&grams===target.g;
 button.innerHTML=(button.disabled?ico('check'):'')+(button.disabled?'Ya incluido ·':'Usar')+' '+target.g+' g de '+shortSides[target.x]+(button.disabled?'':'');
 button.hidden=!target.g;
 $('#extra').textContent=(garnish?'La guarnición suma unas '+a+' kcal y '+c+' g de hidratos. '+sideHint(garnish,grams)+' Para la compra se añadirán '+qty(buy.g,'g')+' de '+buy.name+'.':cur.baseCarb?fixedText(cur)+'. Los valores corresponden a una ración del plato completo.':'Valores de la receta sin extras. Elige una guarnición para ver el total.');
 if(garnish)$('#extra').insertAdjacentHTML('afterbegin',ProductCard.button(referenceFor(shortSides[garnish]),grams));
}
function act(d,b){
 if('fromprep'in d){for(const i of (page==='plan-invierno'?winterPlan:[21,31,49]))db.cart[i]=Math.max(2,db.cart[i]||0);save();location.hash='compra'}
 if('filters'in d)openFilters(d.filters,b);
 if('back'in d)closeR();
 if(d.recipePart){
   const el=$(d.recipePart==='diet'?'#sheet .planFromCard':'#sheet .cols>'+d.recipePart);
   if(el)dialog.scrollTop+=el.getBoundingClientRect().top-dialog.getBoundingClientRect().top-68;
 }
 if('fit'in d){const t=fit();if(!t.g)return;garnish=t.x;grams=t.g;$('#selection').value=garnish;$('#portion-extra').hidden=false;recipeRef=sideReference(garnish,grams);$('#grams').value=grams;ing()}
 if('plan'in d){db.plan.push({id:cur.id,x:garnish,g:grams,values:portion(cur,garnish,grams)});save();location.replace('#dia');notify('Una ración añadida al día')}
 if('drop'in d){db.plan.splice(+d.drop,1);save();dayView()}
 if('demo'in d&&db.plan.length===0){for(let [id,x] of [[10,3],[11,2]]){const {g}=fit(by(id),x);db.plan.push({id,x:g?x:0,g,values:portion(by(id),x,g)})}save();dayView()}
 if('pending'in d){db.plan[+d.pending]={id:cur.id,x:garnish,g:grams,values:portion(cur,garnish,grams)};save();location.replace('#dia')}
 if('jump'in d)dialog.scrollTop+=$('#sheet .chill').getBoundingClientRect().top-dialog.getBoundingClientRect().top-64;
 if(d.ronerBatch&&(cur?.roner||cur?.sauce||cur?.kids)){count=Number(d.ronerBatch);ing()}
 if(d.ronerPortion&&cur?.roner){
   garnish=10;grams=Number(d.ronerPortion);recipeRef=sideReference(garnish,grams);
   $('#selection').value=garnish;$('#portion-extra').hidden=false;$('#grams').value=grams;ing();
 }
 if(d.count){count=Math.max(1,Math.min(12,count+Number(d.count)));ing();$('#portions [data-count="'+d.count+'"]')?.focus({preventScroll:true})}
 if(d.grams){grams=Math.max(1,Math.min(500,grams+Number(d.grams)));recipeRef=sideReference(garnish,grams);$('#grams').value=grams;ing()}
 if('addcart'in d){
   db.cart[cur.id]=count;db.sides[cur.id]={x:garnish,grams};save();location.replace('#compra');
 }
 if('addice'in d&&cur&&!cur.cold&&cur.mode!=='fresh'){db.ice.push({id:cur.id,n:count,date:Date.now()});save();location.replace('#congelador');notify('Raciones guardadas')}
 if(d.change!==undefined){let i=+d.i;db.ice[i].n+=Number(d.change);if(db.ice[i].n<=0)db.ice.splice(i,1);save();dashboard()}
 if(d.remove){delete db.cart[d.remove];delete db.sides[d.remove];save();dashboard()}
 if(d.cartchange){db.cart[d.id]=Math.max(1,Math.min(12,db.cart[d.id]+Number(d.cartchange)));save();dashboard()}
 if('uncheck'in d){db.checked=[];save();dashboard()}
 if('copy'in d)copyList(b);
}
function getFoods(){
 const foods=new Map();
 function add(k,q,u){if(k==='agua')return;let item=foods.get(k)||{q:0,u};item.q+=q;foods.set(k,item)}
 for(const [id,n] of Object.entries(db.cart)){
   for(const [q,u,k] of by(+id).ingredients)add(k,q*n/4,u);
   const side=db.sides[id];
   if(side?.x){
     const purchase=sidePurchase(side.x,side.grams*n);
     add(purchase.name,purchase.g,'g');
   }
 }
 const needs=Array.from(foods,([name,{q,u}])=>({name,q,unit:u,code:referenceFor(name)?.unit===u?referenceFor(name).code:null}));
 return Agenda.balance(needs).map(({name,q,unit})=>[name,{q,u:unit}]).sort(([a],[b])=>a.localeCompare(b,'es'));
}
async function copyList(b){
 const s=getFoods().filter(([k,{q}])=>!db.checked.includes(k+q)).map(([k,{u,q}])=>qty(q,u)+' · '+k).join('\n');
 if(!s){notify('Ya has marcado toda la lista');return}
 try{await navigator.clipboard.writeText(s);notify('Lista copiada')}
 catch{const t=$('#cliptext');t.hidden=false;t.value=s;t.select();notify('Selecciona el texto y cópialo')}
}
function guide(){
 personal.innerHTML=`<h2>Del congelador al plato</h2><p class="intro">Fíjate en el método que indica cada tarjeta antes de preparar una tanda. Así podrás variar las comidas sin volver a cocinar la base.</p>
 <img class="smallpic" src="img/0.webp" alt="Tres raciones de guisos en recipientes de cristal">
 <div class="advice"><h3>¿Tres días en la nevera?</h3><p>Cuenta desde que terminas de cocinar. Si cocinas el lunes a mediodía, el miércoles a mediodía habrán pasado 48 horas. Para sobras cocinadas, esta guía utiliza un máximo de dos días si se han enfriado rápido y se mantienen a 4 °C o menos. Si vas a comer la última ración al tercer día, congélala el mismo día que cocines. Para los platos marcados «Nevera», el bacalao y el arroz, usamos 24 horas como margen prudente. Respeta cualquier plazo más corto del envase.</p><h3>Qué puedes congelar</h3><p>En las recetas «100 % congelable» se guarda el plato entero. La guarnición opcional se prepara aparte. En las recetas «Por partes», congela lo que indica la tarjeta y termina el plato al servir. A veces basta con añadir unas hierbas frescas. Las de nevera están pensadas para 24 horas por su textura y sus ingredientes. Reparte la salsa para que cubra la carne. Las lentejas y las alubias tienden a espesar y puedes aligerarlas con agua al recalentarlas. La calabaza y la berenjena quedarán más blandas. Si la leche de coco se separa, remueve a fuego suave.</p>
 <h3>¿Cómo queda al descongelar?</h3>
 <p><strong>Boniato.</strong> En puré suele conservar bien la textura. Ásalo, machácalo sin añadir agua y cubre la carne. Congela el pastel horneado por raciones. Al recalentarlo, destápalo al final para recuperar el dorado. En dados quedará más blando.</p>
 <p><strong>Patata.</strong> El puré se puede congelar, aunque a veces suelta agua o queda algo granulado. Escurre bien las patatas y pásalas por el pasapurés. Prueba con una porción antes de congelar toda la fuente. Si el puré va aparte, caliéntalo removiendo y añade un poco de leche solo si queda seco.</p>
 <p><strong>Garbanzos.</strong> Congélalos cocidos y tiernos, antes de que se deshagan, cubiertos con caldo o salsa. Suelen quedar bien en guisos, aunque pueden ablandarse un poco. Si el caldo se ha espesado, añade un chorrito de agua al recalentar.</p>
 <h3>Guisar sin aceite añadido</h3><p>Elige caldo desgrasado y bajo en sal. Para ablandar la cebolla, cuécela tapada con un poco del caldo de la receta. Si se seca, incorpora un poco más. Tritura parte de la verdura o de las legumbres para dar cuerpo a la salsa. Ajusta la sal al final, cuando el caldo haya reducido.</p><h3>Qué dejar para el día de comer</h3><p>Sirve la pasta recién cocida, la patata al microondas y los ingredientes crujientes aparte. Si el guiso lleva una hierba o un toque de limón para el final, añádelo tras calentar. En cada receta encontrarás el detalle.</p>
 <h3>Cómo organizar las raciones</h3><p>Cocina bien el pollo y el pavo hasta alcanzar 75 °C en el centro. Divide la comida en recipientes poco profundos, refrigera enseguida y siempre antes de dos horas. Con el guiso ya frío, cierra, etiqueta con el nombre y la fecha y congela a −18 °C o menos. Consume primero las tandas más antiguas.</p>
 <h3>Guisos de pescado</h3><p>Si usas pescado congelado, descongélalo en la nevera, escúrrelo y pésalo sin hielo ni espinas. Cocina el pescado completamente antes de congelarlo de nuevo dentro del guiso. Reparte el pescado bajo su salsa para protegerlo del aire.</p>
 <h3>Pasteles de carne</h3><p>Si buscas una cobertura cremosa, congela el pastel de boniato ya montado. En los de patata te recomendamos preparar el puré el mismo día que vayas a comerlos. El resto también se pueden congelar horneados y en porciones. Para recalentarlos, pasa la ración descongelada a una fuente apta para horno. Si tapas el pastel durante los primeros minutos conservará mejor su jugo.</p>
 <h3>Ensaladillas y tortillas</h3><p>Prepara solo lo que vayas a comer hoy y en las siguientes 24 horas. Mantén la ensaladilla fría, reserva la mayonesa comercial para el final y cuaja del todo el huevo de la tortilla. La patata cocida puede quedar harinosa al descongelarse.</p><h3>La noche anterior</h3><p>Descongela una ración en la nevera, nunca en la encimera. Si usas la función de descongelación del microondas, recalienta de inmediato. Remueve, comprueba que todo el plato alcance 75 °C y sírvelo. Recalienta una sola vez. Los minutos de cada ficha se refieren a una ración descongelada y pueden variar.</p>
 <h3>Si también congelas arroz</h3><p>Enfríalo rápido en pequeñas porciones y congélalo aparte dentro de la primera hora. Si lo refrigeras, úsalo en 24 horas. Descongélalo en la nevera, recalienta una sola vez hasta que esté bien caliente en todo el plato y consúmelo de inmediato.</p>
 <h3>Los hidratos de tu plato</h3><p>La lenteja, el garbanzo y la alubia aportan hidratos además de proteína. Elige el acompañamiento según tus preferencias y el resto de tus comidas. Puedes añadir, por ejemplo, arroz integral al pollo y servir las lentejas con pimientos asados.</p>
 <h3>La grasa por ración</h3><p>Los guisos se hacen sin aceite añadido. La carne, los frutos secos y otros ingredientes ya aportan grasa. Los filtros cuentan los gramos estimados por persona, incluida la guarnición elegida si es compatible. Al elegir una guarnición, la ficha te muestra cómo quedaría el total de grasa de Mi día. La media por comida es orientativa.</p><h3>Cómo se calculan los valores</h3><p>Sumamos los ingredientes de la olla y dividimos entre las raciones. Para repartirlas por igual, pesa el guiso sin el recipiente y divide el peso entre el número de táperes. En el recetario puedes ordenar por más o menos hidratos, o por cercanía a tu media. Elige un extra y compara los platos por ración. Los pasteles, pizzas, bocadillos y demás platos que se sirven tal cual mantienen sus valores. El cálculo usa el peso del arroz cocido, la patata cruda y la pasta seca. Las cifras son orientativas y dependen de la marca y del corte de carne. Los hidratos se indican sin fibra. Los tiempos se estiman para cuatro raciones. Si la receta lleva vino, cerveza o sidra, el cálculo incluye la cantidad inicial de la bebida.</p>
 <h3>Referencias</h3><p><a href="https://nchfp.uga.edu/how/freeze/vegetable/freezing-sweet-potatoes/" target="_blank" rel="noopener">Universidad de Georgia, congelar boniato</a> · <a href="https://www.ndsu.edu/agriculture/extension/publications/pulse-healthful-eating-making-freezer-meals-lentils-chickpeas-and-split-peas" target="_blank" rel="noopener">Universidad Estatal de Dakota del Norte, legumbres</a> · <a href="https://www.bbcgoodfood.com/recipes/best-ever-creamy-mashed-potatoes" target="_blank" rel="noopener">Good Food, puré de patata</a> · <a href="https://www.aesan.gob.es/AECOSAN/docs/documentos/publicaciones/seguridad_alimentaria/congelar_descongelar.pdf" target="_blank" rel="noopener">AESAN, congelar y descongelar en casa</a> · <a href="https://nchfp.uga.edu/how/freeze/thawing-and-preparing-foods-for-serving/" target="_blank" rel="noopener">Universidad de Georgia, recalentado de platos preparados</a> · <a href="https://www.comunidad.madrid/salud/precauciones-tortillas" target="_blank" rel="noopener">Comunidad de Madrid, tortillas</a> · <a href="https://www.comunidad.madrid/salud/aprovechar-restos-comidas" target="_blank" rel="noopener">Comunidad de Madrid, conservación de sobras</a> · <a href="https://www.aesan.gob.es/es/seguridad-alimentaria/higiene-alimentos" target="_blank" rel="noopener">AESAN, higiene alimentaria</a> · <a href="https://www.food.gov.uk/safety-hygiene/home-food-fact-checker" target="_blank" rel="noopener">Food Standards Agency, arroz</a> · <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener">USDA FoodData Central, composición de alimentos</a> · <a href="https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet" target="_blank" rel="noopener">OMS, alimentación saludable</a></p></div>
 <a href="#inicio" class="btn dark plain">Volver a las recetas</a>`;
}
const guideBox=()=>`<div class="guide"><img src="img/0.webp" alt="Tres guisos en táperes"><div><h3>Congela con la salsa</h3><p>Guarda la carne cubierta de jugo y prepara la pasta o la patata en trozos el día que te la comas.</p><a href="#guia" class="btn">${ico('ice')} Guía de congelación</a></div></div>`;
function dashboard(){
 personal.classList.toggle('homeWide',['hoy','lotes','copias','despensa','historial'].includes(page));
 personal.classList.toggle('dietWide',['dieta','productos','cesta'].includes(page));
 if(personal.classList.contains('homeWide')){Hogar.view();return}
 if(['dieta','productos','cesta'].includes(page)){Planner.view();return}
 if(page==='plan-invierno'){winterPrep();return}
 if(page==='tandas'){prepView();return}
 if(page==='dia'){dayView();return}
 if(page==='guia'){guide();return}
 const frozen=page==='congelador',items=frozen?db.ice:Object.entries(db.cart).map(([id,n])=>({id:+id,n}));
 const n=items.reduce((s,a)=>s+a.n,0);
 personal.innerHTML=`<div class="line"><h2>${frozen?'Mi congelador':'Lista de la compra'}</h2>${n?'<span class="batch">'+n+(n===1?' ración':' raciones')+'</span>':''}</div>`;
 if(typeof Hogar!=='undefined')personal.innerHTML+=Hogar.links(frozen);
 if(!frozen)personal.innerHTML+='<div class="pCross"><span>¿Vas a cocinar el menú de Mi dieta?</span><a class="btn" href="#cesta">'+ico('basket')+'Compra del menú</a></div>';
 if(items.length){
 personal.innerHTML+='<p class="intro">'+(frozen?'Las tandas más antiguas aparecen primero. Confirma los platos en Hoy. Para las salsas y los platos infantiles, descuenta cada ración aquí con el botón de restar.':'Ajusta las raciones de cada receta. Los ingredientes comunes se suman automáticamente.')+'</p>';
 personal.innerHTML+=items.map(({id,n,date,previous},i)=>`<div class="row"><a href="#receta-${id}"><img src="img/${id}.webp" alt=""><div>${by(id).kids?'Infantil · ':by(id).sauce?'Salsa · ':''}${by(id).name}${previous?'<small class="part-tag">Tanda anterior · La receta ha cambiado. Revisa la etiqueta del táper.</small>':by(id).parts?'<small class="part-tag">'+(frozen?'Congelado · '+porPartes[id][0]+'<br>':'')+'Al servir, '+whenServing(id)+'</small>':frozen&&by(id).kids?'<small class="part-tag">Plato completo</small>':''}${!date&&db.sides[id]?.x?'<small>'+sides[db.sides[id].x][0]+' · '+db.sides[id].grams+' g por ración</small>':''}</div></a>${date?'<span>'+new Date(date).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'})+'</span>':''}${frozen?stepper(n,'change',99,0).replaceAll('data-change','data-i="'+i+'" data-change'):stepper(n,'cartchange').replaceAll('data-cartchange','data-id="'+id+'" data-cartchange')+'<button class="round" data-remove="'+id+'" aria-label="Quitar de la compra">'+ico('close')+'</button>'}</div>`).join('');
 }else personal.innerHTML+=empty(frozen?'ice':'basket',frozen?'Tu congelador está vacío':'Aún no tienes ingredientes',frozen?'Abre una receta y anota las raciones al final de la ficha.':'Elige una receta, ajusta las raciones y añade sus ingredientes.');
 if(frozen)personal.innerHTML+='<a href="#tandas" class="btn plain">Organizar tres días</a>'+guideBox();
 if(!frozen&&items.length){
 const foods=getFoods();
 personal.innerHTML+='<div class="line subhead"><h3>Ingredientes</h3><button data-copy class="btn">'+ico('copy')+'Copiar pendientes</button></div><textarea hidden readonly id="cliptext" aria-label="Lista para copiar"></textarea><ul class="pantry">'+foods.map(([k,{q,u}],i)=> '<li>'+ProductCard.button(referenceFor(k),q)+'<label><input type="checkbox" data-food="'+i+'" '+(db.checked.includes(k+q)?'checked':'')+'><span>'+k+'</span><b>'+qty(q,u)+'</b></label></li>').join('')+'</ul><div class="line"><button class="mini" data-uncheck>Desmarcar todo</button><a class="btn" href="#inicio">'+ico('plus')+'Añadir receta</a></div>';
 $$('[data-food]').forEach(x=>x.onchange=()=>{let [k,{q}]=foods[+x.dataset.food];db.checked=db.checked.filter(v=>v!==k+q);if(x.checked)db.checked.push(k+q);save()});
 }
 personal.innerHTML+='<p class="saving">Tus datos se guardan en este navegador y dispositivo.</p>';
}

const names=['Energía','Proteína','Hidratos','Grasa'];
const preferred=[0, 2, 1, 2, 2, 2, 3, 7, 2, 4, 3, 2, 2, 4, 3, 1, 4, 2, 6, 2, 2, 2, 6, 2, 6, 2, 3, 6, 2, 6, 7, 6, 6, 6, 6, 6, 6, 4, 4, 4, 6, 6, 3, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 2, 2, 2, 2, 6, 6];
Object.assign(preferred,{73:1,74:2,75:1,76:2,77:6,78:3,79:1,80:1,81:2,82:1,83:6,84:2,85:1,86:4,87:6,88:1,89:6,90:1,91:6,92:6,93:1,94:6,95:6,96:7,97:1,98:6,99:1,100:1,101:2,102:1,103:6,104:1,105:6,106:6,107:1,108:1,109:1,110:6,111:1,112:4,113:6,114:6,115:1,116:6,117:6,118:6,119:6,120:6});
for(const r of recipes)if(r.world||r.pie||(r.stew&&r.id>=233)){
 const tip=norm(r.side);
 preferred[r.id]=tip.includes('arroz integral')?1:tip.includes('arroz')?2:tip.includes('tortilla')?7:tip.includes('macarrones')?3:/\bpan\b|\btostadas?\b/.test(tip)?6:2;
}
for(const r of recipes){
 if(preferred[r.id]===2)preferred[r.id]=8;
 if(r.roner)preferred[r.id]=10;
 if(!r.options.length)preferred[r.id]=0;
 else if(!r.options.includes(preferred[r.id]))preferred[r.id]=r.options[0];
}
preferred[9]=6;
function portion(r,x,g){if(!sides[x]||!x){x=0;g=0}return r.macro.map((m,i)=>(i===3?dec:Math.round)(m+g*sides[x][i+2]/100))}
function plannedFat(skip=-1){
 return dec(db.plan.reduce((sum,entry,index)=>{
  if(index===skip)return sum;
  const vals=entry.id?portion(by(entry.id),entry.x||0,entry.g||0):entry.values;
  return sum+vals[3];
 },0));
}
function fatPreview(fat){
 const editing=page==='dia'&&history.state?.mealIndex!=null?Number(history.state.mealIndex):-1;
 const current=plannedFat(editing),goal=db.goal[3],newTotal=dec(current+fat),left=dec(goal-newTotal);
 const summary=left<0?'Superarías tu objetivo en '+gramsText(-left)+'.':left>0?'Quedarían '+gramsText(left)+' para el resto del día.':'Llegarías a tu objetivo de hoy.';
 return `<div class="fatPreview"><strong>Grasa prevista en Mi día</strong><span>${gramsText(newTotal)} de ${gramsText(goal)}</span><progress aria-label="Grasa diaria con este plato" value="${Math.min(newTotal,goal)}" max="${goal}"></progress><small>${gramsText(current)} de otras comidas + ${gramsText(fat)} de esta ración. ${summary}</small></div>`;
}
function average(){return db.goal.map(x=>Math.round(x/db.meals))}
function brief(v){return v[0]+' kcal · '+v[1]+' g de proteína · '+v[2]+' g de hidratos · '+gramsText(v[3])+' de grasa'}
function fit(r=cur,x=garnish||preferred[r.id]||6){
 if(!r.options.length||!r.options.includes(x)||!sides[x])return {x:0,g:0};
 if(r===cur&&!garnish&&(r.beans||[80,97,99,105,170,182,206,208,209,271,309].includes(r.id))&&![26,149].includes(r.id))return {x:0,g:0};
 const missing=Math.max(0,db.goal[2]/db.meals-r.macro[2]);
 const options=Bread.automatic(sideBread(x));
 if(options.length)return {x,g:missing?Bread.closest(options,missing*100/sides[x][4]):0};
 const cap=ricePack(x)*2||({veg:300,tubers:250,bread:100,rice:x===8?90:250}[sideTypes[x]]??(x===4?350:x===3?110:100));
 return {x,g:wholeRice(x,Math.min(cap,Math.round(missing*20/sides[x][4])*5))};
}
function dayView(){
 for(const entry of db.plan)if(entry.id&&by(entry.id))entry.values=portion(by(entry.id),entry.x||0,entry.g||0);
 const sums=names.map((_,i)=>dec(db.plan.reduce((n,a)=>n+a.values[i],0)));
 const fmt=n=>n.toLocaleString('es-ES',{useGrouping:'always'});
 const fields=(v,slug)=>names.map((n,i)=>'<label>'+n+(i?' (g)':' (kcal)')+'<input autocomplete="off" type="number" step="1" min="'+(slug==='goal'?1:0)+'" max="20000" required name="v'+i+'" value="'+(v[i]??'')+'" inputmode="numeric"></label>').join('');
 personal.innerHTML=`
 ${Planner.tabs()}<div class="line"><h2>Mi día</h2><button class="btn" data-settings>${ico('sort')} Objetivos</button></div>
 <p class="intro">Combina una ración de cada receta que elijas con el resto de tus comidas. Este menú se guarda hasta que lo cambies.</p>
 <form hidden class="edit" id="goals"><h3>Objetivos diarios</h3><div class="fields">${fields(db.goal,'goal')}</div><div class="line"><label>Comidas al día <select name="meals">${[2,3,4,5,6].map(n=>'<option '+(db.meals===n?'selected':'')+'>'+n+'</option>').join('')}</select></label><button class="btn dark" type="submit">Guardar objetivos</button></div></form>
 <div class="balance"><h3>Tu menú y tu objetivo</h3><div class="meters">${sums.map((n,i)=>{
 const unit=i?' g':' kcal',delta=dec(db.goal[i]-n);
 return '<div><span>'+names[i]+'</span><div><b>'+fmt(n)+'</b> / '+fmt(db.goal[i])+unit+'</div><progress aria-label="'+names[i]+'" max="'+db.goal[i]+'" value="'+Math.min(db.goal[i],n)+'"></progress><small>'+(delta===0?'Objetivo alcanzado':fmt(Math.abs(delta))+unit+(delta<0?' por encima':' por cubrir'))+'</small></div>';
 }).join('')}</div>
 <div class="ref"><b>Media si repartes el día en ${db.meals} comidas</b><p>${brief(average())}</p><small>Es una referencia flexible. Puedes repartirlo de otra manera.</small></div></div>
 <div class="line subhead pManual"><h3>Comidas previstas</h3><a class="btn" href="#productos">${ico('plus')} Producto</a><a class="btn" href="#inicio">Receta</a></div>
 ${db.plan.map(({id,x,g,values,title,picture},i)=>`<div class="row planrow">${id?`<a href="#receta-${id}" data-index="${i}"><img src="img/${id}.webp" alt=""><div>${by(id).name}<small>${x?'Con '+g+' g de '+shortSides[x]:'Sin guarnición extra'}</small><small>${brief(values)}</small></div></a>`:`<div class="manual">${Number.isInteger(picture)?`<img src="img/${picture}.webp" alt="">`:''}<div><b>${Planner.escape(title)}</b><small>${brief(values)}</small></div></div>`}<button class="round" data-drop="${i}" aria-label="Quitar comida ${i+1}">${ico('close')}</button></div>`).join('')||
 '<div class="demo"><div><b>¿Por dónde empezar?</b><p>Prueba un día con boloñesa de pollo y pasta, y estofado de pavo con arroz. Puedes ajustar la guarnición al abrir cada plato.</p></div><button class="btn" data-demo>Probar ejemplo</button></div>'}
 <details class="edit manualadd"><summary>Añadir otra comida a mano</summary>
 <form id="other"><label>Comida<select name="title"><option>Desayuno</option><option>Media mañana</option><option>Comida</option><option>Merienda</option><option>Cena</option><option>Otro alimento</option></select></label><div class="fields">${fields([],'manual')}</div><button class="btn dark">Añadir al día</button></form></details>
 <p class="saving">Los valores son aproximados. El ajuste automático de la guarnición busca acercarte a la media de hidratos por comida, en saltos de 5 g. El máximo sugerido es de 90 g de arroz seco, 250 g de arroz cocido, 350 g de patata cruda, 110 g de pasta seca o 100 g de pan o tortillas. Puedes ajustar la cantidad a mano. Revisa también los demás nutrientes. El registro del día y el congelador funcionan por separado.</p><p class="saving">Tu menú y tus ajustes se guardan en este navegador.</p>`;
 $('[data-settings]').onclick=()=>{$('#goals').hidden=!$('#goals').hidden};
 const vals=f=>names.map((_,i)=>Number(f.get('v'+i)));
 $('#goals').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);db.meals=Number(f.get('meals'));db.goal=vals(f);save();dayView();notify('Objetivos guardados')};
 $('#other').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);const title=String(f.get('title')).replace(/[^a-záéíóúñ ]/gi,'');db.plan.push({title,values:vals(f)});save();dayView();notify('Comida añadida')};
}
function plateIntro(r){
 if(r.kids)return r.base?'Congela solo la base · '+r.base+'. '+r.finish:'Puedes congelar el plato completo en raciones infantiles.';
 if(r.roner)return 'Cada bolsa lleva 180 g de pechuga en crudo. La salsa ya cuenta en los macros. Añade arroz blanco en vasitos o elige otra guarnición.';
 if(r.quick)return r.quick+' · '+(r.mode==='full'?'Puedes congelar el plato entero.':'Prepara y sirve al momento.');
 if(isSandwich(r))return 'El cálculo incluye el pan y el relleno.';
 if(r.id===10||r.id===26)return 'Congela la salsa sola. Añade la pasta al servir y selecciona su peso en seco para incluirla en el cálculo.';
 if([22,25,30,58].includes(r.id))return 'El cálculo incluye el toque final que añades al servir.';
 if(r.id>=67&&r.id<=72)return 'Congela únicamente la carne cocinada. Prepara la base y el aliño al servir. Los ingredientes de la ensalada ya cuentan en el cálculo.';
 if(r.parts&&!r.pie)return (r.id>=65?'La pasta ya se incluye en el cálculo. Congela solo la salsa y cuece la pasta aparte.':'El pan o la tortilla ya están incluidos en el cálculo. Congela el relleno y monta el plato al servir.');
 if(r.cold)return 'Para cuidar la textura, guarda solo lo que vayas a tomar en las próximas 24 horas. Puedes ajustar las raciones en Ingredientes.';
 if(r.stew&&r.families.includes('Pescado'))return 'Congela el pescado con la salsa. Para que conserve su textura, recalienta a fuego suave y mueve la cazuela por las asas.';
 if(r.group==='Pizzas')return 'La masa y los ingredientes de la pizza ya cuentan en el cálculo. Una ración es la parte que te corresponde al dividir la receta.';
 if(r.pie)return r.parts?'Congela el relleno con su salsa y monta la fuente cuando vayas a comer. El cálculo incluye la cobertura.':'La cobertura y el relleno ya cuentan en el cálculo. Puedes congelar y recalentar la porción entera.';
 if(r.id===54)return 'El pastel se porciona ya montado. Puedes recalentarlo tal cual.';
 if(r.group==='Horno')return 'Congela porciones individuales una vez horneadas y frías. Si te apetece, añade una guarnición al servir.';
 if(r.beans)return 'Las legumbres del guiso ya aportan hidratos y proteína. Puedes servirlo tal cual.';
 return 'Congela el guiso con su salsa. Si te apetece añadir una guarnición, prepárala aparte cuando vayas a comer.';
}

function prepView(){
 const meal=(id,desc)=>`<a href="#receta-${id}" class="meal"><img src="img/${id}.webp" alt=""><div><strong>${by(id).name}</strong><p>${desc}</p></div></a>`;
 personal.innerHTML=`
 <div class="line"><h2>Cocina para tres días</h2><a href="#guia" class="btn">${ico('ice')} Conservación</a></div>
 <p class="intro">Seis comidas para una persona. Cocina el primer día antes de comer y prepara dos raciones de cada receta. El desayuno y la merienda quedan a tu elección.</p>
 <div class="tandas">
 <section><h3>Hoy</h3>${meal(21,'Comida · Sirve un plato y congela la otra mitad una vez fría.')}${meal(49,'Cena · Cuaja bien la tortilla y refrigera enseguida las dos raciones.')}</section>
 <section><h3>Mañana</h3>${meal(49,'Comida · Termina la tortilla antes de que transcurran 24 h desde que la hiciste.')}${meal(31,'Cena · Calienta el relleno que dejaste en la nevera y monta las fajitas.')}</section>
 <section><h3>Pasado mañana</h3>${meal(21,'Comida · Recalienta las lentejas con un poco de agua si están espesas.')}${meal(31,'Cena · Calienta el segundo relleno y añade tortillas y lima al momento.')}</section>
 </div>
 <section class="chill"><h3>Qué guardar hoy</h3><p><b>Nevera a 4 °C o menos.</b> Dos raciones de tortilla y una de relleno de fajitas. Consume la tortilla en 24 h y el relleno dentro de 48 h.</p>
 <p><b>Congelador a −18 °C o menos.</b> Una ración de lentejas y otra de relleno de fajitas. Enfríalas en la nevera en envases bajos cuanto antes, siempre antes de dos horas, y congélalas hoy mismo ya frías.</p>
 <p><b>Mañana por la noche.</b> Pasa los dos táperes del congelador a la nevera. Una vez descongelados, recalienta cada ración una sola vez, hasta 75 °C en el centro.</p></section>
 <div class="actions"><button class="btn dark" data-fromprep>${ico('basket')} Añadir las tres recetas a la compra</button><a class="btn" href="#plan-invierno">Ver el plan de invierno</a><a class="btn" href="#inicio">Ver todas las recetas</a></div>
 <p class="saving">Se añadirán dos raciones de cada receta. Se conservan las cantidades mayores y las guarniciones que ya tengas en la lista. Puedes adaptar cada plato en Mi día.</p>`;
}
const winterPlan=[108,97,116];
function winterPrep(){
 const meal=(id,desc)=>`<a href="#receta-${id}" class="meal"><img src="img/${id}.webp" alt=""><div><strong>${by(id).name}</strong><p>${desc}</p><small>${by(id).kcal} kcal · ${gramsText(by(id).fat)} de grasa</small></div></a>`;
 const day=(name,a,b,first,second)=>`<section><h3>${name}</h3>${meal(a,'Comida · '+first)}${meal(b,'Cena · '+second)}<p class="winterSum">Comida y cena · ${gramsText(by(a).fat+by(b).fat)} de grasa</p></section>`;
 personal.innerHTML=`
 <div class="line"><h2>Tres días de guisos</h2><a href="#invierno" class="btn">${ico('pot')} Ver los ${winterCount} guisos</a></div>
 <p class="intro">Para una persona, prepara dos raciones de cada plato. Empieza por la ternera, que tarda más. Mientras se cocina, haz el pollo y las lentejas en otras cazuelas.</p>
 <div class="tandas">
 ${day('Hoy',108,97,'Sirve una ración de ternera recién hecha.','Calienta el pollo que reservaste en la nevera.')}
 ${day('Mañana',116,97,'Añade un poco de agua si la crema de boniato se ha espesado.','Calienta la segunda ración de pollo a fuego suave.')}
 ${day('Pasado mañana',108,116,'Calienta la ternera con toda su salsa.','Remueve las lentejas desde el fondo al recalentar.')}
 </div>
 <section class="chill"><h3>Cinco táperes para guardar</h3>
 <p>Reparte las raciones en recipientes poco profundos y refrigéralas enseguida, siempre antes de dos horas.</p>
 <p><b>En la nevera a 4 °C o menos.</b> Guarda las dos raciones de pollo y una de lentejas. Úsalas en las próximas 48 horas.</p>
 <p><b>En el congelador a −18 °C o menos.</b> Congela hoy una ración de ternera y otra de lentejas en cuanto se hayan enfriado. Pásalas a la nevera mañana por la noche.</p>
 <p>Una vez descongeladas por completo, calienta las raciones una sola vez hasta alcanzar 75 °C en el centro.</p></section>
 <div class="actions"><button class="btn dark" data-fromprep>${ico('basket')} Añadir las tres recetas a la compra</button><a class="btn" href="#tandas">Ver el otro plan</a></div>
 <p class="saving">Los valores son aproximados y solo incluyen los dos guisos de cada día. En Mi día puedes añadir tus guarniciones y el resto de comidas. La lista de la compra mantiene las cantidades mayores y las guarniciones que ya tengas.</p>`;
}

sideDraft.innerHTML=sideChoice.innerHTML=sideSelect(sideRows.map(([x])=>x),0,'Sin extra');
if(typeof Hogar!=='undefined')Hogar.init();
badge();route();
