document.addEventListener("DOMContentLoaded", (event) => {

    //Selecionar o capturar mis dos elemetos principales
    let mobile_btn = document.querySelector(".navbar__mobile-btn");
    let mobile_menu = document.querySelector(".menu-mobile");

    //Funcion mostrar y ocultar menu
    const showHiddenMenu = () => {
        let resetSubMenu = document.querySelectorAll(".menu-mobile__item");
        //let sub = reset[2].lastElementChild;
        resetSubMenu[1].lastElementChild.style.display = "none";
        resetSubMenu[2].lastElementChild.style.display = "none";
        resetSubMenu[3].lastElementChild.style.display = "none";
       // console.log(sub);
        let show = document.querySelector(".menu-mobile--show");
        if (show) {
            mobile_menu.classList.remove("menu-mobile--show");
        } else {
            mobile_menu.classList.add("menu-mobile--show");
        }
    }

    //Al dar click al boton del menu mostrar el menu de navegacion
    mobile_btn.addEventListener("click", showHiddenMenu);

    //Al redimencionar la pantalla ocultar el menu si es necesario
    window.addEventListener("resize", () => {
        let window_width = parseInt(document.body.clientWidth);
        if (window_width >= 999) {
            mobile_menu.classList.remove("menu-mobile--show");
        }
    });

    //Poder cerrar el menu con el boton X
    let btn_close = document.querySelector(".menu-mobile__close");
    btn_close.addEventListener("click", showHiddenMenu);

    //Desplegar submenus
    let menu_item = document.querySelectorAll(".menu-mobile__item");
    //console.log(menu_item);
    menu_item.forEach(item => {
        item.addEventListener("click", (event) => {
            //console.log(item.id);
            let submenu  = item.lastElementChild;
            /*       esto SE AUMNETOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO    */
            if (parseInt(item.id) === 1) {
                //menu_item[1].lastElementChild.style.display = "none";
                menu_item[2].lastElementChild.style.display = "none";
                menu_item[3].lastElementChild.style.display = "none";
            }
            if (parseInt(item.id) === 2) {
                //menu_item[1].lastElementChild.style.display = "none";
                menu_item[1].lastElementChild.style.display = "none";
                menu_item[3].lastElementChild.style.display = "none";
            }
            if (parseInt(item.id) === 3) {
                //menu_item[1].lastElementChild.style.display = "none";
                menu_item[1].lastElementChild.style.display = "none";
                menu_item[2].lastElementChild.style.display = "none";
            }
            /*       esto SE AUMNETOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO    */
            
            if (submenu.className === "menu-mobile__submenu-mobile") {
                if (submenu.style.display === "block") {
                    submenu.style.display = "none";
                } else {
                    submenu.style.display = "block";
                }
            } 

            // añadido para poner en estado inicio el menu responsive 
            window.addEventListener("resize", () => {
                let window_width = parseInt(document.body.clientWidth);
                if (window_width >= 999) {
                    submenu.style.display = "none";
                }
            });
        });
    });

});