document.addEventListener('DOMContentLoaded', function() {
    console.log('common.js cargado correctamente');

    const navLinks = document.querySelectorAll('#navPrincipal a');
    const paginaActual = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === paginaActual) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });

    const btnVolverArriba = document.getElementById('btnVolverArriba');

    if (btnVolverArriba) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                btnVolverArriba.style.display = 'block';
            } else {
                btnVolverArriba.style.display = 'none';
            }
        });

        btnVolverArriba.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
   
    const anioFooter = document.getElementById('anioFooter');
    if (anioFooter) {
        anioFooter.textContent = new Date().getFullYear();
    }

    const btnModoOscuro = document.getElementById('btnModoOscuro');
    const body = document.getElementById('bodyPrincipal');

    if (btnModoOscuro && body) {
        const actualizarBoton = () => {
            if (body.classList.contains('modo-oscuro')) {
                btnModoOscuro.innerHTML = '☀️';
                btnModoOscuro.setAttribute('title', 'Cambiar a modo claro');
            } else {
                btnModoOscuro.innerHTML = '🌙';
                btnModoOscuro.setAttribute('title', 'Cambiar a modo oscuro');
            }
        };

        btnModoOscuro.addEventListener('click', function() {
            body.classList.toggle('modo-oscuro');
            if (body.classList.contains('modo-oscuro')) {
                localStorage.setItem('modoOscuro', 'true');
            } else {
                localStorage.setItem('modoOscuro', 'false');
            }
            actualizarBoton();
        });

        if (localStorage.getItem('modoOscuro') === 'true') {
            body.classList.add('modo-oscuro');
        }
        actualizarBoton();
    }
});