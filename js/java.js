const botonMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('nav');
const itemsConSubmenu = document.querySelectorAll('.tiene-submenu');

/* hace que se habra y cierre el submenu*/
botonMenu.addEventListener('click',()=>{
    menu.classList.toggle('abierto');
});
//al tocar una opcion con submenuen el cel se abre su submenu
itemsConSubmenu.forEach((item)=>{
    const enlaceTitulo=item.querySelector('a');
    enlaceTitulo.addEventListener('click',(evento)=>{
        if(window.innerWidth <=768){
            evento.preventDefault(); //evita que al presionar te dirija ahi
            item.classList.toggle('abierto');
        }
    });
});
// al tocar cualquier otra opcion se cierra automaticamente el menu
menu.querySelectorAll('a').forEach((enlace)=>{
    enlace.addEventListener('click',()=>{
        const esTituloDeSubmenu=enlace.parentElement.classList.contains('tiene-submenu');
        if(!esTituloDeSubmenu){
            menu.classList.remove('abierto');
            itemsConSubmenu.forEach((item)=> item.classList.remove('abierto'));
        }
    });
});