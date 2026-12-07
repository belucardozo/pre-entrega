# Daydream Vinyl

Tienda online de discos de vinilo hecha para un proyecto de Talento Tech. La página permite explorar un catálogo de discos, armar un carrito de compras y enviar un mensaje de contacto.

## Funcionalidades

- Catálogo de productos cargado desde una API REST con `fetch`.
- Carrito de compras dinámico: agregar, sumar, restar y eliminar discos, vaciar el carrito y finalizar la compra.
- Contador y total que se actualizan en tiempo real.
- El carrito se guarda con `localStorage`, así no se pierde al actualizar la página.
- Formulario de contacto con validación en JavaScript, conectado a Formspree.
- Diseño responsivo con Flexbox, Grid y media queries.
- Reproductor de Spotify con una playlist recomendada.

## Tecnologías

- HTML5 semántico
- CSS3 (Flexbox, Grid, media queries, Google Fonts)
- JavaScript (DOM, Fetch API, localStorage)
- MockAPI (API de productos)
- Formspree (envío del formulario)

## Estructura del proyecto

- `index.html`: estructura de la página
- `styles.css`: estilos
- `script.js`: interactividad, productos y carrito
- `img/`: imágenes del sitio y de los discos

## Sitio

https://daydream-vinyl.netlify.app
