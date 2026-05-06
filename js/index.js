document.addEventListener('DOMContentLoaded', function() {
    console.log('index.js cargado correctamente');

    
    const btnBienvenida = document.getElementById('btnBienvenida');
    const mensajeBienvenida = document.getElementById('mensajeBienvenida');

    if (btnBienvenida && mensajeBienvenida) {
        btnBienvenida.addEventListener('click', function() {
            if (mensajeBienvenida.style.display === 'none' || mensajeBienvenida.style.display === '') {
                mensajeBienvenida.style.display = 'block';
                btnBienvenida.textContent = 'Ocultar mensaje';
            } else {
                mensajeBienvenida.style.display = 'none';
                btnBienvenida.textContent = 'Ver mensaje de bienvenida';
            }
        });
    }

   
    const headerPrincipal = document.getElementById('headerPrincipal');
    const btnColorHeader = document.getElementById('btnColorHeader');

    if (headerPrincipal && btnColorHeader) {
        const colores = ['#198754', '#dc3545', '#ffc107', '#6f42c1', '#003366'];
        let indiceColor = 0;

        btnColorHeader.addEventListener('click', function() {
            headerPrincipal.style.backgroundColor = colores[indiceColor];
            indiceColor = (indiceColor + 1) % colores.length;
        });
    }

    
    const btnContador = document.getElementById('btnContador');
    const contadorClicks = document.getElementById('contadorClicks');

    if (btnContador && contadorClicks) {
        let clicks = 0;
        btnContador.addEventListener('click', function() {
            clicks++;
            contadorClicks.textContent = `Clicks: ${clicks}`;
        });
    }

    
    const fechaActual = document.getElementById('fechaActual');
    if (fechaActual) {
        const hoy = new Date();
        const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        fechaActual.textContent = hoy.toLocaleDateString('es-ES', opciones);
    }
});

