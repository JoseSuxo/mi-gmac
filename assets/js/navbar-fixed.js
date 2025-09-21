document.addEventListener("DOMContentLoaded", () => {
    let navbar = document.querySelector(".menu__navbar");
    window.addEventListener("scroll", () => {
        let scroll =window.scrollY;
        if (scroll > 120) {
            navbar.classList.add("menu__navbar--fixed");
        } else {
            navbar.classList.remove("menu__navbar--fixed");
        }
    });

        // 🎯 MEJORA: Scroll suave al hacer click en "Últimas Noticias"
    const bannerBtn = document.querySelector('.banner__btn');
    const newsSection = document.querySelector('.layout__news');
    
    if (bannerBtn && newsSection) {
        bannerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // 🎯 MEJORA: Calcular posición con offset para navbar fijo
            const navbarHeight = document.querySelector('.menu__navbar--fixed') ? 80 : 0;
            const targetPosition = newsSection.offsetTop - navbarHeight;
            
            // 🎯 MEJORA: Scroll suave con animación personalizada
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // 🎯 MEJORA: Efecto visual en la sección de destino
            newsSection.style.transform = 'scale(1.02)';
            newsSection.style.transition = 'transform 0.3s ease';
            
            setTimeout(() => {
                newsSection.style.transform = 'scale(1)';
            }, 300);
        });
    }
});