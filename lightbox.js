document.addEventListener('DOMContentLoaded', () => {

    window.history.scrollRestoration = "manual";

const modalOrden = document.getElementById('modal-orden');
const contenidoOrden = document.getElementById('contenido-orden');
const cerrarOrden = document.getElementById('cerrar-orden');
const descargarPDF = document.getElementById('descargar-pdf');

const imagenes = document.querySelectorAll('.img-galeria')
const imageneslight = document.querySelector('.agregar-imagen')
const contenedorlight = document.querySelector('.imagen-light')
const Opciones1 = document.querySelector('.Opciones');

const precioTexto = document.getElementById('precio-producto');
const nombreProducto = document.getElementById('nombre-producto');
const descripcionProducto = document.getElementById('descripcion-producto');
const codigoProducto = document.getElementById('codigo-producto');

const btnMas = document.getElementById('mas');
const btnMenos = document.getElementById('menos');
const cantidadSpan = document.getElementById('cantidad');
const btnAgregarCarrito = document.getElementById('btn-agregar-carrito');

const listaCarrito = document.getElementById('lista-carrito');
const totalTexto = document.getElementById('total');

const abrirCarrito = document.getElementById('abrir-carrito');
const panelCarrito = document.getElementById('modal-carrito');
const btnOrdenar = document.querySelector('.btn-ordenar');
const cerrarCarrito = document.getElementById('cerrar-carrito');

let cantidad = 1;
let precioBase = 0;
let carrito = [];

function obtenerClaveCarrito(){
    const usuarioActual = sessionStorage.getItem('usuarioActual');
    return `carrito_${usuarioActual}`;
}

function cargarCarrito(){
    const clave = obtenerClaveCarrito();
    carrito = JSON.parse(localStorage.getItem(clave)) || [];
}

let productoActual = {};
let imagenActual = 0;
let imagenesFiltradas = [];

// ==========================
// ABRIR CARRITO
// ==========================
abrirCarrito.addEventListener('click', (e) => {
    e.preventDefault();

    panelCarrito.classList.add('active');
});

cerrarCarrito.addEventListener('click', () => {
    panelCarrito.classList.remove('active');
});

// CLICK IMÁGENES
imagenes.forEach((imagen)=>{
    imagen.addEventListener('click', (e)=>{
        e.stopPropagation()
        imagenesFiltradas = Array.from(imagenes).filter(img => !img.classList.contains('hidden'));
        imagenActual = imagenesFiltradas.indexOf(imagen);
        aparecerImagen(imagen.getAttribute('src'))
    })
})

// CERRAR LIGHTBOX
contenedorlight.addEventListener('click', (e)=>{
    if(e.target !== imageneslight && !e.target.classList.contains('flecha')){
        contenedorlight.classList.remove('show')
        imageneslight.classList.remove('showimage')
        Opciones1.style.opacity = '1'
        document.body.style.overflow = 'auto'
    }
})

// ==========================
// MOSTRAR IMAGEN
// ==========================
const aparecerImagen = (imagen)=>{

    imageneslight.src = imagen;

    contenedorlight.classList.add('show');
    imageneslight.classList.add('showimage');

    Opciones1.style.opacity = '0';
    document.body.style.overflow = 'hidden';

    const index = imagenesFiltradas.findIndex(
        img => img.getAttribute('src') === imagen
    );

    const img = imagenesFiltradas[index];

    productoActual = {
        nombre: img.dataset.nombre || "Sin nombre",
        precio: parseFloat(img.dataset.precio || 0)
    };

    precioBase = productoActual.precio;

    actualizarPrecio();
    nombreProducto.textContent = productoActual.nombre;
    descripcionProducto.textContent = img.dataset.descripcion || "Sin descripción";
    codigoProducto.textContent = "Código: " + (img.dataset.codigo || "000");

    cantidad = 1;
    cantidadSpan.textContent = cantidad;
}

// ==========================
// FLECHAS
// ==========================
const flechaIzquierda = document.querySelector('.izquierda')
const flechaDerecha = document.querySelector('.derecha')

const mostrarPorIndice = (index) => {
    const imagen = imagenesFiltradas[index]

    imageneslight.style.opacity = '0'

    setTimeout(() => {
        imageneslight.src = imagen.getAttribute('src')
        imageneslight.style.opacity = '1'
    }, 200)
}

flechaDerecha.addEventListener('click', (e)=>{
    e.stopPropagation();
    imagenActual++;
    if(imagenActual >= imagenesFiltradas.length){
        imagenActual = 0;
    }
    mostrarPorIndice(imagenActual);
});

flechaIzquierda.addEventListener('click', (e)=>{
    e.stopPropagation();
    imagenActual--;
    if(imagenActual < 0){
        imagenActual = imagenesFiltradas.length - 1;
    }
    mostrarPorIndice(imagenActual);
});

// ==========================
// FILTROS
// ==========================
const botones = document.querySelectorAll('.filtros button')

botones.forEach(boton => {
    boton.addEventListener('click', () => {

        botones.forEach(b => b.classList.remove('activo'))
        boton.classList.add('activo')

        const filtro = boton.getAttribute('data-filter')

        imagenes.forEach(img => {
            if (filtro === 'all' || img.getAttribute('data-category') === filtro) {
                img.classList.remove('hidden')
            } else {
                img.classList.add('hidden')
            }
        })
    })
})

document.querySelector('[data-filter="all"]').classList.add('activo')

// ==========================
// CANTIDAD
// ==========================
btnMas.addEventListener('click', (e) => {
    e.stopPropagation();
    cantidad++;
    cantidadSpan.textContent = cantidad;
    actualizarPrecio();
});

btnMenos.addEventListener('click', (e) => {
    e.stopPropagation();
    if(cantidad > 1){
        cantidad--;
        cantidadSpan.textContent = cantidad;
        actualizarPrecio();
    }
});

// ==========================
// AÑADIR AL CARRITO
// ==========================
btnAgregarCarrito.addEventListener('click', (e) => {
    e.stopPropagation();

    const existe = carrito.find(p => p.nombre === productoActual.nombre);

    if(existe){
        existe.cantidad += cantidad;
    }else{
        carrito.push({
            nombre: productoActual.nombre,
            precio: productoActual.precio,
            cantidad: cantidad
        });
    }

    actualizarCarrito();
    mostrarNotificacion();
});

// ==========================
// ACTUALIZAR CARRITO
// ==========================
const contadorCarrito = document.getElementById('contador-carrito');

const actualizarCarrito = () => {
    listaCarrito.innerHTML = '';

    let total = 0;
    let cantidadTotal = 0;

    carrito.forEach((producto, index) => {
        const li = document.createElement('li');

        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;
        cantidadTotal += producto.cantidad;

        li.innerHTML = `
            <strong>${producto.nombre}</strong><br>
            ${producto.cantidad} docena(s)<br>
            $${subtotal}
            <br>
            <button class="btn-eliminar" data-index="${index}">
    <i class='bx bx-trash'></i>
</button>
        `;

        listaCarrito.appendChild(li);
    });

    totalTexto.textContent = total;
    contadorCarrito.textContent = cantidadTotal;

    // GUARDAR
localStorage.setItem(
    obtenerClaveCarrito(),
    JSON.stringify(carrito)
);
};

listaCarrito.addEventListener('click', (e) => {

    const botonEliminar = e.target.closest('.btn-eliminar');

    if(botonEliminar){

        const index = botonEliminar.getAttribute('data-index');

        carrito.splice(index, 1);

        actualizarCarrito();
    }
});

actualizarCarrito();

const notificacion = document.getElementById('notificacion');

const mostrarNotificacion = () => {
    notificacion.classList.add('show');

    setTimeout(() => {
        notificacion.classList.remove('show');
    }, 2000);
};

const actualizarPrecio = () => {
    const total = precioBase * cantidad;
    precioTexto.textContent = "$" + total + " (" + cantidad + " docena" + (cantidad > 1 ? "s" : "") + ")";
};

// ==========================
// REALIZAR ORDEN
// ==========================
btnOrdenar.addEventListener('click', () => {

    if(carrito.length === 0){
        alert("Tu carrito está vacío");
        return;
    }

    const usuarioActual = sessionStorage.getItem('usuarioActual');
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const datosCliente = usuarios.find(u => u.usuario === usuarioActual);

    if(!datosCliente){
        alert("No se pudo obtener los datos del cliente");
        return;
    }

    const numeroOrden = Math.floor(Math.random() * 1000000);
    const fecha = new Date().toLocaleDateString();
    let total = 0;
    let productosTexto = "";

    carrito.forEach(producto => {
        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;
        productosTexto += `• ${producto.nombre} — ${producto.cantidad} docena(s) — $${subtotal}\n`;
    });

    enviarEmailDueno(numeroOrden, fecha, productosTexto, total, datosCliente.nombre + " " + datosCliente.apellido, datosCliente.celular);

    // GUARDAR PEDIDO EN HISTORIAL
const pedido = {
    numeroOrden,
    fecha,
    productos: productosTexto,
    total
};
const clavePedidos = `pedidos_${sessionStorage.getItem('usuarioActual')}`;
let pedidos = JSON.parse(localStorage.getItem(clavePedidos)) || [];
pedidos.push(pedido);
localStorage.setItem(clavePedidos, JSON.stringify(pedidos));

carrito = [];
actualizarCarrito();
panelCarrito.classList.remove('active');

    mostrarAvisoOrden(numeroOrden, fecha, productosTexto, total, datosCliente);
});

// ==========================
// EMAIL AL DUEÑO
// ==========================
function enviarEmailDueno(numeroOrden, fecha, productos, total, nombreCliente, telefonoCliente){

    emailjs.init("8NpHMogrKAlvtJA3E");

    const templateParams = {
        numero_orden:     numeroOrden,
        fecha:            fecha,
        productos:        productos,
        total:            total,
        nombre_cliente:   nombreCliente,
        telefono_cliente: telefonoCliente
    };

    emailjs.send("service_bkgrfhe", "template_izlx7xt", templateParams)
        .then(() => console.log("Email enviado"))
        .catch((error) => console.error("Error email:", error));
}

// ==========================
// AVISO VERDE AL CLIENTE
// ==========================
function mostrarAvisoOrden(numeroOrden, fecha, productosTexto, total, datosCliente){
    const aviso = document.createElement('div');
    aviso.innerHTML = `
        <div style="
            position:fixed; inset:0;
            background:rgba(0,0,0,0.65);
            display:flex; align-items:center; justify-content:center;
            z-index:9999999;
        ">
            <div style="
                background:rgba(18,18,30,0.96);
                border:1px solid rgba(0,200,83,0.35);
                border-radius:24px;
                padding:40px 32px;
                text-align:center;
                max-width:370px; width:90%;
                box-shadow:0 30px 60px rgba(0,0,0,0.5);
            ">
                <div style="
                    width:72px; height:72px;
                    background:rgba(0,200,83,0.12);
                    border-radius:50%;
                    display:flex; align-items:center; justify-content:center;
                    margin:0 auto 20px; font-size:38px;
                ">✅</div>
                <h2 style="color:white; font-size:20px; margin-bottom:10px;">¡Orden efectuada!</h2>
                <p style="color:rgba(255,255,255,0.5); font-size:14px; margin-bottom:6px;">
                    Tu orden <strong style="color:white">#${numeroOrden}</strong> fue recibida.
                </p>
                <p style="color:rgba(255,255,255,0.4); font-size:13px; margin-bottom:28px;">
                    Pronto nos comunicaremos contigo para confirmar tu pedido.
                </p>
                <button id="btn-descargar-cliente" style="
                    width:100%; padding:13px; border:none;
                    border-radius:14px;
                    background:linear-gradient(135deg,#00c853,#00e676);
                    color:white; font-size:15px; font-weight:600;
                    cursor:pointer; margin-bottom:10px;
                ">⬇ Descargar mi orden en PDF</button>
                <button id="btn-cerrar-aviso" style="
                    width:100%; padding:12px;
                    border:1px solid rgba(255,255,255,0.1);
                    border-radius:14px; background:transparent;
                    color:rgba(255,255,255,0.5); font-size:14px; cursor:pointer;
                ">Cerrar</button>
            </div>
        </div>
    `;
    document.body.appendChild(aviso);

    document.getElementById('btn-cerrar-aviso').addEventListener('click', () => {
        document.body.removeChild(aviso);
    });

    document.getElementById('btn-descargar-cliente').addEventListener('click', () => {
        generarPDFCliente(numeroOrden, fecha, productosTexto, total, datosCliente);
    });
}

// ==========================
// PDF PARA EL CLIENTE
// ==========================
function generarPDFCliente(numeroOrden, fecha, productosTexto, total, cliente){
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFillColor(108, 99, 255);
    doc.rect(0, 0, 210, 38, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(28);
    doc.setFont('helvetica', 'bold');
    doc.text("ESTELAR", 20, 24);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text("Tu tienda de confianza", 20, 32);

    doc.setTextColor(40, 40, 40);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text(`Orden #${numeroOrden}`, 20, 54);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`Fecha: ${fecha}`, 20, 62);

    doc.setFont('helvetica', 'bold');
    doc.text("Cliente:", 20, 74);
    doc.setFont('helvetica', 'normal');
    doc.text(`${cliente ? cliente.nombre + ' ' + cliente.apellido : ''}`, 20, 82);
    doc.text(`Tel: ${cliente ? cliente.celular : ''}`, 20, 90);

    doc.setDrawColor(220, 220, 220);
    doc.line(20, 96, 190, 96);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text("Productos:", 20, 106);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);

    const lineas = productosTexto.split('\n').filter(l => l.trim() !== '');
    lineas.forEach((linea, i) => {
        doc.text(linea, 20, 116 + (i * 9));
    });

    const yTotal = 116 + (lineas.length * 9) + 12;
    doc.setDrawColor(220, 220, 220);
    doc.line(20, yTotal - 5, 190, yTotal - 5);
    doc.setFontSize(15);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(108, 99, 255);
    doc.text(`TOTAL: $${total}`, 20, yTotal + 6);

    doc.setTextColor(160, 160, 160);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text("Gracias por tu compra — Estelar", 20, 280);

    doc.save(`orden_estelar_${numeroOrden}.pdf`);
}

    cargarCarrito();
    actualizarCarrito();

});