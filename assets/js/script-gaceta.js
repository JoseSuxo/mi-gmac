// Variables globales
let datosPublicaciones = [];
let publicacionesFiltradas = [];
let paginaActual = 1;
let elementosPorPagina = 6;
let estaCargando = false;

// Elementos del DOM
const elementos = {
    campoBusqueda: document.getElementById('searchInput'),
    botonBuscar: document.getElementById('searchBtn'),
    filtroAño: document.getElementById('yearFilter'),
    filtroTipo: document.getElementById('typeFilter'),
    filtroMes: document.getElementById('monthFilter'),
    rejillaPublicaciones: document.getElementById('publicationsGrid'),
    indicadorCarga: document.getElementById('loadingSpinner'),
    sinResultados: document.getElementById('noResults'),
    paginacion: document.getElementById('pagination'),
    botonAnterior: document.getElementById('prevBtn'),
    botonSiguiente: document.getElementById('nextBtn'),
    infoPagina: document.getElementById('pageInfo'),
    volverArriba: document.getElementById('backToTop'),
    contenidoPiePagina: document.getElementById('footerContent')
};

// Inicializar aplicación
document.addEventListener('DOMContentLoaded', function() {
    inicializarAplicacion();
});

async function inicializarAplicacion() {
    try {
        mostrarCarga(true);
        await cargarDatos();
        configurarEventos();
        llenarFiltros();
        llenarPiePagina();
        filtrarPublicaciones();
        inicializarAnimaciones();
        console.log('Gaceta Municipal - Aplicación inicializada correctamente');
    } catch (error) {
        console.error('Error al inicializar la aplicación:', error);
        mostrarError('Error al cargar los datos. Por favor, recarga la página.');
    } finally {
        mostrarCarga(false);
    }
}

// Cargar datos desde JSON
async function cargarDatos() {
    try {
        const respuesta = await fetch('./assets/json/data.json');
        if (!respuesta.ok) {
            throw new Error(`Error HTTP! estado: ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        datosPublicaciones = datos.publicaciones || [];

                // 🔹 Ordenar por fecha descendente (más reciente primero)
        datosPublicaciones.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
        
        publicacionesFiltradas = [...datosPublicaciones];
        
        // Actualizar configuración
        if (datos.configuracion) {
            elementosPorPagina = datos.configuracion.elementosPorPagina || 6;
        }
        
        return datos;
    } catch (error) {
        console.error('Error cargando datos:', error);
        throw error;
    }
}

// Configurar eventos
function configurarEventos() {
    // Funcionalidad de búsqueda
    elementos.botonBuscar?.addEventListener('click', manejarBusqueda);
    elementos.campoBusqueda?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            manejarBusqueda();
        }
    });
    
    // Búsqueda en tiempo real con retraso
    let tiempoEsperaBusqueda;
    elementos.campoBusqueda?.addEventListener('input', function() {
        clearTimeout(tiempoEsperaBusqueda);
        tiempoEsperaBusqueda = setTimeout(filtrarPublicaciones, 300);
    });
    
    // Cambios en filtros
    elementos.filtroAño?.addEventListener('change', filtrarPublicaciones);
    elementos.filtroTipo?.addEventListener('change', filtrarPublicaciones);
    elementos.filtroMes?.addEventListener('change', filtrarPublicaciones);
    
    // Paginación
    elementos.botonAnterior?.addEventListener('click', (e) => {
        e.preventDefault();
        cambiarPagina(paginaActual - 1);
    });
    elementos.botonSiguiente?.addEventListener('click', (e) => {
        e.preventDefault();
        cambiarPagina(paginaActual + 1);
    });
    
    // Volver arriba
    elementos.volverArriba?.addEventListener('click', (e) => {
        e.preventDefault();
        desplazarArriba();
    });
    window.addEventListener('scroll', manejarDesplazamiento);
    
    // Atajos de teclado
    document.addEventListener('keydown', manejarAtajosTeclado);
    
    // Prevenir comportamiento por defecto para enlaces ancla
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && e.target.getAttribute('href') === '#') {
            e.preventDefault();
        }
    });
}

// Llenar opciones de filtros
function llenarFiltros() {
    if (!datosPublicaciones.length) return;
    
    // Llenar filtro de años con año actual y años futuros
    const añoActual = new Date().getFullYear();
    const añosDatos = [...new Set(datosPublicaciones.map(pub => parseInt(pub.año)))];
    const añosFuturos = [añoActual + 1, añoActual + 2, añoActual + 3]; // Próximos 3 años
    
    // Combinar años de datos existentes con años futuros
    const todosLosAños = [...new Set([...añosDatos, ...añosFuturos])].sort((a, b) => b - a);
    
    if (elementos.filtroAño) {
        todosLosAños.forEach(año => {
            const opcion = document.createElement('option');
            opcion.value = año.toString();
            opcion.textContent = año.toString();
            elementos.filtroAño.appendChild(opcion);
        });
    }
    
    // Llenar filtro de tipos
    const tipos = [...new Set(datosPublicaciones.map(pub => pub.tipo))];
    const etiquetasTipos = {
        'decreto_municipal': 'Decretos Municipales',
        'ley_municipal': 'Leyes Municipales',
        'decreto_edil': 'Decretos Ediles',
        'convocatoria': 'Convocatorias'
    };
    
    if (elementos.filtroTipo) {
        tipos.forEach(tipo => {
            const opcion = document.createElement('option');
            opcion.value = tipo;
            opcion.textContent = etiquetasTipos[tipo] || tipo;
            elementos.filtroTipo.appendChild(opcion);
        });
    }
}

// Llenar pie de página
async function llenarPiePagina() {
    try {
        const respuesta = await fetch('./assets/json/data.json');
        const datos = await respuesta.json();
        
        if (datos.piePagina?.secciones && elementos.contenidoPiePagina) {
            elementos.contenidoPiePagina.innerHTML = `
                <div class="footer-section">
                    <div class="footer-logo">
                        <img src="https://images.pexels.com/photos/8815071/pexels-photo-8815071.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop" alt="Escudo Caranavi">
                        <div>
                            <h3>Gobierno Autónomo Municipal</h3>
                            <p>de Caranavi</p>
                        </div>
                    </div>
                    <p class="footer-description">Trabajando por el desarrollo y bienestar de todos los caranaviños.</p>
                    <div class="footer-social">
                        <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                        <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                        <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
                ${datos.piePagina.secciones.map(seccion => {
                    if (seccion.titulo === 'Contacto' && seccion.informacion) {
                        return `
                            <div class="footer-section">
                                <h4>${seccion.titulo}</h4>
                                <div class="footer-contact">
                                    <p><i class="fas fa-map-marker-alt"></i> ${seccion.informacion.direccion}</p>
                                    <p><i class="fas fa-phone"></i> ${seccion.informacion.telefono}</p>
                                    <p><i class="fas fa-envelope"></i> ${seccion.informacion.correo}</p>
                                    <p><i class="fas fa-clock"></i> ${seccion.informacion.horarios}</p>
                                </div>
                            </div>
                        `;
                    } else {
                        return `
                            <div class="footer-section">
                                <h4>${seccion.titulo}</h4>
                                <ul>
                                    ${seccion.enlaces?.map(enlace => `
                                        <li><a href="${enlace.url}">${enlace.titulo}</a></li>
                                    `).join('') || ''}
                                </ul>
                            </div>
                        `;
                    }
                }).join('')}
            `;
        }
    } catch (error) {
        console.error('Error llenando pie de página:', error);
    }
}

// Manejar búsqueda
function manejarBusqueda() {
    const terminoBusqueda = elementos.campoBusqueda?.value.trim();
    if (terminoBusqueda && terminoBusqueda.length < 3) {
        mostrarNotificacion('Por favor ingresa al menos 3 caracteres para buscar', 'advertencia');
        return;
    }
    filtrarPublicaciones();
}

// Filtrar publicaciones
function filtrarPublicaciones() {
    const terminoBusqueda = elementos.campoBusqueda?.value.toLowerCase().trim() || '';
    const añoSeleccionado = elementos.filtroAño?.value || '';
    const tipoSeleccionado = elementos.filtroTipo?.value || '';
    const mesSeleccionado = elementos.filtroMes?.value || '';
    
    publicacionesFiltradas = datosPublicaciones.filter(publicacion => {
        const coincideBusqueda = !terminoBusqueda || 
            publicacion.titulo.toLowerCase().includes(terminoBusqueda) ||
            publicacion.descripcion.toLowerCase().includes(terminoBusqueda) ||
            publicacion.numero.toLowerCase().includes(terminoBusqueda) ||
            publicacion.etiquetas?.some(etiqueta => etiqueta.toLowerCase().includes(terminoBusqueda));
            
        const coincideAño = !añoSeleccionado || publicacion.año === añoSeleccionado;
        const coincideTipo = !tipoSeleccionado || publicacion.tipo === tipoSeleccionado;
        const coincideMes = !mesSeleccionado || publicacion.mes === mesSeleccionado;
        
        return coincideBusqueda && coincideAño && coincideTipo && coincideMes;
    });
    
    paginaActual = 1;
    renderizarPublicaciones();
    actualizarPaginacion();
}

// Renderizar publicaciones
function renderizarPublicaciones() {
    if (!elementos.rejillaPublicaciones) return;
    
    const indiceInicio = (paginaActual - 1) * elementosPorPagina;
    const indiceFin = indiceInicio + elementosPorPagina;
    const publicacionesAMostrar = publicacionesFiltradas.slice(indiceInicio, indiceFin);
    
    if (publicacionesAMostrar.length === 0) {
        elementos.rejillaPublicaciones.innerHTML = '';
        mostrarSinResultados(true);
        return;
    }
    
    mostrarSinResultados(false);
    
    elementos.rejillaPublicaciones.innerHTML = publicacionesAMostrar.map(publicacion => `
        <div class="publication-card" data-tipo="${publicacion.tipo}" data-año="${publicacion.año}">
            <div class="publication-header">
                <span class="publication-type ${publicacion.tipo}">${obtenerEtiquetaTipo(publicacion.tipo)}</span>
                <span class="publication-date">${formatearFecha(publicacion.fecha)}</span>
            </div>
            <h3>${publicacion.titulo}</h3>
            <p>${publicacion.descripcion}</p>
            <div class="publication-meta">
                <span><i class="fas fa-file-pdf"></i> ${publicacion.tamañoArchivo || 'PDF'}</span>
                <span><i class="fas fa-calendar"></i> ${publicacion.numero}</span>
                <span class="status-${publicacion.estado}"><i class="fas fa-circle"></i> ${obtenerEtiquetaEstado(publicacion.estado)}</span>
            </div>
            <div class="publication-actions">
                <button class="btn-download" data-id="${publicacion.id}" data-url="${publicacion.urlDescarga}">
                    <i class="fas fa-download"></i> Descargar PDF
                </button>
                <button class="btn-view" data-id="${publicacion.id}">
                    <i class="fas fa-eye"></i> Ver Documento
                </button>
            </div>
        </div>
    `).join('');
    
    // Agregar eventos a botones de descarga
    elementos.rejillaPublicaciones.querySelectorAll('.btn-download').forEach(boton => {
        boton.addEventListener('click', manejarDescarga);
    });
    
    // Agregar eventos a botones de ver
    elementos.rejillaPublicaciones.querySelectorAll('.btn-view').forEach(boton => {
        boton.addEventListener('click', manejarVerDocumento);
    });
    
    // Animar tarjetas
    animarTarjetas();
}

// Manejar descarga - Método simplificado para archivos locales
function manejarDescarga(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const boton = e.currentTarget;
    const idPublicacion = parseInt(boton.dataset.id);
    const publicacion = datosPublicaciones.find(p => p.id === idPublicacion);
    
    if (!publicacion) return;
    
    const textoOriginal = boton.innerHTML;
    
    boton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Descargando...';
    boton.style.pointerEvents = 'none';
    
    // Crear nombre de archivo limpio
    const nombreArchivo = `${publicacion.numero.replace(/[\/\\:*?"<>|]/g, '-')}-${publicacion.titulo.substring(0, 50).replace(/[^a-zA-Z0-9\s]/g, '').trim().replace(/\s+/g, '_')}.pdf`;
    
    // Descargar archivo local
    const enlace = document.createElement('a');
    enlace.href = publicacion.urlDescarga;
    enlace.download = nombreArchivo;
    enlace.style.display = 'none';
    
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    
    // Actualizar estado del botón
    boton.innerHTML = '<i class="fas fa-check"></i> Descargado';
    mostrarNotificacion('Documento descargado correctamente', 'exito');
    
    setTimeout(() => {
        boton.innerHTML = textoOriginal;
        boton.style.pointerEvents = 'auto';
    }, 2000);
}

// Manejar ver documento - Mostrar PDF en visor integrado
function manejarVerDocumento(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const idPublicacion = parseInt(e.currentTarget.dataset.id);
    const publicacion = datosPublicaciones.find(p => p.id === idPublicacion);
    
    if (publicacion) {
        mostrarVisorPDF(publicacion);
    }
}

// Mostrar visor PDF en modal
function mostrarVisorPDF(publicacion) {
    const modal = document.createElement('div');
    modal.className = 'pdf-viewer-overlay';
    modal.innerHTML = `
        <div class="pdf-viewer-modal">
            <div class="pdf-viewer-header">
                <div class="pdf-viewer-title">
                    <h3>${publicacion.titulo}</h3>
                    <p>${publicacion.numero} - ${formatearFecha(publicacion.fecha)}</p>
                </div>
                <div class="pdf-viewer-controls">
                    <button class="pdf-control-btn" onclick="descargarPDFDesdeVisor('${publicacion.urlDescarga}', '${publicacion.numero}', '${publicacion.titulo}')" title="Descargar">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="pdf-control-btn pdf-fullscreen" onclick="alternarPantallaCompleta()" title="Pantalla completa">
                        <i class="fas fa-expand"></i>
                    </button>
                    <button class="pdf-control-btn pdf-close" onclick="cerrarVisorPDF()" title="Cerrar">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
            <div class="pdf-viewer-content">
                <iframe 
                    src="${publicacion.urlDescarga}#toolbar=1&navpanes=1&scrollbar=1&page=1&view=FitH" 
                    width="100%" 
                    height="100%" 
                    frameborder="0"
                    title="Visor de PDF - ${publicacion.titulo}">
                    <p>Su navegador no soporta la visualización de PDFs. 
                       <a href="${publicacion.urlDescarga}" target="_blank">Haga clic aquí para abrir el PDF</a>
                    </p>
                </iframe>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Cerrar al hacer clic en el fondo
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            cerrarVisorPDF();
        }
    });
    
    // Atajos de teclado
    const manejarTeclaPresionada = (e) => {
        if (e.key === 'Escape') {
            cerrarVisorPDF();
        } else if (e.key === 'F11') {
            e.preventDefault();
            alternarPantallaCompleta();
        }
    };
    
    document.addEventListener('keydown', manejarTeclaPresionada);
    modal.setAttribute('data-keydown-handler', 'true');
}

// Funciones globales para controles del visor PDF
window.cerrarVisorPDF = function() {
    const modal = document.querySelector('.pdf-viewer-overlay');
    if (modal) {
        document.body.style.overflow = '';
        document.body.removeChild(modal);
        
        // Remover manejador de teclas
        const manejadores = document.querySelectorAll('[data-keydown-handler]');
        manejadores.forEach(manejador => {
            document.removeEventListener('keydown', manejarTeclaPresionada);
        });
    }
};

window.descargarPDFDesdeVisor = function(url, numero, titulo) {
    // Crear nombre de archivo limpio
    const nombreArchivo = `${numero.replace(/[\/\\:*?"<>|]/g, '-')}-${titulo.substring(0, 50).replace(/[^a-zA-Z0-9\s]/g, '').trim().replace(/\s+/g, '_')}.pdf`;
    
    // Descargar archivo local
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = nombreArchivo;
    enlace.style.display = 'none';
    
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    
    mostrarNotificacion('Documento descargado correctamente', 'exito');
};

window.alternarPantallaCompleta = function() {
    const modal = document.querySelector('.pdf-viewer-modal');
    const boton = document.querySelector('.pdf-fullscreen i');
    
    if (modal) {
        modal.classList.toggle('fullscreen');
        
        if (modal.classList.contains('fullscreen')) {
            boton.className = 'fas fa-compress';
        } else {
            boton.className = 'fas fa-expand';
        }
    }
};

// Mostrar modal de publicación (mantener para compatibilidad)
function mostrarModalPublicacion(publicacion) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${publicacion.titulo}</h2>
                <button class="modal-close" aria-label="Cerrar modal">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <p><strong>Tipo:</strong> ${obtenerEtiquetaTipo(publicacion.tipo)}</p>
                <p><strong>Número:</strong> ${publicacion.numero}</p>
                <p><strong>Fecha:</strong> ${formatearFecha(publicacion.fecha)}</p>
                <p><strong>Estado:</strong> ${obtenerEtiquetaEstado(publicacion.estado)}</p>
                <p><strong>Descripción:</strong></p>
                <p>${publicacion.descripcion}</p>
                ${publicacion.etiquetas ? `<p><strong>Etiquetas:</strong> ${publicacion.etiquetas.join(', ')}</p>` : ''}
            </div>
            <div class="modal-footer">
                <button class="btn-download" data-id="${publicacion.id}">
                    <i class="fas fa-download"></i> Descargar PDF
                </button>
                <button class="btn-secondary modal-close">Cerrar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Agregar eventos
    modal.querySelectorAll('.modal-close').forEach(boton => {
        boton.addEventListener('click', (e) => {
            e.preventDefault();
            cerrarModal(modal);
        });
    });
    
    // Botón de descarga en modal
    const botonDescarga = modal.querySelector('.btn-download');
    if (botonDescarga) {
        botonDescarga.addEventListener('click', (e) => {
            e.preventDefault();
            manejarDescarga(e);
        });
    }
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            cerrarModal(modal);
        }
    });
    
    // Prevenir scroll del cuerpo
    document.body.style.overflow = 'hidden';
}

// Función para cerrar modal
function cerrarModal(modal) {
    document.body.style.overflow = '';
    if (modal && modal.parentNode) {
        modal.parentNode.removeChild(modal);
    }
}

// Actualizar paginación
function actualizarPaginacion() {
    if (!elementos.paginacion) return;
    
    const totalPaginas = Math.ceil(publicacionesFiltradas.length / elementosPorPagina);
    
    if (totalPaginas <= 1) {
        elementos.paginacion.style.display = 'none';
        return;
    }
    
    elementos.paginacion.style.display = 'flex';
    
    // Actualizar botones
    if (elementos.botonAnterior) {
        elementos.botonAnterior.disabled = paginaActual === 1;
    }
    
    if (elementos.botonSiguiente) {
        elementos.botonSiguiente.disabled = paginaActual === totalPaginas;
    }
    
    // Actualizar información de página
    if (elementos.infoPagina) {
        elementos.infoPagina.textContent = `Página ${paginaActual} de ${totalPaginas}`;
    }
}

// Cambiar página
function cambiarPagina(nuevaPagina) {
    const totalPaginas = Math.ceil(publicacionesFiltradas.length / elementosPorPagina);
    
    if (nuevaPagina < 1 || nuevaPagina > totalPaginas) return;
    
    paginaActual = nuevaPagina;
    renderizarPublicaciones();
    actualizarPaginacion();
    
    // Desplazarse suavemente al inicio de las publicaciones
    if (elementos.rejillaPublicaciones) {
        elementos.rejillaPublicaciones.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Funciones de utilidad
function obtenerEtiquetaTipo(tipo) {
    const etiquetas = {
        'decreto_municipal': 'Decreto Municipal',
        'ley_municipal': 'Ley Municipal',
        'decreto_edil': 'Decreto Edil',
        'convocatoria': 'Convocatoria'
    };
    return etiquetas[tipo] || tipo;
}

function obtenerEtiquetaEstado(estado) {
    const etiquetas = {
        'vigente': 'Vigente',
        'cerrada': 'Cerrada',
        'en_proceso': 'En Proceso'
    };
    return etiquetas[estado] || estado;
}

function formatearFecha(cadenaFecha) {
    const fecha = new Date(cadenaFecha);
    const opciones = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return fecha.toLocaleDateString('es-ES', opciones);
}

// Mostrar/ocultar carga
function mostrarCarga(mostrar) {
    if (elementos.indicadorCarga) {
        elementos.indicadorCarga.style.display = mostrar ? 'block' : 'none';
    }
}

// Mostrar/ocultar sin resultados
function mostrarSinResultados(mostrar) {
    if (elementos.sinResultados) {
        elementos.sinResultados.style.display = mostrar ? 'block' : 'none';
    }
}

// Mostrar error
function mostrarError(mensaje) {
    mostrarNotificacion(mensaje, 'error');
}

// Manejo de desplazamiento
function manejarDesplazamiento() {
    const desplazamientoArriba = window.pageYOffset || document.documentElement.scrollTop;
    
    // Botón volver arriba
    if (elementos.volverArriba) {
        if (desplazamientoArriba > 300) {
            elementos.volverArriba.classList.add('visible');
        } else {
            elementos.volverArriba.classList.remove('visible');
        }
    }
}

// Desplazarse arriba
function desplazarArriba() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Atajos de teclado
function manejarAtajosTeclado(e) {
    // Tecla ESC para limpiar búsqueda o cerrar modal
    if (e.key === 'Escape') {
        // Cerrar visor PDF si está abierto
        const visorPDF = document.querySelector('.pdf-viewer-overlay');
        if (visorPDF) {
            cerrarVisorPDF();
            return;
        }
        
        // Cerrar modal si está abierto
        const modal = document.querySelector('.modal-overlay');
        if (modal) {
            cerrarModal(modal);
            return;
        }
        
        // Limpiar búsqueda
        if (elementos.campoBusqueda) {
            elementos.campoBusqueda.value = '';
            elementos.filtroAño.value = '';
            elementos.filtroTipo.value = '';
            elementos.filtroMes.value = '';
            filtrarPublicaciones();
            elementos.campoBusqueda.focus();
        }
    }
    
    // Ctrl/Cmd + K para enfocar búsqueda
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (elementos.campoBusqueda) {
            elementos.campoBusqueda.focus();
            elementos.campoBusqueda.select();
        }
    }
}

// Inicializar animaciones
function inicializarAnimaciones() {
    // Observer de intersección para animaciones de scroll
    const opcionesObserver = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entradas) {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
            }
        });
    }, opcionesObserver);
    
    // Observar elementos para animación
    document.querySelectorAll('.publication-card').forEach(elemento => {
        observer.observe(elemento);
    });
}

// Animar tarjetas
function animarTarjetas() {
    const tarjetas = elementos.rejillaPublicaciones?.querySelectorAll('.publication-card');
    if (!tarjetas) return;
    
    tarjetas.forEach((tarjeta, indice) => {
        tarjeta.style.opacity = '0';
        tarjeta.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            tarjeta.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            tarjeta.style.opacity = '1';
            tarjeta.style.transform = 'translateY(0)';
        }, indice * 100);
    });
}

// Sistema de notificaciones
function mostrarNotificacion(mensaje, tipo = 'informacion') {
    // Remover notificaciones existentes
    document.querySelectorAll('.notification').forEach(notificacion => notificacion.remove());
    
    const notificacion = document.createElement('div');
    notificacion.className = `notification notification-${tipo}`;
    
    const colores = {
        'informacion': '#1e3a8a',
        'exito': '#059669',
        'advertencia': '#d97706',
        'error': '#dc2626'
    };
    
    const iconos = {
        'informacion': 'info-circle',
        'exito': 'check-circle',
        'advertencia': 'exclamation-triangle',
        'error': 'times-circle'
    };
    
    notificacion.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${colores[tipo]};
            color: white;
            padding: 16px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            max-width: 350px;
            animation: slideIn 0.3s ease;
        ">
            <div style="display: flex; align-items: center; gap: 10px;">
                <i class="fas fa-${iconos[tipo]}"></i>
                <span>${mensaje}</span>
            </div>
        </div>
    `;
    
    document.body.appendChild(notificacion);
    
    // Remover automáticamente después de 4 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notificacion.remove(), 300);
    }, 4000);
}