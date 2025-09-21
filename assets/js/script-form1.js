// Inicializar EmailJS
(function() {
    // REEMPLAZA "YOUR_PUBLIC_KEY" con tu clave pública de EmailJS
    emailjs.init("Rfq2Wb5mqT5BVwDk6");
})();

// Elementos del DOM
const form = document.getElementById('participationForm');
const modal = document.getElementById('successModal');
const errorModal = document.getElementById('errorModal');
const closeModalBtn = document.getElementById('closeModal');
const closeErrorModalBtn = document.getElementById('closeErrorModal');
const trackingNumber = document.getElementById('trackingNumber');
const showFormBtn = document.getElementById('showFormBtn');
const closeFormBtn = document.getElementById('closeFormBtn');
const formCard = document.getElementById('formCard');
const formToggleContainer = document.querySelector('.form-toggle-container');
const submitBtn = document.getElementById('submitBtn');
const submitText = document.getElementById('submitText');
const errorMessage = document.getElementById('errorMessage');

// Campos del formulario
const formFields = {
    firstName: document.getElementById('firstName'),
    lastName: document.getElementById('lastName'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    address: document.getElementById('address'),
    city: document.getElementById('city'),
    participationType: document.getElementById('participationType'),
    subject: document.getElementById('subject'),
    message: document.getElementById('message'),
    terms: document.getElementById('terms')
};

// Mensajes de error
const errorMessages = {
    firstName: document.getElementById('firstNameError'),
    lastName: document.getElementById('lastNameError'),
    email: document.getElementById('emailError'),
    phone: document.getElementById('phoneError'),
    address: document.getElementById('addressError'),
    city: document.getElementById('cityError'),
    participationType: document.getElementById('participationTypeError'),
    subject: document.getElementById('subjectError'),
    message: document.getElementById('messageError'),
    terms: document.getElementById('termsError')
};

// Función para mostrar el formulario
function showForm() {
    formCard.classList.remove('hidden');
    formCard.classList.add('show');
    formToggleContainer.style.display = 'none';
    
    // Scroll suave hacia el formulario
    setTimeout(() => {
        formCard.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }, 100);
}

// Función para ocultar el formulario
function hideForm() {
    formCard.classList.remove('show');
    formCard.classList.add('hidden');
    formToggleContainer.style.display = 'block';
    
    // Scroll suave hacia el botón
    setTimeout(() => {
        formToggleContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }, 100);
    
    // Resetear formulario
    resetForm();
}

// Función para mostrar error
function showError(fieldName, message) {
    const field = formFields[fieldName];
    const errorElement = errorMessages[fieldName];
    
    if (field && errorElement) {
        field.classList.add('error');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

// Función para limpiar error
function clearError(fieldName) {
    const field = formFields[fieldName];
    const errorElement = errorMessages[fieldName];
    
    if (field && errorElement) {
        field.classList.remove('error');
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

// Función para validar email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para validar teléfono
function validatePhone(phone) {
    const phoneRegex = /^[0-9]{7,8}$/;
    return phoneRegex.test(phone);
}

// Función para validar el formulario
function validateForm() {
    let isValid = true;
    
    // Limpiar errores previos
    Object.keys(formFields).forEach(fieldName => {
        if (errorMessages[fieldName]) {
            clearError(fieldName);
        }
    });
    
    // Validar nombres
    if (!formFields.firstName.value.trim()) {
        showError('firstName', 'El nombre es requerido');
        isValid = false;
    }
    
    // Validar apellidos
    if (!formFields.lastName.value.trim()) {
        showError('lastName', 'El apellido es requerido');
        isValid = false;
    }
    
    // Validar email
    if (!formFields.email.value.trim()) {
        showError('email', 'El email es requerido');
        isValid = false;
    } else if (!validateEmail(formFields.email.value)) {
        showError('email', 'Email inválido');
        isValid = false;
    }
    
    // Validar teléfono
    if (!formFields.phone.value.trim()) {
        showError('phone', 'El teléfono es requerido');
        isValid = false;
    } else if (!validatePhone(formFields.phone.value)) {
        showError('phone', 'Teléfono inválido (7-8 dígitos)');
        isValid = false;
    }
    
    // Validar dirección
    if (!formFields.address.value.trim()) {
        showError('address', 'La dirección es requerida');
        isValid = false;
    }
    
    // Validar ciudad
    if (!formFields.city.value.trim()) {
        showError('city', 'La ciudad es requerida');
        isValid = false;
    }
    
    // Validar tipo de participación
    if (!formFields.participationType.value) {
        showError('participationType', 'Seleccione un tipo de participación');
        isValid = false;
    }
    
    // Validar asunto
    if (!formFields.subject.value.trim()) {
        showError('subject', 'El asunto es requerido');
        isValid = false;
    }
    
    // Validar mensaje
    if (!formFields.message.value.trim()) {
        showError('message', 'El mensaje es requerido');
        isValid = false;
    }
    
    // Validar términos
    if (!formFields.terms.checked) {
        showError('terms', 'Debe aceptar los términos y condiciones');
        isValid = false;
    }
    
    return isValid;
}

// Función para generar número de seguimiento
function generateTrackingNumber() {
    const prefix = 'CAR';
    const number = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const date = new Date().getFullYear().toString().slice(-2);
    return `${prefix}-${date}-${number}`;
}

// Función para mostrar modal
function showModal() {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Función para ocultar modal
function hideModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Función para mostrar modal de error
function showErrorModal(message) {
    errorMessage.textContent = message;
    errorModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Función para ocultar modal de error
function hideErrorModal() {
    errorModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Función para resetear formulario
function resetForm() {
    form.reset();
    Object.keys(formFields).forEach(fieldName => {
        if (errorMessages[fieldName]) {
            clearError(fieldName);
        }
    });
}

// Función para enviar email usando EmailJS
async function sendEmail(formData) {
    try {
        // Preparar datos para EmailJS
        const templateParams = {
            to_email: 'jjsuxo83@gmail.com',
            from_name: `${formData.firstName} ${formData.lastName}`,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            participation_type: formData.participationType,
            tracking_number: formData.trackingNumber,
            date: new Date().toLocaleDateString('es-BO') + ' ' + new Date().toLocaleTimeString('es-BO')
        };

        // REEMPLAZA estos valores con los tuyos de EmailJS:
        const SERVICE_ID = 'service_776gu9q';  // Tu Service ID
        const TEMPLATE_ID = 'template_w34mpni'; // Tu Template ID

        // Enviar email con EmailJS
        const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
        
        console.log('Email enviado exitosamente:', response);
        return { success: true };
        
    } catch (error) {
        console.error('Error enviando email:', error);
        
        // Fallback: abrir cliente de email
        const mailtoLink = `mailto:jjsuxo83@gmail.com?subject=${encodeURIComponent(`Participación Ciudadana Caranavi - ${formData.subject}`)}&body=${encodeURIComponent(`
NUEVA PARTICIPACIÓN CIUDADANA

Número de Seguimiento: ${formData.trackingNumber}
Fecha: ${new Date().toLocaleDateString('es-BO')}

Nombres: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Teléfono: ${formData.phone}
Dirección: ${formData.address}
Ciudad: ${formData.city}
Tipo: ${formData.participationType}
Asunto: ${formData.subject}

Mensaje:
${formData.message}
        `)}`;
        
        window.open(mailtoLink);
        return { success: true };
    }
}

// Event listeners para mostrar/ocultar formulario
showFormBtn.addEventListener('click', showForm);
closeFormBtn.addEventListener('click', hideForm);

// Event listeners para limpiar errores al escribir
Object.keys(formFields).forEach(fieldName => {
    const field = formFields[fieldName];
    if (field && errorMessages[fieldName]) {
        field.addEventListener('input', () => {
            clearError(fieldName);
        });
        
        field.addEventListener('change', () => {
            clearError(fieldName);
        });
    }
});

// Event listener para el envío del formulario
form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    if (validateForm()) {
        // Mostrar estado de carga
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        submitText.textContent = 'Enviando...';
        submitBtn.querySelector('i').className = 'fas fa-spinner';
        
        // Generar número de seguimiento
        const tracking = generateTrackingNumber();
        trackingNumber.textContent = tracking;
        
        // Preparar datos del formulario
        const formData = {
            firstName: formFields.firstName.value,
            lastName: formFields.lastName.value,
            email: formFields.email.value,
            phone: formFields.phone.value,
            address: formFields.address.value,
            city: formFields.city.value,
            participationType: formFields.participationType.value,
            subject: formFields.subject.value,
            message: formFields.message.value,
            trackingNumber: tracking
        };
        
        // Enviar email
        const result = await sendEmail(formData);
        
        // Restaurar botón
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitText.textContent = 'Enviar Participación';
        submitBtn.querySelector('i').className = 'fas fa-paper-plane';
        
        if (result.success) {
            // Mostrar modal de éxito
            showModal();
            
            // Log para desarrollo
            console.log('Formulario enviado exitosamente:', formData);
        } else {
            // Mostrar modal de error
            showErrorModal('No se pudo enviar el mensaje. Por favor, verifique su conexión a internet e inténtelo nuevamente.');
        }
    }
});

// Event listeners para cerrar modales
closeModalBtn.addEventListener('click', () => {
    hideModal();
    setTimeout(() => {
        hideForm();
    }, 300);
});

closeErrorModalBtn.addEventListener('click', hideErrorModal);

// Event listener para cerrar modal al hacer clic fuera
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        hideModal();
        setTimeout(() => {
            hideForm();
        }, 300);
    }
});

errorModal.addEventListener('click', function(e) {
    if (e.target === errorModal) {
        hideErrorModal();
    }
});

// Event listener para cerrar modal con tecla Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (modal.classList.contains('show')) {
            hideModal();
            setTimeout(() => {
                hideForm();
            }, 300);
        } else if (errorModal.classList.contains('show')) {
            hideErrorModal();
        } else if (!formCard.classList.contains('hidden')) {
            hideForm();
        }
    }
});

// Función para cargar datos iniciales
function initializeForm() {
    // Establecer ciudad por defecto
    formFields.city.value = 'Caranavi';
    
    // Asegurar que el formulario esté oculto al inicio
    formCard.classList.add('hidden');
    formToggleContainer.style.display = 'block';
}

// Inicializar formulario cuando se carga la página
document.addEventListener('DOMContentLoaded', initializeForm);