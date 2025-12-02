document.addEventListener('DOMContentLoaded', function() {
    const carouselImages = document.querySelectorAll('.carousel img');
    let currentImageIndex = 0;
    const goTopBtn = document.querySelector('.go-top-btn');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    // --- 1. Funcionalidad del Carrusel ---
    function nextImage() {
        // Oculta la imagen actual
        carouselImages[currentImageIndex].classList.remove('active');

        // Calcula el índice de la siguiente imagen
        currentImageIndex = (currentImageIndex + 1) % carouselImages.length;

        // Muestra la nueva imagen
        carouselImages[currentImageIndex].classList.add('active');
    }

    // Inicia el carrusel para cambiar de imagen cada 4 segundos
    setInterval(nextImage, 4000);
    
    // Asegura que la primera imagen esté activa al cargar
    if (carouselImages.length > 0) {
        carouselImages[0].classList.add('active');
    }


    // --- 2. Control de Scroll y Resaltado de Sección Activa ---
    window.addEventListener('scroll', () => {
        // Controla la visibilidad del botón "Regresar al Inicio"
        if (window.scrollY > 300) {
            goTopBtn.classList.add('show');
        } else {
            goTopBtn.classList.remove('show');
        }

        // Resaltado de la sección activa
        let current = '';
        
        sections.forEach(section => {
            // Ajuste para compensar la barra de navegación pegajosa (sticky nav)
            const sectionTop = section.offsetTop - 70; 
            
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        // Aplica la clase 'active' al enlace correspondiente
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});