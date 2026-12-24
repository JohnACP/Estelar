const pantallaLogin = document.getElementById('pantalla-login');

const ingresar = document.getElementById('ingresar');
const registrarse = document.getElementById('registrarse');

const usuarioInput = document.getElementById('usuario');
const passwordInput = document.getElementById('password');
const modalRegistro = document.getElementById('modal-registro');
const cerrarRegistro = document.getElementById('cerrar-registro');
const crearCuenta = document.getElementById('crear-cuenta');
const perfilNombre = document.getElementById('perfil-nombre');
const perfilUsuario = document.getElementById('perfil-usuario');
const perfilCelular = document.getElementById('perfil-celular');
const nombreMenu = document.getElementById('nombre-menu');
const abrirPerfil = document.getElementById('abrir-perfil');
const modalPerfil = document.getElementById('modal-perfil');
const cerrarPerfil = document.getElementById('cerrar-perfil');
const inputFoto = document.getElementById('perfil-foto');
const inputNombre = document.getElementById('perfil-nombre-edit');
const inputUsuario = document.getElementById('perfil-usuario-edit');
const inputPassword = document.getElementById('perfil-password-edit');
const btnGuardarPerfil = document.getElementById('guardar-perfil');

// ==========================
// ADMIN MAESTRO
// ==========================

const admin = {
    usuario: "admin",
    password: "1234"
};

// ==========================
// SI YA INICIÓ SESIÓN
// ==========================

if(sessionStorage.getItem('logueado') === 'true'){

    pantallaLogin.classList.add('oculto-login');

    document.getElementById('cerrar-sesion')
    .classList.add('mostrar');

    document.body.style.overflow = 'auto';

    const usuarioGuardado = sessionStorage.getItem('usuarioActual');

let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

const datosUsuario = usuarios.find(u =>
    u.usuario === usuarioGuardado
);

if(datosUsuario){

    perfilNombre.textContent =
    datosUsuario.nombre + " " + datosUsuario.apellido;

    nombreMenu.textContent =
    datosUsuario.nombre;

    perfilUsuario.textContent =
    "@" + datosUsuario.usuario;

    perfilCelular.textContent =
    datosUsuario.celular;

    if(datosUsuario.foto){
        document.getElementById('foto-perfil').src = datosUsuario.foto;
    }

    if(sessionStorage.getItem('tipoUsuario') === 'admin'){
    document.getElementById('seccion-admin').style.display = 'block';
}

}

}else{

    document.body.style.overflow = 'hidden';

}
// ==========================
// ABRIR MODAL REGISTRO
// ==========================

registrarse.addEventListener('click', () => {

    modalRegistro.classList.add('active');

});

// ==========================
// CERRAR MODAL REGISTRO
// ==========================

cerrarRegistro.addEventListener('click', () => {

    modalRegistro.classList.remove('active');

});

// ==========================
// CREAR CUENTA
// ==========================

crearCuenta.addEventListener('click', () => {

    const nombre = document.getElementById('reg-nombre').value.trim();

    const apellido = document.getElementById('reg-apellido').value.trim();

    const usuario = document.getElementById('reg-usuario').value.trim();

    const celular = document.getElementById('reg-celular').value.trim();

    const password = document.getElementById('reg-password').value.trim();

    // VALIDAR CAMPOS
    if(!nombre || !apellido || !usuario || !celular || !password){

        alert("Completa todos los campos");

        return;
    }

    // OBTENER USUARIOS
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    // VALIDAR SI YA EXISTE
    const existe = usuarios.find(u => u.usuario === usuario);

    if(existe){

        alert("Ese usuario ya existe");

        return;
    }

    // GUARDAR NUEVO USUARIO
    usuarios.push({

        nombre,
        apellido,
        usuario,
        celular,
        password

    });

    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    alert("Cuenta creada correctamente");

    // LIMPIAR INPUTS
    document.getElementById('reg-nombre').value = "";

    document.getElementById('reg-apellido').value = "";

    document.getElementById('reg-usuario').value = "";

    document.getElementById('reg-celular').value = "";

    document.getElementById('reg-password').value = "";

    // CERRAR MODAL
    modalRegistro.classList.remove('active');

});

// ==========================
// LOGIN
// ==========================

ingresar.addEventListener('click', () => {

    const usuario = usuarioInput.value.trim();
    const password = passwordInput.value.trim();

    // ==========================
    // LOGIN ADMIN
    // ==========================

    if(
        usuario === admin.usuario &&
        password === admin.password
    ){

        sessionStorage.setItem('logueado', 'true');
        sessionStorage.setItem('tipoUsuario', 'admin');
        sessionStorage.setItem('usuarioActual', usuario);

        pantallaLogin.classList.add('oculto-login');

        document.getElementById('cerrar-sesion')
    .classList.add('mostrar');

        document.body.style.overflow = 'auto';

        nombreMenu.textContent = "Admin";

        perfilNombre.textContent = "Administrador";

        perfilUsuario.textContent = "@admin";

        perfilCelular.textContent = "Sistema";

        document.getElementById('seccion-admin').style.display = 'block';

        alert("Bienvenido administrador");

        return;
    }

    // ==========================
    // LOGIN CLIENTES
    // ==========================

    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    const usuarioValido = usuarios.find(u =>
        u.usuario === usuario &&
        u.password === password
    );

    if(usuarioValido){

        sessionStorage.setItem('logueado', 'true');
        sessionStorage.setItem('tipoUsuario', 'cliente');
        sessionStorage.setItem('usuarioActual', usuario);

        pantallaLogin.classList.add('oculto-login');

        document.getElementById('cerrar-sesion')
.classList.add('mostrar');

        document.body.style.overflow = 'auto';

        perfilNombre.textContent =
        usuarioValido.nombre + " " + usuarioValido.apellido;

        nombreMenu.textContent =
        usuarioValido.nombre;

perfilUsuario.textContent =
"@" + usuarioValido.usuario;

perfilCelular.textContent =
usuarioValido.celular;

if(usuarioValido.foto){
            document.getElementById('foto-perfil').src = usuarioValido.foto;
        }

        alert("Bienvenido " + usuario);

    }else{

        alert("Usuario o contraseña incorrectos");

    }

});

// ==========================
// CERRAR SESIÓN
// ==========================

const cerrarSesion = document.getElementById('cerrar-sesion');
cerrarSesion.addEventListener('click', () => {
   sessionStorage.removeItem('logueado');
   sessionStorage.removeItem('tipoUsuario');
   sessionStorage.removeItem('usuarioActual');
   window.scrollTo(0, 0);
   location.reload();
});

document.getElementById('ver-foto-grande').addEventListener('click', () => {
  const src = document.getElementById('foto-perfil').src;
  document.getElementById('foto-grande').src = src;
  document.getElementById('visor-foto').style.display = 'flex';
});

// ========================= MODAL PERFIL =========================
abrirPerfil.addEventListener('click', () => {
  document.getElementById('modal-carrito').classList.remove('active');
  modalPerfil.classList.add('active');
  mostrarVistaPrincipal();
});

cerrarPerfil.addEventListener('click', () => {
  modalPerfil.classList.remove('active');
});

function mostrarVistaPrincipal() {
  document.getElementById('perfil-main').style.display = 'block';
  document.querySelectorAll('.panel-sub').forEach(s => s.classList.remove('active'));
}

// Navegación a subpaneles
document.getElementById('ir-usuario').addEventListener('click', () => abrirSub('usuario'));
document.getElementById('ir-password').addEventListener('click', () => abrirSub('password'));
document.getElementById('ir-foto').addEventListener('click', () => abrirSub('foto'));
document.getElementById('ir-usuarios-admin').addEventListener('click', () => {
    abrirSub('usuarios');
    cargarUsuariosAdmin();
});

function abrirSub(id) {
  document.getElementById('perfil-main').style.display = 'none';
  document.querySelectorAll('.panel-sub').forEach(s => s.classList.remove('active'));
  document.getElementById('perfil-sub-' + id).classList.add('active');
}

document.querySelectorAll('[data-back]').forEach(btn => {
  btn.addEventListener('click', mostrarVistaPrincipal);
});

// Guardar usuario
document.getElementById('guardar-usuario').addEventListener('click', () => {
  const usuarioActual = sessionStorage.getItem('usuarioActual');
  let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  const index = usuarios.findIndex(u => u.usuario === usuarioActual);
  if (index === -1) return;
  const nuevo = document.getElementById('editar-usuario').value.trim();
  if (!nuevo) { alert('Escribe un nuevo usuario'); return; }
  usuarios[index].usuario = nuevo;
  sessionStorage.setItem('usuarioActual', nuevo);
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  alert('Usuario actualizado');
  location.reload();
});

// Guardar contraseña
document.getElementById('guardar-password').addEventListener('click', () => {
  const usuarioActual = sessionStorage.getItem('usuarioActual');
  let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  const index = usuarios.findIndex(u => u.usuario === usuarioActual);
  if (index === -1) return;
  const actual   = document.getElementById('password-actual').value.trim();
  const nueva    = document.getElementById('editar-password').value.trim();
  const confirma = document.getElementById('confirmar-password').value.trim();
  if (usuarios[index].password !== actual) { alert('La contraseña actual no es correcta'); return; }
  if (!nueva) { alert('Escribe una nueva contraseña'); return; }
  if (nueva !== confirma) { alert('Las contraseñas no coinciden'); return; }
  usuarios[index].password = nueva;
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  alert('Contraseña actualizada');
  mostrarVistaPrincipal();
});

// Guardar foto
let cropperInstance = null;

document.getElementById('input-foto-sub').addEventListener('change', function() {
  const archivo = this.files[0];
  if (!archivo) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const contenedor = document.getElementById('cropper-contenedor');
    const imgEl = document.getElementById('imagen-cropper');

    contenedor.style.display = 'block';
    imgEl.src = e.target.result;

    if (cropperInstance) {
      cropperInstance.destroy();
    }

   cropperInstance = new Cropper(imgEl, {
      aspectRatio: 1,
      viewMode: 0,
      dragMode: 'move',
      autoCropArea: 0.8,
      cropBoxMovable: true,
      cropBoxResizable: true,
      toggleDragModeOnDblclick: false,
      preview: '',
    });
  };
  reader.readAsDataURL(archivo);
});

document.getElementById('guardar-foto').addEventListener('click', () => {
  const usuarioActual = sessionStorage.getItem('usuarioActual');
  let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  const index = usuarios.findIndex(u => u.usuario === usuarioActual);
  if (index === -1) { alert('No se encontró el usuario'); return; }

  if (!cropperInstance) {
    alert('Selecciona una imagen primero');
    return;
  }

  const canvas = cropperInstance.getCroppedCanvas({ width: 500, height: 500 });
  const fotoComprimida = canvas.toDataURL('image/jpeg', 1.0);

  usuarios[index].foto = fotoComprimida;
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  document.getElementById('foto-perfil').src = fotoComprimida;

  cropperInstance.destroy();
  cropperInstance = null;
  document.getElementById('cropper-contenedor').style.display = 'none';

  alert('✅ Foto actualizada correctamente');
});

// Navegación a pedidos
document.getElementById('ir-pedidos').addEventListener('click', () => {
    // Asegurarse que el modal perfil esté abierto
    modalPerfil.classList.add('active');
    abrirSub('pedidos');
    cargarPedidosPerfil();
});

function cargarPedidosPerfil() {
    const usuarioActual = sessionStorage.getItem('usuarioActual');
    const clavePedidos = `pedidos_${usuarioActual}`;
    let pedidos = JSON.parse(localStorage.getItem(clavePedidos)) || [];
    const contenedor = document.getElementById('lista-pedidos-perfil');

    if(pedidos.length === 0){
        contenedor.innerHTML = `
            <div style="text-align:center; padding:30px 0; color:rgba(255,255,255,0.3);">
                <div style="font-size:40px; margin-bottom:12px;">🛒</div>
                <p style="font-size:14px;">Aún no tienes pedidos</p>
            </div>
        `;
        return;
    }

    // Mostrar del más reciente al más antiguo
    const pedidosInvertidos = [...pedidos].reverse();

    contenedor.innerHTML = pedidosInvertidos.map((pedido, i) => `
        <div style="
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.08);
            border-radius: 14px;
            padding: 16px;
            margin-bottom: 12px;
        ">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span style="font-size:13px; font-weight:600; color:white;">Orden #${pedido.numeroOrden}</span>
                <span style="font-size:11px; color:rgba(255,255,255,0.35);">${pedido.fecha}</span>
            </div>
            <p style="font-size:12px; color:rgba(255,255,255,0.4); white-space:pre-line; margin-bottom:10px;">${pedido.productos}</p>
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:14px; font-weight:600; color:#00c3ff;">Total: $${pedido.total}</span>
                <button onclick="reDescargarPedido(${JSON.stringify(pedido).replace(/"/g, '&quot;')})" style="
                    padding: 7px 14px;
                    border: none;
                    border-radius: 10px;
                    background: linear-gradient(135deg, #6c63ff, #00c3ff);
                    color: white;
                    font-size: 12px;
                    font-weight: 600;
                    cursor: pointer;
               ">⬇ Descargar PDF</button>
                    <button onclick="eliminarPedido(${pedido.numeroOrden})" style="
                        width:34px; height:34px;
                        border-radius:10px;
                        background:rgba(255,77,109,0.15);
                        border:1px solid rgba(255,77,109,0.3);
                        color:#ff4d6d; font-size:16px;
                        cursor:pointer;
                    ">🗑</button>
                </div>
            </div>
        </div>
    `).join('');
}

function reDescargarPedido(pedido) {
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
    doc.text(`Orden #${pedido.numeroOrden}`, 20, 54);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`Fecha: ${pedido.fecha}`, 20, 62);

    doc.setDrawColor(220, 220, 220);
    doc.line(20, 70, 190, 70);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text("Productos:", 20, 82);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);

    const lineas = pedido.productos.split('\n').filter(l => l.trim() !== '');
    lineas.forEach((linea, i) => {
        doc.text(linea, 20, 92 + (i * 9));
    });

    const yTotal = 92 + (lineas.length * 9) + 12;
    doc.setDrawColor(220, 220, 220);
    doc.line(20, yTotal - 5, 190, yTotal - 5);
    doc.setFontSize(15);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(108, 99, 255);
    doc.text(`TOTAL: $${pedido.total}`, 20, yTotal + 6);

    doc.setTextColor(160, 160, 160);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text("Gracias por tu compra — Estelar", 20, 280);

    doc.save(`orden_estelar_${pedido.numeroOrden}.pdf`);
}

function eliminarPedido(numeroOrden) {
    if(!confirm('¿Eliminar esta orden?')) return;
    const usuarioActual = sessionStorage.getItem('usuarioActual');
    const clavePedidos = `pedidos_${usuarioActual}`;
    let pedidos = JSON.parse(localStorage.getItem(clavePedidos)) || [];
    pedidos = pedidos.filter(p => p.numeroOrden !== numeroOrden);
    localStorage.setItem(clavePedidos, JSON.stringify(pedidos));
    cargarPedidosPerfil();
}

function cargarUsuariosAdmin() {
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const contenedor = document.getElementById('lista-usuarios-admin');

    if(usuarios.length === 0){
        contenedor.innerHTML = `
            <div style="text-align:center; padding:30px 0; color:rgba(255,255,255,0.3);">
                <div style="font-size:40px; margin-bottom:12px;">👥</div>
                <p style="font-size:14px;">No hay usuarios registrados</p>
            </div>
        `;
        return;
    }

    contenedor.innerHTML = usuarios.map((u, i) => `
        <div style="
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.08);
            border-radius: 14px;
            padding: 16px;
            margin-bottom: 12px;
            display:flex;
            justify-content:space-between;
            align-items:center;
        ">
            <div>
                <p style="font-size:14px; font-weight:600; color:white; margin:0 0 4px;">
                    ${u.nombre} ${u.apellido}
                </p>
                <p style="font-size:12px; color:rgba(255,255,255,0.4); margin:0;">
                    @${u.usuario} · ${u.celular}
                </p>
            </div>
            <button onclick="eliminarUsuario('${u.usuario}')" style="
                width:34px; height:34px;
                border-radius:10px;
                background:rgba(255,77,109,0.15);
                border:1px solid rgba(255,77,109,0.3);
                color:#ff4d6d; font-size:16px;
                cursor:pointer;
            ">🗑</button>
        </div>
    `).join('');
}

function eliminarUsuario(usuario) {
    if(!confirm(`¿Eliminar la cuenta de @${usuario}?`)) return;
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    usuarios = usuarios.filter(u => u.usuario !== usuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    // Eliminar también su carrito y pedidos
    localStorage.removeItem(`carrito_${usuario}`);
    localStorage.removeItem(`pedidos_${usuario}`);

    cargarUsuariosAdmin();
}