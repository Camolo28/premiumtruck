document.addEventListener('DOMContentLoaded', function() {
    console.log('contacto.js cargado correctamente');

    const formContacto = document.getElementById('formContacto');
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const mensajeInput = document.getElementById('mensaje');
    const alertaForm = document.getElementById('alertaForm');
    const contadorMensaje = document.getElementById('contadorMensaje');
    const btnLimpiar = document.getElementById('btnLimpiar');
    const btnInfoExtra = document.getElementById('btnInfoExtra');
    const infoExtra = document.getElementById('infoExtra');

    if (formContacto) {
        formContacto.addEventListener('submit', function(e) {
            e.preventDefault();
            let valido = true;
            let mensajeError = '';

           
            if (nombreInput && nombreInput.value.trim() === '') {
                valido = false;
                mensajeError += 'El nombre es obligatorio.<br>';
                nombreInput.classList.add('is-invalid');
                nombreInput.classList.remove('is-valid');
            } else if (nombreInput) {
                nombreInput.classList.remove('is-invalid');
                nombreInput.classList.add('is-valid');
            }

          
            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput && !regexEmail.test(emailInput.value)) {
                valido = false;
                mensajeError += 'Ingrese un email válido.<br>';
                emailInput.classList.add('is-invalid');
                emailInput.classList.remove('is-valid');
            } else if (emailInput) {
                emailInput.classList.remove('is-invalid');
                emailInput.classList.add('is-valid');
            }

           
            if (mensajeInput && mensajeInput.value.trim().length < 10) {
                valido = false;
                mensajeError += 'El mensaje debe tener al menos 10 caracteres.<br>';
                mensajeInput.classList.add('is-invalid');
                mensajeInput.classList.remove('is-valid');
            } else if (mensajeInput) {
                mensajeInput.classList.remove('is-invalid');
                mensajeInput.classList.add('is-valid');
            }

           
            if (alertaForm) {
                if (valido) {
                    alertaForm.className = 'alert alert-success';
                    alertaForm.innerHTML = `¡Hola ${nombreInput.value.trim()}! Gracias por contactarnos. Revisaremos tu mensaje pronto.`;
                    alertaForm.style.display = 'block';
                    formContacto.reset();
                    document.querySelectorAll('.is-valid, .is-invalid').forEach(el => {
                        el.classList.remove('is-valid', 'is-invalid');
                    });
                    if (contadorMensaje) {
                        contadorMensaje.textContent = '0 caracteres';
                        contadorMensaje.style.color = '#dc3545';
                    }
                } else {
                    alertaForm.className = 'alert alert-danger';
                    alertaForm.innerHTML = mensajeError;
                    alertaForm.style.display = 'block';
                }
            }
        });
    }

    
    if (mensajeInput && contadorMensaje) {
        mensajeInput.addEventListener('input', function() {
            const longitud = this.value.length;
            contadorMensaje.textContent = `${longitud} caracteres`;

            if (longitud < 10) {
                contadorMensaje.style.color = '#dc3545';
            } else {
                contadorMensaje.style.color = '#198754';
            }
        });
    }


    if (btnLimpiar && formContacto) {
        btnLimpiar.addEventListener('click', function(e) {
            e.preventDefault();
            formContacto.reset();
            
            document.querySelectorAll('.is-valid, .is-invalid').forEach(el => {
                el.classList.remove('is-valid', 'is-invalid');
            });
            
            if (alertaForm) {
                alertaForm.style.display = 'none';
                alertaForm.innerHTML = '';
            }
            
            if (contadorMensaje) {
                contadorMensaje.textContent = '0 caracteres';
                contadorMensaje.style.color = '#dc3545';
            }
        });
    }

  
    if (btnInfoExtra && infoExtra) {
        btnInfoExtra.addEventListener('click', function() {
            if (infoExtra.style.display === 'none' || infoExtra.style.display === '') {
                infoExtra.style.display = 'block';
                this.textContent = 'Ocultar información';
            } else {
                infoExtra.style.display = 'none';
                this.textContent = 'Ver más información';
            }
        });
    }
});