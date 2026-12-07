const URL_API = 'https://6b09e2ab6a4ecd58b00807b3.mockapi.io/productos';

let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

const contadorCarrito = document.getElementById('contador-carrito');
const listaCarrito = document.getElementById('lista-carrito');
const totalCarrito = document.getElementById('total-carrito');
const botonVaciar = document.querySelector('.vaciar-carrito');
const botonFinalizar = document.querySelector('.finalizar-compra');
const contenedorProductos = document.querySelector('.contenedor-productos');
const formulario = document.querySelector('.formulario-contacto');
const mensajeFormulario = document.getElementById('mensaje-formulario');
const botonCarrito = document.querySelector(".icono-carrito");
const panelCarrito = document.getElementById("carrito");
const cerrarCarrito = document.getElementById("cerrar-carrito");
const mensajeCompra = document.getElementById('mensaje-compra');

function renderizarProductos(productos) {
    contenedorProductos.innerHTML = '';
    productos.forEach((producto) => {
        const tarjeta = document.createElement('article');
        tarjeta.classList.add('tarjeta-producto');
        tarjeta.innerHTML = `
            <div class="contenedor-imagen">
            <img src="${producto.portada}" 
            alt="Portada del álbum ${producto.titulo} de ${producto.artista}" 
            class="portada-producto"
            loading="lazy">
            <img src="${producto.vinilo}"
            alt="Disco de vinilo ${producto.titulo}"
            class="vinilo-producto"
            loading="lazy">
            </div>
            <div class="contenido-producto">
            <h3 class="titulo-producto">${producto.titulo}</h3>
            <p class="artista-producto">${producto.artista}</p>
            <p class="descripcion-producto">${producto.descripcion}</p>
            <div class="footer-producto">
                <span class="precio-producto">Precio: $${producto.precio.toLocaleString('es-AR')}</span>
                <button class="boton-carrito">Agregar al Carrito</button>
                </div>   
            </div>`;
            const boton = tarjeta.querySelector('.boton-carrito');
            boton.addEventListener("click",() => {
                agregarAlCarrito(producto);
            });
        contenedorProductos.appendChild(tarjeta);
    });
}
function agregarAlCarrito (producto) {
    mensajeCompra.textContent = '';
    const existente = carrito.find((item) => item.id === producto.id);
    if (existente) {
        existente.cantidad += 1;
    }
    else {
        carrito.push({...producto, cantidad: 1});
    }
    actualizarContador();
    renderizarCarrito();
    guardarCarrito();

}
function actualizarContador() {
    const unidades = carrito.reduce((suma, item) => suma + item.cantidad, 0);
    contadorCarrito.textContent = unidades;
}
function renderizarCarrito() {
    listaCarrito.innerHTML = '';

    carrito.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = `${item.titulo} x ${item.cantidad} - $${(item.precio * item.cantidad).toLocaleString('es-AR')}`;

    const botonRestar = document.createElement('button');
    botonRestar.textContent = '−';
    botonRestar.addEventListener('click', () => restarCantidad(item.id));
    li.appendChild(botonRestar);

    const botonSumar = document.createElement('button');
    botonSumar.textContent = '+';
    botonSumar.addEventListener('click', () => agregarAlCarrito(item));
    li.appendChild(botonSumar);

    const botonEliminar = document.createElement('button');
    botonEliminar.textContent = 'Eliminar';
    botonEliminar.addEventListener('click', () => eliminarDelCarrito(item.id));
    li.appendChild(botonEliminar);
    listaCarrito.appendChild(li);
    })
    const total = carrito.reduce((suma,item) => suma + item.precio * item.cantidad, 0);
    totalCarrito.textContent = total.toLocaleString('es-AR');
}
function eliminarDelCarrito(id) {
    carrito = carrito.filter((item) => item.id !== id);
    actualizarContador();
    renderizarCarrito();
    guardarCarrito();
}
function restarCantidad(id) {
    const existente = carrito.find((item) => item.id === id);
    existente.cantidad -=1;
    if (existente.cantidad === 0) {
        eliminarDelCarrito(id);
        return;
    }
    guardarCarrito();
    actualizarContador();
    renderizarCarrito();
}
function guardarCarrito() {
    localStorage.setItem('carrito',JSON.stringify(carrito));
}

botonVaciar.addEventListener('click', () => {
    carrito = [];
    guardarCarrito();
    actualizarContador();
    renderizarCarrito();
});
function finalizarCompra() {
    if (carrito.length === 0) {
        mensajeCompra.textContent = 'Tu carrito está vacío.';
        return;
    }

    const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
    mensajeCompra.textContent = `¡Gracias por tu compra! Total: $${total.toLocaleString('es-AR')}`;

    carrito = [];
    guardarCarrito();
    actualizarContador();
    renderizarCarrito();
}

botonFinalizar.addEventListener('click', finalizarCompra);

botonCarrito.addEventListener("click", () => {
    panelCarrito.classList.toggle("abierto");
});
panelCarrito.classList.remove("abierto");

cerrarCarrito.addEventListener("click", () => {
    panelCarrito.classList.remove("abierto");
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        panelCarrito.classList.remove('abierto');
    }
});

async function obtenerProductos() {
    try {
        const res = await fetch(URL_API);
        if (!res.ok) {
            throw new Error('No se pudo cargar el catálogo');
        }
        const data = await res.json();
        renderizarProductos(data);
    } catch (e) {
        console.error(e);
        contenedorProductos.innerHTML = '<p>No pudimos cargar los productos.</p>';
    }
}
obtenerProductos();
actualizarContador();
renderizarCarrito();

formulario.addEventListener('submit', (e) => {
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    mensajeFormulario.textContent = '';

    if (nombre === '' || email === '' || mensaje === '') {
        e.preventDefault();
        mensajeFormulario.textContent = 'Completá todos los campos.';
    } else if (!document.getElementById('email').checkValidity()) {
        e.preventDefault();
        mensajeFormulario.textContent = 'Ingresá un correo válido.';
    }
});