// Peso o cantidad, unidad y nombre. La ficha de productos resuelve los nutrientes.
const recipes = [
  {
    "id": 1,
    "name": "Pollo a la jardinera",
    "desc": "La zanahoria tiñe el caldo de ámbar y le da cuerpo. Los guisantes entran al final para que conserven el punto.",
    "time": 40,
    "active": 14,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        300,
        "g",
        "zanahoria"
      ],
      [
        200,
        "g",
        "guisantes congelados"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo y corta las zanahorias peladas en rodajas de medio centímetro. Trocea el pollo en dados de unos 4 cm.",
      "Pon la cebolla, el ajo, el laurel y la zanahoria en una cazuela con el caldo. Al romper a hervir, tapa y cuece a fuego medio 7 minutos.",
      "Introduce el pollo, vuelve a llevar a ebullición suave y deja la tapa entreabierta 15 minutos. Añade los guisantes y cuece 5 minutos más o el tiempo que indique el envase.",
      "Comprueba que el centro del trozo más grande alcance 75 °C. Retira el laurel, aplasta algunas rodajas de zanahoria contra el borde de la cazuela y remueve para espesar la salsa. Ajusta la sal."
    ],
    "freeze": "Reparte primero el pollo y las verduras. Remueve la salsa para repartir también la zanahoria triturada y cubre los trozos antes de congelar.",
    "finish": "Calienta la ración en un cazo tapado a fuego medio unos 6–8 minutos. Mueve el cazo en círculos para ligar la salsa sin romper los guisantes.",
    "side": "Tuesta una rebanada de pan de pueblo de 50 g para mojar en la salsa."
  },
  {
    "id": 2,
    "name": "Pollo al chilindrón",
    "desc": "Los pimientos se ablandan en su propio jugo. El tomate y el pimentón ahumado dan a la salsa el sabor clásico del chilindrón.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        300,
        "g",
        "pimiento rojo"
      ],
      [
        180,
        "g",
        "pimiento verde"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        400,
        "g",
        "tomate triturado"
      ],
      [
        150,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ]
    ],
    "steps": [
      "Corta los pimientos en tiras de 1,5 cm y la cebolla en juliana. Pica el ajo y trocea los contramuslos en piezas de unos 4 cm.",
      "Pon los pimientos, la cebolla y el ajo en la cazuela. Añade el caldo y cocina a fuego medio con la tapa puesta 8 minutos, hasta que la cebolla se vuelva translúcida.",
      "Mezcla el pimentón con el tomate triturado. Viértelo sobre las verduras, incorpora el pollo y remueve. Cuando recupere el hervor, baja el fuego, tapa a medias y cuece 20 minutos.",
      "Destapa y cocina 5 minutos más, hasta que la salsa cubra el dorso de una cuchara. Comprueba que la carne alcance 75 °C en el centro y prueba de sal."
    ],
    "freeze": "Guarda el pollo y las tiras de pimiento cubiertos con la salsa. Deja el tomate algo suelto para que conserve el jugo al recalentar.",
    "finish": "Calienta en un cazo a fuego medio 6–8 minutos con una cucharada de agua. Destapa al final para que el tomate recupere su espesor.",
    "side": "Calienta 125 g de arroz integral cocido siguiendo las instrucciones del envase y reparte el chilindrón por encima."
  },
  {
    "id": 3,
    "name": "Pollo en pepitoria",
    "desc": "Almendra molida, yema cocida y unas hebras de azafrán convierten el caldo en una salsa dorada que se agarra al pollo.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        60,
        "g",
        "almendra cruda pelada"
      ],
      [
        2,
        "ud",
        "yema de huevo duro"
      ],
      [
        1,
        "ud",
        "sobre de azafrán en hebras (0,1 g)"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo y corta el pollo en trozos de 4 cm. Calienta el caldo en la cazuela. Aparta un poco en una taza y deja que el azafrán infusione en él.",
      "Añade la cebolla, el ajo y las almendras al caldo de la cazuela. Cuece tapado 10 minutos a fuego medio. Pasa las almendras y parte de la cebolla con un poco de caldo a un vaso de batidora.",
      "Incorpora el pollo a la cazuela y deja hervir suavemente con la tapa puesta 18 minutos. Mientras tanto, tritura las almendras y la cebolla con las yemas cocidas y la infusión de azafrán hasta obtener una crema fina.",
      "Vierte la crema en la cazuela y cocina a fuego suave 5 minutos más, removiendo desde el fondo. Comprueba que el pollo alcance 75 °C en el centro y ajusta la sal."
    ],
    "freeze": "La almendra absorbe líquido al reposar. Si la salsa ya está muy espesa, aligérala con un chorrito de agua antes de repartirla sobre el pollo.",
    "finish": "Pon la ración en un cazo con dos cucharadas de agua. Calienta a fuego medio-bajo 7–9 minutos y remueve desde el fondo para que la almendra no se pegue.",
    "side": "Unas judías verdes cocidas al vapor combinan con la salsa de azafrán y almendra."
  },
  {
    "id": 4,
    "name": "Pollo al curry con calabaza",
    "desc": "Parte de la calabaza se funde con la leche de coco y el curry. El resto queda en dados tiernos entre los trozos de pollo.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        500,
        "g",
        "calabaza pelada"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        12,
        "g",
        "jengibre fresco"
      ],
      [
        2,
        "cdita",
        "curry en polvo"
      ],
      [
        250,
        "ml",
        "preparado de coco (mitad coco, mitad agua)"
      ],
      [
        200,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Ralla un tercio de la calabaza y corta el resto en dados de 3 cm. Pica la cebolla, ralla el ajo y el jengibre y corta el pollo en trozos de 3 cm.",
      "Mezcla el curry con el caldo en una cazuela. Incorpora la cebolla, el ajo, el jengibre y la calabaza rallada. Tapa y deja hervir suavemente 8 minutos.",
      "Vierte la leche de coco, remueve e incorpora el pollo y los dados de calabaza. Cuando vuelva a burbujear, baja el fuego y deja la tapa entreabierta 18–22 minutos.",
      "Comprueba que la calabaza esté tierna y la carne alcance 75 °C en el centro. Aplasta un poco de calabaza para dar más cuerpo a la salsa si lo necesita y prueba de sal."
    ],
    "freeze": "Reparte los dados sin aplastarlos. Remueve bien la salsa de coco para que cada ración lleve la misma cantidad de crema y cubre el pollo.",
    "finish": "Calienta a fuego medio-bajo 7–9 minutos en un cazo tapado. Si el coco se ha separado, bate solo la salsa con una cuchara y vuelve a mezclarla con los dados.",
    "side": "Sirve sobre 125 g de arroz basmati cocido, calentado según las indicaciones del envase."
  },
  {
    "id": 5,
    "name": "Pollo al limón con aceitunas verdes",
    "desc": "La cebolla se deshace en el caldo y suaviza el contraste entre el limón fresco y las aceitunas. El tomillo perfuma la salsa.",
    "time": 45,
    "active": 13,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        350,
        "g",
        "cebolla"
      ],
      [
        100,
        "g",
        "aceitunas verdes sin hueso escurridas"
      ],
      [
        35,
        "ml",
        "zumo de limón"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        8,
        "g",
        "perejil fresco"
      ],
      [
        350,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla en tiras muy finas, pica el ajo y parte las aceitunas por la mitad. Divide el pollo en trozos de unos 4 cm.",
      "Pon la cebolla, el ajo y el tomillo con el caldo en una cazuela. Tapa y cuece a fuego medio 12 minutos, hasta que la cebolla esté tierna. Tritura parte de ella con un poco del caldo y devuelve la crema a la cazuela.",
      "Añade el pollo y mantén un hervor suave con la tapa entreabierta 15 minutos. Incorpora las aceitunas y cuece 5 minutos más, hasta que el pollo alcance 75 °C en el centro.",
      "Apaga el fuego y añade el zumo de limón poco a poco junto con el perejil picado. Prueba antes de salar, porque las aceitunas ya sazonan el guiso."
    ],
    "freeze": "Reparte el fondo de cebolla con el caldo y sumerge el pollo. Evita guardar rodajas de limón en el táper, ya que la parte blanca puede amargar la salsa.",
    "finish": "Calienta tapado a fuego medio unos 6–8 minutos. Aplasta un poco de cebolla contra la pared del cazo si quieres que la salsa tenga más cuerpo.",
    "side": "Mezcla unos garbanzos cocidos y escurridos con una pizca de comino y sírvelos al lado."
  },
  {
    "id": 6,
    "name": "Pollo con setas y puerro",
    "desc": "Una parte de los portobellos se tritura con el puerro para dar cuerpo a la salsa. El resto se sirve en láminas gruesas.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        450,
        "g",
        "champiñones portobello"
      ],
      [
        250,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        400,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        0.5,
        "cdita",
        "tomillo seco"
      ]
    ],
    "steps": [
      "Limpia los champiñones y córtalos en láminas gruesas. Lava el puerro entre las capas, córtalo en rodajas finas y pica el ajo. Trocea el pollo en dados de 4 cm.",
      "Pon el puerro, la mitad de los champiñones, el ajo, el tomillo y el caldo en una cazuela. Cocina tapado a fuego medio 10 minutos. Tritura hasta que no se vean fibras de puerro.",
      "Incorpora el pollo y las láminas de champiñón restantes. Vuelve a calentar hasta que burbujee y deja cocer a fuego suave 20–22 minutos con la tapa entreabierta. Remueve de vez en cuando para que la crema no se pegue.",
      "Comprueba que el pollo alcance 75 °C en el centro. Si las setas han soltado mucho líquido, deja hervir destapado unos minutos hasta que la salsa cubra la cuchara. Corrige de sal."
    ],
    "freeze": "Reparte las láminas de setas junto al pollo y cúbrelas con la crema. Si la salsa está muy densa, añade un poco de agua para que penetre entre los trozos.",
    "finish": "Calienta 7–9 minutos en un cazo a fuego medio-bajo con una cucharada de agua. Remueve la crema desde el fondo para que vuelva a quedar lisa.",
    "side": "La salsa de setas combina con pasta corta. Pésala en seco si la vas a añadir en Tu plato y mézclala al dente con la salsa caliente."
  },
  {
    "id": 7,
    "name": "Pollo desmechado al chipotle",
    "desc": "Hebras de pollo empapadas en tomate, cebolla y chile ahumado. Puedes reducir la salsa al final si vas a rellenar unos tacos.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        500,
        "g",
        "tomate triturado"
      ],
      [
        250,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "chile chipotle en adobo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        150,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        10,
        "g",
        "cilantro fresco"
      ]
    ],
    "steps": [
      "Corta la cebolla en juliana fina. Tritura el tomate con el caldo, el ajo, el comino y el chipotle. Vierte la salsa en la cazuela, añade la cebolla y deja que hierva suavemente 5 minutos.",
      "Sumerge los contramuslos enteros en la salsa. Tapa y cocina a fuego suave 25–30 minutos, dándoles la vuelta a mitad de cocción. El centro debe alcanzar 75 °C y la carne separarse fácilmente con un tenedor.",
      "Retira el pollo y desmenúzalo en hebras gruesas con dos tenedores. Mientras tanto, deja hervir la salsa destapada para espesarla ligeramente.",
      "Devuelve la carne a la cazuela y remueve 2 minutos a fuego suave. Ajusta la sal e incorpora el cilantro picado."
    ],
    "freeze": "Mezcla las hebras con el tomate antes de dividir el guiso. Reserva unas cucharadas de salsa para cubrir la superficie de cada porción y evitar puntas secas.",
    "finish": "Calienta a fuego medio 5–7 minutos en un cazo tapado con una cucharada de agua. Para tacos, retira la tapa el último minuto y remueve hasta que el relleno deje de gotear.",
    "side": "Reparte el pollo en tortillas de maíz templadas y añade unos dados de tomate con lima."
  },
  {
    "id": 8,
    "name": "Pollo con ciruelas a la catalana",
    "desc": "El vino rancio y las ciruelas perfuman la salsa de cebolla. Una picada de ajo y almendra le da cuerpo y conserva el jugo del pollo.",
    "time": 55,
    "active": 17,
    "ingredients": [
      [
        760,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        300,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "ciruelas pasas sin hueso"
      ],
      [
        36,
        "g",
        "almendra laminada"
      ],
      [
        100,
        "ml",
        "vino rancio seco"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        400,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta las almendras peladas en láminas finas. Corta la cebolla en tiras finas y pica un tercio de las ciruelas. Ponlas en una cazuela con el vino rancio y cuece destapado a fuego medio 6–8 minutos para concentrar el sabor.",
      "Vierte el caldo y añade el pollo en trozos de 4 cm. Cuando vuelva a hervir, tapa y cocina a fuego suave 20 minutos. Gira los trozos de pollo a mitad de cocción.",
      "Machaca en un mortero el ajo y la mitad de la almendra laminada. Deslíe la picada con un poco del caldo de la cazuela e incorpórala al guiso con las ciruelas enteras y la almendra restante.",
      "Guisa con la tapa entreabierta 8–10 minutos más. Comprueba que el centro del pollo alcance 75 °C. Mueve la cazuela en círculos para ligar los jugos sin romper las ciruelas y ajusta la sal."
    ],
    "freeze": "Reparte las ciruelas enteras y las láminas de almendra entre las raciones. Cubre la carne con la salsa, que seguirá espesando mientras se enfría.",
    "finish": "Añade un chorrito de agua a la ración descongelada y calienta en un cazo tapado 6–8 minutos a fuego medio. Balancea el cazo para ligar la picada y comprueba que el centro del pollo alcance 75 °C.",
    "side": "Una rebanada de pan de centeno tostado contrasta con el dulzor de las ciruelas."
  },
  {
    "id": 9,
    "name": "Pollo al ajillo con judías verdes",
    "desc": "El ajo se cuece en el caldo hasta quedar suave y cremoso. Las judías entran casi al final para conservar su forma.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        400,
        "g",
        "judías verdes redondas frescas"
      ],
      [
        35,
        "g",
        "ajo"
      ],
      [
        400,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        10,
        "g",
        "perejil fresco"
      ],
      [
        15,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Despunta las judías y córtalas en trozos de unos 4 cm. Lamina la mitad del ajo y deja el resto en dientes pelados. Corta el pollo en dados de unos 3 cm.",
      "Pon los dientes enteros en el caldo y cuece tapado a fuego medio 10–12 minutos, hasta que estén blandos. Aplástalos contra el borde de la cazuela y mezcla la pasta de ajo con el caldo.",
      "Incorpora las láminas de ajo y el pollo. En cuanto vuelva a hervir, baja el fuego, tapa a medias y cocina 10 minutos. Añade las judías y cuece 8–10 minutos más.",
      "Comprueba que las judías estén tiernas y el centro del pollo alcance 75 °C. Añade el perejil picado y el zumo de limón. Ajusta la sal y mueve la cazuela en círculos para ligar el caldo."
    ],
    "freeze": "Reparte las judías junto al pollo sin amontonarlas. Remueve el caldo antes de verterlo para que cada ración reciba también la parte cremosa del ajo.",
    "finish": "Calienta la ración en un cazo tapado a fuego medio 6–8 minutos. Mueve el cazo en círculos para integrar el ajo en el caldo sin partir las judías.",
    "side": "Acompaña con 50 g de pan integral tostado y frota la superficie con medio tomate maduro."
  },
  {
    "id": 10,
    "name": "Boloñesa de pollo y verduras",
    "desc": "La zanahoria, la cebolla y el apio se cuecen en caldo antes de añadir el tomate. Congela la salsa sola y cuece la pasta cuando te venga bien.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        700,
        "g",
        "carne picada de pollo"
      ],
      [
        800,
        "g",
        "tomate triturado"
      ],
      [
        200,
        "g",
        "zanahoria"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        100,
        "g",
        "apio"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        30,
        "g",
        "tomate concentrado"
      ],
      [
        150,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Pica la cebolla, la zanahoria, el apio y el ajo en dados muy pequeños. Ponlos con el caldo en una cazuela ancha, tapa y cuece a fuego medio 10 minutos.",
      "Incorpora la carne de pollo en pequeñas porciones, deshaciendo los grumos con una cuchara de madera. Remueve a fuego medio 5 minutos, hasta que la carne quede repartida entre las verduras.",
      "Diluye el tomate concentrado en el triturado y añádelos a la cazuela con el orégano. Deja hervir a fuego suave 20–25 minutos con la tapa entreabierta. Remueve de vez en cuando.",
      "Comprueba que la carne alcance 75 °C y ajusta la sal. Retira del fuego cuando la salsa se adhiera a la cuchara y aún quede jugo entre los trocitos."
    ],
    "freeze": "Congela solo la boloñesa en porciones planas. Deja algo de jugo de tomate en cada una para que la carne picada se mantenga tierna al volver a calentarla.",
    "finish": "Calienta la salsa a fuego medio 5–7 minutos en un cazo, removiendo desde el fondo. Si la sirves con pasta, añade un poco de su agua de cocción y mezcla todo junto el último minuto.",
    "side": "Elige pasta seca de cocción rápida. Déjala al dente para que termine de hacerse en la salsa."
  },
  {
    "id": 11,
    "name": "Pavo estofado con zanahoria",
    "desc": "La cebolla se cuece con el ajo y el tomate concentrado y se tritura con el caldo. La salsa espesa envuelve el pavo y las rodajas de zanahoria.",
    "time": 60,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        350,
        "g",
        "cebolla"
      ],
      [
        320,
        "g",
        "zanahoria"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "tomate concentrado"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Ponlos en una cazuela con el tomate concentrado y la mitad del caldo de pollo, mejor desgrasado y bajo en sal. Tapa y deja hervir suavemente 12–15 minutos, hasta que la cebolla esté tierna.",
      "Vierte el resto del caldo y tritura con una batidora de mano. Corta el pavo en dados de 3 cm y añádelos a la salsa con el laurel.",
      "Cuando vuelva a hervir, tapa y cocina a fuego bajo 15 minutos. Pela la zanahoria, córtala en rodajas de 1,5 cm y sumérgelas en la salsa.",
      "Guisa con la tapa entreabierta otros 20–25 minutos, removiendo de vez en cuando. Comprueba que la zanahoria esté tierna y el centro del pavo alcance 75 °C. Retira el laurel y ajusta la sal."
    ],
    "freeze": "Deja la zanahoria tierna pero entera. Reparte primero la carne y la zanahoria y cúbrelas con la salsa de cebolla antes de congelar.",
    "finish": "Añade una cucharada de agua al cazo y calienta la ración tapada 6–8 minutos a fuego medio. Mueve el cazo en círculos para ligar la salsa sin romper la zanahoria.",
    "side": "Una rebanada de pan de centeno tostado para mojar en la salsa."
  },
  {
    "id": 12,
    "name": "Albóndigas de pavo en salsa de pimientos",
    "desc": "El pimiento asado da dulzor y color a la salsa. Las albóndigas se cuecen directamente en ella y la miga con leche las mantiene tiernas.",
    "time": 45,
    "active": 20,
    "ingredients": [
      [
        680,
        "g",
        "carne picada de pavo"
      ],
      [
        40,
        "g",
        "miga de pan"
      ],
      [
        70,
        "ml",
        "leche semidesnatada"
      ],
      [
        10,
        "g",
        "perejil fresco"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        350,
        "g",
        "pimiento rojo asado y escurrido"
      ],
      [
        200,
        "g",
        "tomate triturado"
      ],
      [
        300,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Pon la cebolla y la mitad del ajo en una cazuela ancha con el caldo, el tomate y el pimiento escurrido en tiras. Tapa y cuece a fuego medio-bajo 15 minutos desde que rompa a hervir.",
      "Mientras tanto, remoja la miga en la leche 5 minutos y aplástala. Mézclala con el pavo, el resto del ajo, la mitad del perejil picado y una pizca de sal. Forma albóndigas de unos 3 cm con las manos húmedas.",
      "Tritura la salsa hasta que quede lisa. Cuando empiece a burbujear, coloca las albóndigas en una sola capa y báñalas con la salsa. Tapa y cuece a fuego bajo 8 minutos sin moverlas.",
      "Gira las albóndigas con cuidado y cocina 9–12 minutos más, hasta que el centro de la más grande alcance 75 °C. Añade el resto del perejil picado y ajusta la sal."
    ],
    "freeze": "Usa recipientes bajos para que las albóndigas quepan en una sola capa. Reparte la salsa de pimientos por encima para que no se resequen.",
    "finish": "Calienta la ración tapada a fuego medio-bajo 7–9 minutos. Gira cada albóndiga a mitad de tiempo y añade un chorrito de agua si la salsa se agarra.",
    "side": "Prueba con polenta instantánea preparada con agua para recoger la salsa de pimientos."
  },
  {
    "id": 13,
    "name": "Pavo con manzana y mostaza",
    "desc": "La manzana cocida con cebolla deja una salsa espesa. La mostaza se añade después de triturar para que los granos se mantengan enteros.",
    "time": 55,
    "active": 12,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        300,
        "g",
        "manzana Golden pelada y sin corazón"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        35,
        "g",
        "mostaza a la antigua"
      ],
      [
        400,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        0.5,
        "cdita",
        "tomillo seco"
      ]
    ],
    "steps": [
      "Corta la manzana en láminas finas y pica la cebolla. Ponlas en una cazuela con el caldo de pollo. Tapa y cuece a fuego medio-bajo 12–15 minutos a partir del primer hervor, hasta que se deshagan al presionarlas.",
      "Tritura con una batidora de mano. Mezcla la mostaza y el tomillo con la salsa y comprueba que esta se deslice de la cuchara. Si está demasiado espesa, aligérala con un chorrito de agua.",
      "Corta el pavo en dados de 3 cm e incorpóralo a la cazuela. Recupera el hervor, baja el fuego y cocina tapado 30–35 minutos. Remueve desde el fondo de vez en cuando para que no se pegue la manzana.",
      "Comprueba que la carne esté tierna y alcance 75 °C en el centro. Destapa unos minutos si quieres espesar la salsa y prueba antes de salar, ya que la mostaza aporta sal."
    ],
    "freeze": "La manzana espesa al enfriarse. Si la salsa apenas se desliza de la cuchara, aligérala con un poco de agua antes de repartirla sobre la carne.",
    "finish": "Pon la ración en un cazo con dos cucharadas de agua. Caliéntala 6–8 minutos a fuego medio-bajo, removiendo desde el fondo para que la manzana no se pegue.",
    "side": "Unos ramilletes de brócoli al vapor recogen la crema de manzana y los granos de mostaza."
  },
  {
    "id": 14,
    "name": "Pavo con berenjena y tomate",
    "desc": "La berenjena se guisa con su piel morada en la salsa de tomate. Entra a media cocción para que los dados sigan enteros al recalentar.",
    "time": 55,
    "active": 15,
    "ingredients": [
      [
        760,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        500,
        "g",
        "berenjena"
      ],
      [
        500,
        "g",
        "tomate triturado"
      ],
      [
        150,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        250,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        8,
        "g",
        "albahaca fresca"
      ]
    ],
    "steps": [
      "Pica la cebolla y lamina el ajo. Ponlos en una cazuela con el caldo y el tomate triturado. Tapa y cuece a fuego medio-bajo 10 minutos desde que rompa a hervir.",
      "Corta el pavo en dados de 3 cm. Añádelo a la salsa y, cuando vuelva a hervir, baja el fuego y guisa tapado 18 minutos.",
      "Mientras tanto, lava la berenjena y córtala sin pelar en dados de 2,5 cm. Introdúcelos en la salsa, tapa y cocina otros 15–20 minutos. Mueve la cazuela con suavidad para que se hagan por igual.",
      "Pincha la berenjena para comprobar que está tierna. Confirma que el centro del pavo alcance 75 °C. Ajusta la sal y añade la albahaca troceada con las manos."
    ],
    "freeze": "Reparte el guiso en recipientes rígidos sin aplastar la berenjena. Deja los dados grandes bañados en tomate para que mantengan su forma.",
    "finish": "Calienta la ración tapada 6–8 minutos a fuego medio. Levanta la salsa desde el fondo con una espátula ancha para que la berenjena se mantenga entera.",
    "side": "Prueba con pasta corta recién cocida al dente. Mézclala con el tomate caliente justo al servir."
  },
  {
    "id": 15,
    "name": "Pavo al pimentón con champiñones",
    "desc": "La zanahoria triturada da cuerpo a la salsa de pimentón ahumado. Los champiñones se cortan gruesos para que conserven la textura.",
    "time": 55,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        400,
        "g",
        "champiñones"
      ],
      [
        200,
        "g",
        "zanahoria"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        450,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Ralla la zanahoria y pica la cebolla y el ajo. Ponlos en una cazuela con el caldo y el pimentón. Tapa y cuece a fuego medio-bajo 12–15 minutos desde que empiece a hervir.",
      "Tritura las verduras con su caldo hasta obtener una salsa lisa de color naranja. Incorpora el pavo en dados de 3 cm y, cuando vuelva el hervor, baja el fuego y cocina tapado 22 minutos.",
      "Limpia los champiñones y córtalos en láminas de unos 7 mm. Incorpóralos al guiso con la tapa entreabierta y cuece 12–15 minutos más. Remueve desde el fondo para que la zanahoria no se pegue.",
      "Comprueba que el centro del pavo alcance 75 °C. Si los champiñones han soltado mucho líquido, destapa y deja espesar la salsa unos minutos. Rectifica de sal."
    ],
    "freeze": "Reparte las láminas de champiñón entre las raciones antes de añadir la salsa. Si el guiso está muy líquido, reduce la salsa unos minutos por separado.",
    "finish": "Calienta la ración en un cazo tapado a fuego medio durante 6–8 minutos. Si los champiñones sueltan líquido, destapa el último minuto para espesar la salsa.",
    "side": "Sirve sobre arroz integral cocido, calentado aparte."
  },
  {
    "id": 16,
    "name": "Albóndigas de pavo en salsa verde",
    "desc": "El puerro y parte de los guisantes se trituran con perejil. Los demás guisantes quedan enteros entre las albóndigas de pavo.",
    "time": 45,
    "active": 20,
    "ingredients": [
      [
        680,
        "g",
        "carne picada de pavo"
      ],
      [
        40,
        "g",
        "miga de pan"
      ],
      [
        70,
        "ml",
        "leche semidesnatada"
      ],
      [
        320,
        "g",
        "guisantes congelados"
      ],
      [
        180,
        "g",
        "puerro limpio"
      ],
      [
        20,
        "g",
        "perejil fresco"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta el puerro en rodajas finas y pica el ajo. Pon el puerro y la mitad del ajo en una cazuela ancha con el caldo. Lleva a ebullición, baja el fuego y cuece tapado 10 minutos.",
      "Remoja la miga en la leche 5 minutos y aplástala. Mezcla con el pavo, el ajo restante, un cuarto del perejil picado y una pizca de sal. Con las manos húmedas forma albóndigas de 3 cm.",
      "Coloca las albóndigas en una sola capa sobre el puerro. Baña con el caldo, tapa y cuece a fuego suave 12 minutos. Gira con una cuchara, añade los guisantes y cuece 6–8 minutos desde que vuelva el hervor o el tiempo que indique el envase.",
      "Comprueba que la albóndiga más grande alcance 75 °C en el centro. Retira la carne y un tercio de los guisantes con una espumadera. Tritura lo que quede en la cazuela con el resto del perejil.",
      "Devuelve las albóndigas y los guisantes enteros a la salsa. Mueve la cazuela en círculos a fuego suave 2 minutos y ajusta la sal."
    ],
    "freeze": "Deja la salsa un poco más fluida de lo que te gustaría en el plato. Los guisantes triturados la espesarán al enfriarse. Congela las albóndigas cubiertas de salsa.",
    "finish": "Agrega dos cucharadas de agua a la ración y calienta tapado 7–9 minutos a fuego medio-bajo. Gira las albóndigas a media cocción y remueve la salsa para que recupere su textura.",
    "side": "Acompaña con una tostada integral frotada con un poco de ajo."
  },
  {
    "id": 17,
    "name": "Pavo con garbanzos y setas al tomillo",
    "desc": "Las setas de ostra aromatizan el caldo de tomillo. La zanahoria aporta dulzor y los garbanzos aplastados espesan el guiso de pavo.",
    "time": 55,
    "active": 17,
    "ingredients": [
      [
        680,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        300,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        280,
        "g",
        "setas de ostra"
      ],
      [
        240,
        "g",
        "zanahoria"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        650,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Limpia las setas, pica los tallos tiernos y corta los sombreros en tiras anchas. Pon la cebolla, el ajo y los tallos en una cazuela con el caldo y el tomillo. Tapa y deja hervir suavemente 8 minutos.",
      "Pela la zanahoria y córtala en rodajas de 1 cm. Añádela al caldo junto con el pavo en dados de 3 cm. Recupera el hervor, baja el fuego y guisa tapado 22 minutos.",
      "Aplasta una pequeña parte de los garbanzos con el tenedor y un poco de caldo. Añádelos a la cazuela con los garbanzos enteros y las tiras de seta.",
      "Cocina con la tapa entreabierta 12–15 minutos. Comprueba que la zanahoria esté tierna y que el pavo alcance 75 °C en el centro. Remueve la salsa para repartir el tomillo y ajusta la sal."
    ],
    "freeze": "Reparte primero la carne, las setas y los garbanzos. Vierte encima el caldo de tomillo, dejando suficiente líquido para que los garbanzos sigan jugosos tras descongelarlos.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 7–9 minutos. Si los garbanzos han absorbido el caldo, añade un chorrito de agua y remueve desde el fondo. Comprueba que el centro alcance 75 °C.",
    "side": "Un trozo de pan de masa madre tostado sirve para mojar en el caldo de setas."
  },
  {
    "id": 18,
    "name": "Pavo deshilachado con salsa barbacoa",
    "desc": "El pavo se guisa en trozos grandes y se deshilacha con dos tenedores. Las hebras absorben la salsa de tomate, vinagre y pimentón ahumado.",
    "time": 85,
    "active": 18,
    "ingredients": [
      [
        900,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        220,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        350,
        "g",
        "tomate triturado"
      ],
      [
        40,
        "g",
        "tomate concentrado"
      ],
      [
        30,
        "ml",
        "vinagre de manzana"
      ],
      [
        25,
        "g",
        "miel"
      ],
      [
        20,
        "g",
        "mostaza de Dijon"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        300,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y ralla el ajo. En una cazuela de fondo grueso mezcla el caldo, el tomate triturado, el concentrado, el pimentón, la miel, la mostaza y el vinagre. Añade la cebolla y el ajo y lleva a ebullición.",
      "Corta el pavo en trozos de unos 6 cm y sumérgelos en la salsa. Cuando vuelva a hervir, tapa y guisa a fuego bajo 55–65 minutos. Gira la carne a media cocción y añade un poco de agua caliente si el fondo se seca.",
      "El centro debe superar los 75 °C y la carne debe separarse fácilmente con un tenedor. Si ofrece resistencia, cocina 10 minutos más. Pásala a una fuente limpia y deshiláchala con dos tenedores.",
      "Tritura la salsa. Si queda muy líquida, deja que hierva destapada 5 minutos. Devuelve las hebras a la cazuela y mezcla a fuego suave 2 minutos, dejando suficiente salsa para bañarlas. Ajusta la sal."
    ],
    "freeze": "Mezcla bien la carne con la salsa antes de dividirla. Congela cada ración en una bolsa apta para congelador, extendida en una capa fina para que las hebras queden impregnadas.",
    "finish": "Pasa la ración a un cazo con una cucharada de agua. Calienta tapado 5–7 minutos a fuego medio-bajo y separa las hebras con una espátula. Remueve a menudo para que la miel no se pegue.",
    "side": "Rellena un panecillo integral con el pavo jugoso y unas rodajas de pepinillo escurridas."
  },
  {
    "id": 19,
    "name": "Pavo al curry verde",
    "desc": "El curry se disuelve en caldo y leche de coco. Las judías entran al final y la lima aporta acidez a la salsa de cilantro.",
    "time": 50,
    "active": 12,
    "ingredients": [
      [
        760,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        300,
        "g",
        "judías verdes redondas frescas"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        30,
        "g",
        "pasta de curry verde"
      ],
      [
        400,
        "ml",
        "preparado de coco (mitad coco, mitad agua)"
      ],
      [
        200,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        15,
        "g",
        "cilantro fresco"
      ],
      [
        1,
        "ud",
        "lima"
      ]
    ],
    "steps": [
      "Pica la cebolla. Diluye la pasta de curry verde en el caldo de pollo en una cazuela, añade la cebolla y cuece a fuego suave con tapa 8 minutos desde que hierva.",
      "Agita la leche de coco y viértela poco a poco mientras remueves. Corta el pavo en dados de 2,5 cm y añádelos. Cuando la salsa vuelva a burbujear, tapa y cocina a fuego bajo 22 minutos.",
      "Despunta las judías verdes y córtalas en trozos de 4 cm. Añádelas al curry y cocina 10–12 minutos más, hasta que estén tiernas y el centro del pavo alcance 75 °C.",
      "Tritura parte de la salsa con el cilantro. Vuelve a mezclarla con el curry y calienta 1 minuto. Apaga el fuego y añade un poco de ralladura de lima y su zumo al gusto. Prueba antes de salar."
    ],
    "freeze": "Reparte las judías en cuanto estén tiernas para que no sigan cociéndose en la olla. Remueve la salsa de coco antes de servirla sobre cada ración.",
    "finish": "Calienta la ración en un cazo 6–8 minutos a fuego medio-bajo. Si el coco se ha separado, remueve la salsa suavemente mientras se calienta para que vuelva a quedar cremosa.",
    "side": "Prepara arroz basmati aparte y vierte el curry sobre el arroz justo antes de comer."
  },
  {
    "id": 20,
    "name": "Pavo con alcachofas al azafrán",
    "desc": "La picada de almendras espesa el caldo de azafrán. Las alcachofas se añaden al final para que conserven las hojas exteriores.",
    "time": 55,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        400,
        "g",
        "corazones de alcachofa congelados en cuartos"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        35,
        "g",
        "almendras tostadas sin sal"
      ],
      [
        12,
        "ud",
        "hebras de azafrán"
      ],
      [
        550,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Machaca el azafrán en un mortero y cúbrelo con un poco del caldo caliente. Pica el ajo y la cebolla y cuécelos tapados en una cazuela con el resto del caldo a fuego suave 10 minutos.",
      "Corta el pavo en dados de 3 cm. Añádelos a la cazuela junto con la infusión de azafrán. Cuando vuelva a hervir, baja el fuego y guisa tapado 23 minutos.",
      "Machaca las almendras hasta obtener una picada fina y deslíela en un poco del caldo de la cazuela. Incorpórala al guiso junto con las alcachofas y cocina 10–12 minutos a partir del nuevo hervor, o el tiempo que indique el envase.",
      "Comprueba que las alcachofas estén tiernas y que el pavo alcance 75 °C en el centro. Ajusta la sal y mueve la cazuela en círculos para que la almendra termine de ligar la salsa."
    ],
    "freeze": "Reparte los corazones de alcachofa encima del pavo en recipientes rígidos y báñalos con la salsa. Así las hojas exteriores se conservan mejor.",
    "finish": "Calienta la ración tapada 7–9 minutos a fuego medio con un chorrito de agua. Baña las alcachofas con la salsa caliente un par de veces sin removerlas con la cuchara.",
    "side": "Tuesta una rebanada de pan de masa madre y sírvela junto al guiso para aprovechar la picada de almendra."
  },
  {
    "id": 21,
    "name": "Lentejas con pollo y zanahoria",
    "desc": "El pimentón tiñe el caldo de rojo y las pardinas machacadas le dan cuerpo. El contramuslo se guisa con la zanahoria hasta quedar tierno.",
    "time": 45,
    "active": 14,
    "ingredients": [
      [
        800,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        480,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        240,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        160,
        "g",
        "tomate triturado"
      ],
      [
        2,
        "cdita",
        "pimentón dulce"
      ],
      [
        650,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Pela la zanahoria y córtala en rodajas de medio centímetro. Trocea el pollo en dados de 3 cm.",
      "Pon la cebolla, el ajo, el tomate y una cuarta parte del caldo en la cazuela. Tapa y deja cocer a fuego medio 7 minutos, hasta que la cebolla se ablande.",
      "Disuelve el pimentón en el resto del caldo y viértelo en la cazuela. Incorpora el pollo y la zanahoria. Cuando rompa a hervir, baja el fuego, tapa y cuece 18–22 minutos. Comprueba que el centro del trozo más grueso de pollo alcance 75 °C.",
      "Machaca una pequeña parte de las lentejas con un poco del caldo. Añádelas junto con las enteras y deja hervir suavemente otros 5 minutos. Prueba de sal y comprueba que la zanahoria esté tierna."
    ],
    "freeze": "Reparte el pollo y las lentejas en recipientes bajos y cúbrelos con su caldo. Congela las porciones frías algo más caldosas de lo que te gusten, porque las pardinas absorben líquido.",
    "finish": "Añade dos cucharadas de agua a la ración descongelada y calienta en un cazo tapado 6–8 minutos a fuego medio. Mueve el cazo en círculos para que las lentejas sigan enteras y comprueba que el centro llegue a 75 °C.",
    "side": "Una rebanada de pan de centeno tostado para mojar en el caldo."
  },
  {
    "id": 22,
    "name": "Lentejas con pavo y espinacas",
    "desc": "El puerro se ablanda en el caldo con ajo y comino. Añade las hojas de espinaca justo al final y unas gotas de limón al servir.",
    "time": 45,
    "active": 14,
    "ingredients": [
      [
        800,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        480,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        220,
        "g",
        "espinacas frescas"
      ],
      [
        180,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        600,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        20,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Lava el puerro entre las capas y córtalo en medias lunas finas. Pica el ajo, lava las espinacas y corta el pavo en dados de 2 cm.",
      "Pon el puerro, el ajo, el comino y un tercio del caldo en una cazuela. Tapa y cuece a fuego medio 7 minutos, hasta que el puerro se doble al tocarlo.",
      "Vierte el resto del caldo, añade el pavo y lleva a ebullición. Baja el fuego y deja cocer tapado 18–22 minutos. Comprueba que el centro de los dados alcance 75 °C.",
      "Agrega las lentejas y deja hervir a fuego lento 5 minutos. Incorpora las espinacas por tandas, hunde las hojas en el caldo y cocina 2 minutos más. Ajusta la sal y reserva el zumo de limón para servir."
    ],
    "freeze": "Congela el guiso frío con las hojas de espinaca sumergidas en el caldo. Deja el zumo de limón para el día de servir, así conserva su aroma.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 6–8 minutos. Remueve a mitad de tiempo y, cuando el centro llegue a 75 °C, termina con unas gotas del zumo de limón.",
    "side": "Unas tiras de pimiento asado con un poco de orégano y vinagre de Jerez."
  },
  {
    "id": 23,
    "name": "Lentejas con calabaza y comino",
    "desc": "Dos texturas de calabaza en el mismo guiso. Una parte se tritura para espesar el caldo y el resto queda en dados tiernos.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        600,
        "g",
        "calabaza pelada"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "comino molido"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        550,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Ralla un tercio de la calabaza y corta el resto en dados de unos 2 cm.",
      "Vierte el caldo en la cazuela y disuelve el comino y el pimentón. Agrega la calabaza rallada, el ajo y la cebolla. Lleva a ebullición, tapa y cocina a fuego medio 10–12 minutos, hasta que la cebolla esté tierna.",
      "Aparta la cazuela del fuego y tritura con la batidora de mano hasta obtener un caldo naranja y liso. Añade los dados de calabaza, vuelve a poner la cazuela al fuego y cuece tapado 8 minutos a fuego suave.",
      "Incorpora las lentejas y deja hervir suavemente 5 minutos más. Comprueba que puedas atravesar los dados con la punta de un cuchillo sin que se deshagan y ajusta la sal."
    ],
    "freeze": "Usa un cucharón ancho para pasar el guiso a los recipientes sin aplastar la calabaza. Congela las porciones frías con su crema, que ayuda a mantener la salsa ligada.",
    "finish": "Pon un chorrito de agua y la ración descongelada en un cazo. Calienta a fuego medio 6–8 minutos, levantando la salsa desde el fondo con una espátula hasta que el centro llegue a 75 °C.",
    "side": "Una cucharada de yogur natural y unas pipas de calabaza tostadas por encima."
  },
  {
    "id": 24,
    "name": "Lentejas con setas al tomillo",
    "desc": "Las setas de ostra se cuecen tapadas y su jugo perfuma las lentejas. El tomillo y el vinagre de Jerez realzan el sabor del caldo.",
    "time": 35,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        450,
        "g",
        "setas de ostra"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        500,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ],
      [
        15,
        "ml",
        "vinagre de Jerez"
      ]
    ],
    "steps": [
      "Limpia las setas y separa los tallos más firmes. Pica los tallos, la cebolla y el ajo. Desgarra los sombreros en tiras anchas.",
      "Pon los tallos, la cebolla, el ajo y la mitad del caldo en una cazuela. Tapa y cuece a fuego medio 10 minutos. Añade una pequeña parte de las lentejas, retira del fuego y tritura hasta obtener una crema ligera.",
      "Añade el resto del caldo, las tiras de seta y el tomillo. Vuelve a poner la cazuela a fuego medio, tapa y cuece 8–10 minutos. Las setas soltarán su jugo en la crema.",
      "Agrega las lentejas restantes y deja hervir suavemente 5 minutos, removiendo desde el fondo. Apaga el fuego, añade el vinagre y prueba de sal."
    ],
    "freeze": "Distribuye las tiras de seta entre las raciones y cúbrelas con la crema de los tallos. Congela el guiso una vez frío para que las setas queden bien bañadas en su jugo.",
    "finish": "Calienta la ración descongelada en un cazo semitapado 6–8 minutos a fuego medio, hasta que el centro alcance 75 °C. Si al pasar la cuchara queda un surco en la crema, añade un poco de agua.",
    "side": "Una tostada pequeña frotada con un diente de ajo y tomate maduro."
  },
  {
    "id": 25,
    "name": "Dal de lentejas rojas",
    "desc": "Las lentejas rojas se deshacen en una crema especiada de tomate, jengibre y coco. El cilantro fresco aporta un toque ligero al servir.",
    "time": 40,
    "active": 12,
    "ingredients": [
      [
        320,
        "g",
        "lentejas rojas peladas en seco"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        16,
        "g",
        "jengibre fresco"
      ],
      [
        2,
        "cdita",
        "curry en polvo"
      ],
      [
        1,
        "cdita",
        "cúrcuma molida"
      ],
      [
        250,
        "g",
        "tomate triturado"
      ],
      [
        850,
        "ml",
        "agua"
      ],
      [
        200,
        "ml",
        "leche de coco de lata"
      ],
      [
        12,
        "g",
        "cilantro fresco"
      ]
    ],
    "steps": [
      "Enjuaga las lentejas en un colador fino hasta que el agua salga clara. Pica la cebolla y ralla el ajo y el jengibre.",
      "Pon la cebolla, el ajo y el jengibre en la cazuela con una cuarta parte del agua. Tapa y cuece a fuego medio 6 minutos. Disuelve el curry y la cúrcuma en el líquido caliente.",
      "Vierte el resto del agua y añade las lentejas. Cuando rompa a hervir, baja el fuego y cuece con la tapa entreabierta de 15 a 20 minutos, hasta que las lentejas estén blandas. Remueve desde el fondo para que no se peguen.",
      "Añade el tomate y cocina 5 minutos más. Agita la leche de coco, incorpórala y remueve a fuego suave 3 minutos. Ajusta la sal y reserva el cilantro para el momento de servir."
    ],
    "freeze": "Congela la crema fría sin el cilantro. El dal se espesa al reposar, así que, si la cuchara deja un surco que no se cierra, aligéralo con agua antes de repartirlo.",
    "finish": "Añade tres cucharadas de agua a la ración descongelada y calienta a fuego medio 6–8 minutos. Bate con unas varillas para integrar el coco y, cuando la crema llegue a 75 °C, añade el cilantro picado.",
    "side": "Una tostada integral cortada en bastones sirve para mojar en las lentejas cremosas."
  },
  {
    "id": 26,
    "name": "Lentejas a la boloñesa",
    "desc": "El apio, la zanahoria y la cebolla se cuecen despacio para endulzar el tomate. Queda una salsa espesa para mezclar con pasta recién hecha.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        700,
        "g",
        "tomate triturado"
      ],
      [
        30,
        "g",
        "tomate concentrado"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        180,
        "g",
        "zanahoria"
      ],
      [
        100,
        "g",
        "apio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        150,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla, la zanahoria y el apio en dados muy pequeños. Pica el ajo y aplasta con un tenedor una cuarta parte de las lentejas.",
      "Pon las verduras y el ajo en la cazuela con el caldo. Cuece tapado a fuego medio-bajo 10–12 minutos, hasta que la zanahoria esté tierna. Si el caldo se consume antes, añade un poco de agua.",
      "Diluye el tomate concentrado en el tomate triturado y vierte la mezcla sobre las verduras. Añade el orégano y cocina a fuego medio 15 minutos con la tapa entreabierta, hasta que la salsa pierda parte del agua.",
      "Incorpora las lentejas enteras y las machacadas. Cuece a fuego suave 6 minutos y prueba de sal. Apaga cuando la salsa se adhiera al dorso de una cuchara."
    ],
    "freeze": "Congela solo la boloñesa fría, con las verduras y las lentejas. Deja algo de jugo en la salsa para mezclarla después con la pasta que acabes de cocer.",
    "finish": "Calienta la salsa descongelada en un cazo 5–7 minutos a fuego medio hasta que alcance 75 °C. Remueve con un poco de agua de cocción de la pasta, o de agua corriente si vas a servirla sola.",
    "side": "Cuece 50 g de espaguetis finos según el envase y mézclalos con la boloñesa caliente."
  },
  {
    "id": 27,
    "name": "Garbanzos con espinacas y almendras",
    "desc": "Las almendras y el ajo cocidos en el caldo se trituran con el pimentón y el comino. La crema resultante se pega a cada garbanzo.",
    "time": 35,
    "active": 13,
    "ingredients": [
      [
        800,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        300,
        "g",
        "espinacas frescas"
      ],
      [
        50,
        "g",
        "almendra cruda pelada"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        2,
        "cdita",
        "pimentón dulce"
      ],
      [
        500,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ],
      [
        15,
        "ml",
        "vinagre de Jerez"
      ]
    ],
    "steps": [
      "Lava las espinacas, escurre bien las hojas y trocea las más grandes. Pela el ajo y pártelo a lo largo.",
      "Pon el ajo y las almendras en una cazuela con la mitad del caldo. Lleva a ebullición y cocina con la tapa puesta a fuego medio-bajo 10 minutos, hasta que el ajo se pueda aplastar con un tenedor.",
      "Retira la cazuela del fuego. Añade el comino, el pimentón y una pequeña parte de los garbanzos. Tritura con la batidora de mano y vierte el caldo restante poco a poco hasta obtener una crema fluida.",
      "Incorpora los garbanzos enteros y cuece a fuego suave 8 minutos, removiendo el fondo. Agrega las espinacas por tandas y cocina 3 minutos más. Apaga, mezcla con el vinagre y ajusta de sal."
    ],
    "freeze": "Remueve antes de llenar cada recipiente para repartir bien la almendra del fondo. Congela las porciones frías con las espinacas sumergidas en la salsa.",
    "finish": "Calienta la ración descongelada en un cazo 6–8 minutos a fuego medio. Remueve desde el fondo para que la almendra no se pegue y comprueba que el centro alcance 75 °C.",
    "side": "Un huevo duro bien cuajado y picado por encima combina con las espinacas y las almendras."
  },
  {
    "id": 28,
    "name": "Garbanzos con pollo al pimentón y limón",
    "desc": "El pimentón ahumado da color al caldo de pollo y zanahoria. El limón se incorpora al final para conservar su aroma.",
    "time": 45,
    "active": 14,
    "ingredients": [
      [
        640,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        480,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        240,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        550,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        25,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Pica el ajo y la cebolla. Pela las zanahorias y córtalas en medias lunas gruesas. Trocea el pollo en dados de 3 cm.",
      "Disuelve el pimentón en el caldo frío para que no queden grumos. Ponlo en una cazuela con la cebolla y el ajo. Tapa y cuece a fuego medio 6 minutos desde el primer hervor.",
      "Añade la zanahoria y el pollo. En cuanto vuelva a hervir, baja el fuego y cocina tapado 18–22 minutos, hasta que la zanahoria esté tierna y el pollo alcance 75 °C en el centro.",
      "Aplasta parte de los garbanzos con un poco del caldo. Incorpóralos al guiso con los garbanzos enteros y cocina 6 minutos más a fuego suave. Apaga el fuego, mezcla el zumo de limón y ajusta la sal."
    ],
    "freeze": "Remueve el caldo de pimentón antes de repartirlo para que el garbanzo triturado quede bien distribuido. Cubre los dados de pollo con el caldo y la zanahoria.",
    "finish": "Añade un chorrito de agua a la ración descongelada y calienta en un cazo tapado 7–9 minutos a fuego medio. Da la vuelta al pollo a mitad de tiempo y comprueba que el centro alcance 75 °C.",
    "side": "Unas tiras de pimiento rojo asado combinan con la zanahoria y el toque ahumado del guiso."
  },
  {
    "id": 29,
    "name": "Alubias blancas con pavo y puerro",
    "desc": "Una parte del puerro se tritura con alubias y la otra queda en rodajas. Así se forma una crema clara que envuelve los dados de pavo.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        440,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        280,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        550,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ]
    ],
    "steps": [
      "Lava el puerro entre las capas y córtalo en rodajas finas. Pica el ajo y corta el pavo en dados de unos 2 cm.",
      "Pon el puerro, el ajo y la mitad del caldo en la cazuela. Tapa y cuece a fuego medio 8–10 minutos. Pasa la mitad del puerro con parte del caldo a un vaso de batidora.",
      "Vierte el resto del caldo en la cazuela y añade el tomillo y el pavo. Lleva a ebullición, baja el fuego y cuece tapado 18–22 minutos, hasta que el centro del pavo alcance 75 °C.",
      "Tritura el puerro reservado con una cuarta parte de las alubias. Añade la crema y las alubias restantes al guiso y cocina a fuego suave 5 minutos. Mueve la cazuela con vaivenes y prueba de sal."
    ],
    "freeze": "Usa un cucharón ancho para repartir las alubias sin romperlas. Cubre cada ración con la crema de puerro y congela una vez fría.",
    "finish": "Pon un poco de agua en un cazo, añade la ración descongelada y calienta a fuego medio 6–8 minutos. Mueve el cazo con suavidad para integrar la salsa y comprueba que el centro alcance 75 °C.",
    "side": "Unas rodajas de pan de centeno tostado para mojar en la crema de puerro."
  },
  {
    "id": 30,
    "name": "Chili de pollo y alubias rojas",
    "desc": "El pollo picado se cuece en una salsa de tomate, pimiento y comino. Las alubias rojas espesan el chili y el cilantro aporta frescor.",
    "time": 40,
    "active": 16,
    "ingredients": [
      [
        500,
        "g",
        "carne picada de pollo"
      ],
      [
        640,
        "g",
        "alubias rojas cocidas y escurridas"
      ],
      [
        500,
        "g",
        "tomate triturado"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        180,
        "g",
        "pimiento rojo"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "comino molido"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        0.5,
        "cdita",
        "cayena molida"
      ],
      [
        200,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        12,
        "g",
        "cilantro fresco"
      ]
    ],
    "steps": [
      "Pica finos la cebolla, el pimiento y el ajo. Ponlos con el caldo en una cazuela, tapa y cuece a fuego medio 8–10 minutos hasta que el pimiento esté blando.",
      "Agrega el tomate, el comino, el pimentón y la cayena. Remueve y cocina 5 minutos a fuego medio con la tapa entreabierta.",
      "Añade el pollo picado poco a poco, separándolo con una espátula para que se cueza en la salsa sin formar grumos grandes. Deja hervir suavemente 12 minutos y comprueba que la carne alcance 75 °C en el centro.",
      "Aplasta unas pocas alubias y añádelas junto con las enteras. Cocina 6 minutos más, hasta que la salsa esté espesa pero aún jugosa. Ajusta la sal y reserva el cilantro para servir."
    ],
    "freeze": "Reparte el chili mientras quede salsa suelta entre las alubias y congélalo una vez frío. Deja el cilantro para añadirlo fresco después.",
    "finish": "Calienta la ración descongelada en un cazo con dos cucharadas de agua a fuego medio 6–8 minutos. Remueve a menudo para que el tomate no se pegue. Cuando el centro alcance 75 °C, añade el cilantro picado.",
    "side": "Una tortilla de maíz caliente, cortada en triángulos para recoger la salsa."
  },
  {
    "id": 31,
    "name": "Fajitas de pollo y pimientos",
    "desc": "El pollo se cuece con comino, pimentón y los jugos de los pimientos. La lima se exprime sobre las fajitas justo antes de comer.",
    "time": 30,
    "active": 18,
    "ingredients": [
      [
        640,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        320,
        "g",
        "tortillas de trigo"
      ],
      [
        240,
        "g",
        "pimiento rojo"
      ],
      [
        240,
        "g",
        "pimiento verde"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        80,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        2,
        "ud",
        "lima"
      ]
    ],
    "steps": [
      "Corta los pimientos y la cebolla en tiras de un dedo de ancho. Pica el ajo. Corta el pollo en tiras de grosor parecido y mézclalo con el comino, el pimentón y un poco de sal.",
      "Pon la cebolla y los pimientos en una sartén antiadherente amplia con el caldo. Tapa y deja hervir suavemente 5 minutos, hasta que las tiras empiecen a ablandarse.",
      "Reparte el pollo y el ajo entre las verduras. Tapa y cocina a fuego medio 7–9 minutos, girando la carne a mitad de tiempo. Trabaja por tandas si la sartén es pequeña.",
      "Destapa y deja que se evapore el exceso de caldo durante 2–3 minutos. Comprueba que el centro del pollo alcance 75 °C y que aún quede jugo en el fondo.",
      "Para comer al momento, calienta las tortillas en seco por ambas caras. Reparte las tiras en el centro, exprime la lima por encima y dobla los laterales."
    ],
    "freeze": "Congela el pollo y los pimientos con sus jugos en porciones planas. Deja las tortillas aparte y guarda la lima para exprimirla al servir.",
    "finish": "Calienta el relleno descongelado en sartén tapada a fuego medio durante 5–7 minutos. Mientras tanto, templa las tortillas en otra sartén. Reparte el pollo con las verduras, añade la lima y dobla las fajitas.",
    "side": "Añade unas láminas de aguacate justo antes de cerrar las fajitas."
  },
  {
    "id": 32,
    "name": "Fajitas de ternera al chipotle",
    "desc": "Tiras de ternera y pimientos amarillos y rojos en una salsa corta de chipotle. Corta la carne a contrafibra para que quede tierna.",
    "time": 25,
    "active": 17,
    "ingredients": [
      [
        660,
        "g",
        "filetes de ternera para plancha"
      ],
      [
        320,
        "g",
        "tortillas de trigo"
      ],
      [
        260,
        "g",
        "pimiento amarillo"
      ],
      [
        260,
        "g",
        "pimiento rojo"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        24,
        "g",
        "chile chipotle en adobo"
      ],
      [
        25,
        "g",
        "tomate concentrado"
      ],
      [
        100,
        "ml",
        "agua"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ]
    ],
    "steps": [
      "Retira las semillas de los pimientos y córtalos en tiras. Corta la cebolla en juliana. Tritura el chipotle con el tomate concentrado, el comino y el agua.",
      "Observa las fibras de los filetes y corta tiras finas en sentido perpendicular a ellas. Sécalas con papel de cocina y sazónalas.",
      "Junta los pimientos y la cebolla con la salsa de chipotle en una sartén antiadherente amplia. Tapa y cocina a fuego medio 7–8 minutos. Remueve a mitad de tiempo para que la salsa no se pegue.",
      "Incorpora las tiras de ternera, distribúyelas en la salsa y tapa. Cocina a fuego medio 4–6 minutos, removiendo hasta que el centro de las tiras alcance 75 °C. Destapa brevemente para reducir la salsa si está muy líquida.",
      "Si las sirves ahora, templa las tortillas en una sartén seca. Coloca las tiras de carne y pimiento a lo largo, reparte la salsa por encima y enrolla."
    ],
    "freeze": "Congela las tiras de ternera mezcladas con los pimientos y bien bañadas en el chipotle. Reserva las tortillas sin rellenar para que no se empapen.",
    "finish": "Pasa el relleno descongelado a una sartén con un chorrito de agua. Tapa y calienta a fuego medio 5–6 minutos. Calienta las tortillas aparte, reparte la ternera y pliega los extremos hacia dentro.",
    "side": "Prueba un poco de yogur natural frío sobre la ternera para suavizar el picante."
  },
  {
    "id": 33,
    "name": "Burritos de pavo y frijoles",
    "desc": "Parte de las alubias espesa el tomate para que el burrito no gotee. Al tostar el cierre en seco se funde el cheddar.",
    "time": 30,
    "active": 18,
    "ingredients": [
      [
        520,
        "g",
        "carne picada de pavo"
      ],
      [
        340,
        "g",
        "tortillas de trigo"
      ],
      [
        240,
        "g",
        "alubias negras cocidas y escurridas"
      ],
      [
        120,
        "g",
        "maíz dulce escurrido"
      ],
      [
        100,
        "g",
        "queso cheddar"
      ],
      [
        120,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "tomate triturado"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ]
    ],
    "steps": [
      "Si partes de alubias negras secas, remójalas 12–16 horas y cuécelas en agua nueva siguiendo el envase hasta que estén tiernas. Pesa la cantidad de la receta ya cocida y escurrida. El tiempo indicado no incluye esta preparación.",
      "Pica la cebolla, ralla el queso y escurre bien el maíz y las alubias. Aplasta un tercio de las alubias con un tenedor.",
      "Pon la cebolla, el tomate, el comino y el pimentón en una cazuela antiadherente con un chorrito de agua. Tapa y cuece a fuego medio 6 minutos. Añade el pavo poco a poco y deshaz los grumos con una espátula.",
      "Sazona y cocina a fuego medio 7 minutos con la tapa entreabierta. Incorpora las alubias y el maíz y cocina 4 minutos más. Comprueba que el pavo alcance 75 °C en el centro.",
      "Pasa la espátula por el fondo. Si el surco se cierra al instante, reduce un poco más el relleno. Debe quedar jugoso, pero sin líquido suelto.",
      "Para servir, usa tortillas de trigo grandes y templadas. Reparte el queso y el relleno, pliega los laterales y enrolla. Dora primero la unión en sartén seca, gira y corta el burrito por la mitad."
    ],
    "freeze": "Congela el relleno de pavo, alubias y maíz por raciones. Añade el cheddar y las tortillas al montar para que el exterior quede tostado y el queso recién fundido.",
    "finish": "Calienta el relleno descongelado a fuego medio 5–6 minutos y remueve. Reparte sobre las tortillas templadas con el cheddar rallado. Pliega los lados, enrolla y dora en sartén seca 1 minuto por cada cara, empezando por la unión. Corta en diagonal.",
    "side": "Acompaña con tomate fresco picado y unas gotas de lima."
  },
  {
    "id": 34,
    "name": "Tacos de pollo desmechado",
    "desc": "El pollo se deshace en hebras gruesas que absorben la salsa de tomate ahumado. La lombarda crujiente y la lima se añaden al final.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        400,
        "g",
        "tortillas de maíz"
      ],
      [
        300,
        "g",
        "tomate triturado"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        120,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        240,
        "g",
        "col lombarda"
      ],
      [
        16,
        "g",
        "cilantro fresco"
      ],
      [
        2,
        "ud",
        "lima"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo y ponlos en una cazuela con el caldo, el pimentón y el orégano. Tapa y deja hervir suavemente 6 minutos.",
      "Vierte el tomate y remueve. Sumerge los contramuslos enteros y sazona. Cuando rompa a hervir, tapa y cocina a fuego suave 25–30 minutos. Dales la vuelta a mitad de cocción.",
      "Comprueba que la carne alcance 75 °C en el centro y se separe con facilidad. Retírala, desméchala con tenedores y deja que la salsa se reduzca destapada mientras tanto.",
      "Devuelve las hebras a la cazuela y mezcla a fuego medio 2 minutos para que absorban el jugo.",
      "Para servir, lava y corta la lombarda muy fina, alíñala con lima y pica el cilantro. Calienta las tortillas de maíz en una sartén seca y reparte encima el pollo, la lombarda y el cilantro."
    ],
    "freeze": "Guarda las hebras bien cubiertas con la salsa y congela por raciones. Deja para el montaje las tortillas de maíz, la lombarda, el cilantro y la lima.",
    "finish": "Calienta el pollo descongelado con su salsa en un cazo tapado 5–7 minutos a fuego medio. Mientras tanto, corta la lombarda y añade la lima. Calienta las tortillas por ambas caras y monta los tacos con el pollo, la col y el cilantro picado.",
    "side": "Sirve con unas láminas de rábano para darles un toque picante y fresco."
  },
  {
    "id": 35,
    "name": "Quesadillas de pollo y champiñón",
    "desc": "El pollo se cocina en el jugo de los champiñones. Las tortillas se tuestan en seco y la mozzarella mantiene el relleno en su sitio al cortar.",
    "time": 35,
    "active": 22,
    "ingredients": [
      [
        560,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        360,
        "g",
        "tortillas de trigo"
      ],
      [
        400,
        "g",
        "champiñones"
      ],
      [
        160,
        "g",
        "mozzarella rallada"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Limpia los champiñones y córtalos en láminas. Pica la cebolla y el ajo. Corta el pollo en dados pequeños y sazónalo con sal y orégano.",
      "Pon la cebolla, el ajo y los champiñones en una sartén antiadherente amplia con un chorrito de agua. Tapa y cocina a fuego medio 5 minutos para que las setas suelten su jugo.",
      "Añade el pollo, remueve y distribuye los dados por la sartén. Tapa y cocina 7–9 minutos a fuego medio. Gira los dados a mitad de tiempo y comprueba que el centro alcance 75 °C.",
      "Destapa y cocina 2–4 minutos más, removiendo hasta que se evapore el líquido sobrante. Así el relleno se mantiene jugoso sin humedecer las tortillas.",
      "Para comer ahora, cubre media tortilla con mozzarella, pollo y otra capa de queso. Dobla y dora en sartén seca a fuego medio unos 2 minutos por cara. Deja reposar un instante y corta en triángulos."
    ],
    "freeze": "Congela el relleno de pollo y setas ya cocinado, sin las tortillas ni la mozzarella. Si las setas han soltado más agua, escúrrela antes de envasar.",
    "finish": "Calienta el relleno descongelado en sartén antiadherente tapada 4–5 minutos a fuego medio, hasta que alcance 75 °C en el centro. Ponlo entre capas de mozzarella sobre media tortilla y dobla. Tuesta en seco unos 2 minutos por cara, hasta fundir el queso. Corta en triángulos.",
    "side": "Acompaña con un cuenco pequeño de tomate triturado con orégano para mojar los triángulos."
  },
  {
    "id": 36,
    "name": "Wrap de pollo César",
    "desc": "Romana crujiente, tiras de pollo en su jugo y lascas de parmesano. La salsa César se prepara con yogur, anchoa y limón, sin huevo crudo.",
    "time": 25,
    "active": 15,
    "ingredients": [
      [
        680,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        320,
        "g",
        "tortillas de trigo"
      ],
      [
        240,
        "g",
        "lechuga romana"
      ],
      [
        200,
        "g",
        "yogur griego natural ligero"
      ],
      [
        80,
        "g",
        "parmesano"
      ],
      [
        20,
        "g",
        "filetes de anchoa bien escurridos"
      ],
      [
        30,
        "ml",
        "zumo de limón"
      ],
      [
        12,
        "g",
        "mostaza de Dijon"
      ],
      [
        4,
        "g",
        "ajo"
      ]
    ],
    "steps": [
      "Abre las pechugas en filetes de unos 2 cm de grosor, seca la superficie y sazona con moderación. La anchoa y el parmesano ya aportan sal.",
      "Coloca los filetes en una sartén antiadherente amplia con un fondo fino de agua. Tapa y cocina a fuego medio 5–6 minutos por cara, hasta alcanzar 75 °C en el centro de la pieza más gruesa. Hazlo por tandas si no caben extendidos.",
      "Deja reposar el pollo 3 minutos y córtalo en tiras a contrafibra. Recoge el jugo que haya soltado y mézclalo con la carne.",
      "Prepara la salsa el día de servir. Machaca el ajo con la anchoa, mezcla con el yogur, la mostaza y el zumo de limón y añade la mitad del parmesano rallado. Corta el resto del queso en lascas.",
      "Lava, seca y trocea la romana. Templa las tortillas, unta con la salsa y añade lechuga, pollo y parmesano. Pliega los bordes, enrolla apretando con suavidad y corta al bies."
    ],
    "freeze": "Congela solo las tiras de pollo cocinadas con sus jugos. Prepara la salsa de yogur el día de comer y añade entonces la romana, las lascas de parmesano y las tortillas.",
    "finish": "Calienta el pollo descongelado con sus jugos en una sartén tapada unos 5–6 minutos. Mientras tanto, prepara la salsa César y seca bien la romana. Unta las tortillas templadas, añade la lechuga, el pollo y el parmesano en lascas, enrolla y corta.",
    "side": "Sirve con tomates cherry aliñados con pimienta negra."
  },
  {
    "id": 37,
    "name": "Hamburguesa de pavo con cebolla",
    "desc": "La cebolla se cuece lentamente hasta quedar melosa. Una parte se mezcla con la carne para que la hamburguesa siga jugosa.",
    "time": 50,
    "active": 20,
    "ingredients": [
      [
        680,
        "g",
        "carne picada de pavo"
      ],
      [
        330,
        "g",
        "pan de hamburguesa integral"
      ],
      [
        500,
        "g",
        "cebolla"
      ],
      [
        60,
        "ml",
        "agua"
      ],
      [
        20,
        "g",
        "mostaza de Dijon"
      ],
      [
        240,
        "g",
        "tomate"
      ],
      [
        60,
        "g",
        "rúcula"
      ]
    ],
    "steps": [
      "Corta la cebolla en juliana fina. Ponla con el agua y una pizca de sal en una sartén antiadherente amplia. Tapa y cocina a fuego medio-bajo 18 minutos. Destapa y deja reducir 8–10 minutos, removiendo hasta que la cebolla quede melosa.",
      "Pica un tercio de la cebolla y extiéndela en un plato para que se temple. Aparta el resto para el montaje. Mezcla el pavo con la cebolla picada y la mostaza sin amasar en exceso.",
      "Divide la mezcla según las raciones y forma discos de unos 2 cm de grosor, un poco más anchos que el pan. Marca una pequeña hendidura en el centro y sazona por fuera.",
      "Coloca las hamburguesas en una sartén antiadherente con un chorrito de agua. Cocina tapado a fuego medio 5–6 minutos por cara, sin aplastarlas. Comprueba que alcancen 75 °C en el centro.",
      "Para servir, tuesta las caras interiores del pan y añade la rúcula lavada y seca, el tomate en rodajas, la hamburguesa y la cebolla melosa."
    ],
    "freeze": "Congela cada hamburguesa cocinada con la cebolla melosa encima para proteger la superficie. Guarda el pan aparte y corta el tomate y lava la rúcula al servir.",
    "finish": "Pon la hamburguesa descongelada con la cebolla en una sartén, añade un chorrito de agua y tapa. Calienta a fuego medio 7–9 minutos, hasta que el centro alcance 75 °C. Tuesta el pan y monta con rúcula, tomate, pavo y cebolla.",
    "side": "Unos bastones de zanahoria cruda añaden un contraste crujiente."
  },
  {
    "id": 38,
    "name": "Hamburguesa de ternera y cheddar",
    "desc": "La ternera se hace en su propio jugo con cheddar fundido por encima. El pan tostado por dentro contrasta con los pepinillos ácidos.",
    "time": 25,
    "active": 18,
    "ingredients": [
      [
        680,
        "g",
        "carne picada de ternera magra"
      ],
      [
        300,
        "g",
        "pan de hamburguesa"
      ],
      [
        100,
        "g",
        "queso cheddar"
      ],
      [
        120,
        "g",
        "lechuga romana"
      ],
      [
        240,
        "g",
        "tomate"
      ],
      [
        80,
        "g",
        "pepinillos en vinagre escurridos"
      ],
      [
        20,
        "g",
        "mostaza de Dijon"
      ]
    ],
    "steps": [
      "Divide la ternera fría en porciones iguales. Forma discos de unos 2 cm de grosor sin compactarlos demasiado. Haz una pequeña hendidura en el centro y sazona justo antes de cocinar.",
      "Calienta una sartén antiadherente a fuego medio con las hamburguesas dentro. Deja que la ternera se dore en su propia grasa unos 3–4 minutos por cara sin aplastarla.",
      "Añade un chorrito de agua por el borde, tapa y termina la cocción 3–5 minutos más o hasta que alcancen 75 °C en el centro. Si las vas a servir ahora, coloca el cheddar en lonchas encima y tapa unos segundos hasta que se funda.",
      "Tuesta el interior del pan. Lava y seca la lechuga y corta el tomate y los pepinillos en rodajas finas. Unta el pan con la mostaza y monta con la lechuga, el tomate, la carne con queso y los pepinillos."
    ],
    "freeze": "Congela las hamburguesas cocinadas con sus jugos y separadas con papel de horno. Reserva para el montaje el pan, el cheddar, la mostaza, la lechuga, el tomate y los pepinillos.",
    "finish": "Calienta la carne descongelada 6–8 minutos en sartén tapada a fuego medio con unas gotas de agua. Gírala a mitad de tiempo. Cuando alcance 75 °C, añade el cheddar y tapa hasta fundirlo. Monta en el pan tostado con mostaza, lechuga, tomate y pepinillos.",
    "side": "Sirve con unas láminas de pepinillo y cebolla morada."
  },
  {
    "id": 39,
    "name": "Hamburguesa de garbanzos y espinacas",
    "desc": "La avena liga los garbanzos y las espinacas. El horno dora los bordes de la hamburguesa y la salsa de yogur y limón refresca cada bocado.",
    "time": 45,
    "active": 18,
    "ingredients": [
      [
        600,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        240,
        "g",
        "espinacas frescas"
      ],
      [
        80,
        "g",
        "copos de avena finos"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        330,
        "g",
        "pan de hamburguesa integral"
      ],
      [
        320,
        "g",
        "yogur griego natural ligero"
      ],
      [
        30,
        "ml",
        "zumo de limón"
      ],
      [
        12,
        "g",
        "perejil fresco"
      ]
    ],
    "steps": [
      "Lava las espinacas y ponlas aún húmedas en una cazuela con el ajo picado. Tapa y cocina a fuego medio 3–4 minutos. Escurre bien las espinacas, pícalas y deja que se templen.",
      "Seca los garbanzos y aplástalos con un tenedor hasta que quede una pasta con algunos tropezones. Incorpora las espinacas, el comino, el pimentón, la avena y una pizca de sal.",
      "Precalienta el horno a 200 °C con calor arriba y abajo. Deja reposar la mezcla 10 minutos para hidratar la avena. Si se desmorona al presionarla, añade unas gotas de agua. Divide en raciones y forma discos de unos 2 cm de grosor con las manos húmedas.",
      "Coloca los discos separados sobre una bandeja con papel de horno. Hornea 20–24 minutos, girándolos con una espátula ancha a mitad de tiempo. Sácalos cuando estén firmes y dorados en los bordes.",
      "Al servir, mezcla el yogur con el zumo de limón y el perejil picado. Tuesta el interior del pan y coloca la hamburguesa entre capas finas de salsa. Sirve la salsa restante aparte."
    ],
    "freeze": "Congela los discos ya dorados en una sola capa o separados por papel de horno para que no se rompan. Deja el pan aparte y prepara la salsa de yogur al servir.",
    "finish": "Calienta la hamburguesa descongelada a fuego medio en sartén tapada unos 3–4 minutos por cara. Destapa al final para recuperar la costra. Mezcla el yogur con el limón y el perejil y monta la hamburguesa en el pan tostado con la salsa.",
    "side": "Añade unas rodajas de pepino fresco para un toque crujiente."
  },
  {
    "id": 40,
    "name": "Bocadillo de pollo al horno con mostaza y yogur",
    "desc": "El pollo se asa con tomillo y limón. La baguette integral se tuesta por dentro para que aguante la salsa de mostaza y las verduras frescas.",
    "time": 35,
    "active": 15,
    "ingredients": [
      [
        640,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        460,
        "g",
        "baguette integral"
      ],
      [
        240,
        "g",
        "yogur griego natural ligero"
      ],
      [
        40,
        "g",
        "mostaza de Dijon"
      ],
      [
        30,
        "ml",
        "zumo de limón"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        240,
        "g",
        "tomate"
      ],
      [
        100,
        "g",
        "cebolla morada"
      ],
      [
        140,
        "g",
        "lechuga romana"
      ]
    ],
    "steps": [
      "Precalienta el horno a 210 °C con calor arriba y abajo. Ralla el ajo y mézclalo con el tomillo, el zumo de limón y una pizca de sal.",
      "Corta el pollo en tiras de 2 cm de grosor. Mézclalas con el adobo de limón y repártelas en una bandeja con papel de horno, sin amontonarlas.",
      "Hornea 14–18 minutos, girando las tiras a mitad de tiempo. Comprueba que el centro de la más gruesa alcance 75 °C. Recoge los jugos de la bandeja y mézclalos con la carne.",
      "El día de comer, bate el yogur con la mostaza. Lava y seca la lechuga y el tomate, corta este en rodajas y la cebolla morada en tiras finas.",
      "Abre la baguette a lo largo y tuesta las caras interiores. Unta con la salsa, coloca la lechuga y añade el pollo caliente, el tomate y la cebolla. Cierra y sirve."
    ],
    "freeze": "Congela solo las tiras de pollo cocinadas con sus jugos. Deja aparte la baguette. Prepara la salsa de yogur y mostaza y corta las verduras justo antes de montar el bocadillo.",
    "finish": "Calienta el pollo descongelado con sus jugos en un cazo tapado 5–7 minutos a fuego medio, hasta que el centro alcance 75 °C. Mientras tanto, mezcla la salsa, corta las verduras y tuesta la baguette. Monta el bocadillo al momento.",
    "side": "Unos pepinillos en vinagre escurridos aportan un contraste ácido y crujiente."
  },
  {
    "id": 41,
    "name": "Bocadillo de lomo y pimientos",
    "desc": "El lomo se cocina en los jugos de los pimientos verdes y el ajo. Tuesta la baguette por dentro para que conserve el punto crujiente.",
    "time": 35,
    "active": 17,
    "ingredients": [
      [
        680,
        "g",
        "lomo de cerdo fresco sin grasa visible"
      ],
      [
        460,
        "g",
        "baguette integral"
      ],
      [
        520,
        "g",
        "pimiento verde"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        80,
        "ml",
        "agua"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ]
    ],
    "steps": [
      "Quita las semillas de los pimientos y córtalos en tiras anchas. Lamina el ajo y corta el lomo a contrafibra en filetes de algo menos de un centímetro.",
      "Pon los pimientos en una sartén antiadherente amplia con el agua y una pizca de sal. Tapa y cocina a fuego medio 10–12 minutos. Incorpora el ajo los últimos 3 minutos y aparta los pimientos, dejando el jugo en la sartén.",
      "Sazona los filetes con tomillo y sal. Colócalos en el jugo de los pimientos y cocina tapado a fuego medio unos 2 minutos por cara. Trabaja por tandas y añade un poco de agua si el fondo se seca.",
      "Junta el lomo y los pimientos y cocina tapado 2–3 minutos más, hasta que la carne alcance 75 °C en el centro y quede un fondo jugoso.",
      "Si lo sirves ahora, abre y tuesta la baguette por dentro. Coloca el lomo sobre la base y reparte por encima los pimientos con el ajo y un poco de su jugo."
    ],
    "freeze": "Congela los filetes de lomo bajo una capa de pimientos con el jugo de la sartén. Guarda la baguette sin rellenar y tuéstala solo al montar el bocadillo.",
    "finish": "Calienta el lomo descongelado con los pimientos y su jugo en sartén tapada a fuego medio 5–7 minutos. Mientras, abre la baguette y tuéstala por dentro. Rellena con los filetes y los pimientos y reparte el jugo sin empapar el pan.",
    "side": "Un poco de tomate rallado sobre el pan justo antes de rellenarlo."
  },
  {
    "id": 42,
    "name": "Albóndigas de ternera con tomate",
    "desc": "Las albóndigas se cuecen en una salsa de tomate y orégano. La miga remojada en leche deja la ternera tierna incluso después de recalentar.",
    "time": 50,
    "active": 22,
    "ingredients": [
      [
        800,
        "g",
        "carne picada de ternera magra"
      ],
      [
        80,
        "g",
        "miga de pan"
      ],
      [
        120,
        "ml",
        "leche semidesnatada"
      ],
      [
        16,
        "g",
        "perejil fresco"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        800,
        "g",
        "tomate triturado"
      ],
      [
        30,
        "g",
        "tomate concentrado"
      ],
      [
        150,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Pica finos la cebolla, el ajo y el perejil. Pon en una cazuela ancha la cebolla, la mitad del ajo, el caldo, los dos tipos de tomate y el orégano. Tapa y cuece a fuego medio-bajo 15 minutos desde que empiece a burbujear.",
      "Mientras tanto, remoja la miga en la leche 5 minutos y aplástala. Mézclala con la ternera, la mitad del perejil, el resto del ajo y una pizca de sal. Forma bolas de unos 4 cm con las manos húmedas.",
      "Tritura la salsa y vuelve a ponerla al fuego. Introduce las albóndigas en una sola capa y cúbrelas con la salsa. Tapa y cocina a fuego bajo 10 minutos sin remover para que no se rompan.",
      "Gíralas con cuidado y cuece 12–15 minutos más, hasta que el centro de la albóndiga más grande alcance 75 °C. Si la salsa espesa demasiado, añade un chorrito de agua caliente. Ajusta la sal e incorpora el resto del perejil."
    ],
    "freeze": "Reparte las albóndigas cocinadas en una sola capa y cúbrelas con la salsa de tomate antes de congelarlas. Deja la salsa un poco suelta para que la miga no absorba todo el líquido.",
    "finish": "Calienta las albóndigas descongeladas con su salsa en un cazo tapado a fuego medio 7–9 minutos. Gíralas a mitad de tiempo y remueve la salsa desde el fondo.",
    "side": "Si quieres aprovechar hasta la última gota de salsa, acompaña con pan integral tostado."
  },
  {
    "id": 43,
    "name": "Ensaladilla de atún y huevo",
    "desc": "Patata tierna, lascas de atún y tiras de pimiento asado. Aplastar parte de la patata ayuda a ligar la ensaladilla con la mayonesa.",
    "time": 30,
    "active": 18,
    "ingredients": [
      [
        800,
        "g",
        "patata pelada"
      ],
      [
        200,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "guisantes congelados"
      ],
      [
        320,
        "g",
        "atún al natural escurrido"
      ],
      [
        4,
        "ud",
        "huevo M"
      ],
      [
        120,
        "g",
        "mayonesa comercial con huevo pasteurizado"
      ],
      [
        100,
        "g",
        "pimiento rojo asado y escurrido"
      ]
    ],
    "steps": [
      "Corta la patata en dados de 1,5 cm y la zanahoria pelada en dados algo más pequeños. Ponlas en una olla con agua fría y sal. Cuando hierva, baja el fuego y cuece 10–13 minutos, hasta que la patata ceda al pincharla.",
      "Mientras tanto, sumerge los huevos con cuidado en un cazo de agua hirviendo. Baja el fuego y cuécelos 11–12 minutos, hasta que la clara y la yema estén firmes y el centro alcance 75 °C. Enfríalos en agua con hielo y pélalos.",
      "Cuece los guisantes en agua hirviendo el tiempo que indique el envase. Escurre muy bien todas las verduras y aplasta con un tenedor una pequeña parte de la patata.",
      "Extiende la verdura en recipientes bajos y refrigérala enseguida. Escurre el pimiento y córtalo en tiras. Deja el atún en su envase sin abrir hasta el montaje."
    ],
    "freeze": "Guarda la verdura, los huevos y el pimiento por separado, tapados a 4 °C o menos. Conserva la mayonesa en frío y monta la ensaladilla en las próximas 24 horas.",
    "finish": "En 4 minutos, escurre el atún, desmenúzalo y mézclalo con la verdura fría y el huevo picado. Incorpora la mayonesa comercial justo antes de comer y coloca las tiras de pimiento encima.",
    "side": "Sirve la ensaladilla con pimiento asado en tiras y un poco de cebollino picado."
  },
  {
    "id": 44,
    "name": "Ensaladilla de pollo y yogur",
    "desc": "El pollo se deshilacha en hebras finas para que se impregne de la salsa de yogur y limón. La manzana recién cortada le da un punto crujiente.",
    "time": 35,
    "active": 20,
    "ingredients": [
      [
        800,
        "g",
        "patata pelada"
      ],
      [
        600,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        200,
        "g",
        "zanahoria"
      ],
      [
        240,
        "g",
        "manzana Golden pelada y sin corazón"
      ],
      [
        300,
        "g",
        "yogur griego natural sin azúcar"
      ],
      [
        30,
        "ml",
        "zumo de limón"
      ],
      [
        12,
        "g",
        "cebollino fresco"
      ],
      [
        12,
        "g",
        "aceite de oliva"
      ]
    ],
    "steps": [
      "Corta la patata en dados de 1,5 cm y la zanahoria pelada en dados pequeños. Cúbrelas con agua fría y sal y cuece 10–13 minutos desde que rompa a hervir. Escurre en cuanto estén tiernas y extiéndelas en un recipiente bajo para refrigerarlas.",
      "Abre la pechuga en filetes de unos 2 cm de grosor. Ponlos en una cazuela, cúbrelos con agua y añade sal. Cuando empiece a hervir, baja el fuego y cocina a hervor suave unos 10–14 minutos, hasta que el centro alcance 75 °C.",
      "Pasa el pollo a un plato limpio y sepáralo en hebras con dos tenedores. Reparte en una capa fina y refrigera enseguida.",
      "Lava, seca y pica el cebollino. Mézclalo con el yogur, el zumo de limón y el aceite hasta obtener una salsa lisa. Deja la manzana entera hasta el momento de comer."
    ],
    "freeze": "Guarda el pollo y las verduras en recipientes bajos y el aliño de yogur en un tarro cerrado. Mantenlos a 4 °C o menos y consume en 24 horas.",
    "finish": "En 4 minutos, lava, pela y descorazona la manzana. Córtala en dados pequeños y pásalos por el aliño para que no se oscurezcan. Incorpora las verduras y el pollo fríos y mezcla con suavidad.",
    "side": "Termina con un poco de cebollino y unas gotas de limón."
  },
  {
    "id": 45,
    "name": "Ensaladilla de langostinos",
    "desc": "Un poco de yema deshecha espesa la mayonesa al limón. Los langostinos se reparten entre el relleno y la superficie para que se noten en cada bocado.",
    "time": 30,
    "active": 15,
    "ingredients": [
      [
        900,
        "g",
        "patata pelada"
      ],
      [
        500,
        "g",
        "langostinos cocidos y pelados"
      ],
      [
        4,
        "ud",
        "huevo M"
      ],
      [
        120,
        "g",
        "mayonesa comercial con huevo pasteurizado"
      ],
      [
        20,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Corta la patata en dados de 1,5 cm. Cúbrelos con agua fría y añade una pizca de sal. Cuando el agua hierva, baja el fuego y cuece 10–13 minutos. Comprueba con un cuchillo que el centro esté tierno.",
      "En otro cazo, introduce los huevos en agua hirviendo y cuece a hervor suave 11–12 minutos. La clara y la yema deben quedar firmes y el centro alcanzar 75 °C. Enfría los huevos en agua con hielo y pélalos.",
      "Escurre bien las patatas. Aplasta ligeramente una parte con un tenedor y extiende el conjunto en una fuente baja. Refrigera enseguida.",
      "Prepara el zumo de limón y guárdalo tapado. Mantén los langostinos ya cocidos y pelados en su envase refrigerado hasta el montaje."
    ],
    "freeze": "Conserva las patatas y los huevos por separado a 4 °C o menos. Guarda en frío los langostinos, el limón y la mayonesa. Consume en 24 horas o antes si lo indica el envase del marisco.",
    "finish": "En 5 minutos, seca los langostinos y trocea la mayoría. Mezcla parte de la yema con la mayonesa comercial y el limón. Incorpora la patata fría, el resto del huevo picado y el marisco. Termina con los langostinos enteros.",
    "side": "Un poco de eneldo fresco picado realza el sabor del marisco."
  },
  {
    "id": 46,
    "name": "Ensalada campera con atún",
    "desc": "Patata en trozos grandes, pimientos crujientes y atún en lascas. El vinagre de Jerez se mezcla con el jugo del tomate justo al servir.",
    "time": 30,
    "active": 18,
    "ingredients": [
      [
        880,
        "g",
        "patata pelada"
      ],
      [
        360,
        "g",
        "atún al natural escurrido"
      ],
      [
        4,
        "ud",
        "huevo M"
      ],
      [
        400,
        "g",
        "tomate de ensalada"
      ],
      [
        140,
        "g",
        "pimiento rojo"
      ],
      [
        120,
        "g",
        "pimiento verde"
      ],
      [
        80,
        "g",
        "cebolla morada"
      ],
      [
        80,
        "g",
        "aceitunas verdes sin hueso escurridas"
      ],
      [
        40,
        "g",
        "aceite de oliva"
      ],
      [
        20,
        "ml",
        "vinagre de Jerez"
      ]
    ],
    "steps": [
      "Corta la patata en trozos de 2 cm, cúbrela con agua fría y añade sal. Lleva a ebullición y cuece a fuego medio-bajo 13–16 minutos, hasta que un cuchillo entre sin resistencia. Escurre y refrigera en una bandeja poco profunda.",
      "En paralelo, introduce los huevos en agua hirviendo y cuécelos a hervor suave 11–12 minutos. Comprueba que clara y yema estén cuajadas y que el centro alcance 75 °C. Enfría en agua con hielo y pela.",
      "Lava y seca los pimientos y los tomates. Retira las semillas de los pimientos y córtalos en dados. Pela la cebolla y córtala en plumas finas. Reserva los tomates enteros.",
      "Agita en un tarro el aceite y el vinagre con una pizca de sal. Escurre las aceitunas y déjalas con la cebolla y los pimientos."
    ],
    "freeze": "Guarda la patata, el huevo y las hortalizas por separado a 4 °C o menos. Reserva el aliño en su tarro y el atún sin abrir. Consume en 24 horas.",
    "finish": "En 5 minutos, trocea el tomate y corta el huevo en gajos. Agita la vinagreta y mezcla la mitad con la patata fría. Añade las verduras y las aceitunas. Reparte el atún escurrido y el huevo por encima y termina con el resto del aliño.",
    "side": "Unos aros de cebolla roja encurtida dan un toque ácido."
  },
  {
    "id": 47,
    "name": "Ensalada de pasta con pollo y pesto",
    "desc": "Las espirales atrapan el pesto y el jugo de los tomates cherry. El pollo se corta una vez cocinado para que llegue jugoso al táper.",
    "time": 30,
    "active": 18,
    "ingredients": [
      [
        320,
        "g",
        "fusilli en seco"
      ],
      [
        520,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        360,
        "g",
        "tomates cherry"
      ],
      [
        100,
        "g",
        "pesto de albahaca envasado"
      ],
      [
        12,
        "g",
        "albahaca fresca"
      ]
    ],
    "steps": [
      "Hierve abundante agua con sal y cuece los fusilli el tiempo que indique el paquete para que queden al dente. Escúrrelos, pásalos brevemente por agua potable fría y vuelve a escurrirlos muy bien.",
      "Extiende los fusilli en una capa fina en recipientes bajos y refrigera enseguida. Al servir, sepáralos con un tenedor antes de mezclarlos con el pesto.",
      "Abre la pechuga en filetes de unos 2 cm. Colócalos en una sartén antiadherente amplia con un fondo fino de agua. Tapa y cocina por tandas a fuego medio 5–6 minutos por cara, hasta alcanzar 75 °C en el centro.",
      "Deja reposar el pollo 2 minutos en un plato limpio. Córtalo en dados sobre una tabla limpia y refrigera en una capa fina. Lava y seca los tomates y la albahaca sin cortarlos."
    ],
    "freeze": "Conserva la pasta y el pollo en recipientes separados a 4 °C o menos. Mantén el pesto en frío y los tomates enteros. Consume el conjunto en un máximo de 24 horas.",
    "finish": "En 4 minutos, corta los tomates por la mitad y mezcla su jugo con el pesto. Si está muy espeso, añade unas gotas de agua fría. Incorpora los fusilli y el pollo fríos y termina con las hojas de albahaca.",
    "side": "Unos piñones tostados en sartén seca añaden un contraste crujiente."
  },
  {
    "id": 48,
    "name": "Ensalada griega de garbanzos",
    "desc": "Garbanzos, pepino fresco y feta desmigado con aceitunas negras. El aliño de limón y orégano se añade al final para que el pepino siga crujiente.",
    "time": 15,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        240,
        "g",
        "queso feta"
      ],
      [
        320,
        "g",
        "pepino"
      ],
      [
        400,
        "g",
        "tomate de ensalada"
      ],
      [
        100,
        "g",
        "cebolla morada"
      ],
      [
        80,
        "g",
        "aceitunas negras sin hueso escurridas"
      ],
      [
        32,
        "g",
        "aceite de oliva"
      ],
      [
        40,
        "ml",
        "zumo de limón"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Enjuaga los garbanzos ya cocidos con agua potable fría y escúrrelos bien. Sécalos con papel de cocina para que la vinagreta se adhiera mejor.",
      "Lava y seca el pepino y el tomate. Corta el pepino en medias lunas gruesas. Si el centro tiene muchas semillas, retíralas con una cucharilla. Reserva el tomate entero.",
      "Corta la cebolla morada en tiras finas y remójalas 5 minutos en agua fría para suavizar su sabor. Escúrrelas bien y júntalas con las aceitunas escurridas y los garbanzos.",
      "Bate el aceite, el zumo de limón y el orégano en un tarro con tapa. Deja el feta en su envase hasta el momento de servir."
    ],
    "freeze": "Refrigera los garbanzos con la cebolla y las aceitunas a 4 °C o menos. Mantén aparte el pepino, el tomate, el feta y la vinagreta. Consume en 24 horas.",
    "finish": "En 3 minutos, trocea el tomate y añádelo a los garbanzos fríos con el pepino. Agita el aliño y mezcla. Desmiga el feta encima y prueba antes de salar, porque el queso y las aceitunas ya son salados.",
    "side": "Prueba con pimiento asado y orégano."
  },
  {
    "id": 49,
    "name": "Tortilla de patata y cebolla",
    "desc": "La patata y la cebolla se cuecen al vapor en el microondas. La tortilla se cuaja tapada, con el centro firme y las láminas de patata tiernas.",
    "time": 45,
    "active": 18,
    "ingredients": [
      [
        900,
        "g",
        "patata pelada"
      ],
      [
        12,
        "ud",
        "huevo M"
      ],
      [
        280,
        "g",
        "cebolla"
      ]
    ],
    "steps": [
      "Pon la patata en láminas de 2–3 mm y la cebolla en juliana fina en una fuente apta para microondas. Añade un chorrito de agua y una pizca de sal y cubre con una tapa que deje salir el vapor.",
      "Cuece a 800 W en tandas de hasta 500 g, unos 8–11 minutos por tanda. Remueve a mitad de tiempo y revisa antes las tandas pequeñas. Si la patata aún no cede al presionarla, prolonga en intervalos de 1 minuto. Escurre bien.",
      "Bate los huevos en un bol limpio y mezcla con la patata y la cebolla. Usa una sartén antiadherente en buen estado que permita una capa de unos 3 cm. Trabaja por tandas si hace falta.",
      "Vierte la mezcla en la sartén, tapa y cocina a fuego medio-bajo 5–7 minutos. Cuando cuajen los bordes, gira la tortilla con un plato llano y cuaja la otra cara 5–7 minutos. Prolonga la cocción hasta que el centro esté firme y alcance 75 °C.",
      "Pasa la tortilla a un plato limpio, distinto del que usaste para girarla. Corta en cuñas y refrigera las que vayas a guardar en recipientes bajos."
    ],
    "freeze": "Guarda las cuñas en una sola capa, tapadas a 4 °C o menos. La patata conserva mejor su textura en la nevera. Consume en 24 horas.",
    "finish": "En 1 minuto, pasa una cuña fría a un plato y sírvela tal cual. Si la quieres caliente, tápala y caliéntala en el microondas a potencia media unos 2–4 minutos, girándola a mitad, hasta alcanzar 75 °C en el centro.",
    "side": "Un tomate maduro en rodajas con vinagre de Jerez le va muy bien."
  },
  {
    "id": 50,
    "name": "Tortilla de patata con calabacín",
    "desc": "El calabacín se cuece y se escurre aparte para que suelte el agua. La tortilla queda jugosa y se corta bien incluso fría.",
    "time": 50,
    "active": 22,
    "ingredients": [
      [
        800,
        "g",
        "patata pelada"
      ],
      [
        12,
        "ud",
        "huevo M"
      ],
      [
        500,
        "g",
        "calabacín"
      ],
      [
        160,
        "g",
        "cebolla"
      ]
    ],
    "steps": [
      "Lava el calabacín y córtalo con piel en medias lunas de medio centímetro. Ponlo en una cazuela con un chorrito de agua. Tapa y cocina a fuego medio 5–7 minutos. Escúrrelo bien en un colador.",
      "Corta la patata en láminas de 2–3 mm y pica la cebolla. Ponlas en una fuente apta para microondas con sal y un chorrito de agua. Tapa dejando salir el vapor y cuece a 800 W en tandas de hasta 500 g, unos 8–11 minutos por tanda. Remueve a mitad, comprueba que la patata esté tierna y escurre.",
      "Bate los huevos y mézclalos con la patata, la cebolla y el calabacín escurrido. Vierte la mezcla en una sartén antiadherente en buen estado, formando una capa de unos 3 cm. Trabaja por tandas si es necesario.",
      "Tapa y cuaja a fuego medio-bajo 5–7 minutos por un lado. Da la vuelta con ayuda de un plato y cocina otros 5–7 minutos. Comprueba que el huevo esté completamente cuajado y que el centro alcance 75 °C.",
      "Desliza la tortilla sobre un plato limpio. Divide en porciones y refrigera enseguida las que vayas a reservar."
    ],
    "freeze": "Conserva la tortilla en un recipiente bajo y cerrado a 4 °C o menos. Separa las porciones para que no se acumule humedad entre ellas. Consume en 24 horas.",
    "finish": "En 2 minutos, seca con papel de cocina cualquier gota que haya soltado el calabacín y sirve la cuña fría. Si la prefieres caliente, caliéntala tapada en el microondas 2–4 minutos a potencia media, hasta alcanzar 75 °C en el centro.",
    "side": "Acompaña con tomate rallado y unas gotas de vinagre."
  },
  {
    "id": 51,
    "name": "Tortilla de patata con pavo y pimientos",
    "desc": "El pavo se cocina con el jugo del pimiento rojo y se mezcla con las láminas de patata al vapor. Una tortilla firme para llevar en porciones.",
    "time": 45,
    "active": 22,
    "ingredients": [
      [
        760,
        "g",
        "patata pelada"
      ],
      [
        8,
        "ud",
        "huevo M"
      ],
      [
        440,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        260,
        "g",
        "pimiento rojo"
      ]
    ],
    "steps": [
      "Corta la patata en láminas de 2–3 mm y ponla en una fuente apta para microondas con sal y un chorrito de agua. Tapa dejando salir el vapor. Cuece a 800 W en tandas de hasta 500 g, unos 8–11 minutos por tanda. Remueve a mitad y escurre cuando esté tierna.",
      "Mientras tanto, lava el pimiento, retira las semillas y córtalo en dados pequeños. Ponlo con un chorrito de agua en una sartén antiadherente, tapa y cuece a fuego medio 5 minutos.",
      "Corta el pavo en dados de 1,5 cm en una tabla aparte. Añádelo al pimiento y cocina tapado 6–8 minutos, removiendo hasta que el centro del dado más grande alcance 75 °C. Escurre el líquido sobrante.",
      "Bate los huevos y mezcla con la patata, el pavo y el pimiento. Vierte en una sartén antiadherente en buen estado formando una capa de unos 3 cm y tapa. Si preparas mucha cantidad, cuaja por tandas.",
      "Cocina a fuego medio-bajo 5–7 minutos, gira con un plato y cuaja otros 5–7 minutos. Comprueba que el centro esté firme y alcance 75 °C. Pasa a un plato limpio, corta en porciones y refrigera enseguida las que vayas a guardar."
    ],
    "freeze": "Reparte las cuñas en recipientes bajos y cerrados a 4 °C o menos. Mantén cualquier acompañamiento aparte para que la tortilla no se humedezca. Consume en 24 horas.",
    "finish": "En 2 minutos, corta la porción fría en dados para comerla de un bocado. Si la prefieres caliente, caliéntala tapada en el microondas 2–4 minutos a potencia media, girándola a mitad, hasta llegar a 75 °C en el centro.",
    "side": "Prueba con pimientos verdes asados aliñados con unas gotas de limón."
  },
  {
    "id": 52,
    "name": "Frittata de espinacas y feta",
    "desc": "El queso feta se dora en la superficie mientras los tomates cherry se asan en su propio jugo. Las espinacas al vapor dan color al corte.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        12,
        "ud",
        "huevo M"
      ],
      [
        400,
        "g",
        "espinacas frescas"
      ],
      [
        240,
        "g",
        "queso feta"
      ],
      [
        300,
        "g",
        "tomates cherry"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Precalienta el horno a 180 °C con calor arriba y abajo. Lava y seca las espinacas y los tomates. Parte los tomates por la mitad y pica la cebolla.",
      "Pon la cebolla en una cazuela con un chorrito de agua. Tapa y cocina a fuego medio 6 minutos. Añade las espinacas por tandas y cuece tapado 3–5 minutos, hasta que pierdan volumen. Escurre bien y presiona suavemente en un colador.",
      "Bate los huevos con el orégano y la mitad del feta desmigado. Incorpora las espinacas y la cebolla. Forra una fuente con papel de horno y vierte la mezcla en una capa de 3–4 cm. Si hace falta, reparte entre varias fuentes.",
      "Coloca los tomates con el corte hacia arriba y desmiga encima el resto del queso. Hornea 20–25 minutos, hasta que el huevo esté totalmente cuajado y el centro alcance 75 °C.",
      "Deja reposar 3 minutos y corta la frittata en porciones con una espátula. Pasa las que quieras guardar a recipientes bajos y refrigera enseguida."
    ],
    "freeze": "Guarda las porciones a 4 °C o menos con los tomates hacia arriba, sin apilarlas. Así evitas que los jugos empapen la superficie. Consume en 24 horas.",
    "finish": "En 1 minuto, pasa la porción fría al plato con una espátula. Para tomarla caliente, cúbrela y caliéntala a potencia media en el microondas unos 2–4 minutos, hasta que el centro alcance 75 °C.",
    "side": "Una rebanada de pan integral tostada al momento añade un toque crujiente."
  },
  {
    "id": 53,
    "name": "Huevos rellenos de atún",
    "desc": "Las yemas se mezclan con atún, limón y mayonesa. El pimentón dulce da color al relleno. Sirve con tomate aliñado y pan integral.",
    "time": 25,
    "active": 15,
    "ingredients": [
      [
        8,
        "ud",
        "huevo M"
      ],
      [
        280,
        "g",
        "atún al natural escurrido"
      ],
      [
        80,
        "g",
        "mayonesa comercial con huevo pasteurizado"
      ],
      [
        20,
        "ml",
        "zumo de limón"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        320,
        "g",
        "tomate de ensalada"
      ],
      [
        20,
        "g",
        "aceite de oliva"
      ],
      [
        232,
        "g",
        "pan integral"
      ]
    ],
    "steps": [
      "Baja los huevos con una cuchara a un cazo de agua hirviendo. Mantén un hervor suave 11–12 minutos, hasta que la clara y la yema estén firmes y el centro alcance 75 °C.",
      "Enfría los huevos en agua con hielo. Pélalos y sécalos con papel de cocina. Guárdalos enteros en un recipiente limpio y refrigéralos enseguida.",
      "Lava y seca los tomates y déjalos enteros hasta servir.",
      "Mezcla el aceite con la mitad del zumo de limón para aliñar el tomate. Reserva el resto del zumo aparte para el relleno. Deja la lata de atún cerrada hasta servir."
    ],
    "freeze": "Conserva a 4 °C o menos los huevos, las verduras, el limón, el aliño y la mayonesa, todo por separado. Deja el pan fuera de la nevera, bien envuelto. Monta y consume en 24 horas.",
    "finish": "En 6 minutos, parte los huevos fríos a lo largo. Machaca las yemas con el atún escurrido, el limón reservado y la mayonesa comercial. Rellena las claras y espolvorea el pimentón. Sirve con el pan y el tomate en gajos aliñado.",
    "side": "Puedes añadir alcaparras escurridas y picadas al relleno si te gusta el punto ácido."
  },
  {
    "id": 54,
    "name": "Pastel de calabacín y pollo",
    "desc": "El calabacín se escurre bien antes de mezclarlo con el pollo y el huevo. La mozzarella se dora en el horno y protege el interior.",
    "time": 55,
    "active": 23,
    "ingredients": [
      [
        600,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        800,
        "g",
        "calabacín"
      ],
      [
        8,
        "ud",
        "huevo M"
      ],
      [
        160,
        "g",
        "mozzarella rallada"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Corta el pollo en filetes de unos 2 cm y cúbrelos con agua con sal. Cuando empiece a hervir, baja el fuego y cocina a hervor suave 10–14 minutos, hasta alcanzar 75 °C en el centro. Desmenuza el pollo con dos tenedores en un plato limpio.",
      "Mientras se cuece el pollo, precalienta el horno a 190 °C con calor arriba y abajo. Lava el calabacín y rállalo grueso con la piel. Envuélvelo en un paño limpio y exprímelo bien para quitar el exceso de agua.",
      "Pon la cebolla picada con un chorrito de agua en una cazuela tapada y cuece 6 minutos a fuego medio. Añade el calabacín y cocina 4 minutos más. Escurre las verduras en un colador y presiona para eliminar el exceso de líquido.",
      "Bate los huevos con el orégano y la mitad de la mozzarella. Mezcla con el pollo y las verduras. Pasa a una fuente forrada con papel de horno formando una capa de unos 4 cm. Reparte en varias fuentes si hace falta y cubre con el queso restante.",
      "Hornea 25–30 minutos, hasta que el queso esté dorado, el huevo cuajado y el centro a 75 °C. Deja reposar 5 minutos antes de cortar y refrigera las porciones que guardes en recipientes bajos."
    ],
    "freeze": "Coloca las porciones en una sola capa con el gratinado hacia arriba. Consérvalas tapadas a 4 °C o menos y consume en 24 horas. El calabacín suelta agua si se congela.",
    "finish": "Pasa la porción fría a un plato apto para microondas. Cúbrela y calienta a potencia media 3–5 minutos, girándola a mitad de tiempo. Comprueba que el centro alcance 75 °C. Para recuperar el dorado, gratina 1 minuto en una fuente apta para horno.",
    "side": "Una ensalada de tomate y albahaca fresca combina bien con la mozzarella."
  },
  {
    "id": 55,
    "name": "Pizza de pollo barbacoa",
    "desc": "La cebolla morada se tuesta por los bordes y la salsa barbacoa se carameliza sobre los dados de pollo. Una capa fina de queso los protege del calor.",
    "time": 55,
    "active": 18,
    "ingredients": [
      [
        520,
        "g",
        "masa fresca fina para pizza"
      ],
      [
        360,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        180,
        "g",
        "mozzarella rallada"
      ],
      [
        120,
        "g",
        "salsa barbacoa"
      ],
      [
        100,
        "g",
        "cebolla morada"
      ]
    ],
    "steps": [
      "Precalienta el horno a 220 °C con calor inferior. Corta la cebolla morada en plumas finas y el pollo en dados de 1,5 cm.",
      "Cocina el pollo en una sartén antiadherente con un chorrito de agua a fuego medio por tandas, de 5 a 7 minutos por tanda. Comprueba que llegue a 75 °C en el centro y mézclalo con un tercio de la salsa barbacoa.",
      "Desenrolla la masa fría sobre su papel de horno. Extiende la salsa restante en una capa fina, sin llegar al borde. Reparte la mitad del queso, el pollo y la cebolla. Termina con el resto de la mozzarella.",
      "Hornea por tandas de 15 a 20 minutos, según el grosor y las indicaciones del envase. Activa también el calor superior los últimos 3 minutos y saca la pizza cuando la base esté dorada y el queso burbujee."
    ],
    "freeze": "Corta la pizza horneada en raciones y déjalas unos minutos sobre una rejilla antes de enfriarlas en la nevera. Congela cada porción bien envuelta, con el pollo, el queso y la salsa.",
    "finish": "Coloca la porción descongelada sobre una bandeja ya caliente a 190 °C durante 7–9 minutos. Comprueba que el pollo esté caliente por dentro y sirve sin añadir más salsa.",
    "side": "Corta unas rodajas de tomate y alíñalas con orégano."
  },
  {
    "id": 56,
    "name": "Pizza de atún y aceitunas",
    "desc": "El orégano perfuma el tomate reducido. El atún queda en lascas jugosas bajo la mozzarella y las aceitunas negras aportan el toque salado.",
    "time": 60,
    "active": 15,
    "ingredients": [
      [
        520,
        "g",
        "masa fresca fina para pizza"
      ],
      [
        300,
        "g",
        "atún al natural escurrido"
      ],
      [
        320,
        "g",
        "tomate triturado"
      ],
      [
        180,
        "g",
        "mozzarella rallada"
      ],
      [
        100,
        "g",
        "cebolla morada"
      ],
      [
        64,
        "g",
        "aceitunas negras sin hueso escurridas"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Precalienta el horno a 220 °C con calor inferior. Cocina el tomate con el orégano en una sartén amplia a fuego medio de 8 a 10 minutos, hasta que al pasar la espátula quede un surco breve.",
      "Escurre bien el atún y sepáralo en lascas grandes. Corta la cebolla en aros finos y las aceitunas en rodajas. Deja que el tomate pierda el exceso de vapor.",
      "Desenrolla la masa fría sobre su papel de horno, extiende el tomate y distribuye el atún. Cubre con la mozzarella y reparte la cebolla y las aceitunas por encima.",
      "Hornea por tandas a 220 °C de 15 a 20 minutos o el tiempo que indique el envase. Enciende también el calor superior los últimos 3 minutos para dorar el queso y comprueba que la base esté crujiente."
    ],
    "freeze": "Congela la pizza ya horneada, con el atún y las aceitunas. Enfría las porciones sobre una rejilla y envuélvelas por separado para que el queso no se pegue.",
    "finish": "Pasa la porción descongelada al horno precalentado a 190 °C durante 6–9 minutos. Sácala cuando el queso vuelva a fundirse y el centro esté bien caliente. Ya lleva todos los ingredientes.",
    "side": "Un pepino en rodajas con vinagre de Jerez y pimienta negra."
  },
  {
    "id": 57,
    "name": "Pizza de pavo y champiñones",
    "desc": "Cocinar las láminas de champiñón antes de montar la pizza evita que suelten agua sobre la masa. El pavo se hornea entre el tomate y el queso.",
    "time": 65,
    "active": 22,
    "ingredients": [
      [
        520,
        "g",
        "masa fresca fina para pizza"
      ],
      [
        360,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        320,
        "g",
        "champiñones"
      ],
      [
        300,
        "g",
        "tomate triturado"
      ],
      [
        180,
        "g",
        "mozzarella rallada"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Precalienta el horno a 220 °C con calor inferior. Limpia y lamina los champiñones. Cocínalos en una sartén antiadherente amplia en su propio jugo a fuego medio de 4 a 6 minutos por tanda, hasta que se evapore el agua. Reserva.",
      "Corta el pavo en dados de 1,5 cm y sazona ligeramente. Cocínalo en la misma sartén con un chorrito de agua a fuego medio por tandas, de 6 a 8 minutos por tanda. Comprueba que el centro alcance 75 °C y retíralo a un plato limpio.",
      "Vierte el tomate y el orégano en la misma sartén. Mezcla con los jugos del pavo y reduce a fuego medio de 7 a 9 minutos, hasta que el tomate se pueda untar.",
      "Desenrolla la masa sobre su papel de horno y cúbrela con la salsa. Reparte el pavo, la mozzarella y los champiñones en una capa uniforme.",
      "Hornea por tandas de 15 a 20 minutos, según el envase. Enciende también el calor superior los últimos 3 minutos para dorar los bordes del champiñón. Comprueba que la masa esté cocida por debajo."
    ],
    "freeze": "Deja que salga el vapor por debajo de la pizza horneada en una rejilla. Congela las porciones frías con el pavo y los champiñones, separadas por papel de horno en una bolsa cerrada.",
    "finish": "Recalienta la porción descongelada sobre una bandeja caliente a 190 °C durante 7–9 minutos. Cuando el pavo esté bien caliente y la base firme, sírvela tal cual.",
    "side": "Un toque de pimienta y lascas de parmesano al sacar la pizza."
  },
  {
    "id": 58,
    "name": "Pizza margarita con albahaca",
    "desc": "La mozzarella fresca se funde en pequeños charcos sobre una salsa espesa de tomate. La albahaca se añade al final para conservar su aroma.",
    "time": 60,
    "active": 15,
    "ingredients": [
      [
        520,
        "g",
        "masa fresca fina para pizza"
      ],
      [
        400,
        "g",
        "mozzarella fresca escurrida"
      ],
      [
        420,
        "g",
        "tomate triturado"
      ],
      [
        12,
        "g",
        "albahaca fresca"
      ]
    ],
    "steps": [
      "Precalienta el horno a 220 °C con calor inferior. Trocea la mozzarella con las manos, déjala escurrir en un colador unos 15 minutos y sécala con papel de cocina.",
      "Mientras escurre, cocina el tomate con una pizca de sal a fuego medio de 10 a 12 minutos. Remueve hasta que espese y no quede agua alrededor.",
      "Desenrolla la masa fría sobre su papel de horno y extiende el tomate sin cubrir el borde. Hornea por tandas a 220 °C durante 9–12 minutos, hasta que la base empiece a tomar color.",
      "Reparte la mozzarella escurrida sobre el tomate y termina de hornear con calor arriba y abajo otros 6–8 minutos, respetando el tiempo total del envase. Cuando el queso burbujee y la base esté dorada, retira y añade albahaca solo a las raciones que vayas a comer."
    ],
    "freeze": "Congela las porciones ya horneadas y frías, con el tomate y la mozzarella. Envuelve cada una por separado y deja la albahaca fresca para el día de servir.",
    "finish": "Calienta la porción descongelada en el horno ya caliente a 190 °C durante 6–8 minutos. Cuando el centro esté caliente, añade las hojas de albahaca recién lavadas y secas.",
    "side": "Sirve recién horneada, con el borde crujiente y el queso aún fundido."
  },
  {
    "id": 59,
    "name": "Pizza de pollo al pesto",
    "desc": "Una capa fina de pesto de albahaca bajo la mozzarella da sabor a toda la base. Los tomates cherry se asan con el corte hacia arriba.",
    "time": 55,
    "active": 18,
    "ingredients": [
      [
        520,
        "g",
        "masa fresca fina para pizza"
      ],
      [
        320,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        160,
        "g",
        "mozzarella rallada"
      ],
      [
        80,
        "g",
        "pesto de albahaca"
      ],
      [
        240,
        "g",
        "tomates cherry"
      ]
    ],
    "steps": [
      "Precalienta el horno a 220 °C con calor inferior. Lava los tomates, pártelos por la mitad y déjalos con el corte hacia abajo sobre papel absorbente mientras preparas el pollo.",
      "Corta el pollo en dados de 1,5 cm. Cocínalos en una sartén antiadherente tapada con una cucharada de agua a fuego medio, de 5 a 7 minutos por tanda, hasta que el centro alcance 75 °C. Retira a un plato limpio.",
      "Desenrolla la masa fría sobre su papel de horno. Extiende el pesto dejando el borde libre, distribuye el pollo y cubre con la mozzarella. Coloca los tomates con el corte hacia arriba.",
      "Hornea por tandas a 220 °C durante 15–20 minutos, según el envase. Activa también el calor superior los últimos 3 minutos. Retira cuando el borde esté dorado y los tomates, ligeramente arrugados."
    ],
    "freeze": "Congela la pizza ya horneada con el pesto y los tomates. Enfríala en una rejilla y guarda cada ración en un recipiente bajo para evitar aplastar los cherry.",
    "finish": "Calienta la porción descongelada 7–9 minutos en el horno precalentado a 190 °C. Deja que el calor llegue al centro del pollo y sirve con el pesto que lleva bajo el queso.",
    "side": "Acompaña con bastones de zanahoria y una salsa de yogur."
  },
  {
    "id": 60,
    "name": "Pizza de verduras asadas",
    "desc": "El pimiento rojo y la cebolla se caramelizan antes de tocar la masa. El calabacín se asa en rodajas finas para que la base quede crujiente.",
    "time": 75,
    "active": 20,
    "ingredients": [
      [
        520,
        "g",
        "masa fresca fina para pizza"
      ],
      [
        300,
        "g",
        "mozzarella rallada"
      ],
      [
        320,
        "g",
        "calabacín"
      ],
      [
        240,
        "g",
        "pimiento rojo"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        280,
        "g",
        "tomate triturado"
      ],
      [
        20,
        "g",
        "aceite de oliva"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Precalienta el horno a 220 °C con calor arriba y abajo. Corta el calabacín en rodajas de 4 mm, el pimiento sin semillas en tiras y la cebolla en plumas.",
      "Mezcla las verduras con el aceite y una pizca de sal. Extiéndelas en bandejas sin amontonar y ásalas 18–22 minutos, dándoles la vuelta a mitad de tiempo. Escurre los jugos que hayan soltado.",
      "Mientras se asan, reduce el tomate con el orégano en una sartén a fuego medio de 7 a 9 minutos. Remueve hasta que quede espeso.",
      "Cambia a calor inferior. Desenrolla la masa fría sobre su papel de horno, extiende el tomate y reparte la mozzarella y las verduras asadas.",
      "Hornea por tandas a 220 °C durante 15–20 minutos o el tiempo indicado en el envase. Activa también el calor superior al final para dorar el queso. Comprueba que la base esté firme antes de sacarla."
    ],
    "freeze": "Congela la pizza con todas las verduras ya asadas. Enfría las porciones sobre una rejilla y guárdalas planas, separadas con papel de horno dentro de una bolsa cerrada.",
    "finish": "Pon la porción descongelada sobre una bandeja ya caliente a 200 °C durante 7–9 minutos. Así la base recupera firmeza sin añadir aceite. Comprueba que esté caliente en el centro y sirve.",
    "side": "Mezcla yogur natural con albahaca picada y unas gotas de limón para mojar los bordes de la pizza."
  },
  {
    "id": 61,
    "name": "Berenjenas rellenas de ternera",
    "desc": "La pulpa asada se mezcla con la ternera y el tomate para dar jugosidad al relleno. La mozzarella se dora sobre las medias berenjenas.",
    "time": 65,
    "active": 25,
    "ingredients": [
      [
        1200,
        "g",
        "berenjena"
      ],
      [
        600,
        "g",
        "carne picada de ternera magra"
      ],
      [
        400,
        "g",
        "tomate triturado"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        160,
        "g",
        "mozzarella rallada"
      ],
      [
        12,
        "g",
        "aceite de oliva"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Precalienta el horno a 200 °C. Parte las berenjenas a lo largo, marca la pulpa en rombos sin romper la piel y pincela con el aceite. Asa con el corte hacia abajo de 25 a 30 minutos, hasta que la pulpa ceda al presionarla.",
      "Pica la cebolla y el ajo. Ponlos en una sartén antiadherente con un chorrito de agua. Tapa y deja que se ablanden 7 minutos a fuego medio. Resérvalos con sus jugos.",
      "En la misma sartén cocina la ternera por tandas de 5 a 7 minutos, deshaciendo los grumos. Incorpora la cebolla y el ajo con sus jugos, el tomate y el orégano. Cocina a fuego medio 10 minutos, hasta que espese y la carne alcance 75 °C en el centro.",
      "Saca la pulpa de las berenjenas con una cuchara dejando un borde firme. Pícala y saltéala con la carne 3–4 minutos. Ajusta la sal y reparte el relleno en las mitades, formando un pequeño montículo.",
      "Cubre con mozzarella y hornea a 200 °C de 10 a 12 minutos. Si hace falta, activa el gratinador al final hasta que el queso tenga manchas doradas."
    ],
    "freeze": "Congela las mitades rellenas y gratinadas una vez frías. Usa recipientes rígidos y guarda el jugo que quede en la fuente bajo la berenjena para que el relleno se mantenga tierno.",
    "finish": "Calienta la ración descongelada en un plato apto para microondas con tapa ventilada, 5–8 minutos a 800 W. Gira el plato a mitad de tiempo y comprueba que el centro del relleno llegue a 75 °C. Si quieres dorar el queso, pasa a una fuente apta para horno y gratina 2–3 minutos.",
    "side": "Una tostada de pan de pueblo para recoger el jugo del relleno."
  },
  {
    "id": 62,
    "name": "Pimientos rellenos de pavo",
    "desc": "Las mitades de pimiento rojo se asan antes de rellenarlas. El maíz dulce contrasta con el pimentón ahumado y el queso fundido.",
    "time": 55,
    "active": 22,
    "ingredients": [
      [
        1000,
        "g",
        "pimiento rojo"
      ],
      [
        640,
        "g",
        "carne picada de pavo"
      ],
      [
        240,
        "g",
        "maíz dulce cocido y escurrido"
      ],
      [
        360,
        "g",
        "tomate triturado"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        160,
        "g",
        "mozzarella rallada"
      ],
      [
        7,
        "g",
        "aceite de oliva"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ]
    ],
    "steps": [
      "Precalienta el horno a 200 °C. Escoge pimientos anchos, córtalos por la mitad a lo largo y retira semillas y nervios. Pincela con el aceite y asa con el hueco hacia arriba 15–18 minutos. Vuelca el agua que se acumule dentro.",
      "Pica la cebolla y el ajo. Ponlos en una sartén antiadherente con un chorrito de agua. Tapa y deja que se ablanden 7 minutos a fuego medio. Resérvalos con sus jugos.",
      "Cocina la carne de pavo en la misma sartén a fuego medio-alto por tandas de 5–6 minutos, separándola con una espátula. Incorpora la cebolla y el ajo con sus jugos y el pimentón y vierte enseguida el tomate.",
      "Cocina a fuego medio 8–10 minutos, hasta que el pavo alcance 75 °C en el centro y la salsa espese. Añade el maíz escurrido, mezcla y prueba de sal.",
      "Rellena las mitades de pimiento, cubre con la mozzarella y hornea a 200 °C de 15 a 18 minutos. El queso debe quedar dorado y los pimientos tiernos pero firmes."
    ],
    "freeze": "Congela las mitades ya asadas con todo el relleno y el gratinado. Colócalas frías y con el hueco hacia arriba en un recipiente rígido para que conserven la forma.",
    "finish": "Pon la ración descongelada en un recipiente apto para microondas con tapa ventilada, con el queso hacia arriba. Calienta 6–9 minutos a 800 W, girando el recipiente a mitad, hasta que el relleno llegue a 75 °C. Para recuperar el gratinado, pasa a una fuente de horno y gratina 2 minutos.",
    "side": "Un poco de aguacate machacado con lima para acompañar el pimiento."
  },
  {
    "id": 63,
    "name": "Lasaña de berenjena y pollo",
    "desc": "Las láminas de berenjena asada sustituyen a la pasta. Una boloñesa espesa de pollo y una capa de mozzarella mantienen el corte limpio.",
    "time": 80,
    "active": 30,
    "ingredients": [
      [
        1200,
        "g",
        "berenjena"
      ],
      [
        640,
        "g",
        "carne picada de pollo"
      ],
      [
        640,
        "g",
        "tomate triturado"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        200,
        "g",
        "mozzarella rallada"
      ],
      [
        14,
        "g",
        "aceite de oliva"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Precalienta el horno a 210 °C. Corta las berenjenas a lo largo en láminas de 5 mm. Pincélalas con el aceite y ásalas en una sola capa durante 17–22 minutos por tanda. Dales la vuelta a mitad de tiempo y retira cuando estén flexibles.",
      "Pica la cebolla y el ajo. Ponlos en una sartén antiadherente con un chorrito de agua. Tapa y deja que se ablanden 7 minutos a fuego medio. Resérvalos con sus jugos.",
      "Cocina el pollo a fuego medio-alto en la misma sartén, por tandas de 5–6 minutos. Deshaz los grumos y añade la cebolla y el ajo con sus jugos, el tomate y el orégano. Cocina destapado 15 minutos hasta que la salsa espese y la carne alcance 75 °C. Prueba de sal.",
      "Baja el horno a 190 °C. Reparte un poco de boloñesa en el fondo de la fuente y alterna láminas de berenjena, pollo y mozzarella. Termina con una capa generosa de queso.",
      "Hornea 20–25 minutos, hasta que la salsa burbujee por los bordes y la superficie se dore. Deja reposar 10 minutos para poder cortar las raciones sin desmontar las capas."
    ],
    "freeze": "Congela la lasaña ya montada y horneada. Guarda cada corte frío en un recipiente ajustado y reparte el tomate que quede en la fuente alrededor de los bordes.",
    "finish": "Pon el corte descongelado con su salsa en un plato apto para microondas, bajo una tapa ventilada. Calienta 6–9 minutos a 800 W, girando a mitad de tiempo, hasta alcanzar 75 °C en el centro de las capas. Para dorar el queso, pasa a una fuente de horno y gratina 2–3 minutos.",
    "side": "Unos pimientos rojos asados con ajo y vinagre de Jerez."
  },
  {
    "id": 64,
    "name": "Canelones de calabacín y ricota",
    "desc": "Las cintas de calabacín envuelven un relleno de espinacas, ricota y parmesano. Los rollitos se gratinan sobre una cama de tomate.",
    "time": 65,
    "active": 32,
    "ingredients": [
      [
        1200,
        "g",
        "calabacín"
      ],
      [
        500,
        "g",
        "ricota"
      ],
      [
        320,
        "g",
        "espinacas frescas"
      ],
      [
        500,
        "g",
        "tomate triturado"
      ],
      [
        120,
        "g",
        "mozzarella rallada"
      ],
      [
        60,
        "g",
        "parmesano rallado"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        10,
        "g",
        "aceite de oliva"
      ]
    ],
    "steps": [
      "Precalienta el horno a 200 °C. Corta los calabacines a lo largo en cintas de 3 mm y pica los recortes. Pincela las cintas con el aceite y hornéalas en una sola capa 8–10 minutos por tanda, hasta que se doblen sin romperse. Sécalas con papel de cocina.",
      "Pon en un cazo el ajo picado, los recortes de calabacín y un chorrito de agua. Tapa y cuece 4 minutos a fuego medio. Incorpora el tomate y cocina destapado 12–15 minutos, hasta que espese. Tritura y extiende la salsa en el fondo de una fuente de horno.",
      "Saltea las espinacas lavadas en una sartén amplia 3–4 minutos, hasta que se ablanden. Escúrrelas, apriétalas bien en un colador y pícalas. Mezcla con la ricota escurrida y el parmesano y prueba de sal.",
      "Solapa ligeramente las cintas más estrechas para formar tiras anchas. Pon un poco del relleno en un extremo de cada tira y enrolla sin apretar. Coloca los rollitos sobre el tomate con el cierre hacia abajo.",
      "Reparte la mozzarella por encima y hornea a 200 °C de 18 a 22 minutos, hasta que el tomate burbujee y la superficie esté dorada. Deja reposar 5 minutos antes de repartir."
    ],
    "freeze": "Congela los rollitos ya gratinados con su base de tomate. Colócalos fríos en una sola capa dentro de un recipiente rígido para que la ricota no se salga al moverlos.",
    "finish": "Coloca los rollitos descongelados sobre su tomate en un plato apto para microondas. Cubre con tapa ventilada y calienta 5–8 minutos a 800 W, girando el plato a mitad de tiempo, hasta que el relleno alcance 75 °C. Si quieres, pasa a una fuente de horno y gratina 2 minutos.",
    "side": "Un trozo de pan tostado con ajo y unas gotas de aceite de oliva."
  },
  {
    "id": 65,
    "name": "Macarrones con atún y tomate",
    "desc": "La salsa de tomate se cocina despacio y el atún entra en el último minuto. Cuece los macarrones al servir para que mantengan la mordida.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        360,
        "g",
        "macarrones finos secos de cocción rápida"
      ],
      [
        400,
        "g",
        "atún al natural escurrido"
      ],
      [
        800,
        "g",
        "tomate triturado"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Pica muy finos la cebolla y el ajo. Cocina la cebolla con un chorrito de agua en una sartén tapada a fuego medio durante 8 minutos, hasta que esté transparente.",
      "Añade el ajo y remueve 30 segundos. Vierte el tomate y el orégano. Cocina a fuego medio-bajo 20–25 minutos con la tapa entreabierta, removiendo de vez en cuando, hasta que la salsa cubra el dorso de la cuchara.",
      "Escurre bien el atún, sepáralo en lascas y mézclalo con el tomate. Calienta 1 minuto a fuego suave y prueba de sal antes de repartir la salsa.",
      "Para comer en el momento, cuece solo los macarrones que vayas a servir en agua hirviendo con sal según el envase. Escúrrelos al dente y mézclalos con su parte de salsa y un chorrito de agua de cocción."
    ],
    "freeze": "Congela solo la salsa, con las lascas de atún sumergidas en el tomate. Guarda los macarrones secos en la despensa. Cada ración de salsa se combina con 90 g de pasta seca.",
    "finish": "Calienta la salsa descongelada en una sartén tapada 6–8 minutos a fuego medio. A la vez cuece 90 g de macarrones rápidos por ración según el envase. Escurre y mezcla con la salsa caliente y un poco del agua de cocción.",
    "side": "Unos tomates aliñados con vinagre, pimienta y hojas de albahaca."
  },
  {
    "id": 66,
    "name": "Espaguetis con albóndigas de pavo",
    "desc": "La miga remojada en leche deja las albóndigas tiernas al recalentar. El tomate se cocina con la carne y se mezcla con la pasta recién cocida.",
    "time": 55,
    "active": 28,
    "ingredients": [
      [
        300,
        "g",
        "espaguetis finos secos de cocción rápida"
      ],
      [
        600,
        "g",
        "carne picada de pavo"
      ],
      [
        40,
        "g",
        "miga de pan"
      ],
      [
        60,
        "ml",
        "leche semidesnatada"
      ],
      [
        800,
        "g",
        "tomate triturado"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        12,
        "g",
        "perejil fresco"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Remoja la miga en la leche 5 minutos y aplástala. Mézclala con el pavo, la mitad del ajo rallado, el perejil picado y una pizca de sal. Con las manos húmedas forma albóndigas de unos 3 cm.",
      "Reserva las albóndigas tapadas en la nevera. En una cazuela ancha pon la cebolla y el resto del ajo muy picados con un chorrito de agua. Tapa y deja que se ablanden a fuego medio 7 minutos.",
      "Añade el tomate y el orégano y cocina 8 minutos a fuego medio. Si está muy espeso, añade un poco de agua para que la salsa cubra las albóndigas.",
      "Introduce las albóndigas crudas en la salsa caliente en una capa y cuece con la tapa entreabierta 20–25 minutos a fuego suave. Gíralas con cuidado a mitad de cocción y comprueba que la más grande llegue a 75 °C en el centro. Ajusta la sal.",
      "Si vas a comer ahora, cuece solo los espaguetis que necesites siguiendo el envase. Escúrrelos al dente, mézclalos con parte del tomate y reparte las albóndigas por encima."
    ],
    "freeze": "Congela las albóndigas ya cocinadas en raciones individuales, bien cubiertas de tomate. Deja los espaguetis secos en la despensa y calcula 75 g por ración para el día de servir.",
    "finish": "Calienta las albóndigas descongeladas con su salsa en un cazo tapado a fuego medio 7–9 minutos, girándolas hasta que el centro llegue a 75 °C. Mientras, cuece 75 g de espaguetis rápidos por ración según el envase. Escurre, mezcla con el tomate y coloca la carne encima.",
    "side": "Unos champiñones laminados y dorados en sartén con ajo."
  },
  {
    "id": 67,
    "name": "Ensalada de ternera con patata y pimientos",
    "desc": "La patata templada absorbe la vinagreta de mostaza. El pimiento asado aporta dulzor y la cebolla morada, un toque crujiente.",
    "time": 25,
    "active": 20,
    "ingredients": [
      [
        680,
        "g",
        "filetes de ternera para plancha"
      ],
      [
        960,
        "g",
        "patata pelada"
      ],
      [
        320,
        "g",
        "pimiento rojo asado y escurrido"
      ],
      [
        120,
        "g",
        "cebolla morada"
      ],
      [
        32,
        "g",
        "aceite de oliva"
      ],
      [
        30,
        "ml",
        "vinagre de Jerez"
      ],
      [
        24,
        "g",
        "mostaza de Dijon"
      ]
    ],
    "steps": [
      "Corta la ternera en tiras de unos 2 cm de ancho, en sentido perpendicular a las fibras. Seca con papel de cocina, sazona ligeramente.",
      "Dora las tiras en una sartén antiadherente amplia a fuego medio, en tandas de 4–6 minutos. Gíralas hasta que estén bien hechas y alcancen 75 °C en el centro. Pásalas a un plato limpio y recoge los jugos de la sartén con unas gotas de agua.",
      "El día de comer, corta la patata pelada en dados de 1,5 cm. Extiéndelos en una fuente apta para microondas con un chorrito de agua y tapa dejando salir el vapor. Cocina a 800 W unos 5–7 minutos por ración, en tandas pequeñas. Remueve a mitad de tiempo y comprueba que estén tiernos.",
      "Corta el pimiento en tiras y la cebolla en plumas finas. Bate la mostaza con el vinagre y el aceite. Escurre la patata y mézclala aún templada con la vinagreta.",
      "Incorpora el pimiento y la cebolla, mezcla con cuidado para no romper los dados y coloca encima las tiras de ternera."
    ],
    "freeze": "Congela únicamente la ternera cocinada con sus jugos. Prepara la patata en el microondas el día de comer y añade entonces los pimientos, la cebolla y la vinagreta.",
    "finish": "Descongela la carne en la nevera. Mientras cueces la patata en el microondas, calienta solo la ternera con sus jugos en sartén tapada 4–6 minutos a fuego medio, hasta que el centro alcance 75 °C. Mezcla la patata templada con la vinagreta, el pimiento y la cebolla y coloca encima la carne.",
    "side": "Puedes añadir unas alcaparras escurridas para contrastar con el dulzor del pimiento."
  },
  {
    "id": 68,
    "name": "Ensalada mexicana de carne picada",
    "desc": "La ternera dorada con comino se mezcla en el plato con alubias negras, maíz dulce y aguacate. La lima se exprime justo al servir.",
    "time": 25,
    "active": 20,
    "ingredients": [
      [
        600,
        "g",
        "carne picada de ternera magra"
      ],
      [
        360,
        "g",
        "alubias negras cocidas y escurridas"
      ],
      [
        240,
        "g",
        "maíz dulce escurrido"
      ],
      [
        400,
        "g",
        "tomate"
      ],
      [
        240,
        "g",
        "aguacate sin piel ni hueso"
      ],
      [
        2,
        "ud",
        "lima"
      ],
      [
        12,
        "g",
        "aceite de oliva"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        60,
        "ml",
        "agua"
      ]
    ],
    "steps": [
      "Si partes de alubias negras secas, remójalas 12–16 horas y cuécelas en agua nueva siguiendo el envase hasta que estén tiernas. Pesa la cantidad de la receta ya cocida y escurrida. El tiempo indicado no incluye esta preparación.",
      "Calienta una sartén antiadherente amplia a fuego medio. Añade la ternera por tandas, deja que coja color antes de remover y deshaz los grumos con una espátula. Dora unos 5 minutos por tanda.",
      "Junta toda la carne en la sartén, sazona y espolvorea el comino y el pimentón. Añade enseguida el agua y raspa el fondo. Cocina 2–3 minutos más hasta que la ternera alcance 75 °C y quede un poco de jugo.",
      "El día de servir, enjuaga las alubias y escúrrelas junto con el maíz. Lava el tomate y córtalo en dados. Mezcla las alubias, el maíz y el tomate en una fuente amplia.",
      "Abre el aguacate, córtalo en dados y rocíalo con parte de la lima. Bate el resto del zumo con el aceite y una pizca de sal.",
      "Incorpora el aguacate a la mezcla de alubias y maíz, vierte el aliño y remueve con cuidado. Reparte la ternera templada por encima justo antes de comer."
    ],
    "freeze": "Congela únicamente la ternera cocinada con el jugo de las especias. Escurre las conservas, corta las hortalizas y el aguacate y prepara el aliño de lima el día de servir.",
    "finish": "Una vez descongelada en la nevera, calienta solo la carne con sus jugos 5–6 minutos a fuego medio. Remueve y comprueba que alcance 75 °C en el centro. Reparte sobre la base fría de alubias, maíz, tomate y aguacate. Termina con el aliño de lima.",
    "side": "Prueba con unos aros de jalapeño en vinagre si te apetece picante."
  },
  {
    "id": 69,
    "name": "Ensalada de pasta con pavo y mozzarella",
    "desc": "Los fusilli recogen el jugo de los tomates cherry y la vinagreta de orégano. Las bolitas de mozzarella se añaden al final para que sigan frescas.",
    "time": 25,
    "active": 18,
    "ingredients": [
      [
        600,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        260,
        "g",
        "fusilli en seco"
      ],
      [
        400,
        "g",
        "tomates cherry"
      ],
      [
        200,
        "g",
        "bolitas de mozzarella fresca escurridas"
      ],
      [
        80,
        "g",
        "aceitunas negras sin hueso escurridas"
      ],
      [
        24,
        "g",
        "aceite de oliva"
      ],
      [
        24,
        "ml",
        "vinagre de Jerez"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Corta el pavo en dados de unos 2 cm. Sazónalos con la mitad del orégano.",
      "Calienta una sartén antiadherente a fuego medio y saltea el pavo por tandas 5–7 minutos. Gira los dados para dorarlos por todas las caras. Cuando el centro alcance 75 °C, retíralos y recoge los jugos de la sartén con un chorrito de agua.",
      "El día de comer, cuece los fusilli en agua hirviendo con sal hasta que estén al dente, según el envase. Elige pasta de cocción rápida para acortar la espera. Escurre, refresca bajo el grifo y vuelve a escurrir bien.",
      "Lava y corta los tomates por la mitad. Escurre las aceitunas y la mozzarella. Mezcla el vinagre con el aceite y el resto del orégano y vierte sobre los tomates.",
      "Mezcla la pasta con los tomates aliñados y las aceitunas. Reparte encima el pavo templado y las bolitas de mozzarella y sirve al momento."
    ],
    "freeze": "Congela solo los dados de pavo cocinados con sus jugos. Cuece la pasta el día de servir y añade en ese momento los tomates, las aceitunas, la mozzarella y la vinagreta.",
    "finish": "Descongela el pavo en la nevera. Mientras cueces los fusilli, calienta únicamente la carne con sus jugos en sartén tapada 5–7 minutos a fuego medio, hasta alcanzar 75 °C en el centro. Refresca y escurre la pasta, mezcla con los tomates aliñados y las aceitunas y termina con el pavo y la mozzarella.",
    "side": "Si quieres un toque crujiente, añade unos piñones tostados justo antes de servir."
  },
  {
    "id": 70,
    "name": "Ensalada de pollo con alubias blancas",
    "desc": "Las hebras de pollo se reparten entre las alubias cremosas y el maíz dulce. El jugo del tomate se mezcla con la vinagreta de pimentón.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        680,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        560,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        400,
        "g",
        "tomate"
      ],
      [
        120,
        "g",
        "cebolla morada"
      ],
      [
        200,
        "g",
        "maíz dulce escurrido"
      ],
      [
        24,
        "g",
        "aceite de oliva"
      ],
      [
        32,
        "ml",
        "vinagre de Jerez"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        200,
        "ml",
        "caldo de pollo"
      ]
    ],
    "steps": [
      "Sazona los contramuslos y cocínalos a fuego medio en una cazuela antiadherente sin amontonarlos, unos 3 minutos por cara.",
      "Añade el caldo y raspa el fondo. Tapa y deja hervir suavemente 20–25 minutos, hasta que el pollo alcance 75 °C en el centro y se deshaga con facilidad.",
      "Pasa la carne a un plato limpio y sepárala en hebras gruesas con tenedores. Deja reducir el jugo de la cazuela destapada unos minutos y mézclalo con el pollo para mantenerlo jugoso.",
      "El día de comer, pica la cebolla morada y déjala reposar 5 minutos en el vinagre. Mientras tanto, enjuaga las alubias y escúrrelas junto con el maíz. Lava y pica el tomate, conservando el jugo.",
      "Mezcla la cebolla y el vinagre con el pimentón, el aceite y el jugo del tomate. Aliña las alubias, el maíz y el tomate sin aplastarlos y reparte el pollo templado por encima."
    ],
    "freeze": "Congela solo el pollo cocinado y desmechado con sus jugos. Escurre las alubias y el maíz, corta el tomate y la cebolla y prepara el aliño de pimentón el día de servir.",
    "finish": "Descongela el pollo en la nevera. Calienta solo las hebras con su jugo en un cazo tapado 5–7 minutos a fuego medio. Remueve hasta que el centro alcance 75 °C. Mientras tanto, aliña las alubias con el maíz, el tomate, la cebolla y la vinagreta de pimentón. Añade el pollo al final.",
    "side": "Unas tiras de pimiento asado quedan muy bien con el aliño de pimentón."
  },
  {
    "id": 71,
    "name": "Ensalada de ternera y maíz al limón",
    "desc": "Los dados de ternera se sirven templados sobre maíz dulce, pepino y tomates cherry. El limón se mezcla con el jugo de los tomates.",
    "time": 25,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "filetes de ternera para plancha"
      ],
      [
        480,
        "g",
        "maíz dulce escurrido"
      ],
      [
        360,
        "g",
        "pepino"
      ],
      [
        400,
        "g",
        "tomates cherry"
      ],
      [
        50,
        "ml",
        "zumo de limón"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        100,
        "ml",
        "agua"
      ]
    ],
    "steps": [
      "Corta los filetes de cadera en dados de unos 2 cm. Espolvorea el pimentón y una pizca de sal y mezcla para que la carne quede sazonada por igual.",
      "Pon la ternera con el agua en una sartén antiadherente amplia y tapa. Cocina a fuego medio 5–7 minutos por tanda, girando los dados a mitad de cocción. Si haces varias tandas, reparte el agua entre ellas. Comprueba que el centro alcance 75 °C y conserva los jugos.",
      "El día de servir, escurre bien el maíz. Lava y seca el pepino y los tomates. Corta el pepino en dados pequeños y los tomates por la mitad, recogiendo el jugo en un cuenco.",
      "Mezcla el zumo de limón con el jugo del tomate. Aliña el maíz, el pepino y los tomates justo antes de comer y coloca la ternera caliente por encima."
    ],
    "freeze": "Congela solo los dados de ternera cocinados con sus jugos. Escurre el maíz, corta el pepino y los tomates y prepara el aliño de limón el día de comer.",
    "finish": "Calienta la ternera descongelada con sus jugos en una sartén tapada a fuego medio 5–7 minutos, hasta que el centro alcance 75 °C. Mientras, mezcla el maíz con el pepino, el tomate y el limón. Reparte la carne sobre las verduras frías.",
    "side": "Sirve con unas láminas de rábano para darle un punto crujiente."
  },
  {
    "id": 72,
    "name": "Ensalada de pollo y garbanzos",
    "desc": "Pollo asado con pimentón y orégano sobre garbanzos aliñados, pepino y tomate. La cebolla morada se suaviza unos minutos en limón.",
    "time": 40,
    "active": 18,
    "ingredients": [
      [
        680,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        480,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        320,
        "g",
        "pepino"
      ],
      [
        400,
        "g",
        "tomate"
      ],
      [
        100,
        "g",
        "cebolla morada"
      ],
      [
        48,
        "ml",
        "zumo de limón"
      ],
      [
        36,
        "g",
        "aceite de oliva"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Precalienta el horno a 210 °C con calor arriba y abajo. Seca el pollo y úntalo con un tercio del aceite, el pimentón, el orégano y una pizca de sal.",
      "Extiende los contramuslos en una fuente sin superponerlos. Asa 20–25 minutos, hasta que la parte más gruesa alcance 75 °C. Deja reposar 5 minutos y corta la carne en tiras. Recoge los jugos del asado.",
      "El día de servir, corta la cebolla morada en plumas finas y mézclala con el zumo de limón y una pizca de sal. Déjala reposar 5 minutos mientras lavas y cortas el resto de las verduras.",
      "Enjuaga y escurre los garbanzos. Corta el pepino y el tomate en dados y mézclalos con los garbanzos, la cebolla, su zumo y el aceite reservado.",
      "Reparte la mezcla de garbanzos en los platos y coloca las tiras de pollo asado templado por encima en el último momento."
    ],
    "freeze": "Congela únicamente las tiras de pollo cocinadas y bañadas con el jugo del asado. Deja los garbanzos, el tomate, el pepino y la cebolla con limón para el montaje.",
    "finish": "Descongela el pollo en la nevera. Calienta solo las tiras con el jugo del asado a fuego medio en una sartén tapada 5–7 minutos, hasta que alcancen 75 °C en el centro. Colócalas sobre los garbanzos con pepino, tomate y cebolla aliñados.",
    "side": "Unas aceitunas negras en rodajas contrastan con la acidez de la cebolla al limón."
  },
  {
    "id": 73,
    "name": "Pollo con pimientos asados y garbanzos",
    "desc": "Los pimientos asados y una parte de los garbanzos se trituran juntos. La salsa anaranjada queda espesa y se adhiere a los trozos de pollo.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        360,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        360,
        "g",
        "pimiento rojo asado y escurrido"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        400,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ]
    ],
    "steps": [
      "Escurre los pimientos asados al natural y córtalos en tiras. Enjuaga y escurre los garbanzos. Pica la cebolla y el ajo y corta el pollo en trozos de 4 cm.",
      "Pon la cebolla, el ajo y el caldo en la cazuela con el pimentón y la mitad de los pimientos. Tapa y deja hervir suavemente 10 minutos. Añade un tercio de los garbanzos y tritura hasta obtener una crema fina.",
      "Sumerge el pollo en la crema y cocina a fuego suave 15 minutos con la tapa entreabierta. Remueve a menudo desde el fondo para que la salsa no se agarre.",
      "Incorpora las tiras de pimiento y los garbanzos restantes. Cuece 6–8 minutos más y comprueba que el pollo alcance 75 °C en el centro. Ajusta la sal y añade un poco de agua si la crema está demasiado densa."
    ],
    "freeze": "Reparte primero los garbanzos enteros, el pollo y las tiras de pimiento. Cubre con la crema todavía algo fluida, porque el garbanzo triturado espesa al enfriarse.",
    "finish": "Añade un chorrito de agua a la ración descongelada y calienta a fuego medio en un cazo tapado 6–8 minutos. Remueve desde el fondo hasta que la crema vuelva a fluir.",
    "side": "Unos floretes de coliflor cocidos al vapor absorben bien la crema de pimiento asado."
  },
  {
    "id": 74,
    "name": "Pollo al azafrán con alcachofas",
    "desc": "El azafrán tiñe de amarillo una salsa ligera de cebolla y puerro. Las alcachofas se cuecen en cuartos para conservar el corazón entero.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        480,
        "g",
        "corazones de alcachofa congelados en cuartos"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        180,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "ud",
        "sobre de azafrán en hebras (0,1 g)"
      ],
      [
        12,
        "g",
        "perejil fresco"
      ]
    ],
    "steps": [
      "Pica la cebolla, el ajo y el puerro limpio. Calienta el caldo en la cazuela y vierte un poco en una taza sobre las hebras de azafrán. Deja reposar mientras se cuecen las verduras.",
      "Añade la cebolla, el puerro y el ajo al caldo de la cazuela. Cuece tapado 10 minutos a fuego medio. Tritura las verduras con el caldo e incorpora la infusión de azafrán.",
      "Corta el pollo en trozos de 4 cm y añádelo a la salsa. Calcula unos 22 minutos de hervor suave en total para el pollo, con la tapa entreabierta. Incorpora las alcachofas directamente congeladas cuando quede el tiempo de cocción indicado en su envase.",
      "Cuenta el tiempo de las alcachofas desde que vuelva el hervor. Comprueba que estén tiernas y el pollo alcance 75 °C en el centro. Corrige de sal y añade el perejil picado."
    ],
    "freeze": "Coloca los cuartos de alcachofa entre los trozos de carne con el corte hacia abajo. Cúbrelos con la salsa de azafrán para proteger las puntas.",
    "finish": "Calienta la ración en un cazo tapado a fuego medio 7–9 minutos. Gira los trozos con una cuchara a mitad de tiempo y evita aplastar las alcachofas.",
    "side": "Sirve con arroz blanco recién cocido o un vasito de arroz calentado según el envase."
  },
  {
    "id": 75,
    "name": "Pollo en salsa de almendras y puerro",
    "desc": "El puerro y la almendra dan a esta salsa marfil una textura sedosa. Unas láminas de almendra se cuecen al final y quedan tiernas.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        400,
        "g",
        "puerro limpio"
      ],
      [
        60,
        "g",
        "almendra cruda pelada"
      ],
      [
        24,
        "g",
        "almendra laminada"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        15,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Corta las almendras peladas en láminas finas. Abre el puerro a lo largo, lava bien entre las capas y corta la parte blanca en rodajas finas. Pela el ajo y corta el pollo en piezas de unos 4 cm.",
      "Pon el puerro y el ajo en la cazuela con las almendras peladas y el caldo. Al romper a hervir, tapa y cocina a fuego medio 15 minutos, hasta que el puerro se deshaga al presionarlo.",
      "Retira del fuego y tritura hasta obtener una crema lisa. Incorpora el pollo y devuelve la cazuela al fuego. Mantén un hervor suave con la tapa entreabierta 18 minutos y remueve desde el fondo varias veces.",
      "Añade la almendra laminada y cuece otros 4 minutos. Comprueba que el pollo alcance 75 °C en el centro. Aparta del fuego, añade el zumo de limón y ajusta la sal."
    ],
    "freeze": "Cubre cada porción con la salsa de puerro y sus láminas de almendra. Si queda demasiado densa, añade un poco de agua antes de repartirla para que rellene los huecos.",
    "finish": "Calienta a fuego medio-bajo 7–9 minutos en un cazo con un chorrito de agua. Remueve la salsa alrededor del pollo con una cuchara hasta que recupere su textura cremosa.",
    "side": "Acompaña con judías verdes cocidas al vapor y unas gotas de limón."
  },
  {
    "id": 76,
    "name": "Contramuslos de pollo a la naranja y romero",
    "desc": "Piezas grandes de contramuslo en una salsa de naranja y zanahoria. La ralladura se añade al final para conservar el aroma de la fruta.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        840,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        250,
        "g",
        "zanahoria"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        300,
        "ml",
        "zumo de naranja"
      ],
      [
        1,
        "cdita",
        "ralladura de naranja"
      ],
      [
        0.5,
        "cdita",
        "romero seco"
      ],
      [
        300,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y corta la zanahoria pelada en rodajas finas. Ralla solo la parte naranja de la piel de la fruta lavada antes de exprimirla. Deja los contramuslos enteros y extendidos.",
      "Pon la zanahoria, la cebolla y el caldo en una cazuela ancha. Tapa y cuece a fuego medio 12–15 minutos, hasta que la zanahoria esté tierna. Tritura las verduras en su caldo.",
      "Vierte el zumo de naranja y añade el romero desmenuzado. Coloca el pollo en la salsa sin superponer las piezas. Tapa a medias y cocina a fuego suave 25–30 minutos, dándole la vuelta a mitad de cocción.",
      "Comprueba que el centro de la pieza más gruesa alcance 75 °C. Prueba de sal, retira del fuego y mezcla la ralladura con la salsa antes de bañar el pollo."
    ],
    "freeze": "Coloca los contramuslos extendidos en recipientes bajos y reparte la salsa de naranja por las dos caras. Evita doblar la carne para que se caliente de manera uniforme.",
    "finish": "Pasa la porción descongelada a una cazuela pequeña con un poco de agua. Calienta tapada 7–9 minutos a fuego medio, gira la carne a mitad de tiempo y comprueba que el centro alcance 75 °C.",
    "side": "Un poco de arroz basmati cocido absorbe la salsa de naranja y romero."
  },
  {
    "id": 77,
    "name": "Pollo guisado con judías blancas y tomate",
    "desc": "El pollo se deshace en hebras gruesas que atrapan el jugo del tomate. Las judías blancas se añaden al final para mantenerlas enteras.",
    "time": 50,
    "active": 16,
    "ingredients": [
      [
        680,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        480,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        500,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        100,
        "g",
        "apio"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        300,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ]
    ],
    "steps": [
      "Pica la cebolla, el apio y el ajo. Ponlos con el caldo, el tomate troceado y su jugo, el pimentón y el laurel en una cazuela. Tapa y deja hervir suavemente 8 minutos.",
      "Introduce los contramuslos enteros. Cocina tapado a fuego suave 25–30 minutos, dándoles la vuelta a mitad de tiempo. Comprueba que el centro alcance 75 °C y que la carne se separe con facilidad.",
      "Retira el pollo y el laurel. Enjuaga y escurre las judías blancas. Aplasta una pequeña parte con un cucharón del caldo e incorpora esta crema a la cazuela. Desmecha el pollo con dos tenedores.",
      "Devuelve las hebras de pollo y añade las judías enteras. Cocina 5 minutos a fuego suave y mueve la cazuela por las asas para no romperlas. Ajusta la sal."
    ],
    "freeze": "Mezcla las hebras con el caldo espeso y reparte las judías sin presionarlas. Reserva un poco de tomate con su jugo para cubrir la superficie de cada porción.",
    "finish": "Añade un chorrito de agua y calienta la ración en una cazuela tapada a fuego medio 6–8 minutos. Pasa una cuchara por el fondo con movimientos suaves para separar las hebras.",
    "side": "Sirve con pan integral tostado para aprovechar el caldo de tomate."
  },
  {
    "id": 78,
    "name": "Pollo con champiñones al estragón",
    "desc": "El jugo de los portobellos oscurece la salsa. Una punta de mostaza y el estragón le dan un fondo ligeramente anisado.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        500,
        "g",
        "champiñones portobello"
      ],
      [
        220,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        380,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        16,
        "g",
        "mostaza de Dijon"
      ],
      [
        1,
        "cdita",
        "estragón seco"
      ]
    ],
    "steps": [
      "Elige portobellos pequeños y límpialos con un paño húmedo. Pica un tercio de las setas y deja las demás enteras o partidas por la mitad si son grandes. Pica la cebolla y el ajo y corta el pollo en dados de 4 cm.",
      "Pon todas las setas en la cazuela con la cebolla, el ajo y un poco del caldo. Tapa y cocina a fuego medio 8 minutos para que las setas suelten su jugo. Retira los sombreros enteros y las mitades con una espumadera.",
      "Añade el resto del caldo y tritura el fondo de champiñones picados con la mostaza. Incorpora el pollo y la mitad del estragón. Cocina a fuego suave con la tapa entreabierta 15 minutos.",
      "Devuelve las setas reservadas a la salsa y cuece otros 6–8 minutos. Comprueba que el pollo alcance 75 °C en el centro. Añade el resto del estragón, prueba de sal y deja reposar el guiso tapado 2 minutos."
    ],
    "freeze": "Reparte los champiñones entre los trozos de pollo y vierte encima la salsa. Deja espacio en el recipiente para que los sombreros mantengan su forma.",
    "finish": "Calienta la ración tapada 6–8 minutos a fuego medio. Si las setas han soltado agua, destapa el último par de minutos y remueve para que la salsa recupere su cuerpo.",
    "side": "Queda bien con pasta corta recién cocida, mezclada con la salsa justo antes de comer."
  },
  {
    "id": 79,
    "name": "Pollo a la italiana con berenjena y albahaca",
    "desc": "La berenjena se guisa en dados grandes con piel para que conserve la forma. La albahaca fresca perfuma la salsa de tomate y orégano.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        600,
        "g",
        "berenjena"
      ],
      [
        500,
        "g",
        "tomate triturado"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        250,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        20,
        "g",
        "albahaca fresca"
      ]
    ],
    "steps": [
      "Lava la berenjena y córtala sin pelar en dados de 3 cm. Pica la cebolla y el ajo y trocea el pollo en dados de unos 4 cm.",
      "Pon en una cazuela el caldo, la cebolla, el ajo, el tomate y el orégano. Tapa y mantén un hervor suave 10 minutos, hasta que la cebolla empiece a ablandarse.",
      "Introduce el pollo y cuece a fuego medio-bajo 8 minutos. Añade la berenjena, húndela en la salsa y tapa. Guisa 18–22 minutos más. Gira los dados a media cocción con una cuchara ancha.",
      "Comprueba que la berenjena esté tierna y que el centro del pollo alcance 75 °C. Si la salsa ha quedado líquida, aplasta algunos dados de berenjena en ella. Ajusta la sal, apaga el fuego e incorpora la albahaca lavada y troceada."
    ],
    "freeze": "Reparte la berenjena con una cuchara ancha para no romper la piel y cubre los dados con la salsa de tomate y albahaca. Congela en recipientes rígidos sin apretar las porciones.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 6–8 minutos. Si el tomate se espesa demasiado, añade un chorrito de agua. Mueve el cazo por las asas para conservar los dados enteros y comprueba que el centro del pollo alcance 75 °C.",
    "side": "Un poco de parmesano rallado sobre el tomate caliente combina con la albahaca."
  },
  {
    "id": 80,
    "name": "Pollo con boniato y jengibre",
    "desc": "El boniato se tritura por completo para que la salsa naranja quede sedosa. El jengibre y la cebolleta equilibran su dulzor.",
    "time": 45,
    "active": 16,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        480,
        "g",
        "boniato pelado"
      ],
      [
        160,
        "g",
        "cebolleta"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        550,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        24,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Pela y ralla el jengibre. Separa el tallo verde de la cebolleta y córtalo en aros finos. Pica la parte blanca y el ajo. Corta el boniato en dados de 1,5 cm y el pollo en trozos de 4 cm.",
      "Pon el boniato, el jengibre, el ajo y la parte blanca de la cebolleta en una cazuela con el caldo. Tapa y cuece a fuego medio 12–15 minutos, hasta que el boniato se deshaga al pincharlo.",
      "Retira del fuego y tritura por completo, sin dejar dados. Incorpora el pollo y vuelve a calentar. Cuece a fuego suave con la tapa entreabierta 20–22 minutos. Remueve desde el fondo para evitar que la crema se pegue.",
      "Cuando el centro del pollo alcance 75 °C, incorpora los aros de cebolleta y cocina 1 minuto más. Apaga el fuego, añade el zumo de limón y ajusta la sal."
    ],
    "freeze": "El boniato triturado seguirá espesando mientras se enfría. Si la crema queda muy compacta, incorpora un poco de agua y remueve antes de cubrir cada porción de pollo.",
    "finish": "Pon la ración descongelada en un cazo con un poco de agua. Calienta a fuego medio-bajo 7–9 minutos, removiendo desde el fondo hasta que la salsa vuelva a estar lisa y cremosa.",
    "side": "Prueba con brócoli al vapor para recoger la crema de boniato entre los ramilletes."
  },
  {
    "id": 81,
    "name": "Pavo al estilo riojano con pimientos choriceros",
    "desc": "La pulpa de choricero y el tomate concentrado dan color a la salsa. El pimiento rojo queda en tiras anchas entre los dados de pavo.",
    "time": 65,
    "active": 18,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        350,
        "g",
        "pimiento rojo"
      ],
      [
        220,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        60,
        "g",
        "pulpa de pimiento choricero"
      ],
      [
        35,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Lava los pimientos, retira las semillas y corta la carne en tiras anchas. Reserva dos tercios de las tiras para el final.",
      "Pon la cebolla, el ajo y el resto del pimiento en la cazuela. Añade el caldo, la pulpa de choricero, el tomate concentrado y el pimentón. Tapa y cuece a fuego suave 15 minutos desde el primer hervor.",
      "Tritura la salsa y echa el laurel y el pavo en dados de 4 cm. Cuando vuelva a hervir, baja el fuego y guisa tapado 25 minutos.",
      "Incorpora las tiras de pimiento reservadas y cuece 15–20 minutos más con la tapa entreabierta. Retira el laurel y comprueba que el pavo esté tierno y alcance 75 °C en el centro. Prueba y ajusta la sal."
    ],
    "freeze": "Coloca las tiras de pimiento sobre los dados de pavo y reparte la salsa de choricero por encima. Deja las tiras enteras para que no se deshagan al recalentar.",
    "finish": "Calienta la ración en una cazuela pequeña con tapa 7–9 minutos a fuego medio. Gira los dados a media cocción y, si hace falta, añade unas gotas de agua para aligerar la salsa.",
    "side": "Un poco de arroz blanco cocido al momento recoge bien la salsa de choricero."
  },
  {
    "id": 82,
    "name": "Pavo con ciruelas y cebollitas",
    "desc": "Parte de las ciruelas se tritura para dar cuerpo a la salsa. Las demás quedan enteras junto a las cebollitas tiernas y un toque de vinagre de Jerez.",
    "time": 60,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        320,
        "g",
        "cebollitas perla peladas"
      ],
      [
        120,
        "g",
        "ciruelas pasas sin hueso"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "zanahoria"
      ],
      [
        20,
        "ml",
        "vinagre de Jerez"
      ],
      [
        0.5,
        "cdita",
        "tomillo seco"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla grande y ralla la zanahoria. Ponlas en una cazuela con un tercio de las ciruelas y el caldo. Cuando hierva, tapa y cocina a fuego medio-bajo 12–15 minutos.",
      "Tritura hasta que la salsa quede lisa. Añade el tomillo y el pavo en dados de 3 cm. Recupera el hervor y cocina tapado a fuego suave 15 minutos.",
      "Incorpora las cebollitas enteras y deja cocer 12 minutos más. Añade las ciruelas restantes y guisa otros 8–10 minutos, hasta que las cebollitas se puedan pinchar sin que se rompan.",
      "Comprueba que el centro del pavo llegue a 75 °C y que la carne esté tierna. Incorpora el vinagre de Jerez poco a poco, prueba y corrige de sal. Deja hervir suavemente 1 minuto."
    ],
    "freeze": "Deja la salsa algo fluida porque las ciruelas seguirán absorbiendo líquido. Reparte las cebollitas y las ciruelas sin apretarlas y cubre el pavo con la salsa.",
    "finish": "Pon la ración descongelada en una cazuela con un chorrito de agua. Calienta con tapa a fuego medio-bajo 7–9 minutos. Balancea la cazuela para remover la salsa sin romper las cebollitas.",
    "side": "Los gajos de manzana asados sin azúcar combinan con las ciruelas y el vinagre de Jerez."
  },
  {
    "id": 83,
    "name": "Pavo al limón con habas tiernas",
    "desc": "El puerro triturado liga una salsa clara. Las habas tiernas se cuecen en ella y el limón y el eneldo se añaden justo al apagar el fuego.",
    "time": 55,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        400,
        "g",
        "habas tiernas peladas congeladas"
      ],
      [
        220,
        "g",
        "puerro limpio"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "ud",
        "limón"
      ],
      [
        12,
        "g",
        "eneldo fresco"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la parte blanca del puerro, la cebolla y el ajo. Ponlos en la cazuela con el caldo y cocina a fuego bajo con tapa 12 minutos desde que empiece a hervir. Tritura hasta que la salsa quede fina.",
      "Corta el pavo en dados de 3 cm y añádelos al caldo de puerro. Cuando vuelva a hervir, tapa y guisa a fuego suave 28–30 minutos.",
      "Agrega las habas peladas sin descongelarlas. Cuece desde el nuevo hervor el tiempo que indique el envase, hasta que estén tiernas. Comprueba que el pavo alcance 75 °C en el centro.",
      "Lava el limón y ralla un poco de la parte amarilla. Exprime el zumo y pica el eneldo. Apaga el fuego y mezcla el eneldo, la ralladura y el zumo al gusto con la salsa. Prueba antes de salar."
    ],
    "freeze": "Reparte las habas en cuanto estén tiernas y mantenlas bajo la salsa de puerro. Evita dejar rodajas de limón dentro del táper, ya que la parte blanca puede amargar.",
    "finish": "Calienta la ración tapada 6–8 minutos a fuego medio en un cazo pequeño. Remueve la salsa con suavidad y añade un poco de agua si el puerro la ha espesado demasiado.",
    "side": "Una rebanada de pan de centeno tostado sirve para recoger las habas y la salsa."
  },
  {
    "id": 84,
    "name": "Albóndigas de pavo en salsa de zanahoria y curry",
    "desc": "Una salsa naranja de zanahoria y curry suave envuelve las albóndigas. El perejil picado aporta un contraste fresco al final.",
    "time": 50,
    "active": 22,
    "ingredients": [
      [
        760,
        "g",
        "carne picada de pavo"
      ],
      [
        45,
        "g",
        "miga de pan"
      ],
      [
        80,
        "ml",
        "leche semidesnatada"
      ],
      [
        450,
        "g",
        "zanahoria"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "curry en polvo"
      ],
      [
        15,
        "g",
        "perejil fresco"
      ],
      [
        550,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pela y ralla la zanahoria. Pica la cebolla y el ajo. Coloca en una cazuela ancha la zanahoria, la cebolla, la mitad del ajo, el curry y el caldo. Tapa y cuece a fuego medio-bajo 15 minutos a partir del primer hervor.",
      "Remoja la miga en la leche 5 minutos. Aplástala e incorpórala a la carne con el resto del ajo, un tercio del perejil picado y una pizca de sal. Mezcla lo justo y forma albóndigas de 3 cm con las manos húmedas.",
      "Tritura la salsa hasta que quede lisa. Si cuesta moverla, añade un chorrito de agua caliente. Cuando vuelva a burbujear, introduce las albóndigas en una sola capa y cúbrelas con la salsa.",
      "Tapa y guisa a fuego bajo 9 minutos sin remover. Gira las albóndigas y cocina 9–12 minutos más. Comprueba que el centro de la más grande llegue a 75 °C. Ajusta la sal y espolvorea el resto del perejil picado."
    ],
    "freeze": "Coloca las albóndigas en recipientes bajos y báñalas por completo con la salsa de zanahoria. Si la salsa ha quedado muy espesa, aligérala con agua antes de repartirla.",
    "finish": "Vierte la ración en un cazo con un chorrito de agua. Calienta a fuego medio-bajo con tapa 7–9 minutos, gira las albóndigas a media cocción y remueve desde el fondo para que no se pegue la zanahoria.",
    "side": "Un poco de arroz basmati cocido aparte aprovecha la salsa de curry."
  },
  {
    "id": 85,
    "name": "Pavo con calabaza y garbanzos",
    "desc": "Parte de la calabaza se deshace en el caldo de jengibre y comino. El resto queda en dados junto al pavo y los garbanzos.",
    "time": 55,
    "active": 15,
    "ingredients": [
      [
        680,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        500,
        "g",
        "calabaza pelada"
      ],
      [
        320,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "jengibre fresco"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        0.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        12,
        "g",
        "cilantro fresco"
      ],
      [
        600,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Ralla un tercio de la calabaza y corta el resto en dados de 2,5 cm. Pica la cebolla y ralla el jengibre. Pon la calabaza rallada, la cebolla, el jengibre, el comino y la cúrcuma en una cazuela con el caldo.",
      "Lleva a ebullición, tapa y cuece a fuego suave 10 minutos. Aplasta la calabaza rallada contra la pared de la cazuela con una cuchara para que espese el caldo.",
      "Corta el pavo en dados de 3 cm e incorpóralo. Cuando vuelva a hervir, tapa y cocina 20 minutos a fuego bajo. Añade los dados de calabaza y deja cocer otros 8 minutos.",
      "Agrega los garbanzos y guisa 7–10 minutos más. La calabaza debe estar tierna y el pavo alcanzar 75 °C en el centro. Prueba de sal y añade el cilantro picado al apagar el fuego."
    ],
    "freeze": "Deja los dados de calabaza enteros y usa recipientes rígidos. Remueve el caldo justo antes de repartirlo para que cada ración tenga la misma cantidad de calabaza rallada.",
    "finish": "Calienta en un cazo tapado 7–9 minutos a fuego medio. Si los garbanzos han absorbido mucho caldo, añade un poco de agua y mueve la cazuela en círculos sin aplastar la calabaza.",
    "side": "Si te apetece un contraste cremoso, añade yogur natural al servir."
  },
  {
    "id": 86,
    "name": "Ternera a la jardinera",
    "desc": "El morcillo se cuece despacio hasta quedar meloso. La salsa de cebolla y tomate concentrado acompaña a las rodajas de zanahoria y los guisantes.",
    "time": 145,
    "active": 20,
    "ingredients": [
      [
        760,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        320,
        "g",
        "zanahoria"
      ],
      [
        240,
        "g",
        "guisantes congelados"
      ],
      [
        300,
        "g",
        "cebolla"
      ],
      [
        80,
        "g",
        "apio"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        30,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        800,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla, el apio y el ajo en trozos pequeños. Ponlos en una cazuela de fondo grueso con el tomate concentrado y el caldo. Lleva a ebullición y cocina tapado a fuego suave 15 minutos. Tritura la base hasta que la salsa esté lisa.",
      "Corta el morcillo en dados de 3 cm, retira la grasa exterior y añádelo a la cazuela con el laurel. En cuanto vuelva a hervir, baja el fuego al mínimo para que solo salgan pequeñas burbujas.",
      "Tapa y guisa 80–95 minutos, removiendo de vez en cuando. Si la carne asoma por encima de la salsa, añade agua caliente. Cuando empiece a ceder al pincharla, incorpora la zanahoria pelada en rodajas de 1,5 cm.",
      "Guisa otros 20–25 minutos y comprueba que el morcillo esté muy tierno y haya superado los 75 °C en el centro. Si aún ofrece resistencia, prolonga la cocción y retrasa la entrada de los guisantes.",
      "Agrega los guisantes y cuécelos el tiempo recomendado en el envase a partir del nuevo hervor. Retira el laurel y ajusta la sal. Si la salsa está ligera, aplasta alguna rodaja de zanahoria y mézclala con el caldo."
    ],
    "freeze": "Congela el morcillo cubierto de salsa y reparte las verduras sin aplastarlas. La salsa se vuelve gelatinosa al enfriarse y recupera su fluidez con el calor.",
    "finish": "Calienta en un cazo tapado a fuego medio 7–9 minutos. Espera a que se funda la gelatina del morcillo antes de añadir más agua. Gira los trozos de carne a media cocción.",
    "side": "Cuece una patata pequeña aparte al microondas y ábrela para que absorba la salsa."
  },
  {
    "id": 87,
    "name": "Gulasch de ternera al pimentón",
    "desc": "La cebolla se deshace durante la cocción lenta y espesa la salsa de pimentón dulce. El pimiento rojo queda en trozos entre los dados de ternera.",
    "time": 145,
    "active": 20,
    "ingredients": [
      [
        780,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        500,
        "g",
        "cebolla"
      ],
      [
        360,
        "g",
        "pimiento rojo"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        40,
        "g",
        "tomate concentrado"
      ],
      [
        5,
        "cdita",
        "pimentón dulce"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        0.5,
        "cdita",
        "comino molido"
      ],
      [
        700,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla en tiras finas y pica el ajo. Lava el pimiento, retira las semillas y corta la mitad en dados pequeños y el resto en trozos de 3 cm.",
      "Disuelve los dos pimentones y el tomate concentrado en el caldo en una cazuela. Añade el comino, la cebolla, el ajo y los dados pequeños de pimiento. Cuando hierva, tapa y deja cocer a fuego suave 15 minutos.",
      "Corta la carne en dados de 3 cm y sumérgelos en la salsa. Recupera el hervor y cocina tapado a fuego muy bajo 90–105 minutos. Remueve de vez en cuando y añade un poco de agua caliente si se seca el fondo.",
      "Cuando la carne empiece a ceder al pincharla, agrega los trozos grandes de pimiento. Guisa con la tapa entreabierta otros 18–22 minutos. El morcillo debe quedar tierno y superar los 75 °C en el centro. Si hace falta, alarga la cocción.",
      "Aplasta parte de la cebolla con el dorso de una cuchara y mézclala con los jugos para ligar la salsa. Prueba y ajusta la sal."
    ],
    "freeze": "Mezcla la cebolla deshecha con el caldo antes de repartirlo. Cubre los dados de ternera y los trozos de pimiento con la salsa roja, dejando espacio libre en cada recipiente.",
    "finish": "Pasa la ración a un cazo y calienta tapado a fuego medio-bajo 7–9 minutos. Remueve desde el fondo y añade un chorrito de agua si la cebolla ha espesado demasiado la salsa.",
    "side": "Sirve con pan de masa madre tostado para mojar en la salsa de pimentón."
  },
  {
    "id": 88,
    "name": "Ternera estofada con setas de temporada",
    "desc": "Las setas de ostra se cocinan en dos tandas. Una parte se tritura en la salsa de tomillo y el resto queda en tiras carnosas junto al morcillo.",
    "time": 145,
    "active": 20,
    "ingredients": [
      [
        760,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        480,
        "g",
        "setas de ostra"
      ],
      [
        240,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "puerro limpio"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        25,
        "g",
        "tomate concentrado"
      ],
      [
        700,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Limpia las setas y separa los tallos de los sombreros. Pica los tallos tiernos y un tercio de los sombreros. Corta la cebolla y el puerro en tiras finas y pica el ajo.",
      "Pon las verduras y las setas picadas en una cazuela con el tomate concentrado y el caldo. Tapa, lleva a ebullición y cuece a fuego medio-bajo 15 minutos. Tritura hasta obtener una salsa oscura y lisa.",
      "Añade el tomillo y el morcillo en dados de 3 cm. En cuanto vuelva a hervir, tapa y guisa a fuego muy suave 95–110 minutos. Remueve desde el fondo de vez en cuando y añade agua caliente si la salsa se reduce demasiado.",
      "Cuando el morcillo empiece a estar tierno, separa con las manos los sombreros restantes en tiras anchas y añádelas a la cazuela. Cocina 15–20 minutos más con la tapa entreabierta.",
      "Comprueba que el centro de la carne haya superado los 75 °C y que se separe fácilmente con un tenedor. Si aún ofrece resistencia, prolonga la cocción. Prueba de sal y deja la salsa ligeramente fluida."
    ],
    "freeze": "Reparte primero la carne y las tiras de setas. Baña cada ración con la salsa triturada y congela en recipientes bajos para que las setas conserven su forma.",
    "finish": "Calienta tapado en un cazo a fuego medio 7–9 minutos, removiendo con suavidad. Si las setas sueltan agua, deja el cazo destapado el último minuto y mezcla el jugo con la salsa.",
    "side": "La polenta instantánea preparada con agua sirve de base para el estofado."
  },
  {
    "id": 89,
    "name": "Lentejas con ternera y puerro",
    "desc": "Los dados de aguja se cuecen despacio con laurel y tomate concentrado. El puerro entra casi al final para conservar los aros en el caldo oscuro.",
    "time": 120,
    "active": 20,
    "ingredients": [
      [
        800,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        440,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        200,
        "g",
        "puerro limpio"
      ],
      [
        200,
        "g",
        "zanahoria"
      ],
      [
        120,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        28,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        900,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Retira la grasa visible de la ternera y córtala en dados de 2,5 cm. Mezcla el tomate concentrado con el caldo en una cazuela de fondo grueso.",
      "Incorpora la ternera, la cebolla, el ajo y el laurel. Lleva a ebullición, retira con una cuchara la espuma de la superficie y baja el fuego. Tapa y deja que hierva muy suavemente 65–80 minutos. Añade agua caliente si la carne empieza a asomar.",
      "Mientras tanto, pela la zanahoria y córtala en rodajas de 1 cm. Lava bien el puerro entre las capas y córtalo en rodajas algo más finas. Añade la zanahoria a la cazuela y cocina tapado otros 15 minutos.",
      "Comprueba que la ternera alcance 75 °C en el centro y ceda al pincharla. Si aún está dura, alarga la cocción antes de incorporar el puerro. Añade las rodajas de puerro y cocina a fuego suave 6 minutos.",
      "Retira el laurel. Aplasta una pequeña parte de las pardinas en el caldo y añade el resto entero. Cuece 5 minutos más con la tapa entreabierta y prueba de sal."
    ],
    "freeze": "Congela el estofado una vez frío en recipientes bajos, con los dados de ternera sumergidos en el caldo. Al enfriarse, los jugos de la carne y las lentejas espesan la salsa.",
    "finish": "Pon la ración descongelada en una cazuela con un chorrito de agua. Tapa y calienta a fuego medio 7–9 minutos. Separa los dados de carne con una cuchara para que el calor llegue al centro y comprueba que alcance 75 °C.",
    "side": "Una rebanada de pan rústico tostado para aprovechar el caldo oscuro."
  },
  {
    "id": 90,
    "name": "Lentejas con pollo y pimiento asado",
    "desc": "Parte del pimiento asado se tritura para teñir el caldo y el resto queda en tiras entre las pardinas y las hebras de pollo.",
    "time": 55,
    "active": 18,
    "ingredients": [
      [
        800,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        500,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        300,
        "g",
        "pimiento rojo asado y escurrido"
      ],
      [
        200,
        "g",
        "tomate triturado"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        600,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Elige pimientos asados al natural, escúrrelos y corta la mitad en tiras. Pica la cebolla y el ajo y ponlos en la cazuela con el resto del pimiento, el tomate, el pimentón y la mitad del caldo.",
      "Tapa y cuece a fuego medio 10 minutos, hasta que la cebolla esté tierna. Aparta la cazuela del fuego y tritura con la batidora de mano hasta que el caldo quede liso.",
      "Vierte el resto del caldo y sumerge los contramuslos enteros. Cuando rompa a hervir, baja el fuego y tapa. Cocina 25–30 minutos, dándoles la vuelta a mitad de tiempo, hasta que el centro alcance 75 °C y la carne se separe fácilmente.",
      "Pasa el pollo a un plato limpio y sepáralo en hebras gruesas con dos tenedores. Devuélvelo a la cazuela con las lentejas y las tiras de pimiento. Deja hervir suavemente 5 minutos y ajusta la sal."
    ],
    "freeze": "Mezcla las hebras con el caldo de pimiento antes de repartir el guiso. Reserva parte del caldo para cubrir la superficie de cada ración y congela una vez fría.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 6–8 minutos. Separa las hebras con una espátula y añade un poco de agua si la salsa se ha espesado. Comprueba que el centro llegue a 75 °C.",
    "side": "Unas cucharadas de arroz integral cocido, preparado aparte al servir."
  },
  {
    "id": 91,
    "name": "Lentejas con berenjena y tomate",
    "desc": "La berenjena se guisa con su piel hasta que queda cremosa por dentro. El tomate, el orégano y la albahaca dan aroma al caldo de las pardinas.",
    "time": 45,
    "active": 14,
    "ingredients": [
      [
        880,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        500,
        "g",
        "berenjena"
      ],
      [
        500,
        "g",
        "tomate triturado"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        12,
        "g",
        "albahaca fresca"
      ],
      [
        400,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava la berenjena y córtala sin pelar en dados de 2,5 cm. Pica la cebolla y el ajo. Lava la albahaca y separa las hojas de los tallos tiernos.",
      "Pon en la cazuela la cebolla, el ajo y los tallos de albahaca muy picados con la mitad del caldo. Cuece a fuego medio con la tapa puesta 8 minutos. Agrega la berenjena, tapa de nuevo y deja que se ablande al vapor otros 7 minutos.",
      "Incorpora el tomate triturado, el orégano y el resto del caldo. Mezcla con suavidad, tapa a medias y deja hervir a fuego lento 12–15 minutos. La piel debe sostener los dados y la pulpa ceder al pincharla.",
      "Agrega las pardinas y cocina a fuego suave 5 minutos más. Prueba de sal, apaga el fuego y añade las hojas de albahaca troceadas con las manos."
    ],
    "freeze": "Congela el guiso completo una vez frío. Reparte los dados de berenjena con una cuchara ancha y deja suficiente salsa de tomate entre las lentejas para que queden jugosas.",
    "finish": "Pasa la ración descongelada a un cazo y calienta a fuego medio 6–8 minutos con la tapa entreabierta. Levanta la salsa desde el fondo sin aplastar la berenjena y comprueba que el centro alcance 75 °C.",
    "side": "Un poco de ricota desmenuzada sobre el tomate caliente."
  },
  {
    "id": 92,
    "name": "Garbanzos con pavo y acelgas",
    "desc": "Las pencas de acelga se cuecen con el pavo y las hojas se añaden al final. Un poco de cúrcuma da al caldo su color dorado.",
    "time": 45,
    "active": 16,
    "ingredients": [
      [
        720,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        480,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        360,
        "g",
        "acelgas frescas"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "cúrcuma molida"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        680,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava las acelgas y separa las hojas de las pencas. Retira las hebras gruesas, corta las pencas en trozos pequeños y las hojas en tiras. Pica la cebolla y el ajo y corta el pavo en dados de 2 cm.",
      "En una cazuela mezcla la cúrcuma y el comino con un tercio del caldo. Añade la cebolla y el ajo, tapa y cocina a fuego medio 6 minutos.",
      "Incorpora el pavo, las pencas y el resto del caldo. Lleva a ebullición y cocina a fuego lento con la tapa puesta 18–22 minutos. Comprueba que las pencas estén tiernas y el centro del pavo alcance 75 °C.",
      "Machaca unos pocos garbanzos con el dorso de una cuchara y mézclalos con el caldo. Añade los garbanzos restantes y las hojas de acelga por tandas. Cuece 5–7 minutos a fuego suave, hasta que las hojas estén tiernas. Prueba de sal."
    ],
    "freeze": "Congela la ración fría con las hojas debajo de los garbanzos y los dados de pavo. Reparte el caldo dorado por encima para mantener las pencas y la carne jugosas.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 7–9 minutos. A mitad de tiempo mueve las hojas desde el centro hacia los bordes. Comprueba que el interior del pavo llegue a 75 °C.",
    "side": "Unas gotas de limón y un trozo de pan de centeno tostado realzan el sabor de las acelgas."
  },
  {
    "id": 93,
    "name": "Judías pintas con calabaza y comino",
    "desc": "La calabaza se funde en el caldo de comino y deja algunos dados enteros. El tomate en trozos y el perejil aportan frescor a las judías pintas.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "judías pintas cocidas y escurridas"
      ],
      [
        560,
        "g",
        "calabaza pelada"
      ],
      [
        320,
        "g",
        "tomate"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "comino molido"
      ],
      [
        12,
        "g",
        "perejil fresco"
      ],
      [
        600,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Ralla un tercio de la calabaza y corta el resto en dados de 2 cm. Lava los tomates, retira la parte dura del tallo y corta la pulpa en trozos gruesos.",
      "Mezcla en una cazuela el caldo, el comino, la calabaza rallada, el ajo y la cebolla. Lleva a ebullición y cuece tapado a fuego medio 10–12 minutos. Aparta del fuego y tritura hasta obtener un caldo naranja.",
      "Añade los dados de calabaza y devuelve la cazuela al fuego. Tapa y cocina a fuego suave 7 minutos. Incorpora las judías pintas y los trozos de tomate y deja hervir suavemente 6–8 minutos más.",
      "Comprueba que la calabaza esté tierna y los trozos de tomate aún conserven la forma. Apaga el fuego, ajusta la sal e incorpora el perejil lavado y picado."
    ],
    "freeze": "Congela el potaje frío con la crema de calabaza cubriendo las judías. Reparte los trozos de tomate al final para no deshacerlos al servir las raciones.",
    "finish": "Añade unas cucharadas de agua a la ración descongelada y calienta en una cazuela a fuego medio 6–8 minutos. Desliza una espátula por el fondo para que la crema no se pegue y comprueba que el centro alcance 75 °C.",
    "side": "Un poco de yogur natural con ralladura de limón para contrastar con el dulzor de la calabaza."
  },
  {
    "id": 94,
    "name": "Alubias blancas guisadas con ternera",
    "desc": "El morcillo se cuece con laurel y pimentón hasta que se separa con el tenedor. Las alubias blancas espesan el caldo de la carne.",
    "time": 135,
    "active": 20,
    "ingredients": [
      [
        800,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        440,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        240,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "pimentón dulce"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        950,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Retira la grasa visible del morcillo y córtalo en dados de 3 cm. Pica la cebolla y el ajo. Mezcla el pimentón con un poco del caldo frío para deshacer los grumos.",
      "Pon en una cazuela el morcillo, la cebolla, el ajo, el laurel, el pimentón disuelto y el caldo restante. Lleva a ebullición y retira la espuma de la superficie. Tapa y deja hervir muy despacio 80–95 minutos. Añade agua caliente si el líquido deja de cubrir la carne.",
      "Corta la zanahoria en rodajas de 1 cm y añádela al guiso. Cocina tapado otros 18–22 minutos. Comprueba que el morcillo alcance 75 °C en el centro y se separe con un tenedor. Si hace falta, prolonga la cocción antes de añadir las alubias.",
      "Retira el laurel. Tritura una pequeña parte de las alubias con un poco del caldo y vierte la crema en la cazuela. Añade las alubias restantes y cocina a fuego suave 6 minutos, moviendo la cazuela con vaivenes. Prueba de sal."
    ],
    "freeze": "Reparte el morcillo y la zanahoria con las alubias y cúbrelos con su caldo antes de congelar las raciones frías. Es normal que el caldo del morcillo se vuelva gelatinoso en la nevera.",
    "finish": "Calienta la ración descongelada en una cazuela tapada a fuego medio 7–9 minutos. Espera a que se funda la gelatina del caldo antes de añadir agua y comprueba que el centro de la carne alcance 75 °C.",
    "side": "Unas tiras de pimiento rojo asado al natural con vinagre de Jerez."
  },
  {
    "id": 95,
    "name": "Garbanzos con bacalao y pimiento rojo",
    "desc": "El bacalao se cocina al final sobre los garbanzos para conservar las lascas grandes. El azafrán perfuma el caldo y el pimiento le aporta dulzor.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        560,
        "g",
        "lomo de bacalao al punto de sal descongelado"
      ],
      [
        240,
        "g",
        "pimiento rojo"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        12,
        "ud",
        "hebras de azafrán"
      ],
      [
        12,
        "g",
        "perejil fresco"
      ],
      [
        700,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Usa bacalao descongelado que no se haya descongelado. Comprueba que esté limpio de espinas, córtalo en trozos de 4 cm y resérvalo tapado en la nevera. Corta el pimiento en tiras finas y pica la cebolla y el ajo.",
      "Machaca las hebras de azafrán y añádelas a la cazuela con el caldo, la cebolla, el ajo y el pimiento. Lleva a ebullición, tapa y cocina a fuego medio 12–15 minutos, hasta que las tiras estén tiernas.",
      "Aplasta una pequeña parte de los garbanzos con un poco del caldo dorado. Devuélvelos a la cazuela junto con los enteros y cuece a fuego suave 5 minutos. Prueba de sal.",
      "Coloca el bacalao sobre los garbanzos, báñalo con el caldo y tapa. Cocina a fuego suave 6–9 minutos, según el grosor, hasta que el centro alcance 75 °C. Apaga, separa con cuidado las lascas más grandes y reparte el perejil lavado y picado."
    ],
    "freeze": "Guarda el potaje en recipientes bajos con las lascas bañadas en caldo. Enfría enseguida y congela las porciones frías. Si alguna se queda en la nevera, consúmela en 24 horas.",
    "finish": "Descongela en la nevera y consume en 24 horas. Calienta en una cazuela tapada 6–9 minutos a fuego medio hasta que el centro alcance 75 °C. Riega el pescado con el caldo caliente sin remover las lascas.",
    "side": "Una rebanada fina de pan tostado frotada con tomate maduro."
  },
  {
    "id": 96,
    "name": "Potaje de alubias negras con pollo y maíz",
    "desc": "El maíz dulce destaca entre las alubias negras y las tiras de pollo. El comino, el tomate y el cilantro dan sabor al caldo espeso.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "alubias negras cocidas y escurridas"
      ],
      [
        440,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        200,
        "g",
        "maíz dulce cocido y escurrido"
      ],
      [
        320,
        "g",
        "tomate"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        16,
        "g",
        "cilantro fresco"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Si partes de alubias negras secas, remójalas 12–16 horas y cuécelas en agua nueva siguiendo el envase hasta que estén tiernas. Pesa la cantidad de la receta ya cocida y escurrida. El tiempo indicado no incluye esta preparación.",
      "Pica la cebolla y el ajo y corta el tomate en dados. Lava el cilantro, separa las hojas y pica finos los tallos tiernos. Corta la pechuga a contrafibra en tiras de 1,5 cm de ancho.",
      "Pon la cebolla, el ajo, los tallos de cilantro y el comino en la cazuela con la mitad del caldo. Tapa y cuece a fuego medio 8 minutos. Añade el tomate y cocina otros 5 minutos con la tapa entreabierta.",
      "Machaca una cuarta parte de las alubias con el resto del caldo y vierte la mezcla en la cazuela. Cuando empiece a burbujear, incorpora las tiras de pollo separándolas para que se cuezan por igual. Tapa y cocina a fuego suave 7 minutos.",
      "Agrega las alubias enteras y el maíz escurrido. Cuece a fuego lento 5–7 minutos más, hasta que el centro de la tira de pollo más gruesa alcance 75 °C. Prueba de sal y añade las hojas de cilantro picadas al apagar el fuego."
    ],
    "freeze": "Congela el potaje completo en raciones frías y poco profundas. Deja las tiras de pechuga en el interior del caldo espeso de alubias para que no se sequen por los bordes.",
    "finish": "Añade un poco de agua a la ración descongelada y calienta en un cazo tapado a fuego medio 6–8 minutos. Separa las tiras de pollo a mitad de tiempo y comprueba que el centro alcance 75 °C.",
    "side": "Una tortilla de maíz caliente y un gajo de lima para exprimir al servir."
  },
  {
    "id": 97,
    "name": "Pollo con castañas y setas",
    "desc": "Las castañas rotas espesan el jugo oscuro de las setas. Las enteras entran al final para que se mantengan tiernas sin deshacerse.",
    "time": 45,
    "active": 16,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        280,
        "g",
        "castañas cocidas y peladas al natural"
      ],
      [
        320,
        "g",
        "champiñones portobello"
      ],
      [
        160,
        "g",
        "setas de ostra"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        0.5,
        "cdita",
        "tomillo seco"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Separa un tercio de las castañas, aprovechando las que estén rotas. Pica la cebolla y el ajo. Limpia las setas, corta los portobellos en cuartos y desgarra las setas de ostra en tiras anchas.",
      "Pon la cebolla, el ajo y la mitad de los portobellos en la cazuela con el caldo, el tomillo y las castañas rotas. Tapa y deja hervir suavemente 12 minutos. Retira del fuego y tritura hasta obtener una salsa marrón lisa.",
      "Corta el pollo en trozos de 4 cm y sumérgelo en la salsa. Incorpora las setas restantes y vuelve a llevar a ebullición suave. Cocina a fuego bajo 16 minutos con la tapa entreabierta y remueve desde el fondo de vez en cuando.",
      "Incorpora las castañas enteras y deja cocer 5–7 minutos más. Comprueba que el centro del pollo alcance 75 °C. Prueba de sal y aligera con agua si la crema queda demasiado espesa."
    ],
    "freeze": "Congela el guiso completo en raciones poco profundas. Deja las castañas enteras entre los trozos de pollo y cúbrelas con la salsa aún fluida, que espesará al enfriarse.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 7–9 minutos con un chorrito de agua. Mueve el cazo en círculos para ligar la salsa sin romper las castañas y comprueba que el centro del pollo alcance 75 °C.",
    "side": "Un poco de arroz integral cocido recoge la salsa de castañas."
  },
  {
    "id": 98,
    "name": "Pavo con lombarda y manzana",
    "desc": "La manzana rallada da cuerpo al jugo morado de la lombarda. Un poco de vinagre de manzana equilibra el dulzor de la fruta.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        520,
        "g",
        "col lombarda"
      ],
      [
        320,
        "g",
        "manzana Golden pelada y sin corazón"
      ],
      [
        160,
        "g",
        "cebolla morada"
      ],
      [
        24,
        "ml",
        "vinagre de manzana"
      ],
      [
        0.25,
        "cdita",
        "canela molida"
      ],
      [
        450,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Retira el tronco duro de la lombarda y corta las hojas en tiras de 1 cm. Corta la cebolla en juliana. Ralla la mitad de la manzana y corta el resto en dados de 2 cm. Trocea el pavo en dados de 3 cm.",
      "Pon la lombarda y la cebolla en una cazuela ancha con el caldo, la manzana rallada, el vinagre y la canela. Tapa y cocina a fuego medio 10 minutos para que la col pierda volumen.",
      "Abre huecos entre la lombarda y acomoda los dados de pavo en el caldo. Al recuperar el hervor, baja el fuego, tapa y cocina 20 minutos. Gira la carne a mitad de tiempo.",
      "Añade la manzana en dados y cuece con la tapa entreabierta 8–10 minutos más. La lombarda debe quedar tierna y la pieza de pavo más gruesa alcanzar 75 °C en el centro. Ajusta la sal."
    ],
    "freeze": "Congela el estofado completo con la manzana y el jugo de la lombarda. Pon una capa de col sobre la carne para que quede húmeda y deja los dados de manzana sin aplastar.",
    "finish": "Calienta la ración descongelada a fuego medio en una cazuela tapada 7–9 minutos. Separa las tiras de lombarda con una cuchara para que el caldo circule entre los dados y comprueba que el centro del pavo alcance 75 °C.",
    "side": "Una rebanada de pan de centeno tostado combina bien con la acidez de la manzana."
  },
  {
    "id": 99,
    "name": "Pollo en salsa de boniato y mandarina",
    "desc": "El boniato se tritura con zumo de mandarina y envuelve el pollo en una salsa naranja. La ralladura y el tomillo le dan un aroma cítrico.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        420,
        "g",
        "boniato pelado"
      ],
      [
        200,
        "ml",
        "zumo de mandarina"
      ],
      [
        1,
        "cdita",
        "ralladura de mandarina"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        0.5,
        "cdita",
        "tomillo seco"
      ],
      [
        400,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava las mandarinas, ralla solo la piel naranja y exprime el zumo. Corta el boniato en dados de 1,5 cm y pica la cebolla. Divide el pollo en trozos de unos 4 cm.",
      "Cuece el boniato y la cebolla en el caldo a fuego medio, con la cazuela tapada, 12–15 minutos. Cuando el boniato ceda al presionarlo, aparta del fuego y tritura con el zumo de mandarina hasta que no quede ningún trozo.",
      "Mezcla el tomillo con la salsa e incorpora el pollo. En cuanto vuelva a burbujear, baja el fuego y deja cocer 20–22 minutos con la tapa entreabierta. Remueve desde el fondo para que el boniato no se agarre.",
      "Comprueba que el centro del pollo alcance 75 °C y prueba de sal. Apaga el fuego, añade la ralladura de mandarina y deja reposar tapado 2 minutos para que perfume toda la salsa."
    ],
    "freeze": "Congela cada ración con la ralladura y el tomillo ya incorporados. Si la crema deja un surco al pasar la cuchara, añade un poco de agua antes de repartirla para que cubra bien la carne.",
    "finish": "Pasa la ración descongelada a un cazo y añade un chorrito de agua. Calienta a fuego medio-bajo 7–9 minutos, removiendo la crema desde el fondo para recuperar su textura. Comprueba que el centro del pollo alcance 75 °C.",
    "side": "El brócoli al vapor queda muy bien con la salsa de mandarina."
  },
  {
    "id": 100,
    "name": "Albóndigas de pavo en salsa de setas",
    "desc": "Las albóndigas se cuecen directamente en una crema de setas de ostra. La miga remojada mantiene el interior tierno y jugoso.",
    "time": 50,
    "active": 24,
    "ingredients": [
      [
        800,
        "g",
        "carne picada de pavo"
      ],
      [
        60,
        "g",
        "miga de pan"
      ],
      [
        90,
        "ml",
        "leche semidesnatada"
      ],
      [
        280,
        "g",
        "setas de ostra"
      ],
      [
        280,
        "g",
        "champiñones"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        0.5,
        "cdita",
        "tomillo seco"
      ],
      [
        550,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Limpia las setas de ostra, trocéalas y ponlas en una cazuela ancha con la cebolla, la mitad del ajo y el caldo. Tapa y deja hervir a fuego medio 12 minutos. Mientras tanto, lamina los champiñones.",
      "Empapa la miga con la leche 5 minutos. Mézclala con el pavo, el resto del ajo, el tomillo y una pizca de sal. Con las manos húmedas forma bolas de unos 4 cm de diámetro sin apretarlas demasiado.",
      "Aparta la cazuela del fuego y tritura las setas de ostra con su caldo. Añade los champiñones laminados y vuelve a calentar la crema hasta que burbujee suavemente.",
      "Introduce las albóndigas en una sola capa, repartidas en varias cazuelas si hace falta. Tapa y cuece a fuego bajo 8 minutos sin remover para que mantengan su forma.",
      "Gira las albóndigas con una cuchara y deja cocer otros 10–12 minutos. Mueve la cazuela por las asas para que la salsa no se agarre. Comprueba que la albóndiga más grande alcance 75 °C en el centro y ajusta la sal."
    ],
    "freeze": "Congela las albóndigas en una sola capa con los champiñones y la crema. Rellena con salsa los huecos entre las bolas para que conserven la forma y se calienten por igual.",
    "finish": "Pon la ración descongelada en un cazo tapado con un poco de agua y calienta a fuego medio 7–9 minutos. Gira las albóndigas a mitad de tiempo y comprueba que la más grande alcance 75 °C en el centro.",
    "side": "Sirve sobre una capa de polenta cremosa para aprovechar la salsa de setas."
  },
  {
    "id": 101,
    "name": "Pollo guisado con coliflor y cúrcuma",
    "desc": "El tallo tierno de la coliflor se tritura para dar cuerpo al caldo amarillo de cúrcuma. Los ramitos se cuecen al final y conservan la forma.",
    "time": 45,
    "active": 16,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        600,
        "g",
        "coliflor limpia"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        12,
        "g",
        "jengibre fresco"
      ],
      [
        1,
        "cdita",
        "cúrcuma molida"
      ],
      [
        24,
        "ml",
        "zumo de limón"
      ],
      [
        600,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Separa la coliflor en ramitos grandes de unos 4 cm. Pela la parte tierna del tronco y córtala en dados pequeños. Pica la cebolla y el ajo, ralla el jengibre y corta el pollo en trozos de unos 4 cm.",
      "Mezcla la cúrcuma con el caldo en la cazuela. Añade el tronco de coliflor, la cebolla, el ajo y el jengibre. Tapa y cuece a fuego medio 12 minutos. Tritura las verduras en el caldo hasta que quede ligeramente cremoso.",
      "Incorpora el pollo y deja hervir suavemente 12 minutos. Distribuye los ramitos de coliflor sobre la carne con los tallos hacia abajo. Tapa y cocina al vapor del guiso 8–10 minutos más.",
      "Pincha los tallos para comprobar que estén tiernos pero enteros y verifica que el pollo llegue a 75 °C en el centro. Apaga el fuego, incorpora el zumo de limón al caldo y ajusta la sal."
    ],
    "freeze": "Congela el pollo y los ramitos juntos con el caldo de cúrcuma. Coloca la coliflor en la parte superior, sin comprimirla, y vierte el caldo por encima para mantenerla húmeda.",
    "finish": "Calienta la ración descongelada a fuego medio en un cazo tapado 6–8 minutos. Baña la coliflor con el caldo a mitad de tiempo en lugar de removerla. Comprueba que el centro del pollo alcance 75 °C.",
    "side": "Un poco de arroz basmati cocido absorbe el caldo especiado."
  },
  {
    "id": 102,
    "name": "Pavo en salsa de avellanas y puerro",
    "desc": "El puerro da cuerpo a la salsa y la mostaza realza el sabor de las avellanas tostadas. Tritura una parte y deja el resto picado entre los dados de pavo.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        400,
        "g",
        "puerro limpio"
      ],
      [
        40,
        "g",
        "avellanas tostadas sin sal"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        16,
        "g",
        "mostaza de Dijon"
      ],
      [
        550,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Abre el puerro a lo largo, lava bien entre las capas y córtalo en rodajas finas. Pela el ajo y pica gruesa una cuarta parte de las avellanas. Trocea el pavo en tacos de unos 3 cm.",
      "Pon el puerro, el ajo y las avellanas enteras con el caldo en la cazuela. Tapa y deja hervir suavemente 12–15 minutos. Tritura a conciencia con la mostaza hasta conseguir una salsa lisa.",
      "Añade el pavo y calienta hasta que aparezcan burbujas pequeñas. Cuece a fuego bajo con la tapa entreabierta 23–25 minutos. Remueve con una espátula por el fondo para evitar que la avellana se pegue.",
      "Incorpora las avellanas picadas y cocina otros 5 minutos. El pavo debe quedar tierno y alcanzar 75 °C en el centro. Prueba antes de salar, porque la mostaza ya sazona la salsa."
    ],
    "freeze": "Congela el guiso completo con las avellanas picadas dentro. Remueve la salsa antes de repartirla y deja suficiente crema entre los tacos de pavo para que no se resequen.",
    "finish": "Calienta la ración descongelada en un cazo a fuego medio-bajo 7–9 minutos con un chorrito de agua. Si la crema se ha separado, bátela suavemente con una cuchara entre los tacos de carne. Comprueba que el centro del pavo llegue a 75 °C.",
    "side": "Unas judías verdes al vapor acompañan bien la salsa de avellanas."
  },
  {
    "id": 103,
    "name": "Pollo con col y zanahoria al pimentón",
    "desc": "El repollo se cuece en tiras anchas y absorbe el caldo rojo de pimentón ahumado. La zanahoria aporta un dulzor suave a cada cucharada.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        500,
        "g",
        "repollo limpio"
      ],
      [
        320,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        40,
        "g",
        "tomate concentrado"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        650,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Quita las nervaduras gruesas del repollo y córtalo en tiras de 2 cm. Pela la zanahoria y córtala en rodajas de medio centímetro. Pica la cebolla y el ajo y trocea los contramuslos en dados de 4 cm.",
      "Disuelve el pimentón y el tomate concentrado en el caldo frío para evitar grumos. Añade la zanahoria, la cebolla y el ajo y cuece tapado a fuego medio 8 minutos desde que rompa a hervir.",
      "Incorpora el pollo y distribuye el repollo por encima. Tapa y deja hervir suavemente 10 minutos. Cuando la col haya perdido volumen, húndela con cuidado en el caldo.",
      "Cocina con la tapa entreabierta 12–15 minutos más. Comprueba que la zanahoria esté tierna y que el trozo de pollo más grueso alcance 75 °C en el centro. Prueba de sal y aparta del fuego."
    ],
    "freeze": "Congela las raciones con las tiras de col y las rodajas de zanahoria sumergidas en el caldo rojo. Reparte primero los sólidos y después el líquido para que todas queden igual de caldosas.",
    "finish": "Calienta la ración descongelada en una cazuela tapada a fuego medio 6–8 minutos. Abre huecos entre las tiras de repollo para que circule el caldo y comprueba que el centro del pollo alcance 75 °C.",
    "side": "Una tostada de pan integral permite aprovechar el caldo de pimentón."
  },
  {
    "id": 104,
    "name": "Pavo estofado con pera y salvia",
    "desc": "La pera se funde con la zanahoria en una salsa dorada. La salvia y el vinagre de manzana equilibran el dulzor de la fruta.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        360,
        "g",
        "pera pelada y sin corazón"
      ],
      [
        160,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        0.5,
        "cdita",
        "salvia seca"
      ],
      [
        20,
        "ml",
        "vinagre de manzana"
      ],
      [
        420,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Elige peras maduras pero firmes. Corta la pulpa en dados y la zanahoria en rodajas finas. Pica la cebolla y divide el pavo en trozos de unos 3 cm.",
      "Cuece la cebolla y la zanahoria en el caldo con la cazuela tapada a fuego medio 8 minutos. Incorpora la pera y la mitad de la salvia desmenuzada. Tapa y cocina otros 6–8 minutos, hasta que la zanahoria se pueda aplastar.",
      "Retira del fuego y tritura el contenido de la cazuela hasta que no queden trozos de fruta. Sumerge los dados de pavo en la salsa dorada. Cuando vuelva a hervir, baja el fuego y cocina con la tapa entreabierta 25 minutos, removiendo desde el fondo.",
      "Incorpora el resto de la salvia y el vinagre de manzana. Cuece 3–5 minutos más y comprueba que el pavo esté tierno y alcance 75 °C en el centro. Ajusta la sal."
    ],
    "freeze": "Congela el estofado completo con la salvia ya integrada en la salsa. Deja los trozos de pavo bajo la crema de pera y evita reducirla demasiado, porque espesará al enfriarse.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio-bajo 7–9 minutos. Remueve con frecuencia para que la pera no se agarre y añade un poco de agua si hace falta. Comprueba que el centro del pavo llegue a 75 °C.",
    "side": "Prueba la salsa con una guarnición de zanahoria y calabacín al vapor."
  },
  {
    "id": 105,
    "name": "Ternera estofada con castañas y zanahoria",
    "desc": "Las castañas rotas espesan la salsa de laurel y tomillo. Las enteras se incorporan al final para que conserven su forma junto a la zanahoria.",
    "time": 145,
    "active": 20,
    "ingredients": [
      [
        760,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        300,
        "g",
        "castañas cocidas y peladas"
      ],
      [
        320,
        "g",
        "zanahoria"
      ],
      [
        240,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        25,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        0.5,
        "cdita",
        "tomillo seco"
      ],
      [
        800,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Corta el morcillo en dados de 3 cm. Disuelve el tomate concentrado en el caldo y ponlo en una cazuela con la cebolla, el ajo, el laurel y el tomillo.",
      "Cuando el caldo hierva, incorpora la carne. Recupera el hervor, baja el fuego y tapa. Guisa 90–105 minutos con un burbujeo suave. Remueve de vez en cuando y añade agua caliente si la carne empieza a quedar al descubierto.",
      "Pela la zanahoria y córtala en rodajas de 1,5 cm. Cuando el morcillo empiece a ceder al pincharlo, incorpora la zanahoria y cocina 20–25 minutos más. La carne debe quedar tierna y superar los 75 °C en el centro. Si sigue firme, prolonga la cocción.",
      "Retira el laurel. Aplasta un cuarto de las castañas, empezando por las que estén rotas, con un poco de caldo de la cazuela. Mezcla esa crema con la salsa y reparte encima el resto de las castañas.",
      "Deja cocer a fuego bajo 5 minutos. Mueve la cazuela en círculos para ligar los jugos sin romper las castañas. Prueba de sal y apaga el fuego cuando la salsa cubra el dorso de la cuchara."
    ],
    "freeze": "Reparte primero la ternera y la zanahoria, coloca las castañas enteras encima y cúbrelas con salsa. Déjala algo fluida porque la castaña triturada la espesa al enfriarse.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio-bajo 7–9 minutos. Si la salsa está muy densa, añade un chorrito de agua. Balancea el cazo sin aplastar las castañas y comprueba que el centro alcance 75 °C.",
    "side": "Con las castañas ya queda un buen plato de cuchara. Si te apetece añadir verdura, prueba con coliflor al vapor."
  },
  {
    "id": 106,
    "name": "Ternera a la bourguignon",
    "desc": "El vino tinto se reduce con cebolla y tomillo. La morcillo de ternera se guisa despacio en esa salsa con zanahoria, cebollitas y champiñones.",
    "time": 160,
    "active": 25,
    "ingredients": [
      [
        780,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        300,
        "ml",
        "vino tinto seco"
      ],
      [
        550,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ],
      [
        260,
        "g",
        "zanahoria"
      ],
      [
        240,
        "g",
        "cebollitas perla peladas"
      ],
      [
        280,
        "g",
        "champiñones"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        35,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo y ponlos en una cazuela con el vino y el tomillo. Hierve destapado a fuego medio 10–12 minutos, hasta que el vino se haya reducido aproximadamente a la mitad.",
      "Añade el caldo, el tomate concentrado y el laurel. Remueve para disolver el tomate. Corta la ternera en dados de 4 cm e incorpóralos en cuanto hierva la salsa.",
      "Tapa y guisa a fuego muy suave 90–105 minutos. Gira los dados de vez en cuando y añade agua caliente si falta líquido. Cuando la carne empiece a ablandarse, incorpora la zanahoria pelada en rodajas gruesas y las cebollitas enteras. Cuece 15 minutos más.",
      "Limpia los champiñones, córtalos por la mitad y añádelos al guiso. Cocina con la tapa entreabierta 15–20 minutos. Comprueba que la carne supere los 75 °C en el centro y se separe con el tenedor. Si aún está dura, alarga la cocción.",
      "Retira el laurel. Si la salsa queda ligera, pasa la carne y las verduras a una fuente, reduce el jugo a fuego medio 5 minutos y vuelve a juntar todo en la cazuela. Prueba antes de salar."
    ],
    "freeze": "Reparte las cebollitas y los champiñones sin presionarlos. La salsa debe cubrir los dados de ternera. Al enfriarse se volverá más densa, así que evita reducirla en exceso.",
    "finish": "Pon la ración descongelada en una cazuela pequeña. Calienta tapado a fuego medio 7–9 minutos, girando la carne a mitad de tiempo. Destapa al final si las setas sueltan líquido y comprueba que el centro llegue a 75 °C.",
    "side": "El pan de masa madre tostado va bien con la salsa de vino y tomillo."
  },
  {
    "id": 107,
    "name": "Magro de cerdo con manzana y mostaza",
    "desc": "La manzana y la zanahoria se trituran con los jugos de la paleta. La mostaza a la antigua deja sus granos enteros en la crema dorada.",
    "time": 95,
    "active": 18,
    "ingredients": [
      [
        840,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        360,
        "g",
        "manzana Golden pelada y sin corazón"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "zanahoria"
      ],
      [
        45,
        "g",
        "mostaza a la antigua"
      ],
      [
        20,
        "ml",
        "vinagre de manzana"
      ],
      [
        0.5,
        "cdita",
        "romero seco"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla en tiras y la zanahoria pelada en rodajas finas. Ponlas en una cazuela con el caldo, el vinagre de manzana y el romero. Lleva a ebullición mientras cortas la paleta en dados de 3 cm.",
      "Incorpora el cerdo, recupera el hervor y cocina con tapa a fuego bajo 45–55 minutos. Remueve de vez en cuando para que los dados queden bañados en el caldo.",
      "Corta la manzana en láminas, añádela al guiso y cuece otros 20–25 minutos. La fruta debe deshacerse con la cuchara y el cerdo quedar tierno y alcanzar al menos 75 °C en el centro. Si la paleta sigue firme, déjala un poco más.",
      "Saca la carne con una espumadera y tritura las verduras y la manzana con su líquido. Incorpora la mostaza sin triturarla. Devuelve el magro a la salsa y deja que burbujee suavemente 2 minutos. Ajusta la sal."
    ],
    "freeze": "Guarda cada ración con la crema de manzana repartida también entre los dados. Si al pasar la cuchara queda un surco que tarda en cerrarse, aligérala con un poco de agua antes de congelar.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio-bajo 7–9 minutos. Remueve desde el fondo para que la manzana no se pegue y deshaz cualquier grumo de salsa. El centro debe llegar a 75 °C.",
    "side": "El arroz integral cocido aparte recoge la crema de manzana y contrasta con los granos de mostaza."
  },
  {
    "id": 108,
    "name": "Ternera con alcachofas y guisantes",
    "desc": "La ternera deja un caldo sabroso de cebolla y ajo. Las alcachofas en cuartos y los guisantes se añaden cuando la carne ya está melosa.",
    "time": 140,
    "active": 18,
    "ingredients": [
      [
        720,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        400,
        "g",
        "corazones de alcachofa congelados en cuartos"
      ],
      [
        220,
        "g",
        "guisantes congelados"
      ],
      [
        260,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        25,
        "g",
        "tomate concentrado"
      ],
      [
        12,
        "g",
        "perejil fresco"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        700,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla, el ajo y los tallos tiernos del perejil. Reserva las hojas. Cuece la cebolla, el ajo y los tallos con el caldo y el tomate concentrado en una cazuela tapada 12 minutos desde que rompa a hervir. Tritura la base.",
      "Corta el morcillo en dados de 3 cm y añádelos al caldo con el laurel. Cuando vuelva a hervir, tapa y guisa a fuego bajo 90–105 minutos. Remueve de vez en cuando y añade agua caliente si el caldo se reduce demasiado.",
      "Comprueba que la carne supere los 75 °C en el centro y esté casi tierna. Si ofrece resistencia, prolonga la cocción antes de incorporar las verduras. Retira el laurel.",
      "Consulta los tiempos de cocción de las alcachofas y los guisantes. Añade primero la verdura que necesite más tiempo y, cuando le falte lo que tarda la otra, incorpora la segunda. Cuenta los minutos desde que el caldo vuelva a hervir tras cada adición.",
      "Cuando las verduras estén tiernas, pica las hojas del perejil y agrégalas a la cazuela. Cuece 1 minuto y prueba de sal. Mueve la cazuela por las asas para no romper los cuartos de alcachofa."
    ],
    "freeze": "Distribuye las alcachofas en la parte superior de cada recipiente y rellena los huecos con guisantes y caldo. Congela en recipientes rígidos para proteger las hojas.",
    "finish": "Calienta la ración descongelada en una cazuela pequeña con tapa 7–9 minutos a fuego medio. Baña las alcachofas con el caldo caliente en lugar de removerlas con fuerza. Comprueba que el centro de la carne alcance 75 °C.",
    "side": "Una tostada integral frotada con ajo va bien con el caldo de carne y alcachofas."
  },
  {
    "id": 109,
    "name": "Lomo de cerdo a la sidra con puerros",
    "desc": "La sidra aporta acidez y el puerro da cuerpo a la salsa ámbar. El lomo entra al final para que los trozos se mantengan jugosos.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "lomo de cerdo fresco sin grasa visible"
      ],
      [
        400,
        "g",
        "puerro limpio"
      ],
      [
        300,
        "ml",
        "sidra natural seca"
      ],
      [
        350,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        80,
        "g",
        "zanahoria"
      ],
      [
        0.5,
        "cdita",
        "tomillo seco"
      ]
    ],
    "steps": [
      "Corta la parte blanca del puerro en rodajas de 1 cm. Reserva la mitad y pica el resto junto con la cebolla y la zanahoria pelada.",
      "Pon las verduras picadas en una cazuela con la sidra y el tomillo. Deja hervir a fuego medio, sin tapar, 8–10 minutos para concentrar el sabor. Vierte el caldo, tapa y cuece 12 minutos a fuego suave.",
      "Tritura la salsa hasta que quede fina. Añade las rodajas de puerro reservadas y cocina a fuego bajo 5 minutos. Mientras tanto, corta el lomo en dados de 2,5 cm.",
      "Incorpora la carne y espera a que la salsa vuelva a burbujear. Tapa y deja a fuego suave 8–12 minutos. Gira los dados a media cocción y comprueba que el centro del más grueso alcance 75 °C. Ajusta la sal y retira del fuego en cuanto esté hecho."
    ],
    "freeze": "Cubre por completo el lomo con la salsa de sidra. Deja las rodajas de puerro encima y reparte el guiso enseguida en recipientes bajos para que la carne no siga cocinándose en la cazuela.",
    "finish": "Calienta la ración descongelada con tapa a fuego medio-bajo 5–8 minutos. Gira los dados y báñalos con la salsa. Retira del fuego cuando el centro alcance 75 °C para que el lomo no se reseque.",
    "side": "Un poco de polenta instantánea preparada con agua sirve de base para el puerro y la salsa de sidra."
  },
  {
    "id": 110,
    "name": "Albóndigas de ternera en salsa de cebolla",
    "desc": "La cebolla se cuece con laurel y caldo de carne hasta quedar muy blanda. Triturada, forma una salsa espesa que se adhiere a las albóndigas.",
    "time": 60,
    "active": 25,
    "ingredients": [
      [
        720,
        "g",
        "carne picada de ternera magra"
      ],
      [
        560,
        "g",
        "cebolla"
      ],
      [
        550,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ],
      [
        60,
        "g",
        "miga de pan"
      ],
      [
        100,
        "ml",
        "leche semidesnatada"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "tomate concentrado"
      ],
      [
        15,
        "ml",
        "vinagre de Jerez"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ]
    ],
    "steps": [
      "Corta la cebolla en tiras finas y pica el ajo. Pon la cebolla y la mitad del ajo en una cazuela ancha con el caldo, el laurel, el vinagre y el tomate concentrado. Tapa y cuece a fuego medio-bajo 22–25 minutos desde el primer hervor.",
      "Mientras tanto, remoja la miga en la leche 5 minutos y aplástala. Mézclala con la ternera, el ajo restante y una pizca de sal. Con las manos húmedas forma albóndigas de unos 3,5 cm, sin apretar demasiado.",
      "Retira el laurel. Tritura la cebolla con su caldo y comprueba que la salsa fluya fácilmente al inclinar la cazuela. Si está muy espesa, añade un poco de agua caliente.",
      "Cuando la salsa empiece a burbujear, coloca las albóndigas en una sola capa y cúbrelas con la cebolla triturada. Tapa y cocina a fuego bajo 10 minutos sin moverlas.",
      "Gira las albóndigas y deja cocer 10–13 minutos más. Comprueba que la más grande llegue a 75 °C en el centro. Mueve la cazuela en círculos para mezclar los jugos y ajusta la sal."
    ],
    "freeze": "Coloca las albóndigas en una sola capa, con salsa debajo y por encima. Deja que la salsa de cebolla quede algo suelta para compensar el líquido que absorbe la miga.",
    "finish": "Calienta la ración descongelada en un cazo tapado con un chorrito de agua durante 7–9 minutos a fuego medio-bajo. Gira cada albóndiga una vez y remueve la salsa desde el fondo. Comprueba que el centro alcance 75 °C.",
    "side": "Una rebanada de pan integral tostado te servirá para aprovechar la salsa de cebolla."
  },
  {
    "id": 111,
    "name": "Cordero con calabaza y romero",
    "desc": "El romero y el pimentón ahumado perfuman el caldo de cordero. Parte de la calabaza se funde en la salsa y el resto queda en dados tiernos.",
    "time": 105,
    "active": 18,
    "ingredients": [
      [
        800,
        "g",
        "pierna de cordero deshuesada sin grasa visible"
      ],
      [
        600,
        "g",
        "calabaza pelada"
      ],
      [
        220,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        180,
        "g",
        "tomate triturado"
      ],
      [
        1,
        "cdita",
        "romero seco"
      ],
      [
        1.5,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        600,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Ralla una cuarta parte de la calabaza y corta el resto en dados de 3 cm. Pica la cebolla y el ajo y corta el cordero en trozos regulares de unos 3 cm.",
      "Mezcla en una cazuela el caldo, el tomate, la calabaza rallada, la cebolla, el ajo, el romero y el pimentón. Lleva a ebullición e incorpora el cordero.",
      "En cuanto recupere el hervor, tapa y cocina a fuego muy suave 60–75 minutos. Remueve de vez en cuando y añade agua caliente si la salsa se espesa antes de que el cordero empiece a estar tierno.",
      "Cuando el cordero ceda al pincharlo, incorpora los dados de calabaza. Guisa con la tapa entreabierta 15–20 minutos más, hasta que estén tiernos y enteros. Comprueba que el cordero supere los 75 °C en el centro.",
      "Aplasta algún dado de calabaza contra la pared de la cazuela para espesar el caldo si hace falta. Mezcla con suavidad, prueba de sal y retira del fuego."
    ],
    "freeze": "Usa recipientes bajos y rígidos. Coloca el cordero en el fondo y los dados de calabaza encima, sin apretarlos. Remueve la salsa de romero y pimentón antes de repartirla para que todas las raciones tengan la misma textura.",
    "finish": "Pasa la ración descongelada a un cazo y calienta tapado 7–9 minutos a fuego medio. Levanta la salsa con una espátula ancha para conservar los dados de calabaza. Comprueba que la carne alcance 75 °C en el centro.",
    "side": "Un poco de polenta cremosa recoge el jugo de calabaza, pimentón y romero."
  },
  {
    "id": 112,
    "name": "Carrilleras de cerdo con zanahoria y romero",
    "desc": "Las carrilleras se guisan enteras hasta que se pueden cortar con el tenedor. La zanahoria y el tomate dan a la salsa de romero su color teja.",
    "time": 155,
    "active": 20,
    "ingredients": [
      [
        880,
        "g",
        "carrilleras de cerdo sin hueso ni grasa exterior"
      ],
      [
        400,
        "g",
        "zanahoria"
      ],
      [
        260,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "puerro limpio"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        40,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "cdita",
        "romero seco"
      ],
      [
        700,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Retira de las carrilleras las telillas duras que queden en la superficie. Déjalas enteras. Pela la zanahoria, corta el puerro y la zanahoria en rodajas y pica la cebolla y el ajo.",
      "Mezcla el caldo con el tomate concentrado y el romero en una cazuela donde las carrilleras quepan sin amontonarse. Añade las verduras y acomoda las piezas entre ellas. Si no quedan casi cubiertas, añade un poco de agua caliente.",
      "Lleva a ebullición, baja el fuego al mínimo y tapa. Guisa 110–135 minutos con un hervor muy suave. Gira las piezas cada media hora y vigila el nivel de líquido.",
      "Comprueba que el centro de la pieza más gruesa supere los 75 °C y que un tenedor entre con facilidad. Si aún está firme, alarga la cocción. Retira las carrilleras a una fuente con una espumadera para mantenerlas enteras.",
      "Tritura las verduras con los jugos de la cazuela hasta conseguir una salsa fina. Si queda demasiado densa, aligérala con agua caliente. Devuelve las piezas a la salsa, ajusta la sal y cocina 2 minutos a fuego suave."
    ],
    "freeze": "Guarda las carrilleras enteras y cubiertas con la salsa de zanahoria. Al enfriarse, la gelatina de la carne espesará el jugo. Evita reducirlo demasiado antes de congelar.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 8–10 minutos, girando las piezas a mitad de tiempo. Baña la carne con la salsa y prolonga el calentamiento si el centro aún no llega a 75 °C.",
    "side": "Un puré de coliflor al vapor deja que destaque el sabor de las carrilleras y el romero."
  },
  {
    "id": 113,
    "name": "Lentejas con pollo y castañas",
    "desc": "Las castañas machacadas espesan el caldo de las pardinas. Las que se dejan enteras aportan un dulzor suave entre las tiras de pollo.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        440,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        200,
        "g",
        "castañas cocidas y peladas al natural"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "champiñones portobello"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        720,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Limpia los champiñones y pícalos muy finos, incluidos los tallos. Pica la cebolla y el ajo. Corta el pollo en tiras de unos 2 cm de ancho.",
      "Pon la cebolla, el ajo y los champiñones en una cazuela con el tomillo y la mitad del caldo. Tapa y deja que hierva suavemente 10 minutos, hasta que el caldo tome el color de los champiñones.",
      "Aparta la cazuela del fuego. Añade un tercio de las castañas y tritura con la batidora de mano. Vierte el resto del caldo y vuelve a poner al fuego. Cuando empiece a hervir, sumerge las tiras de pollo y cocina tapado a fuego suave 12–15 minutos.",
      "Incorpora las pardinas y el resto de las castañas enteras. Deja hervir suavemente otros 5–6 minutos sin remover en exceso. Comprueba que la tira más gruesa de pollo llegue a 75 °C en el centro y prueba de sal."
    ],
    "freeze": "Congela cada ración fría con las tiras de pollo cubiertas de caldo. Reparte las castañas enteras con una cuchara ancha para que conserven la forma.",
    "finish": "Pon la ración descongelada en un cazo con un chorrito de agua. Tapa y calienta a fuego medio 6–8 minutos, moviendo el cazo en círculos para aligerar la crema de castañas. Comprueba que el centro alcance 75 °C.",
    "side": "Unos gajos de manzana ácida para contrastar con el dulzor de las castañas."
  },
  {
    "id": 114,
    "name": "Alubias blancas con pollo y berza",
    "desc": "La berza se cuece en tiras finas con el pollo y el azafrán. Unas pocas alubias machacadas dan cuerpo al caldo dorado.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        480,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        400,
        "g",
        "hojas de berza sin nervios gruesos"
      ],
      [
        160,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        12,
        "ud",
        "hebras de azafrán"
      ],
      [
        850,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava las hojas de berza, apílalas, enróllalas y córtalas en tiras de medio centímetro. Lava el puerro entre las capas y córtalo en rodajas. Pica el ajo y trocea el pollo en dados de 3 cm.",
      "Desmenuza el azafrán en una cazuela, vierte el caldo y añade el puerro y el ajo. Lleva a ebullición. Incorpora la berza por tandas, hundiendo las hojas en el caldo a medida que pierdan volumen. Tapa y cuece 8 minutos.",
      "Reparte el pollo entre las hojas y deja cocer a fuego lento con la tapa puesta 20–25 minutos. Comprueba que la berza esté tierna y que el trozo más grande de pollo alcance 75 °C en el centro.",
      "Aplasta con un tenedor una pequeña parte de las alubias en un poco de caldo. Devuelve la crema a la cazuela y añade el resto de las alubias enteras. Cuece 5 minutos a fuego suave y ajusta la sal."
    ],
    "freeze": "Congela el potaje frío con la berza bien sumergida. Reparte primero las hojas y el pollo y añade al final las alubias y el caldo para evitar que las pieles se abran.",
    "finish": "Calienta la ración descongelada en una cazuela tapada a fuego medio 7–9 minutos. Separa las tiras de berza a mitad de tiempo para que el calor llegue al pollo. Comprueba que el centro alcance 75 °C.",
    "side": "Una rebanada de pan de maíz tostado para mojar en el caldo de azafrán."
  },
  {
    "id": 115,
    "name": "Garbanzos con ternera y calabaza",
    "desc": "El morcillo se guisa despacio con pimiento choricero. La calabaza rallada espesa el caldo rojizo y el resto queda en dados tiernos.",
    "time": 135,
    "active": 22,
    "ingredients": [
      [
        680,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        480,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        480,
        "g",
        "calabaza pelada"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        40,
        "g",
        "pulpa de pimiento choricero"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        950,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Retira la grasa visible del morcillo y corta la carne en dados de 3 cm. Pica la cebolla y el ajo. Disuelve el pimentón y la pulpa de pimiento choricero en el caldo frío.",
      "Pon la carne en la cazuela con el caldo, el laurel, la cebolla y el ajo. Lleva a ebullición y retira la espuma de la superficie. Tapa y cuece a fuego muy suave 85–100 minutos. Añade agua caliente si el líquido deja de cubrir la carne.",
      "Ralla un tercio de la calabaza y corta el resto en dados de 2,5 cm. Comprueba que el morcillo alcance 75 °C en el centro y ceda al pincharlo. Si aún está duro, prolonga la cocción antes de incorporar la calabaza.",
      "Retira el laurel y añade la calabaza rallada y los dados. Cocina a fuego lento 10 minutos con la tapa entreabierta. Incorpora los garbanzos y cuece 6–8 minutos más, hasta que la calabaza esté tierna y el caldo se adhiera a la carne. Ajusta la sal."
    ],
    "freeze": "Reparte los dados de morcillo y calabaza sin aplastarlos. Congela las porciones frías con el caldo algo más ligero de lo que te guste, ya que el morcillo aporta gelatina.",
    "finish": "Pon la ración descongelada en una cazuela tapada y calienta 7–9 minutos a fuego medio. Deja que la gelatina se funda antes de decidir si hace falta agua. Comprueba que el centro de la carne alcance 75 °C.",
    "side": "Unas semillas de calabaza tostadas sin sal aportan un toque crujiente al guiso."
  },
  {
    "id": 116,
    "name": "Lentejas con pavo y boniato",
    "desc": "El boniato se tritura con el jengibre y la cebolla. Queda un caldo naranja y aterciopelado que envuelve los dados de pavo y las pardinas.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        480,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        360,
        "g",
        "boniato pelado"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "jengibre fresco"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        20,
        "ml",
        "zumo de limón"
      ],
      [
        900,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Ralla el boniato por la parte gruesa del rallador. Pica la cebolla y el ajo y ralla el jengibre fino. Corta el pavo en dados de 2 cm.",
      "Mezcla en una cazuela el boniato, la cebolla, el ajo, el jengibre y el comino con dos tercios del caldo. Lleva a ebullición, tapa y cocina a fuego medio 12–15 minutos, hasta que el boniato se deshaga al tocarlo.",
      "Aparta la cazuela del fuego y tritura hasta obtener una crema fina. Incorpora el resto del caldo y vuelve a poner al fuego. Cuando empiece a burbujear, añade los dados de pavo y deja cocer tapado a fuego bajo 18–22 minutos. Remueve desde el fondo para que la crema no se pegue.",
      "Comprueba que el centro del pavo alcance 75 °C. Añade las lentejas y cuece a fuego suave 5 minutos más. Apaga el fuego, incorpora el zumo de limón para equilibrar el dulzor del boniato y ajusta la sal."
    ],
    "freeze": "Congela las lentejas frías con el pavo y toda la crema de boniato. Si la cuchara deja un surco que no se cierra, añade un poco de agua antes de repartir las porciones.",
    "finish": "Calienta la ración descongelada en un cazo a fuego medio 6–8 minutos con un chorrito de agua. Pasa una espátula por el fondo para integrar el boniato y comprueba que el centro alcance 75 °C.",
    "side": "Una cucharada de yogur griego natural para dar un toque ácido al guiso."
  },
  {
    "id": 117,
    "name": "Alubias pintas con magro y pimentón",
    "desc": "El pimiento rojo se ablanda con la cebolla y el pimentón ahumado. Los dados de magro entran cuando el caldo ya tiene sabor.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        760,
        "g",
        "judías pintas cocidas y escurridas"
      ],
      [
        440,
        "g",
        "lomo de cerdo fresco sin grasa visible"
      ],
      [
        280,
        "g",
        "pimiento rojo"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        28,
        "g",
        "tomate concentrado"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        12,
        "ml",
        "vinagre de Jerez"
      ],
      [
        700,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Quita las semillas y los nervios blancos del pimiento y córtalo en tiras de 1 cm. Pica la cebolla y el ajo. Corta el lomo de cerdo en dados de 2 cm.",
      "Mezcla en la cazuela el tomate concentrado y el pimentón con el caldo frío. Agrega la cebolla, el ajo y las tiras de pimiento. Cuando rompa a hervir, tapa y cocina a fuego medio 12–15 minutos, hasta que el pimiento esté flexible.",
      "Machaca unas pocas judías con un poco del caldo y devuélvelas a la cazuela. Añade los dados de magro y cocina 6 minutos a fuego suave, con la tapa puesta.",
      "Incorpora las judías restantes y mantén un hervor suave 5–7 minutos más. Comprueba que los dados de cerdo alcancen 75 °C en el centro. Apaga el fuego, incorpora el vinagre de Jerez y prueba de sal."
    ],
    "freeze": "Coloca los dados de magro en el fondo de cada recipiente. Cubre con las judías, las tiras de pimiento y el caldo al pimentón. Congela una vez frío para que el lomo conserve su jugosidad.",
    "finish": "Calienta la ración descongelada en una cazuela tapada 6–8 minutos a fuego medio. Gira los dados de lomo a mitad de tiempo y retira en cuanto el centro alcance 75 °C para que no se resequen.",
    "side": "Unos picos de pan integral para acompañar las pintas."
  },
  {
    "id": 118,
    "name": "Potaje de garbanzos con coliflor y almendras",
    "desc": "El tallo tierno de la coliflor y las almendras dan al caldo su color marfil. Los ramitos entran al final para que conserven la forma.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        600,
        "g",
        "coliflor limpia"
      ],
      [
        64,
        "g",
        "almendra cruda pelada"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        16,
        "ml",
        "zumo de limón"
      ],
      [
        750,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava la coliflor y separa los ramitos en piezas de unos 3 cm. Pela la parte fibrosa del tallo y pica el interior tierno. Trocea la cebolla y el ajo y machaca ligeramente una cuarta parte de las almendras en un mortero.",
      "Pon el tallo picado, la cebolla, el ajo y las almendras enteras en una cazuela con dos tercios del caldo. Tapa y cuece a fuego medio 12–15 minutos, hasta que el tallo esté tierno.",
      "Aparta del fuego y añade una pequeña parte de los garbanzos. Tritura con la batidora de mano hasta que el caldo quede liso. Vierte el resto del caldo y calienta de nuevo hasta que empiece a hervir.",
      "Incorpora los ramitos de coliflor, las almendras troceadas y el resto de los garbanzos. Tapa y cuece suavemente 8–10 minutos, hasta que los tallos de los ramitos se dejen pinchar sin romperse. Apaga, añade el zumo de limón y ajusta la sal."
    ],
    "freeze": "Reparte los ramitos en recipientes bajos y báñalos con los garbanzos y la crema de almendras. Congela las raciones frías sin apilar los ramitos para no aplastarlos.",
    "finish": "Pasa la ración descongelada a un cazo con un chorrito de agua. Calienta a fuego medio 6–8 minutos, levantando la crema desde el fondo para que no se pegue. Comprueba que el centro alcance 75 °C.",
    "side": "Unas tiras de baguette integral tostada sirven para recoger la crema de almendras."
  },
  {
    "id": 119,
    "name": "Judiones con setas y puerro",
    "desc": "Los portobello se trituran con algunos judiones para dar al caldo un tono tostado. Las setas de ostra quedan en tiras entre los aros de puerro.",
    "time": 40,
    "active": 16,
    "ingredients": [
      [
        1200,
        "g",
        "judiones de la Granja cocidos y escurridos"
      ],
      [
        360,
        "g",
        "setas de ostra"
      ],
      [
        200,
        "g",
        "champiñones portobello"
      ],
      [
        240,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "romero seco"
      ],
      [
        12,
        "ml",
        "vinagre de Jerez"
      ],
      [
        700,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Limpia los portobello y pícalos con sus tallos. Desgarra las setas de ostra en tiras anchas. Lava el puerro entre las capas y córtalo en rodajas de medio centímetro. Pica el ajo.",
      "Pon los portobello, el ajo y el romero en la cazuela con la mitad del caldo. Tapa y deja hervir suavemente 10 minutos. Retira del fuego y tritura con los judiones que se hayan abierto al escurrirlos o con una pequeña parte de los enteros.",
      "Añade el resto del caldo, las rodajas de puerro y las tiras de seta. Vuelve a poner la cazuela a fuego medio, tapa y cocina 10–12 minutos, hasta que las setas estén tiernas.",
      "Incorpora los judiones con cuidado y deja que el guiso burbujee muy suavemente 6–8 minutos. Mueve la cazuela con vaivenes para que la piel no se rompa. Apaga el fuego, añade el vinagre y prueba de sal."
    ],
    "freeze": "Usa un cucharón ancho para pasar los judiones a recipientes bajos sin romperlos. Congela el guiso frío con los granos cubiertos de caldo y las tiras de seta repartidas entre ellos.",
    "finish": "Calienta la ración descongelada en una cazuela ancha y tapada 7–9 minutos a fuego medio. Balancea la cazuela con suavidad para mezclar la crema sin partir los judiones. Comprueba que el centro alcance 75 °C.",
    "side": "Una tostada de masa madre frotada con un poco de ajo."
  },
  {
    "id": 120,
    "name": "Lentejas con albóndigas de pavo",
    "desc": "Las albóndigas pequeñas se cuecen en el caldo de tomate y pimentón. La miga remojada mantiene el pavo jugoso al recalentar las pardinas.",
    "time": 50,
    "active": 24,
    "ingredients": [
      [
        760,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        500,
        "g",
        "carne picada de pavo"
      ],
      [
        32,
        "g",
        "miga de pan"
      ],
      [
        220,
        "g",
        "zanahoria"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        12,
        "g",
        "perejil fresco"
      ],
      [
        240,
        "g",
        "tomate triturado"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        800,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Desmenuza la miga y humedécela con un poco del caldo frío. Pica finos el ajo y el perejil lavado. Corta la cebolla y la zanahoria en dados pequeños.",
      "Mezcla el pavo con la miga escurrida, el perejil y la mitad del ajo. Con las manos húmedas forma albóndigas de unos 2,5 cm, sin apretar demasiado. Resérvalas tapadas en la nevera mientras preparas el caldo.",
      "Pon la cebolla, la zanahoria y el ajo restante en una cazuela ancha con el tomate, el pimentón y el resto del caldo. Lleva a ebullición, tapa y cuece a fuego medio 10 minutos.",
      "Baja el fuego e introduce las albóndigas en el caldo sin amontonarlas. Cocina tapado 12–15 minutos con un hervor suave. Déjalas quietas los primeros minutos para que no se abran y comprueba que la más grande llegue a 75 °C en el centro.",
      "Añade las pardinas y cocina a fuego suave 5 minutos más. Mueve la cazuela para repartir las lentejas entre las albóndigas, prueba de sal y apaga el fuego."
    ],
    "freeze": "Distribuye las albóndigas en una sola capa en recipientes bajos y cubre con las pardinas, la zanahoria y el caldo rojizo. Congela el guiso ya frío para conservar las albóndigas enteras.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 7–9 minutos. Gira las albóndigas a mitad de tiempo para que se calienten por igual. Comprueba que el centro de la mayor alcance 75 °C.",
    "side": "Un trozo de pan de centeno para mojar en el caldo de tomate."
  },
  {
    "id": 121,
    "name": "Chana masala",
    "desc": "Garbanzos en una salsa de tomate, comino y garam masala. El limón equilibra las especias y una parte del garbanzo da cuerpo al caldo.",
    "time": 35,
    "active": 12,
    "ingredients": [
      [
        1000,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        480,
        "g",
        "tomate triturado"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        2,
        "cdita",
        "semillas de cilantro molidas"
      ],
      [
        1,
        "cdita",
        "garam masala"
      ],
      [
        0.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        0.25,
        "cdita",
        "cayena molida"
      ],
      [
        30,
        "ml",
        "zumo de limón"
      ],
      [
        16,
        "g",
        "cilantro fresco"
      ],
      [
        350,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo, ralla el jengibre y enjuaga los garbanzos. Separa los tallos tiernos del cilantro de las hojas y pícalos por separado.",
      "Cuece la cebolla, el ajo, el jengibre y los tallos en la mitad del caldo 8 minutos con tapa. Incorpora el tomate, el comino, el cilantro molido, la cúrcuma y la cayena. Deja hervir suavemente 7 minutos.",
      "Aplasta una cuarta parte de los garbanzos con el resto del caldo. Vierte la crema en la cazuela junto con los garbanzos enteros y cuece a fuego bajo 10 minutos, removiendo desde el fondo.",
      "Incorpora el garam masala y cocina 2 minutos más. Aparta del fuego y añade el zumo de limón y las hojas de cilantro picadas. Prueba de sal."
    ],
    "freeze": "Congela el chana masala con el limón y el cilantro ya mezclados. Deja la salsa algo suelta para que los garbanzos no absorban todo el líquido.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio. Añade un chorrito de agua y remueve para que la crema de garbanzos se integre con el tomate. Comprueba que toda la ración alcance 75 °C en el centro.",
    "side": "Un pan plano integral templado para recoger la salsa.",
    "origin": "India"
  },
  {
    "id": 122,
    "name": "Pollo jalfrezi con pimientos",
    "desc": "Los pimientos se cuecen en tiras gruesas en una salsa de tomate, jengibre y chile verde. El vinagre le da un punto ácido.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        240,
        "g",
        "pimiento rojo"
      ],
      [
        240,
        "g",
        "pimiento verde"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        400,
        "g",
        "tomate triturado"
      ],
      [
        180,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        10,
        "g",
        "chile verde fresco"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        1,
        "cdita",
        "garam masala"
      ],
      [
        0.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        16,
        "ml",
        "vinagre de manzana"
      ]
    ],
    "steps": [
      "Corta los pimientos en tiras anchas y la cebolla en gajos. Ralla el ajo y el jengibre, pica el chile sin semillas y trocea el pollo en dados de 3 cm.",
      "Pon la cebolla en una cazuela ancha con el caldo, el ajo, el chile y el jengibre. Tapa y deja hervir 6 minutos. Añade el tomate, la cúrcuma y el comino y cocina 5 minutos más.",
      "Sumerge el pollo en la salsa y cuece tapado a fuego medio-bajo 12 minutos. Reparte las tiras de pimiento por encima, vuelve a tapar y cocina 8 minutos.",
      "Mezcla con cuidado, añade el garam masala y el vinagre y deja reducir destapado 3 minutos. Comprueba que el centro del pollo alcance 75 °C."
    ],
    "freeze": "Guarda el pollo junto a los pimientos enteros en su salsa. Congela en una capa fina para que las tiras se descongelen sin perder la forma.",
    "finish": "Calienta la ración descongelada en una cazuela tapada a fuego medio 6–8 minutos. Mueve la cazuela por las asas para no partir los pimientos. Comprueba que el centro del pollo alcance 75 °C.",
    "side": "Prueba con coliflor cocida al vapor y unas gotas de lima.",
    "origin": "India"
  },
  {
    "id": 123,
    "name": "Keema matar de pavo",
    "desc": "Carne picada de pavo y guisantes en un jugo especiado de tomate. La cebolla rallada espesa la salsa entre los granos de carne.",
    "time": 35,
    "active": 14,
    "ingredients": [
      [
        760,
        "g",
        "carne picada de pavo"
      ],
      [
        360,
        "g",
        "guisantes congelados"
      ],
      [
        480,
        "g",
        "tomate"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        220,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        1,
        "cdita",
        "semillas de cilantro molidas"
      ],
      [
        1,
        "cdita",
        "garam masala"
      ],
      [
        0.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        10,
        "g",
        "chile verde fresco"
      ],
      [
        16,
        "g",
        "cilantro fresco"
      ]
    ],
    "steps": [
      "Ralla la cebolla, los tomates, el ajo y el jengibre por separado. Pica el chile sin semillas y el cilantro lavado.",
      "Cuece la cebolla, el ajo, el jengibre y el chile con el caldo 8 minutos a fuego medio. Añade el tomate, la cúrcuma, el comino y el cilantro molido y deja que hierva 5 minutos.",
      "Incorpora el pavo poco a poco y separa los grumos con una espátula. Cuece a fuego medio-bajo 9 minutos con la tapa entreabierta. Añade los guisantes y cocina otros 5–7 minutos o el tiempo indicado en el envase.",
      "Comprueba que la carne alcance 75 °C en el centro. Mezcla el garam masala y el cilantro fresco y apaga el fuego cuando aún quede jugo entre los trocitos de pavo."
    ],
    "freeze": "Extiende el keema en recipientes bajos y vierte el jugo de tomate sobre la carne antes de congelar. Los guisantes quedan protegidos bajo la salsa.",
    "finish": "Calienta la ración descongelada en un cazo 5–7 minutos a fuego medio con un poco de agua. Deshaz los bloques de carne con una espátula y remueve hasta alcanzar 75 °C en el centro.",
    "side": "Sírvelo sobre una tostada de pan de pueblo.",
    "origin": "Pakistán"
  },
  {
    "id": 124,
    "name": "Dal palak de espinacas",
    "desc": "Las lentejas rojas se deshacen en un caldo de cúrcuma y jengibre. Las espinacas picadas se reparten por toda la crema.",
    "time": 35,
    "active": 12,
    "ingredients": [
      [
        360,
        "g",
        "lentejas rojas peladas en seco"
      ],
      [
        400,
        "g",
        "espinacas frescas"
      ],
      [
        280,
        "g",
        "tomate"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        18,
        "g",
        "jengibre fresco"
      ],
      [
        1,
        "cdita",
        "cúrcuma molida"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        0.25,
        "cdita",
        "cayena molida"
      ],
      [
        24,
        "ml",
        "zumo de limón"
      ],
      [
        1200,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Enjuaga las lentejas en un colador hasta que el agua salga clara. Pica la cebolla, el ajo y el jengibre. Lava las espinacas y córtalas en tiras cortas.",
      "Junta en una cazuela las lentejas, el caldo, la cebolla, el jengibre, la cúrcuma y el comino. Cuando hierva, baja el fuego, tapa a medias y cuece 14 minutos. Remueve varias veces.",
      "Ralla los tomates, añádelos con el ajo y la cayena y cocina 7 minutos más. Si las lentejas siguen firmes, prolonga la cocción hasta que se deshagan al aplastarlas.",
      "Añade las espinacas en tandas, remueve y cuece 3–4 minutos. Al apagar el fuego, incorpora el zumo de limón y comprueba la sal."
    ],
    "freeze": "Congela el dal con las espinacas ya cocidas. Si la cuchara deja un surco que no se cierra, aligera con agua antes de repartir en porciones.",
    "finish": "Calienta la ración descongelada en un cazo 6–8 minutos a fuego medio-bajo. Añade agua poco a poco y remueve desde el fondo para separar las tiras de espinaca. Comprueba que toda la ración alcance 75 °C en el centro.",
    "side": "Un chapati caliente queda bien con esta crema.",
    "origin": "India"
  },
  {
    "id": 125,
    "name": "Lentejas rojas con calabaza",
    "desc": "La calabaza da dulzor a las lentejas. El panch phoron, una mezcla de cinco especias, aporta notas de hinojo y mostaza.",
    "time": 35,
    "active": 12,
    "ingredients": [
      [
        340,
        "g",
        "lentejas rojas peladas en seco"
      ],
      [
        520,
        "g",
        "calabaza pelada"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        16,
        "g",
        "jengibre fresco"
      ],
      [
        0.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        1.5,
        "cdita",
        "panch phoron molido"
      ],
      [
        8,
        "g",
        "chile verde fresco"
      ],
      [
        12,
        "g",
        "cilantro fresco"
      ],
      [
        1200,
        "ml",
        "agua"
      ]
    ],
    "steps": [
      "Lava las lentejas. Ralla un tercio de la calabaza y corta el resto en dados de 3 cm. Pica la cebolla, el ajo, el jengibre y el chile sin semillas.",
      "Pon la cebolla, el ajo, el jengibre, el chile, la calabaza rallada y el agua en una cazuela. Añade la cúrcuma y la mitad del panch phoron. Lleva a ebullición y cuece 5 minutos.",
      "Incorpora las lentejas y deja hervir suavemente 8 minutos. Añade los dados de calabaza y cuece a fuego bajo 12–15 minutos, con la tapa entreabierta, hasta que el interior de los dados esté tierno y las lentejas se deshagan.",
      "Remueve con cuidado desde el fondo. Agrega el panch phoron restante, deja hervir 2 minutos y termina con el cilantro picado y sal al gusto."
    ],
    "freeze": "Reparte los dados enteros con una cuchara ancha y cúbrelos con las lentejas. Congela la mezcla aún caldosa para compensar el espesor de la calabaza.",
    "finish": "Pon la ración descongelada en un cazo con un chorrito de agua. Tapa y calienta 6–8 minutos a fuego medio, girando los dados con suavidad para no romperlos. Comprueba que toda la ración alcance 75 °C en el centro.",
    "side": "Combina con coliflor cocida al vapor.",
    "origin": "Bangladés"
  },
  {
    "id": 126,
    "name": "Rajma de alubias rojas",
    "desc": "La salsa de cebolla y tomate se espesa con las propias alubias. Un toque de cardamomo y garam masala perfuma el caldo.",
    "time": 40,
    "active": 12,
    "ingredients": [
      [
        1000,
        "g",
        "alubias rojas cocidas y escurridas"
      ],
      [
        480,
        "g",
        "tomate triturado"
      ],
      [
        220,
        "g",
        "cebolla"
      ],
      [
        14,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        1.5,
        "cdita",
        "semillas de cilantro molidas"
      ],
      [
        1,
        "cdita",
        "garam masala"
      ],
      [
        0.25,
        "cdita",
        "cardamomo molido"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        450,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Enjuaga y escurre las alubias ya cocidas. Pica la cebolla y ralla el ajo y el jengibre.",
      "Pon la cebolla, el ajo y el jengibre con la mitad del caldo en la cazuela y cuece tapado 10 minutos. Añade el comino, el cilantro molido, el cardamomo, el pimentón y el tomate. Deja hervir 8 minutos a fuego medio.",
      "Retira del fuego y tritura el contenido de la cazuela con una quinta parte de las alubias y el caldo restante. Añade las alubias enteras y vuelve a calentar.",
      "Cuece a fuego suave 12–15 minutos, moviendo la cazuela para que no se pegue. Incorpora el garam masala los últimos 2 minutos, ajusta la sal y deja la salsa fluida."
    ],
    "freeze": "Congela las alubias enteras cubiertas con la crema de tomate. Reparte primero los granos para que todas las raciones lleven la misma cantidad de salsa.",
    "finish": "Calienta la ración descongelada a fuego medio 6–8 minutos en un cazo tapado. Añade agua si espesa demasiado y despega la crema del fondo con una espátula. Comprueba que toda la ración alcance 75 °C en el centro.",
    "side": "Un pan plano recién calentado para mojar en el rajma.",
    "origin": "India"
  },
  {
    "id": 127,
    "name": "Pollo karahi",
    "desc": "El tomate fresco se rompe durante la cocción y envuelve el pollo en una salsa corta. El jengibre en tiras y el chile verde destacan al final.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        840,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        840,
        "g",
        "tomate"
      ],
      [
        18,
        "g",
        "ajo"
      ],
      [
        32,
        "g",
        "jengibre fresco"
      ],
      [
        16,
        "g",
        "chile verde fresco"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        2,
        "cdita",
        "semillas de cilantro molidas"
      ],
      [
        0.5,
        "cdita",
        "pimienta negra molida"
      ],
      [
        20,
        "g",
        "cilantro fresco"
      ],
      [
        140,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta los tomates maduros en cuartos y el pollo en trozos de 4 cm. Ralla el ajo y la mitad del jengibre. Corta el resto del jengibre en tiras muy finas y los chiles sin semillas en rodajas.",
      "Junta el caldo, el ajo, el jengibre rallado y el pollo en una cazuela ancha. Cubre con los tomates, con la piel hacia arriba. Tapa y cuece 10 minutos desde que rompa a hervir.",
      "Retira las pieles de tomate que se desprendan y aplasta la pulpa con una cuchara. Añade el comino, el cilantro molido, la pimienta y el chile. Cuece destapado 12–15 minutos, removiendo para espesar el tomate.",
      "Agrega las tiras de jengibre y cocina 3 minutos más. Comprueba que el centro del pollo alcance 75 °C. Ajusta la sal y mezcla el cilantro fresco picado con la salsa."
    ],
    "freeze": "Congela el pollo con el jengibre y el cilantro ya incorporados. Lleva el tomate de los bordes al centro del recipiente y cubre las piezas por completo.",
    "finish": "Pasa la ración descongelada a una cazuela tapada y calienta 6–8 minutos a fuego medio. Si el tomate se concentra demasiado, añade unas gotas de agua. Comprueba que el centro del pollo alcance 75 °C.",
    "side": "Acompaña con bastones de pepino fresco para suavizar el chile.",
    "origin": "Pakistán"
  },
  {
    "id": 128,
    "name": "Pollo korma con anacardos",
    "desc": "Los anacardos cocidos con cebolla forman una salsa cremosa sin lácteos. El cardamomo y la canela le dan un aroma suave.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        96,
        "g",
        "anacardos naturales sin sal"
      ],
      [
        300,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        0.5,
        "cdita",
        "cardamomo molido"
      ],
      [
        0.25,
        "cdita",
        "canela molida"
      ],
      [
        1,
        "cdita",
        "semillas de cilantro molidas"
      ],
      [
        0.5,
        "cdita",
        "comino molido"
      ],
      [
        520,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla, el ajo y el jengibre. Corta la pechuga en trozos regulares de unos 3 cm.",
      "Pon los anacardos, la cebolla, el ajo y el jengibre con el caldo en una cazuela. Tapa y cuece a fuego medio 15 minutos para ablandar los frutos secos.",
      "Añade el cardamomo, la canela, el cilantro molido y el comino. Aparta del fuego y tritura hasta obtener una crema fina. Si quedan granos, sigue triturando con un poco de agua.",
      "Sumerge el pollo en la salsa y cocina con la tapa entreabierta a fuego suave 12–15 minutos desde que burbujee. Remueve desde el fondo y comprueba que la pieza más gruesa alcance 75 °C en el centro."
    ],
    "freeze": "Cubre la pechuga con la crema de anacardos antes de congelar. Si la salsa apenas se mueve al inclinar la cazuela, aligérala con agua para que mantenga la carne jugosa.",
    "finish": "Calienta la ración descongelada en un cazo a fuego medio-bajo 6–8 minutos. Bate suavemente la salsa alrededor del pollo para que recupere su textura. Comprueba que la carne alcance 75 °C en el centro.",
    "side": "Los guisantes al vapor contrastan con la salsa suave.",
    "origin": "India"
  },
  {
    "id": 129,
    "name": "Pollo a la pimienta negra",
    "desc": "La pimienta negra se incorpora en dos momentos para conservar el aroma. La leche de coco ligera y el tamarindo equilibran el picante.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        760,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        220,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        2,
        "cdita",
        "pimienta negra molida"
      ],
      [
        0.5,
        "cdita",
        "canela molida"
      ],
      [
        0.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        1,
        "cdita",
        "semillas de cilantro molidas"
      ],
      [
        20,
        "g",
        "pulpa de tamarindo sin azúcar"
      ],
      [
        200,
        "ml",
        "preparado de coco (mitad coco, mitad agua)"
      ],
      [
        300,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla en tiras finas y ralla el ajo y el jengibre. Divide el pollo en trozos de 4 cm. Diluye la pulpa de tamarindo en un poco del caldo.",
      "Pon la cebolla, el ajo, el jengibre y el caldo restante en la cazuela junto con la canela, la cúrcuma, el cilantro molido y la mitad de la pimienta. Cuece tapado a fuego medio 9 minutos.",
      "Incorpora el pollo y el tamarindo. Remueve y cocina a fuego suave con la tapa entreabierta 15 minutos. Vierte la leche de coco y añade el resto de la pimienta.",
      "Mantén un hervor muy suave 7–9 minutos, hasta que la salsa cubra la cuchara y el pollo alcance 75 °C en el centro. Prueba de sal."
    ],
    "freeze": "Remueve el coco y la pimienta en el fondo de la cazuela antes de repartir. Congela el pollo cubierto de salsa y con las tiras de cebolla encima.",
    "finish": "Calienta la ración descongelada 7–9 minutos a fuego medio-bajo en un cazo tapado. Si el coco se separa, remueve el caldo en círculos. Verifica que el centro del pollo llegue a 75 °C.",
    "side": "Prueba con calabaza al vapor para acompañar el picante.",
    "origin": "Sri Lanka"
  },
  {
    "id": 130,
    "name": "Pollo nepalí con jengibre",
    "desc": "Este tarkari lleva un caldo de tomate, cúrcuma y fenogreco. El jengibre rallado se funde en la salsa y las tiras quedan entre el pollo.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        220,
        "g",
        "cebolla"
      ],
      [
        440,
        "g",
        "tomate"
      ],
      [
        36,
        "g",
        "jengibre fresco"
      ],
      [
        14,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        0.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        0.25,
        "cdita",
        "fenogreco molido"
      ],
      [
        8,
        "g",
        "chile verde fresco"
      ],
      [
        16,
        "g",
        "cilantro fresco"
      ],
      [
        400,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta el pollo en trozos de 4 cm, mézclalo con la cúrcuma y el comino y resérvalo tapado en frío. Pica la cebolla, el tomate, el ajo y el chile sin semillas.",
      "Ralla dos tercios del jengibre y corta el resto en tiras finas. Pon el jengibre rallado con la cebolla, el ajo, el fenogreco y el caldo en la cazuela. Cocina tapado 8 minutos.",
      "Incorpora el tomate y el chile y deja hervir 6 minutos. Aplasta el tomate contra las paredes, añade el pollo especiado y cuece a fuego suave con la tapa entreabierta 18 minutos.",
      "Añade las tiras de jengibre y cocina 5 minutos más. Comprueba que el centro del pollo alcance 75 °C. Prueba de sal y agrega el cilantro picado al retirar la cazuela del fuego."
    ],
    "freeze": "Congela las raciones con el tomate deshecho y el jengibre ya cocinado. Sumerge los trozos de pollo y deja espacio para que el caldo se expanda.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio. Gira el pollo y reparte el jengibre con una cuchara. Comprueba que el centro de la carne alcance 75 °C.",
    "side": "Sirve con coliflor cocida y unas gotas de limón.",
    "origin": "Nepal"
  },
  {
    "id": 131,
    "name": "Curry rojo de pollo y judías verdes",
    "desc": "El curry rojo se disuelve en caldo y leche de coco ligera. Las judías se cuecen al final y la lima redondea el sabor.",
    "time": 35,
    "active": 14,
    "ingredients": [
      [
        720,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        400,
        "g",
        "judías verdes redondas frescas"
      ],
      [
        200,
        "g",
        "pimiento rojo"
      ],
      [
        400,
        "ml",
        "preparado de coco (mitad coco, mitad agua)"
      ],
      [
        250,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        44,
        "g",
        "curry rojo tailandés concentrado"
      ],
      [
        16,
        "ml",
        "salsa de pescado"
      ],
      [
        1,
        "ud",
        "lima"
      ],
      [
        12,
        "g",
        "albahaca fresca"
      ]
    ],
    "steps": [
      "Despunta las judías y córtalas en tramos de 4 cm. Corta el pimiento en tiras y la pechuga en trozos de 3 cm. Lava y seca la albahaca.",
      "Elige un concentrado de curry rojo a base de chiles y especias, sin grasas añadidas. Disuélvelo en el caldo caliente y añade la leche de coco. Deja hervir suavemente 4 minutos para integrar los aromas.",
      "Añade las judías y el pimiento. Tapa y deja cocer 4 minutos. Sumerge el pollo en la salsa y cocina a fuego suave 12–15 minutos, hasta que el centro alcance 75 °C y las judías estén tiernas.",
      "Incorpora la salsa de pescado y la albahaca troceada. Apaga el fuego y exprime la lima sobre el curry. Mezcla antes de repartir."
    ],
    "freeze": "Congela las judías y el pollo cubiertos con la salsa, incluida la albahaca. Distribuye la leche de coco de forma uniforme entre las porciones.",
    "finish": "Calienta la ración descongelada en una cazuela tapada a fuego medio-bajo 6–8 minutos. Mueve la salsa alrededor de las judías para integrar el coco y verifica que el centro del pollo alcance 75 °C.",
    "side": "Un poco de quinoa cocida recoge la salsa roja.",
    "origin": "Tailandia"
  },
  {
    "id": 132,
    "name": "Massaman de ternera y calabaza",
    "desc": "Guiso de ternera con curry massaman, calabaza en dados y cacahuetes. El tamarindo corta el dulzor de la salsa de coco.",
    "time": 115,
    "active": 20,
    "ingredients": [
      [
        760,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        520,
        "g",
        "calabaza pelada"
      ],
      [
        240,
        "g",
        "cebolla"
      ],
      [
        40,
        "g",
        "cacahuetes tostados sin sal"
      ],
      [
        48,
        "g",
        "curry massaman concentrado sin grasas añadidas"
      ],
      [
        280,
        "ml",
        "preparado de coco (mitad coco, mitad agua)"
      ],
      [
        24,
        "g",
        "pulpa de tamarindo sin azúcar"
      ],
      [
        600,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta la ternera en dados de 3 cm y la cebolla en gajos. Disuelve el concentrado de curry massaman y el tamarindo en el caldo. Pica la mitad de los cacahuetes y deja enteros los demás.",
      "Junta el caldo especiado, la carne y la cebolla en una cazuela. Al romper a hervir, baja el fuego, tapa y cuece 70–80 minutos. Comprueba que la carne empiece a ceder al pincharla antes de seguir.",
      "Corta la calabaza en dados de 3 cm. Incorpórala con el coco y los cacahuetes picados. Cuece a fuego suave con la tapa entreabierta 15 minutos, moviendo la cazuela por las asas.",
      "Añade los cacahuetes enteros y cocina 5 minutos más, hasta que la ternera esté tierna y la calabaza conserve su forma. Aplasta un poco de calabaza si quieres espesar el caldo."
    ],
    "freeze": "Coloca los dados de calabaza junto a la ternera y cúbrelos con la salsa de coco y los cacahuetes. Congela en una sola capa para poder calentarlos sin romperlos.",
    "finish": "Pasa la ración descongelada a un cazo tapado a fuego medio y calienta 7–9 minutos. Gira la ternera a mitad de tiempo y comprueba que el centro alcance 75 °C sin aplastar la calabaza.",
    "side": "Prueba con pepino en rodajas aliñado con lima.",
    "origin": "Tailandia"
  },
  {
    "id": 133,
    "name": "Curry birmano de pollo y cebolla",
    "desc": "Una base de cebolla morada, ajo y jengibre se cuece lentamente hasta formar una salsa espesa teñida de cúrcuma y pimentón.",
    "time": 55,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        480,
        "g",
        "cebolla morada"
      ],
      [
        20,
        "g",
        "ajo"
      ],
      [
        28,
        "g",
        "jengibre fresco"
      ],
      [
        1,
        "cdita",
        "cúrcuma molida"
      ],
      [
        2,
        "cdita",
        "pimentón dulce"
      ],
      [
        0.25,
        "cdita",
        "cayena molida"
      ],
      [
        300,
        "g",
        "tomate"
      ],
      [
        350,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        20,
        "ml",
        "salsa de pescado"
      ]
    ],
    "steps": [
      "Corta el pollo en piezas de 4 cm y mézclalo con la cúrcuma y la mitad de la salsa de pescado. Resérvalo tapado en la nevera. Ralla los tomates.",
      "Tritura la cebolla morada con el ajo, el jengibre y parte del caldo. Vierte en una cazuela ancha y cuece 12 minutos a fuego medio, removiendo a menudo para suavizar la cebolla.",
      "Incorpora el tomate, el pimentón, la cayena y el resto del caldo. Cocina destapado 8 minutos. Añade el pollo con su jugo, tapa y cuece a fuego suave 20 minutos.",
      "Añade la salsa de pescado restante y destapa 5 minutos para que la cebolla se adhiera a la carne. Comprueba que el centro del pollo alcance 75 °C."
    ],
    "freeze": "Recubre bien cada pieza con la cebolla triturada y congela el curry en porciones bajas. Conserva el líquido del fondo para evitar que la cebolla se compacte.",
    "finish": "Calienta la ración descongelada 6–8 minutos en un cazo tapado a fuego medio. Añade un chorrito de agua y despega la cebolla del fondo hasta que el pollo alcance 75 °C en el centro.",
    "side": "Una guarnición de zanahorias al vapor le aporta dulzor.",
    "origin": "Myanmar"
  },
  {
    "id": 134,
    "name": "Bò kho de ternera y zanahoria",
    "desc": "El limoncillo y el anís estrellado perfuman el caldo rojizo. La zanahoria se corta en trozos grandes para que llegue entera al plato.",
    "time": 125,
    "active": 18,
    "ingredients": [
      [
        800,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        520,
        "g",
        "zanahoria"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        32,
        "g",
        "limoncillo fresco"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        60,
        "g",
        "tomate concentrado"
      ],
      [
        0.5,
        "cdita",
        "anís estrellado molido"
      ],
      [
        0.25,
        "cdita",
        "canela molida"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        20,
        "ml",
        "salsa de pescado"
      ],
      [
        850,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Trocea la ternera en dados de unos 3 cm y la cebolla en gajos. Retira las capas duras del limoncillo y golpea los tallos con el dorso del cuchillo. Pica el ajo y el jengibre.",
      "Disuelve el tomate concentrado y el pimentón en el caldo. Añade el anís, la canela, el limoncillo, el ajo, el jengibre, la cebolla y la salsa de pescado. Lleva a ebullición e incorpora la ternera.",
      "Baja el fuego y cuece tapado 75–90 minutos, hasta que la carne empiece a ablandarse. Si el nivel baja demasiado, añade agua caliente para mantener la carne sumergida.",
      "Pela las zanahorias, córtalas en trozos de 3 cm y añádelas al caldo. Cuece 20–25 minutos más, hasta que la carne y la zanahoria estén tiernas. Retira los tallos de limoncillo."
    ],
    "freeze": "Congela el bò kho sin los tallos fibrosos. Reparte las zanahorias entre los dados y cubre la ternera con el caldo aromático, dejando espacio para que se expanda.",
    "finish": "Vierte la ración descongelada en un cazo y calienta tapado a fuego medio 7–9 minutos. Gira los dados más gruesos a mitad de tiempo y verifica que el centro alcance 75 °C.",
    "side": "Un trozo de baguette tostada permite aprovechar el caldo.",
    "origin": "Vietnam"
  },
  {
    "id": 135,
    "name": "Pollo en adobo filipino",
    "desc": "Ajo, soja, vinagre y laurel forman una salsa ácida y salada que se suaviza mientras los contramuslos se cocinan tapados.",
    "time": 45,
    "active": 12,
    "ingredients": [
      [
        840,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        30,
        "g",
        "ajo"
      ],
      [
        64,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        70,
        "ml",
        "vinagre de manzana"
      ],
      [
        2,
        "ud",
        "hoja de laurel"
      ],
      [
        1,
        "cdita",
        "pimienta negra molida"
      ],
      [
        350,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        12,
        "g",
        "azúcar moreno"
      ]
    ],
    "steps": [
      "Pela el ajo y aplasta los dientes. Divide los contramuslos en piezas grandes de unos 5 cm y colócalos en una cazuela ancha.",
      "Mezcla el caldo con la soja, el vinagre, el azúcar moreno y la pimienta. Vierte sobre el pollo y reparte el ajo y el laurel. Lleva a hervor suave y cocina 5 minutos sin tapa.",
      "Tapa y cuece a fuego bajo 20 minutos, girando la carne a mitad de tiempo. Retira el laurel y aplasta parte del ajo contra la pared de la cazuela para ligar el jugo.",
      "Cocina destapado otros 5–8 minutos. La salsa debe quedar brillante y abundante. Comprueba que el centro del trozo de pollo más grueso alcance 75 °C."
    ],
    "freeze": "Congela el pollo con los ajos blandos y su adobo. Evita reducir el líquido hasta formar un glaseado, ya que el sabor se concentraría demasiado al recalentar.",
    "finish": "Calienta la ración descongelada 7–9 minutos a fuego medio en un cazo tapado. Añade un poco de agua si la soja se ha concentrado. Baña la carne con el adobo hasta que alcance 75 °C en el centro.",
    "side": "El boniato cocido al vapor compensa la acidez del adobo.",
    "origin": "Filipinas"
  },
  {
    "id": 136,
    "name": "Afritada de pollo",
    "desc": "El tomate rodea el pollo, las rodajas de zanahoria y los pimientos. Los guisantes conservan su forma porque se incorporan al final.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        760,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        240,
        "g",
        "pimiento rojo"
      ],
      [
        240,
        "g",
        "guisantes congelados"
      ],
      [
        320,
        "g",
        "zanahoria"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        480,
        "g",
        "tomate triturado"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        15,
        "ml",
        "salsa de pescado"
      ],
      [
        280,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Corta la zanahoria en rodajas gruesas, el pimiento en cuadrados grandes y el pollo en trozos de 4 cm.",
      "Pon la cebolla, el ajo, la zanahoria y el laurel en la cazuela con el caldo. Tapa y cuece 8 minutos a fuego medio. Añade el tomate y la salsa de pescado.",
      "Incorpora el pollo y mantén un hervor suave con la tapa entreabierta 12 minutos. Reparte el pimiento encima de la carne y cocina otros 6 minutos.",
      "Añade los guisantes congelados y cuece 5 minutos más o el tiempo indicado en el envase. Retira el laurel y comprueba que el centro del pollo llegue a 75 °C."
    ],
    "freeze": "Reparte las verduras con una espumadera y cubre el pollo y los guisantes con el tomate. Congela las porciones sin apretar el pimiento contra la tapa.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio. Agita el cazo para soltar el tomate sin aplastar las verduras. Verifica que el centro del pollo llegue a 75 °C.",
    "side": "Combina con quinoa cocida al natural.",
    "origin": "Filipinas"
  },
  {
    "id": 137,
    "name": "Rendang ligero de ternera",
    "desc": "Versión jugosa del rendang con coco tostado, jengibre y limoncillo. La cocción lenta deja la carne tierna y la salsa bien trabada.",
    "time": 130,
    "active": 20,
    "ingredients": [
      [
        800,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        260,
        "g",
        "cebolla morada"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        28,
        "g",
        "jengibre fresco"
      ],
      [
        28,
        "g",
        "limoncillo fresco"
      ],
      [
        24,
        "g",
        "chile rojo fresco"
      ],
      [
        1,
        "cdita",
        "cúrcuma molida"
      ],
      [
        1,
        "cdita",
        "semillas de cilantro molidas"
      ],
      [
        320,
        "ml",
        "preparado de coco (mitad coco, mitad agua)"
      ],
      [
        20,
        "g",
        "coco rallado sin azúcar"
      ],
      [
        520,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ],
      [
        1,
        "ud",
        "lima"
      ]
    ],
    "steps": [
      "Tritura la cebolla, el ajo, el jengibre, el chile sin semillas, la cúrcuma y el cilantro molido con un poco del caldo. Golpea los tallos de limoncillo para abrirlos. Corta la ternera en dados de 3 cm.",
      "Cuece el triturado a fuego medio 8 minutos en una cazuela, removiendo con frecuencia. Agrega la carne, el limoncillo, la leche de coco y el caldo restante. Tapa y cocina a fuego bajo 85–95 minutos.",
      "Tuesta el coco rallado en seco en una sartén a fuego suave 2–3 minutos, removiendo hasta que esté dorado. Machácalo en el mortero y mézclalo con la salsa cuando la carne empiece a estar tierna.",
      "Deja hervir destapado 12–18 minutos, sin secar el fondo. Cuando la carne ceda al tenedor, retira el limoncillo, añade el zumo de lima y mezcla."
    ],
    "freeze": "Reparte el coco tostado en toda la salsa y congela la ternera bien cubierta. El caldo debe quedar lo bastante suelto para rellenar los huecos entre los dados.",
    "finish": "Calienta la ración descongelada a fuego medio-bajo 7–9 minutos en un cazo con un chorrito de agua. Remueve desde el fondo para que el coco no se pegue y verifica que la carne alcance 75 °C en el centro.",
    "side": "El pepino con unas gotas de lima aporta frescor.",
    "origin": "Indonesia"
  },
  {
    "id": 138,
    "name": "Pollo con cúrcuma y limoncillo",
    "desc": "La parte tierna del limoncillo se tritura con cúrcuma y jengibre. El pollo se cocina en un caldo dorado de coco y chile fresco.",
    "time": 40,
    "active": 14,
    "ingredients": [
      [
        760,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        28,
        "g",
        "limoncillo fresco"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        12,
        "g",
        "chile rojo fresco"
      ],
      [
        200,
        "ml",
        "preparado de coco (mitad coco, mitad agua)"
      ],
      [
        380,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        300,
        "g",
        "judías verdes redondas frescas"
      ],
      [
        1,
        "ud",
        "lima"
      ]
    ],
    "steps": [
      "Retira las capas leñosas del limoncillo y corta muy fino el interior tierno de la base. Tritúralo con el jengibre, el ajo, la cebolla, la cúrcuma, el chile sin semillas y el caldo.",
      "Vierte la mezcla en una cazuela y cuece tapado 10 minutos. Mientras tanto, despunta las judías y córtalas en trozos de 4 cm. Corta el pollo en dados de tamaño similar.",
      "Añade el pollo al caldo y cuece 12 minutos a fuego medio-bajo. Mezcla la leche de coco, incorpora las judías y tapa la cazuela.",
      "Mantén un hervor suave 10–12 minutos, hasta que las judías estén tiernas y el pollo llegue a 75 °C en el centro. Apaga el fuego y añade el zumo de lima."
    ],
    "freeze": "Congela el guiso con la lima ya incorporada. Reparte el caldo de coco sobre las judías y el pollo para que las puntas no queden expuestas.",
    "finish": "Pon la ración descongelada en un cazo tapado 6–8 minutos a fuego medio. Remueve el caldo suavemente para que el coco vuelva a ligarse y comprueba que el pollo llegue a 75 °C en el centro.",
    "side": "Un poco de calabaza al vapor suaviza el picante.",
    "origin": "Malasia"
  },
  {
    "id": 139,
    "name": "Cerdo al caramelo con pimienta",
    "desc": "El agua de coco y un poco de caramelo dan brillo al magro de cerdo. La pimienta negra y la salsa de pescado equilibran el dulzor.",
    "time": 80,
    "active": 14,
    "ingredients": [
      [
        800,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        160,
        "g",
        "cebolla morada"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        1.5,
        "cdita",
        "pimienta negra molida"
      ],
      [
        28,
        "ml",
        "salsa de pescado"
      ],
      [
        40,
        "g",
        "caramelo líquido de azúcar y agua"
      ],
      [
        480,
        "ml",
        "agua de coco sin azúcar"
      ],
      [
        60,
        "g",
        "cebolleta"
      ]
    ],
    "steps": [
      "Corta el magro en dados de 3 cm y retira la grasa visible. Pica la cebolla morada y el ajo. Separa la parte blanca de la cebolleta del tallo verde y córtalas en aros finos.",
      "Mezcla el caramelo líquido con el agua de coco y la salsa de pescado en la cazuela. Añade el cerdo, la cebolla, la parte blanca de la cebolleta, el ajo y la mitad de la pimienta.",
      "Lleva a ebullición, baja el fuego y cuece tapado 50–60 minutos. Gira la carne de vez en cuando y añade un poco de agua caliente si la salsa se reduce demasiado.",
      "Cuando el cerdo esté tierno y alcance 75 °C en el centro, destapa y deja reducir 5–8 minutos. Incorpora la pimienta restante y los aros verdes y cocina 1 minuto más. Deja salsa suficiente para bañar los dados."
    ],
    "freeze": "Congela el cerdo en su jugo de coco y caramelo con la cebolleta incluida. La salsa se espesa al enfriar, así que evita reducirla hasta que resulte pegajosa.",
    "finish": "Calienta la ración descongelada con un chorrito de agua en un cazo tapado a fuego medio-bajo 7–9 minutos. Gira los dados para disolver el caramelo del fondo y verifica que el centro alcance 75 °C.",
    "side": "Sirve con coliflor cocida al vapor para acompañar la salsa.",
    "origin": "Vietnam"
  },
  {
    "id": 140,
    "name": "Cerdo con bambú y setas",
    "desc": "El cerdo se guisa en caldo de jengibre y cilantro. Los brotes de bambú en conserva aportan una textura firme entre las setas tiernas.",
    "time": 85,
    "active": 15,
    "ingredients": [
      [
        760,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        320,
        "g",
        "brotes de bambú en conserva escurridos"
      ],
      [
        300,
        "g",
        "setas shiitake frescas"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        24,
        "g",
        "jengibre fresco"
      ],
      [
        20,
        "g",
        "cilantro fresco"
      ],
      [
        0.5,
        "cdita",
        "pimienta negra molida"
      ],
      [
        16,
        "ml",
        "salsa de pescado"
      ],
      [
        24,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        700,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Escurre y enjuaga los brotes de bambú ya cocidos y córtalos en tiras. Limpia las shiitake, retira los pies duros y parte los sombreros. Divide el magro de cerdo en dados de 3 cm.",
      "Pica los tallos tiernos de cilantro y machácalos con el ajo y la pimienta. Corta el jengibre en láminas finas. Pon estos aromáticos en el caldo con la soja y la salsa de pescado.",
      "Introduce el cerdo y lleva a ebullición. Baja el fuego y deja cocer tapado 45–55 minutos, hasta que la carne empiece a ablandarse.",
      "Añade las shiitake y el bambú. Cuece a fuego suave otros 15–18 minutos, hasta que la carne esté tierna y alcance 75 °C en el centro. Incorpora las hojas de cilantro picadas y apaga el fuego."
    ],
    "freeze": "Congela el estofado completo, con el bambú repartido entre la carne y las setas. Deja las shiitake sumergidas en el caldo para mantenerlas jugosas.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio. Separa las tiras de bambú para que el caldo llegue a todos los trozos y comprueba que el cerdo alcance 75 °C en el centro.",
    "side": "Prueba con boniato asado al microondas.",
    "origin": "Tailandia"
  },
  {
    "id": 141,
    "name": "Ternera roja con nabo",
    "desc": "La soja, el tomate y el anís estrellado dan al caldo su tono rojizo. El nabo absorbe el jugo de la carne al final de la cocción.",
    "time": 120,
    "active": 16,
    "ingredients": [
      [
        800,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        560,
        "g",
        "nabo blanco pelado"
      ],
      [
        100,
        "g",
        "cebolleta"
      ],
      [
        14,
        "g",
        "ajo"
      ],
      [
        24,
        "g",
        "jengibre fresco"
      ],
      [
        64,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        18,
        "g",
        "azúcar moreno"
      ],
      [
        0.5,
        "cdita",
        "anís estrellado molido"
      ],
      [
        0.25,
        "cdita",
        "canela molida"
      ],
      [
        40,
        "g",
        "tomate concentrado"
      ],
      [
        700,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta la ternera en dados de 3 cm y el nabo pelado en trozos del mismo tamaño. Lamina el jengibre, aplasta el ajo y separa los tallos verdes de la parte blanca de la cebolleta.",
      "Disuelve el tomate concentrado y el azúcar en el caldo. Añade la soja, el anís, la canela, el ajo, el jengibre y la cebolleta blanca en trozos. Incorpora la carne y lleva a ebullición.",
      "Tapa y mantén un hervor muy suave 75–85 minutos, hasta que la ternera empiece a ceder al pincharla. Añade el nabo, remueve y cocina 20–25 minutos más, con la tapa entreabierta.",
      "Comprueba que tanto la carne como el nabo estén tiernos. Corta la parte verde de la cebolleta en aros, incorpórala a la salsa y deja cocer 1 minuto más."
    ],
    "freeze": "Congela el nabo y la ternera en una sola capa con abundante caldo rojo. Los trozos grandes de nabo mantienen mejor la forma si quedan protegidos entre los dados de carne.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 7–9 minutos. Gira los dados de carne con una cuchara sin presionar el nabo. Comprueba que el centro alcance 75 °C.",
    "side": "Un panecillo tierno acompaña bien la salsa de soja y anís.",
    "origin": "China"
  },
  {
    "id": 142,
    "name": "Albóndigas de pollo cabeza de león",
    "desc": "Estas albóndigas grandes de pollo se cuecen sobre un lecho de col. La cebolleta y el jengibre perfuman la carne por dentro.",
    "time": 50,
    "active": 22,
    "ingredients": [
      [
        800,
        "g",
        "carne picada de pollo"
      ],
      [
        560,
        "g",
        "repollo limpio"
      ],
      [
        100,
        "g",
        "cebolleta"
      ],
      [
        24,
        "g",
        "jengibre fresco"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        52,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        28,
        "g",
        "almidón de maíz"
      ],
      [
        720,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        0.5,
        "cdita",
        "pimienta negra molida"
      ]
    ],
    "steps": [
      "Corta el repollo en tiras anchas. Pica muy fina la parte blanca de la cebolleta y corta en aros la parte verde. Ralla el jengibre y el ajo.",
      "Mezcla el pollo con la cebolleta blanca, la mitad del jengibre, la mitad de la soja, la pimienta y el almidón. Incorpora un poco del caldo frío y remueve en la misma dirección hasta que la carne esté pegajosa. Forma bolas de unos 5 cm con las manos húmedas.",
      "Extiende la col en una cazuela ancha. Añade el ajo, el jengibre, la soja y el caldo restantes. Cuece tapado 6 minutos para que el repollo baje de volumen.",
      "Acomoda las albóndigas sobre la col en una sola capa. Cocina con tapa a fuego suave 12 minutos sin remover. Gíralas con cuidado y cocina otros 10–12 minutos, hasta que la mayor alcance 75 °C en el centro.",
      "Incorpora los aros verdes, baña las albóndigas con el caldo y cocina 1 minuto más."
    ],
    "freeze": "Reparte la col alrededor de las albóndigas para que no se golpeen entre sí. Congela en una sola capa, con la cebolleta y el caldo por encima.",
    "finish": "Calienta la ración descongelada en una cazuela tapada a fuego medio unos 8–9 minutos. Gira las albóndigas a mitad de tiempo y prolonga el calentado si hace falta hasta que el centro de la mayor alcance 75 °C.",
    "side": "Unos bastones de zanahoria al vapor añaden un toque dulce.",
    "origin": "China"
  },
  {
    "id": 143,
    "name": "Dakdoritang con zanahoria",
    "desc": "El gochugaru da color y un picante suave al caldo de pollo. Los trozos gruesos de zanahoria se impregnan de la salsa de soja y ajo.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        820,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        480,
        "g",
        "zanahoria"
      ],
      [
        240,
        "g",
        "cebolla"
      ],
      [
        20,
        "g",
        "ajo"
      ],
      [
        18,
        "g",
        "jengibre fresco"
      ],
      [
        3,
        "cdita",
        "gochugaru suave"
      ],
      [
        52,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        20,
        "g",
        "miel"
      ],
      [
        100,
        "g",
        "cebolleta"
      ],
      [
        480,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pela las zanahorias y córtalas en trozos de 2 cm. Divide la cebolla en gajos y el pollo en piezas de 4 cm. Corta la cebolleta en tramos y separa la parte blanca de la verde.",
      "Ralla el ajo y el jengibre. Mézclalos en la cazuela con el gochugaru, la soja, la miel y el caldo. Añade la zanahoria, la cebolla y la parte blanca de la cebolleta. Tapa y deja hervir 8 minutos.",
      "Introduce el pollo, remueve y cocina tapado a fuego suave 20 minutos desde que vuelva el hervor. Gira las piezas a mitad de tiempo para que tomen color por ambos lados.",
      "Destapa, añade los tramos verdes y cuece otros 5–7 minutos. La zanahoria debe estar tierna, el caldo aún abundante y el centro del pollo a 75 °C."
    ],
    "freeze": "Congela el pollo cubierto de salsa roja con los trozos de zanahoria y la cebolleta. Si el caldo se ha reducido mucho, aligéralo antes de repartir para que no se concentre la soja.",
    "finish": "Calienta la ración descongelada a fuego medio en un cazo tapado 7–9 minutos. Baña la carne con el caldo de chile a mitad de tiempo y comprueba que el centro alcance 75 °C.",
    "side": "Unos ramilletes de brócoli al vapor combinan con el caldo picante.",
    "origin": "Corea del Sur"
  },
  {
    "id": 144,
    "name": "Pollo a la soja con shiitake",
    "desc": "Las shiitake se cuecen con el pollo en caldo de soja y jengibre. Un toque de almidón da brillo a la salsa y la mantiene adherida a la carne.",
    "time": 40,
    "active": 14,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        400,
        "g",
        "setas shiitake frescas"
      ],
      [
        120,
        "g",
        "cebolleta"
      ],
      [
        24,
        "g",
        "jengibre fresco"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        60,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        16,
        "g",
        "miel"
      ],
      [
        12,
        "g",
        "almidón de maíz"
      ],
      [
        480,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Limpia las shiitake y retira los pies duros. Deja enteros los sombreros pequeños y corta los grandes en cuartos. Trocea el pollo en dados de 4 cm y corta la cebolleta en rodajas, separando la parte verde.",
      "Reserva un poco de caldo frío para el almidón. Pon el resto en la cazuela con la soja, la miel, la cebolleta blanca, el jengibre en láminas y el ajo picado. Deja hervir suavemente 5 minutos.",
      "Incorpora el pollo y las setas y cuece a fuego medio-bajo 20–23 minutos con la tapa entreabierta. Comprueba que la carne llegue a 75 °C en el centro.",
      "Disuelve el almidón en el caldo frío reservado y vierte en hilo mientras remueves la salsa. Añade los aros verdes y mantén un hervor suave 1–2 minutos hasta que el caldo tome brillo."
    ],
    "freeze": "Congela las shiitake y el pollo con la salsa aún ligera. Coloca los sombreros enteros entre los trozos de carne para evitar que se rompan.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 6–8 minutos. Si el almidón ha soltado agua, remueve la salsa hasta que vuelva a ligarse. Verifica que el centro del pollo alcance 75 °C.",
    "side": "Prueba con judías verdes cocidas al vapor.",
    "origin": "China"
  },
  {
    "id": 145,
    "name": "Curry japonés de pollo y calabaza",
    "desc": "La cebolla, la manzana y parte de la calabaza se trituran para espesar este curry suave. El resto de la calabaza queda en dados.",
    "time": 50,
    "active": 17,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        540,
        "g",
        "calabaza pelada"
      ],
      [
        260,
        "g",
        "zanahoria"
      ],
      [
        240,
        "g",
        "cebolla"
      ],
      [
        160,
        "g",
        "manzana Golden pelada y sin corazón"
      ],
      [
        12,
        "g",
        "jengibre fresco"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        3,
        "cdita",
        "curry en polvo"
      ],
      [
        36,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        520,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla, el ajo y el jengibre. Ralla la manzana y un tercio de la calabaza. Corta el resto de la calabaza en dados de 3 cm, la zanahoria en rodajas finas y el pollo en trozos de 4 cm.",
      "Pon la cebolla, la manzana, la calabaza rallada, el ajo y el jengibre en el caldo con el curry en polvo y la soja. Tapa y cuece a fuego medio 12 minutos. Tritura hasta que la crema esté lisa.",
      "Devuelve al fuego, añade el pollo y la zanahoria y deja hervir suavemente 7 minutos. Reparte por encima los dados de calabaza y cocina tapado a fuego bajo 15–18 minutos más.",
      "Remueve desde el fondo con una espátula para mantener los dados enteros. Comprueba que la zanahoria esté tierna y la pieza de pollo más gruesa llegue a 75 °C en el centro."
    ],
    "freeze": "Vierte la crema de manzana y calabaza entre los dados de pollo antes de congelar. Deja los trozos de calabaza en la superficie, cubiertos de salsa y sin comprimir.",
    "finish": "Calienta la ración descongelada 7–9 minutos a fuego medio-bajo en un cazo tapado con un poco de agua. Levanta la crema desde el fondo para que no se pegue y comprueba que la carne alcance 75 °C en el centro.",
    "side": "Unas láminas de pepino con vinagre de manzana contrastan con el curry dulce.",
    "origin": "Japón"
  },
  {
    "id": 146,
    "name": "Cerdo con miso y berenjena",
    "desc": "Los dados de berenjena con piel absorben el jugo del cerdo. El miso blanco se diluye en el caldo al final para conservar su aroma.",
    "time": 85,
    "active": 16,
    "ingredients": [
      [
        780,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        600,
        "g",
        "berenjena"
      ],
      [
        120,
        "g",
        "cebolleta"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        64,
        "g",
        "miso blanco"
      ],
      [
        20,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        16,
        "g",
        "miel"
      ],
      [
        520,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta el magro de cerdo en dados de 3 cm y retira la grasa visible. Lamina el jengibre y el ajo y pica la parte blanca de la cebolleta. Corta la parte verde en aros.",
      "Pon el cerdo, el ajo, el jengibre, la cebolleta blanca, la soja, la miel y el caldo en una cazuela. Al romper a hervir, tapa y cocina a fuego bajo 45–55 minutos, hasta que la carne empiece a ablandarse.",
      "Lava la berenjena y córtala con piel en dados de 3 cm. Colócala sobre la carne, tapa y deja cocer 15–18 minutos. A mitad de tiempo, hunde los dados en el caldo con una cuchara.",
      "Comprueba que el cerdo esté tierno y a 75 °C en el centro. Aparta la cazuela del fuego, disuelve el miso en un poco del caldo caliente y mézclalo con el guiso junto con los aros verdes."
    ],
    "freeze": "Congela el cerdo y la berenjena con el miso ya disuelto. Reparte los dados con una cuchara ancha para conservar la piel unida a la pulpa.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio-bajo 7–9 minutos. Mueve el recipiente por las asas para no romper la berenjena y comprueba que el centro del cerdo llegue a 75 °C.",
    "side": "Un poco de coliflor cocida acompaña la salsa de miso.",
    "origin": "Japón"
  },
  {
    "id": 147,
    "name": "Ternera y setas al estilo bulgogi",
    "desc": "En esta versión caldosa, la pera rallada suaviza la ternera y el sésamo tostado perfuma el jugo que sueltan las setas.",
    "time": 40,
    "active": 16,
    "ingredients": [
      [
        760,
        "g",
        "filetes de ternera para plancha"
      ],
      [
        260,
        "g",
        "setas shiitake frescas"
      ],
      [
        180,
        "g",
        "pera pelada y sin corazón"
      ],
      [
        240,
        "g",
        "cebolla"
      ],
      [
        100,
        "g",
        "cebolleta"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        12,
        "g",
        "jengibre fresco"
      ],
      [
        60,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        16,
        "g",
        "sésamo tostado"
      ],
      [
        360,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta los filetes en tiras finas a contrafibra. Ralla la pera, el ajo y el jengibre y mézclalos con la soja. Cubre la carne con esta mezcla y déjala marinar tapada 15 minutos en la nevera.",
      "Mientras tanto, corta la cebolla en juliana. Limpia las shiitake, retira los pies duros y lamina los sombreros. Corta la cebolleta en diagonal y machaca el sésamo en un mortero.",
      "Pon la cebolla, las shiitake y la parte blanca de la cebolleta en una cazuela ancha con el caldo. Tapa y cuece a fuego medio 8 minutos.",
      "Incorpora la carne con todo el marinado, separando las tiras. Deja que vuelva a hervir y cocina 5–7 minutos hasta que el centro de las tiras alcance 75 °C. Añade el sésamo y la parte verde de la cebolleta y cocina 1 minuto más."
    ],
    "freeze": "Mezcla las tiras de ternera con las setas y reparte el jugo de pera entre ellas. Congela en porciones planas para que las tiras no formen un bloque seco.",
    "finish": "Calienta la ración descongelada con su jugo en un cazo tapado a fuego medio 5–7 minutos. Separa las tiras con una cuchara y retira del fuego en cuanto toda la carne alcance 75 °C en el centro.",
    "side": "Unos bastones de pepino fresco acompañan el dulzor de la pera.",
    "origin": "Corea del Sur"
  },
  {
    "id": 148,
    "name": "Pollo tres tazas ligero",
    "desc": "Versión ligera con soja, jengibre y vino seco. El sésamo tostado molido y la albahaca perfuman el jugo del pollo.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        760,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        28,
        "g",
        "ajo"
      ],
      [
        36,
        "g",
        "jengibre fresco"
      ],
      [
        56,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        80,
        "ml",
        "vino de Jerez seco"
      ],
      [
        20,
        "g",
        "sésamo tostado"
      ],
      [
        28,
        "g",
        "albahaca fresca"
      ],
      [
        16,
        "g",
        "azúcar moreno"
      ],
      [
        8,
        "g",
        "chile rojo fresco"
      ],
      [
        320,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta el pollo en trozos de 4 cm. Pela los ajos y aplástalos ligeramente. Corta el jengibre en láminas y el chile sin semillas en rodajas. Machaca el sésamo hasta que desprenda su aroma.",
      "Pon el ajo, el jengibre y el chile en una cazuela con el vino y el caldo. Deja hervir destapado a fuego medio 6 minutos. Añade la soja y el azúcar y remueve para disolverlo.",
      "Incorpora el pollo y cocina con la tapa entreabierta y un hervor suave 20 minutos. Gira los trozos a mitad de tiempo para que la salsa los cubra por igual.",
      "Añade el sésamo y reduce destapado 4–5 minutos. Comprueba que el pollo alcance 75 °C en el centro. Retira del fuego, incorpora la albahaca limpia y troceada y tapa 2 minutos."
    ],
    "freeze": "Congela el pollo con la albahaca ya integrada y el ajo repartido entre las piezas. Conserva suficiente jugo de soja para que el sésamo no se quede seco sobre la carne.",
    "finish": "Calienta la ración descongelada en una cazuela tapada a fuego medio 6–8 minutos. Añade unas gotas de agua para soltar el sésamo y comprueba que el centro del pollo alcance 75 °C.",
    "side": "Prueba con calabacín al vapor para acompañar la salsa intensa.",
    "origin": "Taiwán"
  },
  {
    "id": 149,
    "name": "Mapo de berenjena y pavo",
    "desc": "Una versión con berenjena del mapo de Sichuan. El doubanjiang de habas fermentadas y la pimienta de Sichuan sazonan la carne de pavo.",
    "time": 35,
    "active": 14,
    "ingredients": [
      [
        760,
        "g",
        "carne picada de pavo"
      ],
      [
        680,
        "g",
        "berenjena"
      ],
      [
        120,
        "g",
        "cebolleta"
      ],
      [
        14,
        "g",
        "ajo"
      ],
      [
        18,
        "g",
        "jengibre fresco"
      ],
      [
        40,
        "g",
        "doubanjiang de habas fermentadas sin grasas añadidas"
      ],
      [
        0.75,
        "cdita",
        "pimienta de Sichuan molida"
      ],
      [
        16,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        12,
        "g",
        "almidón de maíz"
      ],
      [
        480,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava la berenjena y córtala con la piel en dados de 3 cm. Pica el ajo, el jengibre y la parte blanca de la cebolleta. Corta la parte verde en aros finos.",
      "Reserva un poco de caldo frío. Disuelve el doubanjiang y la soja en el resto del caldo con el ajo, el jengibre y la cebolleta blanca. Lleva a ebullición suave y añade el pavo poco a poco, deshaciendo los grumos durante 5 minutos.",
      "Incorpora la berenjena, tapa y cocina a fuego medio-bajo 14–17 minutos. Hunde los dados a mitad de tiempo sin machacarlos. Comprueba que la pulpa esté tierna y el pavo alcance 75 °C en el centro.",
      "Disuelve el almidón en el caldo reservado. Añade en hilo, remueve la salsa suavemente y deja hervir 1 minuto. Incorpora la pimienta de Sichuan y la cebolleta verde al apagar el fuego."
    ],
    "freeze": "Congela la berenjena en una capa baja, cubierta con el pavo y la salsa de habas. Evita presionar los dados para que la pulpa quede dentro de la piel.",
    "finish": "Calienta la ración descongelada 6–8 minutos en un cazo tapado a fuego medio. Añade un chorrito de agua y mueve la salsa entre los dados para ligar el almidón. Comprueba que el pavo alcance 75 °C en el centro.",
    "side": "El pepino fresco en bastones refresca entre bocados.",
    "origin": "China"
  },
  {
    "id": 150,
    "name": "Estofado de cerdo con kimchi",
    "desc": "El jugo ácido del kimchi se incorpora al caldo desde el principio. La col se cuece con el cerdo hasta que ambos quedan tiernos.",
    "time": 85,
    "active": 14,
    "ingredients": [
      [
        780,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        520,
        "g",
        "kimchi de col con su jugo"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        100,
        "g",
        "cebolleta"
      ],
      [
        14,
        "g",
        "ajo"
      ],
      [
        16,
        "g",
        "jengibre fresco"
      ],
      [
        1,
        "cdita",
        "gochugaru suave"
      ],
      [
        650,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Separa la col del kimchi de su jugo y córtala en bocados. Pica el ajo y el jengibre, corta la cebolla en gajos y la cebolleta en rodajas. Retira la grasa visible del cerdo y córtalo en dados de 3 cm.",
      "Pon el cerdo, la cebolla, el ajo y el jengibre en una cazuela con el caldo, el jugo del kimchi y el gochugaru. Calienta hasta que hierva, baja el fuego y deja cocer tapado 35 minutos.",
      "Incorpora la col del kimchi y la parte blanca de la cebolleta. Mantén un hervor suave otros 25–30 minutos, hasta que la carne ceda al tenedor y alcance 75 °C en el centro.",
      "Añade la parte verde de la cebolleta y cocina 2 minutos más. Prueba el caldo antes de salar, porque el kimchi ya aporta sal. Si el sabor está demasiado concentrado, añade un poco de agua."
    ],
    "freeze": "Congela el estofado con el kimchi ya cocido. Reparte primero la col y el cerdo y después el caldo ácido, dejando espacio libre para la expansión.",
    "finish": "Pon la ración descongelada en una cazuela tapada y calienta 7–9 minutos a fuego medio. Separa la col de los trozos de cerdo para que circule el caldo y comprueba que el centro alcance 75 °C.",
    "side": "Un poco de calabaza al vapor equilibra la acidez del kimchi.",
    "origin": "Corea del Sur"
  },
  {
    "id": 151,
    "name": "Puchero de ternera con dos legumbres",
    "origin": "Uruguay",
    "desc": "Un puchero inspirado en el uruguayo, con morcillo, maíz y calabaza. Los garbanzos y las lentejas espesan el caldo de carne.",
    "time": 135,
    "active": 22,
    "ingredients": [
      [
        440,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        360,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        320,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        160,
        "g",
        "puerro limpio"
      ],
      [
        160,
        "g",
        "zanahoria"
      ],
      [
        100,
        "g",
        "apio"
      ],
      [
        240,
        "g",
        "calabaza pelada"
      ],
      [
        120,
        "g",
        "maíz dulce cocido y escurrido"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        1100,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Lava el puerro entre las capas y córtalo en rodajas. Trocea el apio, corta la zanahoria en rodajas gruesas y ralla la calabaza. Retira la grasa visible del morcillo y córtalo en dados de 3 cm.",
      "Pon la ternera con el caldo, el puerro, el apio y el laurel en una olla alta. Lleva a ebullición, retira la espuma y cocina a fuego lento con la tapa puesta 80–95 minutos. Añade agua caliente si la carne queda al descubierto.",
      "Añade la zanahoria y la calabaza rallada y cuece otros 16–20 minutos. Remueve para que la calabaza se deshaga en el caldo. Si el morcillo aún no se separa con un tenedor, prolonga la cocción antes de incorporar las legumbres.",
      "Retira el laurel y añade los garbanzos, las pardinas y el maíz. Mantén un hervor suave 6–8 minutos. Aplasta unas pocas lentejas en el caldo para ligarlo y prueba de sal."
    ],
    "freeze": "Congela el puchero frío con el morcillo y las dos legumbres cubiertos de caldo. Guarda también el jugo que quede en la olla, porque las pardinas lo absorberán al enfriarse.",
    "finish": "Pon la ración descongelada en una cazuela tapada a fuego medio 7–9 minutos. Deja que el caldo gelatinoso se funda antes de añadir agua y comprueba que la carne alcance 75 °C en el centro.",
    "side": "Una rebanada de pan de campo tostado para mojar en el caldo."
  },
  {
    "id": 152,
    "name": "Crema de habas secas de Apulia",
    "origin": "Italia",
    "desc": "Las habas peladas se deshacen lentamente con cebolla, laurel y ajo. Una parte del caldo de cocción permite ajustar la textura de la crema.",
    "time": 65,
    "active": 12,
    "ingredients": [
      [
        360,
        "g",
        "habas secas peladas y partidas"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        1,
        "cdita",
        "romero seco"
      ],
      [
        1500,
        "ml",
        "agua"
      ]
    ],
    "steps": [
      "Enjuaga las habas partidas y sin piel. Comprueba en el envase si necesitan remojo. Pica la cebolla y pela los ajos. Pon las habas en una olla alta con el agua fría.",
      "Lleva a ebullición, retira la espuma y mantén un hervor franco 10 minutos. Añade la cebolla, los ajos y el laurel y baja el fuego.",
      "Deja cocer con la tapa entreabierta otros 30–45 minutos, o el tiempo indicado en el envase, hasta que las habas se deshagan al aplastarlas. Remueve desde el fondo y añade agua caliente si empiezan a quedar secas.",
      "Retira el laurel y reserva una parte del caldo. Desmenuza el romero en la olla y tritura con la batidora de mano. Ve incorporando el caldo reservado hasta que la crema caiga de la cuchara en un hilo grueso. Ajusta la sal."
    ],
    "freeze": "La crema se espesa al enfriarse. Congélala fría en capas finas, con todo el caldo de cocción integrado y algo de espacio libre en cada recipiente.",
    "finish": "Añade un chorrito de agua a la ración descongelada y calienta 5–7 minutos a fuego medio en un cazo. Remueve con varillas para deshacer los grumos y comprueba que la crema alcance 75 °C en el centro.",
    "side": "Unas hojas de achicoria cocidas y bien escurridas, como acompañamiento amargo."
  },
  {
    "id": 153,
    "name": "Habas guisadas a la portuguesa",
    "origin": "Portugal",
    "desc": "Las habas marrones se guisan con dados de magro, tomate y pimentón. La menta y el cilantro perfuman el caldo al final de la cocción.",
    "time": 85,
    "active": 16,
    "ingredients": [
      [
        840,
        "g",
        "habas marrones cocidas y escurridas"
      ],
      [
        440,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        320,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        1,
        "cdita",
        "menta seca"
      ],
      [
        20,
        "g",
        "cilantro fresco"
      ],
      [
        640,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Retira la grasa visible de la paleta y corta la carne en dados de 2 cm. Pica la cebolla, el ajo y el cilantro por separado. Enjuaga y escurre las habas marrones ya cocidas.",
      "Mezcla el caldo con el pimentón, la cebolla y el ajo. Incorpora el magro y el laurel y lleva a ebullición. Retira la espuma, tapa y deja cocer a fuego lento 40–50 minutos.",
      "Añade el tomate con su jugo y los tallos tiernos de cilantro picados. Cuece otros 12–15 minutos, hasta que el cerdo alcance 75 °C en el centro y esté tierno al pincharlo.",
      "Retira el laurel, agrega las habas y deja hervir suavemente 8 minutos. Desmenuza la menta, incorpórala con las hojas picadas de cilantro y prueba de sal antes de apagar el fuego."
    ],
    "freeze": "Congela las habas ya frías con el magro y las hierbas. Reparte el caldo al final y deja las pieles de las habas cubiertas para que no se resequen.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 7–9 minutos. Mueve las habas con vaivenes para que se mantengan enteras y comprueba que el magro alcance 75 °C en el centro.",
    "side": "Un trozo de broa de milho, el pan de maíz portugués."
  },
  {
    "id": 154,
    "name": "Garbanzos portugueses al pimentón",
    "origin": "Portugal",
    "desc": "El colorau, el pimentón dulce portugués, tiñe el caldo de tomate. El ajo cocido y los garbanzos machacados espesan el guiso con cilantro.",
    "time": 35,
    "active": 12,
    "ingredients": [
      [
        960,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        2,
        "cdita",
        "pimentón dulce"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        240,
        "g",
        "tomate"
      ],
      [
        16,
        "g",
        "cilantro fresco"
      ],
      [
        16,
        "ml",
        "vinagre de manzana"
      ],
      [
        680,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el cilantro por separado. Ralla el tomate y pela los ajos. Pon los ajos enteros en una cazuela con el caldo, la cebolla, los tallos picados de cilantro y el laurel. Tapa y deja hervir a fuego medio 10 minutos.",
      "Saca los ajos con una espumadera y aplástalos con una pequeña parte de los garbanzos. Añade el pimentón dulce y suficiente caldo templado para disolver el majado.",
      "Vierte el majado y el tomate rallado en la cazuela e incorpora los garbanzos enteros. Cocina 12–15 minutos a fuego suave con la tapa entreabierta, moviendo la cazuela para que el caldo se ligue.",
      "Retira el laurel y prueba de sal. Añade el vinagre de manzana y las hojas picadas de cilantro. Deja que el caldo burbujee un minuto más antes de apagar el fuego."
    ],
    "freeze": "Congela los garbanzos fríos con el majado y el cilantro bien repartidos. Si el caldo ya parece un puré, aligéralo antes de envasar para que no se apelmace al descongelar.",
    "finish": "Calienta la ración descongelada 6–8 minutos en una cazuela a fuego medio. Remueve desde el fondo para repartir el pimentón y comprueba que el centro llegue a 75 °C.",
    "side": "Un trozo de pan de maíz portugués para recoger el caldo."
  },
  {
    "id": 155,
    "name": "Sopa provenzal de pollo y verduras",
    "origin": "Francia",
    "desc": "Pollo y verduras de huerta en un caldo de tomate, tomillo y albahaca. El calabacín entra al final para conservar los dados enteros.",
    "time": 45,
    "active": 16,
    "ingredients": [
      [
        720,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        280,
        "g",
        "calabacín"
      ],
      [
        200,
        "g",
        "zanahoria"
      ],
      [
        120,
        "g",
        "apio"
      ],
      [
        160,
        "g",
        "puerro limpio"
      ],
      [
        400,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        16,
        "g",
        "albahaca fresca"
      ],
      [
        880,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava el puerro y córtalo en rodajas. Pica el apio y el ajo, corta la zanahoria y el calabacín en dados de 1,5 cm y trocea el pollo en bocados de 3 cm.",
      "Lleva a ebullición el caldo con el puerro, el apio, el ajo, la zanahoria y el tomillo. Tapa y deja cocer 8 minutos a fuego medio. Tritura una pequeña parte de estas verduras con caldo para dar cuerpo a la sopa.",
      "Devuelve la mezcla a la olla y añade el pollo y el tomate con su jugo. Cuando hierva de nuevo, baja el fuego y cocina tapado 15 minutos.",
      "Incorpora el calabacín y cuece 7–9 minutos más. Comprueba que los dados sigan enteros y que el centro del pollo alcance 75 °C. Prueba de sal y mezcla las hojas de albahaca lavadas y troceadas antes de apagar."
    ],
    "freeze": "Guarda el calabacín en la parte superior de cada ración y cúbrelo con el caldo de verduras. Congela la sopa ya fría sin comprimir los dados.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 7–9 minutos. Separa el pollo del fondo con una espátula para que se caliente por igual hasta alcanzar 75 °C en el centro.",
    "side": "Una tostada de pan de masa madre frotada con ajo."
  },
  {
    "id": 156,
    "name": "Pollo siciliano con cítricos y aceitunas",
    "origin": "Italia",
    "desc": "El zumo de naranja suaviza el limón en una salsa de cebolla y orégano. Las alcaparras y las aceitunas verdes aportan el contrapunto salado.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        760,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        320,
        "g",
        "cebolla"
      ],
      [
        100,
        "g",
        "aceitunas verdes sin hueso escurridas"
      ],
      [
        32,
        "g",
        "alcaparras escurridas"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        140,
        "ml",
        "zumo de naranja"
      ],
      [
        1,
        "cdita",
        "ralladura de naranja"
      ],
      [
        36,
        "ml",
        "zumo de limón"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        360,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Enjuaga las alcaparras y las aceitunas para retirar el exceso de sal. Corta la cebolla en plumas finas y lamina el ajo. Mezcla el zumo de naranja con el de limón.",
      "Pon en la cazuela la cebolla, el ajo, el orégano y el caldo. Tapa y deja cocer a fuego medio 10 minutos, hasta que la cebolla se doble con facilidad.",
      "Acomoda los contramuslos enteros en la cazuela. Añade los zumos y la ralladura de naranja y deja que vuelva a hervir. Tapa y cocina a fuego lento 22–26 minutos, girando la carne a mitad de tiempo.",
      "Añade las aceitunas y las alcaparras. Deja hervir suavemente 6–8 minutos sin tapa para concentrar la salsa de cebolla. Comprueba que el centro del pollo alcance 75 °C antes de probar de sal."
    ],
    "freeze": "Congela el pollo frío con la cebolla y la salsa de cítricos cubriendo la carne. Distribuye las aceitunas y las alcaparras entre las porciones para que ninguna quede demasiado salada.",
    "finish": "Pon la ración descongelada en una cazuela tapada a fuego medio 7–9 minutos. Gira la carne y báñala con la salsa a mitad de tiempo. Comprueba que la parte más gruesa llegue a 75 °C.",
    "side": "Un poco de polenta cremosa para acompañar los cítricos."
  },
  {
    "id": 157,
    "name": "Ternera con ciruelas a la flamenca",
    "origin": "Bélgica",
    "desc": "Una cerveza tostada sin alcohol y la cebolla forman la salsa oscura. Las ciruelas y la mostaza a la antigua equilibran el dulzor y la acidez.",
    "time": 125,
    "active": 20,
    "ingredients": [
      [
        720,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        360,
        "g",
        "cebolla"
      ],
      [
        160,
        "g",
        "ciruelas pasas sin hueso"
      ],
      [
        400,
        "ml",
        "cerveza tostada 0,0 %"
      ],
      [
        36,
        "g",
        "mostaza a la antigua"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        16,
        "ml",
        "vinagre de manzana"
      ],
      [
        420,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta la ternera en dados de 3 cm y la cebolla en tiras finas. Pica un tercio de las ciruelas y deja las demás enteras. Disuelve la mostaza en la cerveza tostada.",
      "Pon la carne en una cazuela con la cebolla, el tomillo, el laurel, la cerveza con mostaza y el caldo. Lleva a ebullición, retira la espuma y cocina tapado a fuego lento 75–90 minutos. Añade agua caliente si la carne queda al descubierto.",
      "Agrega las ciruelas picadas y cuece 10 minutos más. Aplástalas contra la pared de la cazuela para ligar la salsa. Si la carne aún ofrece resistencia al tenedor, prolonga la cocción antes de incorporar la fruta entera.",
      "Retira el laurel. Añade las ciruelas restantes y el vinagre de manzana y cocina 8–10 minutos sin tapa. Retira cuando la salsa cubra el dorso de la cuchara y prueba de sal."
    ],
    "freeze": "Congela el guiso frío con las ciruelas enteras entre los dados de ternera para que no se aplasten al cerrar el recipiente. Cubre todo con la salsa de cerveza y cebolla.",
    "finish": "Añade un chorrito de agua a la ración descongelada y calienta en una cazuela 7–9 minutos a fuego medio. Remueve desde el fondo para que el azúcar de la ciruela no se pegue y comprueba que la carne alcance 75 °C.",
    "side": "Una rebanada de pan de centeno tostado."
  },
  {
    "id": 158,
    "name": "Fasolada de alubias blancas",
    "origin": "Grecia",
    "desc": "Las rodajas de zanahoria y el apio dan sabor al caldo de tomate. Una parte de las alubias blancas se aplasta para que la sopa quede cremosa.",
    "time": 40,
    "active": 12,
    "ingredients": [
      [
        880,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        440,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        240,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "apio"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        16,
        "g",
        "perejil fresco"
      ],
      [
        680,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pela las zanahorias y córtalas en rodajas de medio centímetro. Trocea el apio, pica la cebolla, el ajo y el perejil y reserva las hojas tiernas del apio.",
      "Pon la zanahoria, la cebolla, el ajo, los tallos de apio y el laurel en una cazuela con el caldo. Cuando rompa a hervir, tapa y cocina a fuego medio 12 minutos.",
      "Añade el tomate troceado con su jugo y el orégano y cuece otros 10 minutos, hasta que la zanahoria esté tierna. Aplasta una pequeña parte de las alubias en el caldo para darle cuerpo.",
      "Incorpora las alubias enteras, el perejil y las hojas de apio picadas. Mueve la cazuela con vaivenes y deja hervir suavemente 6 minutos. Retira el laurel, prueba de sal y apaga mientras el caldo siga fluido."
    ],
    "freeze": "Cubre las alubias y la zanahoria con el caldo de tomate y apio. Congela las raciones frías en recipientes bajos, para que el peso de los granos no rompa las pieles.",
    "finish": "Recalienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio. Agita el cazo por las asas para ligar el caldo sin partir las alubias y comprueba que el centro llegue a 75 °C.",
    "side": "Unos dados de queso feta y unas aceitunas negras."
  },
  {
    "id": 159,
    "name": "Pollo saag con garbanzos",
    "origin": "India",
    "desc": "Las espinacas se trituran solo en parte para dar cuerpo a la salsa verde. El jengibre, el comino y el garam masala perfuman el pollo.",
    "time": 45,
    "active": 18,
    "ingredients": [
      [
        560,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        480,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        480,
        "g",
        "espinacas frescas"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        16,
        "g",
        "jengibre fresco"
      ],
      [
        160,
        "g",
        "tomate triturado"
      ],
      [
        2,
        "cdita",
        "garam masala en polvo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        0.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        520,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava las espinacas y corta las hojas en tiras. Pica la cebolla y ralla el ajo y el jengibre. Trocea el pollo en dados de 3 cm.",
      "Cuece la cebolla, el ajo y el jengibre con la mitad del caldo, el comino y la cúrcuma a fuego medio 8 minutos. Añade la mitad de las espinacas y tapa 3 minutos. Retira del fuego y tritura hasta obtener una salsa verde.",
      "Incorpora el caldo restante, el tomate y el pollo. Vuelve a poner la cazuela al fuego y, cuando empiece a hervir, tapa y cocina a fuego suave 15 minutos. Añade las espinacas restantes por tandas y hunde las hojas en la salsa.",
      "Incorpora los garbanzos y el garam masala y deja hervir suavemente 8–10 minutos. Comprueba que el pollo alcance 75 °C en el centro y ajusta la sal."
    ],
    "freeze": "Distribuye las hojas de espinaca entre los dados de pollo para que no se apelmacen. Congela las porciones frías con la salsa verde y los garbanzos cubriendo la carne.",
    "finish": "Calienta la ración descongelada 7–9 minutos en un cazo tapado a fuego medio con un chorrito de agua. Separa las hojas que rodean el pollo y comprueba que la carne alcance 75 °C en el centro.",
    "side": "Una torta de pan chapati caliente para mojar en la salsa verde."
  },
  {
    "id": 160,
    "name": "Ternera con okra a la griega",
    "origin": "Grecia",
    "desc": "Las vainas de okra se guisan enteras en una salsa de tomate, ajo y eneldo. El vinagre de manzana equilibra la textura melosa de la ternera.",
    "time": 125,
    "active": 20,
    "ingredients": [
      [
        720,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        480,
        "g",
        "okra fresca"
      ],
      [
        600,
        "g",
        "tomate triturado"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        16,
        "g",
        "eneldo fresco"
      ],
      [
        28,
        "ml",
        "vinagre de manzana"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        620,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta la ternera en dados de 3 cm y pica la cebolla. Ponlos en una cazuela con el caldo. Cuando hierva, retira la espuma, tapa y deja cocer a fuego lento 70–85 minutos. Repón agua caliente si la carne queda al descubierto.",
      "Lava las vainas de okra y sécalas. Recorta solo la punta dura del tallo sin abrir la vaina y rocíalas con el vinagre. Machaca el ajo con el orégano y mézclalo con el tomate.",
      "Comprueba que la ternera esté casi tierna. Añade el tomate especiado y cocina con la tapa entreabierta 12 minutos, hasta que la carne ceda al pincharla.",
      "Coloca la okra con su vinagre sobre la ternera y cúbrela con la salsa. Tapa y cocina a fuego suave 12–16 minutos, hasta que las vainas estén tiernas y enteras. Incorpora el eneldo picado, apaga y prueba de sal."
    ],
    "freeze": "Congela el guiso frío con las vainas de okra extendidas sobre la carne y cubiertas de tomate. Guarda las raciones en recipientes rígidos para que la okra no se abra.",
    "finish": "Calienta la ración descongelada 7–9 minutos en una cazuela tapada a fuego medio. Baña la okra con el tomate caliente sin remover las vainas. Comprueba que el centro de la ternera alcance 75 °C.",
    "side": "Un poco de queso feta desmenuzado junto al guiso."
  },
  {
    "id": 161,
    "name": "Crema de lentejas rojas al estragón",
    "origin": "Francia",
    "desc": "La zanahoria tiñe de naranja esta crema de lentejas y puerro. El estragón y la mostaza de Dijon le dan un toque anisado y ligeramente ácido.",
    "time": 40,
    "active": 12,
    "ingredients": [
      [
        340,
        "g",
        "lentejas rojas peladas en seco"
      ],
      [
        280,
        "g",
        "zanahoria"
      ],
      [
        200,
        "g",
        "puerro limpio"
      ],
      [
        24,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "cdita",
        "estragón seco"
      ],
      [
        20,
        "g",
        "mostaza de Dijon"
      ],
      [
        1400,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Enjuaga las lentejas rojas en un colador fino hasta que el agua salga clara. Lava el puerro entre las capas, córtalo en rodajas y ralla la zanahoria.",
      "Pon el puerro, la zanahoria, las lentejas y el caldo en una cazuela alta. Lleva a ebullición, retira la espuma y cuece con la tapa entreabierta 18–22 minutos a fuego medio-bajo.",
      "Cuando las lentejas se deshagan, diluye el tomate concentrado y el estragón en un poco de caldo de la cazuela. Añade la mezcla y cocina otros 5 minutos, removiendo desde el fondo.",
      "Retira del fuego, añade la mostaza y tritura hasta obtener una crema fina. Comprueba el punto de sal y aligera con agua si la crema queda demasiado densa."
    ],
    "freeze": "Congela la crema fría con la mostaza y el estragón incorporados. Al repartirla, deja espacio libre en los recipientes y conserva la textura algo más líquida que al servirla.",
    "finish": "Calienta la ración descongelada en un cazo 5–7 minutos a fuego medio. Añade agua poco a poco mientras bates con varillas para recuperar la textura de crema. Comprueba que alcance 75 °C en el centro.",
    "side": "Unas rebanadas finas de baguette tostada."
  },
  {
    "id": 162,
    "name": "Pasulj de ternera y alubias blancas",
    "origin": "Serbia",
    "desc": "El pimentón ahumado y el pimiento verde dan sabor al caldo rojizo del pasulj. La ternera se corta pequeña para que quepa en la cuchara.",
    "time": 110,
    "active": 17,
    "ingredients": [
      [
        720,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        460,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        160,
        "g",
        "pimiento verde"
      ],
      [
        160,
        "g",
        "zanahoria"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        48,
        "g",
        "tomate concentrado"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        900,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta la ternera en dados de 2 cm y pica la cebolla. Ponlas en la cazuela con el caldo y el laurel, lleva a ebullición y retira la espuma. Tapa y deja hervir suavemente 60–75 minutos.",
      "Quita las semillas del pimiento y córtalo en dados. Corta la zanahoria en rodajas finas. Machaca el ajo con el pimentón y el tomate concentrado y disuelve la mezcla en un poco de caldo de la cazuela.",
      "Añade la mezcla, la zanahoria y el pimiento a la carne. Cuece con la tapa entreabierta 15–18 minutos. Si la ternera aún está firme, prolonga la cocción hasta que ceda al tenedor.",
      "Retira el laurel, incorpora las alubias y cocina 7 minutos más a fuego lento. Para dar cuerpo a la salsa, aplasta unos pocos granos contra el borde de la cazuela y mezcla con suavidad. Prueba de sal."
    ],
    "freeze": "Reparte la ternera y las alubias en recipientes bajos y cubre con la salsa roja. Congela en frío mientras el caldo siga algo suelto para que las alubias no queden secas.",
    "finish": "Calienta la ración descongelada 7–9 minutos en un cazo tapado a fuego medio. Si la salsa se ha concentrado, añade un poco de agua y mueve la cazuela en círculos. Comprueba que la carne llegue a 75 °C en el centro.",
    "side": "Unos pepinillos en vinagre cortados a lo largo."
  },
  {
    "id": 163,
    "name": "Ternera a la pizzaiola con berenjena",
    "origin": "Italia",
    "desc": "La berenjena se cuece en gajos grandes sobre la ternera. El ajo laminado, el orégano y las alcaparras perfuman la salsa de tomate.",
    "time": 125,
    "active": 20,
    "ingredients": [
      [
        720,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        760,
        "g",
        "berenjena"
      ],
      [
        560,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        32,
        "g",
        "tomate concentrado"
      ],
      [
        2,
        "cdita",
        "orégano seco"
      ],
      [
        32,
        "g",
        "alcaparras escurridas"
      ],
      [
        600,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y corta la ternera en dados de 3 cm. Ponlas en una cazuela ancha con el caldo, lleva a ebullición, retira la espuma y cocina tapado a fuego suave 70–85 minutos. Repón agua caliente si la carne queda al descubierto.",
      "Lava las berenjenas y retira tiras alternas de piel. Córtalas a lo largo en gajos de unos 3 cm de grosor. La piel que queda ayudará a que conserven la forma. Lamina el ajo y enjuaga las alcaparras.",
      "Cuando la ternera se deje pinchar con facilidad, mezcla el tomate troceado, el concentrado, el ajo y el orégano con el caldo. Cocina 8 minutos sin tapa para concentrar la salsa.",
      "Coloca los gajos sobre la carne, báñalos con tomate y tapa la cazuela. Cocina 18–22 minutos a fuego bajo, girándolos con cuidado a mitad de tiempo. Añade las alcaparras durante los últimos 5 minutos. Retira cuando la pulpa esté cremosa y prueba de sal."
    ],
    "freeze": "Congela la ternera fría en el fondo del recipiente y los gajos de berenjena encima, bien cubiertos de salsa. Evita presionarlos con la tapa.",
    "finish": "Pasa la ración descongelada a una cazuela ancha y calienta tapada 7–9 minutos a fuego medio. Riega la berenjena con la salsa en vez de remover y comprueba que la ternera alcance 75 °C en el centro.",
    "side": "Unas lascas finas de parmesano sobre el tomate caliente."
  },
  {
    "id": 164,
    "name": "Pollo con mole de nuez y chile ancho",
    "origin": "México",
    "desc": "El chile ancho, la nuez y la tortilla de maíz dan cuerpo a este mole sencillo. El chocolate negro aporta color y un ligero amargor.",
    "time": 60,
    "active": 20,
    "ingredients": [
      [
        680,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        64,
        "g",
        "nueces peladas"
      ],
      [
        16,
        "g",
        "chocolate negro 85 %"
      ],
      [
        32,
        "g",
        "tortillas de maíz"
      ],
      [
        24,
        "g",
        "chile ancho seco"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        240,
        "g",
        "tomate"
      ],
      [
        0.5,
        "cdita",
        "canela molida"
      ],
      [
        680,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Retira los tallos, las semillas y las venas de los chiles anchos. Córtalos en tiras y ponlos con el caldo, el ajo pelado, el tomate y la cebolla troceados. Tapa y cocina a fuego medio 15 minutos para que el chile se ablande.",
      "Rompe las tortillas en trozos y añádelos a la cazuela con las nueces y la canela. Deja cocer 5 minutos. Aparta del fuego y tritura con la batidora de mano hasta obtener una salsa fina. Si quedan pieles de chile, pásala por un colador.",
      "Devuelve el mole a la cazuela a fuego bajo, añade el chocolate troceado y remueve 3 minutos para fundirlo. Corta la pechuga en trozos de 3 cm y sumérgelos en la salsa. Si el mole apenas se mueve al removerlo, aligéralo con agua caliente.",
      "Tapa y cuece a fuego suave 14–18 minutos, girando la carne y removiendo desde el fondo para que la nuez no se pegue. Comprueba que el pollo alcance 75 °C en el centro y prueba de sal."
    ],
    "freeze": "Congela las porciones frías con el pollo completamente sumergido en el mole. Si la tortilla espesa demasiado la salsa, aligérala con un chorrito de agua antes de repartirla.",
    "finish": "Calienta la ración descongelada con un poco de agua en un cazo a fuego medio-bajo 7–9 minutos. Remueve la salsa alrededor del pollo para que la nuez se integre de nuevo y comprueba que la carne llegue a 75 °C en el centro.",
    "side": "Unas tortillas de maíz calientes para recoger el mole."
  },
  {
    "id": 165,
    "name": "Pollo con orejones, naranja y romero",
    "origin": "Francia",
    "desc": "La naranja y la mostaza de Dijon dan un punto ácido al caldo de romero. Los albaricoques secos se ablandan en el jugo del pollo.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        600,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        440,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        120,
        "g",
        "orejones de albaricoque"
      ],
      [
        240,
        "g",
        "cebolla"
      ],
      [
        200,
        "ml",
        "zumo de naranja"
      ],
      [
        1,
        "cdita",
        "ralladura de naranja"
      ],
      [
        1,
        "cdita",
        "romero seco"
      ],
      [
        24,
        "g",
        "mostaza de Dijon"
      ],
      [
        440,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla en plumas y el pollo en trozos de 3 cm. Pica un tercio de los orejones y corta los demás por la mitad. Mezcla el zumo de naranja con la mostaza de Dijon.",
      "Pon la cebolla, el romero, la ralladura de naranja y los orejones picados en una cazuela con la mitad del caldo. Tapa y deja cocer a fuego medio 8–10 minutos, hasta que la cebolla se ablande.",
      "Incorpora el pollo, el resto del caldo y la mezcla de naranja y mostaza. Cuando rompa a hervir, baja el fuego y deja cocer con la tapa puesta 18 minutos. Aplasta la fruta picada contra el borde de la cazuela para espesar la salsa.",
      "Añade los garbanzos y los medios orejones. Cuece otros 8 minutos con la tapa entreabierta, hasta que el pollo llegue a 75 °C en el centro y la fruta esté tierna. Prueba antes de salar, porque la mostaza ya aporta sal."
    ],
    "freeze": "Congela el guiso frío con abundante salsa de naranja. Separa los orejones entre las porciones porque siguen absorbiendo líquido al enfriarse.",
    "finish": "Pon la ración descongelada en un cazo tapado 7–9 minutos a fuego medio. Añade un chorrito de agua si la fruta ha espesado mucho la salsa. Gira los trozos de pollo y comprueba que el centro llegue a 75 °C.",
    "side": "Un poco de pan de nueces tostado junto al pollo."
  },
  {
    "id": 166,
    "name": "Yahnia de cordero y judías verdes",
    "origin": "Bulgaria",
    "desc": "La pierna de cordero se cuece con pimentón y ajo. Las judías verdes se impregnan del tomate y el eneldo da frescor al caldo.",
    "time": 105,
    "active": 18,
    "ingredients": [
      [
        720,
        "g",
        "pierna de cordero deshuesada sin grasa visible"
      ],
      [
        640,
        "g",
        "judías verdes redondas frescas"
      ],
      [
        600,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        32,
        "g",
        "tomate concentrado"
      ],
      [
        2,
        "cdita",
        "pimentón dulce"
      ],
      [
        16,
        "g",
        "eneldo fresco"
      ],
      [
        520,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Retira la grasa visible del cordero y córtalo en dados de 2,5 cm. Pica la cebolla y mezcla con el cordero, el caldo y el pimentón en una cazuela.",
      "Lleva a ebullición y retira la espuma. Tapa y guisa a fuego bajo 50–65 minutos. Añade un poco de agua caliente si el líquido deja de cubrir la carne.",
      "Despunta las judías y córtalas en trozos de 4 cm. Machaca el ajo con el tomate concentrado. Añade esta mezcla y el tomate troceado con su jugo a la cazuela. Cuece 10 minutos más y comprueba que el cordero esté tierno antes de continuar.",
      "Incorpora las judías y húndelas en la salsa. Tapa y deja hervir suavemente 12–16 minutos, hasta que estén tiernas y se puedan pinchar sin romperse. Mezcla el eneldo lavado y picado y ajusta la sal."
    ],
    "freeze": "Congela las judías con el cordero en cuanto el guiso esté frío. Reparte las vainas a lo largo del recipiente y cúbrelas con el tomate para proteger las puntas.",
    "finish": "Calienta la ración descongelada en una cazuela tapada 7–9 minutos a fuego medio. Desliza una espátula bajo las judías y levántalas con el cordero sin cortarlas. Comprueba que la carne alcance 75 °C en el centro.",
    "side": "Una cucharada de yogur natural espeso junto a las judías."
  },
  {
    "id": 167,
    "name": "Polpette de ternera con albahaca",
    "origin": "Italia",
    "desc": "La miga remojada y el parmesano mantienen jugosas estas pequeñas albóndigas. Se cuecen directamente en la salsa de tomate y albahaca.",
    "time": 50,
    "active": 25,
    "ingredients": [
      [
        680,
        "g",
        "carne picada de ternera magra"
      ],
      [
        40,
        "g",
        "miga de pan"
      ],
      [
        40,
        "g",
        "parmesano rallado"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        16,
        "g",
        "albahaca fresca"
      ],
      [
        720,
        "g",
        "tomate triturado"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        320,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Humedece la miga con un poco de caldo frío y aplástala. Mézclala con la ternera, el parmesano, la mitad del ajo rallado y unas hojas de albahaca picadas.",
      "Con las manos húmedas forma albóndigas de unos 2,5 cm y guárdalas tapadas en la nevera. Pon en una cazuela ancha el resto del caldo, la cebolla picada y el ajo restante machacado. Tapa y cuece 8 minutos a fuego medio.",
      "Incorpora el tomate y deja hervir suavemente 10 minutos. Baja el fuego y coloca las albóndigas en la salsa en una sola capa. Usa otra cazuela si no caben.",
      "Cuece tapado 14–18 minutos, sin mover las albóndigas hasta que la superficie esté firme. Gíralas con cuidado y comprueba que el centro de la mayor llegue a 75 °C. Añade la albahaca restante troceada y prueba de sal."
    ],
    "freeze": "Congela las albóndigas frías en una sola capa, con la salsa de tomate y albahaca cubriendo también la parte de arriba para que no se resequen.",
    "finish": "Pasa la ración descongelada a un cazo y calienta tapado 7–9 minutos a fuego medio. Gira cada albóndiga a mitad de tiempo y comprueba que el centro de la mayor alcance 75 °C.",
    "side": "Una rebanada de pan rústico tostado para recoger el tomate."
  },
  {
    "id": 168,
    "name": "Picadillo de ternera con espinacas y ají",
    "origin": "Perú",
    "desc": "El ají amarillo y la cebolla morada forman la salsa del picadillo. Las espinacas se guisan en su propio jugo con ajo y comino.",
    "time": 40,
    "active": 18,
    "ingredients": [
      [
        680,
        "g",
        "carne picada de ternera magra"
      ],
      [
        880,
        "g",
        "espinacas frescas"
      ],
      [
        200,
        "g",
        "cebolla morada"
      ],
      [
        48,
        "g",
        "ají amarillo fresco"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        16,
        "g",
        "cilantro fresco"
      ],
      [
        32,
        "ml",
        "zumo de lima"
      ],
      [
        420,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Lava y escurre las espinacas y corta las hojas grandes en tiras. Pica la cebolla y el cilantro. Retira las semillas y las venas del ají y córtalo en trozos.",
      "Pon en la cazuela la cebolla, el ají, el ajo y la mitad del caldo. Tapa y cuece a fuego medio 10 minutos. Aparta del fuego y tritura hasta obtener una salsa lisa.",
      "Vuelve a calentar la salsa con el comino y el caldo restante. Añade la ternera poco a poco, deshaciendo los grumos con una espátula. Deja hervir suavemente 10 minutos.",
      "Incorpora las espinacas por tandas, tapando brevemente entre ellas para que las hojas pierdan volumen y suelten su jugo. Cocina 6 minutos más y comprueba que la carne alcance 75 °C en el centro. Apaga, incorpora el cilantro y la lima y prueba de sal."
    ],
    "freeze": "Mezcla la carne y las espinacas antes de repartir el picadillo. Congela las porciones frías con el líquido de las hojas para mantener jugosa la ternera.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 6–8 minutos. Separa los grupos de espinacas con una cuchara para que la carne del interior alcance 75 °C.",
    "side": "Un poco de quinoa cocida aparte para mezclar con la salsa de ají."
  },
  {
    "id": 169,
    "name": "Pollo al pimentón con guisantes",
    "origin": "Hungría",
    "desc": "La cebolla rallada da cuerpo al caldo de pimentón dulce. Los guisantes y la zanahoria se cuecen entre los trozos de pollo.",
    "time": 45,
    "active": 16,
    "ingredients": [
      [
        680,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        400,
        "g",
        "guisantes congelados"
      ],
      [
        280,
        "g",
        "zanahoria"
      ],
      [
        240,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        240,
        "g",
        "tomate triturado"
      ],
      [
        160,
        "g",
        "pimiento rojo"
      ],
      [
        3,
        "cdita",
        "pimentón dulce"
      ],
      [
        16,
        "g",
        "perejil fresco"
      ],
      [
        580,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la zanahoria en dados de 1 cm y el pimiento en tiras cortas. Ralla la cebolla, pica el perejil y machaca el ajo. Trocea el pollo en bocados de 3 cm.",
      "Diluye el pimentón dulce, preferiblemente húngaro, en el caldo frío. Ponlo en la cazuela con la cebolla, el ajo, el pimiento y la zanahoria. Cocina tapado 8 minutos a fuego medio.",
      "Añade el pollo y el tomate triturado. Espera a que vuelva a hervir y deja cocer a fuego bajo 17 minutos con la tapa entreabierta.",
      "Incorpora los guisantes directamente del congelador y cuece desde que vuelva el hervor durante el tiempo que indique el envase, habitualmente 5–7 minutos. Mezcla el perejil y comprueba que el pollo alcance 75 °C en el centro. Ajusta la sal."
    ],
    "freeze": "Congela las porciones frías con los guisantes ya cocinados dentro de la salsa. Guarda suficiente caldo al pimentón para que las zanahorias y el pollo queden cubiertos.",
    "finish": "Recalienta la ración descongelada en un cazo tapado a fuego medio 7–9 minutos. Mueve el recipiente en círculos para no romper los guisantes y comprueba que el pollo llegue a 75 °C en el centro.",
    "side": "Unas cucharadas de trigo sarraceno cocido para aprovechar el caldo."
  },
  {
    "id": 170,
    "name": "Sopa de guisantes partidos y ternera",
    "origin": "Ucrania",
    "desc": "Los guisantes amarillos se deshacen en un caldo espeso con hebras de ternera, zanahoria y eneldo. La cocción lenta da cuerpo a la sopa.",
    "time": 135,
    "active": 22,
    "ingredients": [
      [
        520,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        240,
        "g",
        "guisantes amarillos partidos en seco"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        240,
        "g",
        "zanahoria"
      ],
      [
        120,
        "g",
        "apio"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        16,
        "g",
        "eneldo fresco"
      ],
      [
        1500,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Enjuaga los guisantes partidos y respeta el remojo si el envase lo pide. Pica la cebolla y corta la ternera en dados de 2,5 cm. Pon la carne con la cebolla, el laurel y el caldo en una cazuela alta.",
      "Lleva a ebullición, retira la espuma y deja cocer tapado a fuego bajo 40 minutos. Incorpora los guisantes, vuelve a llevar a ebullición y cocina a fuego suave otros 35–45 minutos. Remueve a menudo y añade agua caliente si baja demasiado el nivel de caldo.",
      "Corta el apio y la zanahoria en dados pequeños y machaca el ajo. Incorpóralos al guiso y cuece 20–25 minutos más, hasta que los guisantes se deshagan y la carne se separe con un tenedor. Prolonga la cocción si el envase de los guisantes lo recomienda.",
      "Retira el laurel y pasa la carne a un plato para separarla en hebras gruesas con dos tenedores. Devuelve las hebras a la sopa, incorpora el eneldo picado y deja que hierva suavemente 3 minutos. Ajusta la sal."
    ],
    "freeze": "Congela la sopa fría en porciones bajas, con las hebras bien repartidas. Deja la mezcla algo fluida porque los guisantes partidos espesan mucho al reposar.",
    "finish": "Pon un poco de agua en el fondo del cazo y añade la ración descongelada. Calienta a fuego medio 7–9 minutos, removiendo desde el centro hacia los bordes hasta que toda la sopa llegue a 75 °C.",
    "side": "Unos dados de pan de centeno tostados con ajo."
  },
  {
    "id": 171,
    "name": "Mafé de pollo y cacahuete",
    "origin": "Senegal",
    "desc": "La crema de cacahuete se mezcla con tomate y caldo para envolver los trozos de pollo. El repollo y la zanahoria aportan dulzor.",
    "time": 50,
    "active": 18,
    "ingredients": [
      [
        640,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        96,
        "g",
        "crema de cacahuete 100 %"
      ],
      [
        280,
        "g",
        "repollo limpio"
      ],
      [
        240,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        48,
        "g",
        "tomate concentrado"
      ],
      [
        0.5,
        "cdita",
        "cayena molida"
      ],
      [
        800,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la zanahoria en rodajas, el repollo en tiras y la cebolla y el ajo en dados finos. Trocea la pechuga en piezas de 3 cm.",
      "Diluye el tomate concentrado y la cayena en tres cuartas partes del caldo. Vierte en una cazuela con la cebolla, el ajo y la zanahoria. Tapa y deja hervir suavemente 12 minutos.",
      "Bate la crema de cacahuete con el caldo restante hasta que no queden grumos. Añade el repollo y la mezcla de cacahuete a la olla y cuece a fuego bajo 6 minutos. Remueve desde el fondo para que la salsa no se pegue.",
      "Sumerge los dados de pollo en la salsa y guisa a fuego suave con la tapa entreabierta 12–16 minutos. Remueve de vez en cuando y comprueba que la carne alcance 75 °C en el centro. Ajusta la sal."
    ],
    "freeze": "Congela el mafé frío con el pollo entre las verduras y cubierto de salsa. Si el cacahuete deja la crema demasiado espesa, aligérala con agua antes de repartirla.",
    "finish": "Calienta la ración descongelada en una cazuela a fuego medio-bajo 7–9 minutos. Añade agua poco a poco y remueve la salsa alrededor del pollo para que vuelva a quedar lisa. Comprueba que el centro llegue a 75 °C.",
    "side": "Unas rodajas de plátano macho asadas al horno."
  },
  {
    "id": 172,
    "name": "Misir wot de lentejas al berbere",
    "origin": "Etiopía",
    "desc": "La cebolla se deshace antes de incorporar las lentejas rojas. El berbere y el jengibre dan al guiso un picante cálido y persistente.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        360,
        "g",
        "lentejas rojas peladas en seco"
      ],
      [
        320,
        "g",
        "cebolla morada"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        40,
        "g",
        "tomate concentrado"
      ],
      [
        2,
        "cdita",
        "berbere en polvo"
      ],
      [
        1200,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava las lentejas rojas hasta que el agua salga clara. Pica muy fina la cebolla morada, ralla el jengibre y machaca el ajo.",
      "Pon la cebolla en una cazuela con una cuarta parte del caldo. Tapa y cocina a fuego medio-bajo 14–16 minutos, hasta que la cebolla se pueda aplastar con el dorso de la cuchara.",
      "Incorpora el ajo, el jengibre, el berbere y las lentejas. Vierte el resto del caldo y lleva a ebullición. Baja el fuego y deja cocer 16–20 minutos con la tapa entreabierta, removiendo a menudo.",
      "Cuando las lentejas empiecen a deshacerse, diluye el tomate concentrado en parte del caldo caliente y añádelo. Cuece 5 minutos más para que el guiso espese, sin dejar que se seque. Prueba de sal."
    ],
    "freeze": "Congela las lentejas frías con todo el líquido de la cocción. Si se sostienen en la cuchara como un puré compacto, añade un poco de agua antes de envasarlas.",
    "finish": "Mezcla la ración descongelada con un chorrito de agua y calienta 5–7 minutos a fuego medio en un cazo. Remueve desde el fondo para que la lenteja se reparta y toda la mezcla alcance 75 °C.",
    "side": "Un trozo de injera o pan plano para recoger las lentejas."
  },
  {
    "id": 173,
    "name": "Red red de carillas y tomate",
    "origin": "Ghana",
    "desc": "Las carillas se guisan en una salsa de tomate y pimiento rojo con jengibre. Una parte de las alubias se aplasta para espesar el caldo.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        960,
        "g",
        "alubias carillas cocidas y escurridas"
      ],
      [
        560,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        280,
        "g",
        "pimiento rojo"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        32,
        "g",
        "tomate concentrado"
      ],
      [
        0.5,
        "cdita",
        "cayena molida"
      ],
      [
        360,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava el pimiento y quita las semillas. Córtalo en trozos y tritúralo con el tomate y su jugo, el jengibre, el ajo y la cayena. Pica la cebolla fina.",
      "Cuece la cebolla con la mitad del caldo en una cazuela tapada 8 minutos a fuego medio. Incorpora la mezcla de pimiento y el tomate concentrado. Cocina a fuego medio 12–15 minutos, removiendo hasta que el rojo se intensifique.",
      "Machaca una quinta parte de las carillas con el resto del caldo y añade la mezcla a la salsa. Remueve hasta que el caldo quede ligado.",
      "Agrega las carillas enteras y deja hervir suavemente 8 minutos con la tapa entreabierta. Prueba de sal y apaga el fuego cuando el tomate se adhiera a las alubias."
    ],
    "freeze": "Congela las carillas frías con su salsa roja bien repartida. Conserva algo de caldo alrededor de los granos, que absorberán líquido al reposar.",
    "finish": "Calienta la ración descongelada en un cazo a fuego medio 6–8 minutos. Si la salsa se pega al fondo, añade un chorrito de agua y remueve con suavidad hasta que alcance 75 °C en el centro.",
    "side": "Plátano macho maduro en rodajas, horneado hasta que quede tierno."
  },
  {
    "id": 174,
    "name": "Yassa de pollo y cebolla al limón",
    "origin": "Senegal",
    "desc": "La cebolla cortada en plumas se ablanda hasta formar una salsa abundante. La mostaza y el limón le dan su acidez característica.",
    "time": 65,
    "active": 18,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        800,
        "g",
        "cebolla"
      ],
      [
        80,
        "ml",
        "zumo de limón"
      ],
      [
        44,
        "g",
        "mostaza de Dijon"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        0.5,
        "cdita",
        "cayena molida"
      ],
      [
        360,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla en plumas finas. Machaca el ajo y mézclalo con la mostaza, la cayena y la mitad del zumo de limón. Unta los contramuslos enteros con esta mezcla y resérvalos tapados en la nevera mientras se cuece la cebolla.",
      "Pon la cebolla y el laurel en una cazuela con el caldo. Tapa y deja cocer 18–22 minutos a fuego medio-bajo, removiendo a mitad de tiempo, hasta que la cebolla se vuelva translúcida.",
      "Introduce el pollo y toda la marinada en la cazuela, entre las capas de cebolla. Lleva a ebullición y cocina tapado a fuego lento 25–30 minutos. Da la vuelta al pollo a mitad de cocción y comprueba que el centro alcance 75 °C.",
      "Retira el laurel y aplasta parte de la cebolla contra la pared de la olla. Añade el zumo de limón restante y cuece destapado 5 minutos para ligar la salsa. Prueba antes de salar, porque la mostaza ya aporta sal."
    ],
    "freeze": "Coloca una cama de cebolla en cada recipiente, añade el pollo y cúbrelo con más cebolla y su jugo. Congela la ración completa una vez fría.",
    "finish": "Recalienta la ración descongelada en una cazuela tapada a fuego medio 7–9 minutos. Da la vuelta al pollo y remueve las plumas de cebolla para que no se adhieran al fondo. Comprueba que la carne llegue a 75 °C en el centro.",
    "side": "Un trozo de pan de maíz tostado para acompañar la cebolla al limón."
  },
  {
    "id": 175,
    "name": "Doro wat de pollo al berbere",
    "origin": "Etiopía",
    "desc": "La cebolla morada muy picada y cocida despacio se convierte en una salsa rojiza con berbere, cardamomo y jengibre.",
    "time": 75,
    "active": 20,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        600,
        "g",
        "cebolla morada"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        3,
        "cdita",
        "berbere en polvo"
      ],
      [
        0.5,
        "cdita",
        "cardamomo molido"
      ],
      [
        40,
        "g",
        "tomate concentrado"
      ],
      [
        36,
        "ml",
        "zumo de limón"
      ],
      [
        520,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Tritura la cebolla a pulsos cortos hasta que quede muy picada. Mezcla el pollo en trozos grandes de 4 cm con el zumo de limón y guárdalo tapado en la nevera mientras preparas la salsa.",
      "Pon la cebolla en una cazuela de fondo grueso con un tercio del caldo. Tapa y cocina a fuego bajo 25–30 minutos, removiendo a menudo hasta que se pueda aplastar fácilmente.",
      "Ralla el ajo y el jengibre y añádelos con el berbere, el cardamomo y el tomate concentrado. Vierte el resto del caldo, remueve y deja hervir suavemente 8 minutos.",
      "Incorpora el pollo y todo su jugo de limón. Lleva a ebullición y cocina a fuego lento con la tapa entreabierta 25–30 minutos. Gira los trozos y remueve el fondo durante la cocción. Comprueba que el centro alcance 75 °C y ajusta la sal."
    ],
    "freeze": "Congela el guiso frío con la salsa espesa de cebolla cubriendo por completo los trozos de pollo. Alisa la superficie para que no sobresalgan puntas de carne.",
    "finish": "Pon la ración descongelada en una cazuela con un poco de agua. Tapa y calienta a fuego medio 7–9 minutos. Remueve la salsa espesa de los bordes hacia el centro y comprueba que el pollo llegue a 75 °C.",
    "side": "Injera templada o pan plano de trigo para mojar en la salsa."
  },
  {
    "id": 176,
    "name": "Kuku paka de pollo, coco y lima",
    "origin": "Kenia",
    "desc": "El tomate se tritura con ajo, jengibre y cúrcuma antes de añadir el coco. La lima da un punto ácido a la salsa dorada.",
    "time": 45,
    "active": 16,
    "ingredients": [
      [
        720,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        280,
        "ml",
        "preparado de coco (mitad coco, mitad agua)"
      ],
      [
        320,
        "g",
        "tomate triturado"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        1,
        "cdita",
        "cúrcuma molida"
      ],
      [
        1,
        "cdita",
        "cilantro molido"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        40,
        "ml",
        "zumo de lima"
      ],
      [
        16,
        "g",
        "cilantro fresco"
      ],
      [
        300,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y los tallos tiernos de cilantro. Ralla el ajo y el jengibre. Trocea el pollo en dados de 3 cm.",
      "Cuece la cebolla, los tallos de cilantro, el ajo, el jengibre y el caldo en una cazuela tapada 8 minutos. Añade el tomate, la cúrcuma, el cilantro molido y el comino y cocina 5 minutos más. Aparta del fuego y tritura.",
      "Incorpora el pollo a la salsa y vuelve a poner la cazuela al fuego. Cuando empiece a hervir, tapa y cocina a fuego suave 16 minutos. Agita la leche de coco y viértela poco a poco, removiendo.",
      "Cocina otros 7–9 minutos a fuego bajo, sin dejar que la salsa hierva a borbotones. Comprueba que el centro del pollo alcance 75 °C. Apaga, mezcla el zumo de lima y las hojas de cilantro picadas y ajusta la sal."
    ],
    "freeze": "Remueve la leche de coco con el tomate justo antes de repartir el pollo. Congela las porciones frías con la lima y el cilantro ya incorporados.",
    "finish": "Calienta la ración descongelada 7–9 minutos a fuego medio-bajo en un cazo tapado. Si el coco se ha separado, bate suavemente la salsa alrededor del pollo con una cuchara. Comprueba que la carne llegue a 75 °C en el centro.",
    "side": "Un trozo de pan plano caliente para recoger la salsa de coco."
  },
  {
    "id": 177,
    "name": "Ternera en salsa de pimiento rojo",
    "origin": "Nigeria",
    "desc": "Pimiento rojo, tomate y cebolla se trituran y se reducen con los jugos de la ternera. El tomillo y el curry perfuman la salsa.",
    "time": 120,
    "active": 20,
    "ingredients": [
      [
        760,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        560,
        "g",
        "pimiento rojo"
      ],
      [
        480,
        "g",
        "tomate"
      ],
      [
        240,
        "g",
        "cebolla"
      ],
      [
        40,
        "g",
        "tomate concentrado"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        16,
        "g",
        "jengibre fresco"
      ],
      [
        1,
        "cdita",
        "curry en polvo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        0.5,
        "cdita",
        "cayena molida"
      ],
      [
        500,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta la ternera en dados de 3 cm y pica la mitad de la cebolla. Ponlos en una cazuela con el caldo, el tomillo y el curry. Lleva a ebullición, retira la espuma y cocina tapado a fuego lento 70–85 minutos, hasta que la carne esté tierna. Repón agua caliente si hace falta.",
      "Mientras se guisa la ternera, quita las semillas de los pimientos. Tritura los pimientos con los tomates, el resto de la cebolla, el ajo, el jengibre y la cayena hasta obtener una salsa roja.",
      "Pasa la ternera a un plato y reserva su caldo en un cuenco. Vierte en la misma cazuela la salsa de pimiento y el tomate concentrado. Cocina a fuego medio con la tapa entreabierta 15–20 minutos, removiendo hasta que espese.",
      "Añade la carne y su caldo a la salsa. Deja hervir suavemente 10 minutos sin tapa para que se mezclen los jugos y prueba de sal. Si la salsa está muy líquida, prolonga unos minutos la cocción."
    ],
    "freeze": "Congela la ternera fría en porciones con abundante salsa de pimiento. Aprovecha la salsa que quede en las paredes de la cazuela para cubrir los trozos superiores.",
    "finish": "Calienta la ración descongelada en una cazuela tapada 7–9 minutos a fuego medio. Gira los dados de ternera y remueve la salsa de pimiento desde el fondo hasta que la carne alcance 75 °C en el centro.",
    "side": "Un poco de ñame cocido aparte para acompañar la salsa."
  },
  {
    "id": 178,
    "name": "Maharage de judías rojas con coco",
    "origin": "Tanzania",
    "desc": "El coco suaviza la acidez del tomate. Las judías rojas se guisan con pimiento verde y cúrcuma hasta que la salsa queda cremosa.",
    "time": 35,
    "active": 12,
    "ingredients": [
      [
        960,
        "g",
        "alubias rojas cocidas y escurridas"
      ],
      [
        400,
        "ml",
        "preparado de coco (mitad coco, mitad agua)"
      ],
      [
        320,
        "g",
        "tomate"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        140,
        "g",
        "pimiento verde"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "cúrcuma molida"
      ],
      [
        280,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla y el tomate en dados pequeños. Retira las semillas del pimiento y pícalo fino. Machaca el ajo.",
      "Pon en la cazuela el caldo, la cebolla, el ajo, el pimiento y la cúrcuma. Tapa y deja cocer a fuego medio 8 minutos. Añade el tomate y cocina otros 8 minutos para que se deshaga.",
      "Aplasta con un tenedor una pequeña parte de las judías y añádelas al caldo junto con las enteras. Agita bien la leche de coco y viértela lentamente mientras remueves la salsa.",
      "Deja que el guiso burbujee muy suavemente 8–10 minutos con la tapa entreabierta. Mueve la cazuela con vaivenes para que la salsa se adhiera a las judías y ajusta la sal."
    ],
    "freeze": "Mezcla bien el caldo con el coco antes de repartir las porciones. Congela las judías ya frías con suficiente salsa para que queden cubiertas al descongelar.",
    "finish": "Pon la ración descongelada a fuego medio-bajo 6–8 minutos en un cazo. Si el coco se ha separado, remueve la salsa con una cuchara sin aplastar las judías. Comprueba que el centro llegue a 75 °C.",
    "side": "Un trozo de ugali, una masa de harina de maíz cocida en agua."
  },
  {
    "id": 179,
    "name": "Kedjenou de pollo y repollo",
    "origin": "Costa de Marfil",
    "desc": "El pollo se guisa tapado con repollo, zanahoria, tomate y jengibre. Al mover la cazuela, el jugo de las verduras baña la carne.",
    "time": 55,
    "active": 15,
    "ingredients": [
      [
        760,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        400,
        "g",
        "repollo limpio"
      ],
      [
        240,
        "g",
        "zanahoria"
      ],
      [
        400,
        "g",
        "tomate"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        16,
        "g",
        "jengibre fresco"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        0.5,
        "cdita",
        "cayena molida"
      ],
      [
        180,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta el repollo en tiras, la zanahoria en rodajas finas y los tomates en dados. Pica la cebolla y ralla el ajo y el jengibre. Trocea el pollo en piezas de unos 4 cm.",
      "Cubre el fondo de una cazuela gruesa con el tomate, la cebolla y el caldo. Reparte por encima el pollo, el ajo, el jengibre, el tomillo, el laurel y la cayena. Termina con la zanahoria y el repollo.",
      "Tapa y calienta a fuego medio hasta que empiece a salir vapor. Baja el fuego y cocina 30–35 minutos. Sin levantar la tapa, mueve la cazuela con cuidado por las asas cada pocos minutos para que el jugo circule.",
      "Destapa y comprueba que el pollo alcance 75 °C en el centro y que la zanahoria esté tierna. Retira el laurel y mezcla las verduras con la carne. Si han soltado mucho líquido, reduce sin tapa 5 minutos. Prueba de sal."
    ],
    "freeze": "Congela el pollo frío entre capas de repollo cocido, con todos los jugos de tomate y jengibre. Asegúrate de repartir el fondo de la cazuela entre todas las raciones.",
    "finish": "Pon la ración descongelada en una cazuela tapada 7–9 minutos a fuego medio. Separa las hojas a mitad de tiempo para que el vapor llegue al pollo y comprueba que su centro alcance 75 °C.",
    "side": "Un poco de attiéké, sémola de yuca fermentada, preparado según el envase."
  },
  {
    "id": 180,
    "name": "Bredie de ternera y calabaza",
    "origin": "Sudáfrica",
    "desc": "La calabaza se añade en dos momentos para que una parte se funda en el caldo y otra conserve su forma. La canela y el clavo dan calidez al guiso.",
    "time": 130,
    "active": 20,
    "ingredients": [
      [
        720,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        800,
        "g",
        "calabaza pelada"
      ],
      [
        240,
        "g",
        "cebolla"
      ],
      [
        320,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        16,
        "g",
        "jengibre fresco"
      ],
      [
        1,
        "cdita",
        "canela molida"
      ],
      [
        0.25,
        "cdita",
        "clavo molido"
      ],
      [
        1,
        "cdita",
        "cilantro molido"
      ],
      [
        20,
        "ml",
        "vinagre de manzana"
      ],
      [
        680,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta el morcillo en dados de 3 cm, pica la cebolla y ralla el jengibre. Ponlos en una cazuela con la canela, el clavo, el cilantro molido y el caldo. Lleva a ebullición y retira la espuma.",
      "Tapa y deja cocer a fuego bajo 80–95 minutos, añadiendo un poco de agua caliente si la carne deja de estar cubierta. Ralla un tercio de la calabaza y corta el resto en dados de 2,5 cm.",
      "Cuando el morcillo se deje atravesar con un tenedor, agrega el tomate con su jugo y la calabaza rallada. Cocina 8 minutos a fuego medio y aplasta la calabaza contra el borde de la cazuela para ligar la salsa.",
      "Incorpora los dados de calabaza y tapa. Deja hervir suavemente 12–16 minutos, hasta que estén tiernos pero enteros. Apaga y mezcla con el vinagre de manzana para equilibrar el dulzor. Prueba de sal."
    ],
    "freeze": "Congela las raciones frías con el morcillo en el fondo y los dados de calabaza encima. Deja la salsa holgada para que la gelatina de la carne pueda espesarla en frío.",
    "finish": "Calienta la ración descongelada en una cazuela tapada 7–9 minutos a fuego medio. Deja que la salsa se funda antes de mover los dados de calabaza. Comprueba que el centro de la carne alcance 75 °C.",
    "side": "Unas cucharadas de polenta cremosa cocida en agua."
  },
  {
    "id": 181,
    "name": "Tinga de pollo al chipotle",
    "desc": "Cebolla en tiras, pechuga deshebrada y una salsa de tomate asado con el ahumado del chipotle y un toque de orégano.",
    "time": 45,
    "active": 18,
    "ingredients": [
      [
        720,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        650,
        "g",
        "tomate"
      ],
      [
        380,
        "g",
        "cebolla"
      ],
      [
        30,
        "g",
        "chile chipotle en adobo"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        600,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        15,
        "ml",
        "vinagre de manzana"
      ]
    ],
    "steps": [
      "Corta la pechuga en filetes de 2 cm y cuécelos con el laurel en el caldo a hervor suave 10–14 minutos. Cuando la pechuga alcance 75 °C en el centro, pásala a un plato limpio. Sepárala en hebras con dos tenedores y reserva el caldo de cocción.",
      "Mientras se cuece el pollo, parte los tomates por la mitad y ásalos bajo el grill del horno 8–10 minutos, con la piel arriba, hasta que se tueste a puntos. Tritúralos con el chipotle, el ajo y la mitad del caldo sin laurel.",
      "Corta la cebolla en tiras largas y ponla en una cazuela con el caldo restante. Tapa y deja hervir suavemente 8 minutos. Añade el tomate, el orégano y el vinagre y cocina destapado 8 minutos.",
      "Mezcla la pechuga con la cebolla y la salsa y guisa 3 minutos más. Deja suficiente jugo para que las hebras queden impregnadas. Ajusta la sal."
    ],
    "freeze": "Reparte las tiras de cebolla entre las hebras y cubre la superficie con tomate para proteger las puntas del pollo.",
    "finish": "Calienta la ración descongelada en un cazo tapado 5–7 minutos a fuego medio-bajo. Separa las hebras con una espátula. Destapa al final si prefieres un relleno más compacto. Comprueba que el centro alcance 75 °C.",
    "side": "Unas tortillas de maíz calientes convierten la tinga en tacos.",
    "origin": "México"
  },
  {
    "id": 182,
    "name": "Pozole rojo de cerdo",
    "desc": "El maíz pozolero se empapa de caldo rojo de guajillo y chile ancho. La paleta queda tan tierna que se puede separar con la cuchara.",
    "time": 115,
    "active": 20,
    "ingredients": [
      [
        760,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        640,
        "g",
        "maíz pozolero cocido y escurrido"
      ],
      [
        22,
        "g",
        "chile guajillo seco"
      ],
      [
        14,
        "g",
        "chile ancho seco"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        1200,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta el cerdo en dados de 3 cm. Cúbrelos en una olla con el caldo, el laurel, la mitad de la cebolla y la mitad del ajo. Lleva a ebullición, baja el fuego, tapa y cocina 60–75 minutos.",
      "Abre los chiles secos y desecha tallos y semillas. Cúbrelos con agua muy caliente, déjalos ablandar 15 minutos y escúrrelos. Tritura los chiles con el resto de la cebolla y el ajo y parte del caldo caliente de la olla. Pasa el puré por un colador.",
      "Retira el laurel y tritura la cebolla y el ajo cocidos con la salsa roja. Vierte la mezcla en la olla y añade el maíz ya cocido y enjuagado y el orégano.",
      "Cuece con la tapa entreabierta 18–22 minutos para que el maíz absorba el sabor. Comprueba que la carne esté tierna y alcance 75 °C en el centro. Si aún ofrece resistencia, alarga la cocción. Ajusta la sal y deja el pozole caldoso."
    ],
    "freeze": "Divide primero el maíz y la paleta y vierte el caldo por encima. Deja espacio libre en los recipientes para que el líquido se expanda.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Remueve desde el fondo para repartir el maíz y aligera con agua si ha absorbido mucho caldo. Comprueba que el centro alcance 75 °C.",
    "side": "Unos rábanos en rodajas, aparte, contrastan con el caldo de chiles.",
    "origin": "México"
  },
  {
    "id": 183,
    "name": "Cochinita pibil ligera",
    "desc": "El achiote tiñe la paleta de rojo anaranjado. La naranja, la lima y el vinagre dan acidez a esta versión en cazuela.",
    "time": 135,
    "active": 20,
    "ingredients": [
      [
        840,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        280,
        "ml",
        "zumo de naranja"
      ],
      [
        2,
        "ud",
        "lima"
      ],
      [
        25,
        "ml",
        "vinagre de manzana"
      ],
      [
        3,
        "cdita",
        "achiote molido"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        0.25,
        "cdita",
        "clavo molido"
      ],
      [
        250,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Ralla el ajo y exprime la lima. Tritura el ajo con el zumo de lima y naranja, el achiote, el vinagre, el orégano, el comino y el clavo hasta que el adobo quede uniforme.",
      "Corta la cebolla en aros y extiéndela en el fondo de la cazuela. Corta la paleta en trozos de 5 cm, colócala encima y vierte el adobo y el caldo.",
      "Lleva a ebullición y guisa con tapa a fuego muy bajo 95–115 minutos. Gira la carne cada media hora y mantén el fondo húmedo. Cuando supere los 75 °C en el centro y se deshaga con el tenedor, sácala a una fuente.",
      "Deshilacha la paleta. Aplasta los aros de cebolla contra la pared de la cazuela y devuelve las hebras al jugo de achiote. Cuece destapado 5 minutos y ajusta la sal."
    ],
    "freeze": "Impregna bien las hebras con el adobo de cítricos y congela en capas finas para que no queden zonas secas.",
    "finish": "Calienta la ración descongelada en un cazo tapado 5–7 minutos a fuego medio-bajo. Remueve a media cocción y añade agua si los azúcares de la naranja empiezan a pegarse. Comprueba que el centro alcance 75 °C.",
    "side": "Puedes servir la cochinita en tortillas de maíz con cebolla morada encurtida.",
    "origin": "México"
  },
  {
    "id": 184,
    "name": "Pollo en pipián verde",
    "desc": "Las pipas de calabaza tostadas espesan la salsa de tomatillo y cilantro. Un poco de jalapeño da picante al fondo.",
    "time": 40,
    "active": 18,
    "ingredients": [
      [
        700,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        500,
        "g",
        "tomatillo verde mexicano"
      ],
      [
        90,
        "g",
        "pipas de calabaza peladas para tostar"
      ],
      [
        16,
        "g",
        "chile jalapeño fresco"
      ],
      [
        40,
        "g",
        "cilantro fresco"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        0.5,
        "cdita",
        "comino molido"
      ]
    ],
    "steps": [
      "Retira las envolturas de los tomatillos, lávalos bien y córtalos por la mitad. Retira las semillas del jalapeño y córtalo en trozos. Ponlo en la cazuela con los tomatillos, la cebolla en cuartos, el ajo y el caldo. Cuece tapado 10 minutos.",
      "Reserva parte del caldo. Tritura las verduras con las pipas, el comino y el cilantro lavado hasta que la salsa esté lisa. Ajusta la consistencia con el caldo reservado.",
      "Corta la pechuga en dados de 3 cm e incorpórala a la salsa verde. Cocina tapado a fuego bajo 12–16 minutos desde el primer hervor. Remueve desde el fondo para que las pipas no se agarren.",
      "Comprueba que el centro del trozo de pollo más grueso alcance 75 °C. Si la salsa espesa mucho, añade un poco de agua caliente. Prueba de sal y apaga el fuego."
    ],
    "freeze": "Deja el pipián algo fluido porque las pipas molidas absorben líquido en frío. Cubre cada dado con la salsa verde.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio-bajo. Añade unas gotas de agua y mezcla con suavidad hasta que la salsa de semillas recupere su textura. Comprueba que el centro alcance 75 °C.",
    "side": "Puedes acompañarlo con maíz cocido desgranado.",
    "origin": "México"
  },
  {
    "id": 185,
    "name": "Birria de ternera deshebrada",
    "desc": "El guajillo, el chile ancho y una pizca de clavo perfuman el consomé. La aguja se deshilacha y vuelve a su propio caldo.",
    "time": 175,
    "active": 22,
    "ingredients": [
      [
        820,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        22,
        "g",
        "chile guajillo seco"
      ],
      [
        20,
        "g",
        "chile ancho seco"
      ],
      [
        14,
        "g",
        "ajo"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        320,
        "g",
        "tomate"
      ],
      [
        35,
        "ml",
        "vinagre de manzana"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        0.25,
        "cdita",
        "canela molida"
      ],
      [
        0.25,
        "cdita",
        "clavo molido"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        850,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Abre los chiles secos y desecha tallos y semillas. Cúbrelos con agua muy caliente, déjalos ablandar 15 minutos y escúrrelos. Tritúralos con el tomate troceado, la cebolla, el ajo, el vinagre, el comino, el orégano, la canela y el clavo. Usa parte del caldo para facilitar el triturado.",
      "Cuela el adobo en una cazuela. Añade el caldo restante, el laurel y la ternera en trozos de 5 cm. Lleva a ebullición y baja el fuego hasta que apenas burbujee.",
      "Tapa y guisa 125–145 minutos. Gira la ternera de vez en cuando y añade agua si deja de estar cubierta. Cuando la carne supere los 75 °C y se separe con facilidad, retírala a una fuente limpia.",
      "Desecha el laurel. Deshebra la carne con dos tenedores y devuélvela al consomé rojo. Deja hervir suavemente 5 minutos y prueba de sal."
    ],
    "freeze": "Reparte el consomé en recipientes profundos sin llenarlos hasta el borde. Sumerge las hebras para que la carne no pierda jugo.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Deshaz con una cuchara el bloque de consomé gelificado y mezcla las hebras con el caldo caliente. Comprueba que el centro alcance 75 °C.",
    "side": "Unas tortillas de maíz tostadas sirven para mojar en el consomé.",
    "origin": "México"
  },
  {
    "id": 186,
    "name": "Cerdo en chile colorado",
    "desc": "El chile guajillo aporta un rojo intenso a la salsa de ajo y comino. Los dados de paleta se guisan despacio hasta quedar tiernos.",
    "time": 110,
    "active": 20,
    "ingredients": [
      [
        800,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        38,
        "g",
        "chile guajillo seco"
      ],
      [
        14,
        "g",
        "chile ancho seco"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        14,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        680,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ],
      [
        15,
        "ml",
        "vinagre de manzana"
      ]
    ],
    "steps": [
      "Abre los chiles secos y desecha tallos y semillas. Cúbrelos con agua muy caliente, déjalos ablandar 15 minutos y escúrrelos. Pica la cebolla y cuécela con el ajo y el caldo en una cazuela tapada durante 12 minutos.",
      "Tritura la cebolla y el caldo con los chiles, el comino, el orégano y el vinagre. Pasa por un colador fino para retirar las pieles y vuelve a calentar la salsa en la cazuela.",
      "Incorpora la paleta en dados de 3 cm. Recupera el hervor y cocina con tapa a fuego suave 65–80 minutos. Gira los dados a media cocción y añade agua caliente si la salsa se reduce demasiado.",
      "Comprueba que la carne esté tierna y alcance 75 °C en el centro. Si aún ofrece resistencia, alarga la cocción. Destapa 5 minutos para que la salsa se adhiera a los dados, pero conserva jugo suficiente para cubrirlos. Ajusta la sal."
    ],
    "freeze": "Remueve la salsa de chile antes de repartirla. Vierte parte en el fondo del táper y termina cubriendo toda la carne.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Gira los dados a mitad de tiempo y remueve la base para que el puré de chiles no se pegue. Comprueba que el centro alcance 75 °C.",
    "side": "El boniato cocido al vapor compensa el picante del guajillo.",
    "origin": "México"
  },
  {
    "id": 187,
    "name": "Pepián de pollo",
    "desc": "Semillas tostadas, tomate asado y chiles secos dan al recado guatemalteco su textura espesa. El pollo se cocina dentro de la salsa.",
    "time": 55,
    "active": 25,
    "ingredients": [
      [
        700,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        480,
        "g",
        "tomate"
      ],
      [
        180,
        "g",
        "tomatillo verde mexicano"
      ],
      [
        50,
        "g",
        "pipas de calabaza peladas para tostar"
      ],
      [
        24,
        "g",
        "sésamo tostado"
      ],
      [
        14,
        "g",
        "chile guajillo seco"
      ],
      [
        10,
        "g",
        "chile ancho seco"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        0.25,
        "cdita",
        "canela molida"
      ],
      [
        35,
        "g",
        "tortillas de maíz"
      ],
      [
        550,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Abre los chiles secos y desecha tallos y semillas. Cúbrelos con agua muy caliente, déjalos ablandar 15 minutos y escúrrelos. Retira las envolturas de los tomatillos, lávalos bien y córtalos por la mitad.",
      "Pon bajo el grill los tomatillos, los tomates y la cebolla troceados junto con las tortillas. Retira las tortillas cuando estén crujientes, tras 2–3 minutos. Deja las verduras 8–10 minutos en total hasta que se tuesten por los bordes.",
      "Tritura las verduras con el ajo, la canela, los chiles, las tortillas troceadas, las pipas y el sésamo. Añade poco a poco el caldo hasta obtener una salsa lisa.",
      "Pon la salsa en una cazuela con el pollo en trozos de 3 cm. Tapa y cuece a fuego bajo 12–16 minutos desde que burbujee. Remueve a menudo y añade agua caliente si el recado se espesa demasiado. Comprueba que el centro del trozo de pollo más grueso alcance 75 °C. Ajusta la sal."
    ],
    "freeze": "Las semillas y la tortilla siguen espesando la salsa. Déjala más ligera que en el plato y cubre el pollo sin compactarlo.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio-bajo. Remueve desde el fondo con un chorrito de agua para recuperar la textura cremosa del recado. Comprueba que el centro alcance 75 °C.",
    "side": "Unas judías verdes cocidas al vapor quedan bien con el sabor tostado de las semillas.",
    "origin": "Guatemala"
  },
  {
    "id": 188,
    "name": "Jocón de pollo y tomatillo",
    "desc": "La salsa de tomatillo, cebolleta y cilantro queda verde y ligeramente ácida. La tortilla de maíz le aporta cuerpo.",
    "time": 50,
    "active": 18,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        520,
        "g",
        "tomatillo verde mexicano"
      ],
      [
        180,
        "g",
        "pimiento verde"
      ],
      [
        140,
        "g",
        "cebolleta"
      ],
      [
        60,
        "g",
        "cilantro fresco"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        50,
        "g",
        "tortillas de maíz"
      ],
      [
        600,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Retira las envolturas de los tomatillos, lávalos bien y córtalos por la mitad. Retira las semillas del pimiento. Corta la parte blanca de la cebolleta y reserva la verde.",
      "Pon los contramuslos enteros en una cazuela con el caldo, el ajo, los tomatillos, el pimiento y la parte blanca de la cebolleta. Tapa y cuece a fuego suave 25–30 minutos desde el primer hervor. Comprueba que el centro del trozo de pollo más grueso alcance 75 °C.",
      "Pasa el pollo a un plato limpio. Empapa la tortilla troceada en el caldo 3 minutos y tritúrala con las verduras, el caldo, la parte verde de la cebolleta y el cilantro lavado.",
      "Trocea el pollo y devuélvelo a la cazuela con la salsa verde. Cocina a fuego bajo 5–7 minutos, removiendo para que la tortilla no se pegue. Prueba de sal."
    ],
    "freeze": "Mezcla el pollo con la salsa recién hecha y reparte enseguida en recipientes bajos. Deja los trozos sumergidos para proteger las fibras.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio-bajo. Si el caldo y la tortilla se han separado, mezcla con una cuchara para que vuelvan a ligarse. Comprueba que el centro alcance 75 °C.",
    "side": "Prueba con plátano macho maduro asado aparte.",
    "origin": "Guatemala"
  },
  {
    "id": 189,
    "name": "Sopa negra de frijoles",
    "desc": "Parte de los frijoles negros se tritura para espesar el caldo. El pimiento dulce y el cilantro dan frescor a cada cucharada.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        960,
        "g",
        "alubias negras cocidas y escurridas"
      ],
      [
        160,
        "g",
        "pimiento rojo"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        35,
        "g",
        "cilantro fresco"
      ],
      [
        0.5,
        "cdita",
        "orégano seco"
      ],
      [
        850,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ],
      [
        1,
        "ud",
        "lima"
      ]
    ],
    "steps": [
      "Si partes de alubias negras secas, remójalas 12–16 horas y cuécelas en agua nueva siguiendo el envase hasta que estén tiernas. Pesa la cantidad de la receta ya cocida y escurrida. El tiempo indicado no incluye esta preparación.",
      "Pica la cebolla, el ajo y el pimiento sin semillas. Lava el cilantro y separa los tallos de las hojas. Cuece los tallos picados con la cebolla, el pimiento y el ajo en un tercio del caldo durante 10 minutos con tapa.",
      "Tritura la mitad de los frijoles con el resto del caldo hasta obtener una crema fluida. Viértela en la olla y remueve para incorporar las verduras.",
      "Añade los frijoles enteros y el orégano. Cocina con un hervor suave 10–12 minutos, removiendo desde el fondo. Si quieres una sopa más ligera, añade agua caliente.",
      "Pica las hojas de cilantro, exprime la lima y añade ambos ingredientes al apagar el fuego. Prueba la sopa y ajusta la sal."
    ],
    "freeze": "Remueve antes de llenar cada táper para repartir tanto los frijoles como la crema. Deja espacio libre para la expansión del caldo.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio-bajo. Añade un chorrito de agua si hace falta y raspa con suavidad el fondo para disolver los grumos de frijol. Comprueba que el centro alcance 75 °C.",
    "side": "Como extra, puedes acompañarla con huevo duro recién hecho y bien cuajado.",
    "origin": "Costa Rica"
  },
  {
    "id": 190,
    "name": "Ternera guisada con chayote",
    "desc": "El chayote se añade al final para que sus dados se mantengan enteros. El caldo de tomate y comino recoge los jugos de la carne.",
    "time": 140,
    "active": 20,
    "ingredients": [
      [
        800,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        480,
        "g",
        "chayote pelado y sin semilla"
      ],
      [
        400,
        "g",
        "tomate triturado"
      ],
      [
        160,
        "g",
        "pimiento rojo"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        20,
        "g",
        "cilantro fresco"
      ],
      [
        550,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla, el ajo y el pimiento. Ponlos con el tomate triturado, el comino y el caldo en una cazuela. Tapa y cuece a fuego suave 10 minutos a partir del hervor.",
      "Corta la ternera en dados de 3 cm y sumérgelos en la salsa. Cuando vuelva a hervir, tapa y guisa a fuego muy bajo 85–100 minutos. Remueve de vez en cuando y añade agua caliente si empieza a secarse el fondo.",
      "Corta el chayote pelado y sin semilla en dados de 2,5 cm. Cuando la ternera empiece a ceder al pincharla, añade el chayote y cocina 18–22 minutos más con la tapa entreabierta.",
      "Comprueba que la carne esté tierna y alcance 75 °C en el centro. Si aún ofrece resistencia, alarga la cocción. Comprueba que el chayote esté tierno y mantenga la forma. Incorpora el cilantro picado, deja hervir 1 minuto y ajusta la sal."
    ],
    "freeze": "Guarda el chayote en recipientes rígidos, cubierto con la salsa de tomate. Evita aplastar los dados, que se ablandan algo al descongelarse.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Mueve la cazuela por las asas y destapa al final si el chayote ha soltado agua. Comprueba que el centro alcance 75 °C.",
    "side": "Un poco de yuca bien cocida combina con la salsa de comino.",
    "origin": "Honduras"
  },
  {
    "id": 191,
    "name": "Ropa vieja de ternera",
    "desc": "Hebras largas de ternera, pimientos de dos colores y un fondo de tomate con comino, orégano y aceitunas verdes.",
    "time": 160,
    "active": 25,
    "ingredients": [
      [
        820,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        650,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ],
      [
        240,
        "g",
        "cebolla"
      ],
      [
        200,
        "g",
        "pimiento rojo"
      ],
      [
        160,
        "g",
        "pimiento verde"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        450,
        "g",
        "tomate triturado"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        80,
        "g",
        "aceitunas verdes sin hueso escurridas"
      ],
      [
        15,
        "ml",
        "vinagre de manzana"
      ]
    ],
    "steps": [
      "Corta el morcillo a favor de la fibra en trozos de unos 6 cm. Ponlos en una olla con el caldo, el laurel y la mitad de la cebolla. Tapa y deja hervir suavemente 110–130 minutos. Añade agua caliente si hace falta para cubrir la carne.",
      "Cuando la carne supere los 75 °C en el centro y se deshaga con facilidad, sácala y deshébrala con dos tenedores. Retira el laurel y tritura la cebolla con el caldo.",
      "Corta el resto de la cebolla y los pimientos en tiras finas. Cuécelos en el caldo con el ajo picado, el tomate, el comino y el orégano 15 minutos a fuego medio, sin tapar.",
      "Incorpora la carne, las aceitunas en rodajas y el vinagre. Mezcla y guisa 8 minutos más hasta que la salsa se adhiera a las hebras. Prueba antes de salar."
    ],
    "freeze": "Entrelaza las tiras de pimiento con las hebras de ternera para repartir el jugo. Congela en una capa fina con salsa por encima.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio-bajo. Separa las hebras a medida que se calientan y reparte la salsa entre ellas. Comprueba que el centro alcance 75 °C.",
    "side": "Para una comida más abundante puedes añadir frijoles negros cocidos aparte.",
    "origin": "Cuba"
  },
  {
    "id": 192,
    "name": "Fricasé de pollo con aceitunas",
    "desc": "El pollo se guisa en tomate y cítricos. Las aceitunas y las alcaparras equilibran el dulzor del pimiento rojo.",
    "time": 55,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        420,
        "g",
        "tomate triturado"
      ],
      [
        120,
        "ml",
        "zumo de naranja"
      ],
      [
        35,
        "ml",
        "zumo de limón"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        200,
        "g",
        "pimiento rojo"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        72,
        "g",
        "aceitunas verdes sin hueso escurridas"
      ],
      [
        20,
        "g",
        "alcaparras escurridas"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        220,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Tritura la cebolla, el ajo y la mitad del pimiento con el caldo, el zumo de naranja y el de limón. Corta el resto del pimiento en tiras.",
      "Vierte la mezcla en una cazuela con el tomate, el laurel y el orégano. Añade las tiras de pimiento y deja hervir suavemente 8 minutos.",
      "Incorpora los contramuslos en trozos de 4 cm. Cuando vuelva a hervir, tapa y cocina a fuego suave 23–26 minutos. Gira la carne a media cocción y añade agua caliente si se reduce demasiado la salsa.",
      "Incorpora las aceitunas enteras y las alcaparras escurridas. Cuece otros 6–8 minutos con la tapa entreabierta. Comprueba que el centro del trozo de pollo más grueso alcance 75 °C. Retira el laurel y prueba antes de salar."
    ],
    "freeze": "Distribuye las aceitunas y alcaparras entre las raciones para que ninguna quede demasiado salada. Cubre el pollo con la salsa de tomate.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Gira los trozos de pollo y remueve los jugos de cítricos que hayan quedado en el fondo. Comprueba que el centro alcance 75 °C.",
    "side": "Una mazorca cocida al vapor aporta un toque dulce al fricasé.",
    "origin": "Cuba"
  },
  {
    "id": 193,
    "name": "Habichuelas con calabaza",
    "desc": "La calabaza se deshace en el caldo de habichuelas rojas y lo vuelve cremoso. El cilantro se cuece con el ajo y el orégano.",
    "time": 40,
    "active": 12,
    "ingredients": [
      [
        920,
        "g",
        "alubias rojas cocidas y escurridas"
      ],
      [
        520,
        "g",
        "calabaza pelada"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "pimiento verde"
      ],
      [
        35,
        "g",
        "tomate concentrado"
      ],
      [
        30,
        "g",
        "cilantro fresco"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        650,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la mitad de la calabaza en láminas finas y la otra mitad en dados de 2 cm. Pica el pimiento, la cebolla, el ajo y los tallos del cilantro.",
      "Disuelve el tomate concentrado en el caldo. Añade las verduras picadas, las láminas de calabaza y el orégano. Tapa y cuece a fuego medio 12 minutos desde el primer hervor.",
      "Aplasta la calabaza blanda contra la pared de la olla. Echa los dados de calabaza y las habichuelas escurridas. Guisa a fuego suave 14–18 minutos, hasta que los dados estén tiernos.",
      "Mezcla las hojas de cilantro picadas y ajusta la sal. Si el caldo aún está ligero, tritura una pequeña parte del guiso y devuélvela a la olla."
    ],
    "freeze": "Reserva un poco de caldo de calabaza para cubrir cada ración. Deja los dados enteros sobre las habichuelas para que no se aplasten.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Si las habichuelas han absorbido el caldo, agrega un poco de agua. Mueve la cazuela con suavidad. Comprueba que el centro alcance 75 °C.",
    "side": "Un poco de plátano macho asado funciona bien con el caldo de cilantro.",
    "origin": "República Dominicana"
  },
  {
    "id": 194,
    "name": "Pollo guisado con pimientos",
    "desc": "Los pimientos se usan en dos texturas. Una parte se tritura con ajo y cilantro y la otra se cocina en tiras con el pollo.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        240,
        "g",
        "pimiento rojo"
      ],
      [
        200,
        "g",
        "pimiento verde"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        30,
        "g",
        "cilantro fresco"
      ],
      [
        350,
        "g",
        "tomate triturado"
      ],
      [
        1,
        "cdita",
        "achiote molido"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        60,
        "g",
        "aceitunas verdes sin hueso escurridas"
      ],
      [
        300,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Retira las semillas de los pimientos y corta la mitad de cada color en tiras. Tritura el resto con el ajo, el cilantro lavado, la cebolla y parte del caldo.",
      "Vierte la mezcla en la cazuela con el tomate, el orégano, el achiote y el caldo restante. Tapa y cocina 8 minutos a fuego medio-bajo.",
      "Incorpora los contramuslos en trozos de 4 cm. Cuando vuelva a hervir, tapa y cocina a fuego suave 18–20 minutos. Gira la carne a media cocción y añade agua caliente si se reduce demasiado la salsa.",
      "Añade las tiras de pimiento y las aceitunas escurridas. Guisa 10–12 minutos más, hasta que la salsa cubra la cuchara. Comprueba que el centro del trozo de pollo más grueso alcance 75 °C. Ajusta la sal."
    ],
    "freeze": "Reparte las tiras de pimiento sobre los dados de pollo y cubre con la salsa de achiote para mantener la carne jugosa.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Levanta la salsa desde el fondo y baña los trozos de pollo sin romper las tiras de pimiento. Comprueba que el centro alcance 75 °C.",
    "side": "Puedes añadir maíz dulce cocido como acompañamiento.",
    "origin": "Puerto Rico"
  },
  {
    "id": 195,
    "name": "Cerdo con mojo de naranja",
    "desc": "La naranja y la lima se mezclan con ajo machacado y orégano. El cerdo se cocina con ese mojo y abundante cebolla en aros.",
    "time": 100,
    "active": 15,
    "ingredients": [
      [
        820,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        300,
        "ml",
        "zumo de naranja"
      ],
      [
        2,
        "ud",
        "lima"
      ],
      [
        24,
        "g",
        "ajo"
      ],
      [
        350,
        "g",
        "cebolla"
      ],
      [
        1.5,
        "cdita",
        "orégano seco"
      ],
      [
        0.5,
        "cdita",
        "comino molido"
      ],
      [
        350,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Machaca el ajo con el orégano y el comino en un mortero. Exprime las limas y mezcla el zumo con el de naranja y el ajo machacado.",
      "Corta la cebolla en aros y extiéndelos en el fondo de la cazuela. Añade el caldo y el mojo y lleva a ebullición.",
      "Incorpora la paleta en dados de 3 cm. Recupera el hervor y cocina con tapa a fuego suave 70–85 minutos. Gira los dados a media cocción y añade agua caliente si la salsa se reduce demasiado.",
      "Comprueba que la carne esté tierna y alcance 75 °C en el centro. Si aún ofrece resistencia, alarga la cocción. Retira la mitad de la cebolla, tritúrala con parte del caldo y viértela de nuevo en el guiso. Cocina 3 minutos más y prueba de sal."
    ],
    "freeze": "Distribuye el mojo entre los dados y coloca los aros de cebolla encima. Evita reducir demasiado el jugo para que conserve su acidez suave.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Remueve con una espátula para ligar la cebolla triturada con los jugos de la carne. Comprueba que el centro alcance 75 °C.",
    "side": "La yuca bien cocida combina con el mojo de naranja y ajo.",
    "origin": "Cuba"
  },
  {
    "id": 196,
    "name": "Curry de pollo jamaicano",
    "desc": "Jengibre, tomillo y pimienta de Jamaica perfuman el curry. La zanahoria aporta dulzor al caldo de especias.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        320,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "cebolleta"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        24,
        "g",
        "jengibre fresco"
      ],
      [
        4,
        "cdita",
        "curry en polvo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        1,
        "cdita",
        "pimienta de Jamaica molida"
      ],
      [
        0.25,
        "cdita",
        "cayena molida"
      ],
      [
        550,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "ud",
        "lima"
      ]
    ],
    "steps": [
      "Pica la cebolleta y el ajo y ralla el jengibre. Pela la zanahoria, ralla un tercio y corta el resto en rodajas gruesas.",
      "Disuelve el curry, la cayena, el tomillo y la pimienta de Jamaica en el caldo frío. Agrega la cebolleta, el ajo, el jengibre y la zanahoria rallada. Tapa y deja hervir suavemente 8 minutos.",
      "Corta los contramuslos en dados de 4 cm. Añádelos junto con las rodajas de zanahoria y cocina con la tapa entreabierta 28–32 minutos a fuego bajo.",
      "Comprueba que el centro del trozo de pollo más grueso alcance 75 °C. Aplasta parte de la zanahoria para ligar la salsa. Incorpora el zumo de lima al apagar el fuego y prueba de sal."
    ],
    "freeze": "Mezcla bien el fondo de curry antes de repartir para que las especias no queden concentradas en el último táper. Sumerge las rodajas de zanahoria.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Remueve desde el fondo y gira las piezas para que la zanahoria rallada se integre en el caldo. Comprueba que el centro alcance 75 °C.",
    "side": "Un poco de boniato cocido al vapor compensa el picante.",
    "origin": "Jamaica"
  },
  {
    "id": 197,
    "name": "Ternera a la pimienta de Jamaica",
    "desc": "La pimienta de Jamaica aporta notas de clavo y canela. El caldo oscuro se liga con cebolla, zanahoria y tomate concentrado.",
    "time": 145,
    "active": 20,
    "ingredients": [
      [
        780,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        180,
        "g",
        "cebolleta"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        280,
        "g",
        "zanahoria"
      ],
      [
        35,
        "g",
        "tomate concentrado"
      ],
      [
        1.5,
        "cdita",
        "pimienta de Jamaica molida"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        15,
        "g",
        "jengibre fresco"
      ],
      [
        120,
        "ml",
        "vino tinto seco"
      ],
      [
        600,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y la cebolleta, ralla el jengibre y machaca el ajo. Ponlos en la cazuela con el vino y deja hervir sin tapa 6 minutos a fuego medio.",
      "Mezcla el caldo con el tomate concentrado, el tomillo y la pimienta de Jamaica. Vierte la mezcla sobre la cebolla y lleva a ebullición.",
      "Corta la ternera en dados de 3 cm y sumérgelos en la salsa. Cuando vuelva a hervir, tapa y guisa a fuego muy bajo 90–105 minutos. Remueve de vez en cuando y añade agua caliente si empieza a secarse el fondo.",
      "Cuando el morcillo empiece a ablandarse, añade la zanahoria pelada en rodajas de 1,5 cm. Tapa y guisa 20–25 minutos más. Comprueba que la carne esté tierna y alcance 75 °C en el centro. Si aún ofrece resistencia, alarga la cocción. Machaca parte de la zanahoria para dar cuerpo al jugo y ajusta la sal."
    ],
    "freeze": "Guarda las rodajas de zanahoria entre los dados de morcillo. La salsa se gelatiniza en frío, así que deja abundante jugo en cada táper.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Espera a que la gelatina del morcillo se funda antes de añadir agua y gira los trozos más gruesos. Comprueba que el centro alcance 75 °C.",
    "side": "Una rebanada de pan de maíz recoge bien la salsa especiada.",
    "origin": "Jamaica"
  },
  {
    "id": 198,
    "name": "Pollo haitiano en salsa roja",
    "desc": "El adobo haitiano de hierbas, ajo y lima da carácter a esta salsa de tomate y pimiento rojo con un toque de clavo.",
    "time": 55,
    "active": 20,
    "ingredients": [
      [
        800,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        260,
        "g",
        "pimiento rojo"
      ],
      [
        140,
        "g",
        "cebolleta"
      ],
      [
        30,
        "g",
        "perejil fresco"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        2,
        "ud",
        "lima"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        0.25,
        "cdita",
        "clavo molido"
      ],
      [
        0.25,
        "cdita",
        "cayena molida"
      ],
      [
        55,
        "g",
        "tomate concentrado"
      ],
      [
        300,
        "g",
        "tomate triturado"
      ],
      [
        320,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Exprime las limas. Tritura la mitad del pimiento con la cebolleta, el ajo, el perejil lavado, el tomillo, el clavo, la cayena y el zumo de lima. Corta el pimiento restante en tiras.",
      "Disuelve el concentrado de tomate en el caldo. Añade el tomate triturado y el adobo de hierbas. Cocina destapado a fuego medio 10 minutos, removiendo para mezclar los sabores.",
      "Incorpora los contramuslos en trozos de 4 cm. Cuando vuelva a hervir, tapa y cocina a fuego suave 20–22 minutos. Gira la carne a media cocción y añade agua caliente si se reduce demasiado la salsa.",
      "Incorpora las tiras de pimiento rojo y guisa 10–12 minutos más sin tapar. Comprueba que el centro del trozo de pollo más grueso alcance 75 °C. Retira del fuego cuando la salsa cubra ligeramente el pollo y rectifica de sal."
    ],
    "freeze": "Alterna el pimiento y el pollo en el recipiente. Baña la superficie con la salsa de hierbas para que no sobresalgan puntas de carne.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Si la salsa de tomate se ha concentrado, añade agua poco a poco mientras giras las piezas. Comprueba que el centro alcance 75 °C.",
    "side": "Un plátano macho horneado hasta que esté tierno acompaña bien la salsa ácida.",
    "origin": "Haití"
  },
  {
    "id": 199,
    "name": "Gandules guisados con coco",
    "desc": "Los gandules verdes absorben el caldo de coco, cilantro y orégano. Una porción triturada da al guiso una textura aterciopelada.",
    "time": 35,
    "active": 12,
    "ingredients": [
      [
        960,
        "g",
        "gandules verdes cocidos y escurridos"
      ],
      [
        400,
        "ml",
        "preparado de coco (mitad coco, mitad agua)"
      ],
      [
        150,
        "g",
        "pimiento verde"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        25,
        "g",
        "cilantro fresco"
      ],
      [
        30,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        350,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla, el ajo, el pimiento sin semillas y los tallos de cilantro. Ponlos en una cazuela con el caldo, el orégano y el tomate concentrado y cuece con tapa 10 minutos.",
      "Agita la leche de coco y tritura la mitad con un cuarto de los gandules escurridos. Añade los gandules enteros a la cazuela y guisa 8 minutos a fuego medio.",
      "Vierte la crema de gandules y el resto de la leche de coco. Baja el fuego y cocina a hervor suave 6–8 minutos. Remueve a menudo para que la crema no se pegue.",
      "Incorpora las hojas de cilantro picadas. Si el caldo queda muy espeso, aligéralo con agua caliente y prueba antes de salar."
    ],
    "freeze": "Mezcla la crema de coco y los gandules antes de cada reparto. Guarda el guiso en recipientes bajos, dejando hueco libre sobre el caldo.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio-bajo. Si el coco aparece separado, mezcla el caldo con suavidad hasta que vuelva a quedar uniforme. Comprueba que el centro alcance 75 °C.",
    "side": "Puedes acompañar con una arepa de maíz caliente.",
    "origin": "República Dominicana"
  },
  {
    "id": 200,
    "name": "Channa con calabaza",
    "desc": "Los garbanzos se guisan con calabaza, curry, comino y cebolleta. Parte de la calabaza se funde y envuelve el grano.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        880,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        560,
        "g",
        "calabaza pelada"
      ],
      [
        160,
        "g",
        "cebolleta"
      ],
      [
        14,
        "g",
        "ajo"
      ],
      [
        16,
        "g",
        "jengibre fresco"
      ],
      [
        3,
        "cdita",
        "curry en polvo"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        0.25,
        "cdita",
        "cayena molida"
      ],
      [
        20,
        "g",
        "cilantro fresco"
      ],
      [
        600,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolleta, el ajo y los tallos del cilantro. Ralla el jengibre. Corta una mitad de la calabaza en dados pequeños y la otra en trozos de 2,5 cm.",
      "Diluye el curry, el comino y la cayena en el caldo. Añade los aromáticos picados, el jengibre y los dados pequeños de calabaza. Cuece tapado 12 minutos a fuego medio desde que hierva.",
      "Aplasta la calabaza blanda con la cuchara. Añade los garbanzos escurridos y los trozos grandes de calabaza. Guisa a fuego suave 15–18 minutos con la tapa entreabierta.",
      "Comprueba que la calabaza esté tierna. Agrega las hojas de cilantro picadas y ajusta la sal. Si hace falta más cuerpo, machaca parte de los garbanzos en el caldo."
    ],
    "freeze": "Deja los trozos grandes en la parte superior de cada recipiente. Reparte el caldo de curry sin presionar la calabaza.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Mueve la cazuela en círculos. Añade agua si los garbanzos han absorbido toda la salsa. Comprueba que el centro alcance 75 °C.",
    "side": "Una porción de pan plano tipo roti sirve para recoger los garbanzos.",
    "origin": "Trinidad y Tobago"
  },
  {
    "id": 201,
    "name": "Feijoada ligera de cerdo",
    "desc": "El cerdo se cuece con laurel y pimentón ahumado. Los frijoles negros se añaden en dos tandas para dar cuerpo al caldo.",
    "time": 105,
    "active": 15,
    "ingredients": [
      [
        600,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        800,
        "g",
        "alubias negras cocidas y escurridas"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        2,
        "ud",
        "hoja de laurel"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        100,
        "ml",
        "zumo de naranja"
      ],
      [
        700,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Si partes de alubias negras secas, remójalas 12–16 horas y cuécelas en agua nueva siguiendo el envase hasta que estén tiernas. Pesa la cantidad de la receta ya cocida y escurrida. El tiempo indicado no incluye esta preparación.",
      "Pica la cebolla y el ajo. Ponlos en la cazuela con el caldo, el pimentón ahumado, el laurel y el zumo de naranja. Lleva a ebullición.",
      "Incorpora la paleta en dados de 3 cm. Recupera el hervor y cocina con tapa a fuego suave 60–70 minutos. Gira los dados a media cocción y añade agua caliente si la salsa se reduce demasiado.",
      "Cuando el cerdo empiece a ceder al pincharlo, saca parte del caldo y tritúralo con un cuarto de los frijoles negros. Devuelve la crema a la cazuela con el resto de los frijoles enteros.",
      "Guisa a fuego bajo 15–18 minutos, removiendo desde el fondo. Comprueba que la carne esté tierna y alcance 75 °C en el centro. Si aún ofrece resistencia, alarga la cocción. Retira el laurel y ajusta la sal."
    ],
    "freeze": "Vierte la crema de frijoles entre los dados de cerdo. Si al enfriarse apenas se mueve, añade un poco de agua antes de congelar.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Remueve con una espátula para ligar el caldo de frijoles y gira los trozos de cerdo. Comprueba que el centro alcance 75 °C.",
    "side": "Unas rodajas de naranja fresca al lado del plato contrastan con el sabor ahumado.",
    "origin": "Brasil"
  },
  {
    "id": 202,
    "name": "Guiso de lentejas con ternera",
    "desc": "La carne y el pimiento se guisan en tomate con pimentón ahumado. Las lentejas entran al final para conservar el grano.",
    "time": 130,
    "active": 20,
    "ingredients": [
      [
        550,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        700,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        240,
        "g",
        "zanahoria"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        200,
        "g",
        "pimiento rojo"
      ],
      [
        350,
        "g",
        "tomate triturado"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        650,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla, el ajo y el pimiento sin semillas. Ponlos en una olla con el tomate, el caldo, el laurel y el pimentón ahumado. Lleva a ebullición y cuece 8 minutos con tapa.",
      "Corta la ternera en dados de 3 cm y sumérgelos en la salsa. Cuando vuelva a hervir, tapa y guisa a fuego muy bajo 80–95 minutos. Remueve de vez en cuando y añade agua caliente si empieza a secarse el fondo.",
      "Cuando la carne empiece a estar tierna, añade la zanahoria en dados de 1,5 cm. Cocina 12 minutos más. Incorpora las lentejas escurridas y mantén un hervor suave 10–12 minutos.",
      "Comprueba que la carne esté tierna y alcance 75 °C en el centro. Si aún ofrece resistencia, alarga la cocción. Retira el laurel y aplasta parte de las lentejas contra la olla para dar cuerpo al caldo. Prueba de sal."
    ],
    "freeze": "Guarda el guiso con más caldo del que pondrías en el plato. Las lentejas seguirán absorbiéndolo mientras se enfrían.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Añade un poco de agua y mezcla con movimientos amplios para no romper las lentejas. Comprueba que el centro alcance 75 °C.",
    "side": "Una rebanada de pan rústico tostado combina con el pimentón.",
    "origin": "Argentina"
  },
  {
    "id": 203,
    "name": "Seco de res al cilantro",
    "desc": "El cilantro triturado y el ají amarillo dan color y aroma a la salsa. Los guisantes y la zanahoria se guisan en los jugos de la ternera.",
    "time": 145,
    "active": 22,
    "ingredients": [
      [
        760,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        90,
        "g",
        "cilantro fresco"
      ],
      [
        220,
        "g",
        "cebolla morada"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        40,
        "g",
        "ají amarillo en puré al natural"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        260,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "guisantes congelados"
      ],
      [
        200,
        "ml",
        "cerveza rubia"
      ],
      [
        500,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Lava el cilantro y tritura las hojas y los tallos finos con parte del caldo. Pica la cebolla y el ajo y cuécelos en una cazuela con la cerveza, el comino y el ají amarillo durante 8 minutos sin tapar.",
      "Vierte el resto del caldo y el cilantro triturado. Lleva a ebullición. Corta la ternera en dados de 3 cm y sumérgelos en la salsa. Cuando vuelva a hervir, tapa y guisa a fuego muy bajo 90–105 minutos. Remueve de vez en cuando y añade agua caliente si empieza a secarse el fondo.",
      "Cuando la carne se ablande, incorpora la zanahoria pelada en rodajas gruesas y cocina 15 minutos. Agrega los guisantes sin descongelarlos y cuécelos el tiempo del envase desde el nuevo hervor.",
      "Comprueba que la carne esté tierna y alcance 75 °C en el centro. Si aún ofrece resistencia, alarga la cocción. Si la salsa aún está muy ligera, aplasta algunas rodajas de zanahoria y mézclalas con el caldo de cilantro. Rectifica de sal."
    ],
    "freeze": "Cubre la carne con la salsa verde y reparte los guisantes al final para que no se aplasten en el fondo.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Remueve la salsa de cilantro con suavidad y gira los dados de ternera a mitad de tiempo. Comprueba que el centro alcance 75 °C.",
    "side": "Unos frijoles blancos cocidos aparte son una buena base para la salsa.",
    "origin": "Perú"
  },
  {
    "id": 204,
    "name": "Ají amarillo de pollo sin lácteos",
    "desc": "Pechuga en hebras y una salsa amarilla de pan, caldo y nueces. El ají aporta un picante suave y un aroma afrutado.",
    "time": 40,
    "active": 18,
    "ingredients": [
      [
        700,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        85,
        "g",
        "ají amarillo en puré al natural"
      ],
      [
        200,
        "g",
        "cebolla morada"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        60,
        "g",
        "nueces peladas"
      ],
      [
        95,
        "g",
        "miga de pan sin lácteos"
      ],
      [
        0.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        850,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la pechuga en filetes de 2 cm y cuécelos en el caldo a fuego suave 10–14 minutos. Cuando la pechuga alcance 75 °C en el centro, pásala a un plato limpio. Sepárala en hebras con dos tenedores y reserva el caldo de cocción.",
      "Remoja la miga de pan en parte del caldo durante 5 minutos. Pica la cebolla y el ajo y cuécelos con el resto del caldo, el ají y la cúrcuma 10–12 minutos con tapa.",
      "Tritura la miga remojada y su caldo con las nueces y las verduras cocidas. Vierte la salsa de nuevo en la olla y deja que burbujee suavemente 3 minutos, removiendo desde el fondo.",
      "Incorpora las hebras de pechuga y calienta 3 minutos más. Si la salsa está demasiado espesa, aligérala con agua caliente. Prueba de sal."
    ],
    "freeze": "La miga absorbe caldo incluso en frío. Deja una salsa fluida que cubra bien las hebras y extiende el guiso en una capa fina.",
    "finish": "Calienta la ración descongelada en un cazo tapado 5–7 minutos a fuego medio-bajo. Añade un chorrito de agua y remueve con frecuencia para disolver los grumos de pan y nuez sin que se peguen. Comprueba que el centro alcance 75 °C.",
    "side": "Como extra, puedes servir unas aceitunas negras escurridas al lado.",
    "origin": "Perú"
  },
  {
    "id": 205,
    "name": "Pollo al maní",
    "desc": "El cacahuete molido espesa la salsa de ají y tomate. El pollo se cocina en esa crema con zanahoria, ajo y comino.",
    "time": 50,
    "active": 18,
    "ingredients": [
      [
        720,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        96,
        "g",
        "cacahuetes tostados sin sal"
      ],
      [
        220,
        "g",
        "zanahoria"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        30,
        "g",
        "ají panca en puré al natural"
      ],
      [
        240,
        "g",
        "tomate triturado"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        600,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Tritura los cacahuetes tostados con la mitad del caldo hasta obtener una crema fina. Pica la cebolla y el ajo y corta la zanahoria en bastones cortos.",
      "Pon la cebolla, el ajo y la zanahoria en la cazuela con el caldo restante, el ají panca, el comino y el tomate. Cuece a fuego medio con tapa 12 minutos desde que hierva.",
      "Vierte la crema de cacahuete, mezcla bien y deja hervir suavemente 5 minutos, removiendo para que el maní no se adhiera al fondo.",
      "Añade la pechuga en dados de 3 cm y cocina con la tapa entreabierta 12–16 minutos a fuego bajo. Comprueba que el centro del trozo de pollo más grueso alcance 75 °C. Ajusta la sal y deja la salsa fluida."
    ],
    "freeze": "Remueve bien el maní antes de cubrir cada ración. Deja los bastones de zanahoria enteros para que conserven algo de mordida.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio-bajo. Mezcla la salsa con un poco de agua al principio y remueve desde el fondo hasta que recupere su textura. Comprueba que el centro alcance 75 °C.",
    "side": "Un poco de quinoa cocida aparte absorbe la salsa de maní.",
    "origin": "Bolivia"
  },
  {
    "id": 206,
    "name": "Frijoles con plátano verde",
    "desc": "El plátano macho verde se ralla en parte para espesar el caldo. El resto queda en dados junto a los frijoles rojos y el tomate.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        880,
        "g",
        "alubias rojas cocidas y escurridas"
      ],
      [
        340,
        "g",
        "plátano macho verde pelado"
      ],
      [
        360,
        "g",
        "tomate"
      ],
      [
        160,
        "g",
        "cebolleta"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        160,
        "g",
        "zanahoria"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        20,
        "g",
        "cilantro fresco"
      ],
      [
        700,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica el tomate, la cebolleta, el ajo y los tallos de cilantro. Cuécelos tapados con el comino y un tercio del caldo 10 minutos a fuego medio.",
      "Ralla la mitad del plátano verde pelado y corta el resto en dados de 1,5 cm. Ralla la zanahoria. Añade todo a la olla con el resto del caldo y cocina a hervor suave 15 minutos, removiendo con frecuencia.",
      "Agrega los frijoles escurridos. Cocina 10–15 minutos más con la tapa entreabierta, hasta que el plátano esté tierno y haya espesado el caldo.",
      "Incorpora las hojas de cilantro picadas y ajusta la sal. Si el caldo está muy espeso, vierte un poco de agua caliente y mezcla suavemente."
    ],
    "freeze": "Deja el caldo algo suelto porque el almidón del plátano lo espesará. Reparte los dados enteros en recipientes rígidos.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Añade agua al inicio y usa una espátula para levantar el plátano rallado del fondo sin aplastar los frijoles. Comprueba que el centro alcance 75 °C.",
    "side": "Una arepa de maíz tostada va bien con el caldo espeso.",
    "origin": "Colombia"
  },
  {
    "id": 207,
    "name": "Asado negro de ternera",
    "desc": "El redondo se cuece entero en un fondo de panela, vino y pimiento. La carne se corta en lonchas y se baña en la salsa oscura.",
    "time": 160,
    "active": 25,
    "ingredients": [
      [
        800,
        "g",
        "ternera magra sin grasa visible"
      ],
      [
        45,
        "g",
        "panela rallada"
      ],
      [
        260,
        "ml",
        "vino tinto seco"
      ],
      [
        300,
        "g",
        "cebolla"
      ],
      [
        200,
        "g",
        "pimiento rojo"
      ],
      [
        220,
        "g",
        "tomate triturado"
      ],
      [
        14,
        "g",
        "ajo"
      ],
      [
        20,
        "ml",
        "vinagre de manzana"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        500,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Tritura la cebolla, el pimiento, el ajo, el tomate y el vinagre con el caldo. Vierte el vino y la panela en una cazuela estrecha. Hierve sin tapar 8–10 minutos a fuego medio, removiendo hasta que la mezcla esté oscura y algo almibarada.",
      "Incorpora las verduras trituradas y el laurel y remueve bien. Introduce el filete de ternera entero. Añade agua caliente si hace falta para que la salsa cubra al menos dos tercios de la pieza.",
      "Tapa y guisa a fuego muy bajo 110–135 minutos. Gira la carne cada media hora y comprueba que el centro alcance 75 °C. Cuando el cuchillo entre sin resistencia, retira la carne y déjala reposar 8 minutos.",
      "Retira el laurel y tritura la salsa hasta que quede lisa. Si está líquida, deja hervir sin tapa mientras reposa la carne. Corta el filete de ternera en lonchas finas a contrapelo y devuélvelas a la salsa 2 minutos. Ajusta la sal."
    ],
    "freeze": "Intercala salsa de panela entre las lonchas y cúbrelas por completo. Así podrás separarlas al calentar sin que se rompan.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio-bajo. Separa las lonchas cuando la salsa se afloje. Vigila el fondo y añade unas gotas de agua para que la panela no se pegue. Comprueba que el centro alcance 75 °C.",
    "side": "El plátano maduro asado acompaña muy bien la salsa oscura.",
    "origin": "Venezuela"
  },
  {
    "id": 208,
    "name": "Porotos granados con maíz",
    "desc": "Una versión con alubias blancas, maíz dulce y calabaza. Parte del maíz se tritura para darle al guiso la textura de una mazamorra.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        800,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        460,
        "g",
        "maíz dulce cocido y escurrido"
      ],
      [
        500,
        "g",
        "calabaza pelada"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        25,
        "g",
        "albahaca fresca"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        550,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la calabaza en dados de 2 cm. Pica la cebolla y el ajo y ponlos con el pimentón y la mitad del caldo en una cazuela. Cuece tapado 8 minutos desde el primer hervor.",
      "Añade la calabaza y guisa 10 minutos a fuego suave. Mientras tanto, tritura dos tercios del maíz con el resto del caldo y la mitad de la albahaca lavada.",
      "Vierte la mezcla en la olla junto con las alubias escurridas y los granos enteros de maíz. Cocina a fuego bajo 10–12 minutos, removiendo desde el fondo para que el maíz no se agarre.",
      "Cuando la calabaza esté tierna, incorpora la albahaca restante picada. Prueba de sal y apaga el fuego mientras el guiso todavía esté cremoso y fluido."
    ],
    "freeze": "La crema de maíz se espesa al enfriarse. Reparte el guiso sin aplastar las alubias y deja una capa de crema por encima.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Remueve desde el fondo con un poco de agua para que la mazamorra recupere su textura sin romper la calabaza. Comprueba que el centro alcance 75 °C.",
    "side": "Una tostada de pan rústico aporta un contraste crujiente.",
    "origin": "Chile"
  },
  {
    "id": 209,
    "name": "Locro de maíz blanco y ternera",
    "desc": "El maíz blanco, las alubias y la calabaza forman un caldo espeso con pimentón. El morcillo aporta una textura melosa.",
    "time": 150,
    "active": 22,
    "ingredients": [
      [
        580,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        500,
        "g",
        "maíz pozolero cocido y escurrido"
      ],
      [
        360,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        600,
        "g",
        "calabaza pelada"
      ],
      [
        160,
        "g",
        "cebolleta"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        0.25,
        "cdita",
        "cayena molida"
      ],
      [
        850,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Pica la cebolleta y el ajo. Ralla la mitad de la calabaza y corta el resto en dados de 2 cm. Mezcla el caldo con el pimentón, el comino y la cayena y añade la cebolleta, el ajo y la calabaza rallada.",
      "Lleva la mezcla a ebullición. Corta la ternera en dados de 3 cm y sumérgelos en la salsa. Cuando vuelva a hervir, tapa y guisa a fuego muy bajo 95–110 minutos. Remueve de vez en cuando y añade agua caliente si empieza a secarse el fondo.",
      "Cuando el morcillo empiece a estar tierno, añade los dados de calabaza y el maíz blanco ya cocido. Guisa 12 minutos y agrega las alubias escurridas.",
      "Cocina 10–15 minutos más a fuego bajo, removiendo desde el fondo. Comprueba que la carne esté tierna y alcance 75 °C en el centro. Si aún ofrece resistencia, alarga la cocción. Aplasta parte de la calabaza con la cuchara para ligar el locro y ajusta la sal."
    ],
    "freeze": "Reserva un poco del caldo antes de repartir los sólidos. Viértelo encima al final para compensar el líquido que absorben el maíz y las alubias.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Incorpora un poco de agua y remueve a menudo para que la calabaza no se pegue al fondo. Gira los dados más gruesos. Comprueba que el centro alcance 75 °C.",
    "side": "El locro ya lleva maíz y alubias. Si quieres un extra, prueba con unas tiras de pimiento asado.",
    "origin": "Argentina"
  },
  {
    "id": 210,
    "name": "Seco de pollo a la cerveza",
    "desc": "La naranjilla aporta acidez a la salsa de cerveza, tomate y achiote. Los contramuslos se guisan enteros con cilantro y comino.",
    "time": 60,
    "active": 15,
    "ingredients": [
      [
        840,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        300,
        "ml",
        "cerveza rubia"
      ],
      [
        120,
        "g",
        "pulpa de naranjilla sin azúcar"
      ],
      [
        450,
        "g",
        "tomate"
      ],
      [
        200,
        "g",
        "cebolla morada"
      ],
      [
        140,
        "g",
        "pimiento verde"
      ],
      [
        40,
        "g",
        "cilantro fresco"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1.5,
        "cdita",
        "achiote molido"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        0.5,
        "cdita",
        "orégano seco"
      ]
    ],
    "steps": [
      "Trocea los tomates, la cebolla y el pimiento sin semillas. Tritúralos con la pulpa de naranjilla, el ajo, el cilantro lavado, el achiote, el comino y el orégano.",
      "Vierte la mezcla en una cazuela ancha y agrega la cerveza poco a poco para controlar la espuma. Deja hervir sin tapa 10 minutos a fuego medio.",
      "Introduce los contramuslos enteros y báñalos con la salsa. Tapa y deja cocer a fuego suave 30–35 minutos, girando la carne a mitad de tiempo. Comprueba que el centro del trozo de pollo más grueso alcance 75 °C.",
      "Destapa y cocina 5–8 minutos más para concentrar el jugo, sin dejar que se seque. Prueba de sal y reparte la salsa sobre el pollo."
    ],
    "freeze": "Deja los contramuslos enteros en recipientes ajustados a su tamaño para que la salsa de naranjilla cubra la superficie y los bordes.",
    "finish": "Calienta la ración descongelada en un cazo tapado 8–10 minutos a fuego medio-bajo. Gira los contramuslos a media cocción y vierte sobre ellos la salsa caliente para calentar la parte más gruesa. Comprueba que el centro alcance 75 °C.",
    "side": "Unos trozos de maduro asado contrastan con la acidez de la naranjilla.",
    "origin": "Ecuador"
  },
  {
    "id": 211,
    "name": "Stifado de ternera con cebollitas",
    "desc": "Las cebollitas perla se cuecen enteras en una salsa de vino tinto y tomate. Su dulzor equilibra el toque ácido del vinagre.",
    "time": 120,
    "active": 16,
    "ingredients": [
      [
        800,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        480,
        "g",
        "cebollitas perla peladas"
      ],
      [
        400,
        "g",
        "tomate triturado"
      ],
      [
        36,
        "g",
        "tomate concentrado"
      ],
      [
        200,
        "ml",
        "vino tinto seco"
      ],
      [
        16,
        "ml",
        "vinagre de Jerez"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        400,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta la ternera en dados de 3 cm y aplasta los ajos pelados. Revisa las cebollitas y deja intacta la base para que no se deshagan durante la cocción.",
      "Pon el vino, el vinagre, el laurel y el ajo en la cazuela. Deja hervir destapado 5 minutos. Disuelve el tomate concentrado en el caldo y añádelo junto con el tomate triturado y el orégano.",
      "Introduce la ternera y, al recuperar el hervor, baja el fuego y tapa. Cocina 70–80 minutos, hasta que la carne empiece a ceder al pincharla. Si el nivel baja demasiado, añade un poco de agua caliente.",
      "Incorpora las cebollitas enteras y deja cocer a fuego suave 25–30 minutos con la tapa entreabierta. Mueve la cazuela por las asas. Cuando la carne y las cebollitas estén tiernas, retira el laurel y ajusta la sal."
    ],
    "freeze": "Congela el estofado con las cebollitas encajadas entre la carne y cubiertas con la salsa. Así conservan mejor las capas al descongelarse.",
    "finish": "Calienta la ración descongelada en una cazuela tapada 7–9 minutos a fuego medio. Gira los dados con una cuchara sin presionar las cebollitas y comprueba que el centro de la carne alcance 75 °C.",
    "side": "Un trozo de pan de pueblo tostado para mojar en la salsa.",
    "origin": "Grecia"
  },
  {
    "id": 212,
    "name": "Chakhokhbili de pollo y tomate",
    "desc": "El pollo se guisa en el jugo de los tomates maduros y la cebolla. El cilantro, la albahaca y el ajo se añaden en dos tiempos.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        840,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        900,
        "g",
        "tomate"
      ],
      [
        360,
        "g",
        "cebolla"
      ],
      [
        20,
        "g",
        "ajo"
      ],
      [
        28,
        "g",
        "cilantro fresco"
      ],
      [
        16,
        "g",
        "albahaca fresca"
      ],
      [
        120,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla en plumas y los tomates en dados, conservando el jugo. Pica el ajo. Lava las hierbas y pica por separado los tallos tiernos de cilantro y las hojas. Trocea el pollo en piezas de unos 4 cm.",
      "Pon la cebolla, los tallos, la mitad del ajo y el caldo en una cazuela ancha. Tapa y deja hervir suavemente 8 minutos. Añade los tomates y su jugo y cocina 6 minutos más.",
      "Aplasta parte del tomate con el dorso de una cuchara. Sumerge los trozos de pollo y cocina con la tapa entreabierta a fuego medio-bajo 20–22 minutos. Gira las piezas a mitad de cocción.",
      "Incorpora el ajo restante y deja hervir 2 minutos. Comprueba que el pollo alcance 75 °C en el centro. Apaga el fuego, mezcla las hojas picadas de cilantro y albahaca y ajusta la sal."
    ],
    "freeze": "Congela el pollo con todas las hierbas incorporadas. Deja las tiras de cebolla encima de la carne y reparte el jugo de tomate entre las piezas.",
    "finish": "Calienta la ración descongelada a fuego medio en un cazo tapado 6–8 minutos. Remueve la salsa para mezclar el tomate con su jugo y comprueba que el centro del pollo alcance 75 °C.",
    "side": "Un poco de polenta cremosa combina con el tomate y las hierbas.",
    "origin": "Georgia"
  },
  {
    "id": 213,
    "name": "Lobio de alubias rojas y nueces",
    "desc": "Parte de las alubias se machaca con nueces y ajo. El cilantro, el eneldo y el vinagre de manzana aligeran la crema rojiza.",
    "time": 35,
    "active": 14,
    "ingredients": [
      [
        1000,
        "g",
        "alubias rojas cocidas y escurridas"
      ],
      [
        80,
        "g",
        "nueces peladas"
      ],
      [
        220,
        "g",
        "cebolla morada"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        24,
        "g",
        "cilantro fresco"
      ],
      [
        12,
        "g",
        "eneldo fresco"
      ],
      [
        24,
        "ml",
        "vinagre de manzana"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        560,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Enjuaga y escurre las alubias. Pica la cebolla, el ajo y las hierbas por separado. Muele las nueces hasta obtener una harina gruesa.",
      "Pon la cebolla, el laurel y la mitad del ajo en la cazuela con el caldo. Tapa y cuece a fuego medio 10 minutos. Incorpora las alubias y mantén un hervor suave 8 minutos.",
      "Retira el laurel. Pasa un tercio de las alubias a un cuenco con un poco del caldo. Aplástalas con el ajo restante y las nueces molidas. Devuelve la crema a la cazuela y mezcla con suavidad.",
      "Cuece a fuego bajo 5–7 minutos y remueve desde el fondo para que la nuez no se pegue. Añade el vinagre, el cilantro y el eneldo. Prueba de sal y retira del fuego mientras aún quede caldo suelto."
    ],
    "freeze": "La nuez y las alubias machacadas espesan al enfriarse. Congela el lobio completo con las hierbas y un poco de caldo visible entre las alubias enteras.",
    "finish": "Pon la ración descongelada en un cazo con un chorrito de agua y calienta 6–8 minutos a fuego medio-bajo. Mezcla la crema de nuez desde el fondo hasta que toda la ración alcance 75 °C.",
    "side": "Prueba con un trozo de pan de maíz templado.",
    "origin": "Georgia"
  },
  {
    "id": 214,
    "name": "Bigos de cerdo y setas",
    "desc": "El repollo fresco suaviza la acidez del chucrut. El magro de cerdo y los portobellos se cuecen lentamente en el caldo de las dos coles.",
    "time": 95,
    "active": 20,
    "ingredients": [
      [
        760,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        480,
        "g",
        "chucrut al natural escurrido"
      ],
      [
        400,
        "g",
        "repollo limpio"
      ],
      [
        360,
        "g",
        "champiñones portobello"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        32,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        600,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Escurre el chucrut y corta las hebras largas. Corta el repollo en tiras de 1 cm, la cebolla en juliana y los portobellos limpios en cuartos. Retira la grasa visible del cerdo y córtalo en dados de 3 cm.",
      "Disuelve el tomate concentrado en el caldo. Ponlo en la cazuela con la cebolla, el laurel y la carne. Cuando rompa a hervir, tapa y cocina a fuego bajo 35 minutos.",
      "Añade el repollo y las setas y cuece tapado 12 minutos para que pierdan volumen. Incorpora el chucrut, mezcla con el jugo del fondo y mantén un hervor suave otros 25–30 minutos.",
      "Comprueba que el cerdo ceda al tenedor y alcance 75 °C en el centro. Retira el laurel y prueba antes de salar, porque el chucrut ya sazona el guiso."
    ],
    "freeze": "Congela las dos coles con las setas y el cerdo. Cubre los dados con las tiras de repollo y vierte encima el caldo para que no queden puntas secas.",
    "finish": "Pasa la ración descongelada a una cazuela tapada y calienta 7–9 minutos a fuego medio. Separa las hebras de col para que el caldo rodee la carne y comprueba que el centro alcance 75 °C.",
    "side": "Una rebanada de pan de centeno acompaña la acidez del chucrut.",
    "origin": "Polonia"
  },
  {
    "id": 215,
    "name": "Fasole con pavo y zanahoria",
    "desc": "En esta versión del guiso rumano, el pimentón ahumado da sabor al caldo de alubias blancas, zanahoria y dados de pavo.",
    "time": 50,
    "active": 15,
    "ingredients": [
      [
        600,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        560,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        280,
        "g",
        "zanahoria"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        280,
        "g",
        "tomate triturado"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        12,
        "g",
        "eneldo fresco"
      ],
      [
        520,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Enjuaga y escurre las alubias blancas. Pica la cebolla y el ajo y corta la zanahoria en dados de 1 cm. Trocea el pavo en dados de unos 2 cm.",
      "Mezcla el pimentón con el caldo frío en la cazuela. Añade la cebolla, el ajo, el laurel y la zanahoria. Lleva a ebullición, tapa y cocina a fuego medio 8 minutos.",
      "Incorpora el tomate y el pavo y espera a que vuelva a hervir. Cuece a fuego suave con la tapa entreabierta 18 minutos. Aplasta una cuarta parte de las alubias con un poco de caldo caliente.",
      "Añade las alubias enteras y las machacadas y cocina 7–9 minutos más. Comprueba que el pavo alcance 75 °C en el centro, retira el laurel y mezcla el eneldo picado al apagar el fuego."
    ],
    "freeze": "Congela las alubias y los dados de pavo con todo el caldo de pimentón y el eneldo. Si la crema queda muy densa, incorpora un poco de agua antes de repartirla.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio. Mueve el recipiente por las asas para no romper las alubias y verifica que el centro del pavo alcance 75 °C.",
    "side": "Un poco de polenta de maíz recién hecha recoge el caldo ahumado.",
    "origin": "Rumanía"
  },
  {
    "id": 216,
    "name": "Ervilhas com frango",
    "desc": "Los guisantes ocupan el centro del plato junto con el pollo. La cebolla y el tomate maduro forman un caldo suave con perejil.",
    "time": 40,
    "active": 14,
    "ingredients": [
      [
        680,
        "g",
        "contramuslo de pollo sin piel ni hueso"
      ],
      [
        640,
        "g",
        "guisantes congelados"
      ],
      [
        500,
        "g",
        "tomate"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        20,
        "g",
        "perejil fresco"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        350,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Ralla los tomates y pica la cebolla y el ajo. Lava el perejil, pica los tallos tiernos y reserva las hojas. Corta el pollo en trozos regulares de 3 cm.",
      "Pon la cebolla, el ajo, los tallos y el laurel con el caldo en una cazuela. Tapa y cuece a fuego medio 7 minutos. Incorpora el tomate rallado y cocina 5 minutos más.",
      "Añade el pollo y deja hervir suavemente 14 minutos con la tapa entreabierta. Incorpora los guisantes directamente congelados y espera a que vuelva el hervor.",
      "Cuece 5–7 minutos más o el tiempo que indique el envase. Comprueba que el centro del pollo alcance 75 °C, retira el laurel e incorpora las hojas de perejil picadas. Ajusta la sal."
    ],
    "freeze": "Distribuye los guisantes entre los trozos de pollo y congela con el tomate y el perejil ya incorporados. Cubre los guisantes con caldo para que no se arruguen en la superficie.",
    "finish": "Calienta la ración descongelada a fuego medio 6–8 minutos con la cazuela tapada. Gira el pollo con una cuchara evitando aplastar los guisantes y verifica que el centro alcance 75 °C.",
    "side": "Una tostada de pan de masa madre para mojar en el tomate.",
    "origin": "Portugal"
  },
  {
    "id": 217,
    "name": "Ternera a la cerveza negra",
    "desc": "La cerveza negra da un fondo tostado al caldo de carne. El puerro se deshace en la salsa marrón y la zanahoria conserva su forma.",
    "time": 125,
    "active": 18,
    "ingredients": [
      [
        800,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        360,
        "g",
        "puerro limpio"
      ],
      [
        400,
        "g",
        "zanahoria"
      ],
      [
        300,
        "ml",
        "cerveza negra tipo stout"
      ],
      [
        36,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        550,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Lava bien el puerro entre las capas y córtalo en rodajas finas. Pela la zanahoria y corta una cuarta parte en dados pequeños y el resto en rodajas gruesas. Divide la ternera en dados de 3 cm.",
      "Vierte despacio la cerveza en una cazuela amplia y deja que hierva destapada 5 minutos. Añade el caldo, el puerro, la zanahoria en dados y el tomate concentrado. Tapa y cuece 10 minutos. Aparta del fuego y tritura hasta obtener una salsa lisa.",
      "Incorpora la ternera, el tomillo y el laurel. Al recuperar el hervor, baja el fuego y cocina tapado 70–80 minutos, removiendo desde el fondo. Si la carne sigue dura, prolonga la cocción antes de añadir la zanahoria.",
      "Añade las rodajas de zanahoria y cocina 20–25 minutos más, hasta que estén tiernas y la carne ceda al tenedor. Retira el laurel y ajusta la sal. Evita reducir en exceso la salsa para que no amargue."
    ],
    "freeze": "Congela los dados de ternera y la zanahoria con la salsa de puerro y cerveza. Mantén una capa de salsa sobre la carne para protegerla durante la congelación.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio. Añade un chorrito de agua para soltar el puerro triturado y comprueba que el centro de la ternera alcance 75 °C.",
    "side": "Un trozo de pan integral de soda combina con el sabor tostado de la cerveza.",
    "origin": "Irlanda"
  },
  {
    "id": 218,
    "name": "Caponata siciliana con alubias",
    "desc": "Esta caponata lleva alubias blancas y dados de berenjena con piel. El vinagre, la miel, las alcaparras y las aceitunas dan el toque agridulce.",
    "time": 45,
    "active": 18,
    "ingredients": [
      [
        760,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        680,
        "g",
        "berenjena"
      ],
      [
        480,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "apio"
      ],
      [
        100,
        "g",
        "aceitunas verdes sin hueso escurridas"
      ],
      [
        36,
        "g",
        "alcaparras en vinagre escurridas"
      ],
      [
        36,
        "ml",
        "vinagre de Jerez"
      ],
      [
        20,
        "g",
        "miel"
      ],
      [
        12,
        "g",
        "albahaca fresca"
      ],
      [
        240,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava la berenjena y córtala sin pelar en dados de 3 cm. Pica la cebolla, corta el apio en rodajas finas y parte las aceitunas por la mitad. Enjuaga y escurre las alubias.",
      "Cuece la cebolla y el apio en el caldo con la cazuela tapada 8 minutos. Añade el tomate con su jugo, mezcla y reparte la berenjena encima. Tapa y deja hervir suavemente 15–18 minutos, girando los dados a mitad de tiempo.",
      "Diluye la miel en el vinagre y añade la mezcla al guiso con las aceitunas y las alcaparras. Cuando la pulpa de la berenjena esté tierna, incorpora las alubias y cuece 6 minutos a fuego suave.",
      "Mueve la cazuela por las asas para que la salsa agridulce se reparta sin romper las alubias. Apaga el fuego e incorpora la albahaca troceada. Prueba antes de salar."
    ],
    "freeze": "Congela la caponata completa con su aliño agridulce. Reparte con una cuchara ancha en recipientes bajos y evita comprimir la berenjena para que la piel se mantenga unida a la pulpa.",
    "finish": "Calienta la ración descongelada a fuego medio 6–8 minutos en una cazuela tapada. Agita la cazuela suavemente para mezclar el jugo que suelte la berenjena. Verifica que el centro alcance 75 °C.",
    "side": "Unas rebanadas de pan tostado sirven de base para la caponata.",
    "origin": "Italia"
  },
  {
    "id": 219,
    "name": "Lentejas con salchicha de pollo",
    "desc": "Versión de las lentejas francesas con salchicha fresca de pollo. Se cuece entera y se corta después para que las rodajas conserven el jugo.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        760,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        520,
        "g",
        "salchicha fresca de pollo"
      ],
      [
        320,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "apio"
      ],
      [
        20,
        "g",
        "mostaza de Dijon"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        650,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el apio y corta las zanahorias peladas en rodajas de medio centímetro. Enjuaga y escurre las lentejas. Deja las salchichas enteras, sin pinchar la piel.",
      "Cuece la cebolla, el apio, la zanahoria, el laurel y el tomillo en el caldo 8 minutos con la cazuela tapada. Sumerge las salchichas y mantén un hervor suave 15–20 minutos. Gíralas a mitad de cocción.",
      "Comprueba que la salchicha más gruesa alcance 75 °C en el centro. Pasa las salchichas a una tabla limpia, déjalas reposar 2 minutos y córtalas en rodajas de 1,5 cm.",
      "Incorpora las lentejas y las rodajas de salchicha al caldo. Cuece 5–7 minutos a fuego bajo. Retira el laurel, disuelve la mostaza en un poco de caldo y vuelve a mezclarla con el guiso."
    ],
    "freeze": "Congela las lentejas con la mostaza ya disuelta. Reparte las rodajas de salchicha entre las lentejas y báñalas con el caldo para que los cortes no se sequen.",
    "finish": "Pasa la ración descongelada a un cazo con un poco de agua. Tapa y calienta 6–8 minutos a fuego medio. Separa las rodajas con una cuchara y comprueba que el centro de la salchicha alcance 75 °C.",
    "side": "Unos pepinillos en vinagre al lado contrastan con la mostaza.",
    "origin": "Francia"
  },
  {
    "id": 220,
    "name": "Pašticada rápida de ternera",
    "desc": "El redondo se corta en filetes antes de guisarlo. El vino tinto y las ciruelas pasas dan profundidad a la salsa de verduras trituradas.",
    "time": 80,
    "active": 20,
    "ingredients": [
      [
        760,
        "g",
        "filetes de ternera para plancha"
      ],
      [
        100,
        "g",
        "ciruelas pasas sin hueso"
      ],
      [
        240,
        "g",
        "zanahoria"
      ],
      [
        220,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "apio"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        200,
        "ml",
        "vino tinto seco"
      ],
      [
        24,
        "ml",
        "vinagre de Jerez"
      ],
      [
        32,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        450,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Usa filetes de redondo de cerca de 1 cm de grosor. Pica finos la cebolla, el apio y el ajo. Ralla la zanahoria y corta las ciruelas en trozos pequeños.",
      "Pon el vino y el vinagre en una cazuela ancha y deja hervir destapado 5 minutos. Añade el caldo, el laurel, el tomate concentrado, las verduras y las ciruelas. Cocina tapado 10 minutos.",
      "Introduce los filetes en la salsa, escalonados para que el caldo circule entre ellos. Tapa y cuece a fuego bajo 40–50 minutos, girándolos con pinzas a mitad de tiempo. Prolonga la cocción si aún ofrecen resistencia al tenedor.",
      "Retira los filetes y el laurel. Aparta la cazuela del fuego y tritura las verduras y las ciruelas con su jugo hasta obtener una salsa lisa. Devuelve los filetes y deja hervir suavemente 3 minutos para que se impregnen."
    ],
    "freeze": "Congela los filetes extendidos con una capa de salsa de ciruelas entre ellos. Cúbrelos por encima con el resto de la crema para que se separen bien al descongelar.",
    "finish": "Calienta la ración descongelada en una cazuela baja y tapada 7–9 minutos a fuego medio-bajo. Añade un poco de agua y desliza una espátula bajo los filetes para que la ciruela no se agarre. Verifica que el centro de la carne alcance 75 °C.",
    "side": "La polenta blanda recoge la salsa de vino y ciruelas.",
    "origin": "Croacia"
  },
  {
    "id": 221,
    "name": "Pastel de ternera y boniato",
    "desc": "Una capa de boniato asado con surcos dorados guarda el jugo de la ternera. La zanahoria en dados aporta un poco de mordida.",
    "time": 65,
    "active": 23,
    "ingredients": [
      [
        680,
        "g",
        "carne picada de ternera magra"
      ],
      [
        760,
        "g",
        "boniato pelado"
      ],
      [
        180,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        35,
        "g",
        "tomate concentrado"
      ],
      [
        220,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        12,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Calienta el horno a 210 °C. Trocea el boniato en dados de 2 cm y ásalo extendido sobre papel de horno durante 25–30 minutos, hasta que ceda al pincharlo.",
      "Mientras tanto, corta la zanahoria y la cebolla en dados pequeños. Cuécelas tapadas con el ajo picado, el tomillo y la mitad del caldo durante 9 minutos.",
      "Añade la ternera y deshaz los grumos con una espátula. Incorpora el concentrado y el resto del caldo. Cuece destapado unos 12 minutos, hasta tener una salsa que se pegue a la carne y la ternera llegue a 75 °C.",
      "Machaca el boniato con el limón. Extiende la carne en una fuente baja, cubre con el puré sin mezclar las capas y dibuja ondas con un tenedor.",
      "Hornea 12–15 minutos a 210 °C, hasta dorar las puntas y alcanzar 75 °C en el centro. Deja reposar 5 minutos antes de dividirlo."
    ],
    "freeze": "Corta cuadrados con una espátula plana y congélalos con la cobertura hacia arriba. Recoge la salsa del fondo y repártela bajo la carne.",
    "finish": "Pon la porción descongelada en una fuente apta para horno. Tápala y calienta a 180 °C unos 18–25 minutos. Destapa al final para secar los surcos y comprueba que supere los 75 °C en el centro.",
    "side": "El boniato ya aporta hidratos. Puedes acompañarlo con judías verdes al vapor.",
    "format": "Puré por encima"
  },
  {
    "id": 222,
    "name": "Pastel de pavo y coliflor",
    "desc": "El puré se seca en la cazuela para que mantenga el corte. Los guisantes quedan entre la carne de pavo y la coliflor gratinada.",
    "time": 55,
    "active": 23,
    "ingredients": [
      [
        640,
        "g",
        "carne picada de pavo"
      ],
      [
        900,
        "g",
        "coliflor limpia"
      ],
      [
        240,
        "g",
        "guisantes congelados"
      ],
      [
        160,
        "g",
        "puerro limpio"
      ],
      [
        160,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        16,
        "g",
        "mostaza de Dijon"
      ],
      [
        28,
        "g",
        "parmesano rallado"
      ],
      [
        0.25,
        "cdita",
        "nuez moscada molida"
      ]
    ],
    "steps": [
      "Corta la coliflor en ramilletes y el tallo en láminas. Cuece al vapor 15–18 minutos hasta que esté muy tierna. Calienta el horno a 210 °C.",
      "Corta el puerro en tiras y cuécelo tapado en el caldo 6 minutos. Añade el pavo y separa los trozos con la espátula. Cocina destapado 8 minutos.",
      "Incorpora los guisantes y la mostaza. Respeta el tiempo de cocción del envase y comprueba que el pavo llegue a 75 °C. Deja reducir hasta que apenas quede caldo libre.",
      "Tritura la coliflor escurrida con la nuez moscada. Remueve el puré a fuego suave 3–4 minutos hasta que espese. Mezcla con la mitad del parmesano.",
      "Coloca el relleno en una fuente, extiende encima el puré y espolvorea el queso restante. Hornea unos 15 minutos hasta que se dore y el corazón alcance 75 °C."
    ],
    "freeze": "Usa recipientes bajos y ajustados al tamaño de la porción para que la coliflor conserve la forma. Evita apoyar la tapa sobre el gratinado.",
    "finish": "Pasa la porción a una fuente de horno. Calienta a 180 °C unos 20–25 minutos tapada y termina con 2 minutos de gratinador. Comprueba los 75 °C en el centro de la carne.",
    "side": "Puedes servirlo con zanahorias asadas y un poco de tomillo.",
    "format": "Puré por encima"
  },
  {
    "id": 223,
    "name": "Pastel de pollo con calabaza",
    "desc": "La calabaza se asa para concentrar el sabor. El pollo deshilachado se mezcla con una salsa de puerro y mostaza que lo mantiene jugoso.",
    "time": 65,
    "active": 24,
    "ingredients": [
      [
        700,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        950,
        "g",
        "calabaza pelada"
      ],
      [
        320,
        "g",
        "puerro limpio"
      ],
      [
        380,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        24,
        "g",
        "mostaza a la antigua"
      ],
      [
        0.5,
        "cdita",
        "romero seco"
      ],
      [
        40,
        "g",
        "copos de avena finos"
      ],
      [
        16,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Calienta el horno a 210 °C y asa la calabaza en láminas de 2 cm sobre papel de horno con el romero, unos 30 minutos. Debe quedar blanda y sin agua en la superficie.",
      "Corta el puerro en rodajas y la pechuga en filetes gruesos. Ponlos con el caldo en una cazuela tapada y cocina a hervor suave unos 15–18 minutos, hasta que el pollo llegue a 75 °C en el centro.",
      "Retira el pollo y deshiláchalo con dos tenedores. Tritura el puerro con la mostaza y parte del caldo, añadiendo el resto poco a poco hasta ligar la salsa. Si queda muy líquida, redúcela unos minutos. Mezcla con la carne.",
      "Aplasta la calabaza con el limón y los copos de avena. Deja hidratar 5 minutos. Extiende el pollo en una fuente y cúbrelo con la calabaza.",
      "Marca la superficie con un tenedor y hornea 15–18 minutos a 200 °C, hasta que se doren los bordes y el centro registre 75 °C."
    ],
    "freeze": "Reparte con una cuchara ancha para que cada porción tenga pollo y puré. Guarda el jugo de puerro debajo del pollo y congela la ración entera ya fría.",
    "finish": "Coloca la ración descongelada en un plato y tapa con una cubierta ventilada. Calienta a 700 W en tandas de 90 segundos, gira el plato y comprueba que también el centro esté a 75 °C.",
    "side": "Acompaña el pastel con judías verdes al vapor y unas gotas de limón.",
    "format": "Puré por encima"
  },
  {
    "id": 224,
    "name": "Pastel de choclo y ternera",
    "desc": "Versión del pastel chileno con una cubierta de maíz dulce y albahaca. Las aceitunas negras dan un punto salado al relleno de carne y cebolla.",
    "time": 60,
    "active": 25,
    "ingredients": [
      [
        680,
        "g",
        "carne picada de ternera magra"
      ],
      [
        840,
        "g",
        "maíz dulce escurrido"
      ],
      [
        320,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        48,
        "g",
        "aceitunas negras sin hueso escurridas"
      ],
      [
        12,
        "g",
        "albahaca fresca"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        200,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ],
      [
        80,
        "ml",
        "agua"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Cuécelos tapados en el caldo con el comino y el pimentón durante 12 minutos, hasta que la cebolla esté tierna.",
      "Incorpora la ternera, sepárala con una espátula y cocina a fuego medio unos 10 minutos. Deja reducir hasta que quede melosa y alcance 75 °C. Agrega las aceitunas en rodajas.",
      "Precalienta el horno a 210 °C. Tritura el maíz escurrido con la albahaca lavada y el agua, a pulsos cortos para dejar algunos trocitos.",
      "Cocina el maíz en un cazo a fuego suave 5–7 minutos, removiendo hasta que al pasar la cuchara se vea el fondo. Reparte el relleno en una fuente y tápalo con esta pasta.",
      "Hornea 18–22 minutos hasta que el maíz tenga manchas doradas y el centro esté a 75 °C. Espera 5 minutos antes de cortar."
    ],
    "freeze": "Enfría en porciones bajas sin aplastar la capa de choclo. Congela cada porción con las aceitunas y la carne bajo el maíz.",
    "finish": "Calienta tapado a 180 °C unos 20 minutos en una fuente de horno. Destapa 4 minutos para recuperar el dorado y prolonga el calor si hace falta hasta 75 °C en el centro.",
    "side": "El maíz ya hace de guarnición. Prueba unas tiras de pimiento asado al lado.",
    "format": "Puré por encima"
  },
  {
    "id": 225,
    "name": "Pastel de pavo con setas y alubias",
    "desc": "La cubierta de alubias blancas se tritura con ajo cocido. Los portobellos sueltan su jugo en el relleno de pavo y tomillo.",
    "time": 50,
    "active": 21,
    "ingredients": [
      [
        540,
        "g",
        "pechuga de pavo picada"
      ],
      [
        480,
        "g",
        "champiñones portobello"
      ],
      [
        640,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        250,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        150,
        "g",
        "cebolla"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        15,
        "ml",
        "zumo de limón"
      ],
      [
        0.5,
        "cdita",
        "pimentón dulce ahumado"
      ]
    ],
    "steps": [
      "Calienta el horno a 205 °C. Cuece el ajo laminado 8 minutos en la mitad del caldo. Añade las alubias enjuagadas y cuece otros 4 minutos.",
      "Escurre reservando el caldo. Tritura las alubias y el ajo con el limón y solo el caldo necesario para obtener una crema espesa que mantenga la forma.",
      "Lamina las setas y pica la cebolla. Cuécelas con el tomillo y el caldo restante, incluido el que hayas reservado, en sartén ancha unos 9 minutos a fuego vivo.",
      "Añade el pavo y el pimentón. Desmenuza la carne y cocina 9–12 minutos, hasta que llegue a 75 °C y el jugo de las setas se haya reducido a una salsa corta.",
      "Cubre la carne con la crema de alubias, marca estrías y hornea 12–15 minutos hasta dorar ligeramente el puré y alcanzar 75 °C en el centro."
    ],
    "freeze": "Congela en porciones de una sola capa. Extiende la crema hasta los bordes para proteger el pavo y guarda los jugos de las setas en el fondo.",
    "finish": "Tapa la ración descongelada en un plato apto para microondas. Calienta a 700 W en tandas de un minuto, girando el plato hasta que el relleno alcance 75 °C en varios puntos.",
    "side": "El puré de alubias ya aporta hidratos. Prueba con pimientos asados al lado.",
    "format": "Puré por encima"
  },
  {
    "id": 226,
    "name": "Pastel de cordero y berenjena",
    "desc": "La berenjena asada separa capas finas de cordero y tomate al orégano. Una ligera costra de parmesano mantiene unido el pastel.",
    "time": 70,
    "active": 27,
    "ingredients": [
      [
        680,
        "g",
        "pierna de cordero magra picada"
      ],
      [
        1000,
        "g",
        "berenjena"
      ],
      [
        480,
        "g",
        "tomate triturado"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        0.25,
        "cdita",
        "canela molida"
      ],
      [
        44,
        "g",
        "parmesano rallado"
      ],
      [
        70,
        "ml",
        "agua"
      ]
    ],
    "steps": [
      "Precalienta el horno a 220 °C. Corta la berenjena a lo largo en láminas de medio centímetro. Repártelas sobre papel de horno y ásalas 18–22 minutos, girándolas a mitad, hasta que estén flexibles.",
      "Mientras, cuece la cebolla y el ajo picados en el agua 7 minutos con tapa. Incorpora el cordero, deshazlo y remueve a fuego medio 7 minutos.",
      "Añade tomate, orégano y canela. Cuece destapado 15 minutos, hasta que la salsa esté espesa y el cordero alcance 75 °C.",
      "Alterna capas de berenjena y cordero en una fuente. Acaba con berenjena, una película de salsa y parmesano. Hornea a 200 °C unos 18 minutos hasta que se dore y alcance 75 °C en el centro.",
      "Deja reposar 8 minutos y corta con un cuchillo afilado atravesando todas las capas."
    ],
    "freeze": "Pasa cada trozo a un recipiente bajo con una pala ancha. La berenjena quedará más suave al descongelarse. Guarda la porción sin apilar y con la costra hacia arriba.",
    "finish": "Cubre la porción en una fuente de horno a 180 °C durante unos 20 minutos. Destapa 3–5 minutos para gratinar y comprueba que la capa central de cordero llegue a 75 °C.",
    "side": "Unas rodajas de calabacín asado combinan con el cordero y su salsa.",
    "format": "Capas de berenjena"
  },
  {
    "id": 227,
    "name": "Pastel clásico de carne y patata",
    "desc": "Puré por debajo y por encima, ternera con tomate en el centro y una capa fina de parmesano gratinado.",
    "time": 75,
    "active": 24,
    "ingredients": [
      [
        680,
        "g",
        "carne picada de ternera magra"
      ],
      [
        1000,
        "g",
        "patata pelada"
      ],
      [
        160,
        "ml",
        "leche semidesnatada"
      ],
      [
        48,
        "g",
        "parmesano rallado"
      ],
      [
        400,
        "g",
        "tomate triturado"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "zanahoria"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        0.25,
        "cdita",
        "nuez moscada molida"
      ],
      [
        100,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla y la zanahoria en dados diminutos. Ponlas en una sartén amplia con el ajo picado y el caldo. Cocina con tapa 8 minutos a fuego medio.",
      "Agrega la ternera y sepárala con una cuchara. Añade el tomate y el orégano y cuece destapado unos 15 minutos. El relleno está listo cuando la cuchara abre un surco que tarda en cerrarse y la carne ha alcanzado 75 °C.",
      "Si vas a congelar el relleno, detente aquí. Cuando vayas a comer, cuece la patata pelada en trozos iguales en agua unos 18–22 minutos. Escurre bien y deja que se evapore la humedad en la olla durante 1 minuto.",
      "Machaca la patata caliente con un pasapurés o un tenedor. Incorpora poco a poco la leche templada y la nuez moscada hasta conseguir un puré firme. Evita la batidora para que no quede pegajoso.",
      "Calienta el horno a 210 °C. Pon la mitad del puré en la base de una fuente de horno, extiende encima el relleno y cubre con el resto del puré. Espolvorea el parmesano hasta los bordes.",
      "Hornea 15–20 minutos si el relleno está recién hecho o unos 25–35 minutos si está descongelado y frío. Comprueba que el centro alcance 75 °C. Si se dora antes, cubre la fuente y continúa el horneado."
    ],
    "freeze": "Para conservar la textura, congela la ternera con tomate en recipientes planos y prepara el puré y el gratinado al montar el pastel. También puedes congelar el puré de patata. Prueba primero con una porción pequeña, porque al descongelarse puede soltar agua o quedar granuloso.",
    "finish": "Prepara el puré de patata y extiende el relleno descongelado con todo su jugo entre las dos capas de puré. Cubre con parmesano y hornea a 210 °C unos 25–35 minutos, hasta que el centro de la carne alcance 75 °C.",
    "side": "La patata ya está incluida en el cálculo. Puedes servir unas zanahorias asadas al lado.",
    "format": "Doble capa de puré"
  },
  {
    "id": 228,
    "name": "Pastel de pollo al chilindrón",
    "desc": "Una capa de pollo picado con pimiento rojo y verde entre dos de puré de patata. Monta la fuente antes de gratinar para que el puré mantenga la forma.",
    "time": 75,
    "active": 26,
    "ingredients": [
      [
        680,
        "g",
        "pechuga de pollo picada"
      ],
      [
        960,
        "g",
        "patata pelada"
      ],
      [
        140,
        "ml",
        "leche semidesnatada"
      ],
      [
        200,
        "g",
        "pimiento rojo"
      ],
      [
        140,
        "g",
        "pimiento verde"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        320,
        "g",
        "tomate triturado"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        100,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ]
    ],
    "steps": [
      "Pica la cebolla, el ajo y los pimientos. Cuécelos con el caldo a fuego medio y con tapa 10 minutos. Retira la tapa y mezcla con el pimentón y el tomate.",
      "Incorpora el pollo y desmenúzalo con una pala. Cocina 12–15 minutos, removiendo para que los pimientos se repartan y la salsa reduzca. Comprueba que el pollo esté a 75 °C.",
      "Si vas a congelar el relleno, detente aquí. Cuando vayas a comer, cuece la patata pelada en trozos iguales en agua unos 18–22 minutos. Escurre bien y deja que se evapore la humedad en la olla durante 1 minuto.",
      "Machaca la patata caliente con un pasapurés o un tenedor. Incorpora poco a poco la leche templada hasta conseguir un puré firme. Evita la batidora para que no quede pegajoso.",
      "Calienta el horno a 210 °C. Pon la mitad del puré en la base de una fuente de horno, extiende encima el relleno y cubre con el resto del puré. Pasa un tenedor por la superficie para que las puntas se tuesten.",
      "Hornea 15–20 minutos si el relleno está recién hecho o unos 25–35 minutos si está descongelado y frío. Comprueba que el centro alcance 75 °C. Si se dora antes, cubre la fuente y continúa el horneado."
    ],
    "freeze": "Para que las capas se mantengan firmes, congela el pollo con los pimientos y su salsa. Prepara el puré de patata al montar la fuente. También puedes congelar el puré de patata. Prueba primero con una porción pequeña, porque al descongelarse puede soltar agua o quedar granuloso.",
    "finish": "Remueve el pollo descongelado para repartir la salsa de pimientos. Prepara el puré al momento y monta las capas como se indica arriba. Hornea a 210 °C unos 25–35 minutos hasta que el centro de la carne alcance 75 °C.",
    "side": "Unas judías verdes cocidas al vapor combinan bien con el chilindrón.",
    "format": "Doble capa de puré"
  },
  {
    "id": 229,
    "name": "Pastel de pavo, setas y patata",
    "desc": "Champiñones en láminas y pavo picado con ajo y perejil. El puerro triturado liga el relleno y el queso dora la superficie.",
    "time": 75,
    "active": 27,
    "ingredients": [
      [
        640,
        "g",
        "pechuga de pavo picada"
      ],
      [
        960,
        "g",
        "patata pelada"
      ],
      [
        160,
        "ml",
        "leche semidesnatada"
      ],
      [
        40,
        "g",
        "parmesano rallado"
      ],
      [
        420,
        "g",
        "champiñones"
      ],
      [
        200,
        "g",
        "puerro limpio"
      ],
      [
        14,
        "g",
        "perejil fresco"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        200,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        0.25,
        "cdita",
        "nuez moscada molida"
      ]
    ],
    "steps": [
      "Cuece el puerro cortado en rodajas en el caldo durante 12 minutos y tritúralo. Mientras, lamina los champiñones y cuécelos en una sartén ancha con el ajo picado y un chorrito de agua hasta que se evapore su jugo.",
      "Añade el pavo a las setas y sepáralo con una espátula. Vierte la crema de puerro y cocina destapado 10–12 minutos, hasta que el pavo alcance 75 °C y el relleno espese. Mezcla el perejil lavado y picado.",
      "Si vas a congelar el relleno, detente aquí. Cuando vayas a comer, cuece la patata pelada en trozos iguales en agua unos 18–22 minutos. Escurre bien y deja que se evapore la humedad en la olla durante 1 minuto.",
      "Machaca la patata caliente con un pasapurés o un tenedor. Incorpora poco a poco la leche templada y la nuez moscada hasta conseguir un puré firme. Evita la batidora para que no quede pegajoso.",
      "Calienta el horno a 210 °C. Pon la mitad del puré en la base de una fuente de horno, extiende encima el relleno y cubre con el resto del puré. Ralla el parmesano por encima y haz un dibujo de ondas con un tenedor.",
      "Hornea 15–20 minutos si el relleno está recién hecho o unos 25–35 minutos si está descongelado y frío. Comprueba que el centro alcance 75 °C. Si se dora antes, cubre la fuente y continúa el horneado."
    ],
    "freeze": "Para que el puré quede cremoso, prepáralo al montar el pastel y congela por separado el pavo con las setas y toda la crema de puerro. También puedes congelar el puré de patata. Prueba primero con una porción pequeña, porque al descongelarse puede soltar agua o quedar granuloso.",
    "finish": "Mezcla con una cuchara la crema de puerro y las setas ya descongeladas. Prepara el puré al momento y monta las capas como se indica arriba. Hornea a 210 °C unos 25–35 minutos hasta que el centro de la carne alcance 75 °C.",
    "side": "Con el puré es un plato generoso. También le van bien unos pimientos asados.",
    "format": "Doble capa de puré"
  },
  {
    "id": 230,
    "name": "Pastel de cerdo, manzana y boniato",
    "desc": "Dos capas finas de boniato guardan un relleno de cerdo picado. La mostaza equilibra la manzana y la salvia perfuma la salsa.",
    "time": 65,
    "active": 23,
    "ingredients": [
      [
        680,
        "g",
        "lomo de cerdo magro picado"
      ],
      [
        280,
        "g",
        "manzana Golden pelada y sin corazón"
      ],
      [
        800,
        "g",
        "boniato pelado"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        1,
        "cdita",
        "salvia seca"
      ],
      [
        24,
        "g",
        "mostaza a la antigua"
      ],
      [
        160,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        18,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Precalienta el horno a 205 °C. Asa el boniato en rodajas gruesas sobre papel de horno durante 25–30 minutos. Aplástalo con el zumo de limón y una pizca de sal.",
      "Mientras se asa, pica la cebolla y corta la manzana en cubitos. Cuece ambas en el caldo con la salvia durante 9 minutos a fuego medio.",
      "Agrega el cerdo y separa los grumos con una cuchara. Añade la mostaza y cocina 12–15 minutos hasta que la manzana ligue los jugos y la carne alcance 75 °C.",
      "Cubre una fuente con la mitad del puré, reparte el cerdo y tapa con el resto de boniato. Forma estrías y hornea a 205 °C unos 15 minutos hasta tostar las crestas y alcanzar 75 °C en el centro."
    ],
    "freeze": "Divide las capas con una espátula ancha. Recoge los dados de manzana y guárdalos junto al relleno de cada porción. Congela todo el pastel ya repartido.",
    "finish": "Calienta la porción en una fuente tapada a 180 °C unos 18–25 minutos hasta 75 °C en el centro. Retira la tapa los últimos minutos para que la capa de boniato se dore.",
    "side": "Puedes acompañarlo con brócoli al vapor.",
    "format": "Doble capa de puré"
  },
  {
    "id": 231,
    "name": "Parmentier de ternera y apionabo",
    "desc": "Ternera deshilachada al vino tinto entre dos capas de puré de apionabo. El parmesano deja una superficie tostada y un interior suave.",
    "time": 160,
    "active": 32,
    "ingredients": [
      [
        680,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        960,
        "g",
        "apionabo pelado"
      ],
      [
        180,
        "g",
        "zanahoria"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        160,
        "ml",
        "vino tinto seco"
      ],
      [
        520,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        40,
        "g",
        "parmesano rallado"
      ],
      [
        220,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta el morcillo en trozos de 4 cm y la zanahoria y la cebolla en cubitos. Ponlos con el tomillo y el vino en una cazuela. Hierve 5 minutos y añade el caldo de carne.",
      "Tapa y cuece a fuego bajo 90–110 minutos, hasta que la carne se deshaga con un tenedor. Si hace falta añade agua caliente. Saca la carne, deshiláchala y reduce el jugo hasta que cubra el dorso de la cuchara. Mezcla de nuevo.",
      "Durante la última media hora de cocción, corta el apionabo en dados. Cuécelo con el caldo vegetal en una olla tapada 20–25 minutos. Escurre, tritura y seca el puré unos minutos a fuego suave.",
      "Precalienta el horno a 210 °C. Pon una base fina de puré, la ternera con su salsa y el resto de puré. Surca la superficie con un tenedor y cubre con el parmesano.",
      "Gratina 15–18 minutos hasta que el centro llegue a 75 °C. Deja reposar 5 minutos antes de servir."
    ],
    "freeze": "Reparte la ternera con el jugo de vino bien reducido para que no empape la base. Congela las piezas de parmentier ya frías con el gratinado hacia arriba.",
    "finish": "Pon la ración descongelada en una fuente cubierta a 180 °C durante unos 20–25 minutos. Descubre los últimos minutos y verifica los 75 °C en el centro de la capa de carne.",
    "side": "Acompaña con unos champiñones asados y pimienta recién molida.",
    "format": "Doble capa de puré"
  },
  {
    "id": 232,
    "name": "Pastel de pavo y frijoles con maíz",
    "desc": "El relleno de pavo al chipotle queda entre dos capas de maíz dulce triturado. Los frijoles negros absorben el jugo del tomate.",
    "time": 55,
    "active": 26,
    "ingredients": [
      [
        520,
        "g",
        "pechuga de pavo picada"
      ],
      [
        320,
        "g",
        "alubias negras cocidas y escurridas"
      ],
      [
        800,
        "g",
        "maíz dulce escurrido"
      ],
      [
        180,
        "g",
        "pimiento rojo"
      ],
      [
        280,
        "g",
        "tomate triturado"
      ],
      [
        12,
        "g",
        "chile chipotle en adobo"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        1,
        "cdita",
        "comino molido"
      ],
      [
        140,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        12,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Si partes de alubias negras secas, remójalas 12–16 horas y cuécelas en agua nueva siguiendo el envase hasta que estén tiernas. Pesa la cantidad de la receta ya cocida y escurrida. El tiempo indicado no incluye esta preparación.",
      "Corta la cebolla y el pimiento en dados pequeños. Cuécelos con la mitad del caldo 8 minutos con tapa. Pica el chipotle y añádelo con el comino y el tomate.",
      "Agrega el pavo y remueve para que quede desmenuzado. Cocina destapado 10–12 minutos, hasta que alcance 75 °C. Incorpora los frijoles lavados y escurridos. Aplasta unos pocos y deja reducir 4 minutos.",
      "Calienta el horno a 210 °C. Tritura el maíz escurrido con el resto del caldo y el limón. Espésalo en un cazo a fuego medio 6–8 minutos, sin dejar de remover.",
      "Extiende la mitad de la pasta de maíz en una fuente, coloca el relleno en el centro y cierra con el resto del maíz. Hornea 15–20 minutos hasta que los bordes estén tostados y el centro a 75 °C."
    ],
    "freeze": "Deja que asienten las capas unos minutos, divide en porciones y refrigéralas enseguida. Congela el pastel ya montado, incluyendo el maíz de la base.",
    "finish": "Calienta en un recipiente apto para microondas con tapa ventilada, a 700 W en tandas de 90 segundos. Gira la ración y comprueba que la capa central de pavo alcance 75 °C en varios puntos.",
    "side": "El maíz y los frijoles aportan hidratos. Puedes servirlo tal cual.",
    "format": "Doble capa de puré"
  },
  {
    "id": 233,
    "name": "Pollo en salsa de piquillos y cebolla asada",
    "desc": "La cebolla se asa en gajos hasta que los bordes toman color. Al triturarla con los piquillos queda una salsa roja, espesa y ligeramente dulce.",
    "time": 55,
    "active": 15,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        360,
        "g",
        "pimientos del piquillo al natural escurridos"
      ],
      [
        320,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        350,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        16,
        "ml",
        "vinagre de Jerez"
      ]
    ],
    "steps": [
      "Precalienta el horno a 210 °C con calor arriba y abajo. Pela la cebolla y córtala en gajos finos. Extiéndela en una fuente forrada con papel de horno junto con los dientes de ajo sin pelar.",
      "Añade un poco del caldo y asa 20–25 minutos, girando los gajos a mitad de tiempo. Retira los ajos cuando estén blandos y saca la pulpa de la piel. Mientras tanto, corta la pechuga en trozos de 3 cm.",
      "Tritura la cebolla asada, sus jugos y el ajo con los piquillos y el resto del caldo. Vierte la salsa en una cazuela y llévala a ebullición suave.",
      "Sumerge el pollo en la salsa y cuece con la tapa entreabierta 12–15 minutos. Remueve desde el fondo y comprueba que el centro del trozo más grande alcance 75 °C. Añade el vinagre y ajusta la sal."
    ],
    "freeze": "Congela el pollo cubierto con la salsa de piquillos. Remueve antes de repartir para que la cebolla triturada y los jugos del asado queden bien mezclados.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 6–8 minutos. Si la salsa se ha separado, bátela con una cuchara entre los trozos de carne. Comprueba que el pollo alcance 75 °C en el centro.",
    "side": "Una rebanada de pan de pueblo tostado para mojar en la salsa."
  },
  {
    "id": 234,
    "name": "Pollo con uvas negras y romero",
    "desc": "La zanahoria y la cebolla forman una salsa dorada. Las uvas negras se cuecen enteras unos minutos y su piel retiene parte del jugo.",
    "time": 30,
    "active": 13,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        320,
        "g",
        "uvas negras sin semillas"
      ],
      [
        140,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        0.5,
        "cdita",
        "romero seco"
      ],
      [
        360,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        16,
        "ml",
        "vinagre de manzana"
      ]
    ],
    "steps": [
      "Calienta el caldo en una cazuela tapada. Ralla la zanahoria y la cebolla directamente sobre un cuenco y añádelas al caldo. Cuece tapado 7–8 minutos desde que rompa a hervir.",
      "Mientras tanto, lava las uvas y sepáralas del racimo sin rasgar la piel. Corta el pollo en dados de unos 2,5 cm. Aparta la cazuela del fuego y tritura las verduras con su caldo.",
      "Incorpora el romero y el pollo. En cuanto vuelva a burbujear, baja el fuego, tapa y cuece 8 minutos. Gira los dados a mitad de tiempo para que queden bañados en la salsa.",
      "Reparte las uvas enteras por encima, tapa y cocina 4 minutos más. Comprueba que la carne alcance 75 °C en el centro. Retira del fuego y mezcla el vinagre con la salsa sin aplastar la fruta."
    ],
    "freeze": "Congela las uvas con el pollo en una capa baja y deja espacio bajo la tapa. Tras descongelarse quedan más blandas y parte de su jugo pasa a la salsa.",
    "finish": "Calienta la ración descongelada a fuego medio en un cazo tapado 6–8 minutos. Mueve el recipiente por las asas para mezclar el jugo de uva sin romper la piel y comprueba que el centro del pollo alcance 75 °C.",
    "side": "Un poco de quinoa cocida combina con la salsa de romero."
  },
  {
    "id": 235,
    "name": "Albóndigas de pollo al limón y puerro",
    "desc": "La ralladura de limón perfuma las albóndigas por dentro. La parte blanca del puerro se tritura para formar una crema suave y ligera.",
    "time": 45,
    "active": 22,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pollo picada"
      ],
      [
        400,
        "g",
        "puerro limpio"
      ],
      [
        72,
        "g",
        "miga de pan"
      ],
      [
        1,
        "ud",
        "limón"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        12,
        "g",
        "perejil fresco"
      ],
      [
        620,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava bien el puerro entre las capas y corta la parte blanca en rodajas finas. Reserva un poco de caldo frío para la miga. Pon el resto en una cazuela ancha con el puerro y el ajo y cuece tapado 12 minutos.",
      "Mientras se ablanda el puerro, lava el limón, ralla la parte amarilla de la piel y exprime el zumo. Humedece la miga con el caldo reservado y mezcla con la carne picada, la ralladura, el perejil picado y una pizca de sal.",
      "Forma bolas de unos 3 cm con las manos húmedas y déjalas tapadas en la nevera. Retira la cazuela del fuego, tritura el puerro con el caldo y vuelve a calentar la crema hasta que burbujee.",
      "Introduce las albóndigas en una sola capa. Tapa y deja cocer a fuego bajo 7 minutos sin remover. Gíralas con cuidado y cocina otros 8–10 minutos, hasta que el centro de la más grande llegue a 75 °C.",
      "Apaga el fuego y añade el zumo de limón poco a poco, moviendo la cazuela para repartirlo por toda la crema. Ajusta la sal."
    ],
    "freeze": "Congela las albóndigas con el limón ya incorporado a la crema de puerro. Colócalas en una sola capa y rellena con salsa los huecos entre ellas para que conserven la forma.",
    "finish": "Calienta la ración descongelada en un cazo a fuego medio con tapa 7–9 minutos. Gira las albóndigas a mitad de tiempo y aligera la crema con agua si hace falta. Comprueba que el centro de la mayor alcance 75 °C.",
    "side": "Prueba con judías verdes al vapor."
  },
  {
    "id": 236,
    "name": "Pollo con tomates cherry asados y aceitunas negras",
    "desc": "Los tomates cherry se asan con ajo y orégano. Parte se aplasta para ligar el caldo y el resto queda entero junto a las aceitunas negras.",
    "time": 45,
    "active": 14,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        720,
        "g",
        "tomates cherry"
      ],
      [
        120,
        "g",
        "aceitunas negras sin hueso escurridas"
      ],
      [
        16,
        "g",
        "ajo"
      ],
      [
        1.5,
        "cdita",
        "orégano seco"
      ],
      [
        240,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Precalienta el horno a 210 °C con calor arriba y abajo. Lava los tomates, repártelos en una fuente con el ajo pelado y el orégano y añade un poco de caldo al fondo.",
      "Asa los tomates 18–22 minutos, hasta que la piel se arrugue y suelten jugo. Mientras se asan, corta el pollo en trozos de 3 cm y escurre las aceitunas.",
      "Pasa la mitad de los tomates y todo el ajo a una cazuela. Aplástalos con un tenedor y añade los jugos de la fuente y el resto del caldo. Cuando hierva, incorpora el pollo y cocina tapado a fuego suave 10 minutos.",
      "Agrega las aceitunas y los tomates reservados. Cocina 4–5 minutos más con la tapa entreabierta. Comprueba que el centro del pollo alcance 75 °C y prueba la salsa antes de salar."
    ],
    "freeze": "Congela las aceitunas y el pollo en su salsa de orégano con los tomates enteros por encima, sin apilarlos. El jugo que sueltan al descongelarse se incorpora al caldo.",
    "finish": "Calienta la ración descongelada tapada a fuego medio 6–8 minutos. Si el tomate ha soltado mucha agua, destapa el último minuto y mueve el cazo en círculos. Verifica que el pollo llegue a 75 °C en el centro.",
    "side": "Un poco de polenta cremosa recoge el jugo de los tomates asados."
  },
  {
    "id": 237,
    "name": "Pollo en salsa de maíz y pimiento verde",
    "desc": "El maíz triturado da cuerpo y dulzor a la salsa. Los granos enteros y las tiras de pimiento verde aportan dos texturas distintas.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        720,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        440,
        "g",
        "maíz dulce cocido y escurrido"
      ],
      [
        240,
        "g",
        "pimiento verde"
      ],
      [
        100,
        "g",
        "cebolleta"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        400,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ],
      [
        20,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Calienta el caldo en una cazuela. Lava el pimiento y la cebolleta, retira las semillas del pimiento y córtalo en tiras cortas. Pica el ajo y la parte blanca de la cebolleta y corta la parte verde en aros finos.",
      "Cuece el ajo y la cebolleta blanca en el caldo con dos tercios del maíz 5 minutos. Mientras tanto, corta el pollo en dados de 2,5 cm. Retira la cazuela del fuego y tritura hasta obtener una crema fina.",
      "Mezcla el pollo y el pimiento con la crema. Vuelve a calentar y cocina a fuego suave 10 minutos con la tapa entreabierta. Remueve desde el fondo para evitar que el maíz se pegue.",
      "Incorpora los granos reservados y los aros de cebolleta. Cuece 3 minutos más y comprueba que el centro del pollo alcance 75 °C. Añade el zumo de limón al apagar el fuego."
    ],
    "freeze": "Mezcla los granos enteros con la crema antes de congelar cada ración. Deja la salsa un poco fluida para que el maíz no forme una capa compacta sobre la carne.",
    "finish": "Pon la ración descongelada en un cazo con un chorrito de agua y calienta 6–8 minutos a fuego medio-bajo. Remueve desde el fondo para recuperar la textura de la crema y comprueba que el pollo alcance 75 °C en el centro.",
    "side": "Una tortilla de maíz templada para acompañar el guiso."
  },
  {
    "id": 238,
    "name": "Pollo deshilachado con champiñones y espinacas",
    "desc": "La cebolla cocida en el jugo del pollo se convierte en una salsa espesa. Las hebras de pechuga se mezclan con las espinacas y los champiñones.",
    "time": 45,
    "active": 18,
    "ingredients": [
      [
        700,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        400,
        "g",
        "champiñones"
      ],
      [
        280,
        "g",
        "espinacas frescas"
      ],
      [
        360,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        0.5,
        "cdita",
        "tomillo seco"
      ],
      [
        450,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla en tiras finas y pica el ajo. Ponlos con el tomillo y el caldo en una cazuela amplia y cuece tapado a fuego medio 8 minutos.",
      "Abre las pechugas en filetes de unos 3 cm de grosor. Sumérgelos en el caldo y cuece tapado a fuego suave 14–18 minutos, girándolos a mitad de tiempo. Mientras tanto, limpia los champiñones, córtalos en láminas gruesas y lava y trocea las espinacas.",
      "Comprueba que el centro del pollo alcance 75 °C. Pásalo a un plato limpio con un poco de caldo y tápalo para evitar que se seque. Tritura la cebolla con el caldo restante, añade los champiñones y cocina destapado 8 minutos a fuego medio.",
      "Separa la carne en hebras gruesas con dos tenedores. Cuece las espinacas 3 minutos con las setas y devuelve la pechuga con sus jugos. Mezcla a fuego suave 1 minuto para impregnar las hebras de salsa. Prueba de sal."
    ],
    "freeze": "Congela el pollo mezclado con las espinacas y los champiñones. Reserva parte de la salsa de cebolla para cubrir la superficie y proteger las puntas de las hebras.",
    "finish": "Calienta la ración descongelada 6–8 minutos a fuego medio con la cazuela tapada. Separa las hebras con una espátula para que se mezclen con el jugo de las setas y comprueba que el centro alcance 75 °C.",
    "side": "Una tostada gruesa de pan integral sostiene bien el pollo deshilachado."
  },
  {
    "id": 239,
    "name": "Pavo en salsa de mango y lima",
    "desc": "El mango maduro da una salsa amarilla y sedosa. La ralladura de lima y el jengibre compensan el dulzor de la fruta.",
    "time": 25,
    "active": 10,
    "ingredients": [
      [
        720,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        360,
        "g",
        "mango pelado y sin hueso"
      ],
      [
        1,
        "ud",
        "lima"
      ],
      [
        12,
        "g",
        "jengibre fresco"
      ],
      [
        100,
        "g",
        "cebolleta"
      ],
      [
        320,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pon el caldo a calentar. Pica la cebolleta, ralla el jengibre y añade ambos a la cazuela. Tapa y cuece 5 minutos a fuego medio. Mientras tanto, corta el mango en trozos y lava la lima.",
      "Ralla solo la parte verde de la piel de la lima y exprime el zumo. Aparta el caldo del fuego y tritúralo con el mango hasta que la salsa quede lisa.",
      "Corta el pavo en dados de 2,5 cm y sumérgelos en la salsa. Cuando empiece a burbujear, cocina con la tapa entreabierta 11–13 minutos a fuego bajo. Remueve desde el fondo a mitad de tiempo.",
      "Comprueba que la pieza más gruesa alcance 75 °C en el centro. Incorpora la ralladura y el zumo de lima al apagar el fuego y ajusta la sal."
    ],
    "freeze": "Congela la carne cubierta por la crema de mango con la lima ya incorporada. Alisa la superficie para que no queden dados de pavo expuestos.",
    "finish": "Calienta la ración descongelada 6–8 minutos en un cazo a fuego medio-bajo. Añade unas gotas de agua y remueve con frecuencia para evitar que el mango se agarre. Verifica que el centro del pavo alcance 75 °C.",
    "side": "Unas ramitas de coliflor al vapor combinan con la salsa de fruta."
  },
  {
    "id": 240,
    "name": "Albóndigas de pavo con tomate y albahaca",
    "desc": "La albahaca fresca perfuma tanto la carne como la salsa. La miga empapada en caldo deja tiernas las albóndigas de pechuga de pavo.",
    "time": 45,
    "active": 22,
    "ingredients": [
      [
        720,
        "g",
        "pechuga de pavo picada"
      ],
      [
        72,
        "g",
        "miga de pan"
      ],
      [
        720,
        "g",
        "tomate triturado"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        24,
        "g",
        "albahaca fresca"
      ],
      [
        320,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Reserva un poco de caldo frío para empapar la miga. Ralla la cebolla y el ajo. Lava la albahaca y pica por separado los tallos tiernos y las hojas.",
      "Pon la cebolla, la mitad del ajo y los tallos de albahaca con el tomate y el caldo restante en una cazuela amplia. Deja hervir suavemente con la tapa entreabierta 12 minutos.",
      "Mientras tanto, mezcla la carne con la miga húmeda, el resto del ajo, un tercio de las hojas picadas y una pizca de sal. Forma bolas de 3 cm de diámetro con las manos húmedas.",
      "Acomoda las albóndigas en una sola capa dentro del tomate. Tapa y cocina a fuego bajo 8 minutos sin remover. Gíralas con ayuda de una cuchara y deja cocer 8–10 minutos más.",
      "Comprueba que la albóndiga más grande alcance 75 °C en el centro. Incorpora las hojas restantes, apaga el fuego y deja reposar tapado 2 minutos."
    ],
    "freeze": "Congela las albóndigas en una sola capa con la albahaca y el tomate. Rellena con salsa los huecos entre las bolas para que se descongelen sin perder la forma.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 7–9 minutos. Gira las albóndigas a mitad de tiempo para que el calor llegue al centro. Comprueba que la mayor alcance 75 °C en su interior.",
    "side": "Una rebanada de pan tostado recoge el tomate con albahaca."
  },
  {
    "id": 241,
    "name": "Pavo a la mostaza con brócoli",
    "desc": "La salsa mezcla mostaza de Dijon y mostaza en grano. El brócoli se hace al vapor del guiso para que los ramitos lleguen enteros al plato.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        700,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        480,
        "g",
        "brócoli limpio"
      ],
      [
        32,
        "g",
        "mostaza de Dijon"
      ],
      [
        24,
        "g",
        "mostaza a la antigua"
      ],
      [
        16,
        "g",
        "almidón de maíz"
      ],
      [
        120,
        "g",
        "cebolla"
      ],
      [
        480,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Reserva un poco de caldo frío y calienta el resto con la cebolla rallada en una cazuela ancha. Tapa y deja hervir suavemente 6 minutos. Mientras tanto, divide el brócoli en ramitos de unos 3 cm y corta el pavo en dados de 2,5 cm.",
      "Disuelve la mostaza de Dijon en el caldo caliente. Añade el pavo y deja cocer 6 minutos desde que vuelva el hervor. Distribuye los ramitos por encima con los tallos hacia abajo.",
      "Tapa y cocina a fuego medio 5–6 minutos más, hasta que el brócoli esté tierno. Mezcla el almidón con el caldo frío reservado y abre un hueco entre los ramitos para verterlo.",
      "Vierte el almidón disuelto en hilo y remueve la salsa mientras hierve 1 minuto. Comprueba que el centro del pavo alcance 75 °C. Incorpora la mostaza a la antigua y baña los ramitos con la salsa ligada."
    ],
    "freeze": "Congela junto el pavo con las dos mostazas y el brócoli. Coloca los ramitos sobre la carne, báñalos con la salsa y deja espacio bajo la tapa para no aplastarlos.",
    "finish": "Calienta la ración descongelada tapada a fuego medio 6–8 minutos. Si el almidón ha soltado agua, mueve el cazo en círculos y vierte la salsa sobre el brócoli. Comprueba que la carne alcance 75 °C en el centro.",
    "side": "Un poco de quinoa cocida recoge los granos de mostaza."
  },
  {
    "id": 242,
    "name": "Pavo en salsa de calabacín y puerro",
    "desc": "El calabacín con piel y el puerro se trituran juntos hasta obtener una crema ligera. El perejil picado aporta un aroma fresco.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        720,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        520,
        "g",
        "calabacín"
      ],
      [
        200,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        16,
        "g",
        "perejil fresco"
      ],
      [
        280,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pon el caldo a calentar con el ajo pelado. Lava el puerro entre las capas y córtalo en rodajas finas. Lava el calabacín y rállalo grueso con la piel.",
      "Cuece el puerro y el calabacín con el caldo 8 minutos a fuego medio y con la tapa puesta. Mientras tanto, lava y pica el perejil y corta el pavo en dados de 2,5 cm.",
      "Retira la cazuela del fuego y tritura las verduras con la mitad del perejil hasta que no se noten fibras de puerro. Añade el pavo, calienta de nuevo y deja que hierva suavemente.",
      "Cuece con la tapa entreabierta 12–14 minutos, removiendo desde el fondo. Verifica que el centro del pavo alcance 75 °C. Mezcla el resto del perejil al apagar el fuego y corrige de sal."
    ],
    "freeze": "Congela las porciones con el perejil ya incorporado y el pavo sumergido en la crema. Si el calabacín suelta agua al descongelarse, consérvala en el recipiente.",
    "finish": "Calienta la ración descongelada con todo su líquido en un cazo a fuego medio 6–8 minutos. Remueve la salsa hasta integrar el agua del calabacín y comprueba que la pieza más gruesa alcance 75 °C en el centro.",
    "side": "Unos garbanzos cocidos y escurridos combinan con la crema de verduras."
  },
  {
    "id": 243,
    "name": "Pavo con guisantes y pimiento al azafrán",
    "desc": "Un caldo dorado de azafrán envuelve los dados de pavo. Las cintas de pimiento amarillo se ablandan justo antes de añadir los guisantes.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        680,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        320,
        "g",
        "guisantes congelados"
      ],
      [
        280,
        "g",
        "pimiento amarillo"
      ],
      [
        120,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "ud",
        "sobre de azafrán en hebras (0,1 g)"
      ],
      [
        440,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Calienta el caldo y vierte un poco sobre las hebras de azafrán en una taza. Ralla la cebolla y el ajo y añádelos a la cazuela. Tapa y deja hervir 5 minutos mientras el azafrán se infusiona.",
      "Lava y despepita el pimiento. Córtalo en cintas de medio centímetro y corta la pechuga de pavo en dados de unos 2,5 cm. Vierte la infusión con las hebras en la cazuela.",
      "Añade el pavo y las cintas de pimiento al caldo. Cocina a fuego medio con la tapa puesta 7 minutos desde que vuelva el hervor. Incorpora los guisantes y espera a que el caldo vuelva a burbujear.",
      "Cuece 5–7 minutos más o el tiempo que indique el envase. Comprueba que la pieza de pavo más gruesa alcance 75 °C en el centro y ajusta la sal."
    ],
    "freeze": "Congela el pavo con las hebras de azafrán y todo el caldo. Coloca las cintas de pimiento entre los dados y deja los guisantes sumergidos para que no se resequen.",
    "finish": "Calienta la ración descongelada en un cazo a fuego medio y con tapa 6–8 minutos. Separa las cintas de pimiento con una cuchara para que circule el caldo y comprueba que el pavo llegue a 75 °C en el centro.",
    "side": "Sirve con una tostada de pan de centeno."
  },
  {
    "id": 244,
    "name": "Pavo desmechado con setas de ostra a la sidra",
    "desc": "La sidra aporta una acidez suave al fondo de cebolla. Las tiras de seta de ostra y las hebras de pechuga absorben juntas el jugo del guiso.",
    "time": 50,
    "active": 18,
    "ingredients": [
      [
        700,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        400,
        "g",
        "setas de ostra"
      ],
      [
        280,
        "g",
        "cebolla"
      ],
      [
        250,
        "ml",
        "sidra natural seca"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        0.5,
        "cdita",
        "tomillo seco"
      ],
      [
        400,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla en juliana fina y pica el ajo. Limpia las setas y sepáralas en tiras anchas siguiendo sus fibras. Corta la pechuga en filetes gruesos de unos 3 cm.",
      "Pon la sidra, el ajo, el tomillo y la cebolla en una cazuela. Deja hervir destapado 6 minutos. Incorpora el caldo y el pavo. Cuando vuelva a hervir, baja el fuego y cuece tapado 16–20 minutos. Gira los filetes a mitad de tiempo.",
      "Cuando el pavo alcance 75 °C en el centro, pásalo a un plato limpio, báñalo con un poco de su jugo y tápalo. Tritura la cebolla con el resto del caldo de sidra.",
      "Cuece las tiras de seta en la salsa destapada 8–10 minutos a fuego medio. Mientras tanto, desmecha el pavo en hebras gruesas con dos tenedores. Devuélvelo a la cazuela con sus jugos y cocina 1–2 minutos a fuego suave para que absorba la salsa. Ajusta la sal."
    ],
    "freeze": "Mezcla las hebras de carne con las setas y congela en porciones planas. Reserva parte de la salsa de sidra para cubrir la superficie y proteger los extremos del pavo.",
    "finish": "Pasa la ración descongelada a un cazo tapado y calienta 6–8 minutos a fuego medio. Separa la carne y las setas con una espátula y añade un poco de agua si hace falta. Comprueba que el centro alcance 75 °C.",
    "side": "Una rebanada de pan integral tostado contrasta con las hebras tiernas."
  },
  {
    "id": 245,
    "name": "Lentejas pardinas con pavo y champiñones al romero",
    "desc": "Los tallos del champiñón se trituran con unas pocas lentejas. Queda una salsa oscura con láminas de champiñón, dados de pavo y romero.",
    "time": 30,
    "active": 14,
    "ingredients": [
      [
        720,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        400,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        400,
        "g",
        "champiñones portobello"
      ],
      [
        120,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "romero seco"
      ],
      [
        680,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pon el caldo a calentar en una cazuela tapada. Limpia los champiñones, pica los tallos y corta los sombreros en láminas. Ralla la cebolla y el ajo.",
      "Añade al caldo hirviendo los tallos, la cebolla, el ajo y el romero. Cocina tapado 7 minutos a fuego medio. Mientras tanto, corta la pechuga de pavo en dados de 1,5 cm.",
      "Retira la cazuela del fuego, añade una pequeña parte de las pardinas y tritura con la batidora de mano. Vuelve a calentar y, cuando empiece a burbujear, incorpora las láminas de champiñón y el pavo. Tapa y deja cocer a fuego suave 8 minutos.",
      "Añade las lentejas restantes y cuece otros 5–6 minutos. Comprueba que el centro del dado de pavo más grande alcance 75 °C. Prueba de sal y apaga el fuego."
    ],
    "freeze": "Reparte las láminas de champiñón entre las raciones y cubre los dados de pechuga con la crema de los tallos. Congela las porciones una vez frías.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio 6–8 minutos. Si la salsa se ha espesado, suéltala con un chorrito de agua y comprueba que el pavo alcance 75 °C en el centro.",
    "side": "Unas rebanadas finas de pan de centeno tostado para mojar en la crema."
  },
  {
    "id": 246,
    "name": "Lentejas rojas con pavo, zanahoria y jengibre",
    "desc": "La zanahoria rallada y las lentejas rojas espesan el caldo de jengibre. El pavo picado se cuece en la mezcla y el limón se añade al final.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        320,
        "g",
        "lentejas rojas peladas en seco"
      ],
      [
        340,
        "g",
        "pechuga de pavo picada"
      ],
      [
        320,
        "g",
        "zanahoria"
      ],
      [
        20,
        "g",
        "jengibre fresco"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        32,
        "ml",
        "zumo de limón"
      ],
      [
        1280,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Calienta el caldo en una cazuela tapada. Enjuaga las lentejas rojas en un colador fino hasta que el agua salga clara. Pela y ralla la zanahoria, el jengibre y el ajo.",
      "Añade las lentejas, la zanahoria, el jengibre y el ajo al caldo. Cuando rompa a hervir, retira la espuma y cuece con la tapa entreabierta a fuego medio-bajo 9–10 minutos.",
      "Incorpora el pavo picado en pequeñas porciones. Deshaz los grumos con una espátula y deja cocer a fuego suave otros 10–12 minutos. Remueve desde el fondo y añade un poco de agua caliente si el guiso se espesa demasiado.",
      "Comprueba que las lentejas se aplasten con facilidad y que la carne alcance 75 °C en el centro. Si hace falta, prolonga la cocción. Retira del fuego, añade el zumo de limón y ajusta la sal."
    ],
    "freeze": "Deja el guiso algo fluido porque las lentejas rojas espesan al enfriarse. Remueve para repartir el pavo, enfría enseguida en recipientes bajos y congela las porciones frías.",
    "finish": "Añade un chorrito de agua a la ración descongelada y calienta en un cazo a fuego medio 6–8 minutos. Remueve desde el fondo para que las lentejas no se peguen y comprueba que el centro del guiso alcance 75 °C.",
    "side": "Una cucharada de yogur natural espeso junto al guiso."
  },
  {
    "id": 247,
    "name": "Lentejas con magro de cerdo y alcachofas",
    "desc": "El magro de paleta se guisa despacio con cebolla y laurel. Los corazones de alcachofa se añaden al final para conservar los cuartos enteros.",
    "time": 80,
    "active": 16,
    "ingredients": [
      [
        720,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        440,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        400,
        "g",
        "corazones de alcachofa congelados en cuartos"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        24,
        "ml",
        "zumo de limón"
      ],
      [
        800,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Retira la grasa visible del magro y corta la carne en dados de 2 cm. Pica la cebolla y el ajo y ponlos con el cerdo, el laurel y el caldo en una cazuela.",
      "Lleva a ebullición, retira la espuma y deja hervir suavemente con la tapa puesta 40–50 minutos. Añade agua caliente si el magro deja de estar cubierto. Comprueba que la carne esté tierna al pincharla y alcance 75 °C en el centro.",
      "Retira el laurel e incorpora las alcachofas directamente del congelador. Consulta el tiempo de cocción del envase y, desde que vuelva el hervor, cuece las alcachofas hasta que falten 5 minutos para terminar.",
      "Incorpora las pardinas y termina la cocción de las alcachofas a fuego suave durante 5 minutos. Mueve la cazuela por las asas para no romper los cuartos. Prueba de sal, apaga el fuego y añade el zumo de limón."
    ],
    "freeze": "Congela el guiso frío una vez cocinadas las alcachofas. Coloca los cuartos sobre las lentejas y sumérgelos en el caldo para que las hojas exteriores no se sequen.",
    "finish": "Calienta la ración descongelada en una cazuela tapada a fuego medio 7–9 minutos. Baña las alcachofas con el caldo sin moverlas con la cuchara y comprueba que el magro llegue a 75 °C en el centro.",
    "side": "Unas tiras de pimiento rojo asado al natural."
  },
  {
    "id": 248,
    "name": "Lentejas y alubias con pollo, tomate y espinacas",
    "desc": "Una parte de las alubias se tritura con el caldo. Las tiras de pollo, las pardinas y las hojas de espinaca se impregnan de la salsa de tomate.",
    "time": 30,
    "active": 13,
    "ingredients": [
      [
        400,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        400,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        360,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        440,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        240,
        "g",
        "espinacas frescas"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        560,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pon el tomate con su jugo, el ajo rallado y la mitad del caldo en una cazuela. Tapa y deja hervir suavemente 7 minutos. Mientras tanto, lava las espinacas, corta las hojas grandes y trocea la pechuga en tiras de 1,5 cm de ancho.",
      "Tritura una cuarta parte de las alubias blancas con el caldo restante. Mezcla esta crema con el tomate y vuelve a llevar a ebullición. Introduce las tiras de pollo separadas y cuece tapado a fuego suave 7 minutos.",
      "Añade las lentejas y las alubias enteras. Deja hervir suavemente 5 minutos, moviendo la cazuela en círculos para que los granos se repartan sin deshacerse.",
      "Agrega las espinacas por tandas, hunde las hojas en la salsa y tapa 2–3 minutos. Cuando las espinacas estén tiernas y las tiras de pollo alcancen 75 °C en el centro, prueba de sal y retira del fuego."
    ],
    "freeze": "Congela la mezcla fría con las hojas de espinaca sueltas entre las dos legumbres. Añade el caldo que quede en la cazuela para que la pechuga se mantenga jugosa.",
    "finish": "Pon la ración descongelada en un cazo y calienta 6–8 minutos a fuego medio. Remueve desde el fondo para separar las espinacas y comprueba que las tiras de pollo alcancen 75 °C en el centro.",
    "side": "Unas lascas de parmesano sobre el tomate caliente."
  },
  {
    "id": 249,
    "name": "Garbanzos con pavo, setas y pimiento amarillo",
    "desc": "El pimiento amarillo se tritura con los tallos de las setas para dar color al caldo. Las tiras de seta quedan entre los dados de pavo.",
    "time": 30,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        360,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        360,
        "g",
        "setas de ostra"
      ],
      [
        320,
        "g",
        "pimiento amarillo"
      ],
      [
        120,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        640,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Calienta el caldo en una cazuela tapada. Retira las semillas del pimiento y córtalo en dados pequeños. Lava el puerro entre las capas y córtalo en rodajas finas. Pela el ajo.",
      "Limpia las setas y pica los tallos firmes. Ponlos en el caldo con el pimiento, el puerro y el ajo. Tapa y cuece a fuego medio 9–10 minutos, hasta que el pimiento se ablande. Mientras tanto, desgarra los sombreros en tiras y corta el pavo en dados de 1,5 cm.",
      "Retira la cazuela del fuego y tritura las verduras hasta que la salsa quede lisa. Devuélvela al fuego con las tiras de seta y el pavo. Deja hervir suavemente 7 minutos con la tapa puesta.",
      "Agrega los garbanzos y cuece otros 5–6 minutos, hasta que las setas estén tiernas y los dados de pavo alcancen 75 °C en el centro. Ajusta la sal."
    ],
    "freeze": "Congela las raciones frías con el pavo y las tiras de seta cubiertos por el puré de pimiento. Deja la salsa un poco suelta para que los garbanzos no la absorban por completo.",
    "finish": "Calienta la ración descongelada en un cazo tapado 6–8 minutos a fuego medio. Remueve la salsa amarilla para integrar el jugo que suelten las setas y comprueba que el centro del pavo llegue a 75 °C.",
    "side": "Una tostada de pan de pueblo frotada con tomate."
  },
  {
    "id": 250,
    "name": "Garbanzos con lomo y pimientos asados",
    "desc": "Las lentejas rojas se deshacen en la salsa de pimiento asado. Una parte del pimiento se reserva en tiras para mezclarla con el lomo.",
    "time": 40,
    "active": 14,
    "ingredients": [
      [
        400,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        400,
        "g",
        "lomo de cerdo fresco sin grasa visible"
      ],
      [
        96,
        "g",
        "lentejas rojas peladas en seco"
      ],
      [
        360,
        "g",
        "pimiento rojo asado y escurrido"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        760,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Enjuaga las lentejas rojas en un colador fino. Ponlas en una cazuela con el caldo y el ajo pelado. Lleva a ebullición y cuece a fuego suave con la tapa entreabierta 16–20 minutos, hasta que se deshagan al aplastarlas.",
      "Mientras tanto, escurre los pimientos asados al natural y corta un tercio en tiras. Corta el lomo en dados de 1,5 cm. Aparta la cazuela del fuego, agrega el pimentón y los pimientos restantes y tritura con las lentejas hasta obtener una crema fina.",
      "Calienta de nuevo la crema. Cuando burbujee, incorpora los dados de lomo y deja cocer a fuego suave 6 minutos. Remueve para que la salsa no se agarre.",
      "Añade los garbanzos enteros y las tiras de pimiento y cocina otros 5–7 minutos. En cuanto el centro del lomo alcance 75 °C, ajusta la sal y apaga el fuego."
    ],
    "freeze": "Congela el guiso frío con el lomo en el centro de cada recipiente. Reparte las tiras de pimiento por encima y cubre la carne con la salsa roja.",
    "finish": "Pasa la ración descongelada a un cazo tapado y calienta a fuego medio 6–8 minutos. Gira los dados de lomo en la salsa y retira en cuanto el centro alcance 75 °C para que no se resequen.",
    "side": "Un poco de pan integral tostado para recoger la salsa de pimientos."
  },
  {
    "id": 251,
    "name": "Garbanzos con pollo, lombarda y manzana",
    "desc": "La lombarda se ablanda con manzana rallada y pimentón. El pollo se deshilacha para que cada hebra absorba el caldo morado.",
    "time": 45,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        400,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        440,
        "g",
        "col lombarda"
      ],
      [
        240,
        "g",
        "manzana Golden pelada y sin corazón"
      ],
      [
        2,
        "cdita",
        "pimentón dulce"
      ],
      [
        24,
        "ml",
        "vinagre de manzana"
      ],
      [
        720,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Retira el tronco duro de la lombarda y corta las hojas en tiras muy finas. Ralla la manzana por la parte gruesa del rallador. Corta la pechuga a lo largo en piezas de unos 3 cm de grosor.",
      "Disuelve el pimentón en el caldo en una cazuela amplia. Añade la lombarda y la mitad de la manzana. Tapa y cocina a fuego medio 8 minutos para que la col pierda volumen.",
      "Sumerge el pollo en el caldo y deja hervir suavemente 14–18 minutos con la tapa puesta. Comprueba que alcance 75 °C en el centro. Pásalo a un plato limpio y sepáralo en hebras gruesas con dos tenedores.",
      "Agrega los garbanzos y el resto de la manzana a la cazuela. Cuece 5 minutos a fuego suave y devuelve el pollo deshilachado con su jugo. Remueve 2 minutos más, incorpora el vinagre de manzana y prueba de sal."
    ],
    "freeze": "Mezcla las hebras de pollo y lombarda antes de congelar las porciones frías. Guarda todo el caldo de manzana para que la carne no se seque por los bordes.",
    "finish": "Calienta la ración descongelada en una cazuela tapada 6–8 minutos a fuego medio. Abre las hebras de pollo con una cuchara y deja que se mezcle la manzana con el caldo hasta alcanzar 75 °C en el centro.",
    "side": "Una cucharada de queso fresco batido para contrastar con el toque agridulce."
  },
  {
    "id": 252,
    "name": "Garbanzos con pollo y brócoli en salsa de zanahoria",
    "desc": "Los tallos tiernos del brócoli se trituran con la zanahoria para espesar la salsa. Los ramitos entran al final para que conserven la forma.",
    "time": 45,
    "active": 18,
    "ingredients": [
      [
        680,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        480,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        360,
        "g",
        "brócoli limpio"
      ],
      [
        360,
        "g",
        "zanahoria"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        24,
        "ml",
        "zumo de limón"
      ],
      [
        720,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava el brócoli y separa los ramitos en piezas de 3 cm. Pela la parte fibrosa del tallo y pica el interior tierno. Ralla la zanahoria, pica la cebolla y pela el ajo.",
      "Cuece el tallo, la zanahoria, la cebolla y el ajo con el caldo en una cazuela tapada a fuego medio 12–15 minutos. Mientras tanto, corta la pechuga en dados de unos 2,5 cm.",
      "Aparta la cazuela del fuego y tritura las verduras con el caldo. Cuando la salsa vuelva a hervir, añade el pollo y cocina tapado a fuego suave 9–11 minutos. Remueve desde el fondo para que la crema no se pegue.",
      "Añade los garbanzos y coloca encima los ramitos de brócoli. Tapa y cuece otros 5–7 minutos, hasta que los tallos se puedan pinchar y el centro del pollo alcance 75 °C. Apaga, incorpora el zumo de limón y ajusta la sal."
    ],
    "freeze": "Reparte el pollo y los garbanzos con su salsa y coloca encima el brócoli sin apilar los ramitos. Cubre con un poco de crema de zanahoria y congela una vez frío.",
    "finish": "Calienta la ración descongelada en una cazuela tapada a fuego medio 7–9 minutos. Baña el brócoli con la salsa sin aplastarlo y comprueba que el centro del pollo alcance 75 °C.",
    "side": "Un trozo de pan de semillas para mojar en la salsa."
  },
  {
    "id": 253,
    "name": "Alubias blancas con merluza, calabaza y salvia",
    "desc": "El caldo de calabaza y salvia envuelve las alubias blancas. La merluza se cuece al final para que las lascas queden enteras.",
    "time": 30,
    "active": 14,
    "ingredients": [
      [
        800,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        480,
        "g",
        "merluza fresca sin piel ni espinas"
      ],
      [
        480,
        "g",
        "calabaza pelada"
      ],
      [
        120,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "salvia seca"
      ],
      [
        680,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Si usas merluza congelada al natural, descongélala la víspera en la nevera según el envase. Escúrrela y pésala una vez descongelada. Mantén el pescado en frío hasta cocinarlo. El tiempo indicado no incluye la descongelación.",
      "Calienta el caldo en una cazuela tapada. Lava el puerro entre las capas, córtalo en rodajas finas y pica el ajo. Ralla la mitad de la calabaza y corta el resto en dados de 1 cm.",
      "Pon en el caldo hirviendo el puerro, el ajo, la calabaza rallada y la salvia desmenuzada. Tapa y deja cocer a fuego medio 6–7 minutos. Mientras tanto, comprueba que la merluza no tenga espinas y córtala en trozos de 3 cm.",
      "Incorpora los dados de calabaza y deja hervir 5 minutos a fuego suave. Aplasta parte de la calabaza rallada contra el borde de la cazuela para dar cuerpo al caldo. Agrega las alubias y prueba de sal.",
      "Cuando el caldo vuelva a hervir, coloca la merluza sobre las alubias, báñala con el caldo y tapa. Cocina a fuego suave 6–9 minutos según el grosor. Comprueba que el centro del trozo más grueso alcance 75 °C. Si usaste merluza congelada, mantén el centro por encima de 70 °C al menos 2 minutos antes de retirar la cazuela."
    ],
    "freeze": "Reparte las alubias y coloca la merluza ya cocinada sobre ellas con una espumadera. Cubre con el caldo de calabaza, enfría enseguida en la nevera y congela las raciones frías. Si alguna se queda en la nevera, consúmela en 24 horas.",
    "finish": "Calienta la ración descongelada en una cazuela tapada a fuego medio-bajo 6–9 minutos. Baña la merluza con el caldo caliente sin darle la vuelta para conservar las lascas. Comprueba que el centro del pescado alcance 75 °C.",
    "side": "Un poco de pan de masa madre tostado para mojar en el caldo de salvia."
  },
  {
    "id": 254,
    "name": "Alubias pintas con pavo y maíz",
    "desc": "El maíz dulce se mezcla con las pintas y los dados de pavo en un caldo de tomate. Un poco de alubia triturada da cuerpo a la salsa.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        720,
        "g",
        "judías pintas cocidas y escurridas"
      ],
      [
        400,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        200,
        "g",
        "maíz dulce cocido y escurrido"
      ],
      [
        320,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        100,
        "g",
        "cebolla"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        480,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Ralla la cebolla y ponla en una cazuela con el tomate y su jugo, el orégano y la mitad del caldo. Tapa y cocina a fuego medio 7–8 minutos desde que rompa a hervir.",
      "Mientras tanto, tritura una quinta parte de las pintas con el resto del caldo y corta la pechuga de pavo en dados de 1,5 cm. Escurre bien el maíz.",
      "Vierte la crema de pintas en el tomate y, en cuanto burbujee, añade los dados de pavo. Tapa y cuece a fuego suave 7 minutos, removiendo a mitad de tiempo.",
      "Agrega las pintas enteras y el maíz y cocina 5–7 minutos más. Prueba de sal cuando el dado de pavo más grande alcance 75 °C en el centro y apaga el fuego."
    ],
    "freeze": "Remueve el maíz y las pintas antes de llenar cada recipiente para que no se queden en el fondo. Congela el guiso frío con los dados de pechuga bien cubiertos de salsa.",
    "finish": "Calienta la ración descongelada 6–8 minutos en un cazo tapado a fuego medio. Añade un chorrito de agua si la crema de pintas está espesa y comprueba que el centro del pavo alcance 75 °C.",
    "side": "Una tortilla de maíz caliente para acompañar el guiso."
  },
  {
    "id": 255,
    "name": "Alubias negras con pollo, calabacín y tomate ahumado",
    "desc": "El pimentón da un sabor ahumado al tomate y las alubias negras oscurecen la salsa. La pechuga picada se cuece entre los dados de calabacín.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        800,
        "g",
        "alubias negras cocidas y escurridas"
      ],
      [
        360,
        "g",
        "pechuga de pollo picada"
      ],
      [
        400,
        "g",
        "calabacín"
      ],
      [
        480,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        440,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Si partes de alubias negras secas, remójalas 12–16 horas y cuécelas en agua nueva siguiendo el envase hasta que estén tiernas. Pesa la cantidad de la receta ya cocida y escurrida. El tiempo indicado no incluye esta preparación.",
      "Disuelve el pimentón en el caldo frío en una cazuela. Agrega el ajo rallado y el tomate con su jugo. Tapa y cocina a fuego medio 7 minutos desde que empiece a hervir.",
      "Mientras tanto, lava el calabacín y retira tiras alternas de piel. Córtalo en dados de 1,5 cm. Machaca unas pocas alubias negras con un tenedor.",
      "Incorpora el pollo picado en pequeñas porciones separándolas con una espátula. Agrega el calabacín y las alubias machacadas y deja hervir suavemente 7 minutos con la tapa entreabierta.",
      "Añade las alubias restantes y cocina otros 5–6 minutos. Comprueba que el pollo alcance 75 °C en el centro y que los dados de calabacín estén tiernos pero enteros. Ajusta la sal."
    ],
    "freeze": "Congela las raciones frías sin presionar los dados de calabacín. Guarda los jugos de la verdura con el tomate para que las alubias y la pechuga se mantengan jugosas.",
    "finish": "Calienta la ración descongelada en un cazo a fuego medio 6–8 minutos. Si el calabacín ha soltado agua, destapa el último minuto para que se concentre el tomate. Comprueba que el pollo alcance 75 °C en el centro.",
    "side": "Una tortilla de maíz caliente para acompañar el guiso."
  },
  {
    "id": 256,
    "name": "Judiones con ternera, hinojo y zanahoria al azafrán",
    "desc": "Los dados de ternera se guisan despacio hasta quedar tiernos. El hinojo y la zanahoria se trituran en parte para espesar el caldo de azafrán.",
    "time": 110,
    "active": 18,
    "ingredients": [
      [
        1000,
        "g",
        "judiones de la Granja cocidos y escurridos"
      ],
      [
        480,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        320,
        "g",
        "bulbo de hinojo"
      ],
      [
        240,
        "g",
        "zanahoria"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        12,
        "ud",
        "hebras de azafrán"
      ],
      [
        940,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Trocea la ternera en dados de 2 cm. Ponla con el ajo pelado y el caldo en una cazuela. Lleva a ebullición, retira la espuma y cuece tapado a fuego lento 60–75 minutos. Repón agua caliente si la carne queda al descubierto.",
      "Lava el hinojo, retira la base dura y corta el bulbo en láminas finas. Pela la zanahoria y córtala en rodajas de medio centímetro. Desmenuza las hebras de azafrán y déjalas infusionar en un poco de caldo caliente durante 5 minutos.",
      "Añade el hinojo, la zanahoria y la infusión de azafrán a la ternera. Tapa y deja hervir suavemente 15–18 minutos, hasta que la carne alcance 75 °C en el centro y ceda al tenedor. Tritura el ajo y una parte de las verduras con un poco del caldo y devuelve la crema a la cazuela.",
      "Incorpora los judiones con un cucharón ancho. Deja que el caldo burbujee muy suavemente 7–9 minutos y mueve la cazuela por las asas para no abrir las pieles. Prueba de sal y retira del fuego."
    ],
    "freeze": "Reparte los dados de ternera en el fondo de recipientes bajos y coloca encima los judiones. Congela las porciones frías con las láminas de hinojo y el caldo de azafrán cubriendo los granos.",
    "finish": "Calienta la ración descongelada en una cazuela ancha y tapada 7–9 minutos a fuego medio. Balancea la cazuela con suavidad para mezclar el caldo sin partir los judiones. Comprueba que la ternera llegue a 75 °C en el centro.",
    "side": "Una tostada fina de pan de masa madre para acompañar la salsa de azafrán."
  },
  {
    "id": 257,
    "name": "Merluza en salsa de pimientos asados",
    "desc": "El pimiento asado se tritura con ajo y tomate. La salsa roja queda espesa y cubre los filetes de merluza sin necesidad de harina.",
    "time": 25,
    "active": 10,
    "ingredients": [
      [
        850,
        "g",
        "filetes de merluza congelados al natural"
      ],
      [
        420,
        "g",
        "pimiento rojo asado y escurrido"
      ],
      [
        200,
        "g",
        "tomate triturado"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        180,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ]
    ],
    "steps": [
      "La víspera, descongela los filetes en la nevera siguiendo el envase. Escúrrelos, comprueba que no queden espinas y pésalos ya descongelados. Mantenlos en frío hasta cocinarlos. El tiempo indicado no incluye la descongelación.",
      "Tritura el pimiento asado con el tomate, el ajo pelado, el pimentón y el caldo hasta obtener una salsa lisa. Viértela en una cazuela ancha.",
      "Lleva la salsa a ebullición. Baja el fuego y deja que burbujee 7–8 minutos con la tapa entreabierta. Remueve desde el fondo y prueba de sal.",
      "Mientras tanto, divide la merluza en trozos anchos de grosor similar. Colócalos en la salsa sin superponerlos y cúbrelos con ella.",
      "Tapa y cuece a fuego suave 5–9 minutos según el grosor. Comprueba que el centro del trozo más grueso alcance 75 °C y se mantenga por encima de 70 °C al menos 2 minutos. Retira del fuego para conservar las lascas."
    ],
    "freeze": "Coloca una capa de salsa en cada táper bajo, desliza la merluza encima con una espátula y cubre con más salsa. Enfría enseguida en la nevera y congela una vez fría.",
    "finish": "Calienta la ración descongelada en una cazuela pequeña con tapa 6–8 minutos a fuego medio-bajo. Baña la merluza con la salsa caliente sin darle la vuelta y retira cuando el centro alcance 75 °C.",
    "side": "Un poco de pan integral tostado recoge bien la crema de pimiento."
  },
  {
    "id": 258,
    "name": "Albóndigas de merluza en salsa verde",
    "desc": "El perejil y parte de los guisantes dan color a la salsa. Las albóndigas se cuecen directamente en ella para que queden tiernas.",
    "time": 40,
    "active": 20,
    "ingredients": [
      [
        800,
        "g",
        "filetes de merluza congelados al natural"
      ],
      [
        320,
        "g",
        "guisantes congelados"
      ],
      [
        160,
        "g",
        "puerro limpio"
      ],
      [
        60,
        "g",
        "miga de pan"
      ],
      [
        30,
        "g",
        "perejil fresco"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        550,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela los filetes en la nevera siguiendo el envase. Escúrrelos, comprueba que no queden espinas y pésalos ya descongelados. Mantenlos en frío hasta cocinarlos. El tiempo indicado no incluye la descongelación.",
      "Humedece la miga con un poco del caldo frío y aplástala. Corta el puerro en rodajas finas y pica el ajo. Cuécelos tapados con el caldo restante 9–10 minutos a partir del primer hervor.",
      "Mientras se cuece el puerro, seca los filetes con papel de cocina. Pica un tercio en la picadora hasta que quede pegajoso y corta el resto a cuchillo en dados muy pequeños. Mezcla ambas partes con la miga escurrida y una pizca de sal.",
      "Forma albóndigas de 3 cm con las manos húmedas y resérvalas tapadas en la nevera. Añade los guisantes al caldo y cuécelos el tiempo del envase desde que vuelva a hervir.",
      "Retira un tercio de los guisantes con una espumadera. Tritura el resto con el puerro, el caldo y el perejil lavado. Cuando la salsa vuelva a burbujear, coloca las albóndigas en una sola capa y cúbrelas con ella.",
      "Tapa y cocina a fuego bajo 6 minutos sin moverlas. Gíralas con cuidado, devuelve los guisantes enteros a la cazuela y cocina 5–7 minutos más, hasta que el centro de la albóndiga más grande alcance 75 °C. Mantén el centro por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Guarda las albóndigas sin apilar y deja la salsa de guisantes algo fluida porque la miga absorbe líquido. Refrigera enseguida y congela las porciones frías.",
    "finish": "Pon la ración descongelada en un cazo tapado a fuego medio-bajo 7–9 minutos. Si la salsa se ha espesado, incorpora un poco de agua. Gira las albóndigas a media cocción y comprueba que el centro alcance 75 °C.",
    "side": "Unos espárragos blancos escurridos combinan con la salsa de perejil."
  },
  {
    "id": 259,
    "name": "Merluza con alubias y espinacas al pimentón",
    "desc": "Las alubias blancas espesan el caldo de pimentón ahumado. La merluza se cocina al final sobre las espinacas para conservar las lascas.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        560,
        "g",
        "filetes de merluza congelados al natural"
      ],
      [
        640,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        240,
        "g",
        "espinacas frescas"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        25,
        "g",
        "tomate concentrado"
      ],
      [
        600,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela los filetes en la nevera siguiendo el envase. Escúrrelos, comprueba que no queden espinas y pésalos ya descongelados. Mantenlos en frío hasta cocinarlos. El tiempo indicado no incluye la descongelación.",
      "Tritura una cuarta parte de las alubias escurridas con el ajo pelado, el pimentón, el tomate concentrado y el caldo. Vierte la mezcla en una cazuela ancha y deja hervir suavemente 6 minutos.",
      "Lava y escurre las espinacas. Añádelas en tandas, dejando que pierdan volumen. Incorpora las alubias enteras y cocina con la tapa entreabierta 4 minutos a fuego medio-bajo.",
      "Divide los filetes de merluza en trozos de tamaño similar y colócalos sobre el guiso en una sola capa. Riega con el caldo y tapa.",
      "Cuece a fuego suave 5–9 minutos, hasta que el centro de la pieza más gruesa alcance 75 °C. Mantén el centro por encima de 70 °C al menos 2 minutos. Prueba de sal y balancea la cazuela para integrar los jugos."
    ],
    "freeze": "Reparte primero las alubias y las espinacas. Coloca la merluza encima y báñala con suficiente caldo para compensar el líquido que absorben las alubias. Refrigera enseguida y congela en frío.",
    "finish": "Calienta la ración descongelada con tapa a fuego medio-bajo 7–9 minutos. Si hace falta, agrega agua por el borde y levanta el caldo con una cuchara para cubrir la merluza. Comprueba que el centro del pescado alcance 75 °C.",
    "side": "Una rebanada de pan de centeno tostado va bien con el caldo ahumado."
  },
  {
    "id": 260,
    "name": "Abadejo con tomate y aceitunas negras",
    "desc": "Las aceitunas negras dan un punto salino a la salsa de tomate y orégano. El abadejo se guisa tapado en su propio jugo.",
    "time": 25,
    "active": 10,
    "ingredients": [
      [
        800,
        "g",
        "filetes de abadejo de Alaska congelados al natural"
      ],
      [
        720,
        "g",
        "tomate triturado"
      ],
      [
        100,
        "g",
        "aceitunas negras sin hueso escurridas"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        100,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela los filetes en la nevera siguiendo el envase. Escúrrelos, comprueba que no queden espinas y pésalos ya descongelados. Mantenlos en frío hasta cocinarlos. El tiempo indicado no incluye la descongelación.",
      "Ralla el ajo y mezcla en una cazuela ancha con el tomate, el caldo y el orégano. Lleva a ebullición y cocina 10–12 minutos a fuego medio con la tapa entreabierta. Remueve de vez en cuando.",
      "Corta las aceitunas por la mitad. Seca los filetes de abadejo con papel de cocina y divídelos en piezas de grosor uniforme.",
      "Incorpora las aceitunas al tomate. Haz huecos en la salsa con una cuchara y acomoda los filetes en una sola capa. Cubre cada pieza con un poco de tomate.",
      "Tapa y guisa a fuego bajo 5–8 minutos, hasta que el centro del filete más grueso alcance 75 °C. Mantén el centro por encima de 70 °C al menos 2 minutos. Prueba antes de salar porque las aceitunas ya sazonan la salsa."
    ],
    "freeze": "Congela los trozos de abadejo entre dos capas de tomate, con las aceitunas distribuidas entre las raciones. Usa recipientes bajos y refrigera enseguida antes de congelar.",
    "finish": "Calienta la ración descongelada con su salsa en un cazo tapado a fuego medio-bajo 6–8 minutos. Si el tomate se agarra al fondo, añade unas gotas de agua y mueve el cazo en círculos. Retira cuando el centro del abadejo llegue a 75 °C.",
    "side": "Prueba con judías verdes al vapor, servidas junto a la salsa de tomate."
  },
  {
    "id": 261,
    "name": "Albóndigas de merluza con zanahoria y eneldo",
    "desc": "La merluza se corta en dos texturas para que las albóndigas queden tiernas. La crema de zanahoria y eneldo lleva un toque de limón.",
    "time": 40,
    "active": 20,
    "ingredients": [
      [
        840,
        "g",
        "filetes de merluza congelados al natural"
      ],
      [
        440,
        "g",
        "zanahoria"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        60,
        "g",
        "miga de pan"
      ],
      [
        12,
        "g",
        "eneldo fresco"
      ],
      [
        20,
        "ml",
        "zumo de limón"
      ],
      [
        520,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela los filetes en la nevera siguiendo el envase. Escúrrelos, comprueba que no queden espinas y pésalos ya descongelados. Mantenlos en frío hasta cocinarlos. El tiempo indicado no incluye la descongelación.",
      "Reserva un poco del caldo frío para humedecer la miga. Pela y ralla la zanahoria, pica la cebolla y cuece ambas con el caldo restante a fuego medio, con tapa, 12–15 minutos desde que hierva.",
      "Seca la merluza con papel de cocina. Tritura la mitad en la picadora hasta que ligue. Corta el resto a cuchillo en dados de medio centímetro y mezcla las dos partes con la miga humedecida y escurrida y una pizca de sal.",
      "Forma albóndigas de unos 3 cm con las manos húmedas y resérvalas tapadas en la nevera. Tritura las verduras con su caldo hasta obtener una salsa lisa y fluida.",
      "Cuando la salsa vuelva a burbujear, coloca las albóndigas en una sola capa y cúbrelas con la crema. Tapa y deja a fuego bajo 6 minutos sin moverlas. Gíralas y cocina 5–7 minutos más, hasta que el centro de la mayor llegue a 75 °C. Mantén el centro por encima de 70 °C al menos 2 minutos.",
      "Lava y pica el eneldo. Apaga el fuego, incorpora el eneldo y el zumo de limón a la salsa y mueve la cazuela con suavidad para repartirlos. Ajusta la sal."
    ],
    "freeze": "Utiliza recipientes bajos y ajustados al tamaño de la ración para que las albóndigas queden sumergidas en la salsa de zanahoria. Enfría enseguida en la nevera y congela una vez frías.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio-bajo 7–9 minutos. Remueve la salsa de zanahoria desde el fondo y gira las albóndigas una vez. Comprueba que la más grande alcance 75 °C en el centro.",
    "side": "El brócoli al vapor combina con el limón y el eneldo de la salsa."
  },
  {
    "id": 262,
    "name": "Pescadilla con guisantes y azafrán",
    "desc": "El azafrán tiñe de dorado la salsa de cebolla y zanahoria. Los guisantes quedan enteros entre los trozos de pescadilla.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        800,
        "g",
        "filetes limpios de pescadilla descongelada"
      ],
      [
        320,
        "g",
        "guisantes congelados"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        140,
        "g",
        "zanahoria"
      ],
      [
        12,
        "ud",
        "hebras de azafrán"
      ],
      [
        500,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela los filetes en la nevera siguiendo el envase. Escúrrelos, comprueba que no queden espinas y pésalos ya descongelados. Mantenlos en frío hasta cocinarlos. El tiempo indicado no incluye la descongelación.",
      "Ralla la cebolla y la zanahoria pelada. Machaca el azafrán en un mortero. Pon las verduras con el azafrán y el caldo en una cazuela ancha y cuece con tapa a fuego medio 9–10 minutos desde el primer hervor.",
      "Tritura las verduras con su caldo hasta obtener una salsa dorada. Agrega los guisantes sin descongelarlos y cuécelos el tiempo del envase desde que la salsa vuelva a burbujear.",
      "Con una espumadera, retira los guisantes y resérvalos tapados. Corta la pescadilla en trozos anchos y colócalos en la salsa sin superponerlos. Tapa y deja a fuego suave 4–7 minutos, según el grosor.",
      "Comprueba que el centro del filete más grueso alcance 75 °C. Devuelve los guisantes al guiso y mantén el centro del pescado por encima de 70 °C al menos 2 minutos. Prueba de sal y apaga el fuego."
    ],
    "freeze": "Coloca la pescadilla en una sola capa en recipientes rígidos. Reparte los guisantes entre los trozos y cúbrelos con la salsa dorada. Refrigera enseguida y congela una vez frío.",
    "finish": "Calienta la ración descongelada en un cazo tapado a fuego medio-bajo 6–8 minutos. Baña los filetes con la salsa caliente y mueve el cazo en círculos. Retira en cuanto el centro del pescado alcance 75 °C.",
    "side": "Una rebanada de pan rústico tostada recoge bien la salsa de azafrán."
  },
  {
    "id": 263,
    "name": "Merluza en salsa de cebolla y champiñón",
    "desc": "Parte de los champiñones se tritura con la cebolla para crear una salsa cremosa. El resto queda en láminas entre los filetes de merluza.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        840,
        "g",
        "filetes de merluza congelados al natural"
      ],
      [
        400,
        "g",
        "champiñones"
      ],
      [
        260,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        0.5,
        "cdita",
        "tomillo seco"
      ],
      [
        360,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela los filetes en la nevera siguiendo el envase. Escúrrelos, comprueba que no queden espinas y pésalos ya descongelados. Mantenlos en frío hasta cocinarlos. El tiempo indicado no incluye la descongelación.",
      "Pica la cebolla y el ajo. Limpia los champiñones y corta la mitad en láminas finas. Trocea el resto y ponlo con la cebolla, el ajo, el tomillo y el caldo en una cazuela ancha.",
      "Tapa y cuece a fuego medio 10 minutos desde que rompa a hervir. Tritura hasta que la salsa esté lisa. Incorpora las láminas de champiñón y deja hervir suavemente 4 minutos sin tapa.",
      "Corta los filetes de merluza en porciones de grosor parecido. Haz huecos entre los champiñones, coloca el pescado en una sola capa y cúbrelo con la salsa.",
      "Cocina tapado a fuego bajo 5–9 minutos, según el grosor. Comprueba que el centro de la pieza más gruesa alcance 75 °C. Mantén el centro por encima de 70 °C al menos 2 minutos y ajusta la sal."
    ],
    "freeze": "Vierte parte de la salsa en el fondo del táper. Coloca la merluza, añade las láminas de champiñón y cubre con la crema restante. Enfría enseguida en la nevera y congela las porciones frías.",
    "finish": "Calienta la ración descongelada con tapa a fuego medio-bajo 6–8 minutos. Remueve la salsa alrededor de los filetes para integrar el líquido que hayan soltado los champiñones. Retira cuando el centro de la merluza alcance 75 °C.",
    "side": "Un poco de polenta cremosa preparada con agua sirve de base para la salsa de champiñones."
  },
  {
    "id": 264,
    "name": "Abadejo encebollado con tomate y pimiento verde",
    "desc": "Las cintas de pimiento verde se cuecen con la cebolla en el tomate. El abadejo se añade en trozos anchos para que conserve las lascas.",
    "time": 30,
    "active": 12,
    "ingredients": [
      [
        840,
        "g",
        "filetes de abadejo de Alaska congelados al natural"
      ],
      [
        320,
        "g",
        "cebolla"
      ],
      [
        260,
        "g",
        "pimiento verde"
      ],
      [
        500,
        "g",
        "tomate triturado"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        150,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela los filetes en la nevera siguiendo el envase. Escúrrelos, comprueba que no queden espinas y pésalos ya descongelados. Mantenlos en frío hasta cocinarlos. El tiempo indicado no incluye la descongelación.",
      "Corta la cebolla en juliana fina. Lava el pimiento, retira las semillas y córtalo en cintas de medio centímetro. Pica el ajo y ponlo con las verduras y el caldo en una cazuela ancha.",
      "Tapa y cuece a fuego medio 8 minutos desde el primer hervor. Añade el tomate y guisa 6–8 minutos con la tapa entreabierta, hasta que la cebolla esté tierna.",
      "Seca el abadejo con papel de cocina y corta los filetes en trozos anchos. Acomódalos entre las tiras de cebolla y pimiento en una sola capa y cúbrelos con la salsa.",
      "Tapa y cocina a fuego suave 5–8 minutos, según el grosor. Comprueba que el centro del trozo más grueso llegue a 75 °C. Mantén el centro por encima de 70 °C al menos 2 minutos. Retira del fuego y ajusta la sal."
    ],
    "freeze": "Coloca el abadejo entre dos capas de cebolla y tomate para que conserve el jugo. Reparte en recipientes bajos, refrigera enseguida y congela en cuanto esté frío.",
    "finish": "Calienta la ración descongelada con tapa a fuego medio-bajo 6–8 minutos. Baña el abadejo con la salsa de tomate caliente sin deshacer las piezas y retira en cuanto el centro alcance 75 °C.",
    "side": "Un poco de maíz dulce cocido contrasta con la acidez del tomate."
  },
  {
    "id": 265,
    "name": "Pollo al Jerez con cebollitas y zanahoria",
    "desc": "Una salsa oscura de cebolla y Jerez envuelve los dados de pechuga. Las cebollitas se cuecen enteras para que conserven su dulzor.",
    "time": 52,
    "active": 17,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        240,
        "g",
        "cebollitas perla peladas"
      ],
      [
        320,
        "g",
        "zanahoria"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        120,
        "ml",
        "vino de Jerez seco"
      ],
      [
        25,
        "g",
        "tomate concentrado"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        480,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y ponla en una cazuela con el tomate concentrado y parte del caldo. Tapa y deja que se ablande a fuego medio durante 9 minutos.",
      "Vierte el Jerez y cuece destapado 5 minutos. Aparta del fuego, añade el resto del caldo y tritura hasta obtener una salsa lisa.",
      "Pela la zanahoria y córtala en rodajas de 1 cm. Añádela con el tomillo y las cebollitas enteras. Tapa y deja que hierva suavemente 12 minutos.",
      "Corta el pollo en dados de 3 cm. Sumérgelos en la salsa y cuece a fuego bajo 12–15 minutos. Comprueba que las cebollitas estén tiernas y el centro del pollo alcance 75 °C."
    ],
    "freeze": "Deja las cebollitas enteras y moja bien la pechuga con la salsa. Reparte en recipientes bajos, enfría enseguida y congela en frío.",
    "finish": "Calienta la ración descongelada en un cazo tapado 7–9 minutos a fuego medio-bajo. Mueve el cazo en círculos para no romper las cebollitas. Comprueba que el pollo llegue a 75 °C en el centro.",
    "side": "Pan de pueblo tostado para recoger la salsa de Jerez."
  },
  {
    "id": 266,
    "name": "Albóndigas de pollo con calabaza y salvia",
    "desc": "La avena mantiene jugosas las albóndigas. La calabaza se tritura con salvia y se remata con pipas tostadas.",
    "time": 44,
    "active": 22,
    "ingredients": [
      [
        740,
        "g",
        "pechuga de pollo picada"
      ],
      [
        40,
        "g",
        "copos de avena finos"
      ],
      [
        560,
        "g",
        "calabaza pelada"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "salvia seca"
      ],
      [
        24,
        "g",
        "pipas de calabaza peladas para tostar"
      ],
      [
        580,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Corta la calabaza en dados pequeños y ponla en una cazuela ancha con la cebolla, el ajo, la salvia y casi todo el caldo. Tapa y cuece 16–18 minutos.",
      "Mientras tanto, humedece la avena con el caldo frío reservado. Déjala reposar 5 minutos, mézclala con el pollo picado y forma bolas de 3 cm con las manos húmedas.",
      "Cuando la calabaza se aplaste con el tenedor, aparta del fuego y tritura. Si la crema queda demasiado densa, aligérala con agua caliente.",
      "Vuelve a calentar la salsa y coloca las albóndigas en una capa. Tapa y cuece a fuego suave 14–16 minutos. Gíralas a mitad de cocción y comprueba que la mayor alcance 75 °C en el centro.",
      "Machaca ligeramente las pipas tostadas y repártelas sobre la salsa antes de apagar el fuego."
    ],
    "freeze": "Reparte las albóndigas y las pipas con una cuchara. Deja cada bola cubierta de crema para que no se reseque. Enfría las raciones en recipientes bajos y congélalas en cuanto estén frías.",
    "finish": "Pon la ración descongelada en un cazo con un chorrito de agua. Tapa, calienta a fuego bajo 8–10 minutos y gira las albóndigas en la crema hasta que alcancen 75 °C por dentro.",
    "side": "Arroz integral cocido, con un poco de crema de calabaza por encima."
  },
  {
    "id": 267,
    "name": "Pollo en salsa de nueces y apionabo",
    "desc": "El apionabo da una crema delicada con un punto de nuez. Parte de las nueces se tritura y el resto queda en trocitos.",
    "time": 40,
    "active": 16,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        400,
        "g",
        "apionabo pelado"
      ],
      [
        180,
        "g",
        "puerro limpio"
      ],
      [
        32,
        "g",
        "nueces peladas"
      ],
      [
        10,
        "g",
        "cebollino fresco"
      ],
      [
        0.5,
        "cdita",
        "pimienta negra molida"
      ],
      [
        620,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava el puerro entre las capas y córtalo en aros finos. Trocea el apionabo en dados de 1 cm. Cuece ambas verduras en el caldo, tapadas, 15–17 minutos a fuego medio.",
      "Tuesta las nueces en una sartén seca a fuego bajo 2 minutos, moviéndolas a menudo. Pícalas en trozos gruesos.",
      "Retira la cazuela del fuego. Añade la pimienta y la mayor parte de las nueces. Tritura hasta que desaparezcan las fibras del puerro.",
      "Corta el pollo en dados de 2 cm y añádelo a la crema caliente. Cuece a fuego suave 10–12 minutos, removiendo desde el fondo. Cuando alcance 75 °C en el centro, incorpora el cebollino picado y las nueces reservadas."
    ],
    "freeze": "Deja la salsa un poco fluida para que siga cremosa al enfriarse. Reparte el pollo con su salsa en táperes bajos, enfría pronto y congela en frío.",
    "finish": "Calienta la ración descongelada 6–8 minutos en un cazo a fuego medio-bajo. Mezcla la crema con una espátula para ligar la nuez de nuevo y comprueba que la pechuga alcance 75 °C en el centro.",
    "side": "Unas tostadas de centeno en tiras para mojar en la crema."
  },
  {
    "id": 268,
    "name": "Pollo a la cerveza negra con dos coles",
    "desc": "La cerveza negra aporta notas tostadas. El repollo y la lombarda se ablandan en su jugo con un toque de mostaza.",
    "time": 52,
    "active": 16,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        300,
        "g",
        "repollo limpio"
      ],
      [
        280,
        "g",
        "col lombarda"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        240,
        "ml",
        "cerveza negra tipo stout"
      ],
      [
        20,
        "g",
        "mostaza de Dijon"
      ],
      [
        15,
        "ml",
        "vinagre de manzana"
      ],
      [
        360,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta la cebolla en tiras y la lombarda en cintas de 1 cm. Ponlas en la cazuela con el vinagre y parte del caldo. Tapa y cocina 8 minutos a fuego medio.",
      "Vierte la cerveza poco a poco. Cuando baje la espuma, cuece 6 minutos con la cazuela abierta para suavizar su sabor.",
      "Corta el repollo en tiras anchas. Disuelve la mostaza en el resto del caldo y añade ambas cosas a la cazuela. Tapa y cuece a fuego medio-bajo 12 minutos.",
      "Abre huecos entre las coles y reparte el pollo en dados de 3 cm. Deja cocer tapado otros 12–15 minutos. Cuando la carne llegue a 75 °C en el centro y las coles estén tiernas, ajusta la sal."
    ],
    "freeze": "Distribuye la lombarda y el repollo sin escurrirlos. Deja el pollo debajo de las coles y cubierto de jugo. Enfría rápidamente y congela las porciones frías.",
    "finish": "Vuelca la ración descongelada en un cazo, tapa y calienta 7–9 minutos a fuego medio. Levanta las coles desde el fondo para repartir el calor y comprueba que el centro del pollo alcance 75 °C.",
    "side": "Pan integral con semillas, ligeramente tostado."
  },
  {
    "id": 269,
    "name": "Pollo con hinojo y alcaparras al limón",
    "desc": "Los gajos de hinojo conservan su forma al cocerse unidos por la base. El limón y las alcaparras alegran la salsa ligera de perejil.",
    "time": 32,
    "active": 13,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        480,
        "g",
        "bulbo de hinojo"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        36,
        "g",
        "alcaparras escurridas"
      ],
      [
        40,
        "ml",
        "zumo de limón"
      ],
      [
        14,
        "g",
        "perejil fresco"
      ],
      [
        12,
        "g",
        "almidón de maíz"
      ],
      [
        520,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Retira los tallos duros del hinojo. Corta el bulbo en gajos de 1 cm dejando algo de la base para que no se deshagan. Ralla la cebolla.",
      "Reserva un poco de caldo frío y calienta el resto con el hinojo y la cebolla. Tapa y deja hervir suavemente durante 10 minutos.",
      "Añade el pollo en dados de 2 cm y las alcaparras enjuagadas. Tapa y cocina 10–12 minutos, hasta que el pollo alcance 75 °C en el centro.",
      "Disuelve el almidón en el caldo frío. Viértelo en hilo mientras mueves la cazuela y deja burbujear 1 minuto. Apaga el fuego e incorpora el zumo de limón y el perejil picado."
    ],
    "freeze": "Coloca los gajos de hinojo en plano y cúbrelos con el pollo y toda la salsa. Enfría en recipientes bajos y congela una vez fríos.",
    "finish": "Calienta la ración descongelada tapada 6–8 minutos a fuego suave. Mueve el cazo de vez en cuando para ligar la salsa de limón sin deshacer los gajos. Comprueba que el pollo alcance 75 °C en el centro.",
    "side": "Arroz blanco cocido al que puedes añadir algo de la salsa de limón."
  },
  {
    "id": 270,
    "name": "Pollo deshilachado con tomate y aceitunas al Jerez",
    "desc": "El pollo se deshilacha en hebras gruesas que se impregnan de tomate al Jerez. Las aceitunas negras y las alcaparras dan el punto salado.",
    "time": 48,
    "active": 17,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        650,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        100,
        "g",
        "aceitunas negras sin hueso escurridas"
      ],
      [
        30,
        "g",
        "alcaparras escurridas"
      ],
      [
        100,
        "ml",
        "vino de Jerez seco"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        12,
        "g",
        "perejil fresco"
      ],
      [
        300,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pon el ajo picado y el Jerez en una cazuela. Deja hervir a fuego medio 4 minutos, añade el tomate con su jugo y el caldo y cocina 8 minutos sin tapar.",
      "Corta las pechugas a lo largo en piezas de unos 3 cm de grosor. Sumérgelas en la salsa y cuece tapadas a fuego suave 16–20 minutos. Comprueba que el centro alcance 75 °C.",
      "Saca el pollo a una fuente limpia. Mientras reposa, añade las aceitunas en rodajas y las alcaparras enjuagadas a la salsa. Reduce a fuego medio 5 minutos.",
      "Separa la pechuga con dos tenedores siguiendo la fibra. Devuelve las hebras y sus jugos a la cazuela, mezcla con el perejil picado y cuece 2 minutos más."
    ],
    "freeze": "Mezcla antes de llenar cada táper para que todas las hebras queden impregnadas. Deja el tomate jugoso, enfría rápidamente y congela en porciones frías.",
    "finish": "Pon la ración descongelada en un cazo tapado a fuego medio-bajo 6–8 minutos. Separa las hebras con una espátula y añade agua si el tomate se concentra demasiado. Comprueba 75 °C en el centro.",
    "side": "Pan integral tostado sobre el que repartir el pollo deshilachado."
  },
  {
    "id": 271,
    "name": "Pavo con castañas y berza",
    "desc": "Una parte de las castañas se deshace en el caldo de cebolla. El resto queda entero junto a la berza y el contramuslo de pavo.",
    "time": 55,
    "active": 16,
    "ingredients": [
      [
        640,
        "g",
        "contramuslo de pavo sin piel ni hueso"
      ],
      [
        280,
        "g",
        "castañas cocidas y peladas"
      ],
      [
        300,
        "g",
        "hojas de berza sin nervios gruesos"
      ],
      [
        220,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        0.5,
        "cdita",
        "pimienta negra molida"
      ],
      [
        760,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Ralla la cebolla y pica el ajo. Ponlos con un fondo de caldo y la pimienta en una cazuela honda. Tapa y deja que se ablanden 8 minutos.",
      "Corta el contramuslo en trozos de 3 cm. Añádelo con el resto del caldo y lleva a ebullición. Baja el fuego y cocina a borbotones suaves 15 minutos.",
      "Lava la berza y córtala en tiras cortas. Aplasta parte de las castañas cocidas con un poco del caldo y mezcla el puré con el guiso. Incorpora la berza y cuece tapado 12 minutos.",
      "Añade las castañas enteras y deja cocer otros 6–8 minutos. Comprueba que la berza esté tierna y la pieza mayor de pavo alcance 75 °C en el centro."
    ],
    "freeze": "Deja el caldo algo suelto porque la castaña seguirá absorbiendo líquido. Reparte las castañas enteras sin aplastarlas, enfría rápido en táperes bajos y congela en frío.",
    "finish": "Calienta la ración descongelada con un poco de agua, tapada a fuego medio-bajo 8–10 minutos. Despega la crema de castañas del fondo y comprueba 75 °C en el centro del pavo.",
    "side": "Una rebanada de pan de centeno tostado para acompañar la berza."
  },
  {
    "id": 272,
    "name": "Pavo con piquillos y aceitunas verdes",
    "desc": "Los piquillos dan a la salsa de tomate un dulzor ahumado. Unas tiras de pimiento y rodajas de aceituna quedan entre los dados de pavo.",
    "time": 29,
    "active": 12,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        320,
        "g",
        "pimientos del piquillo al natural escurridos"
      ],
      [
        90,
        "g",
        "aceitunas verdes sin hueso escurridas"
      ],
      [
        400,
        "g",
        "tomate triturado"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        280,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta parte de los piquillos en tiras anchas. Tritura los demás con el ajo pelado, el pimentón y el caldo.",
      "Vierte la mezcla en una cazuela ancha con el tomate. Deja cocer a fuego medio 9–10 minutos con la tapa entreabierta. Remueve para que la salsa se reduzca por igual.",
      "Añade la pechuga de pavo en dados de 2 cm y deja hervir suavemente 8 minutos. Corta las aceitunas en rodajas.",
      "Incorpora las aceitunas y las tiras de piquillo. Cocina otros 4–5 minutos y comprueba que la carne alcance 75 °C en el centro antes de probar de sal."
    ],
    "freeze": "Reserva salsa para cubrir las tiras de piquillo y los dados de pechuga en cada porción. Enfría enseguida y congela cuando el guiso esté frío.",
    "finish": "Pon la ración descongelada en una cazuela pequeña y calienta tapada 6–8 minutos a fuego medio-bajo. Mezcla levantando las tiras de piquillo con suavidad hasta que el pavo alcance 75 °C por dentro.",
    "side": "Arroz blanco cocido, servido junto al tomate con aceitunas."
  },
  {
    "id": 273,
    "name": "Albóndigas de pavo al vino tinto",
    "desc": "El vino tinto se reduce con cebolla y zanahoria antes de triturarlo. Las albóndigas se cuecen directamente en esta salsa con cebollitas.",
    "time": 56,
    "active": 23,
    "ingredients": [
      [
        740,
        "g",
        "pechuga de pavo picada"
      ],
      [
        44,
        "g",
        "copos de avena finos"
      ],
      [
        220,
        "ml",
        "vino tinto seco"
      ],
      [
        240,
        "g",
        "cebollitas perla peladas"
      ],
      [
        220,
        "g",
        "cebolla"
      ],
      [
        120,
        "g",
        "zanahoria"
      ],
      [
        16,
        "g",
        "perejil fresco"
      ],
      [
        440,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Ralla la cebolla y la zanahoria. Ponlas en una cazuela ancha con parte del caldo. Tapa y cocina a fuego medio 8 minutos. Vierte el vino y deja hervir destapado 8 minutos.",
      "Mezcla la avena con un poco del caldo frío y la mitad del perejil picado. Deja reposar 5 minutos. Añade el pavo picado y forma bolas de 3 cm sin prensarlas demasiado.",
      "Vierte el resto del caldo en la cazuela y tritura fuera del fuego. Añade las cebollitas enteras y cuece tapado 9–10 minutos a fuego medio.",
      "Desliza las albóndigas en la salsa. Baja el fuego y cocina 15–17 minutos con la tapa entreabierta, girándolas cuando hayan cuajado. Comprueba que alcancen 75 °C en el centro y añade el perejil restante."
    ],
    "freeze": "Acomoda las albóndigas en una capa con las cebollitas en los huecos. Cúbrelas de salsa, enfría rápidamente y congela por raciones una vez frías.",
    "finish": "Calienta la ración descongelada tapada 8–10 minutos a fuego suave. Baña las albóndigas con la salsa mientras las giras y comprueba que la mayor llegue a 75 °C en el centro.",
    "side": "Una porción de arroz integral cocido para recoger la salsa de cebolla."
  },
  {
    "id": 274,
    "name": "Pavo con judías verdes en salsa de almendra",
    "desc": "Las almendras tostadas se trituran con el blanco del puerro. Las judías verdes se añaden al final para que conserven algo de firmeza.",
    "time": 36,
    "active": 16,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        420,
        "g",
        "judías verdes redondas frescas"
      ],
      [
        56,
        "g",
        "almendra laminada"
      ],
      [
        200,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        580,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta las almendras peladas en láminas finas. Tuesta la almendra laminada en seco a fuego bajo 2–3 minutos, removiendo a menudo. Pásala a un plato en cuanto se dore.",
      "Lava el puerro y córtalo en aros finos. Cuécelo con el ajo y el caldo en una cazuela tapada 10–12 minutos. Aparta del fuego. Reserva parte de la almendra y tritura el resto con el puerro, el ajo y el caldo.",
      "Pon la crema al fuego e incorpora el pavo en dados de 2 cm. Tapa y deja cocer a fuego bajo 4 minutos.",
      "Despunta las judías y córtalas en tramos de 3 cm. Añádelas al guiso y cuece 9–10 minutos, removiendo el fondo. Cuando las judías estén tiernas y el centro del pavo alcance 75 °C, reparte la almendra reservada."
    ],
    "freeze": "Retira la cazuela en cuanto las judías estén tiernas para que no se deshagan al recalentar. Enfría las porciones cubiertas de crema en recipientes bajos y congela en frío.",
    "finish": "Calienta la ración descongelada en un cazo a fuego bajo 7–9 minutos. Si la almendra se separa, añade un hilo de agua y mezcla con suavidad. Comprueba 75 °C en el centro del pavo.",
    "side": "Un poco de pan de trigo tostado para mojar en la crema de almendra."
  },
  {
    "id": 275,
    "name": "Pavo a la mandarina con zanahorias",
    "desc": "La mandarina da brillo a la salsa de jengibre y soja. Se añaden los bastones de zanahoria antes que la pechuga para que se hagan a la vez.",
    "time": 29,
    "active": 14,
    "ingredients": [
      [
        760,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        380,
        "g",
        "zanahoria"
      ],
      [
        260,
        "ml",
        "zumo de mandarina"
      ],
      [
        1,
        "cdita",
        "ralladura de mandarina"
      ],
      [
        18,
        "g",
        "sésamo tostado"
      ],
      [
        14,
        "g",
        "jengibre fresco"
      ],
      [
        24,
        "ml",
        "salsa de soja reducida en sal"
      ],
      [
        12,
        "g",
        "almidón de maíz"
      ],
      [
        300,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pela la zanahoria y córtala en bastones de medio centímetro de grosor. Ralla el jengibre y reserva un poco del caldo frío para disolver el almidón.",
      "Pon los bastones, el resto del caldo y el jengibre en una cazuela tapada. Cocina a fuego medio 7 minutos. Mientras tanto, corta el pavo en dados de 2 cm.",
      "Incorpora el zumo de mandarina, la soja y el pavo. Cuando se recupere el hervor, baja el fuego y cuece 10–12 minutos hasta que el centro de los dados alcance 75 °C.",
      "Mezcla el almidón con el caldo frío y viértelo poco a poco, removiendo. Deja hervir 1 minuto y añade la ralladura de mandarina y el sésamo tostado."
    ],
    "freeze": "Evita reducir la salsa una vez que tenga brillo. Reparte el sésamo con el jugo de mandarina entre los táperes, enfría deprisa y congela una vez fríos.",
    "finish": "Calienta la ración descongelada tapada 6–8 minutos a fuego suave. Si la salsa parece gelatinosa, añade un poco de agua y remueve mientras se calienta. Comprueba que el pavo alcance 75 °C en el centro.",
    "side": "Arroz de grano largo cocido al vapor."
  },
  {
    "id": 276,
    "name": "Pavo con acelgas y salsa de maíz",
    "desc": "El maíz triturado forma una crema dorada que se mete entre las hebras de pavo. Las pencas de acelga se cuecen antes que las hojas.",
    "time": 48,
    "active": 19,
    "ingredients": [
      [
        700,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        420,
        "g",
        "acelgas frescas"
      ],
      [
        420,
        "g",
        "maíz dulce cocido y escurrido"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        0.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        500,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava las acelgas, separa las pencas y corta las hojas en cintas. Pica la cebolla y el ajo. Cuécelos tapados con el caldo, la cúrcuma y la mayor parte del maíz 10 minutos.",
      "Aparta la cazuela y tritura hasta obtener una crema fina. Corta la pechuga a lo largo en piezas de 3 cm de grosor y añádela a la crema con las pencas en trozos pequeños.",
      "Tapa y cocina a fuego bajo 16–20 minutos. Remueve el fondo de vez en cuando y añade un poco de agua si hace falta. Cuando el pavo alcance 75 °C en el centro, pásalo a un plato limpio.",
      "Incorpora las hojas de acelga y los granos de maíz reservados. Cuece 5 minutos mientras deshilachas la carne. Devuelve las hebras y sus jugos a la crema, mezcla y calienta 2 minutos más."
    ],
    "freeze": "Deja las hebras algo gruesas y sumérgelas en la crema de maíz para que no se sequen. Enfría enseguida en recipientes bajos y congela las porciones frías.",
    "finish": "Calienta la ración descongelada en un cazo a fuego medio-bajo 7–9 minutos. Añade un chorrito de agua y separa las hebras de pavo con una espátula. Comprueba 75 °C en todo el guiso.",
    "side": "Tortillas de maíz calientes para recoger el pavo y las acelgas."
  },
  {
    "id": 277,
    "name": "Lentejas con pollo y puerro al azafrán",
    "desc": "El puerro se cuece con el pollo para dar cuerpo al caldo de azafrán. Las pardinas y los guisantes se añaden al final.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        680,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        420,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        250,
        "g",
        "puerro limpio"
      ],
      [
        220,
        "g",
        "guisantes congelados"
      ],
      [
        1,
        "ud",
        "sobre de azafrán en hebras (0,1 g)"
      ],
      [
        780,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Calienta el caldo y aparta un poco en una taza. Desmenuza las hebras de azafrán sobre ese caldo, tapa la taza y deja que se infusionen.",
      "Lava bien el puerro y córtalo en aros gruesos. Parte las pechugas a lo largo en tiras de unos 3 cm de grosor. Cuécelas en el caldo con el puerro 16–20 minutos a fuego bajo, con la cazuela tapada.",
      "Comprueba que el pollo llegue a 75 °C en el centro y pásalo a un plato limpio. Incorpora las lentejas escurridas, los guisantes congelados y el caldo de azafrán a la cazuela.",
      "Deja hervir suavemente 7–8 minutos mientras separas la carne en hebras gruesas. Devuelve el pollo con su jugo y calienta 2 minutos más. Prueba de sal."
    ],
    "freeze": "Mezcla las hebras con las lentejas antes de repartir el guiso. Reserva caldo de azafrán para cubrir cada porción, enfría rápido en táperes bajos y congela en frío.",
    "finish": "Calienta la ración descongelada en una cazuela tapada 6–8 minutos a fuego medio. Remueve con cuidado desde abajo para conservar los aros de puerro. Comprueba 75 °C en el centro del guiso.",
    "side": "Una rebanada de pan rústico tostada con ajo."
  },
  {
    "id": 278,
    "name": "Lentejas con pavo, berenjena y albahaca",
    "desc": "La berenjena se ablanda con los jugos del tomate. El pavo picado queda repartido entre las lentejas y las hojas de albahaca.",
    "time": 35,
    "active": 14,
    "ingredients": [
      [
        700,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        420,
        "g",
        "pechuga de pavo picada"
      ],
      [
        450,
        "g",
        "berenjena"
      ],
      [
        400,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        16,
        "g",
        "albahaca fresca"
      ],
      [
        440,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava la berenjena y córtala con piel en dados de 2 cm. Ponlos con el ajo picado y parte del caldo en una cazuela ancha. Tapa y deja cocer a fuego medio 9 minutos.",
      "Añade el tomate con su jugo y el resto del caldo. Cuando hierva, incorpora la pechuga de pavo picada en porciones pequeñas y sepárala con una espátula.",
      "Cuece a fuego medio-bajo 10 minutos con la tapa entreabierta. Incorpora las lentejas y deja que se calienten suavemente otros 6 minutos.",
      "Comprueba que la carne alcance 75 °C por dentro y la berenjena esté tierna. Apaga el fuego, rasga la albahaca con las manos y mézclala con las lentejas."
    ],
    "freeze": "Reparte el guiso con una cuchara ancha para conservar los dados de berenjena. Enfría enseguida y congela cada ración fría con su salsa de tomate.",
    "finish": "Pon la ración descongelada en un cazo tapado a fuego medio-bajo 6–8 minutos. Si las lentejas han absorbido el tomate, agrega agua y mezcla con suavidad hasta alcanzar 75 °C en el centro.",
    "side": "Pan integral con la miga tostada para acompañar el tomate."
  },
  {
    "id": 279,
    "name": "Lentejas rojas con pollo al hinojo",
    "desc": "Las lentejas rojas espesan el caldo hasta formar una crema. El hinojo queda en láminas y el limón realza el sabor de las espinacas.",
    "time": 36,
    "active": 14,
    "ingredients": [
      [
        300,
        "g",
        "lentejas rojas peladas en seco"
      ],
      [
        440,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        350,
        "g",
        "bulbo de hinojo"
      ],
      [
        220,
        "g",
        "espinacas frescas"
      ],
      [
        0.5,
        "cdita",
        "cúrcuma molida"
      ],
      [
        24,
        "ml",
        "zumo de limón"
      ],
      [
        1200,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Enjuaga las lentejas en un colador fino. Retira los tallos y la base dura del hinojo y corta el bulbo en láminas de medio centímetro.",
      "Pon a calentar el caldo con el hinojo, la cúrcuma y las lentejas. Cuando empiece a hervir, retira la espuma y cocina a fuego medio-bajo 10 minutos con la tapa entreabierta.",
      "Añade el pollo en dados de 2 cm y cuece otros 10–12 minutos. Pasa una espátula por el fondo a menudo y vierte agua caliente si las lentejas se espesan demasiado.",
      "Incorpora las espinacas lavadas y cuece 3 minutos. Comprueba que el centro del pollo alcance 75 °C y las lentejas se deshagan al aplastarlas. Apaga y mezcla con el zumo de limón."
    ],
    "freeze": "Al enfriarse, la lenteja roja absorbe bastante caldo. Déjala más fluida de lo que te gustaría en el plato. Enfría en recipientes bajos y congela las porciones frías.",
    "finish": "Mezcla la ración descongelada con un poco de agua antes de ponerla al fuego. Calienta 7–9 minutos a fuego suave, removiendo desde el fondo hasta que el pollo alcance 75 °C en el centro.",
    "side": "Arroz blanco cocido para servir junto a la crema de lentejas."
  },
  {
    "id": 280,
    "name": "Lentejas con albondiguillas de pollo al Jerez",
    "desc": "Unas albondiguillas pequeñas se cuecen entre setas de ostra y zanahoria. El Jerez perfuma el caldo de las pardinas.",
    "time": 43,
    "active": 22,
    "ingredients": [
      [
        680,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        440,
        "g",
        "pechuga de pollo picada"
      ],
      [
        28,
        "g",
        "copos de avena finos"
      ],
      [
        300,
        "g",
        "setas de ostra"
      ],
      [
        220,
        "g",
        "zanahoria"
      ],
      [
        80,
        "ml",
        "vino de Jerez seco"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        660,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Mezcla los copos de avena con un poco de caldo frío y deja reposar 5 minutos. Pica la cebolla y corta la zanahoria en dados de 1 cm.",
      "Pon la cebolla y la zanahoria en una cazuela con un fondo de caldo. Tapa y cuece 8 minutos. Añade las setas en tiras y el Jerez. Cocina destapado a fuego medio 6 minutos.",
      "Mezcla la avena hidratada con el pollo picado. Con las manos húmedas forma albondiguillas de unos 2,5 cm.",
      "Vierte el resto del caldo en la cazuela y, cuando hierva, baja el fuego e incorpora las albondiguillas. Cuece tapado 9 minutos sin remover.",
      "Añade las pardinas escurridas y mueve la cazuela en círculos. Cuece 6–7 minutos más, hasta que el centro de la albondiguilla mayor alcance 75 °C."
    ],
    "freeze": "Reparte primero las albondiguillas y las setas. Añade las pardinas y el caldo hasta cubrirlas, enfría rápidamente en táperes bajos y congela en frío.",
    "finish": "Calienta la ración descongelada 7–9 minutos en un cazo tapado a fuego medio-bajo. Gira las albondiguillas con una cuchara para que el centro de todas alcance 75 °C.",
    "side": "Unas tiras de pan de centeno tostado para mojar en el caldo."
  },
  {
    "id": 281,
    "name": "Garbanzos con pollo y alcachofas a la naranja",
    "desc": "La naranja suaviza el ligero amargor de la alcachofa. Unos garbanzos triturados ligan el caldo de ajo y pimentón.",
    "time": 34,
    "active": 12,
    "ingredients": [
      [
        720,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        440,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        360,
        "g",
        "corazones de alcachofa congelados en cuartos"
      ],
      [
        140,
        "ml",
        "zumo de naranja"
      ],
      [
        1,
        "cdita",
        "ralladura de naranja"
      ],
      [
        1,
        "cdita",
        "pimentón dulce"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        540,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Enjuaga y escurre los garbanzos. Tritura una parte con el ajo pelado, el pimentón y un poco de caldo hasta conseguir una crema fina.",
      "Calienta el resto del caldo en una cazuela. Añade las alcachofas congeladas y cuece 5 minutos desde que vuelva el hervor.",
      "Corta el pollo en dados de 2 cm. Añádelo junto con la crema de garbanzos y el zumo de naranja. Tapa y cocina a fuego suave 7 minutos.",
      "Incorpora los garbanzos enteros y cuece otros 6–7 minutos. Comprueba que la alcachofa se atraviese con facilidad y el pollo alcance 75 °C en el centro. Añade la ralladura de naranja al apagar el fuego."
    ],
    "freeze": "Deja los cuartos de alcachofa enteros y apóyalos sobre los garbanzos sin apretarlos. Cubre con el caldo, enfría pronto y congela el guiso por raciones una vez frío.",
    "finish": "Calienta la ración descongelada a fuego medio-bajo 7–9 minutos con tapa. Balancea el cazo para soltar la salsa sin romper la alcachofa y comprueba que el pollo llegue a 75 °C en el centro.",
    "side": "Un poco de arroz integral cocido, servido aparte."
  },
  {
    "id": 282,
    "name": "Garbanzos con pavo y crema de castañas",
    "desc": "Las castañas se trituran con el blanco del puerro. Otras quedan en mitades junto a los garbanzos y la pechuga de pavo.",
    "time": 36,
    "active": 14,
    "ingredients": [
      [
        700,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        440,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        200,
        "g",
        "castañas cocidas y peladas"
      ],
      [
        280,
        "g",
        "puerro limpio"
      ],
      [
        0.5,
        "cdita",
        "pimienta negra molida"
      ],
      [
        720,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Abre el puerro a lo largo y enjuaga entre las capas. Pica la parte blanca y corta la parte verde tierna en aros finos. Parte las castañas por la mitad.",
      "Pon en la cazuela el blanco del puerro, la pimienta, la mayor parte de las castañas y el caldo. Cocina tapado 12 minutos a fuego medio. Aparta y tritura hasta obtener una crema ligera.",
      "Vuelve a calentar la crema y añade el pavo en dados de 2 cm y los aros verdes de puerro. Cuece suavemente 7 minutos, removiendo el fondo.",
      "Incorpora los garbanzos y las castañas reservadas. Deja cocer a fuego bajo otros 6–8 minutos, hasta que la pechuga alcance 75 °C en el centro. Aligera con agua si la crema queda demasiado espesa."
    ],
    "freeze": "Deja espacio para añadir crema a cada táper una vez repartidos los garbanzos. Enfría enseguida y congela las porciones frías con las mitades de castaña bien cubiertas.",
    "finish": "Vierte un poco de agua en el fondo del cazo y añade la ración descongelada. Calienta 7–9 minutos a fuego bajo, mezclando a menudo para que la castaña no se agarre. Comprueba 75 °C en el centro del pavo.",
    "side": "Una tostada fina de pan integral para acompañar la crema."
  },
  {
    "id": 283,
    "name": "Garbanzos con albóndigas de pollo en salsa verde",
    "desc": "Una salsa de guisantes y perejil cubre los garbanzos y las albóndigas. El ajo cocido aporta sabor sin dominar el guiso.",
    "time": 40,
    "active": 22,
    "ingredients": [
      [
        640,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        440,
        "g",
        "pechuga de pollo picada"
      ],
      [
        28,
        "g",
        "copos de avena finos"
      ],
      [
        340,
        "g",
        "guisantes congelados"
      ],
      [
        24,
        "g",
        "perejil fresco"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        680,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Humedece la avena con un poco de caldo frío y deja que se hidrate 5 minutos. Pica el perejil lavado y mezcla parte con el pollo y la avena. Forma bolas de 3 cm con las manos húmedas.",
      "Calienta el resto del caldo con el ajo laminado. Añade los guisantes congelados y cuece 7–8 minutos desde que vuelva el hervor. Aparta algunos guisantes con una espumadera.",
      "Retira la cazuela del fuego, añade el perejil restante y tritura. Calienta de nuevo la salsa, incorpora las albóndigas y cuece 9 minutos a fuego bajo con la tapa puesta.",
      "Da la vuelta a las albóndigas y añade los garbanzos escurridos y los guisantes enteros. Cocina otros 7–8 minutos. Comprueba que la albóndiga más grande alcance 75 °C en el centro."
    ],
    "freeze": "Reparte las albóndigas y los garbanzos con abundante salsa. Enfría enseguida en recipientes bajos para evitar que los guisantes sigan cociéndose y congela en frío.",
    "finish": "Calienta la ración descongelada en un cazo tapado 8–10 minutos a fuego medio-bajo. Gira las albóndigas a media cocción y evita que la salsa verde hierva con fuerza. Comprueba 75 °C en el centro de las albóndigas.",
    "side": "Pan de hogaza tostado para aprovechar la salsa de guisantes."
  },
  {
    "id": 284,
    "name": "Garbanzos con pavo al choricero",
    "desc": "La pulpa de pimiento choricero da al guiso un rojo intenso. Las hebras de pavo se mezclan con el repollo tierno y los garbanzos.",
    "time": 50,
    "active": 17,
    "ingredients": [
      [
        720,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        440,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        350,
        "g",
        "repollo limpio"
      ],
      [
        65,
        "g",
        "pulpa de pimiento choricero"
      ],
      [
        40,
        "g",
        "tomate concentrado"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "ajo"
      ],
      [
        680,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Ponlos con el tomate concentrado y parte del caldo en una cazuela tapada. Cocina a fuego medio 9 minutos.",
      "Añade la pulpa de choricero y el resto del caldo. Aparta del fuego y tritura. Corta el repollo en tiras cortas y la pechuga a lo largo en piezas de unos 3 cm de grosor.",
      "Vuelve a calentar la salsa, añade la carne y el repollo y tapa la cazuela. Cuece a fuego suave 18–22 minutos. Cuando el pavo alcance 75 °C en el centro, pásalo a una fuente limpia.",
      "Incorpora los garbanzos y deja que se calienten 6 minutos. Mientras tanto, deshilacha el pavo con dos tenedores. Mezcla las hebras y sus jugos con el guiso y deja burbujear 2 minutos más."
    ],
    "freeze": "Alterna hebras de pavo y garbanzos en cada recipiente para que la carne no quede expuesta al aire. Cubre con la salsa de choricero, enfría rápido y congela las porciones frías.",
    "finish": "Calienta la ración descongelada 7–9 minutos en un cazo tapado a fuego medio. Separa las hebras del repollo y del pavo con una cuchara para que toda la ración alcance 75 °C.",
    "side": "Un poco de pan integral con la corteza crujiente."
  },
  {
    "id": 285,
    "name": "Alubias blancas con pollo y calabacín al eneldo",
    "desc": "Las alubias blancas dan al caldo de limón una textura cremosa. Las medias lunas de calabacín y el eneldo se incorporan al final.",
    "time": 30,
    "active": 13,
    "ingredients": [
      [
        680,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        420,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        400,
        "g",
        "calabacín"
      ],
      [
        14,
        "g",
        "eneldo fresco"
      ],
      [
        36,
        "ml",
        "zumo de limón"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        620,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Ralla la cebolla y ponla con el caldo en una cazuela. Deja cocer tapada 8 minutos a fuego medio. Escurre las alubias y tritura una parte con un poco del caldo caliente en un vaso alto.",
      "Añade a la cazuela la crema de alubias y el pollo en dados de 2 cm. Cocina a fuego suave 7 minutos mientras lavas el calabacín y lo cortas con piel en medias lunas de 1 cm.",
      "Incorpora el calabacín y las alubias restantes. Tapa y deja cocer 6–7 minutos, hasta que el calabacín esté hecho pero mantenga su forma y el pollo alcance 75 °C en el centro.",
      "Pica el eneldo, apaga el fuego e incorpora el zumo de limón y la hierba picada. Mueve la cazuela con suavidad para repartir el aliño."
    ],
    "freeze": "Extiende el guiso en recipientes bajos en cuanto esté listo para cortar la cocción del calabacín. Cubre las alubias con su crema y congela tras enfriar rápidamente.",
    "finish": "Calienta la ración descongelada 6–8 minutos en un cazo tapado a fuego medio-bajo. Mueve el recipiente en lugar de aplastar las medias lunas con la cuchara. Comprueba que el pollo llegue a 75 °C en el centro.",
    "side": "Unos bastones de pan integral tostado para acompañar el caldo."
  },
  {
    "id": 286,
    "name": "Judiones con pavo y salsa de boniato",
    "desc": "La parte rallada del boniato da cuerpo a la salsa de salvia. Los dados quedan enteros entre los judiones y el pavo.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        680,
        "g",
        "judiones de la Granja cocidos y escurridos"
      ],
      [
        440,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        380,
        "g",
        "boniato pelado"
      ],
      [
        1,
        "cdita",
        "salvia seca"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        740,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y ralla una parte del boniato. Corta el resto en dados de 2 cm.",
      "Pon en la cazuela la cebolla, el boniato rallado, la salvia y el caldo. Cocina tapado 10 minutos a fuego medio. Aparta del fuego y tritura.",
      "Incorpora los dados de boniato a la crema y cuece 5 minutos. Añade el pavo en trozos de 2 cm y deja hervir suavemente otros 8 minutos. Vigila el fondo y agrega agua si la crema se concentra.",
      "Desliza los judiones escurridos en la cazuela y calienta 6–7 minutos a fuego bajo. Comprueba que el boniato esté tierno y el pavo alcance 75 °C en el centro."
    ],
    "freeze": "Reparte los judiones con un cucharón ancho para que la piel no se abra. Cubre con crema de boniato, enfría enseguida en recipientes bajos y congela las porciones frías.",
    "finish": "Pon la ración descongelada en un cazo con un chorrito de agua y tapa. Calienta 7–9 minutos a fuego bajo, balanceando el cazo para que se suelte el boniato. Comprueba 75 °C en el centro del pavo.",
    "side": "Una rebanada de pan de centeno tostada."
  },
  {
    "id": 287,
    "name": "Alubias pintas con pollo y puerro a la sidra",
    "desc": "La sidra natural equilibra el dulzor del puerro y los gajos de manzana. Unas pintas machacadas espesan el caldo de pollo.",
    "time": 38,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "judías pintas cocidas y escurridas"
      ],
      [
        440,
        "g",
        "pechuga de pollo sin piel"
      ],
      [
        240,
        "g",
        "puerro limpio"
      ],
      [
        280,
        "g",
        "manzana Golden pelada y sin corazón"
      ],
      [
        180,
        "ml",
        "sidra natural seca"
      ],
      [
        540,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava el puerro y córtalo en rodajas de 1 cm. Ponlo en la cazuela con un fondo de caldo. Tapa y deja que se ablande 7 minutos a fuego medio.",
      "Vierte la sidra y deja hervir 5 minutos sin tapa. Aplasta parte de las pintas escurridas con un tenedor y mézclalas con el resto del caldo.",
      "Añade la mezcla a la cazuela. Cuando empiece a hervir, incorpora el pollo en dados de 2 cm. Baja el fuego y deja cocer 7 minutos.",
      "Corta la manzana en gajos gruesos. Añádelos con las pintas enteras, tapa y cocina 6–8 minutos más. Apaga en cuanto la manzana esté tierna y la pechuga alcance 75 °C en el centro."
    ],
    "freeze": "Acomoda la manzana encima de las pintas y vierte el caldo por encima para conservar los gajos enteros. Enfría rápidamente y congela en cuanto las raciones estén frías.",
    "finish": "Calienta la ración descongelada 7–9 minutos en un cazo tapado a fuego medio-bajo. Mueve el cazo con suavidad para evitar que los gajos se deshagan. Comprueba que el pollo alcance 75 °C en el centro.",
    "side": "Pan de espelta tostado para recoger el caldo de sidra."
  },
  {
    "id": 288,
    "name": "Carillas con pavo y pimientos al romero",
    "desc": "Las carillas se guisan en tomate troceado con romero. El pimiento amarillo se corta en tiras anchas para que siga jugoso.",
    "time": 35,
    "active": 13,
    "ingredients": [
      [
        720,
        "g",
        "alubias carillas cocidas y escurridas"
      ],
      [
        440,
        "g",
        "pechuga de pavo fresca"
      ],
      [
        320,
        "g",
        "pimiento amarillo"
      ],
      [
        460,
        "g",
        "tomate troceado en conserva con su jugo"
      ],
      [
        1,
        "cdita",
        "romero seco"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        410,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Lava el pimiento, retira las semillas y córtalo en tiras de 1,5 cm de ancho. Lamina el ajo y ponlo con el pimiento y parte del caldo en la cazuela. Tapa y cocina 7 minutos a fuego medio.",
      "Frota el romero entre los dedos y añádelo con el tomate y su jugo. Incorpora el resto del caldo y deja burbujear 6 minutos sin la tapa.",
      "Corta la pechuga de pavo en dados de 2 cm y repártelos entre las tiras de pimiento. Tapa y deja cocer a fuego suave 7 minutos.",
      "Añade las carillas escurridas y cocina otros 6 minutos. Aplasta algunas contra la pared de la cazuela para espesar la salsa y comprueba que la carne alcance 75 °C en el centro."
    ],
    "freeze": "Deja el tomate con jugo suficiente para cubrir las carillas y las tiras de pimiento. Reparte en táperes bajos, enfría pronto y congela las porciones frías.",
    "finish": "Calienta la ración descongelada tapada 6–8 minutos a fuego medio. Añade agua si las carillas han absorbido el jugo del tomate y mueve la cazuela hasta que el pavo llegue a 75 °C en el centro.",
    "side": "Arroz integral cocido, con unas cucharadas de salsa de tomate del propio guiso."
  },
  {
    "id": 289,
    "name": "Merluza en crema de puerro, limón y eneldo",
    "desc": "El puerro se cuece hasta quedar suave y se bate con su propio caldo. El limón y el eneldo perfuman la salsa blanca que cubre los lomos.",
    "time": 35,
    "active": 14,
    "ingredients": [
      [
        920,
        "g",
        "filetes de merluza congelados al natural"
      ],
      [
        420,
        "g",
        "puerro limpio"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        6,
        "g",
        "ajo"
      ],
      [
        480,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ],
      [
        30,
        "ml",
        "zumo de limón"
      ],
      [
        10,
        "g",
        "eneldo fresco"
      ]
    ],
    "steps": [
      "La víspera, descongela el pescado en la nevera según las indicaciones del envase. Pésalo escurrido, retira las espinas y mantenlo en frío. El tiempo de descongelación va aparte.",
      "Abre los puerros a lo largo y enjuaga entre las capas. Corta la parte blanca en rodajas finas y pica la cebolla y el ajo.",
      "En una cazuela ancha pon el puerro, el ajo y la cebolla con el caldo. Tapa y deja hervir suavemente 14–16 minutos. Cuando el puerro se rompa al presionarlo, bate fuera del fuego hasta que la crema quede fina.",
      "Mezcla con la crema el zumo y la mitad del eneldo picado. Corta la merluza en trozos anchos, colócalos en la salsa caliente y báñalos con una cuchara.",
      "Cuece con tapa a fuego bajo 6–9 minutos según el grosor. Añade el resto del eneldo y mueve la cazuela en círculos. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Extiende una capa de crema bajo cada pieza y otra por encima para proteger las lascas. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta la merluza tapada 6–9 minutos a fuego bajo. Si la crema queda muy espesa, vierte una cucharada de agua por el borde y ladea el cazo. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Acompaña con arroz largo cocido aparte para recoger la crema de puerro."
  },
  {
    "id": 290,
    "name": "Bacalao con garbanzos y acelgas al humo",
    "desc": "Las pencas de acelga aportan textura y las hojas se funden con el caldo de pimentón ahumado. Unos garbanzos machacados ligan el potaje.",
    "time": 40,
    "active": 17,
    "ingredients": [
      [
        680,
        "g",
        "lomo de bacalao al punto de sal descongelado"
      ],
      [
        520,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        340,
        "g",
        "acelgas frescas"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        1.5,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        680,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Palpa el bacalao para quitar las espinas. Si lo compras congelado al natural, descongélalo la víspera en la nevera siguiendo el envase y pésalo escurrido. Resérvalo en frío. El tiempo de descongelación va aparte.",
      "Lava las acelgas, corta las pencas en trozos de 1 cm y las hojas en tiras. Pica la cebolla y el ajo. Aclara los garbanzos y déjalos escurrir.",
      "Cuece las pencas, la cebolla y el ajo en el caldo con tapa durante 12 minutos. Disuelve el pimentón en un cucharón del caldo caliente y aplasta en él una cuarta parte de los garbanzos.",
      "Devuelve esta pasta a la olla junto con el resto de garbanzos y las hojas. Guisa 5 minutos a fuego medio, removiendo desde el fondo.",
      "Parte el bacalao en dados grandes. Abre huecos entre los garbanzos y encaja las piezas. Cubre con el caldo y cocina tapado a fuego suave 6–9 minutos. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Reparte primero los garbanzos y las acelgas y asienta el bacalao encima con suficiente caldo. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta el potaje tapado 7–10 minutos a fuego medio-bajo. Levanta los garbanzos del fondo con una espátula sin romper el bacalao. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Puedes servirlo tal cual o mojar una rebanada de pan rústico en el caldo."
  },
  {
    "id": 291,
    "name": "Abadejo con hinojo, tomate y naranja",
    "desc": "Las láminas de hinojo se ablandan en una salsa de tomate con naranja. La ralladura refuerza el aroma cítrico sin aguar los jugos.",
    "time": 35,
    "active": 13,
    "ingredients": [
      [
        880,
        "g",
        "filetes de abadejo de Alaska congelados al natural"
      ],
      [
        340,
        "g",
        "bulbo de hinojo"
      ],
      [
        480,
        "g",
        "tomate triturado"
      ],
      [
        120,
        "ml",
        "zumo de naranja"
      ],
      [
        1,
        "cdita",
        "ralladura de naranja"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        180,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela el pescado en la nevera según las indicaciones del envase. Pésalo escurrido, retira las espinas y mantenlo en frío. El tiempo de descongelación va aparte.",
      "Retira el corazón duro del hinojo y corta el bulbo a lo ancho en láminas finas. Aplasta el ajo. Pon ambos en una sartén honda con el caldo y cocina tapado 8 minutos desde que hierva.",
      "Añade el tomate y el zumo de naranja. Cuece destapado a fuego medio 9–11 minutos, hasta que el hinojo esté tierno y la salsa cubra el dorso de la cuchara.",
      "Parte los filetes en dos o tres tramos y coloca los trozos de mayor grosor en el centro de la sartén. Reparte por encima el hinojo y la ralladura, solo de la parte naranja de la piel.",
      "Tapa y mantén un hervor muy suave 5–8 minutos. Baña el abadejo con el jugo sin darle la vuelta. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Intercala el hinojo entre las piezas de pescado y cúbrelas con la salsa de tomate y naranja. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Templa la salsa en un cazo a fuego bajo y calienta todo tapado entre 6 y 9 minutos. Baña con el jugo las puntas del abadejo que queden al aire. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Una guarnición de arroz integral cocido al momento le da un punto firme."
  },
  {
    "id": 292,
    "name": "Merluza con lenteja roja, jengibre y brócoli",
    "desc": "La lenteja roja se deshace hasta formar una salsa dorada. Los arbolitos de brócoli, que entran al final, quedan enteros entre los trozos de pescado.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "filetes de merluza congelados al natural"
      ],
      [
        200,
        "g",
        "lentejas rojas peladas en seco"
      ],
      [
        280,
        "g",
        "brócoli limpio"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        16,
        "g",
        "jengibre fresco"
      ],
      [
        1,
        "cdita",
        "cúrcuma molida"
      ],
      [
        900,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela el pescado en la nevera según las indicaciones del envase. Pésalo escurrido, retira las espinas y mantenlo en frío. El tiempo de descongelación va aparte.",
      "Aclara las lentejas en un colador. Pica la cebolla, ralla el jengibre pelado y divide el brócoli en ramitos pequeños. Pela el tallo y pícalo fino.",
      "Pon la cebolla, el tallo, las lentejas, el jengibre y la cúrcuma en el caldo. Cuando hierva, baja el fuego y deja cocer 15–18 minutos con la tapa entreabierta. Remueve con frecuencia, sobre todo al final.",
      "Aplasta las lentejas con una cuchara para que liguen la salsa. Si el surco que deja la cuchara tarda en cerrarse, añade un poco de agua caliente. Corta la merluza en tacos de unos 3 cm.",
      "Pon los tacos con los ramitos en la cazuela, hundiéndolos ligeramente en la crema. Tapa y deja a fuego bajo 6–9 minutos. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Deja la salsa de lentejas algo fluida porque espesa en frío. Reserva brócoli y merluza en cada porción y báñalos con la crema. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Añade un chorrito de agua y calienta tapado 7–9 minutos a fuego medio-bajo. Despega la lenteja del fondo con una espátula ancha. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Prueba con un poco de arroz basmati recién hecho si quieres aumentar los hidratos."
  },
  {
    "id": 293,
    "name": "Bacalao en salsa de calabaza asada y salvia",
    "desc": "El horno concentra la calabaza y suaviza el ajo. La crema de salvia envuelve el bacalao y deja a la vista los ramitos de coliflor.",
    "time": 55,
    "active": 17,
    "ingredients": [
      [
        840,
        "g",
        "lomo de bacalao al punto de sal descongelado"
      ],
      [
        640,
        "g",
        "calabaza pelada"
      ],
      [
        340,
        "g",
        "coliflor limpia"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "salvia seca"
      ],
      [
        420,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Palpa el bacalao para quitar las espinas. Si lo compras congelado al natural, descongélalo la víspera en la nevera siguiendo el envase y pésalo escurrido. Resérvalo en frío. El tiempo de descongelación va aparte.",
      "Calienta el horno a 210 °C. Trocea la calabaza en cubos de 2 cm y extiéndelos en una bandeja con papel de horno. Envuelve el ajo sin pelar en otro trozo de papel de horno bien cerrado.",
      "Hornea el ajo y la calabaza 24–28 minutos, girando la calabaza a media cocción. Divide la coliflor en ramitos de 2 cm y cocina en el caldo hirviendo 4 minutos. Retira los ramitos y guarda el líquido.",
      "Exprime la pulpa de ajo y bátela con la calabaza, la salvia desmenuzada y el caldo. Pasa a una cazuela amplia y calienta hasta que aparezcan burbujas pequeñas.",
      "Introduce el bacalao en porciones de grosor parecido y coloca la coliflor alrededor. Tapa y guisa 7–10 minutos a fuego suave. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Distribuye los ramitos entre las porciones de bacalao y cubre todo con crema de calabaza. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta a fuego bajo con tapa 7–10 minutos. Si la crema se ha separado, recoge un poco con un cucharón y bátela con un tenedor antes de volver a verterla. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Unas tostadas de pan integral quedan bien con el dulzor de la calabaza."
  },
  {
    "id": 294,
    "name": "Pescadilla en pepitoria de zanahoria y almendra",
    "desc": "La almendra triturada con zanahoria da cuerpo a esta versión de la pepitoria. El perejil fresco salpica de verde la salsa dorada.",
    "time": 35,
    "active": 15,
    "ingredients": [
      [
        880,
        "g",
        "filetes limpios de pescadilla descongelada"
      ],
      [
        380,
        "g",
        "zanahoria"
      ],
      [
        48,
        "g",
        "almendra cruda pelada"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        12,
        "g",
        "perejil fresco"
      ],
      [
        520,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ],
      [
        10,
        "ud",
        "hebras de azafrán"
      ]
    ],
    "steps": [
      "La víspera, descongela el pescado en la nevera según las indicaciones del envase. Pésalo escurrido, retira las espinas y mantenlo en frío. El tiempo de descongelación va aparte.",
      "Tuesta las almendras en una sartén seca a fuego medio 2–3 minutos, agitándolas hasta que desprendan aroma. Aparta y deja templar. Infusiona el azafrán en un poco de caldo caliente.",
      "Pela las zanahorias y córtalas en rodajas de 3 mm. Ponlas en una cazuela con el caldo restante, la cebolla picada y el ajo. Cuece tapado 13–15 minutos, hasta que las rodajas se rompan al aplastarlas.",
      "Añade el azafrán con su líquido y las almendras. Tritura bien, devuelve la salsa al fuego y extiende la pescadilla cortada en piezas anchas. Dobla las puntas finas para igualar los grosores.",
      "Baña con la salsa y guisa tapado 5–8 minutos a fuego lento. Espolvorea el perejil lavado y picado en el último minuto. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Evita apilar los filetes. Cubre de salsa los extremos finos y reparte toda la almendra del fondo. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Aligera la salsa con una cucharada de agua y calienta a fuego suave 6–8 minutos, con la tapa puesta y balanceando el cazo para que no se pegue. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Sirve con arroz blanco que puedas mezclar con la salsa de almendra."
  },
  {
    "id": 295,
    "name": "Lentejas pardinas con merluza y tomillo",
    "desc": "Los dados de tomate se cuecen con aros de puerro y tomillo. La pardina conserva su piel fina alrededor de las lascas de merluza.",
    "time": 35,
    "active": 15,
    "ingredients": [
      [
        680,
        "g",
        "filetes de merluza congelados al natural"
      ],
      [
        640,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        260,
        "g",
        "puerro limpio"
      ],
      [
        380,
        "g",
        "tomate"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        520,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela el pescado en la nevera según las indicaciones del envase. Pésalo escurrido, retira las espinas y mantenlo en frío. El tiempo de descongelación va aparte.",
      "Lava los puerros y córtalos en aros finos. Pica el ajo y corta los tomates en dados, reservando también el jugo. Escurre las lentejas en un colador.",
      "Cuece el puerro y el ajo con la mitad del caldo 8 minutos con tapa. Incorpora el tomate con sus jugos y el tomillo y deja reducir destapado 6 minutos.",
      "Añade las lentejas, el resto del caldo y un poco de sal si hace falta. Deja hervir suavemente 4 minutos. Corta el pescado en tacos anchos y colócalos sobre el guiso.",
      "Hunde ligeramente la merluza en el caldo y tapa. Deja que se cocine con un hervor lento 6–9 minutos. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Saca la merluza con una espumadera y rodéala con las pardinas y el caldo de puerro. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Recalienta tapado a fuego medio-bajo 7–10 minutos. Separa las lentejas del fondo con una cuchara y evita atravesar las piezas de pescado. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Las lentejas ya aportan hidratos. Si te apetece, añade una tostada fina al servir."
  },
  {
    "id": 296,
    "name": "Merluza agridulce con pasas y aceitunas",
    "desc": "El vinagre de Jerez aviva el tomate, las pasas se hinchan en la salsa y las aceitunas verdes aportan el contrapunto salado.",
    "time": 35,
    "active": 14,
    "ingredients": [
      [
        920,
        "g",
        "filetes de merluza congelados al natural"
      ],
      [
        640,
        "g",
        "tomate triturado"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        60,
        "g",
        "pasas moscatel sin semillas"
      ],
      [
        80,
        "g",
        "aceitunas verdes sin hueso escurridas"
      ],
      [
        25,
        "ml",
        "vinagre de Jerez"
      ],
      [
        1,
        "cdita",
        "orégano seco"
      ],
      [
        160,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela el pescado en la nevera según las indicaciones del envase. Pésalo escurrido, retira las espinas y mantenlo en frío. El tiempo de descongelación va aparte.",
      "Calienta el caldo y remoja en él las pasas 8 minutos. Corta las aceitunas en aros y pica muy fina la cebolla.",
      "Escurre las pasas y cuece la cebolla en el líquido del remojo durante 8 minutos con tapa. Añade el tomate, el vinagre, las pasas y el orégano.",
      "Guisa destapado 8 minutos hasta que la salsa tenga cuerpo. Agrega las aceitunas y prueba antes de salar. Divide los filetes en porciones de grosor similar.",
      "Acomoda la merluza en la salsa y báñala con el tomate de los bordes. Tapa y deja a fuego suave 6–9 minutos. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Distribuye las pasas y los aros de aceituna con la salsa alrededor del pescado. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta la ración tapada 6–9 minutos a fuego bajo, añadiendo un poco de agua si las pasas han absorbido el líquido. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Sirve con arroz largo sin condimentar para equilibrar la salsa agridulce."
  },
  {
    "id": 297,
    "name": "Abadejo en curry de espinacas y guisantes",
    "desc": "La salsa verde se hace con espinacas y una parte de los guisantes. El resto de los granos queda entero para dar contraste al pescado.",
    "time": 30,
    "active": 13,
    "ingredients": [
      [
        800,
        "g",
        "filetes de abadejo de Alaska congelados al natural"
      ],
      [
        340,
        "g",
        "espinacas frescas"
      ],
      [
        400,
        "g",
        "guisantes congelados"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        12,
        "g",
        "jengibre fresco"
      ],
      [
        2,
        "cdita",
        "curry en polvo"
      ],
      [
        450,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela el pescado en la nevera según las indicaciones del envase. Pésalo escurrido, retira las espinas y mantenlo en frío. El tiempo de descongelación va aparte.",
      "Pica la cebolla, ralla el jengibre y mézclalos en una cazuela con el caldo y el curry. Tapa y cocina 8 minutos desde que rompa a hervir.",
      "Cuece los guisantes en este caldo siguiendo el tiempo del envase. Retira la mitad con una espumadera. Añade las espinacas lavadas por tandas y deja que se ablanden 2 minutos.",
      "Bate la mezcla hasta que quede homogénea. Pasa por un colador si la piel de los guisantes se nota demasiado. Lleva de nuevo al fuego y añade el abadejo en porciones anchas.",
      "Devuelve los guisantes enteros a la cazuela. Tapa y mantén la salsa apenas burbujeando 5–8 minutos. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Reparte los guisantes entre los trozos de abadejo y extiende la salsa verde por encima. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta con tapa a fuego medio-bajo 6–9 minutos. Remueve la salsa alrededor de los filetes para que las espinacas no se agarren. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Acompaña con arroz basmati recién cocido."
  },
  {
    "id": 298,
    "name": "Pescadilla con alubias negras, lima y cilantro",
    "desc": "El caldo rojo lleva pimiento en dados y un poco de alubia triturada. El zumo de lima y el cilantro refrescan la cazuela.",
    "time": 35,
    "active": 15,
    "ingredients": [
      [
        720,
        "g",
        "filetes limpios de pescadilla descongelada"
      ],
      [
        520,
        "g",
        "alubias negras cocidas y escurridas"
      ],
      [
        280,
        "g",
        "pimiento rojo"
      ],
      [
        360,
        "g",
        "tomate triturado"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        25,
        "ml",
        "zumo de lima"
      ],
      [
        12,
        "g",
        "cilantro fresco"
      ],
      [
        360,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Si partes de alubias negras secas, remójalas 12–16 horas y cuécelas en agua nueva siguiendo el envase hasta que estén tiernas. Pesa la cantidad de la receta ya cocida y escurrida. El tiempo indicado no incluye esta preparación.",
      "La víspera, descongela el pescado en la nevera según las indicaciones del envase. Pésalo escurrido, retira las espinas y mantenlo en frío. El tiempo de descongelación va aparte.",
      "Lava el pimiento y quita las semillas. Córtalo en dados pequeños, pica el ajo y cuece ambos con el caldo durante 9 minutos con tapa.",
      "Tritura una cuarta parte de las alubias escurridas con el tomate. Añade a la cazuela junto con las alubias restantes y guisa 7 minutos a fuego medio, removiendo desde el fondo.",
      "Separa los tallos finos del cilantro lavado, pícalos y agrégalos a las alubias. Corta la pescadilla en tramos y acomódalos en huecos entre las legumbres.",
      "Cocina tapado a fuego lento 5–8 minutos. Añade el zumo de lima y las hojas picadas en el último minuto, repartiendo el caldo con una cuchara. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Reparte primero los granos y los dados de pimiento. Coloca la pescadilla en el centro y baña las piezas con el caldo. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta 7–9 minutos con tapa y a fuego medio-bajo. Añade un chorrito de agua y mueve la cazuela por las asas si el caldo se ha espesado. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Una tortilla de maíz caliente sirve para recoger las alubias."
  },
  {
    "id": 299,
    "name": "Merluza con judías verdes en salsa de azafrán",
    "desc": "La cebolla batida con azafrán forma una salsa amarilla sedosa. Las judías cortadas al bies se reparten entre las piezas de merluza.",
    "time": 40,
    "active": 15,
    "ingredients": [
      [
        880,
        "g",
        "filetes de merluza congelados al natural"
      ],
      [
        360,
        "g",
        "judías verdes redondas frescas"
      ],
      [
        380,
        "g",
        "cebolla"
      ],
      [
        6,
        "g",
        "ajo"
      ],
      [
        16,
        "ud",
        "hebras de azafrán"
      ],
      [
        560,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "La víspera, descongela el pescado en la nevera según las indicaciones del envase. Pésalo escurrido, retira las espinas y mantenlo en frío. El tiempo de descongelación va aparte.",
      "Corta las cebollas en láminas muy finas y aplasta los ajos. Desmenuza las hebras de azafrán en una taza y vierte sobre ellas un cucharón del caldo caliente.",
      "Cuece la cebolla y el ajo con el resto del caldo 15–17 minutos con tapa. Mientras tanto, despunta las judías lavadas y córtalas al bies en trozos de unos 3 cm.",
      "Bate la cebolla con la infusión de azafrán hasta obtener una salsa lisa. Devuélvela al fuego con las judías y cocina 5 minutos desde que vuelva a hervir.",
      "Coloca la merluza en trozos anchos sobre las judías y cubre con salsa. Guisa tapado 6–9 minutos a fuego bajo, hasta que las judías queden tiernas. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Coloca una cama de judías bajo cada porción y vierte el caldo de azafrán por encima de la merluza. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Recalienta en un cazo tapado 6–9 minutos a fuego bajo. Levanta las judías con una espátula para que circule la salsa. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Prueba con una rebanada de pan de centeno tostado."
  },
  {
    "id": 300,
    "name": "Bacalao con crema de alubias y cintas de puerro",
    "desc": "La mitad de las alubias se convierte en una crema espesa. El puerro se corta a lo largo para formar cintas suaves sobre el bacalao.",
    "time": 35,
    "active": 14,
    "ingredients": [
      [
        660,
        "g",
        "lomo de bacalao al punto de sal descongelado"
      ],
      [
        600,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        300,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        580,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Palpa el bacalao para quitar las espinas. Si lo compras congelado al natural, descongélalo la víspera en la nevera siguiendo el envase y pésalo escurrido. Resérvalo en frío. El tiempo de descongelación va aparte.",
      "Abre y lava los puerros. Divide la parte blanca en tramos de unos 6 cm y corta cada tramo en tiras estrechas. Pica el ajo y enjuaga las alubias.",
      "Cuece el puerro y el ajo en el caldo durante 10 minutos con tapa. Saca las cintas con pinzas y tritura el ajo y el caldo con la mitad de las alubias.",
      "Mezcla la crema con el pimentón y las alubias enteras. Recupera el hervor a fuego bajo y cocina 4 minutos. Añade un poco de agua si la crema queda demasiado espesa.",
      "Forma huecos en la crema y coloca dentro las piezas de bacalao. Reparte las cintas por encima, tapa y cocina a fuego suave 7–10 minutos. Comprueba que el centro del trozo más grueso alcance 75 °C y permanezca por encima de 70 °C al menos 2 minutos."
    ],
    "freeze": "Extiende la crema por el fondo y los lados del envase para mantener el bacalao cubierto. Reparte también las cintas de puerro. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Aligera con una cucharada de agua. Calienta tapado a fuego bajo 7–10 minutos, removiendo solo la crema que rodea las piezas. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Las alubias hacen de guarnición. Un poco de pan tostado aporta un contraste crujiente."
  },
  {
    "id": 301,
    "name": "Ternera al chocolate negro con cebollitas y portobello",
    "desc": "Una pequeña cantidad de chocolate negro acaba de ligar los jugos de el morcillo. Las cebollitas se mantienen enteras junto a los cuartos de portobello.",
    "time": 130,
    "active": 21,
    "ingredients": [
      [
        780,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        300,
        "g",
        "champiñones portobello"
      ],
      [
        260,
        "g",
        "cebollitas perla peladas"
      ],
      [
        16,
        "g",
        "chocolate negro 85 %"
      ],
      [
        38,
        "g",
        "tomate concentrado"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1,
        "cdita",
        "tomillo seco"
      ],
      [
        720,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Retira la grasa visible de el morcillo y córtala en dados de unos 3 cm. Disuelve el concentrado en el caldo, añade el ajo machacado y el tomillo y pon a hervir.",
      "Incorpora la carne. Cuando recupere el hervor, quita la espuma superficial, baja el fuego y tapa. Guisa 75–90 minutos, comprobando cada media hora que los dados sigan casi cubiertos.",
      "Limpia los portobello y córtalos en cuartos. Añade las cebollitas enteras y los hongos. Deja cocer con la tapa entreabierta 20–25 minutos. La aguja debe ceder al tenedor y superar los 75 °C en el centro. Si sigue dura, añade agua caliente y prolonga la cocción.",
      "Aparta del fuego y disuelve el chocolate picado en un cucharón del jugo caliente. Vierte la mezcla poco a poco sobre la carne, mueve la cazuela hasta que la salsa brille y ajusta la sal."
    ],
    "freeze": "Reparte las cebollitas y los champiñones con los dados de aguja y cubre la carne con su jugo oscuro. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta a fuego bajo con tapa 8–11 minutos, sin hervir a borbotones. Mueve la cazuela para que el chocolate se integre en el fondo. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Un arroz blanco sencillo absorbe la salsa de chocolate y tomillo."
  },
  {
    "id": 302,
    "name": "Ternera deshilachada con alubias rojas y repollo",
    "desc": "El morcillo se separa en hebras gruesas que se enredan con las tiras de repollo. La alubia roja da cuerpo al caldo ahumado.",
    "time": 155,
    "active": 23,
    "ingredients": [
      [
        620,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        600,
        "g",
        "alubias rojas cocidas y escurridas"
      ],
      [
        360,
        "g",
        "repollo limpio"
      ],
      [
        200,
        "g",
        "cebolla"
      ],
      [
        2,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        880,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Divide el morcillo en piezas de unos 5 cm, cortando transversalmente a la fibra. Ponlo con la cebolla picada, el ajo y el caldo en una olla. Calienta hasta que hierva y retira la espuma.",
      "Disuelve el pimentón en el caldo. Cocina a fuego muy lento con tapa 105–120 minutos. Añade agua caliente si hace falta. La carne debe superar los 75 °C por dentro y separarse al tirar con dos tenedores.",
      "Saca el morcillo y reserva tapado con un poco de jugo. Retira los nervios más gruesos del repollo, córtalo en cintas de 1 cm y cuécelo 12 minutos en el caldo.",
      "Deshilacha la carne y devuélvela a la olla junto con las alubias escurridas. Aplasta un cucharón de alubias contra la pared de la olla y deja hervir suavemente otros 7 minutos."
    ],
    "freeze": "Mezcla las hebras con el repollo y reparte por encima el caldo de alubias para que la carne no se seque. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta en un cazo tapado 7–10 minutos a fuego medio. Separa las hebras con dos tenedores y agrega agua si apenas queda caldo. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Puedes tomarlo como plato de cuchara o acompañarlo con pan de maíz."
  },
  {
    "id": 303,
    "name": "Lomo de cerdo en crema de pera y apionabo",
    "desc": "El apionabo aporta un toque de nuez a la crema de pera. Los medallones se cuecen al final para que el lomo conserve el jugo.",
    "time": 45,
    "active": 17,
    "ingredients": [
      [
        700,
        "g",
        "lomo de cerdo fresco sin grasa visible"
      ],
      [
        340,
        "g",
        "pera pelada y sin corazón"
      ],
      [
        400,
        "g",
        "apionabo pelado"
      ],
      [
        120,
        "g",
        "cebolla"
      ],
      [
        0.5,
        "cdita",
        "romero seco"
      ],
      [
        480,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y corta el apionabo pelado en cubitos de 1 cm. Pon ambos en el caldo con el romero. Cocina tapado 14 minutos desde el primer hervor.",
      "Añade la pera pelada en láminas y cuece otros 8–10 minutos. Cuando el apionabo esté blando, tritura con el caldo hasta obtener una crema que caiga con facilidad del cucharón.",
      "Quita la grasa del lomo y corta medallones de 1,5 cm. Extiende la crema en una sartén honda y lleva a ebullición suave. Acomoda las piezas en una sola capa.",
      "Tapa, cocina a fuego bajo 4 minutos, gira los medallones y sigue 3–6 minutos más según el grosor. Comprueba que la carne llegue a 75 °C en el centro y retírala del fuego."
    ],
    "freeze": "Separa los medallones con cucharadas de crema de pera y cubre también la pieza superior. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Recalienta con tapa a fuego bajo 7–9 minutos. Da la vuelta a los medallones una vez para bañarlos bien en la crema. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Sirve con unas rebanadas finas de pan de centeno."
  },
  {
    "id": 304,
    "name": "Cerdo desmigado con calabaza y alubias negras",
    "desc": "La calabaza se deshace en el mismo caldo en el que se cocina la paleta. La salsa espesa atrapa las hebras de cerdo y los granos negros.",
    "time": 135,
    "active": 21,
    "ingredients": [
      [
        590,
        "g",
        "magro de cerdo a tacos"
      ],
      [
        540,
        "g",
        "alubias negras cocidas y escurridas"
      ],
      [
        580,
        "g",
        "calabaza pelada"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1.5,
        "cdita",
        "pimentón dulce ahumado"
      ],
      [
        700,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Si partes de alubias negras secas, remójalas 12–16 horas y cuécelas en agua nueva siguiendo el envase hasta que estén tiernas. Pesa la cantidad de la receta ya cocida y escurrida. El tiempo indicado no incluye esta preparación.",
      "Retira la grasa visible de la paleta y corta la carne en trozos de 4 cm. Ponlos con la cebolla en gajos, los ajos, el pimentón y el caldo. Al hervir, retira la espuma y tapa.",
      "Mantén un hervor muy suave 65–75 minutos. Vigila que siempre haya líquido en el fondo. Incorpora la calabaza en trozos de 2 cm y cuece 25–30 minutos más.",
      "La paleta debe llegar a 75 °C y deshilacharse sin esfuerzo. Si sigue firme, prolonga la cocción. Retírala y desmígala con dos tenedores. Bate la calabaza con el caldo y la cebolla.",
      "Incorpora las alubias escurridas y la paleta desmigada. Cuece a fuego bajo 6–8 minutos removiendo con suavidad para mantener los granos enteros."
    ],
    "freeze": "Hunde las hebras de paleta bajo la crema de calabaza y deja las alubias repartidas entre las capas. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta tapado a fuego medio-bajo 7–10 minutos. Añade un chorrito de agua y arrastra el fondo con una espátula para mezclar la salsa. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Una tortilla de maíz caliente va bien para recoger el cerdo desmigado."
  },
  {
    "id": 305,
    "name": "Albóndigas de ternera en salsa de zanahoria y alubias",
    "desc": "La alubia blanca triturada vuelve cremosa la zanahoria. La miga húmeda ayuda a que las albóndigas de ternera magra se mantengan jugosas.",
    "time": 50,
    "active": 25,
    "ingredients": [
      [
        680,
        "g",
        "carne picada de ternera magra"
      ],
      [
        300,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        420,
        "g",
        "zanahoria"
      ],
      [
        140,
        "g",
        "cebolla"
      ],
      [
        55,
        "g",
        "miga de pan"
      ],
      [
        12,
        "g",
        "perejil fresco"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        660,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Pela y corta las zanahorias en rodajas finas. Reserva un chorrito de caldo frío para empapar la miga. Cuece la zanahoria y la cebolla picada con el resto del caldo en una cazuela tapada durante 16–18 minutos.",
      "Mientras tanto mezcla la ternera con la miga húmeda, el ajo rallado y la mitad del perejil picado. Con las manos limpias y húmedas forma albóndigas de unos 3 cm. Déjalas en la nevera y lava los utensilios usados con la carne cruda.",
      "Añade las alubias escurridas a la zanahoria, cuece 4 minutos y tritura hasta obtener una salsa lisa. Si la cuchara deja surcos profundos, aligera con agua caliente.",
      "Cuando vuelva a burbujear, coloca las albóndigas en una capa. Tapa y deja a fuego lento 12–16 minutos, girándolas a mitad de cocción. Comprueba que la más grande llegue a 75 °C en el centro. Añade el resto del perejil."
    ],
    "freeze": "Reparte las albóndigas sin apretarlas y llena los huecos con la crema de zanahoria y alubias. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta la crema y las albóndigas tapadas a fuego medio-bajo durante 8–11 minutos. Gira cada pieza para que se caliente de manera uniforme. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Puedes añadir macarrones recién cocidos al servir."
  },
  {
    "id": 306,
    "name": "Morcillo con garbanzos y berza en caldo de tomate",
    "desc": "Las hojas de berza se cortan en tiras y se guisan en el caldo de morcillo. Una cucharada de garbanzo machacado espesa cada plato.",
    "time": 145,
    "active": 19,
    "ingredients": [
      [
        600,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        520,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        320,
        "g",
        "hojas de berza sin nervios gruesos"
      ],
      [
        420,
        "g",
        "tomate triturado"
      ],
      [
        10,
        "g",
        "ajo"
      ],
      [
        1,
        "ud",
        "hoja de laurel"
      ],
      [
        800,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Corta el morcillo en cubos de 3 cm. Cúbrelo con el caldo, el ajo partido y el laurel. Lleva a ebullición, retira la espuma y cuece con tapa a fuego bajo 80–95 minutos.",
      "Lava la berza, quita los nervios gruesos y apila las hojas para cortarlas en cintas finas. Incorpóralas al guiso con el tomate y cuece 22–26 minutos, hasta que la carne supere los 75 °C y esté tierna al pincharla.",
      "Retira el laurel. Machaca un cuarto de los garbanzos con el ajo cocido y un poco de caldo hasta obtener una pasta.",
      "Mezcla la pasta con el guiso y añade los garbanzos enteros escurridos. Deja cocer otros 7–9 minutos a fuego suave. Prueba de sal y comprueba que la berza esté tierna."
    ],
    "freeze": "Coloca la carne en el centro de la ración y vierte los garbanzos, la berza y suficiente caldo sobre los dados. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Lleva el potaje a hervor suave con tapa 8–11 minutos. Remueve la berza desde el fondo y añade un poco de agua si se ha espesado demasiado. Comprueba que toda la ración llegue a 75 °C.",
    "side": "El garbanzo aporta hidratos. Si te apetece, añade una tostada de pan rústico."
  },
  {
    "id": 307,
    "name": "Carrilleras con lombarda y manzana a la sidra",
    "desc": "La lombarda se vuelve muy tierna en los jugos de la carrillera. La manzana rallada da brillo a la salsa morada de sidra.",
    "time": 155,
    "active": 21,
    "ingredients": [
      [
        640,
        "g",
        "carrilleras de cerdo sin hueso ni grasa exterior"
      ],
      [
        520,
        "g",
        "col lombarda"
      ],
      [
        260,
        "g",
        "manzana Golden pelada y sin corazón"
      ],
      [
        250,
        "ml",
        "sidra natural seca"
      ],
      [
        160,
        "g",
        "cebolla"
      ],
      [
        20,
        "ml",
        "vinagre de manzana"
      ],
      [
        540,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Retira las telillas y la grasa exterior de las carrilleras. Colócalas en una cazuela ajustada con la cebolla en tiras y la sidra. Deja hervir destapado 5 minutos.",
      "Agrega el caldo hasta casi cubrirlas. Tapa y deja a fuego muy bajo 80–90 minutos. Gira las piezas de vez en cuando y añade un poco de agua si hace falta.",
      "Retira el tronco de la lombarda y córtala muy fina. Ralla la manzana y mezcla con el vinagre. Añade ambas a la cazuela y cocina tapado 35–45 minutos más.",
      "La carne debe superar los 75 °C en el centro y dejar entrar un tenedor sin resistencia. Si hace falta, cuece algo más. Retira las carrilleras, aplasta la manzana contra el fondo y deja reducir el jugo 4 minutos antes de devolver la carne."
    ],
    "freeze": "Forma un lecho de lombarda y manzana y apoya las carrilleras sobre él. Cúbrelas con los jugos de sidra. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta la carne con tapa a fuego bajo 9–12 minutos. Al empezar a fundirse el jugo, gira las carrilleras y riega la superficie. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Un arroz integral sencillo contrasta con la lombarda melosa."
  },
  {
    "id": 308,
    "name": "Redondo de ternera con naranja y aceitunas verdes",
    "desc": "El redondo se corta en lonchas finas y vuelve a la cazuela con cintas de zanahoria. Las aceitunas equilibran la salsa de naranja.",
    "time": 115,
    "active": 25,
    "ingredients": [
      [
        760,
        "g",
        "ternera magra sin grasa visible"
      ],
      [
        240,
        "ml",
        "zumo de naranja"
      ],
      [
        100,
        "g",
        "aceitunas verdes sin hueso escurridas"
      ],
      [
        280,
        "g",
        "zanahoria"
      ],
      [
        220,
        "g",
        "cebolla"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        640,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Pica la cebolla y el ajo. Con un pelador saca cintas de la mitad de la zanahoria y resérvalas. Corta el resto en rodajas. Coloca el filete de ternera limpio en una cazuela estrecha con las rodajas, la cebolla, el ajo y el caldo.",
      "Cuando empiece a hervir, tapa y cocina a fuego muy bajo 60–80 minutos, girando la pieza cada 20 minutos. Añade agua caliente si es necesario. Comprueba con una sonda que la parte central alcance 75 °C y que la carne esté tierna.",
      "Deja reposar la carne tapada 10 minutos. Bate las verduras con el jugo, incorpora el zumo y reduce destapado 6 minutos. Agrega las cintas y las aceitunas en rodajas y guisa 3 minutos más.",
      "Corta el filete de ternera en lonchas finas en sentido contrario a las fibras. Devuelve las lonchas y sus jugos a la cazuela y baña con la salsa caliente durante 2 minutos."
    ],
    "freeze": "Intercala la salsa entre las lonchas para que no se peguen. Reparte las cintas y las aceitunas antes de cubrir con el resto de jugo. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Coloca las lonchas y la salsa en una sartén tapada a fuego bajo 6–9 minutos. Separa las lonchas con pinzas a mitad del calentamiento. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Acompaña con pan integral para mojar en el jugo de naranja."
  },
  {
    "id": 309,
    "name": "Ternera en crema de apio con castañas y salvia",
    "desc": "El puerro y el apio se trituran con los jugos de el morcillo. Las castañas enteras o en mitades se bañan en esta crema con un toque de salvia.",
    "time": 125,
    "active": 20,
    "ingredients": [
      [
        740,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        300,
        "g",
        "castañas cocidas y peladas al natural"
      ],
      [
        240,
        "g",
        "apio"
      ],
      [
        200,
        "g",
        "puerro limpio"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        0.5,
        "cdita",
        "salvia seca"
      ],
      [
        760,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Limpia el puerro entre las capas y pícalo con el ajo. Retira las hebras gruesas del apio, corta los tallos en medias lunas y reserva la mitad para el final.",
      "Pon el morcillo limpia en dados de 3 cm con el caldo, el puerro, la salvia, el ajo y la mitad del apio. Lleva a ebullición, retira la espuma y cocina a fuego muy suave 75–90 minutos con tapa.",
      "Añade el apio reservado y deja cocer 12–15 minutos. La aguja debe superar los 75 °C y deshacerse al presionarla con un tenedor. Si hace falta, prolonga la cocción.",
      "Retira los dados de carne y unas rodajas de apio. Tritura las verduras restantes con la mitad del caldo y añade el resto poco a poco. Incorpora las castañas cocidas en mitades, la carne y las rodajas reservadas. Cuece otros 5–7 minutos a fuego bajo, removiendo desde el fondo."
    ],
    "freeze": "Deja la salsa un poco suelta para compensar el almidón de la castaña. Reparte las mitades entre los dados y cubre con la crema. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Añade una cucharada de agua. Calienta tapado a fuego bajo 8–10 minutos y mezcla la crema con movimientos suaves para conservar los trozos de castaña. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Las castañas hacen de guarnición. Prueba con judías verdes al vapor si quieres añadir verdura."
  },
  {
    "id": 310,
    "name": "Lomo guisado con ciruelas y almendras",
    "desc": "Las ciruelas ablandadas en el caldo enriquecen la salsa de cebolla. Unas láminas de almendra se mezclan con las tiras de lomo.",
    "time": 40,
    "active": 17,
    "ingredients": [
      [
        640,
        "g",
        "lomo de cerdo fresco sin grasa visible"
      ],
      [
        100,
        "g",
        "ciruelas pasas sin hueso"
      ],
      [
        12,
        "g",
        "almendra laminada"
      ],
      [
        340,
        "g",
        "cebolla"
      ],
      [
        20,
        "ml",
        "vinagre de manzana"
      ],
      [
        0.5,
        "cdita",
        "pimienta negra molida"
      ],
      [
        480,
        "ml",
        "caldo de pollo (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Corta las almendras peladas en láminas finas. Tuesta las almendras 1–2 minutos en una sartén seca, moviéndolas a menudo. Retíralas. Corta la cebolla en juliana fina y parte las ciruelas por la mitad.",
      "Cuece la cebolla con el caldo, el vinagre y la pimienta 14 minutos con tapa. Incorpora las ciruelas y cocina otros 6 minutos. Tritura un tercio de la salsa con algo de cebolla y ciruela y devuelve al fuego.",
      "Retira la grasa del lomo y córtalo a través de la fibra en tiras de unos 2 cm de ancho. Introdúcelas en la salsa burbujeante separando unas de otras.",
      "Tapa y guisa a fuego bajo 6–9 minutos, removiendo a mitad de cocción. Comprueba que la tira más gruesa llegue a 75 °C en el centro. Añade las almendras laminadas y retira del fuego."
    ],
    "freeze": "Reparte las ciruelas con las almendras y sumerge las tiras de cerdo en la salsa de cebolla. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Recalienta con tapa a fuego bajo 6–9 minutos. Separa las tiras cuando se afloje la salsa y añade un poco de agua si las ciruelas han absorbido el jugo. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Sirve con arroz largo para aprovechar la salsa de ciruela."
  },
  {
    "id": 311,
    "name": "Ternera a la mostaza con puerro y coliflor",
    "desc": "Unos ramitos de coliflor triturados dan cremosidad al caldo sin usar nata. Los granos de mostaza quedan visibles entre los aros de puerro.",
    "time": 125,
    "active": 19,
    "ingredients": [
      [
        760,
        "g",
        "morcillo de ternera sin hueso"
      ],
      [
        300,
        "g",
        "puerro limpio"
      ],
      [
        480,
        "g",
        "coliflor limpia"
      ],
      [
        44,
        "g",
        "mostaza a la antigua"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        760,
        "ml",
        "caldo de carne diluido (1 pastilla por litro de agua)"
      ]
    ],
    "steps": [
      "Lava el puerro y corta en aros, reservando un tercio de la parte blanca. Trocea el morcillo limpia en dados de 3 cm y ponla con el resto del puerro, el ajo y el caldo en una cazuela.",
      "Lleva a ebullición, retira la espuma y tapa. Guisa a fuego lento 80–95 minutos, reponiendo agua caliente si es necesario. Espera a que la carne llegue a 75 °C en el centro y ceda al tenedor.",
      "Separa la coliflor en ramitos, añade a la olla junto con el puerro reservado y cuece 9–12 minutos. Saca la mitad de la coliflor con un cucharón del caldo y bátela hasta dejarla lisa.",
      "Mezcla la mostaza con la crema de coliflor y viértela sobre el guiso. Cocina 3 minutos a fuego lento, moviendo la cazuela por las asas para no deshacer los ramitos."
    ],
    "freeze": "Reparte los ramitos de coliflor a los lados de los dados de ternera y cúbrelos con la salsa de mostaza. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Calienta a fuego medio-bajo 8–11 minutos con tapa. Si la crema se separa, remueve con una cuchara alrededor de las piezas de carne. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Sirve con una tostada de pan de cereales."
  },
  {
    "id": 312,
    "name": "Cordero con lenteja roja, zanahoria y jengibre",
    "desc": "La lenteja roja se deshace en el caldo del cordero y lo vuelve espeso. El jengibre fresco perfuma los dados de zanahoria.",
    "time": 110,
    "active": 20,
    "ingredients": [
      [
        600,
        "g",
        "pierna de cordero deshuesada sin grasa visible"
      ],
      [
        200,
        "g",
        "lentejas rojas peladas en seco"
      ],
      [
        320,
        "g",
        "zanahoria"
      ],
      [
        18,
        "g",
        "jengibre fresco"
      ],
      [
        180,
        "g",
        "cebolla"
      ],
      [
        1,
        "cdita",
        "cúrcuma molida"
      ],
      [
        8,
        "g",
        "ajo"
      ],
      [
        1080,
        "ml",
        "caldo de verduras (mitad caldo, mitad agua)"
      ]
    ],
    "steps": [
      "Limpia la pierna de grasa visible, córtala en dados de 2–3 cm y ponlos con la cebolla y el ajo picados en una cazuela. Añade tres cuartas partes del caldo y calienta hasta hervir.",
      "Retira la espuma, incorpora la cúrcuma y la mitad del jengibre rallado. Tapa y cocina a fuego lento 55–70 minutos, o hasta que la carne empiece a ceder al tenedor.",
      "Aclara las lentejas en un colador. Pela la zanahoria y córtala en dados de 1 cm. Añade ambas junto con el resto del caldo caliente y cuece 18–22 minutos con la tapa entreabierta.",
      "Remueve con frecuencia para despegar la lenteja del fondo. Añade el jengibre restante en los últimos 3 minutos. Comprueba que la carne esté tierna y alcance 75 °C en el centro. Aligera con agua si la salsa queda demasiado densa."
    ],
    "freeze": "Reparte los dados de cordero y zanahoria con la lenteja todavía fluida, dejando un pequeño espacio en la parte superior de cada recipiente. Enfría enseguida en la nevera en envases bajos y congela las porciones ya frías.",
    "finish": "Descongela una porción en la nevera. Añade un chorrito de agua y calienta tapado 8–11 minutos a fuego bajo. Remueve desde el fondo cada dos minutos para que la lenteja no se agarre. Comprueba que toda la ración llegue a 75 °C.",
    "side": "Se puede tomar tal cual. Si necesitas más hidratos, acompaña con arroz basmati cocido aparte."
  },
  {
    "id": 518,
    "name": "Arroz con pollo asado y pimientos",
    "quick": "Microondas",
    "section": "Arroces",
    "desc": "Un vasito de arroz, una bandeja de pollo ya asado y una lata pequeña de pimientos. El tomate deja el arroz jugoso.",
    "time": 5,
    "active": 3,
    "ingredients": [
      [
        500,
        "g",
        "arroz blanco en vasito"
      ],
      [
        560,
        "g",
        "tiras de pechuga de pollo asada"
      ],
      [
        240,
        "g",
        "pimiento rojo asado y escurrido"
      ],
      [
        160,
        "g",
        "tomate frito sin azúcares añadidos"
      ]
    ],
    "steps": [
      "Calienta el vasito de arroz en el microondas siguiendo el envase. Mientras tanto, escurre el pimiento.",
      "En un bol apto para microondas mezcla el pollo, el pimiento y el tomate. Tapa sin cerrar herméticamente y calienta según las indicaciones del pollo. Remueve a mitad.",
      "Cuando esté bien caliente, incorpora el arroz y suelta los granos con un tenedor."
    ],
    "side": "Usa el mismo bol para calentar y comer. El peso del arroz corresponde al vasito ya cocido.",
    "freeze": "",
    "finish": ""
  },
  {
    "id": 519,
    "name": "Alubias con atún, maíz y limón",
    "quick": "Sin cocinar",
    "section": "Ensaladas",
    "desc": "Un plato frío de cuchara con dos latas pequeñas de atún. El jugo de los tomates y el limón hacen de aliño.",
    "time": 5,
    "active": 5,
    "ingredients": [
      [
        800,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        480,
        "g",
        "atún al natural escurrido"
      ],
      [
        400,
        "g",
        "tomates cherry"
      ],
      [
        280,
        "g",
        "maíz dulce escurrido"
      ],
      [
        40,
        "ml",
        "zumo de limón"
      ]
    ],
    "steps": [
      "Aclara las alubias y escúrrelas junto con el maíz. Escurre también el atún.",
      "Lava y parte los tomates en dos. Aprieta unos cuantos contra el fondo del bol con el zumo de limón.",
      "Añade las alubias y el maíz. Incorpora el atún en lascas y mezcla con suavidad."
    ],
    "side": "Si lo llevas al taller, guarda el aliño aparte y mantén el recipiente refrigerado hasta comer.",
    "freeze": "",
    "finish": ""
  },
  {
    "id": 520,
    "name": "Wrap integral de pavo y pimiento asado",
    "quick": "Sin cocinar",
    "section": "Fajitas",
    "desc": "El queso de untar sujeta el relleno. Con el pimiento bien escurrido puedes comer estos rollitos con la mano.",
    "time": 5,
    "active": 5,
    "ingredients": [
      [
        360,
        "g",
        "tortillas de trigo integrales"
      ],
      [
        480,
        "g",
        "pechuga de pavo en lonchas"
      ],
      [
        240,
        "g",
        "pimiento rojo asado y escurrido"
      ],
      [
        120,
        "g",
        "queso de untar ligero"
      ]
    ],
    "steps": [
      "Usa tortillas listas para comer. Escurre el pimiento y seca las tiras con papel de cocina.",
      "Reparte el queso sobre las tortillas. Coloca el pavo y las tiras de pimiento en el centro, sin llegar a los bordes.",
      "Dobla los lados hacia dentro, enrolla bien y corta en diagonal."
    ],
    "side": "Para llevar, envuelve cada rollito con la unión hacia abajo y consérvalo en frío.",
    "freeze": "",
    "finish": ""
  },
  {
    "id": 521,
    "name": "Pan de cristal con serrano y queso de Burgos",
    "quick": "Sin cocinar",
    "section": "Tostas",
    "desc": "Un pan de cristal abierto en dos, medio paquete de jamón y queso fresco. El tomate va directamente sobre la miga.",
    "time": 5,
    "active": 5,
    "ingredients": [
      [
        240,
        "g",
        "pan de cristal redondo"
      ],
      [
        180,
        "g",
        "jamón serrano en lonchas"
      ],
      [
        500,
        "g",
        "queso fresco de Burgos 0 %"
      ],
      [
        400,
        "g",
        "tomate"
      ]
    ],
    "steps": [
      "Lava el tomate, pártelo y rállalo por la cara gruesa del rallador.",
      "Abre el pan y reparte la pulpa entre las dos mitades. Escurre el queso y córtalo en rodajas.",
      "Coloca el queso y termina con las lonchas de jamón dobladas."
    ],
    "side": "Monta las dos tostas justo antes de comer para conservar la corteza crujiente.",
    "freeze": "",
    "finish": ""
  },
  {
    "id": 522,
    "name": "Triángulos de pollo con salsa mexicana",
    "quick": "Sartén",
    "section": "Fajitas",
    "desc": "Una quesadilla crujiente por fuera y jugosa por dentro. La salsa mexicana aporta el toque picante.",
    "time": 10,
    "active": 6,
    "ingredients": [
      [
        360,
        "g",
        "tortillas de trigo integrales"
      ],
      [
        400,
        "g",
        "tiras de pechuga de pollo asada"
      ],
      [
        200,
        "g",
        "maíz dulce escurrido"
      ],
      [
        80,
        "g",
        "mozzarella rallada"
      ],
      [
        160,
        "g",
        "salsa mexicana"
      ]
    ],
    "steps": [
      "Escurre el maíz y trocea las tiras de pollo ya asadas. Mezcla ambos con la salsa mexicana.",
      "Extiende una tortilla en una sartén antiadherente. Reparte la mitad del queso, el relleno y el resto del queso. Cubre con la segunda tortilla.",
      "Tapa y calienta a fuego medio-bajo 3 minutos. Dale la vuelta con ayuda de un plato y dora 2–3 minutos más, hasta que el centro esté bien caliente."
    ],
    "side": "Deja un borde libre al montar la quesadilla. Espera medio minuto antes de cortarla en triángulos.",
    "freeze": "",
    "finish": ""
  },
  {
    "id": 523,
    "name": "Garbanzos de cuchara con atún y espinacas",
    "quick": "Cazo",
    "section": "Guisos",
    "desc": "Potaje corto con garbanzos de bote. Al aplastar unos cuantos se espesa el caldo sin usar harina.",
    "time": 10,
    "active": 4,
    "ingredients": [
      [
        800,
        "g",
        "garbanzos cocidos y escurridos"
      ],
      [
        480,
        "g",
        "atún al natural escurrido"
      ],
      [
        600,
        "g",
        "tomate tamizado sin piel"
      ],
      [
        240,
        "g",
        "espinacas frescas"
      ],
      [
        400,
        "ml",
        "caldo de pollo"
      ]
    ],
    "steps": [
      "Aclara y escurre los garbanzos. Ponlos en un cazo con el caldo y el tomate. Tapa y lleva a ebullición.",
      "Aplasta una cucharada de garbanzos contra la pared del cazo. Añade las espinacas lavadas y cuece 3 minutos.",
      "Incorpora el atún escurrido en trozos grandes. Mantén un hervor suave 2 minutos y retira."
    ],
    "side": "Deja un poco de caldo extra en cada ración para que el atún conserve la jugosidad.",
    "freeze": "Reparte en recipientes poco profundos con el atún cubierto por el caldo. Enfría y congela por raciones.",
    "finish": "Calienta a fuego suave, removiendo desde el fondo. Si ha espesado, incorpora un poco de agua y comprueba que llegue a 75 °C en el centro."
  },
  {
    "id": 524,
    "name": "Revuelto de pavo y espinacas con pan integral",
    "quick": "Sartén",
    "section": "Revueltos",
    "desc": "Dos huevos, pavo en lonchas y un puñado de espinacas. El panecillo integral ya está incluido en la ración.",
    "time": 10,
    "active": 8,
    "ingredients": [
      [
        8,
        "ud",
        "huevo M"
      ],
      [
        360,
        "g",
        "pechuga de pavo en lonchas"
      ],
      [
        280,
        "g",
        "espinacas frescas"
      ],
      [
        180,
        "g",
        "panecillo integral"
      ]
    ],
    "steps": [
      "Corta el pavo en tiras y bate los huevos. Lava y escurre las espinacas.",
      "En una sartén antiadherente, tapa las espinacas húmedas 2 minutos a fuego medio. Destapa, deja evaporar el agua y añade el pavo.",
      "Añade el huevo. Remueve a fuego medio-bajo con una espátula hasta que esté completamente cuajado. Sirve con el pan."
    ],
    "side": "Abre el panecillo y usa las dos mitades para recoger el revuelto.",
    "freeze": "",
    "finish": ""
  },
  {
    "id": 525,
    "name": "Pizza de sartén con atún y pimientos",
    "quick": "Sartén",
    "section": "Pizzas",
    "desc": "Una tortilla integral hace de base fina. La tapa ayuda a fundir la mozzarella sin encender el horno.",
    "time": 10,
    "active": 6,
    "ingredients": [
      [
        180,
        "g",
        "tortillas de trigo integrales"
      ],
      [
        480,
        "g",
        "atún al natural escurrido"
      ],
      [
        120,
        "g",
        "tomate frito sin azúcares añadidos"
      ],
      [
        100,
        "g",
        "mozzarella rallada"
      ],
      [
        240,
        "g",
        "pimiento rojo asado y escurrido"
      ]
    ],
    "steps": [
      "Escurre muy bien el atún y el pimiento. Tuesta la tortilla en una sartén antiadherente durante 1 minuto y dale la vuelta.",
      "Baja el fuego. Extiende una capa fina de tomate, reparte el atún en lascas y coloca el pimiento y la mozzarella.",
      "Tapa 3–4 minutos a fuego bajo, hasta fundir el queso. Destapa y deja la base crujiente un minuto más."
    ],
    "side": "Pasa la pizza a una tabla y córtala con tijeras. Si haces varias, cocina una por tanda.",
    "freeze": "",
    "finish": ""
  },
  {
    "id": 526,
    "name": "Raviolis de ricotta con pollo y tomate",
    "quick": "Cazo",
    "section": "Pasta",
    "desc": "Media bandeja de pasta fresca por persona. La salsa se prepara en el mismo cazo y envuelve los raviolis sin romperlos.",
    "time": 15,
    "active": 6,
    "ingredients": [
      [
        500,
        "g",
        "raviolis frescos de ricotta y espinacas"
      ],
      [
        400,
        "g",
        "tiras de pechuga de pollo asada"
      ],
      [
        400,
        "g",
        "tomate frito sin azúcares añadidos"
      ]
    ],
    "steps": [
      "Pon a hervir agua en un cazo tapado. Cuece la pasta fresca el tiempo que indique el paquete.",
      "Escurre los raviolis reservando un poco del agua. En el cazo mezcla el tomate y el pollo asado con una cucharada de esa agua.",
      "Calienta 2–3 minutos o lo indicado en el envase del pollo. Cuando esté bien caliente, vuelve a incorporar la pasta y mezcla durante 30 segundos."
    ],
    "side": "Pesa la pasta fresca antes de cocerla. Agita el cazo suavemente en vez de remover con fuerza.",
    "freeze": "",
    "finish": ""
  },
  {
    "id": 527,
    "name": "Lentejas rápidas con jamón y pimiento",
    "quick": "Cazo",
    "section": "Guisos",
    "desc": "El pimiento asado da sabor al caldo desde el primer minuto. Las lentejas ya vienen cocidas y solo necesitan un hervor corto.",
    "time": 15,
    "active": 5,
    "ingredients": [
      [
        800,
        "g",
        "lentejas cocidas y escurridas"
      ],
      [
        360,
        "g",
        "jamón cocido en lonchas"
      ],
      [
        240,
        "g",
        "pimiento rojo asado y escurrido"
      ],
      [
        400,
        "g",
        "tomate tamizado sin piel"
      ],
      [
        600,
        "ml",
        "caldo de pollo"
      ]
    ],
    "steps": [
      "Corta el pimiento escurrido y el jamón en tiras. Pon el pimiento, el tomate y el caldo en un cazo y lleva a ebullición.",
      "Aclara las lentejas, escúrrelas y échalas al cazo. Cuece a fuego suave 5 minutos.",
      "Chafa algunas lentejas con el dorso de la cuchara. Añade el jamón y cuece otros 2 minutos."
    ],
    "side": "Para dos raciones, usa un tarro de 400 g de lentejas escurridas.",
    "freeze": "Guarda cada ración con suficiente caldo para cubrir las lentejas. Enfría en recipientes bajos y congela.",
    "finish": "Recalienta con unas cucharadas de agua y remueve con suavidad hasta que alcance 75 °C en el centro."
  },
  {
    "id": 528,
    "name": "Guisantes con serrano, champiñones y huevo",
    "quick": "Sartén",
    "section": "Huevos",
    "desc": "El huevo se cuaja encima de los guisantes. Los champiñones se cocinan en su propio jugo, sin añadir aceite.",
    "time": 15,
    "active": 8,
    "ingredients": [
      [
        800,
        "g",
        "guisantes en conserva escurridos"
      ],
      [
        180,
        "g",
        "jamón serrano en lonchas"
      ],
      [
        480,
        "g",
        "champiñones"
      ],
      [
        4,
        "ud",
        "huevo M"
      ]
    ],
    "steps": [
      "Limpia y lamina los champiñones. Ponlos en una sartén antiadherente con una cucharada de agua. Tapa y cocina 4 minutos a fuego medio.",
      "Escurre los guisantes, añádelos con el jamón cortado en tiras y mezcla 2 minutos.",
      "Haz un hueco, casca el huevo en una taza y deslízalo en el centro. Tapa y cocina 5–7 minutos o hasta que la clara y la yema estén completamente cuajadas."
    ],
    "side": "Sirve en cuanto cuaje el huevo. Prueba los guisantes antes de añadir sal, porque el jamón ya aporta bastante.",
    "freeze": "",
    "finish": ""
  },
  {
    "id": 529,
    "name": "Merluza en salsa de pimientos con alubias",
    "quick": "Cazo",
    "section": "Guisos",
    "desc": "Una salsa de pimiento asado espesada con alubias. Utiliza merluza fresca limpia y cortada en piezas pequeñas para que se haga enseguida.",
    "time": 15,
    "active": 6,
    "ingredients": [
      [
        700,
        "g",
        "merluza fresca sin piel ni espinas"
      ],
      [
        480,
        "g",
        "pimiento rojo asado y escurrido"
      ],
      [
        800,
        "g",
        "alubias blancas cocidas y escurridas"
      ],
      [
        400,
        "g",
        "tomate tamizado sin piel"
      ]
    ],
    "steps": [
      "Aclara las alubias. Tritura una cucharada de ellas con el pimiento escurrido, el tomate y medio vaso de agua por ración.",
      "Vierte la salsa en una cazuela pequeña. Añade las alubias restantes y calienta hasta que hierva suavemente.",
      "Corta la merluza limpia en dados de unos 2 cm. Incorpora, tapa y cocina a fuego suave 5–7 minutos. Comprueba que el centro de los trozos alcance al menos 60 °C durante un minuto. Prolonga si es necesario."
    ],
    "side": "Mueve la cazuela por las asas para conservar los trozos de merluza enteros.",
    "freeze": "Reparte el pescado en recipientes bajos y cúbrelo por completo con la salsa y las alubias. Enfría y congela en porciones.",
    "finish": "Recalienta la merluza tapada, a fuego suave, hasta alcanzar 75 °C en el centro. Añade un chorrito de agua si hace falta."
  }
];
// La misma cocción sirve para todas las bolsas de una tanda. Las salsas se preparan aparte.
const ronerBase={
  bath:65,minutes:90,thickness:3,
  prep:'Precalienta el baño a 65 °C. Parte de pechuga fresca de nevera (hasta 5 °C), sin piel ni hueso y sin congelación previa. Divide en porciones de 180 g. Mide la parte más gruesa y abre en mariposa las piezas que superen 3 cm. Déjalas planas.',
  sear:'Si quieres sabor tostado, seca cada pieza y márcala 20–30 segundos por cara en una plancha caliente, sin aceite. Embolsa y sumerge cada pieza enseguida. No reserves carne a medio hacer. Puedes saltarte la plancha.',
  cook:'Usa una bolsa de cocción por pieza, sin salsa. Expulsa el aire, cierra y mantén la carne sumergida, sin apilar las bolsas. Deja circular el agua. Cuenta 90 minutos desde que el baño vuelva a 65 °C tras la última bolsa, incluso si has marcado la carne. Si no caben, haz varias tandas.',
  chill:'Para guardar, pasa las bolsas cerradas directamente del roner a un baño con al menos la mitad de hielo. Sepáralas y repón el hielo hasta que el centro esté a 5 °C o menos. Calcula unos 75 minutos para 3 cm. Enfría la salsa aparte enseguida en recipientes bajos sobre hielo.',
  freeze:'Etiqueta y congela la carne en su bolsa y la salsa en porciones separadas el mismo día, a −18 °C o menos. Prepara la guarnición al servir.',
  reheat:'Descongela por completo en la nevera desde la víspera. Saca la carne de la bolsa y córtala con utensilios limpios. Recalienta una sola vez con la salsa, hasta mantener al menos 70 °C en el centro durante 2 minutos. Comprueba con un termómetro.'
};
function recipeRoner({id,name,desc,active,turkey=false,ingredients,sauce,serve,side,finish}){
  const b=ronerBase;
  return {id,name,desc,active,time:110,section:'Roner',roner:true,
    ingredients:[[720,'g',turkey?'pechuga de pavo fresca':'pechuga de pollo sin piel'],...ingredients],
    steps:[b.prep,b.sear,b.cook,...sauce,'Al acabar el baño, enfría inmediatamente las bolsas que vayas a guardar. Para comer ahora, '+serve],
    side,freeze:b.chill+' '+b.freeze,finish:b.reheat+' '+finish};
}
recipes.push(...[
  {
    id:562,name:'Pollo con salsa de piquillos ahumados',active:14,
    desc:'Los piquillos dan cuerpo a la salsa y el pimentón le da un toque de brasa. Guarda unas tiras enteras para servir sobre el pollo.',
    ingredients:[[320,'g','pimientos del piquillo al natural escurridos'],[320,'g','tomate triturado'],[8,'g','ajo'],[1,'cdita','pimentón dulce ahumado']],
    sauce:['Cuando falten 15 minutos, corta una cuarta parte de los piquillos en tiras. Tritura el resto con el tomate, el ajo pelado y el pimentón.',
      'Cuece la salsa en un cazo a fuego suave 10 minutos, removiendo. Incorpora las tiras y cocina 2 minutos más.'],
    serve:'corta la pechuga en diagonal, extiende una cucharada de salsa en el plato y coloca las tiras de piquillo encima.',
    side:'Con arroz blanco, deja un poco de salsa para mezclar con el grano. También queda bien con patata asada.',
    finish:'Si el tomate se ha concentrado, añade una cucharada de agua por ración al empezar.'
  },
  {
    id:563,name:'Pollo glaseado a la naranja y jengibre',active:13,
    desc:'Un glaseado cítrico que se adhiere a los dados de pollo. El sésamo tostado y la ralladura de naranja perfuman la salsa.',
    ingredients:[[400,'ml','zumo de naranja'],[12,'g','jengibre fresco'],[16,'ml','vinagre de manzana'],[12,'g','almidón de maíz'],[1,'cdita','ralladura de naranja'],[12,'g','sésamo tostado']],
    sauce:['Cuando falten 10 minutos, separa un cuarto del zumo frío y disuelve en él el almidón. Calienta el resto con el vinagre y el jengibre rallado durante 5 minutos.',
      'Vierte el zumo con almidón sin dejar de remover. Hierve suavemente 1 minuto, hasta que cubra el dorso de la cuchara. Añade la ralladura y el sésamo.'],
    serve:'corta el pollo en dados grandes y mézclalos con el glaseado caliente hasta que brillen.',
    side:'Sirve sobre arroz blanco y vierte por encima el glaseado que quede en el cazo.',
    finish:'Remueve el glaseado con un poco de agua antes de añadir los dados de pollo.'
  },
  {
    id:564,name:'Pavo en crema de portobello y tomillo',active:18,turkey:true,
    desc:'Tritura la mitad de las setas para conseguir una crema sin nata y deja el resto en láminas para que se noten en cada bocado.',
    ingredients:[[480,'g','champiñones portobello'],[120,'g','cebolla'],[200,'ml','leche semidesnatada'],[160,'ml','caldo de verduras (mitad caldo, mitad agua)'],[1,'cdita','tomillo seco'],[0.5,'cdita','pimienta negra molida']],
    sauce:['Cuando falten 20 minutos, corta los portobello en láminas. Extiéndelos en una sartén amplia y cocínalos 5 minutos hasta que suelten agua. Reserva la mitad.',
      'Añade la cebolla picada, el tomillo y el caldo diluido. Tapa y cuece 9 minutos. Tritura con la leche y la pimienta, devuelve las láminas a la crema y calienta 3 minutos a fuego bajo.'],
    serve:'corta el pavo en lonchas anchas y cúbrelas con la crema y las láminas de portobello.',
    side:'Prueba con arroz integral o con patata recién cocida, aplastada con un tenedor.',
    finish:'Si se separa la crema, bátela antes de calentarla. Evita un hervor fuerte.'
  },
  {
    id:565,name:'Pechuga de pollo al limón y romero',active:12,
    desc:'El limón se añade al final para conservar su aroma. Aquí merece la pena marcar la carne antes del baño para que sepa a plancha.',
    ingredients:[[300,'ml','caldo de pollo'],[60,'ml','zumo de limón'],[12,'g','ajo'],[1,'cdita','romero seco'],[8,'g','almidón de maíz'],[0.5,'cdita','pimienta negra molida']],
    sauce:['Cuando falten 12 minutos, pica el ajo muy fino. Cuece el ajo, el romero y la pimienta en el caldo destapado durante 8 minutos.',
      'Mezcla el almidón con el zumo frío. Viértelo en el cazo y remueve mientras hierve suavemente 1 minuto.'],
    serve:'corta el pollo en medallones y reparte la salsa de limón por encima, con los trocitos de ajo.',
    side:'Acompaña con patata o usa las lonchas finas para un bocadillo caliente con pan crujiente.',
    finish:'Remueve el jugo mientras se calienta para que vuelva a ligar.'
  },
  {
    id:566,name:'Pollo al curry de mango y coco',active:16,
    desc:'El mango maduro espesa el curry. Una pequeña cantidad de leche de coco redondea la salsa y suaviza las especias.',
    ingredients:[[320,'g','mango pelado y sin hueso'],[120,'ml','leche de coco de lata'],[160,'ml','agua'],[2,'cdita','curry en polvo'],[8,'g','jengibre fresco'],[20,'ml','zumo de lima']],
    sauce:['Cuando falten 15 minutos, corta el mango en dados pequeños. Reserva un cuarto y tritura el resto con el agua, el curry y el jengibre rallado.',
      'Cuece el puré 6 minutos a fuego lento. Incorpora la leche de coco y los dados reservados. Calienta otros 3 minutos y añade el zumo de lima.'],
    serve:'trocea el pollo y envuélvelo en el curry, dejando algunos dados de mango a la vista.',
    side:'El arroz largo recoge muy bien el curry. Caliéntalo aparte mientras terminas la salsa.',
    finish:'Mezcla la salsa con varillas a fuego suave si el coco se ha separado.'
  },
  {
    id:567,name:'Pavo con manzana y mostaza de Dijon',active:15,turkey:true,
    desc:'La manzana aporta dulzor sin azúcar añadido. Una parte se funde con la mostaza y la otra queda en gajos tiernos.',
    ingredients:[[400,'g','manzana Golden pelada y sin corazón'],[160,'g','cebolla'],[32,'g','mostaza de Dijon'],[240,'ml','caldo de verduras (mitad caldo, mitad agua)'],[0.5,'cdita','pimienta negra molida']],
    sauce:['Cuando falten 20 minutos, corta la mitad de la manzana en gajos y el resto en dados. Cuece los dados con la cebolla en tiras y el caldo diluido durante 12 minutos, con tapa.',
      'Tritura con la mostaza y la pimienta. Vuelve a poner la salsa al fuego con los gajos y cocina 5 minutos hasta que estén tiernos.'],
    serve:'corta el pavo en filetes finos y alterna cada dos filetes con un gajo de manzana. Añade la salsa caliente.',
    side:'Combina con boniato asado o pan integral tostado para aprovechar la salsa.',
    finish:'Calienta a fuego bajo y mueve el cazo en círculos para que los gajos no se deshagan.'
  },
  {
    id:568,name:'Pollo con crema de cacahuete y lima',active:12,
    desc:'La lima aligera la crema de cacahuete. Con 10 g de crema por ración consigues una salsa que cubre bien las tiras de pollo.',
    ingredients:[[40,'g','crema de cacahuete 100 %'],[16,'g','cacahuetes tostados sin sal'],[40,'ml','zumo de lima'],[200,'ml','agua'],[60,'g','cebolleta'],[8,'g','jengibre fresco']],
    sauce:['Cuando falten 10 minutos, corta la cebolleta en aros finos. Cuece la parte blanca y el jengibre rallado en el agua 4 minutos.',
      'Baja el fuego, añade la crema de cacahuete y bate hasta que no queden grumos. Agrega la lima, los aros verdes y los cacahuetes picados. Calienta 2 minutos.'],
    serve:'corta la pechuga en tiras gruesas y reparte la crema caliente sobre ellas.',
    side:'Sirve con arroz blanco o con verduras al vapor. Para un toque crujiente, reserva parte del cacahuete para el emplatado.',
    finish:'Al recalentarse, la crema puede espesar. Añade agua poco a poco y remueve.'
  },
  {
    id:569,name:'Pollo con tomates cherry, aceitunas y albahaca',active:14,
    desc:'Los tomates pequeños se abren al calentarse y sueltan su jugo. Las aceitunas negras sazonan la salsa sin necesidad de añadir sal.',
    ingredients:[[480,'g','tomates cherry'],[240,'g','tomate triturado'],[80,'g','aceitunas negras sin hueso escurridas'],[8,'g','ajo'],[12,'g','albahaca fresca']],
    sauce:['Cuando falten 15 minutos, parte los tomates cherry y las aceitunas por la mitad. Pon los tomates en un cazo con el ajo picado y el tomate triturado. Tapa y cuece 8 minutos.',
      'Aplasta algunos tomates con la cuchara, añade las aceitunas y cuece 4 minutos sin tapa. Incorpora la albahaca troceada.'],
    serve:'corta el pollo al bies y vierte la salsa sobre las lonchas sin romper los tomates que queden enteros.',
    side:'Prueba esta salsa con pasta recién cocida o moja en ella un panecillo integral.',
    finish:'Remueve con suavidad y añade una cucharada de agua si hace falta.'
  }
].map(recipeRoner));

// Las salsas se preparan aparte. Solo los platos de recipes entran en el menú automático.
const sauces=[
 {
  id:570,
  name:"Curry suave con leche evaporada",
  desc:"La zanahoria y la leche evaporada redondean las especias en un curry dorado y cremoso. Para cuatro raciones usa un brik entero de 200 ml (214 g).",
  time:22,
  active:9,
  ingredients:[[214,"g","leche evaporada"],[90,"g","cebolla"],[80,"g","zanahoria"],[80,"ml","caldo de pollo"],[5,"g","ajo"],[2,"cdita","curry en polvo"],[0.25,"cdita","cúrcuma molida"]],
  steps:["Pica la cebolla y el ajo y ralla la zanahoria. Ponlos en un cazo con la mitad del caldo y cocina tapado 8 minutos.","Mezcla el curry y la cúrcuma con el caldo restante. Vierte sobre las verduras y cuece destapado 5 minutos, hasta que la zanahoria esté muy tierna.","Tritura la base hasta que quede lisa. Baja el fuego, incorpora la leche evaporada poco a poco y remueve durante 3 minutos sin dejar que hierva."],
  side:"Corta la pechuga de pollo al roner en dados y báñala con el curry. Sirve con arroz blanco para aprovechar toda la salsa.",
  finish:"Si la leche se separa al descongelar, bate brevemente con la batidora de mano y calienta a fuego suave mientras remueves."
 },
 {
  id:571,
  name:"Champiñones, cebolla y tomillo",
  desc:"Una crema beige de champiñones dorados con cebolla dulce, tomillo y láminas de seta en cada cucharada.",
  time:25,
  active:12,
  ingredients:[[240,"g","champiñones"],[90,"g","cebolla"],[150,"ml","leche semidesnatada"],[80,"ml","caldo de verduras (mitad caldo, mitad agua)"],[0.5,"cdita","tomillo seco"],[0.25,"cdita","pimienta negra molida"]],
  steps:["Limpia los champiñones, sécalos y córtalos en láminas. Extiéndelos en una sartén antiadherente caliente, por tandas si hace falta. Deja que pierdan el agua y se doren por los bordes de 6 a 8 minutos.","Reserva las láminas más doradas. Añade al resto la cebolla picada, el tomillo y el caldo. Raspa el fondo con una espátula y cocina tapado 8 minutos.","Agrega la leche y la pimienta, calienta a fuego suave 3 minutos y tritura hasta obtener una crema fina. Devuelve las láminas reservadas a la salsa."],
  side:"Sirve sobre filetes de pavo con patata asada y reparte las láminas de champiñón por encima.",
  finish:"Si la crema queda granulosa, retira primero las láminas, tritura la base templada y vuelve a incorporarlas."
 },
 {
  id:572,
  name:"Crema de piquillos ahumados",
  desc:"Piquillos en crema y en tiras con un toque de pimentón ahumado y ajo suave.",
  time:17,
  active:8,
  ingredients:[[240,"g","pimientos del piquillo al natural escurridos"],[65,"g","cebolla"],[60,"g","alubias blancas cocidas y escurridas"],[100,"ml","agua"],[5,"g","ajo"],[1,"cdita","pimentón dulce ahumado"],[8,"ml","vinagre de Jerez"]],
  steps:["Pica la cebolla y el ajo y cuécelos tapados con la mitad del agua durante 6 minutos. Mientras tanto, corta los piquillos en tiras y aparta una quinta parte.","Disuelve el pimentón en el resto del agua y viértelo en el cazo. Añade las alubias enjuagadas y los piquillos, salvo las tiras reservadas. Cuece destapado 5 minutos.","Tritura con el vinagre hasta obtener una crema roja y lisa. Incorpora las tiras reservadas y cocina un minuto más."],
  side:"Coloca unos lomos de merluza sobre la crema y sirve con patata cocida en rodajas y las tiras de piquillo por encima.",
  finish:"Añade un hilo de agua si la crema está compacta y remueve con una espátula para mantener enteras las tiras."
 },
 {
  id:573,
  name:"Mostaza de Dijon y miel",
  desc:"La miel suaviza el picante de la Dijon y el vinagre de manzana equilibra esta salsa agridulce.",
  time:19,
  active:7,
  ingredients:[[160,"g","calabacín"],[65,"g","cebolla"],[145,"ml","caldo de pollo"],[55,"g","mostaza de Dijon"],[24,"g","miel"],[10,"ml","vinagre de manzana"],[0.25,"cdita","cúrcuma molida"]],
  steps:["Pela el calabacín para que la salsa conserve el color dorado. Córtalo en dados pequeños y pica la cebolla.","Cuece las verduras con la cúrcuma y el caldo de 12 a 14 minutos con la tapa entreabierta. Cuando la cebolla esté tierna, tritura hasta que no se vean trozos.","Mezcla la mostaza con la miel y el vinagre en un cuenco. Retira la crema del fuego e incorpora la mezcla con unas varillas."],
  side:"Pinta con la salsa unas lonchas de pechuga de pollo y sirve el resto para mojar gajos de patata asada.",
  finish:"Remueve con varillas mientras se templa. Si ha soltado agua, bate antes de reducir para que la mostaza vuelva a ligar la crema."
 },
 {
  id:574,
  name:"Naranja, jengibre y sésamo",
  desc:"Una salsa brillante de naranja con jengibre fresco, ralladura cítrica y semillas de sésamo tostado.",
  time:16,
  active:7,
  ingredients:[[310,"ml","zumo de naranja"],[1,"cdita","ralladura de naranja"],[140,"ml","agua"],[12,"g","jengibre fresco"],[12,"g","almidón de maíz"],[10,"ml","vinagre de manzana"],[8,"g","sésamo tostado"]],
  steps:["Pela el jengibre, córtalo en láminas finas y ponlo a cocer con el zumo y la mitad del agua. Mantén un hervor suave y destapado durante 8 minutos.","Retira las láminas de jengibre. Disuelve el almidón en el agua fría restante, viértelo en un hilo y bate durante 1 o 2 minutos a fuego medio, hasta que la salsa esté brillante.","Fuera del fuego, añade el vinagre y la ralladura de la parte naranja de la piel. Guarda el sésamo seco aparte y espolvoréalo justo al servir."],
  side:"Mezcla con dados de pollo al roner y sirve con arroz integral y brócoli. Termina con el sésamo tostado.",
  finish:"Si se ha formado un gel, deshazlo primero con varillas en frío y sigue batiendo al calentarlo hasta recuperar el brillo."
 },
 {
  id:575,
  name:"Tomate lento y albahaca fresca",
  desc:"Tomate cocinado despacio con ajo y zanahoria para concentrar su dulzor y albahaca fresca al final.",
  time:37,
  active:10,
  ingredients:[[450,"g","tomate triturado"],[65,"g","cebolla"],[45,"g","zanahoria"],[6,"g","ajo"],[10,"g","albahaca fresca"],[50,"ml","agua"],[0.25,"cdita","pimienta negra molida"]],
  steps:["Ralla la zanahoria y pica la cebolla y el ajo muy finos. Cuécelos tapados con el agua 7 minutos, hasta que la cebolla esté transparente.","Añade el tomate y la pimienta. Cocina en una sartén amplia y destapada de 22 a 25 minutos a fuego medio-bajo, removiendo de vez en cuando hasta que la espátula deje un surco breve.","Tritura la salsa y apaga el fuego. Lava las hojas de albahaca, sécalas, rómpelas con los dedos y mézclalas con el tomate caliente."],
  side:"Deshilacha la pechuga de pollo en la salsa y mézclala con macarrones recién cocidos.",
  finish:"Si aparece un borde de agua, calienta la salsa destapada en una sartén amplia y remueve hasta que vuelva a ser uniforme."
 },
 {
  id:576,
  name:"Crema ligera a la pimienta negra",
  desc:"Una salsa de color avellana con fondo de carne y pimienta negra añadida en dos tiempos.",
  time:20,
  active:8,
  ingredients:[[120,"g","cebolla"],[165,"ml","caldo de carne diluido (1 pastilla por litro de agua)"],[155,"ml","leche semidesnatada"],[9,"g","almidón de maíz"],[1.25,"cdita","pimienta negra molida"]],
  steps:["Corta la cebolla muy fina. Cuécela en una sartén antiadherente con un tercio del caldo 6 minutos, hasta que el líquido se evapore. Remueve un par de minutos más para dorarla ligeramente.","Añade el caldo restante y la mitad de la pimienta. Despega con una espátula el fondo tostado, cuece 4 minutos y tritura bien.","Deslíe el almidón en la leche fría e incorpóralo a la base. Cocina a fuego medio de 2 a 3 minutos sin dejar de remover, hasta que espese. Apaga el fuego y añade la pimienta restante."],
  side:"Cubre un filete de ternera o una pechuga de pavo y acompaña con patatas al horno y champiñones.",
  finish:"Calienta despacio con varillas para deshacer los pequeños grumos de almidón. Si persisten, dale un toque de batidora."
 },
 {
  id:577,
  name:"Tomate rústico con aceitunas y alcaparras",
  desc:"Dados de tomate cocinados en su jugo con rodajas de aceituna negra y el punto salino de las alcaparras.",
  time:25,
  active:10,
  ingredients:[[380,"g","tomate"],[55,"g","aceitunas negras sin hueso escurridas"],[25,"g","alcaparras en vinagre escurridas"],[20,"g","tomate concentrado"],[6,"g","ajo"],[0.5,"cdita","orégano seco"],[35,"ml","agua"]],
  steps:["Corta el tomate maduro en dados y recoge el jugo de la tabla. Pica el ajo y corta las aceitunas en rodajas gruesas.","Cuece el ajo con el agua 2 minutos. Agrega el tomate con su jugo, el concentrado y el orégano. Cocina destapado de 12 a 15 minutos, aplastando solo una parte de los dados con la espátula.","Enjuaga las alcaparras y escúrrelas bien. Añádelas con las aceitunas y cocina 3 minutos más para que el tomate absorba su sabor."],
  side:"Sirve sobre lomos de merluza con arroz blanco o mezcla con tiras de pollo y espaguetis.",
  finish:"Si se separa el jugo del tomate, aplasta unos dados contra la pared del cazo mientras se calienta. Deja enteras las aceitunas y las alcaparras."
 },
 {
  id:578,
  name:"Ajo asado y tomillo",
  desc:"Una crema blanca de alubias con ajo asado suave, tomillo y dientes dorados que se deshacen al tocarlos.",
  time:48,
  active:10,
  ingredients:[[45,"g","ajo"],[165,"g","alubias blancas cocidas y escurridas"],[230,"ml","caldo de verduras (mitad caldo, mitad agua)"],[0.5,"cdita","tomillo seco"],[12,"ml","zumo de limón"]],
  steps:["Precalienta el horno a 190 °C. Pon los dientes de ajo con piel en una fuente pequeña, añade un chorrito del caldo y tapa. Asa de 30 a 35 minutos, hasta que estén blandos al presionarlos.","Enjuaga y escurre las alubias. Cuécelas 5 minutos con el resto del caldo y el tomillo mientras pelas los ajos asados.","Aparta algunos dientes enteros. Tritura los demás con las alubias, el líquido de la fuente y el zumo de limón hasta obtener una crema sedosa. Reparte los ajos reservados sobre la crema."],
  side:"Extiende bajo una pechuga de pollo en lonchas y completa el plato con judías verdes y patata asada.",
  finish:"Aligera la crema con agua caliente poco a poco. Mezcla alrededor de los dientes de ajo para que conserven su forma."
 },
 {
  id:579,
  name:"Cebolla dorada al vinagre de Jerez",
  desc:"Hebras de cebolla muy melosas en un jugo oscuro con la acidez del vinagre de Jerez.",
  time:42,
  active:17,
  ingredients:[[380,"g","cebolla"],[210,"ml","caldo de carne diluido (1 pastilla por litro de agua)"],[25,"ml","vinagre de Jerez"],[15,"g","tomate concentrado"],[0.25,"cdita","pimienta negra molida"]],
  steps:["Corta la cebolla en plumas finas. Ponla en una sartén antiadherente amplia con un cuarto del caldo y cocina tapada 10 minutos para ablandarla.","Destapa y cocina de 18 a 20 minutos a fuego medio, removiendo a menudo. Cada vez que se dore el fondo, añade un poco de caldo y raspa con la espátula. Reserva la mitad del caldo para el final.","Cuando la cebolla esté de color ámbar oscuro, añade el tomate concentrado y remueve un minuto. Vierte el vinagre, deja que burbujee y agrega la pimienta y el caldo reservado.","Cuece 6 minutos. Tritura la mitad de la salsa y mézclala con la otra mitad para conservar las hebras de cebolla."],
  side:"Reparte la cebolla sobre lomo de cerdo o pechuga de pavo y acompaña con puré de boniato.",
  finish:"Calienta en sartén y separa las hebras con una espátula. Si el jugo está muy reducido, añade agua a pequeños chorros."
 },
 {
  id:580,
  name:"Limón y romero",
  desc:"Una salsa clara y brillante con el perfume de la piel de limón y un fondo delicado de romero.",
  time:15,
  active:7,
  ingredients:[[1,"ud","limón"],[340,"ml","caldo de pollo (mitad caldo, mitad agua)"],[60,"ml","agua"],[12,"g","almidón de maíz"],[0.5,"cdita","romero seco"],[4,"g","ajo"]],
  steps:["Lava el limón, retira la parte amarilla de la piel en tiras finas y exprime el zumo. Aplasta el ajo con el lado plano del cuchillo.","Calienta el caldo con el ajo, el romero y la piel. Deja cocer suavemente 6 minutos y cuela para que el fondo quede claro.","Disuelve el almidón en el agua fría. Viértelo sobre el caldo caliente y remueve de 1 a 2 minutos hasta que esté translúcido y cubra la cuchara. Retira del fuego y mezcla con el zumo colado."],
  side:"Vierte sobre pechuga de pollo en lonchas finas y acompaña con arroz largo y espárragos.",
  finish:"Bate con varillas desde que empieces a calentar para reunir el líquido y el almidón. Evita una reducción larga para conservar el sabor fresco del limón."
 },
 {
  id:581,
  name:"Mexicana de pimientos y cayena",
  desc:"Tomate en dados, pimientos de dos colores y cebolla morada con un toque picante de cayena, lima y cilantro.",
  time:22,
  active:11,
  ingredients:[[230,"g","tomate"],[90,"g","pimiento rojo"],[75,"g","pimiento verde"],[75,"g","cebolla morada"],[20,"ml","zumo de lima"],[8,"g","cilantro fresco"],[0.25,"cdita","cayena molida"],[0.5,"cdita","comino molido"],[40,"ml","agua"]],
  steps:["Retira las semillas de los pimientos. Corta los pimientos, la cebolla y el tomate en dados pequeños de tamaño parecido. Lava el cilantro y separa las hojas de los tallos tiernos.","Pon los pimientos y la cebolla en una sartén con el agua y los tallos picados. Tapa y cocina 5 minutos para que empiecen a ablandarse.","Incorpora el tomate con su jugo, el comino y la cayena. Cocina destapado de 8 a 10 minutos, removiendo con suavidad, hasta que el jugo espese y aún se distingan los dados.","Retira del fuego y mezcla el zumo de lima. Añade las hojas de cilantro recién picadas al servir y deja algunas enteras por encima."],
  side:"Reparte sobre tiras de pollo o pavo y acompaña con tortillas de trigo calientes o arroz con maíz.",
  finish:"Si los pimientos sueltan agua, aparta los dados con una espumadera, reduce el jugo en la sartén y vuelve a mezclar justo al final."
 },
 {
  id:582,
  name:"Curry de mango y coco",
  desc:"El mango maduro da cuerpo a este curry dorado y la lima le deja un final fresco.",
  time:18,
  active:8,
  ingredients:[[200,"g","mango pelado y sin hueso"],[90,"ml","leche de coco de lata"],[65,"g","cebolleta"],[90,"ml","agua"],[8,"g","jengibre fresco"],[1.5,"cdita","curry en polvo"],[15,"ml","zumo de lima"]],
  steps:["Pica la cebolleta y ralla el jengibre pelado. Cuécelos tapados con la mitad del agua durante 5 minutos.","Añade el curry y remueve medio minuto. Incorpora el mango en dados y el resto del agua. Cocina destapado 5 minutos, hasta que el mango se deshaga al presionarlo.","Agita la leche de coco, incorpórala y cocina a fuego suave 2 minutos. Retira del fuego y añade la lima. Aparta unos dados de mango tierno antes de triturar y devuélvelos a la crema al final."],
  side:"Corta la pechuga de pollo en lonchas, cúbrela con el curry y sirve arroz basmati al lado para recoger la salsa.",
  finish:"Si el coco se separa al descongelar, bate con varillas mientras la salsa se calienta a fuego suave."
 },
 {
  id:583,
  name:"Manzana Golden a la mostaza de Dijon",
  desc:"Una crema de manzana y puerro con el punto picante de la mostaza recién mezclada.",
  time:22,
  active:8,
  ingredients:[[230,"g","manzana Golden pelada y sin corazón"],[75,"g","puerro limpio"],[145,"ml","agua"],[30,"g","mostaza de Dijon"],[8,"ml","vinagre de manzana"],[0.25,"cdita","pimienta negra molida"]],
  steps:["Corta el puerro en rodajas finas y la manzana en dados pequeños. Ablanda el puerro 5 minutos, tapado, con un tercio del agua.","Añade la manzana, la pimienta y el agua restante. Cuece con la tapa entreabierta de 10 a 12 minutos, hasta que la fruta esté tierna.","Aparta unos dados de manzana y tritura la mezcla. Fuera del fuego incorpora el vinagre y la mostaza con unas varillas. Devuelve los dados de manzana a la salsa."],
  side:"Extiende una capa bajo el lomo de cerdo en medallones y acompaña con patata asada con piel.",
  finish:"Si queda demasiado espesa, incorpora agua poco a poco con las varillas hasta que caiga de la cuchara en una cinta ancha."
 },
 {
  id:584,
  name:"Mandarina al romero",
  desc:"La zanahoria suaviza el zumo de mandarina y una infusión corta de romero aporta un toque de monte.",
  time:24,
  active:9,
  ingredients:[[200,"ml","zumo de mandarina"],[0.5,"cdita","ralladura de mandarina"],[120,"g","zanahoria"],[55,"g","cebolla"],[110,"ml","agua"],[0.5,"cdita","romero seco"],[10,"ml","vinagre de Jerez"]],
  steps:["Calienta el agua con el romero. Cuando empiece a hervir, aparta del fuego, tapa y deja infusionar 4 minutos. Mientras tanto, ralla la zanahoria y pica la cebolla.","Cuela la infusión sobre las verduras. Añade la mitad del zumo y cuece con la tapa entreabierta de 12 a 14 minutos, hasta que la zanahoria esté blanda.","Tritura con el zumo restante y el vinagre. Cocina destapado 2 minutos y, fuera del fuego, mezcla la ralladura de la parte naranja de la piel."],
  side:"Sirve sobre pechuga de pavo cortada al bies y acompaña con boniato al horno y judías verdes.",
  finish:"Si al descongelar suelta líquido, vuelve a triturar brevemente y deja que espese destapada antes de servir."
 },
 {
  id:585,
  name:"Pera a la pimienta negra",
  desc:"Una salsa aterciopelada en la que el dulzor de la pera deja paso al picante de la pimienta.",
  time:20,
  active:8,
  ingredients:[[230,"g","pera pelada y sin corazón"],[90,"g","coliflor limpia"],[45,"g","cebolleta"],[115,"ml","agua"],[12,"ml","zumo de limón"],[0.75,"cdita","pimienta negra molida"]],
  steps:["Separa la coliflor en ramitos muy pequeños y corta la cebolleta fina. Cuece ambas con el agua en un cazo tapado durante 8 minutos.","Agrega la pera en dados y la mitad de la pimienta. Cuece destapado de 5 a 7 minutos, hasta que la coliflor se aplaste fácilmente.","Tritura a máxima potencia con el zumo de limón. Incorpora el resto de la pimienta con una cuchara para que queden las motas visibles."],
  side:"Va muy bien con solomillo de cerdo en lonchas y una guarnición de champiñones y patata al horno.",
  finish:"Si notas la pera algo granulosa, pasa la salsa caliente por un colador fino presionando con el dorso de una cuchara."
 },
 {
  id:586,
  name:"Barbacoa de ciruelas y tomate ahumado",
  desc:"La ciruela pasa aporta el dulzor y el brillo de una barbacoa casera con un fondo de pimentón ahumado.",
  time:26,
  active:9,
  ingredients:[[250,"g","tomate triturado"],[60,"g","ciruelas pasas sin hueso"],[60,"g","cebolla"],[100,"ml","agua"],[20,"g","tomate concentrado"],[20,"ml","vinagre de manzana"],[5,"g","ajo"],[1.5,"cdita","pimentón dulce ahumado"],[0.25,"cdita","cayena molida"]],
  steps:["Pica las ciruelas, la cebolla y el ajo. Cuécelos tapados con el agua 7 minutos para ablandar la fruta.","Mezcla el tomate concentrado con el pimentón y la cayena. Incorpora al cazo junto con el tomate triturado y el vinagre.","Cocina destapado a fuego medio-bajo de 12 a 15 minutos, removiendo a menudo. Cuando al pasar la espátula se vea el fondo un instante, tritura hasta que quede brillante."],
  side:"Mezcla con pollo deshilachado y acompaña con gajos de patata y maíz a la plancha.",
  finish:"Para usarla como glaseado, caliéntala en una sartén amplia y remueve hasta que se adhiera al dorso de la cuchara."
 },
 {
  id:587,
  name:"Orejones de albaricoque y jengibre",
  desc:"Una salsa anaranjada y agridulce con fruta seca, naranja y el toque vivo del jengibre fresco.",
  time:23,
  active:8,
  ingredients:[[75,"g","orejones de albaricoque"],[110,"ml","zumo de naranja"],[160,"ml","agua"],[70,"g","zanahoria"],[45,"g","cebolleta"],[10,"g","jengibre fresco"],[15,"ml","vinagre de manzana"]],
  steps:["Corta los orejones en tiras y ponlos a calentar con el agua y el zumo de naranja. Mientras arrancan a hervir, ralla la zanahoria y el jengibre pelado y pica la cebolleta.","Añade las verduras y el jengibre. Tapa y deja cocer a fuego suave 12 minutos, hasta que los orejones estén hinchados y muy blandos.","Retira la tapa y reduce 3 minutos. Tritura con el vinagre hasta que desaparezcan las hebras de jengibre."],
  side:"Sirve con dados de pechuga de pollo y arroz largo mezclado con guisantes.",
  finish:"Los orejones espesan al reposar. Al recalentar, añade un hilo de agua y remueve hasta que la salsa vuelva a fluir."
 },
 {
  id:588,
  name:"Cacahuete tostado y lima",
  desc:"Una crema de cacahuete con lima y jengibre, rematada con trocitos crujientes de fruto seco.",
  time:17,
  active:8,
  ingredients:[[40,"g","crema de cacahuete 100 %"],[10,"g","cacahuetes tostados sin sal"],[100,"g","zanahoria"],[260,"ml","agua"],[25,"ml","zumo de lima"],[4,"g","ajo"],[6,"g","jengibre fresco"],[0.25,"cdita","cayena molida"]],
  steps:["Ralla la zanahoria y el jengibre pelado. Cuécelos con el ajo picado, el agua y la cayena de 9 a 11 minutos, hasta que la zanahoria esté muy tierna.","Retira del fuego y tritura con la crema de cacahuete. Incorpora el zumo de lima en un hilo mientras sigues batiendo.","Reserva los cacahuetes enteros y secos aparte. Pícalos justo al servir y espárcelos sobre la salsa para que conserven el crujido."],
  side:"Sírvela junto a tiras de pollo con arroz jazmín y brócoli al vapor para ir mojando cada bocado.",
  finish:"Bate la crema con un chorrito de agua templada si se ha apelmazado. Añade el cacahuete picado en el plato."
 },
 {
  id:589,
  name:"Almendra tostada y azafrán",
  desc:"El azafrán tiñe de amarillo una crema de almendras y alubias blancas con un suave sabor a ajo.",
  time:21,
  active:10,
  ingredients:[[40,"g","almendra cruda pelada"],[90,"g","alubias blancas cocidas y escurridas"],[60,"g","puerro limpio"],[275,"ml","agua"],[5,"g","ajo"],[1,"ud","sobre de azafrán en hebras (0,1 g)"],[12,"ml","zumo de limón"]],
  steps:["Calienta el agua y reserva un tercio en una taza. Desmenuza las hebras de azafrán en la taza y tapa mientras preparas la base.","Pica las almendras y tuéstalas en un cazo seco a fuego medio de 2 a 3 minutos, removiendo hasta que empiecen a dorarse.","Añade el puerro y el ajo en láminas, las alubias y el agua sin azafrán. Cuece tapado 10 minutos, hasta que el puerro esté tierno.","Vierte la infusión con las hebras y tritura a máxima potencia. Mezcla el zumo de limón al final."],
  side:"Haz una base de salsa para un lomo de merluza y añade patata cocida en rodajas y unas judías verdes.",
  finish:"Las alubias dan bastante cuerpo. Remueve con varillas al calentar y ajusta con agua hasta que la crema cubra el pescado sin formar una pasta."
 },
 {
  id:590,
  name:"Vino tinto y cebolla morada",
  desc:"Una reducción de vino tinto con tomillo y tiras de cebolla morada tan tiernas que se deshacen en la boca.",
  time:35,
  active:10,
  ingredients:[[260,"g","cebolla morada"],[180,"ml","vino tinto seco"],[140,"ml","agua"],[18,"g","tomate concentrado"],[0.5,"cdita","tomillo seco"],[0.25,"cdita","pimienta negra molida"]],
  steps:["Corta la cebolla en plumas finas. Ponla en una sartén amplia con la mitad del agua y cuécela tapada 10 minutos, removiendo a mitad de cocción.","Añade el tomate concentrado, el tomillo y la pimienta. Remueve un minuto, vierte el vino y cocina destapado unos 10 minutos, hasta que el líquido se reduzca a la mitad.","Agrega el agua restante y deja cocer de 6 a 8 minutos, hasta que la cebolla esté melosa. Aparta algunas tiras con una espumadera.","Tritura el resto con su jugo y reincorpora las tiras reservadas."],
  side:"Reparte sobre filetes de ternera o pechuga de pavo y acompaña con puré de patata y zanahorias asadas.",
  finish:"Remueve con una espátula para mantener enteras las tiras de cebolla. Si queda suelta, redúcela en una sartén ancha."
 },
 {
  id:591,
  name:"Sidra natural y manzana",
  desc:"La sidra seca da un punto ácido a la crema de puerro y manzana, con láminas de fruta tierna.",
  time:27,
  active:10,
  ingredients:[[200,"ml","sidra natural seca"],[180,"g","manzana Golden pelada y sin corazón"],[90,"g","puerro limpio"],[80,"ml","agua"],[0.5,"cdita","tomillo seco"],[0.25,"cdita","pimienta negra molida"]],
  steps:["Lamina el puerro y cuécelo tapado con el agua 6 minutos. Corta la manzana en láminas finas y reserva una cuarta parte.","Incorpora la manzana restante, la sidra, el tomillo y la pimienta. Cuece destapado de 10 a 12 minutos, hasta que la fruta se pueda aplastar con un tenedor.","Tritura la base y devuélvela al cazo. Añade las láminas reservadas y cuece a fuego suave de 4 a 5 minutos para que queden tiernas sin deshacerse."],
  side:"Coloca las láminas de manzana sobre pechuga de pollo fileteada y sirve la crema alrededor con patatas al vapor.",
  finish:"Calienta a fuego suave y mueve el cazo en círculos para ligar la crema sin romper las láminas de manzana."
 },
 {
  id:592,
  name:"Salsa verde de perejil y ajo",
  desc:"El perejil fresco perfuma una salsa de ajo suave que liga con un puñado de alubias blancas.",
  time:15,
  active:8,
  ingredients:[[25,"g","perejil fresco"],[10,"g","ajo"],[140,"g","alubias blancas cocidas y escurridas"],[250,"ml","caldo de verduras (mitad caldo, mitad agua)"],[10,"ml","zumo de limón"]],
  steps:["Lava el perejil y separa las hojas de los tallos tiernos. Pica los tallos y corta el ajo en láminas finas.","Cuece el ajo y los tallos en el caldo a fuego suave durante 7 minutos, hasta que el ajo se deshaga al presionarlo.","Incorpora las alubias enjuagadas, cuece 3 minutos más y tritura hasta obtener una crema fina.","Retira del fuego, añade las hojas y el zumo de limón y tritura de nuevo brevemente para conservar el color verde."],
  side:"Extiende la salsa bajo unos lomos de merluza y acompaña con patata cocida en rodajas.",
  finish:"Si las alubias han espesado mucho la salsa, añade agua poco a poco mientras bates con varillas hasta que cubra el dorso de la cuchara."
 },
 {
  id:593,
  name:"Calabaza asada al tomillo",
  desc:"Los bordes tostados de la calabaza le dan un dulzor que el tomillo y el vinagre de manzana equilibran.",
  time:45,
  active:10,
  ingredients:[[340,"g","calabaza pelada"],[70,"g","cebolla"],[0.5,"cdita","tomillo seco"],[100,"ml","caldo de pollo"],[8,"ml","vinagre de manzana"]],
  steps:["Precalienta el horno a 210 °C. Corta la calabaza en dados de unos 2 cm y la cebolla en gajos de grosor parecido.","Extiende las verduras sobre papel de horno en una sola capa. Asa de 25 a 30 minutos, dándoles la vuelta a mitad de cocción, hasta que la calabaza esté tierna y dorada.","Calienta el caldo con el tomillo durante 3 minutos. Tritura las verduras con el vinagre y añade el caldo poco a poco hasta obtener una salsa aterciopelada."],
  side:"Corta la pechuga de pollo al roner en lonchas y cúbrelas con la salsa. Sirve arroz integral al lado.",
  finish:"Si al descongelarse suelta agua, vuelve a integrarla con la batidora antes de decidir si hace falta aligerar la salsa."
 },
 {
  id:594,
  name:"Puerro y coliflor a la pimienta",
  desc:"El puerro cocido lentamente da un fondo dulce a esta crema blanca de coliflor con pimienta negra.",
  time:28,
  active:9,
  ingredients:[[130,"g","puerro limpio"],[190,"g","coliflor limpia"],[140,"ml","caldo de verduras (mitad caldo, mitad agua)"],[0.25,"cdita","pimienta negra molida"]],
  steps:["Corta el puerro en rodajas finas y separa la coliflor en ramitos pequeños. Lamina los tallos tiernos para que se cuezan a la vez.","Pon el puerro en un cazo con un fondo de caldo. Tapa y deja que se ablande a fuego suave durante 7 minutos, removiendo a mitad de cocción.","Agrega la coliflor y el resto del caldo. Tapa y cuece de 12 a 15 minutos, hasta poder aplastar los tallos con el tenedor.","Tritura con la pimienta durante un minuto y pasa la crema por un colador si quedan hebras de puerro."],
  side:"Viértela sobre pechuga de pavo a la plancha con arroz largo y champiñones.",
  finish:"Bate la salsa caliente con la batidora de mano, con el cabezal sumergido para alisarla sin hacer espuma."
 },
 {
  id:595,
  name:"Romesco de pimiento y avellanas",
  desc:"Una versión ligera del romesco con pimiento asado, avellanas crujientes y un toque de Jerez.",
  time:20,
  active:10,
  ingredients:[[210,"g","pimiento rojo asado y escurrido"],[170,"g","tomate triturado"],[32,"g","avellanas tostadas sin sal"],[6,"g","ajo"],[15,"g","pulpa de pimiento choricero"],[12,"ml","vinagre de Jerez"],[0.5,"cdita","pimentón dulce ahumado"]],
  steps:["Ralla el ajo y mézclalo en un cazo con el tomate y la pulpa de pimiento choricero. Cuece destapado a fuego medio unos 10 minutos, removiendo hasta que espese.","Trocea el pimiento asado, añádelo con el pimentón y cocina 2 minutos más. Retira del fuego.","Pica las avellanas a pulsos hasta obtener una arena gruesa. Añade las verduras y el vinagre y tritura a intervalos cortos para dejar algo de grano."],
  side:"Pon una cucharada sobre cada filete de pollo dorado y sirve con patatas al horno y judías verdes.",
  finish:"Remueve con una espátula para ligar el jugo del pimiento con la avellana y conservar los pequeños trocitos del fruto seco."
 },
 {
  id:596,
  name:"Guisantes al limón",
  desc:"El limón aviva el dulzor del guisante y deja un final fresco en esta salsa de color verde intenso.",
  time:17,
  active:8,
  ingredients:[[220,"g","guisantes congelados"],[60,"g","cebolleta"],[145,"ml","caldo de verduras (mitad caldo, mitad agua)"],[18,"ml","zumo de limón"],[0.25,"cdita","pimienta negra molida"]],
  steps:["Pica la cebolleta muy fina y cuécela tapada en el caldo durante 5 minutos.","Agrega los guisantes directamente del congelador. Cuando vuelva a hervir, cuécelos el tiempo indicado en el envase, hasta que estén tiernos.","Retira del fuego, aparta algunos guisantes y tritura el resto con el zumo de limón y la pimienta. Pasa por un colador fino, presionando con una cuchara para separar las pieles. Añade los guisantes enteros."],
  side:"Sirve como base de unos filetes de merluza con arroz basmati para recoger la salsa.",
  finish:"Si el puré está compacto, incorpora un hilo de agua caliente mientras remueves para que vuelva a caer en cinta."
 },
 {
  id:597,
  name:"Brócoli con queso ligero",
  desc:"Los ramitos de brócoli y el queso de untar forman una salsa cremosa con un punto de ajo.",
  time:20,
  active:9,
  ingredients:[[220,"g","brócoli limpio"],[80,"g","queso de untar ligero"],[130,"ml","agua"],[5,"g","ajo"],[0.25,"cdita","pimienta negra molida"]],
  steps:["Separa los ramitos de brócoli y corta la parte tierna del tallo en láminas finas. Pela y lamina el ajo.","Pon el agua, el tallo y el ajo en un cazo pequeño con tapa. Cuece 4 minutos, añade los ramitos y cocina tapado de 6 a 8 minutos, hasta que estén tiernos.","Aparta algunos ramitos y tritura el resto con su agua de cocción y la pimienta. Fuera del fuego, incorpora el queso poco a poco y bate hasta que se funda. Reparte los ramitos sobre la crema."],
  side:"Mezcla la salsa con macarrones recién cocidos y añade pechuga de pollo al roner cortada en dados.",
  finish:"Remueve a fuego suave para que el queso no se separe. Si aparecen grumos, retira del fuego y da unos pulsos de batidora."
 },
 {
  id:598,
  name:"Berenjena asada con tomate y albahaca",
  desc:"La pulpa de berenjena asada espesa el tomate y le da una textura melosa que se pega a la carne.",
  time:50,
  active:12,
  ingredients:[[320,"g","berenjena"],[230,"g","tomate triturado"],[7,"g","ajo"],[8,"g","albahaca fresca"],[8,"ml","vinagre de Jerez"]],
  steps:["Precalienta el horno a 220 °C. Abre la berenjena a lo largo, marca la pulpa en rombos sin atravesar la piel y colócala con el corte hacia abajo sobre papel de horno.","Asa de 30 a 35 minutos, hasta que la piel se hunda al presionarla. Mientras tanto, cuece el tomate con el ajo picado durante 10 minutos a fuego medio.","Saca la pulpa de la berenjena con una cuchara y añádela al tomate. Cocina todo junto 3 minutos, deshaciendo la pulpa con una espátula.","Retira del fuego, agrega el vinagre y las hojas de albahaca lavadas y tritura a pulsos hasta dejar una salsa ligeramente rústica."],
  side:"Reparte sobre albóndigas de pavo y acompaña con espaguetis recién cocidos.",
  finish:"Si el tomate ha soltado líquido, deja que se evapore en una sartén amplia y remueve hasta que la espátula abra un surco breve."
 },
 {
  id:599,
  name:"Maíz y pimiento amarillo a la lima",
  desc:"El maíz dulce y el pimiento amarillo dan una salsa dorada que se aligera con unas gotas de lima.",
  time:23,
  active:10,
  ingredients:[[180,"g","maíz dulce escurrido"],[170,"g","pimiento amarillo"],[50,"g","cebolla"],[90,"ml","agua"],[15,"ml","zumo de lima"]],
  steps:["Retira las semillas del pimiento y corta la pulpa y la cebolla en dados pequeños.","Cuece ambas verduras con el agua en un cazo tapado de 10 a 12 minutos, hasta que el pimiento esté muy blando.","Añade el maíz escurrido y cocina 3 minutos más destapado. Aparta unos granos y tritura el resto a máxima potencia.","Pasa por un colador fino, presiona para extraer la pulpa y mezcla con el zumo de lima fuera del fuego. Añade los granos de maíz reservados."],
  side:"Sírvela sobre tiras de pollo con arroz blanco y pimientos asados, o úsala para ligar el relleno de unas fajitas.",
  finish:"Bate con varillas desde el centro del cazo y añade un poco de agua si el almidón del maíz deja la salsa demasiado densa."
 },
 {
  id:600,
  name:"Espinacas a la nuez moscada",
  desc:"La alubia blanca da cuerpo a las espinacas y la nuez moscada aporta el aroma de una bechamel casera.",
  time:18,
  active:9,
  ingredients:[[180,"g","espinacas frescas"],[130,"g","alubias blancas cocidas y escurridas"],[60,"g","puerro limpio"],[110,"ml","caldo de verduras (mitad caldo, mitad agua)"],[0.25,"cdita","nuez moscada molida"]],
  steps:["Corta el puerro en medias lunas finas y cuece tapado con el caldo durante 7 minutos.","Enjuaga las alubias, añádelas al puerro y cocina 3 minutos. Tritura hasta que la base quede lisa.","Lava las espinacas y añádelas por tandas, removiendo para que pierdan volumen. Cocina 3 minutos desde que añadas las últimas hojas.","Incorpora la nuez moscada y tritura de nuevo hasta que desaparezcan las hebras de las hojas."],
  side:"Cubre con la crema unas lonchas de pechuga de pollo y acompaña con boniato asado en dados.",
  finish:"Integra primero el líquido que hayan soltado las espinacas y aplasta con la espátula cualquier grumo de la crema de alubias."
 },
 {
  id:601,
  name:"Zanahoria asada al comino",
  desc:"La zanahoria se dora en el horno y gana un toque tostado que combina con el comino y el limón.",
  time:45,
  active:10,
  ingredients:[[320,"g","zanahoria"],[70,"g","cebolla morada"],[0.5,"cdita","comino molido"],[115,"ml","caldo de pollo"],[15,"ml","zumo de limón"]],
  steps:["Precalienta el horno a 210 °C. Corta las zanahorias en rodajas de 1 cm y la cebolla en gajos gruesos.","Coloca las verduras sobre papel de horno sin amontonarlas. Asa de 25 a 30 minutos, dándoles la vuelta a mitad de cocción, hasta que el centro de la zanahoria esté tierno.","Calienta el caldo con el comino 2 minutos y viértelo sobre las verduras asadas. Deja reposar un par de minutos para ablandar los bordes dorados.","Aparta unas rodajas de zanahoria asada. Tritura el resto con el zumo de limón hasta que la salsa quede lisa y brillante. Coloca las rodajas encima."],
  side:"Sirve sobre lomo de cerdo en medallones o pollo al roner, con arroz largo y calabacín a la plancha.",
  finish:"Si la zanahoria queda algo fibrosa, bate con un chorrito de agua caliente y pasa la salsa por un colador fino."
 }
];
// Thermomix TM6. Las referencias sin ficha se identifican como estimaciones.
Object.assign(shoppingPairs,{"arándanos ultracongelados":"8480000610935","caldo de verduras":"8480000070326","mantequilla sin sal":"8480000207166","pulpa de ñora":"8480000342294","jalapeños en vinagre escurridos":"8480000331892","pimienta verde en salmuera":"TM6REF0","café descafeinado preparado":"TM6REF1","tomate seco en aceite escurrido":"TM6REF2","hierbabuena fresca":"TM6REF3","ralladura de lima":"TM6REF4","ralladura de limón":"TM6REF5","aceite de sésamo tostado":"TM6REF6","chalota":"TM6REF7","vinagre de arroz":"TM6REF8"});
Object.assign(ingredientEstimates,{"TM6REF0":{"code":"TM6REF0","name":"pimienta verde en salmuera","type":"pending","unit":"g","values":[45,1.8,7.5,0.6]},"TM6REF1":{"code":"TM6REF1","name":"café descafeinado preparado","type":"pending","unit":"ml","values":[1,0.1,0,0]},"TM6REF2":{"code":"TM6REF2","name":"tomate seco en aceite escurrido","type":"pending","unit":"g","values":[213,5,18,14]},"TM6REF3":{"code":"TM6REF3","name":"hierbabuena fresca","type":"pending","unit":"g","values":[44,3.3,5.3,0.7]},"TM6REF4":{"code":"TM6REF4","name":"ralladura de lima","type":"pending","unit":"cdita","values":[1,0,0.1,0]},"TM6REF5":{"code":"TM6REF5","name":"ralladura de limón","type":"pending","unit":"cdita","values":[1,0,0.1,0]},"TM6REF6":{"code":"TM6REF6","name":"aceite de sésamo tostado","type":"pending","unit":"g","values":[900,0,0,100]},"TM6REF7":{"code":"TM6REF7","name":"chalota","type":"pending","unit":"g","values":[72,2.5,14,0.1]},"TM6REF8":{"code":"TM6REF8","name":"vinagre de arroz","type":"pending","unit":"ml","values":[18,0,0.7,0]}});
const sauceMethods={
 570:{"time":23,"tm6":["Pon la cebolla en cuartos, el ajo y la zanahoria en rodajas finas en el vaso. Pica · 6 s / vel. 5.","Baja los restos. Vierte la mitad del caldo y ablanda las verduras · 9 min / 100 °C / vel. 1.","Deslíe el curry y la cúrcuma en el caldo restante. Añádelo y cuece hasta que la zanahoria esté muy tierna · 6 min / 100 °C / vel. 1.","Tritura la base hasta que quede lisa · 45 s / vel. 4 a 8.","Añade la leche evaporada y deja que se integre sin hervir · 4 min / 85 °C / vel. 3."],"pairs":["pollo","pavo","pescado"],"finish":"Si la leche se separa al descongelar, bate brevemente con la batidora de mano y calienta a fuego suave mientras remueves."},
 571:{"time":25,"tm6":["Limpia y seca los champiñones. Córtalos en láminas y dóralos por tandas en una sartén antiadherente seca a fuego medio-alto durante 6 a 8 minutos. Reserva las láminas más doradas.","Mientras tanto, pica la cebolla en cuartos · 4 s / vel. 5.","Baja los restos, añade la mitad del caldo y el tomillo y cocina · 7 min / 100 °C / vel. 1.","Con el resto del caldo recupera el fondo de la sartén. Pasa ese caldo y los champiñones al vaso, salvo las láminas reservadas · 6 min / 100 °C / vel. 1.","Incorpora la leche y la pimienta · 4 min / 90 °C / vel. 2.","Tritura la crema · 40 s / vel. 4 a 8. Reincorpora a mano las láminas reservadas."],"pairs":["pollo","pavo","cerdo","ternera"],"finish":"Si la crema queda granulosa, retira primero las láminas, tritura la base templada y vuelve a incorporarlas."},
 572:{"time":19,"tm6":["Pica la cebolla en cuartos y el ajo · 4 s / vel. 5.","Baja los restos. Añade la mitad del agua y cuece · 7 min / 100 °C / vel. 1. Mientras tanto, corta una quinta parte de los piquillos en tiras y resérvalas.","Disuelve el pimentón en el agua restante. Añádelo con las alubias enjuagadas y el resto de los piquillos · 7 min / 100 °C / vel. 1.","Incorpora el vinagre y tritura · 45 s / vel. 4 a 8.","Devuelve las tiras al vaso y mezcla sin romperlas · 1 min / 90 °C / giro inverso / vel. 1."],"pairs":["pollo","pescado","pavo","cerdo"],"finish":"Añade un hilo de agua si la crema está compacta y remueve con una espátula para mantener enteras las tiras."},
 573:{"time":19,"tm6":["Pela el calabacín para conservar el color dorado. Ponlo en trozos con la cebolla en cuartos y pica · 5 s / vel. 5.","Baja los restos e incorpora el caldo y la cúrcuma. Cuece hasta que la cebolla esté tierna · 14 min / 100 °C / vel. 1.","Tritura la base hasta que quede lisa · 45 s / vel. 4 a 8.","Añade la mostaza de Dijon, la miel y el vinagre. Mezcla sin calor para conservar el aroma · 20 s / vel. 3."],"pairs":["pollo","pavo","cerdo","pescado"],"finish":"Remueve con varillas mientras se templa. Si ha soltado agua, bate antes de reducir para que la mostaza vuelva a ligar la crema."},
 574:{"time":18,"tm6":["Pela el jengibre, córtalo en láminas anchas y ponlo con el zumo y la mitad del agua en el vaso · 10 min / 100 °C / giro inverso / vel. 1.","Retira el jengibre. Disuelve el almidón en el agua fría restante, vuelve a removerlo justo antes de añadirlo al vaso y cocina hasta que la salsa esté brillante · 5 min / 100 °C / vel. 3.","Mezcla el vinagre y la ralladura de naranja, sin la parte blanca, con la salsa sin calor · 15 s / vel. 3.","Guarda el sésamo tostado aparte. Espolvoréalo justo al servir, después de recalentar si has congelado la salsa."],"pairs":["pollo","pavo","cerdo","pescado"],"base":"Salsa de naranja y jengibre sin sésamo","finish":"Si se ha formado un gel, deshazlo primero con varillas en frío y sigue batiendo al calentarlo hasta recuperar el brillo. Añade el sésamo al servir."},
 575:{"time":37,"tm6":["Pica la zanahoria en rodajas, la cebolla en cuartos y el ajo · 6 s / vel. 5.","Baja los restos, añade el agua y ablanda la verdura · 8 min / 100 °C / vel. 1.","Agrega el tomate y la pimienta. Deja que reduzca hasta cubrir el dorso de una cuchara · 25 min / 100 °C / vel. 2.","Tritura · 40 s / vel. 4 a 8. Lava y seca la albahaca, rompe las hojas con los dedos y mézclalas a mano con el tomate caliente."],"pairs":["pollo","pavo","pescado"],"finish":"Si aparece un borde de agua, calienta la salsa destapada en una sartén amplia y remueve hasta que vuelva a ser uniforme."},
 576:{"time":23,"tm6":["Pica la cebolla en cuartos · 5 s / vel. 5. Baja los restos con la espátula.","Incorpora un tercio del caldo y cocina la cebolla hasta que quede muy tierna · 9 min / 100 °C / vel. 1.","Vierte el resto del caldo y la mitad de la pimienta · 4 min / 100 °C / vel. 1.","Tritura la base de cebolla · 40 s / vel. 4 a 8.","Deslíe el almidón en la leche fría. Remueve la mezcla, viértela en el vaso y cocina hasta que espese · 6 min / 95 °C / vel. 3.","Incorpora el resto de la pimienta sin calor · 10 s / vel. 2."],"pairs":["ternera","cerdo","pollo","pavo"],"finish":"Calienta despacio con varillas para deshacer los pequeños grumos de almidón. Si persisten, dale un toque de batidora."},
 577:{"time":26,"tm6":["Corta el tomate en dados y recoge el jugo. Lamina las aceitunas y enjuaga las alcaparras. Pon el ajo en láminas finas con el agua en el vaso · 3 min / 100 °C / vel. 1.","Añade el tomate con su jugo, el concentrado y el orégano. Reduce conservando los dados · 16 min / 100 °C / giro inverso / vel. 1.","Si los dados siguen enteros, aplasta unos pocos con la espátula a máquina parada. Incorpora las aceitunas y las alcaparras escurridas · 3 min / 100 °C / giro inverso / vel. 1."],"pairs":["pescado","pollo"],"finish":"Si se separa el jugo del tomate, aplasta unos dados contra la pared del cazo mientras se calienta. Deja enteras las aceitunas y las alcaparras."},
 578:{"time":48,"tm6":["Precalienta el horno a 190 °C. Pon los dientes de ajo con piel en una fuente pequeña con un poco del caldo. Tapa y asa de 30 a 35 minutos, hasta que cedan al presionarlos.","Mientras pelas los ajos, añade al vaso las alubias enjuagadas, el resto del caldo y el tomillo · 8 min / 100 °C / vel. 1.","Reserva algunos dientes enteros. Añade al vaso los demás, los jugos de la fuente y el zumo de limón. Tritura · 50 s / vel. 4 a 8.","Sirve la crema con los dientes de ajo asados que reservaste."],"pairs":["pollo","cerdo","pescado"],"finish":"Aligera la crema con agua caliente poco a poco. Mezcla alrededor de los dientes de ajo para que conserven su forma."},
 579:{"time":44,"tm6":["Corta la cebolla en plumas finas. Ponla con una cuarta parte del caldo en el vaso y ablándala · 10 min / 100 °C / giro inverso / vel. 1.","Pasa la cebolla a una sartén antiadherente amplia y dórala a fuego medio de 18 a 20 minutos, removiendo. Despega el fondo con pequeñas cantidades de caldo. Guarda la mitad del caldo para terminar.","Pasa la cebolla y sus jugos al vaso. Añade el concentrado de tomate y el vinagre · 2 min / 100 °C / giro inverso / vel. 1.","Añade la pimienta y el caldo reservado. Cocina · 7 min / 100 °C / giro inverso / vel. 1.","Aparta la mitad de la salsa con sus hebras de cebolla. Tritura lo que quede en el vaso · 25 s / vel. 4 a 7. Mezcla ambas partes con la espátula."],"pairs":["ternera","cerdo","pavo","pollo"],"finish":"Calienta en sartén y separa las hebras con una espátula. Si el jugo está muy reducido, añade agua a pequeños chorros."},
 580:{"time":17,"tm6":["Lava el limón, saca tiras de la parte amarilla de la piel y reserva el zumo colado. Aplasta el ajo. Pon el caldo, el ajo, el romero y las tiras de piel en el vaso · 9 min / 100 °C / giro inverso / vel. 1.","Cuela el caldo en un recipiente resistente al calor. Retira los restos del vaso y devuelve el líquido colado.","Diluye el almidón en el agua fría y añádelo al vaso. Cocina hasta que cubra la cuchara · 4 min / 100 °C / vel. 3.","Agrega el zumo de limón sin calor y mezcla · 15 s / vel. 3."],"pairs":["pollo","pavo","pescado"],"finish":"Bate con varillas desde que empieces a calentar para reunir el líquido y el almidón. Evita una reducción larga para conservar el sabor fresco del limón."},
 581:{"time":23,"tm6":["Lava el cilantro y reserva las hojas. Retira las semillas de los pimientos. Pon los pimientos y la cebolla en trozos con los tallos tiernos de cilantro. Trocea sin hacer puré · 3 s / vel. 4.","Baja los restos y agrega el agua. Ablanda las verduras · 6 min / 100 °C / giro inverso / vel. 1.","Añade el tomate en dados con su jugo, el comino y la cayena. Reduce sin deshacer los trozos · 12 min / 100 °C / giro inverso / vel. 1.","Incorpora la lima sin calor · 10 s / giro inverso / vel. 1. Si vas a congelar, guarda solo la salsa. Añade las hojas de cilantro recién picadas al servir."],"pairs":["pollo","cerdo","ternera","pescado","pavo"],"base":"Pimientos y cayena sin cilantro","finish":"Si los pimientos sueltan agua, aparta los dados con una espumadera, reduce el jugo en la sartén y vuelve a mezclar justo al final. Termina con el cilantro fresco."},
 582:{"time":21,"tm6":["Pica la cebolleta en trozos y el jengibre pelado en láminas · 5 s / vel. 5.","Baja los restos, añade la mitad del agua y ablanda la mezcla · 6 min / 100 °C / vel. 1.","Incorpora el curry · 30 s / 100 °C / vel. 2.","Añade el mango en dados y el agua restante · 7 min / 100 °C / giro inverso / vel. 1.","Aparta unos dados tiernos de mango. Agita la leche de coco, agrégala al vaso y calienta suavemente · 3 min / 90 °C / vel. 2.","Añade el zumo de lima y tritura · 40 s / vel. 4 a 8. Reincorpora con la espátula el mango reservado."],"pairs":["pollo","pavo","pescado"],"finish":"Si el coco se separa al descongelar, bate con varillas mientras la salsa se calienta a fuego suave."},
 583:{"time":23,"tm6":["Lava el puerro y córtalo en rodajas. Añádelo al vaso con un tercio del agua · 6 min / 100 °C / vel. 1.","Agrega la manzana en dados pequeños, la pimienta y el agua restante. Cuece hasta ablandar la fruta · 12 min / 100 °C / giro inverso / vel. 1.","Reserva algunos dados. Tritura la base · 40 s / vel. 4 a 8.","Mezcla la mostaza y el vinagre sin calor · 15 s / vel. 3. Incorpora los dados reservados a mano."],"pairs":["cerdo","pollo","pavo","pescado"],"finish":"Si queda demasiado espesa, incorpora agua poco a poco con las varillas hasta que caiga de la cuchara en una cinta ancha."},
 584:{"time":27,"tm6":["Calienta el agua con el romero · 4 min / 100 °C / vel. 1. Deja infusionar 4 minutos con la máquina parada, cuela y reserva el líquido.","Pica la zanahoria en rodajas y la cebolla en cuartos · 6 s / vel. 5. Baja los restos.","Vierte la infusión y la mitad del zumo. Cuece hasta ablandar la zanahoria · 14 min / 100 °C / vel. 1.","Añade el resto del zumo y el vinagre de Jerez. Tritura · 45 s / vel. 4 a 8.","Calienta la crema · 2 min / 100 °C / vel. 2. Con la máquina parada, añade la ralladura de mandarina y mezcla con la espátula."],"pairs":["pollo","pavo","cerdo","pescado"],"finish":"Si al descongelar suelta líquido, vuelve a triturar brevemente y deja que espese destapada antes de servir."},
 585:{"time":22,"tm6":["Separa la coliflor en ramitos pequeños y trocea la cebolleta. Pica ambas · 4 s / vel. 5.","Baja los restos. Añade el agua y cuece · 9 min / 100 °C / vel. 1.","Agrega la pera en dados y la mitad de la pimienta. Cocina hasta que se pueda aplastar la coliflor · 8 min / 100 °C / vel. 1.","Incorpora el zumo de limón y tritura · 50 s / vel. 4 a 8. Añade el resto de la pimienta con la espátula para que se vean las motas."],"pairs":["cerdo","ternera","pollo","pavo"],"finish":"Si notas la pera algo granulosa, pasa la salsa caliente por un colador fino presionando con el dorso de una cuchara."},
 586:{"time":29,"tm6":["Comprueba que las ciruelas no tengan hueso. Ponlas en el vaso junto con la cebolla en cuartos y el ajo · 6 s / vel. 5.","Baja los restos, añade toda el agua y ablanda las ciruelas · 8 min / 100 °C / vel. 1.","Incorpora el tomate triturado, el concentrado, el pimentón ahumado, la cayena y el vinagre. Cuece hasta que espese · 16 min / 100 °C / vel. 2.","Tritura la salsa hasta que quede brillante y sin restos de piel · 50 s / vel. 4 a 8."],"pairs":["pollo","cerdo","ternera"],"finish":"Para usarla como glaseado, caliéntala en una sartén amplia y remueve hasta que se adhiera al dorso de la cuchara."},
 587:{"time":24,"tm6":["Pela el jengibre, córtalo en láminas y ponlo con la zanahoria en rodajas y la cebolleta troceada. Pica · 6 s / vel. 5.","Baja los restos y agrega los orejones en tiras, el agua y el zumo de naranja. Cocina hasta que la fruta esté hinchada y las verduras tiernas · 18 min / 100 °C / vel. 1.","Añade el vinagre de manzana y tritura hasta que desaparezcan las hebras de jengibre · 1 min / vel. 4 a 8."],"pairs":["pollo","pavo","cerdo"],"finish":"Los orejones espesan al reposar. Al recalentar, añade un hilo de agua y remueve hasta que la salsa vuelva a fluir."},
 588:{"time":18,"tm6":["Reserva los cacahuetes tostados enteros y secos para servir. Pica en el vaso la zanahoria en rodajas, el ajo y el jengibre pelado en láminas · 6 s / vel. 5.","Baja los restos y añade el agua y la cayena. Cocina hasta ablandar bien la zanahoria · 13 min / 100 °C / vel. 1.","Añade la crema de cacahuete y tritura · 45 s / vel. 4 a 8.","Vierte la lima y mezcla sin calor · 15 s / vel. 3. Congela solo la salsa. Pica los cacahuetes reservados y espolvoréalos justo antes de comer."],"pairs":["pollo","cerdo","pavo"],"base":"Crema de cacahuete y lima sin los cacahuetes picados","finish":"Bate la crema con un chorrito de agua templada si se ha apelmazado. Añade el cacahuete picado en el plato."},
 589:{"time":23,"tm6":["Pica las almendras en el vaso seco · 3 s / vel. 5. Pásalas a una sartén seca y tuéstalas a fuego medio de 2 a 3 minutos, removiendo hasta que empiecen a dorarse.","Mientras tanto, calienta el agua en el vaso · 5 min / 100 °C / vel. 1. Pasa un tercio a una taza, añade las hebras de azafrán desmenuzadas y tapa.","Incorpora al agua restante las almendras tostadas, el ajo y el puerro laminados y las alubias enjuagadas. Cocina hasta que el puerro esté tierno · 12 min / 100 °C / vel. 1.","Vierte la infusión con las hebras y tritura · 1 min / vel. 4 a 8. Acaba con el zumo de limón y mezcla con la espátula."],"pairs":["pescado","pollo","pavo"],"finish":"Las alubias dan bastante cuerpo. Remueve con varillas al calentar y ajusta con agua hasta que la crema cubra el pescado sin formar una pasta."},
 590:{"time":36,"tm6":["Corta la cebolla en plumas finas. Ponla en el vaso con la mitad del agua · 10 min / 100 °C / giro inverso / vel. 1.","Añade el concentrado de tomate, el tomillo y la pimienta · 1 min / 100 °C / giro inverso / vel. 1.","Vierte el vino y deja que se concentre · 12 min / 100 °C / giro inverso / vel. 1.","Añade el resto del agua y ablanda la cebolla hasta que quede melosa · 8 min / 100 °C / giro inverso / vel. 1.","Reserva unas tiras de cebolla. Tritura el resto con su jugo · 45 s / vel. 4 a 8. Reincorpora las tiras con la espátula."],"pairs":["ternera","pavo","cerdo"],"finish":"Remueve con una espátula para mantener enteras las tiras de cebolla. Si queda suelta, redúcela en una sartén ancha."},
 591:{"time":29,"tm6":["Lava y lamina el puerro y colócalo en el vaso con el agua · 7 min / 100 °C / vel. 1.","Corta la manzana en láminas finas y reserva una cuarta parte. Añade el resto al vaso con la sidra, el tomillo y la pimienta · 12 min / 100 °C / vel. 1.","Cuando la manzana se deshaga al presionarla, tritura · 45 s / vel. 4 a 8.","Agrega las láminas reservadas y ablándalas sin romperlas · 5 min / 95 °C / giro inverso / vel. 1."],"pairs":["pollo","cerdo","pavo"],"finish":"Calienta a fuego suave y mueve el cazo en círculos para ligar la crema sin romper las láminas de manzana."},
 592:{"time":17,"tm6":["Lava el perejil y separa las hojas de los tallos tiernos. Reserva las hojas. Pon los tallos picados, el ajo en láminas finas y el caldo en el vaso · 9 min / 100 °C / vel. 1.","Enjuaga las alubias, escúrrelas y agrégalas al caldo · 4 min / 100 °C / vel. 1.","Tritura la crema de alubias y ajo · 40 s / vel. 4 a 8.","Añade las hojas de perejil y el zumo de limón. Tritura brevemente sin calor para mantener el color · 20 s / vel. 4 a 7."],"pairs":["pescado","pollo","pavo"],"finish":"Si las alubias han espesado mucho la salsa, añade agua poco a poco mientras bates con varillas hasta que cubra el dorso de la cuchara."},
 593:{"time":45,"tm6":["Precalienta el horno a 210 °C. Corta la calabaza en dados de unos 2 cm y la cebolla en gajos similares. Extiende ambas sobre papel de horno y asa de 25 a 30 minutos. Dales la vuelta a mitad del asado.","Mientras terminan de dorarse, calienta el caldo con el tomillo en el vaso · 4 min / 100 °C / vel. 1.","Deja que las verduras pierdan el calor más intenso. Incorpóralas al vaso con el vinagre y remueve · 2 min / 95 °C / vel. 2.","Tritura hasta que la calabaza se funda con la cebolla y la crema quede aterciopelada · 1 min / vel. 4 a 8."],"pairs":["pollo","pavo","cerdo"],"finish":"Si al descongelarse suelta agua, vuelve a integrarla con la batidora antes de decidir si hace falta aligerar la salsa."},
 594:{"time":28,"tm6":["Lava el puerro y córtalo en rodajas finas. Ponlo en el vaso con la mitad del caldo · 8 min / 100 °C / vel. 1.","Separa la coliflor en ramitos pequeños y lamina la parte tierna del tallo. Añade todo al vaso con el resto del caldo y cuece hasta que se aplaste fácilmente · 15 min / 100 °C / vel. 1.","Incorpora la pimienta y tritura · 1 min / vel. 4 a 8. Si quedan hebras de puerro, pasa la crema por un colador fino."],"pairs":["pavo","pollo","pescado"],"finish":"Bate la salsa caliente con la batidora de mano, con el cabezal sumergido para alisarla sin hacer espuma."},
 595:{"time":20,"tm6":["Pon las avellanas tostadas en el vaso seco y pícalas hasta tener una arena gruesa · 3 s / vel. 5. Retira y reserva.","Añade el ajo en láminas, el tomate y la pulpa de pimiento choricero. Reduce · 12 min / 100 °C / vel. 2.","Incorpora el pimiento asado troceado y el pimentón · 4 min / 100 °C / vel. 2.","Vierte el vinagre y tritura · 20 s / vel. 4 a 7.","Devuelve las avellanas al vaso y mezcla sin deshacer todo el grano · 10 s / vel. 3."],"pairs":["pollo","pescado","cerdo"],"finish":"Remueve con una espátula para ligar el jugo del pimiento con la avellana y conservar los pequeños trocitos del fruto seco."},
 596:{"time":21,"tm6":["Pica la cebolleta en trozos · 4 s / vel. 5. Baja los restos de las paredes.","Vierte el caldo y cocina la cebolleta · 6 min / 100 °C / vel. 1.","Añade los guisantes congelados · 10 min / 100 °C / giro inverso / vel. 1. Asegúrate de completar el tiempo que indique el envase desde que se reanude el hervor.","Reserva unos guisantes y añade el limón y la pimienta. Tritura · 50 s / vel. 4 a 8.","Pasa por un colador fino, presionando con una cuchara para eliminar las pieles. Añade los guisantes reservados."],"pairs":["pescado","pollo","pavo"],"finish":"Si el puré está compacto, incorpora un hilo de agua caliente mientras remueves para que vuelva a caer en cinta."},
 597:{"time":21,"tm6":["Separa el brócoli en ramitos pequeños y lamina la parte tierna del tallo. Pon el tallo en el vaso con el agua y el ajo en láminas · 6 min / 100 °C / vel. 1.","Agrega los ramitos y cuece hasta que estén tiernos · 9 min / 100 °C / giro inverso / vel. 1.","Aparta algunos ramitos. Incorpora la pimienta y tritura el resto con su líquido · 45 s / vel. 4 a 8.","Añade el queso de untar en pequeñas cucharadas y mezcla sin calor · 30 s / vel. 3. Reparte por encima los ramitos reservados."],"pairs":["pollo","pavo","pescado"],"finish":"Remueve a fuego suave para que el queso no se separe. Si aparecen grumos, retira del fuego y da unos pulsos de batidora."},
 598:{"time":50,"tm6":["Precalienta el horno a 220 °C. Abre la berenjena a lo largo y marca la pulpa en rombos sin cortar la piel. Ásala boca abajo sobre papel de horno de 30 a 35 minutos, hasta que la piel se hunda al presionarla.","Cuando falten unos 12 minutos de asado, pon el ajo laminado y el tomate en el vaso · 12 min / 100 °C / vel. 2.","Deja que la berenjena pierda el calor más intenso. Saca la pulpa con una cuchara y añádela al tomate · 4 min / 100 °C / vel. 2.","Añade el vinagre y las hojas de albahaca lavadas. Tritura brevemente para conservar una textura rústica · 8 s / vel. 4 a 5."],"pairs":["pavo","pollo","ternera"],"finish":"Si el tomate ha soltado líquido, deja que se evapore en una sartén amplia y remueve hasta que la espátula abra un surco breve."},
 599:{"time":23,"tm6":["Quita las semillas del pimiento. Ponlo en el vaso con la cebolla, ambos en trozos, y pica · 5 s / vel. 5. Baja los restos.","Añade el agua y cocina hasta que el pimiento esté muy blando · 13 min / 100 °C / vel. 1.","Incorpora el maíz escurrido · 5 min / 100 °C / giro inverso / vel. 1. Aparta unos granos para terminar el plato.","Tritura · 1 min / vel. 4 a 8. Pasa por un colador fino, presionando con una cuchara. Mezcla a mano con el zumo de lima y los granos reservados."],"pairs":["pollo","pescado","pavo"],"finish":"Bate con varillas desde el centro del cazo y añade un poco de agua si el almidón del maíz deja la salsa demasiado densa."},
 600:{"time":21,"tm6":["Lava el puerro y córtalo en medias lunas finas. Añádelo al vaso con el caldo · 7 min / 100 °C / vel. 1.","Enjuaga las alubias y añádelas al puerro · 3 min / 100 °C / vel. 1.","Tritura la base de puerro y alubias · 35 s / vel. 4 a 7.","Lava y escurre las espinacas. Añade la mitad al vaso y cocina para que pierdan volumen · 2 min / 100 °C / vel. 2.","Añade el resto de las hojas y deja que se ablanden · 4 min / 100 °C / vel. 2.","Incorpora la nuez moscada y tritura hasta eliminar las hebras · 50 s / vel. 4 a 8."],"pairs":["pollo","pavo","pescado"],"finish":"Integra primero el líquido que hayan soltado las espinacas y aplasta con la espátula cualquier grumo de la crema de alubias."},
 601:{"time":45,"tm6":["Precalienta el horno a 210 °C. Corta las zanahorias en rodajas de 1 cm y la cebolla en gajos gruesos. Extiende sobre papel de horno y asa de 25 a 30 minutos, girando las verduras a mitad de cocción.","Mientras terminan de dorarse, calienta en el vaso el caldo con el comino · 4 min / 100 °C / vel. 1.","Deja que las verduras pierdan el calor más intenso y aparta unas rodajas de zanahoria. Añade el resto de las verduras al caldo y deja reposar 2 minutos para ablandar los bordes.","Agrega el zumo de limón y tritura · 1 min / vel. 4 a 8. Sirve con las rodajas de zanahoria reservadas."],"pairs":["cerdo","pollo","pavo"],"finish":"Si la zanahoria queda algo fibrosa, bate con un chorrito de agua caliente y pasa la salsa por un colador fino."}
};
for(const r of sauces){
 r.traditional=r.steps;
 Object.assign(r,sauceMethods[r.id]);
}
const tm6Collection=[
 {"id":702,"name":"Piquillos, almendra y Jerez","desc":"El vinagre de Jerez aviva el dulzor del pimiento. La almendra da cuerpo sin necesidad de nata.","time":20,"active":6,"ingredients":[[180,"g","pimientos del piquillo al natural escurridos"],[60,"g","cebolla"],[3,"g","ajo"],[12,"g","aceite de oliva"],[100,"ml","caldo de verduras"],[25,"g","almendras tostadas sin sal"],[6,"ml","vinagre de Jerez"],[0.5,"cdita","pimentón dulce ahumado"]],"tm6":["Pica la cebolla en cuartos y el ajo · 4 s / vel. 5.","Baja los restos, añade el aceite y sofríe · 7 min / 120 °C / vel. 1.","Añade piquillos, caldo, almendra y pimentón · 9 min / 100 °C / vel. 1.","Añade el vinagre y tritura hasta que quede muy fina · 50 s / vel. 4 a 8."],"side":"Extiende dos cucharadas bajo la pechuga dorada y el resto junto al arroz. Deja la parte crujiente al aire.","finish":"Si espesa, añade 10 ml de agua por ración al recalentar.","mode":"full","pairs":["pollo","cerdo","pescado"],"tags":["huerta","cremosas"]},
 {"id":703,"name":"Portobello y miso blanco","desc":"Una salsa oscura, de sabor a asado. El truco es dejar que las setas pierdan agua antes de añadir el caldo.","time":25,"active":12,"ingredients":[[240,"g","champiñones portobello"],[70,"g","cebolla"],[15,"g","aceite de oliva"],[140,"ml","caldo de pollo"],[12,"g","miso blanco"],[4,"ml","vinagre de manzana"],[0.125,"cdita","pimienta negra molida"]],"tm6":["Pica la cebolla · 4 s / vel. 5. Baja los restos.","Añade dos tercios del aceite. Mientras, dora las setas con el tercio restante en una sartén amplia y caliente, en dos tandas · 7 min / 120 °C / vel. 1.","Vierte un poco del caldo en la sartén y raspa el fondo dorado. Pasa todo al vaso con las setas, el resto del caldo y la pimienta · 9 min / 100 °C / vel. 1.","Añade miso blanco puro, sin dashi, y vinagre. Tritura y prueba antes de salar · 45 s / vel. 4 a 8."],"side":"Sirve con pollo marcado y puré de patata.","finish":"Si la quieres con tropezones, reserva unas láminas ya doradas y mézclalas tras triturar.","mode":"full","pairs":["pollo","ternera","pavo"],"tags":["huerta"]},
 {"id":704,"name":"Curry de coco, jengibre y lima","desc":"Cremosa y aromática, con un final cítrico. La lima se añade al final para que conserve el aroma.","time":22,"active":6,"ingredients":[[70,"g","cebolla"],[6,"g","jengibre fresco"],[3,"g","ajo"],[10,"g","aceite de oliva"],[1.5,"cdita","curry en polvo"],[180,"ml","leche de coco de lata"],[90,"ml","caldo de verduras"],[12,"ml","zumo de lima"],[1,"cdita","ralladura de lima"]],"tm6":["Pica la cebolla, el jengibre y el ajo · 5 s / vel. 5.","Baja los restos, añade el aceite y sofríe · 7 min / 120 °C / vel. 1.","Añade el curry de especias en polvo y remueve con el sofrito · 30 s / 100 °C / vel. 1.","Agrega el caldo y la leche de coco bien agitada · 10 min / 95 °C / vel. 2.","Tritura la crema · 40 s / vel. 4 a 8. Para servir ahora, mezcla a mano el zumo y la ralladura de lima sin calor."],"side":"Corta el pollo en tiras y mézclalo con la salsa caliente fuera del fuego. Sirve con basmati y deja que absorba el curry.","finish":"Remueve al recalentar y añade 3 ml de zumo y un poco de ralladura por porción al servir.","mode":"parts","pairs":["pollo","pescado"],"tags":["cremosas"],"base":"Crema de coco sin zumo ni ralladura de lima"},
 {"id":705,"name":"Puerro, pera y mostaza antigua","desc":"El dulzor de la pera se equilibra con las semillas de mostaza. Usa una pera madura, todavía firme.","time":26,"active":6,"ingredients":[[140,"g","puerro limpio"],[100,"g","pera pelada y sin corazón"],[12,"g","aceite de oliva"],[125,"ml","caldo de verduras"],[20,"g","mostaza a la antigua"],[8,"ml","zumo de limón"]],"tm6":["Lava a fondo el puerro, córtalo en trozos y pícalo · 5 s / vel. 5.","Baja los restos y pocha con el aceite · 8 min / 120 °C / vel. 1.","Añade la pera en dados pequeños y el caldo. Cocina hasta que la pera esté tierna · 12 min / 100 °C / vel. 1.","Tritura con el limón · 45 s / vel. 4 a 8. Para servir ahora, incorpora la mostaza con una cuchara."],"side":"Vierte una franja sobre el solomillo en medallones. Deja las semillas enteras para que se noten al morder.","finish":"Añade 5 g de mostaza por ración tras calentar.","mode":"parts","pairs":["cerdo","pavo","pescado"],"tags":["fruta","cremosas"],"base":"Puerro y pera sin mostaza"},
 {"id":706,"name":"Pimienta verde y cebolla","desc":"Una versión de la salsa de asador con patata para espesar y un poco de leche evaporada para darle brillo.","time":27,"active":7,"ingredients":[[100,"g","cebolla"],[60,"g","patata pelada"],[12,"g","aceite de oliva"],[150,"ml","caldo de verduras"],[8,"g","pimienta verde en salmuera"],[80,"g","leche evaporada"],[5,"g","mostaza de Dijon"]],"tm6":["Pica la cebolla · 4 s / vel. 5. Baja los restos.","Añade el aceite y sofríe · 7 min / 120 °C / vel. 1.","Añade la patata en dados de 1 cm, el caldo y la pimienta escurrida y enjuagada. Comprueba que la patata se deshaga · 15 min / 100 °C / vel. 1.","Tritura brevemente con la mostaza · 25 s / vel. 4 a 7. Para congelar, para aquí.","Para servir, añade la leche evaporada y mezcla con calor suave · 3 min / 80 °C / vel. 2."],"side":"Si prefieres un punto más suave, empieza con la mitad de los granos. Con ternera, añade un toque de pimienta recién molida en el plato.","finish":"Calienta bien la base y termina con 20 g de leche por ración.","mode":"parts","pairs":["ternera","cerdo","pollo"],"tags":["cremosas"],"base":"Base de pimienta y patata sin leche evaporada"},
 {"id":707,"name":"Barbacoa de ciruela y café","desc":"La ciruela da la textura pegajosa. El café y el pimentón aportan ese fondo ligeramente amargo de la parrilla.","time":30,"active":7,"ingredients":[[65,"g","cebolla"],[4,"g","ajo"],[10,"g","aceite de oliva"],[170,"g","tomate triturado"],[55,"g","ciruelas pasas sin hueso"],[50,"ml","agua"],[25,"ml","café descafeinado preparado"],[15,"ml","vinagre de manzana"],[10,"ml","salsa de soja reducida en sal"],[1,"cdita","pimentón dulce ahumado"]],"tm6":["Pica cebolla y ajo · 5 s / vel. 5. Baja los restos.","Agrega el aceite y sofríe · 7 min / 120 °C / vel. 1.","Añade el resto de ingredientes. Comprueba antes que las ciruelas estén deshuesadas · 17 min / 100 °C / vel. 2.","Tritura hasta que la salsa cubra el dorso de una cuchara · 50 s / vel. 4 a 8."],"side":"Pinta el pollo ya dorado con una capa fina al sacarlo de la plancha. La ciruela se quema si la pones al principio.","finish":"Para un bocadillo basta con una o dos cucharadas.","mode":"full","pairs":["cerdo","pollo","ternera"],"tags":["fruta"]},
 {"id":708,"name":"Cacahuete tostado y mandarina","desc":"Un satay rápido para mojar tiras de pollo. El zumo de mandarina suaviza la intensidad del cacahuete.","time":16,"active":5,"ingredients":[[50,"g","cebolla"],[6,"g","jengibre fresco"],[8,"g","aceite de oliva"],[65,"g","crema de cacahuete 100 %"],[95,"ml","zumo de mandarina"],[100,"ml","agua"],[15,"ml","salsa de soja reducida en sal"],[8,"ml","vinagre de arroz"]],"tm6":["Pica cebolla y jengibre · 5 s / vel. 5. Baja los restos.","Añade el aceite y sofríe · 6 min / 120 °C / vel. 1.","Añade agua, zumo, crema de cacahuete y soja. Remueve mientras se liga la salsa · 7 min / 90 °C / vel. 3.","Añade el vinagre y tritura · 35 s / vel. 4 a 7."],"side":"Sirve en un cuenco pequeño para mojar. Para mezclar con fideos, añade un poco de agua caliente hasta que fluya.","finish":"Suele espesar bastante en frío. Al recalentar, bate con 10-15 ml de agua por ración.","mode":"full","pairs":["pollo","cerdo"],"tags":["cremosas","fruta"]},
 {"id":709,"name":"Manzana asada y romero","desc":"Un puré de manzana salado y ligero, con los bordes tostados de la fruta y un toque de romero.","time":32,"active":9,"ingredients":[[200,"g","manzana Golden pelada y sin corazón"],[75,"g","cebolla"],[15,"g","aceite de oliva"],[125,"ml","caldo de pollo"],[8,"ml","vinagre de manzana"],[0.25,"cdita","romero seco"]],"tm6":["Asa la manzana en gajos con un tercio del aceite en horno ya caliente a 210 °C unos 20 min. Gira a mitad hasta dorar.","Mientras, pica la cebolla · 4 s / vel. 5. Baja los restos.","Añade el aceite restante y el romero. Sofríe · 7 min / 120 °C / vel. 1.","Incorpora la manzana dorada y el caldo · 8 min / 100 °C / vel. 1.","Añade el vinagre y tritura hasta que quede sedosa · 40 s / vel. 4 a 8."],"side":"Pruébala con lomo y boniato. Si la manzana es muy dulce, ajusta con unas gotas más de vinagre al probarla.","finish":"Conserva algo de caldo para aligerarla al recalentar.","mode":"full","pairs":["cerdo","pavo","pollo"],"tags":["fruta"]},
 {"id":710,"name":"Chimichurri de tomates secos","desc":"Una salsa ácida y herbácea con pequeños trozos de tomate. Aquí interesa picar poco para conservar textura.","time":8,"active":8,"ingredients":[[65,"g","tomate seco en aceite escurrido"],[25,"g","perejil fresco"],[3,"g","ajo"],[20,"ml","vinagre de Jerez"],[50,"g","aceite de oliva"],[50,"ml","agua"],[1,"cdita","orégano seco"],[0.5,"cdita","pimentón dulce ahumado"]],"tm6":["Con vaso frío, pica el tomate, el ajo y el perejil lavado y seco · 4 s / vel. 5. Baja los restos.","Agrega el agua, el vinagre, el orégano y el pimentón. Mezcla sin hacer puré · 10 s / vel. 3.","Incorpora el aceite y mezcla a velocidad baja · 10 s / vel. 2. Deja que repose 5 min en frío."],"side":"Sirve con carne fileteada. Pon una cucharada en cada corte para que la vinagreta se reparta bien.","finish":"Mejor recién hecho. Conserva en frío hasta servir y prepara solo lo que vayas a utilizar.","mode":"fresh","pairs":["ternera","pollo"],"tags":["huerta"]},
 {"id":711,"name":"Yogur griego, comino y limón","desc":"La salsa fría que pondría a unas tiras de pollo con pan tostado. El comino tostado hace la diferencia.","time":5,"active":5,"ingredients":[[250,"g","yogur griego natural ligero"],[2,"g","ajo"],[10,"g","hierbabuena fresca"],[15,"ml","zumo de limón"],[10,"g","aceite de oliva"],[0.5,"cdita","comino molido"]],"tm6":["Sartén / 20-30 s · Tuesta el comino en una sartén seca a fuego medio, solo hasta que desprenda aroma. Deja enfriar.","En el vaso frío, pica la hierbabuena lavada y seca con el ajo · 4 s / vel. 7. Baja los restos.","Añade todos los demás ingredientes, incluido el comino. Mezcla suavemente · 15 s / vel. 3."],"side":"Ponla en el pan justo antes de cerrar el bocadillo. Unas gotas de limón al final la hacen más fresca.","finish":"Hazla en frío y mantenla refrigerada hasta servir. Evitaría congelarla porque el yogur puede separarse.","mode":"fresh","pairs":["pollo","pavo"],"tags":["cremosas"]},
 {"id":712,"name":"Azafrán, almendra y limón","desc":"Sabe a guiso marinero. La almendra espesa el caldo y el azafrán aporta color y aroma sin tapar la merluza.","time":22,"active":6,"ingredients":[[70,"g","cebolla"],[3,"g","ajo"],[12,"g","aceite de oliva"],[200,"ml","caldo de verduras"],[35,"g","almendras tostadas sin sal"],[8,"ud","hebras de azafrán"],[8,"ml","zumo de limón"]],"tm6":["Pica la cebolla y el ajo · 4 s / vel. 5. Baja los restos.","Agrega el aceite y sofríe. Mientras, machaca ligeramente las hebras de azafrán en un mortero · 7 min / 120 °C / vel. 1.","Vierte un poco de caldo en el mortero para recuperar el azafrán. Añádelo junto con el resto del caldo y la almendra · 10 min / 100 °C / vel. 1.","Añade el limón y tritura muy fino · 50 s / vel. 4 a 8. Pasa por un colador si quieres una textura de restaurante."],"side":"Sirve bajo la merluza y acompaña con patatas cocidas chafadas con un tenedor para que recojan la salsa.","finish":"Remueve bien al calentar para volver a integrar la almendra.","mode":"full","pairs":["pescado"],"tags":["cremosas"]},
 {"id":713,"name":"Puerro, limón y eneldo","desc":"Una crema suave y fresca para equilibrar el sabor graso del salmón. El eneldo se incorpora al final.","time":24,"active":6,"ingredients":[[160,"g","puerro limpio"],[12,"g","aceite de oliva"],[150,"ml","caldo de verduras"],[80,"g","yogur griego natural ligero"],[12,"ml","zumo de limón"],[4,"g","eneldo fresco"],[1,"cdita","ralladura de limón"]],"tm6":["Lava el puerro y pícalo en el vaso · 5 s / vel. 5.","Baja los restos. Sofríe con el aceite · 8 min / 120 °C / vel. 1.","Añade el caldo. Cocina hasta ablandar el puerro · 12 min / 100 °C / vel. 1.","Tritura la crema · 45 s / vel. 4 a 8. Para congelar, para aquí.","Fuera del vaso · Deja templar la porción que vayas a servir. Mezcla a mano el yogur con un poco de crema y después con el resto, el zumo y la ralladura de limón y el eneldo picado."],"side":"Salsea el plato y coloca el salmón encima, con la piel crujiente hacia arriba.","finish":"Por ración, termina con 20 g de yogur, 3 ml de zumo, ralladura y 1 g de eneldo.","mode":"parts","pairs":["pescado"],"tags":["huerta","cremosas"],"base":"Puerro triturado sin yogur, limón ni eneldo"},
 {"id":714,"name":"Verde de ajo, perejil y guisantes","desc":"Un fondo de verduras con el dulzor del guisante y el frescor del perejil. Queda lisa sin harina.","time":18,"active":6,"ingredients":[[120,"g","guisantes congelados"],[6,"g","ajo"],[15,"g","aceite de oliva"],[180,"ml","caldo de verduras"],[16,"g","perejil fresco"],[8,"ml","zumo de limón"]],"tm6":["Pica el ajo con el aceite · 4 s / vel. 6. Baja los restos.","Sofríe brevemente sin que el ajo se oscurezca · 3 min / 100 °C / vel. 1.","Añade los guisantes y el caldo. Cocina hasta que estén tiernos y cumplan el tiempo de cocción del envase desde el hervor · 12 min / 100 °C / vel. 1.","Para servir ahora, añade perejil lavado y limón. Para congelar, reserva ambos. Tritura · 50 s / vel. 4 a 8. Si quedan pieles, pasa por un colador fino."],"side":"Una cucharada sobre cada trozo de merluza y el resto alrededor. Pruébala también con dorada a la plancha.","finish":"Tras recalentar, añade por ración 4 g de perejil muy picado y 2 ml de zumo.","mode":"parts","pairs":["pescado"],"tags":["huerta"],"base":"Guisantes sin perejil ni limón"},
 {"id":715,"name":"Tomate, aceituna y alcaparra","desc":"Salsa mediterránea de tomate concentrado y fondo salino. Las aceitunas se añaden después de triturar.","time":29,"active":7,"ingredients":[[260,"g","tomate triturado"],[65,"g","cebolla"],[4,"g","ajo"],[12,"g","aceite de oliva"],[35,"g","aceitunas negras sin hueso escurridas"],[12,"g","alcaparras escurridas"],[0.5,"cdita","orégano seco"]],"tm6":["Pica la cebolla y el ajo · 4 s / vel. 5. Baja los restos.","Agrega el aceite y sofríe · 7 min / 120 °C / vel. 1.","Incorpora tomate y orégano. Reduce hasta que el tomate pierda el sabor a crudo · 17 min / 100 °C / vel. 1.","Tritura la base de tomate · 25 s / vel. 4 a 7.","Añade las aceitunas troceadas y las alcaparras enjuagadas. Mezcla para que queden trocitos · 2 min / 90 °C / giro inverso / vel. 1."],"side":"Va especialmente bien con bacalao. Prueba el conjunto antes de salar porque los encurtidos ya sazonan.","finish":"Calienta a fuego suave y remueve para que el tomate no se pegue al fondo.","mode":"full","pairs":["pescado"],"tags":["huerta"]},
 {"id":716,"name":"Glaseado de naranja y soja","desc":"Una salsa brillante y ligera para pincelar. El jengibre equilibra la fruta y el sésamo aporta aroma tostado.","time":16,"active":6,"ingredients":[[200,"ml","zumo de naranja"],[30,"ml","salsa de soja reducida en sal"],[8,"g","jengibre fresco"],[4,"g","ajo"],[10,"g","miel"],[10,"ml","vinagre de arroz"],[6,"g","almidón de maíz"],[30,"ml","agua"],[4,"g","aceite de sésamo tostado"]],"tm6":["Pica el ajo y el jengibre · 5 s / vel. 6. Baja los restos.","Vierte el zumo, la soja, la miel y el vinagre · 8 min / 100 °C / vel. 2.","Disuelve el almidón en el agua fría, añádelo y cuece hasta que espese ligeramente · 4 min / 100 °C / vel. 3.","Añade el aceite de sésamo y tritura · 25 s / vel. 4 a 7. Cuela si quedan fibras."],"side":"Pincela el pescado ya cocinado. Con el salmón, pon un poco sobre el arroz y conserva la piel seca.","finish":"Al recalentar bate con varillas y ajusta con una cucharada de agua si hace falta.","mode":"full","pairs":["pescado","pollo"],"tags":["fruta"]},
 {"id":717,"name":"Ajo confitado y alubia blanca","desc":"La alubia aporta una textura de crema espesa. El ajo cocinado a fuego suave queda dulce y redondo.","time":30,"active":6,"ingredients":[[30,"g","ajo"],[35,"g","aceite de oliva"],[135,"g","alubias blancas cocidas y escurridas"],[140,"ml","caldo de verduras"],[12,"ml","zumo de limón"],[0.125,"cdita","pimienta negra molida"]],"tm6":["Corta los ajos en láminas finas. Ponlos con el aceite en el vaso, sin mariposa. Cocina hasta que estén blandos · 16 min / 90 °C / giro inverso / vel. 1.","Enjuaga las alubias y añádelas con el caldo y la pimienta · 9 min / 100 °C / vel. 1.","Agrega el zumo de limón y tritura · 50 s / vel. 4 a 8. Pasa por un colador si quedan pieles."],"side":"Extiende una capa gruesa bajo las lascas de bacalao y espolvorea un poco de pimentón dulce, si te gusta.","finish":"Para hacerla más fluida, añade caldo al recalentar.","mode":"full","pairs":["pescado","pollo"],"tags":["cremosas"]},
 {"id":718,"name":"Mango, lima y jalapeño","desc":"Una salsa fría y agridulce para contrastar con el pescado recién hecho. Ajusta el picante antes de servir.","time":6,"active":6,"ingredients":[[200,"g","mango pelado y sin hueso"],[25,"g","cebolleta"],[20,"ml","zumo de lima"],[12,"g","aceite de oliva"],[35,"ml","agua"],[6,"g","cilantro fresco"],[3,"g","jalapeños en vinagre escurridos"]],"tm6":["Pon en el vaso frío la cebolleta, el cilantro lavado y el jalapeño escurrido. Puedes omitirlo si lo quieres suave · 4 s / vel. 5.","Baja los restos y añade mango en dados, agua, lima y aceite · 30 s / vel. 5 a 8.","A mano · Prueba una cucharadita. Si el mango es muy fibroso, cuela la salsa. Si queda demasiado densa, incorpora 10 g de agua."],"side":"Sirve una cucharada en cada taco de pescado o en el fondo del plato con filetes de lubina.","finish":"Prepárala el día que la vayas a tomar y mantenla fría hasta servir. Así conserva el aroma de la lima y el cilantro.","mode":"fresh","pairs":["pescado"],"tags":["fruta"]},
 {"id":719,"name":"Romesco rápido de avellana","desc":"El pimiento asado, la ñora y los frutos secos tostados dan sabor a brasa. No hace falta encender el horno.","time":18,"active":6,"ingredients":[[160,"g","pimiento rojo asado y escurrido"],[100,"g","tomate triturado"],[4,"g","ajo"],[20,"g","aceite de oliva"],[40,"g","avellanas tostadas sin sal"],[12,"g","pulpa de ñora"],[12,"ml","vinagre de Jerez"],[35,"ml","agua"]],"tm6":["Pica el ajo junto con el pimiento · 4 s / vel. 5.","Baja los restos. Añade el aceite, el tomate, la pulpa de ñora y el agua. Cocina hasta que el tomate se concentre · 13 min / 100 °C / vel. 2.","Añade las avellanas y el vinagre. Tritura y ajusta la textura según te guste · 35 s / vel. 4 a 8."],"side":"Deja algo de textura para la dorada. Si vas a servirla con rape, tritura 15 s más a velocidad 7 con el cubilete.","finish":"Recalienta removiendo y añade unas gotas de vinagre al probar si ha perdido chispa.","mode":"full","pairs":["pescado","pollo"],"tags":["huerta"]},
 {"id":720,"name":"Mantequilla de limón y alcaparras","desc":"La versión para días de pescado a la plancha. La mantequilla se incorpora fría, en dados, para ligar la salsa.","time":22,"active":7,"ingredients":[[70,"g","chalota"],[10,"g","aceite de oliva"],[170,"ml","caldo de verduras"],[50,"g","mantequilla sin sal"],[18,"ml","zumo de limón"],[20,"g","alcaparras escurridas"],[5,"g","perejil fresco"]],"tm6":["Pica la chalota · 4 s / vel. 5. Baja los restos.","Agrega el aceite y sofríe · 6 min / 120 °C / vel. 1.","Añade el caldo y reduce · 10 min / 100 °C / vel. 1.","Tritura la base. Si la vas a congelar, para aquí · 30 s / vel. 4 a 7.","A mano · Para servir ahora, vierte en un cazo, retira del fuego y espera a que deje de hervir. Bate con varillas añadiendo la mantequilla poco a poco. Mezcla con limón, alcaparras y perejil picado."],"side":"Sirve enseguida sobre el pescado con patata cocida. Una vez ligada, evita que hierva para que conserve el brillo.","finish":"Por porción, tras recalentar, añade 12,5 g de mantequilla, 4,5 ml de zumo de limón, 5 g de alcaparras y 1,25 g de perejil.","mode":"parts","pairs":["pescado"],"tags":["cremosas"],"base":"Chalota y caldo triturados"},
 {"id":721,"name":"Maíz tostado, lima y pimentón","desc":"Salsa dorada con el dulzor del maíz y un toque ahumado. Pásala por un colador fino para que quede aterciopelada.","time":23,"active":10,"ingredients":[[180,"g","maíz dulce escurrido"],[55,"g","cebolla"],[15,"g","aceite de oliva"],[145,"ml","caldo de verduras"],[12,"ml","zumo de lima"],[0.5,"cdita","pimentón dulce ahumado"]],"tm6":["Pica la cebolla · 4 s / vel. 5. Baja los restos.","Agrega dos tercios del aceite. Mientras se sofríe, seca el maíz y dóralo en una sartén amplia con el resto del aceite, unos 5 min · 7 min / 120 °C / vel. 1.","Añade el maíz, el caldo y el pimentón · 10 min / 100 °C / vel. 1.","Tritura · 1 min / vel. 4 a 8. Pasa por un colador y añade el zumo de lima al servir."],"side":"Úsala como base de un plato de merluza a la plancha. El fondo tostado combina muy bien con un arroz suelto.","finish":"Tras recalentar, termina con 3 ml de zumo de lima por ración.","mode":"parts","pairs":["pescado","pollo"],"tags":["huerta","cremosas"],"base":"Crema de maíz sin lima"},
 {"id":722,"name":"Crema de cheddar y pimentón ahumado","desc":"Crema de cheddar con un punto de mostaza. La calabaza le da color y textura para que se agarre bien a la carne.","time":28,"active":8,"ingredients":[[140,"g","calabaza pelada"],[45,"g","cebolla"],[8,"g","aceite de oliva"],[120,"ml","leche semidesnatada"],[65,"g","queso cheddar"],[7,"g","mostaza de Dijon"],[0.5,"cdita","pimentón dulce ahumado"]],"tm6":["Ralla el cheddar bien frío en dados · 8 s / vel. 7. Reserva.","Pica la cebolla y la calabaza en trozos · 5 s / vel. 5. Baja los restos de las paredes.","Añade el aceite y sofríe · 6 min / 120 °C / vel. 1.","Incorpora la leche y el pimentón. Cocina hasta que la calabaza esté blanda · 13 min / 95 °C / vel. 2.","Añade la mostaza y tritura la base · 40 s / vel. 4 a 8. Si vas a congelar, detente aquí.","Para servir, añade el cheddar y fúndelo sin hervir · 3 min / 75 °C / vel. 3."],"side":"Cubre unas tiras de pollo al roner ya doradas y sirve con patatas al horno. También funciona en una hamburguesa de ternera.","finish":"Después de calentar la base, aparta del fuego y bate con el cheddar rallado de esa ración hasta que se funda.","mode":"parts","pairs":["pollo","ternera","pavo"],"tags":["cremosas","huerta"],"base":"Crema de calabaza y mostaza sin el cheddar"},
 {"id":723,"name":"Calabaza, castañas y tomillo","desc":"Crema de otoño para acompañar asados. La castaña cocida le da un sabor dulce y una textura densa que se aligera con unas gotas de vinagre.","time":28,"active":8,"ingredients":[[150,"g","calabaza pelada"],[65,"g","castañas cocidas y peladas al natural"],[50,"g","puerro limpio"],[10,"g","aceite de oliva"],[145,"ml","agua"],[0.5,"cdita","tomillo seco"],[8,"ml","vinagre de manzana"]],"tm6":["Trocea el puerro lavado y la calabaza en dados. Pícalos juntos · 5 s / vel. 5. Baja los restos.","Sofríe con el aceite y el tomillo · 7 min / 120 °C / vel. 1.","Añade las castañas partidas y el agua. Cocina hasta que la calabaza se pueda aplastar · 15 min / 100 °C / vel. 1.","Agrega el vinagre y tritura hasta obtener una crema satinada · 50 s / vel. 4 a 8."],"side":"Coloca debajo de una pechuga de pavo asada o de pollo al roner y termina con unas vueltas de pimienta si te gusta.","finish":"Al recalentar, añade el agua necesaria para que caiga lentamente de la cuchara. Remueve con varillas para deshacer los grumos de castaña.","mode":"full","pairs":["pollo","pavo","cerdo"],"tags":["cremosas","huerta"]},
 {"id":724,"name":"Arándanos al vinagre de Jerez","desc":"Salsa granate de arándanos con pimienta negra y un toque de naranja. El vinagre le da el punto ácido de una reducción afrutada.","time":25,"active":7,"ingredients":[[195,"g","arándanos ultracongelados"],[60,"g","cebolla morada"],[8,"g","aceite de oliva"],[85,"ml","zumo de naranja"],[12,"g","miel"],[15,"ml","vinagre de Jerez"],[0.25,"cdita","pimienta negra molida"]],"tm6":["Pica la cebolla morada · 4 s / vel. 5. Baja los restos.","Sofríe con el aceite · 6 min / 120 °C / vel. 1.","Añade los arándanos, el zumo, la miel y la pimienta. Asegúrate de que la fruta hierva al menos dos minutos y respeta también la cocción indicada en el envase · 15 min / 100 °C / vel. 2.","Añade el vinagre y tritura. Pasa por un colador fino para retirar las pieles · 45 s / vel. 4 a 8."],"side":"Dibuja una franja de salsa sobre el solomillo de cerdo o sírvela al lado de unas lonchas de pavo asado.","finish":"Recalienta removiendo bien. Si queda demasiado densa para verterla, ajusta con una cucharada de agua caliente.","mode":"full","pairs":["cerdo","pavo","pollo"],"tags":["fruta"]},
 {"id":725,"name":"Pepinillos, Dijon y cebollino","desc":"Salsa fría de hamburguesería con yogur ligero, pequeños dados de pepinillo y una punta de mostaza.","time":8,"active":8,"ingredients":[[205,"g","yogur griego natural ligero"],[60,"g","pepinillos en vinagre escurridos"],[18,"g","mostaza de Dijon"],[25,"g","cebolleta"],[8,"g","cebollino fresco"],[6,"g","miel"]],"tm6":["Con el vaso frío, pica la cebolleta en trozos con el cebollino lavado y seco · 4 s / vel. 5. Baja los restos.","Añade los pepinillos bien secos en trozos y pica brevemente para conservar algo de textura · 2 s / vel. 4.","Incorpora el yogur, la mostaza y la miel. Mezcla sin triturar los pepinillos · 15 s / giro inverso / vel. 2."],"side":"Úntala en una hamburguesa de ternera o pon un cuenco al lado de unas tiras doradas de pechuga de pollo.","finish":"Mantenla refrigerada hasta el momento de servir. Remueve con una cuchara para integrar el suero del yogur.","mode":"fresh","pairs":["ternera","pollo","pavo"],"tags":["cremosas"]},
 {"id":726,"name":"Mole suave de chocolate y almendras","desc":"Tomate, almendra y especias con una pequeña cantidad de chocolate negro. El cacao aporta profundidad y deja una salsa oscura y brillante.","time":30,"active":9,"ingredients":[[155,"g","tomate triturado"],[55,"g","cebolla"],[4,"g","ajo"],[10,"g","aceite de oliva"],[35,"g","almendras tostadas sin sal"],[100,"ml","agua"],[14,"g","chocolate negro 85 %"],[0.25,"cdita","canela molida"],[0.5,"cdita","comino molido"],[0.5,"cdita","pimentón dulce ahumado"]],"tm6":["Muele las almendras en el vaso seco · 10 s / vel. 8. Reserva.","Pica la cebolla con el ajo · 4 s / vel. 5. Baja los restos.","Añade el aceite y sofríe · 7 min / 120 °C / vel. 1.","Agrega el tomate, el agua, la almendra molida, la canela, el comino y el pimentón. Cocina hasta que espese · 16 min / 100 °C / vel. 2.","Tritura la salsa hasta que no se note el granillo de la almendra · 45 s / vel. 4 a 8.","Añade el chocolate troceado y deja que se funda con el calor residual · 1 min / vel. 3."],"side":"Baña el pollo al roner recién cortado y sirve con arroz blanco. La salsa tiene suficiente intensidad para acompañar también carne de cerdo desmigada.","finish":"Remueve con varillas a fuego suave para que el chocolate se integre. Si espesa demasiado, añade un hilo de agua caliente.","mode":"full","pairs":["pollo","cerdo","pavo"],"tags":["cremosas"]},
 {"id":727,"name":"Setas de ostra al vinagre de Jerez","desc":"Una salsa de setas con dos texturas. Parte se tritura con alubias hasta quedar cremosa y el resto se deja en tiras.","time":29,"active":10,"ingredients":[[220,"g","setas de ostra"],[55,"g","cebolla"],[4,"g","ajo"],[12,"g","aceite de oliva"],[60,"g","alubias blancas cocidas y escurridas"],[110,"ml","agua"],[10,"ml","vinagre de Jerez"],[0.25,"cdita","pimienta negra molida"]],"tm6":["Pica la cebolla con el ajo y baja los restos del vaso · 5 s / vel. 5.","Añade el aceite y sofríe · 6 min / 120 °C / vel. 1.","Corta las setas limpias en tiras, agrégalas y cocina hasta que estén tiernas. Reserva algunas tiras cocinadas · 10 min / 120 °C / giro inverso / vel. 1.","Añade el agua, la pimienta y las alubias enjuagadas · 7 min / 100 °C / vel. 1.","Vierte el vinagre y tritura la salsa hasta que quede lisa · 45 s / vel. 4 a 8.","Vuelve a añadir las tiras de setas y repártelas sin romperlas · 10 s / giro inverso / vel. 1."],"side":"Reparte las setas sobre medallones de ternera o pechuga de pollo y deja la crema junto a unas patatas chafadas.","finish":"Mezcla con espátula para mantener enteras las tiras. Si las alubias han espesado la crema, añade un poco de agua caliente.","mode":"full","pairs":["ternera","pollo","pavo"],"tags":["cremosas","huerta"]},
 {"id":728,"name":"Barbacoa de cerveza tostada 0,0 %","desc":"Barbacoa de tomate con notas de malta, pimentón ahumado y miel. La cerveza tostada equilibra el dulzor.","time":33,"active":8,"ingredients":[[170,"ml","cerveza tostada 0,0 %"],[140,"g","tomate tamizado sin piel"],[30,"g","tomate concentrado"],[60,"g","cebolla"],[5,"g","ajo"],[10,"g","aceite de oliva"],[18,"g","miel"],[15,"ml","vinagre de manzana"],[1,"cdita","pimentón dulce ahumado"],[0.25,"cdita","pimienta negra molida"]],"tm6":["Pica la cebolla y el ajo. Baja los restos y deja que la cerveza pierda el gas en una jarra · 5 s / vel. 5.","Añade el aceite y sofríe · 7 min / 120 °C / vel. 1.","Agrega el concentrado de tomate y remueve con el sofrito · 2 min / 100 °C / vel. 2.","Vierte la cerveza sin espuma, el tomate tamizado, la miel, el vinagre, el pimentón y la pimienta. Cocina hasta que la mezcla cubra la cuchara · 18 min / 100 °C / vel. 2.","Tritura hasta que la salsa tenga un brillo uniforme · 40 s / vel. 4 a 8."],"side":"Pinta el pollo o las costillas ya doradas al sacarlas de la plancha. La miel se puede quemar si pincelas demasiado pronto.","finish":"Calienta removiendo. Si queda muy líquida, reduce unos instantes en un cazo ancho para que vuelva a adherirse a la carne.","mode":"full","pairs":["cerdo","pollo","ternera"],"tags":[]},
 {"id":729,"name":"Boniato, lima y cayena","desc":"El boniato da una crema naranja y untuosa. La lima y el toque justo de cayena cortan el dulzor.","time":30,"active":8,"ingredients":[[175,"g","boniato pelado"],[50,"g","cebolleta"],[6,"g","jengibre fresco"],[10,"g","aceite de oliva"],[175,"ml","agua"],[16,"ml","zumo de lima"],[0.125,"cdita","cayena molida"]],"tm6":["Pica la cebolleta y el jengibre en rodajas, con el boniato en dados de 2 cm · 6 s / vel. 5. Baja los restos.","Añade el aceite y sofríe · 6 min / 120 °C / vel. 1.","Vierte el agua y añade la cayena. Cocina hasta que el boniato se deshaga al presionar · 17 min / 100 °C / vel. 1.","Agrega la lima y tritura hasta que la salsa fluya sin grumos · 45 s / vel. 4 a 8."],"side":"Extiende la salsa bajo tiras de pollo al roner. Con lomo a la plancha, sirve una cucharada grande junto a cada filete.","finish":"Agrega un poco de agua durante el recalentado. Remueve desde las esquinas del cazo porque el boniato tiende a pegarse.","mode":"full","pairs":["pollo","cerdo","pavo"],"tags":["cremosas","huerta"]},
 {"id":730,"name":"Crema de feta y pimiento asado","desc":"Salsa de color coral con el contraste salado del feta y el dulzor del pimiento. La mezcla de queso y orégano recuerda a una crema griega para mojar.","time":20,"active":7,"ingredients":[[200,"g","pimiento rojo asado y escurrido"],[85,"g","queso feta"],[45,"g","cebolla"],[4,"g","ajo"],[10,"g","aceite de oliva"],[45,"ml","agua"],[0.5,"cdita","orégano seco"],[8,"ml","zumo de limón"]],"tm6":["Pica la cebolla con el ajo · 4 s / vel. 5. Baja los restos de las paredes.","Incorpora el aceite y sofríe · 6 min / 120 °C / vel. 1.","Añade el pimiento en tiras, el agua y el orégano · 8 min / 100 °C / vel. 1.","Incorpora el limón y tritura. Para congelar, reserva la salsa en este punto · 35 s / vel. 4 a 8.","Para servir, añade el feta desmenuzado y bate sin volver a calentar · 25 s / vel. 4 a 6."],"side":"Sirve con pollo en tiras, patatas y pan tostado. Pruébala antes de salar el pollo porque el feta aporta bastante sal.","finish":"Retira la base caliente del fuego, deja que cese el hervor y mezcla con la parte correspondiente de feta muy desmenuzado.","mode":"parts","pairs":["pollo","pavo","cerdo"],"tags":["huerta","cremosas"],"base":"Pimiento asado al orégano sin feta"},
 {"id":731,"name":"Lombarda y manzana con clavo","desc":"Una crema violeta de col lombarda con manzana y un toque muy discreto de clavo. El vinagre realza el color.","time":32,"active":9,"ingredients":[[155,"g","col lombarda"],[105,"g","manzana Golden pelada y sin corazón"],[45,"g","cebolla morada"],[12,"g","aceite de oliva"],[145,"ml","agua"],[12,"ml","vinagre de manzana"],[0.125,"cdita","clavo molido"]],"tm6":["Retira el nervio duro de la lombarda y córtala en tiras. Pícala con la cebolla y la manzana en cuartos · 6 s / vel. 5. Baja los restos.","Añade el aceite y rehoga · 7 min / 120 °C / vel. 1.","Vierte el agua y añade el clavo. Cocina hasta que las hojas estén muy tiernas · 19 min / 100 °C / vel. 1.","Incorpora el vinagre y tritura hasta obtener una crema fina. Pasa por un colador si quedan fibras · 1 min / vel. 4 a 8."],"side":"Pon la crema junto a un lomo asado o a una pechuga de pavo con patata cocida. Sirve sin mezclar para que la lombarda conserve el contraste de color.","finish":"Remueve con varillas mientras se calienta. Si está demasiado espesa, aligérala con agua antes de servir.","mode":"full","pairs":["cerdo","pavo"],"tags":["huerta","fruta","cremosas"]},
 {"id":732,"name":"Picada de avellanas, perejil y pan","desc":"Una picada catalana ligada con pan y avellana tostada. La avellana se pica en dos tiempos para que queden pequeñas migas crujientes.","time":20,"active":9,"ingredients":[[55,"g","avellanas tostadas sin sal"],[30,"g","miga de pan"],[30,"g","perejil fresco"],[6,"g","ajo"],[18,"g","aceite de oliva"],[200,"ml","agua"],[10,"ml","vinagre de Jerez"],[0.25,"cdita","pimienta negra molida"]],"tm6":["Pon las avellanas en el vaso seco, pícalas y reserva un tercio aparte. Vacía el resto en otro cuenco · 4 s / vel. 5.","Pica las hojas de perejil lavadas y bien secas con el ajo · 5 s / vel. 6. Baja los restos.","Añade la miga desmenuzada y el aceite. Rehoga · 5 min / 120 °C / vel. 1.","Agrega el agua, la pimienta y los dos tercios de las avellanas. Cocina para que el pan absorba el líquido · 9 min / 100 °C / vel. 2.","Añade el vinagre y liga la salsa dejando algo de textura. Si la congelas, guarda la picada seca aparte · 20 s / vel. 4 a 6."],"side":"Sirve la picada sobre pollo asado o filetes de ternera y termina con el tercio de avellanas reservado justo antes de comer.","finish":"Aligera la base caliente con un chorrito de agua si hace falta y espolvorea las avellanas reservadas para conservar el contraste crujiente.","mode":"parts","pairs":["pollo","ternera","pavo"],"tags":["huerta"],"base":"Picada ligada sin la avellana crujiente del final"},
 {"id":733,"name":"Dijon y albaricoque con un punto de cayena","desc":"Salsa de color ámbar para pincelar carne ya dorada. La mostaza equilibra los orejones y la cayena deja un picor breve.","time":24,"active":7,"ingredients":[[85,"g","orejones de albaricoque"],[60,"g","cebolla"],[10,"g","aceite de oliva"],[180,"ml","agua"],[28,"g","mostaza de Dijon"],[12,"ml","vinagre de manzana"],[0.125,"cdita","cayena molida"]],"tm6":["Pica la cebolla cortada en cuartos. Baja los restos del vaso · 4 s / vel. 5.","Añade el aceite y sofríe. Corta los orejones en tiras finas mientras tanto · 6 min / 120 °C / vel. 1.","Añade el agua, los orejones y la cayena. Cocina hasta que la fruta se aplaste fácilmente · 14 min / 100 °C / vel. 1.","Incorpora el vinagre y la mostaza. Tritura hasta que la salsa cubra el dorso de la cuchara · 45 s / vel. 4 a 8."],"side":"Pinta el pollo al roner después de dorarlo y reserva el resto para mojar. También combina con chuletas de cerdo.","finish":"Bate con agua caliente poco a poco si los orejones han absorbido el líquido. Evita reducirla demasiado al recalentar.","mode":"full","pairs":["pollo","cerdo","pavo"],"tags":["fruta"]},
 {"id":734,"name":"Cebolla morada y pasas al toque de canela","desc":"Un acompañamiento agridulce, con tiras de cebolla muy tiernas y pasas hidratadas en zumo de mandarina.","time":36,"active":10,"ingredients":[[230,"g","cebolla morada"],[45,"g","pasas moscatel sin semillas"],[110,"ml","zumo de mandarina"],[15,"g","aceite de oliva"],[18,"ml","vinagre de manzana"],[0.25,"cdita","canela molida"],[0.25,"cdita","pimienta negra molida"]],"tm6":["Corta la cebolla en plumas finas. Ponla con el aceite en el vaso y rehoga. Mientras, deja las pasas en el zumo de mandarina · 10 min / 120 °C / giro inverso / vel. 1.","Añade las pasas junto con todo el zumo, la canela y la pimienta. Cocina hasta que la cebolla se pueda cortar con la espátula · 16 min / 100 °C / giro inverso / vel. 1.","Agrega el vinagre y reduce hasta que las tiras de cebolla queden bañadas en un jugo espeso · 5 min / 100 °C / giro inverso / vel. 1."],"side":"Reparte una cucharada generosa sobre cada medallón de cerdo o sobre una hamburguesa de ternera recién hecha.","finish":"Remueve con una espátula al calentar para no deshacer las tiras. Si las pasas han absorbido todo el jugo, incorpora un poco de agua.","mode":"full","pairs":["cerdo","ternera","pollo"],"tags":["fruta","huerta"]},
 {"id":735,"name":"Portobello a la crema de queso","desc":"El portobello da un fondo intenso. Un poco de queso de untar al final liga la leche evaporada y deja la salsa muy suave.","time":27,"active":9,"ingredients":[[210,"g","champiñones portobello"],[55,"g","puerro limpio"],[10,"g","aceite de oliva"],[85,"ml","agua"],[75,"g","leche evaporada"],[45,"g","queso de untar ligero"],[0.5,"cdita","pimienta negra molida"]],"tm6":["Pica el puerro lavado y los champiñones limpios en cuartos · 5 s / vel. 5. Baja los restos.","Agrega el aceite y rehoga para concentrar el sabor de las setas · 10 min / 120 °C / vel. 1.","Añade el agua y la pimienta. Cocina hasta que el puerro esté tierno · 8 min / 100 °C / vel. 1.","Tritura la crema. Para congelar, reserva la base antes de añadir los lácteos · 40 s / vel. 4 a 8.","Para servir, añade la leche evaporada y el queso de untar. Calienta suavemente para ligar la salsa · 3 min / 80 °C / vel. 3."],"side":"Cubre unas lonchas de ternera recién marcadas o unos dados de pechuga de pollo con arroz blanco. Prueba antes de salar.","finish":"Mezcla la base recalentada con la leche evaporada y el queso de untar de la ración. Remueve a fuego suave sin dejar que hierva.","mode":"parts","pairs":["ternera","pollo","pavo"],"tags":["cremosas","huerta"],"base":"Crema de portobello y puerro sin leche ni queso"},
 {"id":736,"name":"Pipián verde de calabacín y pipas","desc":"Una salsa inspirada en el pipián mexicano, espesa gracias a la semilla de calabaza y fresca por el cilantro y la lima.","time":25,"active":9,"ingredients":[[185,"g","calabacín"],[52,"g","pipas de calabaza peladas para tostar"],[55,"g","cebolla"],[4,"g","ajo"],[10,"g","aceite de oliva"],[125,"ml","agua"],[15,"g","cilantro fresco"],[15,"ml","zumo de lima"],[0.5,"cdita","comino molido"]],"tm6":["Usa pipas peladas ya tostadas sin sal o tuéstalas previamente en una sartén seca. Muélelas en el vaso seco · 12 s / vel. 8. Reserva.","Pica la cebolla con el ajo. Baja los restos y corta el calabacín lavado en dados de 1 cm · 4 s / vel. 5.","Añade aceite y comino. Sofríe · 6 min / 120 °C / vel. 1.","Incorpora el calabacín, el agua y las pipas molidas. Cocina hasta que el calabacín esté blando · 13 min / 100 °C / vel. 2.","Agrega las hojas lavadas de cilantro y el zumo de lima. Tritura hasta obtener una salsa lisa · 50 s / vel. 4 a 8."],"side":"Mezcla con pollo deshilachado para rellenar tortillas de maíz o sirve al lado de un lomo de cerdo a la plancha.","finish":"Recalienta a fuego suave y bate con varillas para integrar el aceite de las pipas. Aligera con agua si se ha espesado.","mode":"full","pairs":["pollo","cerdo","pavo"],"tags":["cremosas","huerta"]},
 {"id":737,"name":"Crema de zanahoria y anacardos con cúrcuma","desc":"Una crema dorada con jengibre, cúrcuma y limón. El anacardo suaviza las especias sin necesidad de añadir nata.","time":29,"active":8,"ingredients":[[160,"g","zanahoria"],[45,"g","anacardos naturales sin sal"],[6,"g","jengibre fresco"],[45,"g","cebolla"],[10,"g","aceite de oliva"],[165,"ml","agua"],[0.5,"cdita","cúrcuma molida"],[15,"ml","zumo de limón"]],"tm6":["Tritura los anacardos en el vaso seco · 12 s / vel. 8. Reserva.","Pica la cebolla con el jengibre pelado y la zanahoria en rodajas · 6 s / vel. 5. Baja los restos de las paredes.","Incorpora el aceite y sofríe · 6 min / 120 °C / vel. 1.","Añade los anacardos, la cúrcuma y el agua. Cocina hasta que la zanahoria esté muy tierna · 17 min / 100 °C / vel. 2.","Agrega el limón y tritura hasta que desaparezca el granillo de los anacardos · 1 min / vel. 4 a 8."],"side":"Sirve bajo el pollo al roner marcado en la sartén. Queda especialmente bien con arroz basmati.","finish":"Recupera la textura con unas varillas. Si la quieres más fluida para bañar el arroz, añade un hilo de agua caliente.","mode":"full","pairs":["pollo","pavo"],"tags":["cremosas","huerta"]},
 {"id":738,"name":"Manzana y apio al tomillo","desc":"El apio da frescor a esta salsa de manzana y puerro. Al pasarla por un colador queda una crema ligera, sin hebras.","time":27,"active":9,"ingredients":[[150,"g","manzana Golden pelada y sin corazón"],[85,"g","apio"],[55,"g","puerro limpio"],[10,"g","aceite de oliva"],[120,"ml","agua"],[0.5,"cdita","tomillo seco"],[10,"ml","zumo de limón"]],"tm6":["Quita las hebras gruesas del apio, lávalo y córtalo en rodajas finas. Pícalo con el puerro limpio · 6 s / vel. 5. Baja los restos.","Agrega el aceite y el tomillo y sofríe · 7 min / 120 °C / vel. 1.","Incorpora la manzana en dados pequeños junto con el agua. Cocina hasta que el apio esté muy tierno · 14 min / 100 °C / vel. 1.","Añade el limón, tritura y pasa la salsa por un colador fino · 1 min / vel. 4 a 8."],"side":"Reparte alrededor de unos filetes de lomo de cerdo o de una pechuga de pavo a la plancha. La manzana suaviza el sabor del apio.","finish":"Remueve con una cuchara al recalentar. Si la salsa ha soltado agua, mantenla al fuego unos instantes más hasta que vuelva a ligar.","mode":"full","pairs":["cerdo","pavo","pollo"],"tags":["huerta","fruta","cremosas"]},
 {"id":739,"name":"Nueces, ajo suave y nuez moscada","desc":"Una salsa de nueces inspirada en la cocina de Liguria. La miga de pan liga el aceite del fruto seco y deja una crema espesa.","time":22,"active":7,"ingredients":[[60,"g","nueces peladas"],[12,"g","ajo"],[30,"g","miga de pan"],[185,"ml","leche semidesnatada"],[85,"ml","agua"],[10,"g","aceite de oliva"],[0.125,"cdita","nuez moscada molida"],[0.25,"cdita","pimienta negra molida"]],"tm6":["Muele las nueces en el vaso seco y reserva. Comprueba antes que no queden fragmentos de cáscara · 8 s / vel. 7.","Retira el germen del ajo y corta los dientes en láminas. Incorpora al vaso con el aceite y el agua y cuece hasta ablandar · 9 min / 100 °C / vel. 1.","Agrega la leche, las nueces, la miga desmenuzada, la pimienta y la nuez moscada. Remueve con calor suave · 8 min / 90 °C / vel. 2.","Tritura hasta que quede una salsa homogénea con aroma de nuez · 50 s / vel. 4 a 8."],"side":"Pon una cucharada de salsa sobre el pollo al roner o repártela en el plato junto a un filete de ternera y patatas al vapor.","finish":"Remueve la crema al recalentar y añade un poco de agua si la miga ha absorbido todo el líquido. Si se separa, bátela con varillas.","mode":"full","pairs":["pollo","ternera","pavo"],"tags":["cremosas"]},
 {"id":740,"name":"Alubias negras y pimiento choricero","desc":"Una salsa oscura y aterciopelada para acompañar carnes a la brasa. El comino perfuma la base y la lima aligera el final.","time":24,"active":8,"ingredients":[[160,"g","alubias negras cocidas y escurridas"],[35,"g","pulpa de pimiento choricero"],[60,"g","cebolla morada"],[4,"g","ajo"],[12,"g","aceite de oliva"],[140,"ml","agua"],[0.5,"cdita","comino molido"],[15,"ml","zumo de lima"]],"tm6":["Pica la cebolla morada y el ajo · 4 s / vel. 5. Baja los restos de las paredes.","Incorpora el aceite y el comino y sofríe · 7 min / 120 °C / vel. 1.","Enjuaga las alubias y añádelas con el agua y la pulpa de pimiento. Cocina para integrar los sabores · 11 min / 100 °C / vel. 2.","Agrega el zumo de lima y tritura muy fino. Pasa por el colador si quedan pieles · 1 min / vel. 4 a 8."],"side":"Usa como base para tacos de ternera o para un bol de arroz con pollo marcado y cortado en tiras.","finish":"Recalienta removiendo bien el fondo del cazo. Añade agua poco a poco hasta recuperar la textura que prefieras.","mode":"full","pairs":["ternera","pollo","cerdo"],"tags":["huerta","cremosas"]},
 {"id":741,"name":"Berenjena y sésamo al limón","desc":"Una salsa de berenjena con ajo suave y semillas tostadas. El limón equilibra la textura cremosa y deja un final fresco.","time":30,"active":9,"ingredients":[[245,"g","berenjena"],[35,"g","sésamo tostado"],[5,"g","ajo"],[15,"g","aceite de oliva"],[105,"ml","agua"],[24,"ml","zumo de limón"],[0.25,"cdita","comino molido"]],"tm6":["Reserva una cuarta parte del sésamo para servir. Muele el resto en el vaso seco y reserva aparte · 10 s / vel. 8.","Pela la berenjena y córtala en dados de 2 cm. Añádela al vaso con el ajo. Pica · 5 s / vel. 5. Baja los restos.","Añade el aceite y el comino y rehoga · 8 min / 120 °C / vel. 1.","Incorpora el sésamo molido y el agua. Cocina hasta que la berenjena esté tierna · 15 min / 100 °C / vel. 1.","Añade el limón y tritura hasta lograr una crema lisa. Guarda las semillas enteras para el final · 45 s / vel. 4 a 8."],"side":"Sirve la crema junto a dados de pollo con pan tostado. Espolvorea el sésamo reservado sobre la salsa justo al servir.","finish":"Mezcla la crema caliente para que se integre el aceite y reparte el sésamo tostado reservado por encima.","mode":"parts","pairs":["pollo","pavo","cerdo"],"tags":["cremosas","huerta"],"base":"Crema de berenjena sin el sésamo de cobertura"},
 {"id":742,"name":"Tomate cherry especiado con canela","desc":"Una salsa de tomates cherry agridulces, con algunas mitades de tomate visibles y una nota cálida de canela. La cebolla se cocina antes para que pierda fuerza.","time":30,"active":8,"ingredients":[[310,"g","tomates cherry"],[65,"g","cebolla morada"],[3,"g","ajo"],[12,"g","aceite de oliva"],[18,"g","tomate concentrado"],[12,"ml","vinagre de manzana"],[0.25,"cdita","canela molida"],[0.25,"cdita","pimienta negra molida"]],"tm6":["Pica la cebolla y el ajo · 4 s / vel. 5. Baja los restos de las paredes.","Agrega el aceite y sofríe. Lava y parte los tomates en mitades mientras tanto · 7 min / 120 °C / vel. 1.","Añade dos tercios de los tomates, el tomate concentrado, la canela y la pimienta · 12 min / 100 °C / vel. 1.","Tritura la base brevemente para conservar una textura rústica · 10 s / vel. 4.","Añade el vinagre y las mitades de tomate reservadas. Cocina con giro inverso para que conserven la forma · 6 min / 100 °C / giro inverso / vel. 1."],"side":"Mezcla con pollo al roner deshilachado y acompaña con arroz. Con unas albóndigas de ternera, sirve la salsa bien caliente por encima.","finish":"Calienta sin aplastar las mitades de tomate. Si sueltan mucho jugo, deja reducir unos instantes en un cazo ancho.","mode":"full","pairs":["pollo","ternera","cerdo"],"tags":["huerta"]},
 {"id":743,"name":"Mango y mostaza al vinagre de manzana","desc":"Glaseado amarillo de mango y Dijon con un punto de jengibre. Se adhiere a la superficie del pollo recién dorado.","time":21,"active":7,"ingredients":[[210,"g","mango pelado y sin hueso"],[28,"g","mostaza de Dijon"],[45,"g","cebolleta"],[5,"g","jengibre fresco"],[8,"g","aceite de oliva"],[70,"ml","agua"],[14,"ml","vinagre de manzana"]],"tm6":["Pica la cebolleta y el jengibre pelado en láminas · 5 s / vel. 5. Baja los restos.","Añade el aceite y sofríe · 5 min / 120 °C / vel. 1.","Incorpora el mango troceado, el agua y el vinagre. Cocina hasta que la fruta esté tierna · 10 min / 100 °C / vel. 1.","Agrega la mostaza y tritura. Pasa la salsa por un colador si el mango es fibroso · 40 s / vel. 4 a 8."],"side":"Pinta el pollo nada más retirarlo de la plancha. Para las costillas de cerdo, reserva una parte en un cuenco limpio para mojar.","finish":"Remueve con varillas al recalentar. Si está demasiado espesa para extenderla con un pincel, incorpora unas gotas de agua.","mode":"full","pairs":["pollo","cerdo","pavo"],"tags":["fruta"]},
 {"id":744,"name":"Crema de cebolla con virutas de serrano","desc":"Cebolla y coliflor trituradas con una pequeña cantidad de jamón serrano. Unas virutas por encima aportan contraste y sazonan la crema.","time":31,"active":9,"ingredients":[[145,"g","cebolla"],[95,"g","coliflor limpia"],[45,"g","jamón serrano en lonchas"],[10,"g","aceite de oliva"],[140,"ml","agua"],[0.25,"cdita","pimienta negra molida"]],"tm6":["Corta en tiras cortas la mitad del jamón y pícala en el vaso frío. Retira y reserva lo picado. La otra mitad se pica el día de servir · 4 s / vel. 6.","Trocea la cebolla. Pícala · 4 s / vel. 5. Baja los restos.","Incorpora el aceite y el jamón picado. Rehoga para dar sabor a la cebolla · 8 min / 120 °C / vel. 1.","Añade la coliflor en ramilletes pequeños, el agua y la pimienta. Cocina hasta que la coliflor se deshaga al presionar · 17 min / 100 °C / vel. 1.","Tritura hasta obtener una crema fina. Termina con la otra mitad del jamón en virutas recién cortadas al servir · 50 s / vel. 4 a 8."],"side":"Sirve sobre filetes de pechuga de pollo o lomo de cerdo. Termina con las virutas de jamón y prueba antes de salar.","finish":"Recalienta la crema y remueve con varillas. Añade las virutas de serrano recién picadas a cada porción justo antes de servir.","mode":"parts","pairs":["pollo","cerdo","pavo"],"tags":["cremosas","huerta"],"base":"Crema de cebolla y coliflor sin las virutas finales"},
 {"id":745,"name":"Yogur griego con rúcula y feta","desc":"Crema fría con el sabor ligeramente picante de la rúcula y el toque salado del feta. Queda fresca y con pequeñas motas verdes.","time":7,"active":7,"ingredients":[[210,"g","yogur griego natural ligero"],[40,"g","rúcula"],[40,"g","queso feta"],[15,"g","aceite de oliva"],[12,"ml","zumo de limón"],[0.25,"cdita","pimienta negra molida"]],"tm6":["Pica la rúcula lavada y seca junto al aceite · 5 s / vel. 5. Baja los restos de las paredes.","Añade el feta desmenuzado, el zumo de limón y la pimienta. Pica dejando pequeñas motas verdes · 5 s / vel. 5.","Incorpora el yogur bien frío y mezcla solo hasta que quede uniforme · 15 s / vel. 3."],"side":"Pon una cucharada en un pan de cristal con tiras de pollo dorado o sirve junto a una hamburguesa de ternera con patatas.","finish":"Mantén la salsa en frío hasta servir. Remueve con una cuchara y evita calentarla para conservar el sabor de la rúcula.","mode":"fresh","pairs":["pollo","ternera","pavo"],"tags":["cremosas","huerta"]},
 {"id":746,"name":"Piquillos y aceituna verde al orégano","desc":"Salsa roja con trocitos de aceituna verde. La pulpa dulce del piquillo equilibra el punto salado de las aceitunas.","time":24,"active":8,"ingredients":[[195,"g","pimientos del piquillo al natural escurridos"],[65,"g","aceitunas verdes sin hueso escurridas"],[55,"g","cebolla"],[4,"g","ajo"],[12,"g","aceite de oliva"],[80,"ml","agua"],[0.5,"cdita","orégano seco"],[8,"ml","vinagre de Jerez"]],"tm6":["Comprueba que no queden huesos y pica las aceitunas brevemente. Reserva · 3 s / vel. 4.","Pica la cebolla y el ajo · 4 s / vel. 5. Baja los restos de las paredes.","Incorpora el aceite y sofríe · 6 min / 120 °C / vel. 1.","Agrega los piquillos en tiras, el orégano y el agua. Cocina para ablandar los pimientos · 11 min / 100 °C / vel. 1.","Añade el vinagre y tritura la salsa hasta que quede fina · 35 s / vel. 4 a 8.","Incorpora las aceitunas reservadas y mezcla para conservar los trocitos · 1 min / 90 °C / giro inverso / vel. 1."],"side":"Acompaña con la salsa unas rodajas de pollo al roner y patatas. También queda bien con lomo de cerdo o bacalao a la plancha.","finish":"Remueve al recalentar para distribuir las aceitunas. Prueba antes de añadir sal porque la aceituna concentra el sabor.","mode":"full","pairs":["pollo","cerdo","pescado"],"tags":["huerta"]},
 {"id":747,"name":"Garbanzos al azafrán con limón","desc":"Crema dorada de garbanzo con un fondo de puerro, azafrán y un toque ácido.","time":24,"active":7,"ingredients":[[65,"g","puerro limpio"],[3,"g","ajo"],[14,"g","aceite de oliva"],[110,"g","garbanzos cocidos y escurridos"],[10,"ud","hebras de azafrán"],[185,"ml","agua"],[12,"ml","zumo de limón"]],"tm6":["Corta el puerro limpio en trozos y pícalo con el ajo · 5 s / vel. 5.","Baja los restos y sofríe con el aceite. Mientras, aplasta las hebras de azafrán entre los dedos · 7 min / 120 °C / vel. 1.","Enjuaga y escurre los garbanzos. Añádelos al vaso con el azafrán y el agua · 12 min / 100 °C / vel. 1.","Vierte el zumo de limón y tritura hasta obtener una crema fina · 50 s / vel. 4 a 8."],"side":"Haz un círculo de crema en el plato y coloca encima el bacalao en lascas con unas patatas cocidas.","finish":"Al recalentar, bate con unas varillas y ajusta con un poco de agua si la crema está demasiado densa.","mode":"full","pairs":["pescado","pollo"],"tags":["cremosas","huerta"]},
 {"id":748,"name":"Calabacín y albahaca fresca","desc":"El calabacín aporta la textura y la albahaca perfuma la salsa justo al servir.","time":23,"active":7,"ingredients":[[230,"g","calabacín"],[45,"g","cebolleta"],[15,"g","aceite de oliva"],[85,"ml","agua"],[12,"g","albahaca fresca"],[10,"ml","zumo de limón"]],"tm6":["Retira solo la mitad de la piel del calabacín y reserva la pulpa en dados. Pica la cebolleta · 4 s / vel. 5.","Baja los restos y pocha la cebolleta con el aceite · 5 min / 120 °C / vel. 1.","Incorpora el calabacín y el agua. Cocina hasta que los dados estén muy blandos · 13 min / 100 °C / vel. 1.","Tritura hasta que no se vean restos de piel y aparta las porciones que vayas a congelar · 45 s / vel. 4 a 8.","Para servir, añade la parte proporcional de albahaca lavada y zumo de limón. Tritura unos segundos · 15 s / vel. 4 a 7."],"side":"Va bien con la lubina a la plancha. Pon la salsa debajo para que la piel se mantenga crujiente.","finish":"Añade la albahaca fresca y el limón a la crema caliente y tritura como en el último paso. Para una sola porción, pica las hojas finas y remueve.","mode":"parts","pairs":["pescado","pavo"],"tags":["cremosas","huerta"],"base":"Crema de calabacín y cebolleta sin albahaca ni limón"},
 {"id":749,"name":"Vizcaína de pimiento choricero","desc":"La cebolla cocinada despacio y el choricero dan una salsa espesa de color teja, con un punto de vinagre de Jerez.","time":38,"active":8,"ingredients":[[210,"g","cebolla"],[60,"g","cebolla morada"],[5,"g","ajo"],[20,"g","aceite de oliva"],[50,"g","pulpa de pimiento choricero"],[18,"g","miga de pan"],[125,"ml","agua"],[6,"ml","vinagre de Jerez"]],"tm6":["Pica los dos tipos de cebolla en cuartos con el ajo · 5 s / vel. 5.","Baja los restos, agrega el aceite y pocha hasta que la cebolla esté bien tierna · 19 min / 120 °C / vel. 1.","Agrega el agua, la pulpa de pimiento choricero y la miga de pan desmenuzada · 13 min / 100 °C / vel. 2.","Añade el vinagre y tritura. Pasa por un colador si quedan fibras · 1 min / vel. 4 a 8."],"side":"Cubre lomos de bacalao cocinado con una capa de vizcaína y acompaña con patatas al vapor.","finish":"Remueve con una espátula al recalentar. Si la miga ha absorbido mucho líquido, añade un hilo de agua caliente.","mode":"full","pairs":["pescado","cerdo"],"tags":["huerta"]},
 {"id":750,"name":"Coliflor, ajo y cebollino","desc":"Salsa marfil con un tono verde muy suave. El ajo cocido se mezcla con la coliflor sin dominar el pescado.","time":26,"active":8,"ingredients":[[180,"g","coliflor limpia"],[7,"g","ajo"],[14,"g","aceite de oliva"],[165,"ml","agua"],[8,"g","cebollino fresco"],[8,"ml","zumo de limón"]],"tm6":["Separa la coliflor en ramilletes pequeños. Pica el ajo pelado con el aceite · 4 s / vel. 6.","Baja los restos y cocina el ajo suavemente · 3 min / 100 °C / vel. 1.","Agrega la coliflor y el agua. Cuece hasta que los tallos se aplasten con facilidad · 18 min / 100 °C / vel. 1.","Incorpora el zumo de limón y el cebollino lavado y troceado. Tritura hasta que quede muy fina · 1 min / vel. 4 a 8."],"side":"Sirve con merluza al horno y arroz blanco. Deja que la salsa cubra parte del arroz.","finish":"Remueve de vez en cuando mientras se calienta. Si se separa un poco de agua, reincorpórala con varillas.","mode":"full","pairs":["pescado","pollo"],"tags":["cremosas","huerta"]},
 {"id":751,"name":"Ajoblanco de pepino","desc":"Salsa fría de almendra y pepino con un punto de ajo, ideal para acompañar pescado azul recién hecho.","time":12,"active":10,"ingredients":[[60,"g","almendra cruda pelada"],[2,"g","ajo"],[155,"g","pepino"],[24,"g","miga de pan"],[105,"ml","agua"],[12,"ml","vinagre de Jerez"],[24,"g","aceite de oliva"]],"tm6":["Con el vaso seco, muele la almendra cruda pelada hasta obtener un polvo uniforme · 15 s / vel. 8.","Pela el pepino, quita las semillas y córtalo en trozos. Añádelo con el ajo, el agua fría, la miga y el vinagre · 1 min / vel. 5 a 9.","Baja los restos, añade el aceite y emulsiona. Cuela para una textura muy lisa · 25 s / vel. 4."],"side":"Extiende el ajoblanco frío en el plato y añade caballa a la plancha o atún bien dorado.","finish":"Guarda el ajoblanco en frío hasta servir y remuévelo con una cuchara. Si espesa, aligéralo con agua fría.","mode":"fresh","pairs":["pescado"],"tags":["cremosas","huerta"]},
 {"id":752,"name":"Tomates cherry con aceituna verde","desc":"Los tomates cherry cocinados con orégano forman una salsa roja con rodajas de aceituna manzanilla.","time":26,"active":8,"ingredients":[[300,"g","tomates cherry"],[4,"g","ajo"],[15,"g","aceite de oliva"],[15,"g","tomate concentrado"],[0.5,"cdita","orégano seco"],[55,"g","aceitunas verdes sin hueso escurridas"],[35,"ml","agua"]],"tm6":["Corta por la mitad los tomates. Pica una cuarta parte con el ajo · 4 s / vel. 5.","Baja los restos, añade el aceite y sofríe · 5 min / 120 °C / vel. 1.","Incorpora los demás tomates, el concentrado, el orégano y el agua · 14 min / 100 °C / vel. 1.","Tritura el tomate hasta conseguir una salsa roja con algo de textura · 20 s / vel. 4 a 6.","Enjuaga las aceitunas, comprueba que no tengan hueso y córtalas en rodajas. Incorpóralas al vaso · 2 min / 90 °C / giro inverso / vel. 1."],"side":"Prueba esta salsa con filetes de dorada y un poco de pasta corta. Las aceitunas ya sazonan el plato.","finish":"Calienta con movimientos suaves para conservar las rodajas de aceituna y reducir el agua que haya soltado el tomate.","mode":"full","pairs":["pescado","pollo"],"tags":["huerta"]},
 {"id":753,"name":"Alcachofas al limón","desc":"Crema de corazones de alcachofa con puerro y una acidez suave que aligera el pescado graso.","time":32,"active":9,"ingredients":[[185,"g","corazones de alcachofa congelados en cuartos"],[55,"g","puerro limpio"],[14,"g","aceite de oliva"],[160,"ml","agua"],[15,"ml","zumo de limón"],[0.125,"cdita","pimienta negra molida"]],"tm6":["Corta el puerro limpio en trozos y pícalo · 5 s / vel. 5.","Baja los restos y sofríe el puerro con el aceite · 6 min / 120 °C / vel. 1.","Añade la alcachofa congelada y el agua. Respeta el tiempo de cocción del envase desde el hervor, prolongando si hace falta hasta que esté muy tierna · 20 min / 100 °C / vel. 1.","Añade pimienta y zumo de limón. Tritura y pasa la crema por un colador fino para retirar las fibras · 1 min / vel. 4 a 8."],"side":"Acompaña con salmón a la plancha o con rodaballo asado y patatas.","finish":"Remueve al recalentar y añade unas gotas de zumo de limón si ha perdido frescor.","mode":"full","pairs":["pescado","pavo"],"tags":["cremosas","huerta"]},
 {"id":754,"name":"Mojo de pimiento verde y cilantro","desc":"Mojo fresco de pimiento verde, ajo y cilantro con una textura ligeramente granulada.","time":8,"active":8,"ingredients":[[155,"g","pimiento verde"],[28,"g","cilantro fresco"],[4,"g","ajo"],[0.5,"cdita","comino molido"],[20,"ml","vinagre de Jerez"],[65,"g","aceite de oliva"],[35,"ml","agua"]],"tm6":["Quita las pepitas y los nervios al pimiento. Córtalo en trozos y pica con el ajo y el cilantro lavado y seco · 6 s / vel. 6.","Baja los restos y añade el comino, el vinagre y el agua fría · 15 s / vel. 6.","Incorpora el aceite y mezcla a baja velocidad para que queden pequeños puntos verdes · 20 s / vel. 3."],"side":"Sirve sobre pescado blanco a la plancha con papas arrugadas. Pon el mojo a un lado para dosificarlo.","finish":"Mantén refrigerado hasta el momento de comer. Remueve antes de repartir el mojo para integrar el aceite.","mode":"fresh","pairs":["pescado","pollo","cerdo"],"tags":["huerta"]},
 {"id":755,"name":"Pimiento asado, naranja y zanahoria","desc":"El dulzor de la zanahoria se mezcla con el sabor tostado del pimiento y el toque cítrico de la naranja.","time":26,"active":7,"ingredients":[[145,"g","pimiento rojo asado y escurrido"],[100,"g","zanahoria"],[4,"g","ajo"],[14,"g","aceite de oliva"],[110,"ml","zumo de naranja"],[60,"ml","agua"],[7,"ml","vinagre de Jerez"]],"tm6":["Pela la zanahoria, córtala en trozos y pícala con el ajo · 6 s / vel. 5.","Baja los restos y rehoga con el aceite · 6 min / 120 °C / vel. 1.","Agrega el pimiento escurrido, el zumo de naranja y el agua. Espera a que la zanahoria esté blanda · 15 min / 100 °C / vel. 1.","Añade el vinagre de Jerez, tritura y cuela si quedan tiras de piel · 50 s / vel. 4 a 8."],"side":"Coloca el rape a la plancha sobre la salsa y acompaña con arroz. También va bien con tiras de pollo.","finish":"Calienta a fuego moderado y remueve para que la naranja no se concentre demasiado.","mode":"full","pairs":["pescado","pollo"],"tags":["fruta","huerta"]},
 {"id":756,"name":"Tártara ligera de yogur y pepinillo","desc":"Yogur griego ligero con pepinillos, cebolleta y un poco de mostaza. Los encurtidos quedan picados muy finos.","time":7,"active":7,"ingredients":[[220,"g","yogur griego natural ligero"],[50,"g","pepinillos en vinagre escurridos"],[22,"g","cebolleta"],[6,"g","cebollino fresco"],[12,"g","mostaza de Dijon"],[10,"ml","zumo de limón"],[8,"g","aceite de oliva"]],"tm6":["En el vaso frío pica la cebolleta y los pepinillos bien secos con el cebollino lavado y cortado · 4 s / vel. 5.","Baja los restos, añade la mostaza, el aceite y el zumo de limón · 8 s / vel. 3.","Incorpora el yogur escurrido. Remueve solo lo necesario para que se mantenga espeso · 12 s / giro inverso / vel. 2."],"side":"Sirve fría para mojar tiras crujientes de merluza al horno o unas patatas en gajos.","finish":"Conserva en la nevera hasta servir. Si se ha separado algo de suero, mezcla suavemente con una cuchara.","mode":"fresh","pairs":["pescado","pollo"],"tags":["cremosas"]},
 {"id":757,"name":"Glaseado de miel, limón y jengibre","desc":"Salsa brillante y agridulce para pincelar el pescado una vez cocinado.","time":17,"active":7,"ingredients":[[12,"g","jengibre fresco"],[48,"ml","zumo de limón"],[48,"g","miel"],[210,"ml","agua"],[8,"g","almidón de maíz"],[6,"ml","vinagre de manzana"]],"tm6":["Pela el jengibre y córtalo en láminas. Incorpora al vaso con tres cuartas partes del agua, la miel y la mitad del limón · 9 min / 100 °C / vel. 1.","Retira el jengibre con un colador y devuelve el líquido al vaso. Diluye el almidón en el agua fría reservada. Añádelo y cocina hasta que brille · 4 min / 100 °C / vel. 3.","Vierte el resto del limón y el vinagre de manzana. Mezcla sin calor · 15 s / vel. 3."],"side":"Pinta el salmón con una capa fina al sacarlo de la plancha. Sirve un poco más sobre el arroz.","finish":"Remueve con varillas mientras se calienta para deshacer el gel. Si sigue espeso, añade un hilo de agua.","mode":"full","pairs":["pescado","pollo","cerdo"],"tags":["fruta"]},
 {"id":758,"name":"Espinacas a la almendra tostada","desc":"Salsa verde de sabor suave en la que la almendra tostada aporta cuerpo y un punto de fruto seco.","time":23,"active":8,"ingredients":[[160,"g","espinacas frescas"],[40,"g","almendras tostadas sin sal"],[55,"g","cebolla"],[3,"g","ajo"],[12,"g","aceite de oliva"],[155,"ml","agua"],[10,"ml","zumo de limón"]],"tm6":["Tritura las almendras en el vaso seco y resérvalas · 10 s / vel. 8.","Pica la cebolla con el ajo · 4 s / vel. 5.","Baja los restos, añade el aceite y sofríe · 6 min / 120 °C / vel. 1.","Añade el agua, la almendra y la mitad de las hojas lavadas. Cocina hasta que pierdan volumen · 5 min / 100 °C / vel. 2.","Incorpora las demás espinacas sin superar la marca máxima. Cuece hasta que estén tiernas · 6 min / 100 °C / vel. 2.","Agrega el limón y tritura hasta obtener una crema de color verde intenso · 50 s / vel. 4 a 8."],"side":"Sirve la crema debajo de un lomo de merluza o unos medallones de rape con patata cocida.","finish":"Al recalentar, mezcla a fondo para que la almendra vuelva a integrar el agua que suelten las espinacas.","mode":"full","pairs":["pescado","pavo"],"tags":["cremosas","huerta"]},
 {"id":759,"name":"Cebolla morada y manzana al vinagre","desc":"Crema agridulce de cebolla morada y manzana con una pequeña cantidad de lombarda para dar color.","time":31,"active":8,"ingredients":[[160,"g","cebolla morada"],[35,"g","col lombarda"],[95,"g","manzana Golden pelada y sin corazón"],[15,"g","aceite de oliva"],[110,"ml","agua"],[13,"ml","vinagre de manzana"]],"tm6":["Pica primero la lombarda en tiras y la cebolla morada en cuartos · 5 s / vel. 5.","Baja los restos, añade el aceite y deja que las verduras se ablanden sin dorarse demasiado · 10 min / 110 °C / vel. 1.","Agrega la manzana en dados pequeños, el agua y la mitad del vinagre · 15 min / 100 °C / vel. 1.","Vierte el resto del vinagre de manzana y tritura. Si quedan fibras de col, cuela la crema · 1 min / vel. 4 a 8."],"side":"Pon una cucharada junto al atún a la plancha. Su acidez también encaja con salmón y lomo de cerdo.","finish":"Recalienta removiendo a fuego suave y aligera con agua si la manzana ha espesado la mezcla.","mode":"full","pairs":["pescado","cerdo"],"tags":["fruta","huerta"]},
 {"id":760,"name":"Crema de patata con ajada gallega","desc":"Una ajada de aceite, ajo y pimentón ligada con patata cocida para que se adhiera al pescado.","time":28,"active":9,"ingredients":[[145,"g","patata pelada"],[11,"g","ajo"],[32,"g","aceite de oliva"],[1,"cdita","pimentón dulce"],[185,"ml","agua"],[10,"ml","vinagre de Jerez"]],"tm6":["Corta el ajo en láminas y ponlo con el aceite en el vaso · 5 min / 110 °C / giro inverso / vel. 1.","Retira el ajo y el aceite a un cuenco resistente al calor. Cuando deje de chisporrotear, mezcla con el pimentón. Pon en el vaso la patata en dados de 1 cm y el agua · 18 min / 100 °C / vel. 1.","Comprueba que se deshaga la patata. Incorpora el vinagre y la ajada reservada. Tritura brevemente para que no quede pegajosa · 20 s / vel. 4 a 6."],"side":"Pon la crema caliente sobre una merluza cocida con judías verdes. Deja que parte de la salsa se reparta entre las judías.","finish":"La patata puede soltar agua al descongelarse. Recalienta mientras remueves suavemente con varillas y evita volver a triturarla en exceso.","mode":"full","pairs":["pescado"],"tags":["cremosas","huerta"]},
 {"id":761,"name":"Brócoli con avellanas tostadas","desc":"Crema de brócoli con una parte de avellana molida y otra picada al momento para darle contraste.","time":24,"active":8,"ingredients":[[40,"g","avellanas tostadas sin sal"],[180,"g","brócoli limpio"],[50,"g","puerro limpio"],[170,"ml","agua"],[13,"g","aceite de oliva"],[10,"ml","zumo de limón"]],"tm6":["Trocea las avellanas en el vaso seco y resérvalas · 3 s / vel. 5.","Pica el puerro limpio en trozos · 4 s / vel. 5.","Baja los restos, añade el aceite y sofríe · 6 min / 120 °C / vel. 1.","Añade el agua, los ramilletes pequeños de brócoli y tres cuartas partes de las avellanas. Cocina hasta que los tallos estén tiernos · 13 min / 100 °C / vel. 1.","Agrega el zumo de limón y tritura muy fino. Reparte las avellanas reservadas al servir · 50 s / vel. 4 a 8."],"side":"Sirve con trucha o salmón al horno. Esparce las avellanas justo antes de comer para mantener el crujiente.","finish":"Calienta la crema y reparte la parte de avellanas picadas que hayas guardado en un recipiente seco.","mode":"parts","pairs":["pescado","pollo"],"tags":["cremosas","huerta"],"base":"Crema de brócoli sin las avellanas del acabado"},
 {"id":762,"name":"Mango, zanahoria y jengibre fresco","desc":"El punto picante del jengibre y el zumo de lima equilibran el dulzor del mango maduro y la zanahoria.","time":24,"active":7,"ingredients":[[120,"g","zanahoria"],[7,"g","jengibre fresco"],[45,"g","cebolleta"],[10,"g","aceite de oliva"],[110,"ml","agua"],[120,"g","mango pelado y sin hueso"],[15,"ml","zumo de lima"]],"tm6":["Pica la zanahoria en trozos, el jengibre pelado y la cebolleta · 6 s / vel. 5.","Baja los restos y sofríe con el aceite · 5 min / 120 °C / vel. 1.","Añade el agua y cocina hasta que la zanahoria se aplaste con la espátula · 12 min / 100 °C / vel. 1.","Agrega el mango en dados para que se ablande · 3 min / 100 °C / vel. 1.","Incorpora el zumo de lima y tritura a fondo para que no queden fibras · 50 s / vel. 4 a 8."],"side":"Prueba con dados de atún a la plancha y arroz basmati. Va muy bien con un toque tostado en el pescado.","finish":"Mezcla al calentar. Si la salsa se concentra demasiado, añade unas gotas de agua para recuperar la textura.","mode":"full","pairs":["pescado","pollo"],"tags":["fruta","huerta"]},
 {"id":763,"name":"Pepitoria suave de azafrán y yema","desc":"Una pepitoria aterciopelada que aprovecha la yema de huevo cocido para ligar la salsa.","time":26,"active":9,"ingredients":[[95,"g","cebolla"],[4,"g","ajo"],[15,"g","aceite de oliva"],[28,"g","almendra cruda pelada"],[10,"ud","hebras de azafrán"],[2,"ud","yema de huevo duro"],[205,"ml","agua"],[6,"ml","vinagre de Jerez"]],"tm6":["Con el vaso seco, muele la almendra cruda · 12 s / vel. 8. Reserva.","Pica el ajo y la cebolla en cuartos · 4 s / vel. 5.","Baja los restos y sofríe con el aceite · 8 min / 120 °C / vel. 1.","Añade el agua, el azafrán desmenuzado y la almendra molida. Cocina y reserva la base que vayas a congelar · 12 min / 100 °C / vel. 2.","Para servir, añade las yemas de huevo completamente cocidas y el vinagre en proporción a la base que vayas a usar. Tritura · 45 s / vel. 4 a 8."],"side":"Cubre con esta pepitoria unos lomos de merluza ya cocinados y acompaña con arroz. También liga muy bien un plato de pollo en tiras.","finish":"Recalienta la base. Añade después la yema de huevo duro y el vinagre en la proporción del último paso. Para una sola ración, machaca la yema con un tenedor y unas cucharadas de salsa caliente.","mode":"parts","pairs":["pescado","pollo"],"tags":["cremosas"],"base":"Base de almendra y azafrán sin yema ni vinagre"},
 {"id":764,"name":"Aguacate con lima y cebollino","desc":"Salsa fría y espesa de aguacate con cebolleta y un toque fresco de cebollino.","time":6,"active":6,"ingredients":[[205,"g","aguacate sin piel ni hueso"],[25,"g","cebolleta"],[8,"g","cebollino fresco"],[25,"ml","zumo de lima"],[80,"ml","agua"],[10,"g","aceite de oliva"]],"tm6":["Con el vaso frío, pica la cebolleta y el cebollino lavado y seco · 4 s / vel. 6.","Baja los restos e incorpora el aguacate en dados, el agua fría y el zumo de lima · 25 s / vel. 5 a 7.","Añade el aceite y mezcla. Si el aguacate está muy maduro, comprueba la textura antes de servir · 15 s / vel. 3."],"side":"Pon una cucharada en cada taco de pescado y deja el resto como acompañamiento. También encaja con tiras de pollo doradas.","finish":"Prepara justo antes de comer. Mantenla refrigerada y tapada hasta llevarla a la mesa para que no se oscurezca.","mode":"fresh","pairs":["pescado","pollo"],"tags":["cremosas","fruta"]},
 {"id":765,"name":"Tomate y coco al pimentón ahumado","desc":"Salsa aterciopelada de tono coral con tomate concentrado y un fondo ligeramente ahumado.","time":27,"active":7,"ingredients":[[210,"g","tomate triturado"],[15,"g","tomate concentrado"],[55,"g","cebolla"],[12,"g","aceite de oliva"],[0.5,"cdita","pimentón dulce ahumado"],[130,"ml","leche de coco de lata"],[10,"ml","zumo de lima"]],"tm6":["Pica la cebolla en cuartos · 4 s / vel. 5.","Baja los restos y sofríe con el aceite · 6 min / 120 °C / vel. 1.","Añade el tomate triturado, el concentrado y el pimentón. Cocina hasta que el tomate pierda el sabor a crudo · 13 min / 100 °C / vel. 1.","Agita la leche de coco, incorpórala y calienta suavemente · 4 min / 90 °C / vel. 2.","Vierte el zumo de lima y tritura la salsa hasta que quede uniforme · 40 s / vel. 4 a 8."],"side":"Sirve con merluza en lascas, arroz y calabacín a la plancha. La salsa debe envolver el arroz sin encharcarlo.","finish":"Bate con varillas mientras calientas para volver a integrar la grasa del coco si se ha separado.","mode":"full","pairs":["pescado","pollo"],"tags":["cremosas","huerta"]},
 {"id":766,"name":"Alubia blanca y aceituna negra","desc":"Crema con notas de aceituna, ajo y orégano y pequeños puntos oscuros repartidos por toda la salsa.","time":19,"active":6,"ingredients":[[145,"g","alubias blancas cocidas y escurridas"],[60,"g","aceitunas negras sin hueso escurridas"],[4,"g","ajo"],[15,"g","aceite de oliva"],[0.5,"cdita","orégano seco"],[145,"ml","agua"],[12,"ml","zumo de limón"]],"tm6":["Pica el ajo con el aceite y la mitad de las aceitunas escurridas y sin hueso · 4 s / vel. 6.","Baja los restos y cocina a fuego suave · 4 min / 100 °C / vel. 1.","Incorpora las alubias enjuagadas, el orégano y el agua · 10 min / 100 °C / vel. 1.","Agrega el zumo de limón y tritura hasta obtener una crema fina · 45 s / vel. 4 a 8.","Incorpora el resto de aceitunas sin hueso y pica brevemente para dejar un moteado fino · 5 s / vel. 5."],"side":"Extiende una capa fina bajo la dorada y sirve con tomates al horno. Prueba antes de salar porque la aceituna es intensa.","finish":"La alubia tiende a espesar en frío. Al calentar, añade un hilo de agua y remueve con varillas.","mode":"full","pairs":["pescado","pavo"],"tags":["cremosas","huerta"]},
 {"id":767,"name":"Calabaza a la naranja con jengibre","desc":"Crema de calabaza con zumo de naranja y una pizca de jengibre. La ralladura en el plato refuerza el aroma cítrico.","time":25,"active":7,"ingredients":[[225,"g","calabaza pelada"],[100,"ml","zumo de naranja"],[0.5,"cdita","ralladura de naranja"],[5,"g","jengibre fresco"],[12,"g","aceite de oliva"],[45,"g","puerro limpio"],[70,"ml","agua"]],"tm6":["Pica el jengibre pelado con el puerro limpio cortado en rodajas · 5 s / vel. 5.","Baja los restos, añade el aceite y pocha · 6 min / 120 °C / vel. 1.","Agrega la calabaza en dados pequeños, el agua y el zumo de naranja. Cocina hasta que quede muy tierna · 15 min / 100 °C / vel. 1.","Tritura hasta que la salsa quede lisa. Guarda la ralladura para ponerla al servir · 50 s / vel. 4 a 8."],"side":"Combina con salmón a la plancha o pollo asado. Acaba el plato con la ralladura de naranja recién hecha, solo la parte de color.","finish":"Calienta la crema y reparte la ralladura de naranja sobre las porciones calientes justo antes de comer.","mode":"parts","pairs":["pescado","pollo"],"tags":["cremosas","fruta","huerta"],"base":"Crema de calabaza y naranja sin la ralladura"},
 {"id":768,"name":"Puerro y sésamo tostado","desc":"Una crema de puerro y sésamo molido con unas semillas enteras para terminar cada plato.","time":25,"active":8,"ingredients":[[170,"g","puerro limpio"],[28,"g","sésamo tostado"],[14,"g","aceite de oliva"],[175,"ml","agua"],[12,"ml","zumo de limón"]],"tm6":["Aparta una cuarta parte del sésamo para servir. Muele el resto en el vaso seco y reserva aparte · 12 s / vel. 9.","Pica el puerro limpio troceado, usando solo la parte blanca · 5 s / vel. 5.","Baja los restos, agrega el aceite y pocha sin dejar que tome color · 7 min / 110 °C / vel. 1.","Agrega el agua y el sésamo molido. Cocina hasta que el puerro se deshaga · 13 min / 100 °C / vel. 1.","Incorpora el limón y tritura. Pasa por un colador si quedan fibras del puerro · 1 min / vel. 4 a 8."],"side":"Sirve bajo el atún a la plancha y espolvorea las semillas que reservaste. Queda bien con arroz blanco o patata cocida.","finish":"Al recalentar, bate la crema con varillas para integrar el sésamo. Termina con las semillas enteras guardadas en seco.","mode":"parts","pairs":["pescado","pollo"],"tags":["cremosas","huerta"],"base":"Crema de puerro con el sésamo molido, sin las semillas del acabado"},
 {"id":769,"name":"Pesto de rúcula y nuez al limón","desc":"Una salsa verde de textura rústica de rúcula, nuez y albahaca con un punto ligeramente picante.","time":8,"active":8,"ingredients":[[95,"g","rúcula"],[20,"g","albahaca fresca"],[45,"g","nueces peladas"],[2,"g","ajo"],[55,"g","aceite de oliva"],[20,"ml","zumo de limón"],[55,"ml","agua"]],"tm6":["Pon las nueces y el ajo en el vaso seco. Pica hasta obtener trocitos pequeños · 4 s / vel. 6.","Añade la rúcula y la albahaca lavadas y bien secas junto con el agua fría y el zumo de limón · 12 s / vel. 6.","Baja los restos, vierte el aceite y mezcla a baja velocidad. Deja que se aprecien pequeños puntos de nuez · 20 s / vel. 3."],"side":"Pon una cucharada de pesto sobre cada filete de lubina ya hecho o úsalo para acompañar una pechuga a la plancha.","finish":"Prepara el pesto con el vaso frío. Mantén refrigerado y tapado hasta servir. Evita calentarlo para conservar el sabor de las hojas.","mode":"fresh","pairs":["pescado","pollo","pavo"],"tags":["huerta"]},
 {"id":770,"name":"Pimiento amarillo al azafrán","desc":"Salsa amarilla de pimiento dulce con hebras de azafrán y un toque ácido de vinagre de manzana.","time":28,"active":8,"ingredients":[[225,"g","pimiento amarillo"],[45,"g","cebolleta"],[3,"g","ajo"],[15,"g","aceite de oliva"],[8,"ud","hebras de azafrán"],[110,"ml","agua"],[9,"ml","vinagre de manzana"]],"tm6":["Retira las semillas y los nervios blancos del pimiento. Córtalo en trozos. Pica la cebolleta y el ajo · 4 s / vel. 5.","Baja los restos, incorpora el aceite y sofríe · 6 min / 120 °C / vel. 1.","Agrega el pimiento y pícalo para que se cocine de forma uniforme · 4 s / vel. 4.","Incorpora el agua y el azafrán desmenuzado. Cocina hasta que el pimiento esté muy tierno · 16 min / 100 °C / vel. 1.","Añade el vinagre de manzana y tritura. Pasa por un colador fino para retirar la piel · 1 min / vel. 4 a 8."],"side":"Rodea de salsa un lomo de bacalao o merluza. Sirve con patatas chafadas para que absorban el jugo.","finish":"Si al recalentar aparece una capa líquida, mezcla con varillas hasta que se vea de nuevo una salsa uniforme.","mode":"full","pairs":["pescado","pollo"],"tags":["huerta"]},
 {"id":771,"name":"Mostaza, alcaparras y perejil","desc":"Salsa de mostaza suave con trocitos de alcaparra, perejil fresco y un toque de limón.","time":23,"active":8,"ingredients":[[65,"g","puerro limpio"],[12,"g","aceite de oliva"],[130,"ml","agua"],[110,"ml","leche semidesnatada"],[9,"g","almidón de maíz"],[27,"g","mostaza de Dijon"],[24,"g","alcaparras escurridas"],[9,"g","perejil fresco"],[8,"ml","zumo de limón"]],"tm6":["Para servir ahora, lava y seca el perejil. Pícalo con las alcaparras escurridas y reserva en frío. Si congelas, haz este paso el día de servir · 4 s / vel. 5.","Pon en el vaso la parte blanca del puerro troceada y pica · 4 s / vel. 5.","Añade el aceite, baja los restos y sofríe · 6 min / 120 °C / vel. 1.","Disuelve el almidón en la leche fría. Añade la mezcla y el agua al vaso. Cocina hasta que espese · 11 min / 100 °C / vel. 2.","Incorpora la mostaza y tritura. Aparta ahora la base que quieras congelar · 40 s / vel. 4 a 8.","Para servir, añade la parte proporcional de alcaparras, perejil y zumo de limón. Mezcla sin calor · 12 s / giro inverso / vel. 2."],"side":"Sirve con salmón al horno y patatas, dejando los trocitos de alcaparra sobre el pescado.","finish":"Recalienta la base removiendo con varillas. Añade el perejil y las alcaparras recién picados y el limón al retirar del calor.","mode":"parts","pairs":["pescado","pavo"],"tags":["cremosas"],"base":"Crema de puerro y mostaza sin el picadillo ni el limón"}
];
// Alternar las propuestas de carne y pescado en la portada.
sauces.unshift(...tm6Collection.slice(20,45).flatMap((r,i)=>[r,tm6Collection[45+i]]),...tm6Collection.slice(0,20));
for(const r of sauces){
 r.sauce=true;
 r.section='Salsas';
 r.steps=r.tm6;
 r.acabado=r.finish;
 r.latestSauce=r.id>=722&&r.id<=771;
 if(r.mode==='fresh'){
   r.freeze='Prepara la salsa para el día de consumo y mantenla refrigerada hasta servir.';
   continue;
 }
 r.freeze=(r.base?'Congela solo la base ('+r.base.toLowerCase()+'). ':'Congela la salsa terminada. ')+'Pesa el contenido sin el recipiente y repártelo en raciones poco profundas. Refrigera enseguida, siempre antes de dos horas. Una vez frío, tapa, etiqueta y congela a −18 °C o menos.';
 r.finish='Descongela una ración en la nevera. Recalienta una sola vez, removiendo hasta mantener '+(r.base?'la base':'toda la salsa')+' a 70 °C durante 2 minutos. '+r.finish;
}

for(const r of [...recipes,...sauces]){
 r.storeReady=r.ingredients.every(([,u,key])=>storeReady(referenceFor(key)));
 for(const row of r.ingredients){
   const ref=referenceFor(row[2]);
   if(!ref||ref.unit!==row[1])throw new Error('Revisar unidad de '+row[2]);
   row.push(...ref.values);
 }
}
