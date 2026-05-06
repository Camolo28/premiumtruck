document.addEventListener('DOMContentLoaded', function() {
    console.log('servicios.js cargado correctamente');

    const filtroServicio = document.getElementById('filtroServicio');
    const tablaServicios = document.getElementById('tablaServicios');

    if (filtroServicio && tablaServicios) {
        filtroServicio.addEventListener('change', function() {
            const categoria = this.value.toLowerCase();
            const filas = tablaServicios.querySelectorAll('tbody tr');

            filas.forEach(fila => {
                const categoriaFila = fila.getAttribute('data-categoria');
                if (categoria === 'todos' || categoriaFila === categoria) {
                    fila.style.display = '';
                } else {
                    fila.style.display = 'none';
                }
            });
        });
    }

    const btnDetalles = document.querySelectorAll('[id^="btnDetalle"]');

    btnDetalles.forEach(btn => {
        btn.addEventListener('click', function() {
            const idServicio = this.id.replace('btnDetalle', '');
            const detalleServicio = document.getElementById(`detalle${idServicio}`);

            if (detalleServicio) {
                if (detalleServicio.style.display === 'none' || detalleServicio.style.display === '') {
                    detalleServicio.style.display = 'block';
                    this.textContent = 'Ocultar detalles';
                } else {
                    detalleServicio.style.display = 'none';
                    this.textContent = 'Ver detalles';
                }
            }
        });
    });

    const cantidadServicio = document.getElementById('cantidadServicio');
    const precioUnitario = document.getElementById('precioUnitario');
    const totalServicio = document.getElementById('totalServicio');
    const btnCalcular = document.getElementById('btnCalcular');

    if (btnCalcular && cantidadServicio && precioUnitario && totalServicio) {
        btnCalcular.addEventListener('click', function() {
            const cantidad = parseFloat(cantidadServicio.value) || 0;
            const precio = parseFloat(precioUnitario.value) || 0;
            const total = cantidad * precio;
            totalServicio.textContent = `Total: $${total.toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} COP`;
        });
    }

    const itemsServicios = document.getElementsByClassName('list-group-item');

    if (itemsServicios.length > 0) {
        let contador = 0;

        for (let i = 0; i < itemsServicios.length; i++) {
            itemsServicios[i].style.fontWeight = '500';
            itemsServicios[i].style.cursor = 'pointer';

            if (i < 3) {
                itemsServicios[i].textContent = '🚛 ' + itemsServicios[i].textContent;
                contador++;
            } else {
                itemsServicios[i].textContent = '✓ ' + itemsServicios[i].textContent;
            }

            itemsServicios[i].addEventListener('click', function() {
                marcarServicioSeleccionado(this);
            });
        }

        console.log(`Tarea 3: Se modificaron ${itemsServicios.length} servicios. ${contador} con emoji de camión.`);
    } else {
        console.log('Tarea 3: No se encontraron elementos con clase list-group-item');
    }
});

function marcarServicioSeleccionado(elemento) {
    const todosItems = document.getElementsByClassName('list-group-item');
    for (let j = 0; j < todosItems.length; j++) {
        todosItems[j].style.backgroundColor = '';
        todosItems[j].style.transform = 'scale(1)';
    }

    elemento.style.backgroundColor = '#e7f3ff';
    elemento.style.transform = 'scale(1.02)';
    elemento.style.transition = 'all 0.2s ease';
}