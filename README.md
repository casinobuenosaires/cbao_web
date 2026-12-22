# CBA Web Components — Aviso +18 v1.0.1

Demo estática y componente sin dependencias. No utiliza cuentas, cookies de
seguimiento ni datos personales. Guarda solo el vencimiento en sessionStorage.

## Probar
`python3 -m http.server 8000` desde esta carpeta; abrir http://localhost:8000.
En la demo, minimizar y esperar 10 segundos, cambiar a Home/Juego o seleccionar
30 minutos. La demo se activa solamente con data-cba-demo fuera del origen real.

## Editar y compilar
- src/config.js: reglas y textos
- assets/aviso-18.webp: símbolo suministrado, integrado sin cambios en el bundle.
- src/banner.css: diseño
- src/banner-core.js: comportamiento
- node build.mjs: genera aviso-18/banner.js (CSS y configuración incluidos).

## GitHub Pages (prueba)
Crear repositorio web-components, subir el contenido de esta carpeta a main,
Settings > Pages > Deploy from a branch > main / (root).
La demo es index.html. El script estará en aviso-18/banner.js.
No se ha publicado ni conectado a producción.

## GTM
Copiar gtm-loader.html a una etiqueta HTML personalizado. Cambiar ASSET_URL
por la URL HTTPS verificada de la versión aprobada (preferentemente CDN propio).
Activar en DOM Ready y History Change, ambos para **todo el hostname**
caba.casinobuenosairesonline.bet.ar: la regla interna muestra solo en /es-ar/game/
y retira el aviso al salir. No limitar History Change solo a juegos.
Usar Preview; desactivar el sticky equivalente de Unbounce al aprobar el cambio.
El script evita duplicados, y no inicia seguimiento. Revisar CSP (script-src,
style-src, img-src data:), permisos de GTM, iframe/fullscreen, los controles inferiores y la
persistencia tras navegación. No se ajusta el layout del juego automáticamente.

La barra desplegada ocupa 15dvh; la compacta conserva la prohibición de edad.
Revisar con Legales si se admite disminuir la altura y ocultar la leyenda secundaria.
Hasta aprobación cambiar collapsible a false y volver a compilar.
Las fuentes de marca se usan si el sitio las ha cargado; Arial es alternativa.
