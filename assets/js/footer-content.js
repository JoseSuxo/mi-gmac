// Contenido para las páginas del footer
const footerPagesContent = {
    'politica-privacidad': {
        title: 'Política de Privacidad',
        icon: 'fas fa-shield-alt',
        content: `
            <div class="legal-content">
                <h3>1. Información que Recopilamos</h3>
                <p>El Gobierno Autónomo Municipal de caranavi recopila información cuando usted:</p>
                <ul>
                    <li>Visita nuestro sitio web de la Gaceta Municipal</li>
                    <li>Descarga documentos oficiales</li>
                    <li>Utiliza nuestros servicios de búsqueda</li>
                    <li>Se suscribe a notificaciones</li>
                </ul>

                <h3>2. Uso de la Información</h3>
                <p>Utilizamos su información para:</p>
                <ul>
                    <li>Proporcionar acceso a documentos públicos</li>
                    <li>Mejorar nuestros servicios digitales</li>
                    <li>Enviar notificaciones sobre nuevas publicaciones</li>
                    <li>Cumplir con obligaciones legales de transparencia</li>
                </ul>

                <h3>3. Protección de Datos</h3>
                <p>Nos comprometemos a proteger su información personal mediante:</p>
                <ul>
                    <li>Medidas de seguridad técnicas y organizativas</li>
                    <li>Acceso restringido a datos personales</li>
                    <li>Cumplimiento de la normativa boliviana de protección de datos</li>
                </ul>

                <h3>4. Derechos del Usuario</h3>
                <p>Usted tiene derecho a:</p>
                <ul>
                    <li>Acceder a su información personal</li>
                    <li>Rectificar datos incorrectos</li>
                    <li>Solicitar la eliminación de sus datos</li>
                    <li>Oponerse al procesamiento de sus datos</li>
                </ul>

                <h3>5. Cookies y Tecnologías Similares</h3>
                <p>Utilizamos cookies para mejorar su experiencia de navegación y analizar el uso del sitio web.</p>

                <h3>6. Contacto</h3>
                <p>Para consultas sobre privacidad, contacte a:</p>
                <p><strong>Email:</strong> privacidad@caranavi.bo<br>
                <strong>Teléfono:</strong> +591 4 4258000<br>
                <strong>Dirección:</strong> Plaza 14 de Septiembre, caranavi</p>

                <p class="last-updated">Última actualización: Julio 2025</p>
            </div>
        `
    },

    'terminos-uso': {
        title: 'Términos de Uso',
        icon: 'fas fa-file-contract',
        content: `
            <div class="legal-content">
                <h3>1. Aceptación de los Términos</h3>
                <p>Al acceder y utilizar la Gaceta Municipal digital del Gobierno Autónomo Municipal de caranavi, usted acepta cumplir con estos términos de uso.</p>

                <h3>2. Uso Permitido</h3>
                <p>Este sitio web está destinado para:</p>
                <ul>
                    <li>Consulta de documentos oficiales públicos</li>
                    <li>Descarga de normativas municipales</li>
                    <li>Acceso a información de transparencia</li>
                    <li>Uso educativo y de investigación</li>
                </ul>

                <h3>3. Restricciones de Uso</h3>
                <p>Está prohibido:</p>
                <ul>
                    <li>Usar el sitio para actividades ilegales</li>
                    <li>Intentar acceder a sistemas no autorizados</li>
                    <li>Distribuir malware o contenido dañino</li>
                    <li>Realizar ingeniería inversa del sitio</li>
                    <li>Sobrecargar los servidores con solicitudes excesivas</li>
                </ul>

                <h3>4. Propiedad Intelectual</h3>
                <p>Los documentos oficiales son de dominio público. El diseño y código del sitio web están protegidos por derechos de autor del Gobierno Municipal.</p>

                <h3>5. Disponibilidad del Servicio</h3>
                <p>Nos esforzamos por mantener el sitio disponible 24/7, pero no garantizamos disponibilidad continua debido a mantenimiento o circunstancias imprevistas.</p>

                <h3>6. Limitación de Responsabilidad</h3>
                <p>El Gobierno Municipal no se hace responsable por:</p>
                <ul>
                    <li>Interrupciones temporales del servicio</li>
                    <li>Errores en la transmisión de datos</li>
                    <li>Uso indebido de la información descargada</li>
                </ul>

                <h3>7. Modificaciones</h3>
                <p>Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios serán efectivos al ser publicados en el sitio.</p>

                <p class="last-updated">Última actualización: julio 2025</p>
            </div>
        `
    },

    'mapa-sitio': {
        title: 'Mapa del Sitio',
        icon: 'fas fa-sitemap',
        content: `
            <div class="legal-content">
                <h3>Estructura del Sitio Web</h3>
                
                <div class="sitemap-section">
                    <h4><i class="fas fa-home"></i> Página Principal</h4>
                    <ul>
                        <li>Gaceta Municipal - Página de inicio</li>
                        <li>Búsqueda de documentos</li>
                        <li>Filtros por tipo, año y mes</li>
                    </ul>
                </div>

                <div class="sitemap-section">
                    <h4><i class="fas fa-file-alt"></i> Tipos de Documentos</h4>
                    <ul>
                        <li>Decretos Municipales</li>
                        <li>Leyes Municipales</li>
                        <li>Decretos Ediles</li>
                        <li>Convocatorias Públicas</li>
                    </ul>
                </div>

                <div class="sitemap-section">
                    <h4><i class="fas fa-building"></i> Gobierno Municipal</h4>
                    <ul>
                        <li>Alcaldía</li>
                        <li>Concejo Municipal</li>
                        <li>Secretarías</li>
                        <li>Direcciones</li>
                        <li>Organigrama</li>
                    </ul>
                </div>

                <div class="sitemap-section">
                    <h4><i class="fas fa-cogs"></i> Servicios</h4>
                    <ul>
                        <li>Trámites en Línea</li>
                        <li>Pago de Impuestos</li>
                        <li>Licencias de Funcionamiento</li>
                        <li>Catastro Urbano</li>
                        <li>Registro Civil</li>
                    </ul>
                </div>

                <div class="sitemap-section">
                    <h4><i class="fas fa-eye"></i> Transparencia</h4>
                    <ul>
                        <li>Gaceta Municipal</li>
                        <li>Presupuesto Municipal</li>
                        <li>Contrataciones</li>
                        <li>Rendición de Cuentas</li>
                        <li>Planificación</li>
                    </ul>
                </div>

                <div class="sitemap-section">
                    <h4><i class="fas fa-info-circle"></i> Información Legal</h4>
                    <ul>
                        <li>Política de Privacidad</li>
                        <li>Términos de Uso</li>
                        <li>Mapa del Sitio</li>
                        <li>Accesibilidad</li>
                    </ul>
                </div>

                <div class="sitemap-section">
                    <h4><i class="fas fa-phone"></i> Contacto</h4>
                    <ul>
                        <li>Información de contacto</li>
                        <li>Horarios de atención</li>
                        <li>Ubicación física</li>
                        <li>Redes sociales</li>
                    </ul>
                </div>

                <p class="sitemap-note">
                    <i class="fas fa-lightbulb"></i>
                    <strong>Nota:</strong> Este mapa del sitio se actualiza regularmente para reflejar nuevas secciones y contenido.
                </p>
            </div>
        `
    },

    'accesibilidad': {
        title: 'Accesibilidad',
        icon: 'fas fa-universal-access',
        content: `
            <div class="legal-content">
                <h3>Compromiso con la Accesibilidad</h3>
                <p>El Gobierno Autónomo Municipal de caranavi se compromete a hacer que su sitio web sea accesible para todas las personas, incluidas aquellas con discapacidades.</p>

                <h3>Estándares de Accesibilidad</h3>
                <p>Nuestro sitio web cumple con:</p>
                <ul>
                    <li>Pautas de Accesibilidad para el Contenido Web (WCAG) 2.1 nivel AA</li>
                    <li>Estándares internacionales de accesibilidad web</li>
                    <li>Normativa boliviana sobre accesibilidad digital</li>
                </ul>

                <h3>Características de Accesibilidad</h3>
                <div class="accessibility-features">
                    <h4><i class="fas fa-keyboard"></i> Navegación por Teclado</h4>
                    <ul>
                        <li>Navegación completa usando solo el teclado</li>
                        <li>Atajos de teclado disponibles (Ctrl+K para búsqueda)</li>
                        <li>Orden lógico de tabulación</li>
                    </ul>

                    <h4><i class="fas fa-eye"></i> Soporte para Lectores de Pantalla</h4>
                    <ul>
                        <li>Etiquetas ARIA apropiadas</li>
                        <li>Texto alternativo para imágenes</li>
                        <li>Estructura semántica clara</li>
                    </ul>

                    <h4><i class="fas fa-palette"></i> Contraste y Colores</h4>
                    <ul>
                        <li>Alto contraste en texto y fondos</li>
                        <li>Información no dependiente solo del color</li>
                        <li>Soporte para modo de alto contraste</li>
                    </ul>

                    <h4><i class="fas fa-text-height"></i> Tipografía</h4>
                    <ul>
                        <li>Fuentes legibles y escalables</li>
                        <li>Espaciado adecuado entre líneas</li>
                        <li>Tamaños de texto apropiados</li>
                    </ul>
                </div>

                <h3>Atajos de Teclado</h3>
                <div class="keyboard-shortcuts">
                    <p><kbd>Ctrl</kbd> + <kbd>K</kbd> - Enfocar campo de búsqueda</p>
                    <p><kbd>Esc</kbd> - Cerrar modales o limpiar búsqueda</p>
                    <p><kbd>Tab</kbd> - Navegar entre elementos</p>
                    <p><kbd>Enter</kbd> - Activar enlaces y botones</p>
                </div>

                <h3>Tecnologías Asistivas Compatibles</h3>
                <ul>
                    <li>NVDA (NonVisual Desktop Access)</li>
                    <li>JAWS (Job Access With Speech)</li>
                    <li>VoiceOver (macOS/iOS)</li>
                    <li>TalkBack (Android)</li>
                    <li>Dragon NaturallySpeaking</li>
                </ul>

                <h3>Reportar Problemas de Accesibilidad</h3>
                <p>Si encuentra algún problema de accesibilidad en nuestro sitio web, por favor contáctenos:</p>
                <div class="contact-accessibility">
                    <p><strong>Email:</strong> accesibilidad@caranavi.bo</p>
                    <p><strong>Teléfono:</strong> +591 4 4258000</p>
                    <p><strong>Horario:</strong> Lunes a Viernes, 8:30 - 18:30</p>
                </div>

                <h3>Mejora Continua</h3>
                <p>Trabajamos continuamente para mejorar la accesibilidad de nuestro sitio web mediante:</p>
                <ul>
                    <li>Auditorías regulares de accesibilidad</li>
                    <li>Pruebas con usuarios con discapacidades</li>
                    <li>Capacitación del equipo de desarrollo</li>
                    <li>Actualización de tecnologías asistivas</li>
                </ul>

                <p class="last-updated">Última actualización: Julio 2025</p>
            </div>
        `
    }
};

// Función para mostrar el contenido en modal
function showFooterPage(pageId) {
    const pageData = footerPagesContent[pageId];
    if (!pageData) return;

    const modal = document.createElement('div');
    modal.className = 'footer-page-overlay';
    modal.innerHTML = `
        <div class="footer-page-modal">
            <div class="footer-page-header">
                <div class="footer-page-title">
                    <i class="${pageData.icon}"></i>
                    <h2>${pageData.title}</h2>
                </div>
                <button class="footer-page-close" onclick="closeFooterPage()" aria-label="Cerrar">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="footer-page-content">
                ${pageData.content}
            </div>
            <div class="footer-page-footer">
                <button class="btn-print" onclick="printFooterPage()">
                    <i class="fas fa-print"></i> Imprimir
                </button>
                <button class="btn-close" onclick="closeFooterPage()">
                    Cerrar
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Cerrar al hacer clic en el fondo
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeFooterPage();
        }
    });

    // Atajos de teclado
    const handleKeyPress = (e) => {
        if (e.key === 'Escape') {
            closeFooterPage();
        } else if (e.ctrlKey && e.key === 'p') {
            e.preventDefault();
            printFooterPage();
        }
    };

    document.addEventListener('keydown', handleKeyPress);
    modal.setAttribute('data-keydown-handler', 'true');
}

// Función para cerrar el modal
function closeFooterPage() {
    const modal = document.querySelector('.footer-page-overlay');
    if (modal) {
        document.body.style.overflow = '';
        document.body.removeChild(modal);
        
        // Remover manejador de teclas
        const handlers = document.querySelectorAll('[data-keydown-handler]');
        handlers.forEach(handler => {
            document.removeEventListener('keydown', handleKeyPress);
        });
    }
}

// Función para imprimir el contenido
function printFooterPage() {
    const content = document.querySelector('.footer-page-content');
    const title = document.querySelector('.footer-page-title h2').textContent;
    
    if (content) {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${title} - Gobierno Municipal de caranavi</title>
                <style>
                    body { 
                        font-family: Arial, sans-serif; 
                        line-height: 1.6; 
                        color: #333; 
                        max-width: 800px; 
                        margin: 0 auto; 
                        padding: 20px; 
                    }
                    h3, h4 { 
                        color: #1e3a8a; 
                        margin-top: 24px; 
                        margin-bottom: 12px; 
                    }
                    ul { 
                        margin-left: 20px; 
                    }
                    li { 
                        margin-bottom: 8px; 
                    }
                    .sitemap-section, .accessibility-features { 
                        margin-bottom: 24px; 
                    }
                    .keyboard-shortcuts p { 
                        font-family: monospace; 
                        background: #f5f5f5; 
                        padding: 8px; 
                        margin: 4px 0; 
                    }
                    .last-updated { 
                        font-style: italic; 
                        color: #666; 
                        margin-top: 32px; 
                        border-top: 1px solid #eee; 
                        padding-top: 16px; 
                    }
                    @media print {
                        body { margin: 0; padding: 15px; }
                    }
                </style>
            </head>
            <body>
                <h1>${title}</h1>
                <p><strong>Gobierno Autónomo Municipal de caranavi</strong></p>
                <hr>
                ${content.innerHTML}
            </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    }
}

// Hacer las funciones globales
window.showFooterPage = showFooterPage;
window.closeFooterPage = closeFooterPage;
window.printFooterPage = printFooterPage;