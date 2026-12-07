const botonMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('nav');
const itemConSubmenu = document.querySelector('.tiene-submenu');
const enlaceSubmenu = itemConSubmenu.querySelector('a');
/*esto hace que se habra y cierre el menu hamburguesa*/
botonMenu.addEventListener('click',()=>{
    menu.classList.toggle('abierto');
});
// al tocar la op de entradas en el cel se abre el submenu
enlaceSubmenu.addEventListener('click',(evento)=>{
if(window.innerWidth<=768){
    evento.preventDefault(); //evita que el presionar entradas te rediriga ahi
    itemConSubmenu.classList.toggle('abierto');
}
});
//al tocar cualquier op se cierra automaticamente el menu
menu.querySelectorAll('a').forEach((enlace)=>{
    enlace.addEventListener('click',()=>{
        if(enlace!==enlaceSubmenu){
            menu.classList.remove('abierto');
            itemConSubmenu.classList.remove('abierto');
        }
    });
});
