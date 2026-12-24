const botones = document.querySelectorAll('.btn-agregar');
const lista = document.getElementById('lista-carrito');
const totalSpan = document.getElementById('total');

let carrito = [];

botones.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const producto = e.target.closest('.producto');

        const nombre = producto.dataset.nombre;
        const precio = parseFloat(producto.dataset.precio);

        carrito.push({nombre, precio});

        renderCarrito();
    });
});

function renderCarrito(){
    lista.innerHTML = "";
    let total = 0;

    carrito.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.nombre} - $${item.precio}`;
        lista.appendChild(li);

        total += item.precio;
    });

    totalSpan.textContent = total;
}