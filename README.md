# A fuego lento

[Abre el recetario](https://millonaris.github.io/a-fuego-lento/) en Chrome para Android, toca **Instalar** y sigue las indicaciones. También puedes abrir el menú de Chrome y elegir la opción de instalación de la página.

Hay 429 recetas con imágenes. Entre los 312 platos principales puedes congelar 272 completos, preparar 28 por partes y reservar 12 para la nevera. Cada ficha incluye instrucciones para conservar el plato, cantidades por ración y valores nutricionales orientativos. Los filtros te permiten combinar ingredientes, tiempo de cocina y objetivos por ración, entre otras opciones.

## Mi dieta

Abre [Mi dieta](https://millonaris.github.io/a-fuego-lento/#dieta) para organizar una semana tipo. Al entrar por primera vez verás un día de ejemplo. En **Objetivos** puedes cambiar las calorías y los macros de referencia que comparte con **Mi día**. Este planificador propone cuatro comidas y busca una aproximación. Si varias ya están fijadas, el margen de ajuste puede ser pequeño.

- **Desayunos y meriendas** abre 117 recetas con cantidades, preparación y conservación. En **Mis básicos** hay 12 opciones sin cocinar que se montan en 2 a 5 minutos. Al generar un menú, **Priorizar mis básicos** empieza activado. Desmárcalo para repartir más recetas diferentes durante la semana.
- **Sustituir** permite cambiar cualquiera de las cuatro tomas. La vista previa muestra toda la jornada y los cambios de cantidades. Elige si quieres complementos aparte y pulsa **Usar y ajustar el día**. Puedes deshacer el último cambio. En un día incompleto el ajuste espera hasta que rellenes las cuatro tomas.
- **Editar** permite cambiar las cantidades a mano. Guardar una toma la fija y ajusta las demás que estén libres. Los básicos con Evowhey mantienen un cacito de 30 g en el ajuste automático. Las calorías de cada producto se toman de su ficha, por lo que la suma puede diferir del cálculo por macros.
- **Generar semana** reparte cuatro preparaciones principales entre los siete días y ajusta las guarniciones compatibles. **Fijar** conserva esa comida al generar otra vez. También puedes editar cada toma, buscar otra receta o sustituir un ingrediente por su producto de la misma unidad. Revisa la variedad y la preparación de la etiqueta.
- **Usar mi congelador** reserva los táperes disponibles al planificar. Descuenta la ración manualmente cuando la uses. Si congelaste solo la salsa, la compra mantiene la pasta que necesitas para servir.
- **Compra** suma los ingredientes del día o de la semana, calcula envases cuando hay formato y muestra el coste parcial. No cambia la compra manual. Pulsa **Qué cocinar** para abrir las recetas con las raciones de la tanda.
- **Pasar a Mi día** copia el menú al registro y pide confirmación si ya hay entradas. Los cambios posteriores en el menú se guardan por separado. Todo se almacena localmente en el navegador de cada dispositivo.

### Catálogo de productos

Consulta del 13/12/2026. Reúne 760 fichas en 14 categorías. Incluye alimentos asociados a Mercadona, ingredientes genéricos y una proteína de HSN identificada por separado. Los valores corresponden a 100 g, 100 ml o una unidad según se indique. Hay 684 fichas colaborativas de Open Food Facts, 25 transcripciones de etiquetas, una ficha de Evowhey 2.0 Vainilla basada en la porción de 30 g de Fitia y 50 estimaciones a partir de ingredientes del recetario o tablas de composición. Cuando la etiqueta indica un límite, la ficha explica qué valor se usa. Las equivalencias para la compra no cambian los macros de una receta. Puedes seleccionar el producto que quieres usar desde **Editar**.

Los 330 precios son orientativos, obtenidos del [catálogo de Mercadona](https://tienda.mercadona.es/) sin código postal. Para cruzar fuentes se contrastaron nombres, variedades y formatos. No se garantiza el surtido local ni la vigencia de las etiquetas. Comprueba los datos del envase y distingue el peso escurrido, cocido y en crudo.

El [catálogo descargable](./productos.js) contiene datos de [Open Food Facts y sus colaboradores](https://world.openfoodfacts.org/) y se ofrece bajo [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Incluye enlaces a las fuentes de cada ficha. Las fotografías de las etiquetas se enlazan externamente y quedan fuera de la base de datos. No hay afiliación con Mercadona.

## Comparar hidratos

Elige **Más hidratos**, **Menos hidratos** o la opción más cercana a la media por comida de **Mi día**. En **Guarnición** puedes ajustar los gramos de arroz cocido, patata cruda, pasta seca, pan o tortillas. Cada tarjeta indica si cuenta el extra. **Solo compatibles** permite ver las recetas que lo admiten. Los pasteles de carne se calculan con su cobertura.

En el móvil, **Más tipos** despliega todas las categorías. Abre una receta y cambia las raciones en **Ingredientes** para ajustar la lista de la compra.

## En el móvil

- Guarda una búsqueda con **Guardar mis filtros** y recupérala con el marcador junto a **Filtros**.
- Abre **Mi día** para ajustar los objetivos de ejemplo y añadir comidas.
- Con internet, abre el panel de instalación y comprueba que las recetas estén listas sin conexión. Puedes descargar también las fotos, que suman unos 38 MB. Espera al mensaje de confirmación antes de cerrar.
- Los favoritos, la compra y los registros se guardan en el navegador de cada dispositivo. No se sincronizan entre direcciones distintas. Si borras los datos del sitio, se perderán.

## Desarrollo

Web estática con HTML, CSS y JavaScript, sin compilación. Para probarla en un servidor local, ejecuta `python3 -m http.server 8000 --bind 127.0.0.1` y abre `http://127.0.0.1:8000/`. El modo sin conexión requiere HTTPS o localhost.

Ejecuta `node validar-menu.cjs` para validar el catálogo, las listas y el planificador. Ejecuta `node validar.cjs` para comprobar los datos, las raciones, los filtros y los cálculos de hidratos. Al modificar la aplicación actualiza la versión de la caché en `sw.js`. Si cambias las fotos, actualiza el nombre de la galería en `app.js` y `sw.js`.

Las imágenes se han generado con IA. Las licencias de DM Sans y Fraunces se incluyen en la carpeta `fonts`.
