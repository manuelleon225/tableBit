// ========== NAVBAR HAMBURGER MENU ==========
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.querySelector('.hamburger');
    
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Cerrar menú al hacer clic en un enlace
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            const navMenu = document.getElementById('navMenu');
            const hamburger = document.querySelector('.hamburger');
            
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Cerrar menú al hacer clic fuera de él
    document.addEventListener('click', (e) => {
        const navMenu = document.getElementById('navMenu');
        const hamburger = document.querySelector('.hamburger');
        const navbar = document.querySelector('.navbar');
        
        if (navbar && !navbar.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// ========== LOGIN PAGE FUNCTIONALITY ==========
document.addEventListener('DOMContentLoaded', function() {
    // Solo ejecutar si estamos en la página de login
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        // Toggle password visibility
        const togglePassword = document.querySelector('.toggle-password');
        const passwordField = document.querySelector('#password');
        const eyeIcon = document.querySelector('.eye-icon');

        if (togglePassword && passwordField && eyeIcon) {
            togglePassword.addEventListener('click', function() {
                const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordField.setAttribute('type', type);
                eyeIcon.textContent = type === 'password' ? '👁️' : '🙈';
            });
        }

        // Form submission
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const usuario = document.getElementById('usuario').value;
            const password = document.getElementById('password').value;
            
            if (usuario && password) {
                const submitBtn = this.querySelector('.btn-login');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Ingresando...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    alert(`¡Bienvenido, ${usuario}! Inicio de sesión exitoso.`);
                    window.location.href = 'index.html';
                }, 1500);
            }
        });

        // Edit button functionality
        const editBtn = document.querySelector('.edit-btn');
        const usuarioField = document.getElementById('usuario');
        
        if (editBtn && usuarioField) {
            editBtn.addEventListener('click', function() {
                usuarioField.focus();
                usuarioField.select();
            });
        }
    }
});

// ========== RESERVA PAGE FUNCTIONALITY ==========
document.addEventListener('DOMContentLoaded', function() {
    const reservaForm = document.getElementById('reservaForm');
    
    if (reservaForm) {
        // Establecer fecha mínima como hoy
        const fechaInput = document.getElementById('fecha');
        if (fechaInput) {
            fechaInput.min = new Date().toISOString().split('T')[0];
        }

        // Form submission
        reservaForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validar que todos los campos requeridos estén llenos
            const form = e.target;
            if (form.checkValidity()) {
                // Simular envío del formulario
                const submitBtn = form.querySelector('.btn-reservar');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Procesando...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    alert('¡Reserva realizada con éxito! Recibirás un correo de confirmación en breve.');
                    form.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    
                    // Restablecer fecha mínima después del reset
                    if (fechaInput) {
                        fechaInput.min = new Date().toISOString().split('T')[0];
                    }
                }, 2000);
            } else {
                form.reportValidity();
            }
        });
    }
});

// ========== RESTAURANTES PAGE FUNCTIONALITY ==========
document.addEventListener('DOMContentLoaded', function() {
    const buscarBtn = document.getElementById('buscarBtn');
    
    if (buscarBtn) {
        buscarBtn.addEventListener('click', function() {
            const tipoCocina = document.getElementById('tipoComida').value;
            const ubicacion = document.getElementById('ubicacion').value;
            const precio = document.getElementById('precio').value;
            
            // Aquí podrías agregar lógica para filtrar restaurantes
            console.log('Buscando con filtros:', {
                tipoCocina,
                ubicacion,
                precio
            });
            
            // Mostrar mensaje de búsqueda
            if (tipoCocina !== 'Tipo de Cocina' || 
                ubicacion !== 'Ubicación' || 
                precio !== 'Rango de Precio') {
                alert('Búsqueda realizada. Mostrando resultados...');
            } else {
                alert('Por favor, selecciona al menos un filtro para buscar.');
            }
        });
    }

    // Funcionalidad para botones "Ver Más" y "Reservar" en cards
    const verMasButtons = document.querySelectorAll('.btn-outline-primary');
    const reservarButtons = document.querySelectorAll('.card-actions .btn-primary');
    
    verMasButtons.forEach(button => {
        if (button.textContent.trim() === 'Ver Más') {
            button.addEventListener('click', function() {
                alert('Mostrando detalles del restaurante...');
            });
        }
    });
    
    reservarButtons.forEach(button => {
        if (button.textContent.trim() === 'Reservar') {
            button.addEventListener('click', function() {
                window.location.href = 'reserva.html';
            });
        }
    });
});

// ========== HOME PAGE FUNCTIONALITY ==========
document.addEventListener('DOMContentLoaded', function() {
    // Funcionalidad para búsqueda rápida en home
    const busquedaRapidaForm = document.querySelector('.busqueda-card');
    
    if (busquedaRapidaForm) {
        const buscarBtnHome = busquedaRapidaForm.querySelector('.btn-primary');
        
        if (buscarBtnHome) {
            buscarBtnHome.addEventListener('click', function(e) {
                e.preventDefault();
                
                const apetece = busquedaRapidaForm.querySelector('select:nth-of-type(1)').value;
                const donde = busquedaRapidaForm.querySelector('select:nth-of-type(2)').value;
                const fecha = busquedaRapidaForm.querySelector('input[type="date"]').value;
                
                if (fecha && apetece !== '¿Qué te apetece?' && donde !== '¿Dónde?') {
                    window.location.href = 'restaurantes.html';
                } else {
                    alert('Por favor, completa todos los campos de búsqueda.');
                }
            });
        }
    }
});

// ========== GENERAL UTILITIES ==========

// Smooth scroll para enlaces internos
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Solo aplicar smooth scroll si el href no es solo "#"
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// Animación fade-in para elementos cuando entran al viewport
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar animación a cards y secciones
    const animatedElements = document.querySelectorAll(
        '.restaurant-card-home, .feature-card, .testimonio-home, ' +
        '.categoria-item, .restaurante-card, .valor-card'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});