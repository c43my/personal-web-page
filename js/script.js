//----- CARRUSEL DE HOBBIES -----//

let currentIndex = 0;
let autoPlayTimer;

function updateCarousel() {
    const track = document.querySelector('.carousel-track');
    const cards = document.querySelectorAll('.carousel-track .section-card');
    
    if (currentIndex >= cards.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = cards.length - 1;

    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function moveSlide(direction) {
    currentIndex += direction;
    updateCarousel();
    resetTimer();
}

function startTimer() {
    autoPlayTimer = setInterval(() => {
        moveSlide(1);
    }, 10000); // Cambia cada 10 segundos
}

function stopTimer() {
    clearInterval(autoPlayTimer);
}

function resetTimer() {
    stopTimer();
    startTimer();
}

startTimer();

//----- VALIDACIÓN DE FORMULARIO -----//

function validarCampoObligatorio(campo, errorElement, mensaje) {
    if (campo.value.trim() === '') {
        errorElement.style.display = 'block';
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.style.display = 'none';
        errorElement.textContent = '';
        return true;
    }
}

function validarLongitud(campo, errorElement, min, max, mensaje) {
    if (campo.value.length < min || campo.value.length > max) {
        errorElement.style.display = 'block';
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.style.display = 'none';
        errorElement.textContent = '';
        return true;
    }
}

function validarEmail(campo, errorElement,mensaje) {
    const EmailRegex = /^[a-zA-Z0-9._%+-]+@unicauca\.edu\.co$/;
    if (!EmailRegex.test(campo.value)) {
        errorElement.style.display = 'block';
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.style.display = 'none';
        errorElement.textContent = '';
        return true;
    }
}

function validarPrContact(PrContact, errorElement, mensaje) {
    let seleccionado = false;
    for (let i = 0; i < PrContact.length; i++) {
        if (PrContact[i].checked) {
            seleccionado = true;
            break;
        }
    }

    if (!seleccionado) {
        errorElement.style.display = 'block';
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.style.display = 'none';
        errorElement.textContent = '';
        return true;
    }
}

function validarCheckbox(campo, errorElement, mensaje) {
    if (!campo.checked) {
        errorElement.style.display = 'block';
        errorElement.textContent = mensaje;
        return false;
    }
    else {
        errorElement.style.display = 'none';
        errorElement.textContent = '';
        return true;
    }
}

function mostrarMensajeExito() {
    alert('¡Formulario enviado con éxito!');
}

// Función principal que valida todo el formulario
function validarFormulario() {

    const inputReasonContact = document.getElementById('reasonContact');
    const inputTelephone = document.getElementById('telephone');
    const inputNames = document.getElementById('names');
    const inputMensaje = document.getElementById('message');
    const inputEmail = document.getElementById('email');
    const inputPrContact = document.getElementsByName('prContact');
    const inputTerms = document.getElementById('terms');

    const labelErrorReasonContact=document.getElementById('errorReasonContact');
    const labelErrorTelephone=document.getElementById('errorTelephone');
    const labelErrorNames=document.getElementById('errorNames');
    const labelErrorMensaje=document.getElementById('errorMessage');
    const labelErrorEmail=document.getElementById('errorEmail');
    const labelErrorPrContact=document.getElementById('errorPrContact');
    const labelErrorTerms=document.getElementById('errorTerms');

    const ReasonContactValida=validarCampoObligatorio(inputReasonContact,labelErrorReasonContact,"Ell motivo de contacto es obligatorio.");
    const telephoneValido = validarCampoObligatorio(inputTelephone,labelErrorTelephone, 'El número de teléfono es obligatorio');
    const NamesValidos = validarLongitud(inputNames,labelErrorNames , 1, 30, 'El nombre debe tener entre 1 y 30 caracteres');
    const MessageValidos = validarLongitud(inputMensaje,labelErrorMensaje , 1, 150, 'El mensaje debe tener entre 1 y 150 caracteres');
    const EmailValido = validarEmail(inputEmail, labelErrorEmail,'El Email debe tener el dominio @unicauca.edu.co');
    const PrContactValido = validarPrContact(inputPrContact,labelErrorPrContact,'La preferencia de contacto es obligatoria');
    const TermsValido = validarCheckbox(inputTerms, labelErrorTerms, 'Debe aceptar los términos y condiciones para enviar el formulario.');

    // Si todas las validaciones son correctas, se devuelve true y se puede enviar el formulario al servidor
    if (ReasonContactValida && telephoneValido && NamesValidos && MessageValidos && EmailValido && PrContactValido && TermsValido) {
        mostrarMensajeExito(); 
        const formulario = document.getElementById('form-contact-us'); 
        formulario.scrollIntoView({ behavior: "smooth", block: "start" });  
        formulario.classList.add("was-validated");      
        setTimeout(() => {
            formulario.reset();
        }, 2000);
        return false; // Evita el envío del formulario
    } else {
        alert('Por favor, complete correctamente el formulario.');
        return false; // Bloquea el envío del formulario
    }
}

function validarCamposAlCambiarFoco()
{
    const inputReasonContact = document.getElementById('reasonContact');
    const inputTelephone = document.getElementById('telephone');
    const inputNames = document.getElementById('names');
    const inputMessage = document.getElementById('message');
    const inputEmail = document.getElementById('email');
    const inputPrContact = document.getElementsByName('prContact');
    const inputTerms = document.getElementById('terms');

    const labelErrorReasonContact=document.getElementById('errorReasonContact');
    const labelErrorTelephone=document.getElementById('errorTelephone');
    const labelErrorNames=document.getElementById('errorNames');
    const labelErrorMessage=document.getElementById('errorMessage');
    const labelErrorEmail=document.getElementById('errorEmail');
    const labelErrorPrContact=document.getElementById('errorPrContact');
    const labelErrorTerms=document.getElementById('errorTerms');

    inputReasonContact.addEventListener('blur',()=> validarCampoObligatorio(
        inputReasonContact,
        labelErrorReasonContact,
        "El motivo de contacto es obligatorio"));
        
    inputTelephone.addEventListener('blur', () => validarCampoObligatorio(inputTelephone, labelErrorTelephone, 'El número de teléfono es obligatorio.'));
    inputNames.addEventListener('blur', () => validarLongitud(inputNames, labelErrorNames, 1, 30, 'El nombre debe tener entre 1 y 30 caracteres.'));
    inputMessage.addEventListener('blur', () => validarLongitud(inputMessage, labelErrorMessage, 1, 150, 'El mensaje debe tener entre 1 y 150 caracteres.'));
    inputEmail.addEventListener('blur', () => validarEmail(inputEmail, labelErrorEmail,'El Email debe tener el dominio @unicauca.edu.co'));
    Array.from(inputPrContact).forEach(input => input.addEventListener('blur', () => validarPrContact(inputPrContact, labelErrorPrContact,'La preferencia de contacto es obligatoria.')));
    inputTerms.addEventListener('blur', () => validarCheckbox(inputTerms, labelErrorTerms, 'Debe aceptar los términos y condiciones para enviar el formulario.'));
}

document.addEventListener('DOMContentLoaded', validarCamposAlCambiarFoco);

