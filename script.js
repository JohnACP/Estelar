document.addEventListener("DOMContentLoaded", () => {

    const Opciones = document.querySelector('.Opciones');
    const menu = document.querySelector('.menu-navegacion');

    console.log("JS funcionando");
    console.log(Opciones);
    console.log(menu);

    Opciones.addEventListener('click', () => {
        menu.classList.toggle("spread")
    });

});

window.addEventListener('click', e=>{
    if(menu.classList.contains('spread') && e.target != menu &&  e.target != Opciones   ){


        menu.classList.toggle("spread")

    }
})