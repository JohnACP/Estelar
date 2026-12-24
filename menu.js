const Opciones = document.querySelector('.Opciones');
const menu = document.querySelector('.menu-navegacion');
const overlay = document.querySelector('.overlay');

Opciones.addEventListener('click', ()=>{
    menu.classList.toggle("spread");
    overlay.classList.toggle("active");

    document.body.classList.toggle("menu-abierto");
});

overlay.addEventListener('click', ()=>{
    menu.classList.remove("spread");
    overlay.classList.remove("active");

    document.body.classList.remove("menu-abierto");
});

const linksMenu = document.querySelectorAll('.menu-navegacion a');

linksMenu.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        const destino = link.getAttribute('href');
        const seccion = document.querySelector(destino);

        menu.classList.remove("spread");
        overlay.classList.remove("active");
        document.body.classList.remove("menu-abierto");

        setTimeout(() => {
            if(seccion){
                seccion.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }, 300);
    });
});

const botones = document.querySelectorAll('.btn-agregar');
const lista = document.getElementById('lista-carrito');
const totalSpan = document.getElementById('total');

let carrito = [];

botones.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const producto = e.target.closest('.producto');

        const nombre = producto.dataset.nombre;
        const precio = parseFloat(producto.dataset.precio);
        const cantidad = producto.querySelector('.cantidad').value;

        carrito.push({
            nombre,
            precio,
            cantidad
        });

        renderCarrito();
    });
});

function renderCarrito(){
    lista.innerHTML = "";
    let total = 0;

    carrito.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}`;
        lista.appendChild(li);

        total += item.precio * item.cantidad;
    });

    totalSpan.textContent = total;
}

const abrirCarrito = document.getElementById("abrir-carrito");
const modalCarrito = document.getElementById("modal-carrito");
const cerrarCarrito = document.getElementById("cerrar-carrito");

abrirCarrito.addEventListener("click", (e) => {

    e.preventDefault();

    modalCarrito.classList.add("active");

});

cerrarCarrito.addEventListener("click", () => {

    modalCarrito.classList.remove("active");

});