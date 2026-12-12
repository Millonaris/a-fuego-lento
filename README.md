# A fuego lento

[Abre el recetario](https://millonaris.github.io/a-fuego-lento/) en Chrome para Android, toca **Instalar** y sigue las indicaciones. También puedes abrir el menú de Chrome y elegir la opción de instalación de la página.

Hay 264 recetas. Puedes congelar 224 completas, preparar 28 por partes y reservar 12 para la nevera. Cada ficha incluye instrucciones para conservar el plato, cantidades por ración y valores nutricionales orientativos. Los filtros te permiten combinar ingredientes, tiempo de cocina y objetivos por ración, entre otras opciones.

## En el móvil

- Guarda una búsqueda con **Guardar mis filtros** y recupérala con el marcador junto a **Filtros**.
- Abre **Mi día** para ajustar los objetivos de ejemplo y añadir comidas.
- Con internet, abre el panel de instalación y comprueba que las recetas estén listas sin conexión. Puedes descargar también las fotos, que suman unos 31 MB. Espera al mensaje de confirmación antes de cerrar.
- Los favoritos, la compra y los registros se guardan en el navegador de cada dispositivo. No se sincronizan entre direcciones distintas. Si borras los datos del sitio, se perderán.

## Desarrollo

Web estática con HTML, CSS y JavaScript, sin compilación. Para probarla en un servidor local, ejecuta `python3 -m http.server 8000 --bind 127.0.0.1` y abre `http://127.0.0.1:8000/`. El modo sin conexión requiere HTTPS o localhost.

Ejecuta `node validar.cjs` para comprobar los datos, los filtros y los repartos por ración. Al modificar la aplicación actualiza la versión de la caché en `sw.js`. Si cambias las fotos, actualiza el nombre de la galería en `app.js` y `sw.js`.

Las imágenes se han generado con IA. Las licencias de DM Sans y Fraunces se incluyen en la carpeta `fonts`.
