# A fuego lento

[Abre el recetario](https://millonaris.github.io/a-fuego-lento/) en Chrome para Android, toca **Instalar** y sigue las indicaciones. También puedes abrir el menú de Chrome y elegir la opción de instalación de la página.

Hay 264 recetas. Puedes congelar 224 completas, preparar 28 por partes y reservar 12 para la nevera. Cada ficha incluye instrucciones para conservar el plato, cantidades por ración y valores nutricionales orientativos. Los filtros te permiten combinar ingredientes, tiempo de cocina y objetivos por ración, entre otras opciones.

## Mi dieta

Abre [Mi dieta](https://millonaris.github.io/a-fuego-lento/#dieta) para organizar una semana tipo. Al entrar por primera vez verás un día de ejemplo. En **Objetivos** puedes cambiar las calorías y los macros de referencia que comparte con **Mi día**. Este planificador propone cuatro comidas y busca una aproximación. Si varias ya están fijadas, el margen de ajuste puede ser pequeño.

- **Generar semana** reparte cuatro preparaciones principales entre los siete días y ajusta las guarniciones compatibles. **Fijar** conserva esa comida al generar otra vez. También puedes editar cada toma, buscar otra receta o sustituir un ingrediente por su producto de la misma unidad. Revisa la variedad y la preparación de la etiqueta.
- **Usar mi congelador** reserva los táperes disponibles al planificar. Descuenta la ración manualmente cuando la uses. Si congelaste solo la salsa, la compra mantiene la pasta que necesitas para servir.
- **Compra** suma los ingredientes del día o de la semana, calcula envases cuando hay formato y muestra el coste parcial. No cambia la compra manual. Pulsa **Qué cocinar** para abrir las recetas con las raciones de la tanda.
- **Pasar a Mi día** copia el menú al registro y pide confirmación si ya hay entradas. Los cambios posteriores en el menú se guardan por separado. Todo se almacena localmente en el navegador de cada dispositivo.

### Catálogo de productos

Consulta del 13/12/2026. Reúne 476 referencias en 14 categorías. Los valores corresponden a 100 g, 100 ml o una unidad según se indique. Hay 404 fichas colaborativas de Open Food Facts, 22 transcripciones de etiquetas y 50 estimaciones a partir de ingredientes del recetario o tablas de composición. Cuando la etiqueta indica un límite, la ficha explica qué valor se usa. Las equivalencias para la compra no cambian los macros de una receta. Puedes seleccionar el producto que quieres usar desde **Editar**.

Los 312 precios son orientativos, obtenidos del [catálogo de Mercadona](https://tienda.mercadona.es/) sin código postal. Para cruzar fuentes se contrastaron nombres, variedades y formatos. No se garantiza el surtido local ni la vigencia de las etiquetas. Comprueba los datos del envase y distingue el peso escurrido, cocido y en crudo.

El [catálogo descargable](./productos.js) contiene datos de [Open Food Facts y sus colaboradores](https://world.openfoodfacts.org/) y se ofrece bajo [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Incluye enlaces a las fuentes de cada ficha. Las fotografías de las etiquetas se enlazan externamente y quedan fuera de la base de datos. No hay afiliación con Mercadona.

## Comparar hidratos

Elige **Más hidratos**, **Menos hidratos** o la opción más cercana a la media por comida de **Mi día**. En **Guarnición** puedes ajustar los gramos de arroz cocido, patata cruda, pasta seca, pan o tortillas. Cada tarjeta indica si cuenta el extra. **Solo compatibles** permite ver las recetas que lo admiten. Los pasteles de carne se calculan con su cobertura.

En el móvil, **Más tipos** despliega todas las categorías. Abre una receta y cambia las raciones en **Ingredientes** para ajustar la lista de la compra.

## En el móvil

- Guarda una búsqueda con **Guardar mis filtros** y recupérala con el marcador junto a **Filtros**.
- Abre **Mi día** para ajustar los objetivos de ejemplo y añadir comidas.
- Con internet, abre el panel de instalación y comprueba que las recetas estén listas sin conexión. Puedes descargar también las fotos, que suman unos 31 MB. Espera al mensaje de confirmación antes de cerrar.
- Los favoritos, la compra y los registros se guardan en el navegador de cada dispositivo. No se sincronizan entre direcciones distintas. Si borras los datos del sitio, se perderán.

## Desarrollo

Web estática con HTML, CSS y JavaScript, sin compilación. Para probarla en un servidor local, ejecuta `python3 -m http.server 8000 --bind 127.0.0.1` y abre `http://127.0.0.1:8000/`. El modo sin conexión requiere HTTPS o localhost.

Ejecuta `node validar-menu.cjs` para validar el catálogo, las listas y el planificador. Ejecuta `node validar.cjs` para comprobar los datos, las raciones, los filtros y los cálculos de hidratos. Al modificar la aplicación actualiza la versión de la caché en `sw.js`. Si cambias las fotos, actualiza el nombre de la galería en `app.js` y `sw.js`.

Las imágenes se han generado con IA. Las licencias de DM Sans y Fraunces se incluyen en la carpeta `fonts`.
