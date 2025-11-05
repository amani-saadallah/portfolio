// ============================================
// PORTFOLIO MODERNE - INTERACTIONS UNIQUES
// ============================================

(function() {
    'use strict';

    // ============================================
    // CURSEUR PERSONNALISÉ INTERACTIF
    // ============================================
    
    const cursor = {
        init() {
            // Créer le curseur personnalisé
            const cursorDot = document.createElement('div');
            cursorDot.className = 'cursor-dot';
            const cursorOutline = document.createElement('div');
            cursorOutline.className = 'cursor-outline';
            
            document.body.appendChild(cursorDot);
            document.body.appendChild(cursorOutline);
            
            let mouseX = 0, mouseY = 0;
            let outlineX = 0, outlineY = 0;
            
            // Suivre le mouvement de la souris
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                
                cursorDot.style.left = mouseX + 'px';
                cursorDot.style.top = mouseY + 'px';
            });
            
            // Animation fluide pour le contour
            function animateOutline() {
                outlineX += (mouseX - outlineX) * 0.15;
                outlineY += (mouseY - outlineY) * 0.15;
                
                cursorOutline.style.left = outlineX + 'px';
                cursorOutline.style.top = outlineY + 'px';
                
                requestAnimationFrame(animateOutline);
            }
            animateOutline();
            
            // Effets sur les éléments interactifs
            const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-item, input, textarea');
            
            interactiveElements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursorOutline.classList.add('cursor-hover');
                    cursorDot.classList.add('cursor-hover');
                });
                
                el.addEventListener('mouseleave', () => {
                    cursorOutline.classList.remove('cursor-hover');
                    cursorDot.classList.remove('cursor-hover');
                });
            });
        }
    };
    
    // ============================================
    // ANIMATIONS AU SCROLL AVEC INTERSECTION OBSERVER
    // ============================================
    
    const scrollAnimations = {
        init() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                        
                        // Animer les barres de compétences
                        if (entry.target.classList.contains('skill-item')) {
                            const progressBar = entry.target.querySelector('.skill-progress');
                            if (progressBar) {
                                const targetWidth = progressBar.getAttribute('data-progress');
                                setTimeout(() => {
                                    progressBar.style.width = targetWidth + '%';
                                }, 200);
                            }
                        }
                        
                        // Animation des nombres (compteurs)
                        if (entry.target.hasAttribute('data-count')) {
                            animateCounter(entry.target);
                        }
                    }
                });
            }, observerOptions);
            
            // Observer tous les éléments à animer
            document.querySelectorAll('[data-animate]').forEach(el => {
                observer.observe(el);
            });
            
            // Observer les compétences
            document.querySelectorAll('.skill-item').forEach(el => {
                observer.observe(el);
            });
        }
    };
    
    // ============================================
    // ANIMATION DES COMPTEURS
    // ============================================
    
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }
    
    // ============================================
    // NAVBAR SCROLL EFFECT - AMÉLIORÉ
    // ============================================
    
    const navbar = {
        init() {
            const nav = document.querySelector('.navbar-modern');
            if (!nav) return;
            
            let lastScroll = 0;
            
            window.addEventListener('scroll', () => {
                const currentScroll = window.pageYOffset;
                
                // Ajouter classe scrolled après 50px
                if (currentScroll > 50) {
                    nav.classList.add('scrolled');
                } else {
                    nav.classList.remove('scrolled');
                }
                
                // Hide/Show navbar (seulement après 500px)
                if (currentScroll > 500) {
                    if (currentScroll > lastScroll) {
                        // Scroll vers le bas - masquer
                        nav.style.transform = 'translateY(-100%)';
                    } else {
                        // Scroll vers le haut - afficher
                        nav.style.transform = 'translateY(0)';
                    }
                }
                
                lastScroll = currentScroll;
            });
            
            // Active link based on scroll position
            const sections = document.querySelectorAll('section[id], div[id]');
            const navLinks = document.querySelectorAll('.nav-link');
            
            window.addEventListener('scroll', () => {
                let current = '';
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    
                    if (window.pageYOffset >= sectionTop - 200) {
                        current = section.getAttribute('id');
                    }
                });
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    const href = link.getAttribute('href');
                    if (href === '#' + current) {
                        link.classList.add('active');
                    }
                });
            });
            
            // Fermer le menu mobile au clic sur un lien
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse.classList.contains('show')) {
                        navbarCollapse.classList.remove('show');
                    }
                });
            });
        }
    };
    
    // ============================================
    // SMOOTH SCROLL
    // ============================================
    
    const smoothScroll = {
        init() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    
                    if (target) {
                        const offsetTop = target.offsetTop - 80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }
    };
    
    // ============================================
    // FILTRE DES PROJETS
    // ============================================
    
    const projectFilter = {
        init() {
            const filterBtns = document.querySelectorAll('.filter-btn');
            const projects = document.querySelectorAll('.project-card');
            
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Remove active class
                    filterBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    const filter = btn.getAttribute('data-filter');
                    
                    projects.forEach(project => {
                        if (filter === 'all' || project.getAttribute('data-category') === filter) {
                            project.style.display = 'block';
                            setTimeout(() => {
                                project.style.opacity = '1';
                                project.style.transform = 'translateY(0) scale(1)';
                            }, 10);
                        } else {
                            project.style.opacity = '0';
                            project.style.transform = 'translateY(20px) scale(0.95)';
                            setTimeout(() => {
                                project.style.display = 'none';
                            }, 300);
                        }
                    });
                });
            });
        }
    };
    
    // ============================================
    // TYPING EFFECT POUR LE HERO
    // ============================================
    
    const typingEffect = {
        init() {
            const element = document.querySelector('.hero-typed-text');
            if (!element) return;
            
            const texts = element.getAttribute('data-texts').split('|');
            let textIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let isPaused = false;
            
            function type() {
                const currentText = texts[textIndex];
                
                if (!isDeleting && charIndex < currentText.length) {
                    element.textContent += currentText.charAt(charIndex);
                    charIndex++;
                    setTimeout(type, 100);
                } else if (isDeleting && charIndex > 0) {
                    element.textContent = currentText.substring(0, charIndex - 1);
                    charIndex--;
                    setTimeout(type, 50);
                } else if (!isPaused) {
                    isPaused = true;
                    setTimeout(() => {
                        isPaused = false;
                        isDeleting = !isDeleting;
                        if (!isDeleting) {
                            textIndex = (textIndex + 1) % texts.length;
                        }
                        type();
                    }, isDeleting ? 500 : 2000);
                }
            }
            
            type();
        }
    };
    
    // ============================================
    // PARTICLES GÉNÉRATIF DANS LE HERO
    // ============================================
    
    const particlesBackground = {
        init() {
            const canvas = document.getElementById('particles-canvas');
            if (!canvas) return;
            
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            const particles = [];
            const particleCount = 100;
            
            class Particle {
                constructor() {
                    this.x = Math.random() * canvas.width;
                    this.y = Math.random() * canvas.height;
                    this.size = Math.random() * 2 + 1;
                    this.speedX = Math.random() * 1 - 0.5;
                    this.speedY = Math.random() * 1 - 0.5;
                    this.opacity = Math.random() * 0.5 + 0.2;
                }
                
                update() {
                    this.x += this.speedX;
                    this.y += this.speedY;
                    
                    if (this.x > canvas.width) this.x = 0;
                    if (this.x < 0) this.x = canvas.width;
                    if (this.y > canvas.height) this.y = 0;
                    if (this.y < 0) this.y = canvas.height;
                }
                
                draw() {
                    ctx.fillStyle = `rgba(6, 182, 212, ${this.opacity})`;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
            
            function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                particles.forEach(particle => {
                    particle.update();
                    particle.draw();
                });
                
                // Dessiner des lignes entre particules proches
                particles.forEach((p1, i) => {
                    particles.slice(i + 1).forEach(p2 => {
                        const dx = p1.x - p2.x;
                        const dy = p1.y - p2.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);
                        
                        if (distance < 100) {
                            ctx.strokeStyle = `rgba(6, 182, 212, ${0.2 * (1 - distance / 100)})`;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(p1.x, p1.y);
                            ctx.lineTo(p2.x, p2.y);
                            ctx.stroke();
                        }
                    });
                });
                
                requestAnimationFrame(animate);
            }
            
            animate();
            
            window.addEventListener('resize', () => {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            });
        }
    };
    
    // ============================================
    // FORMULAIRE DE CONTACT AVEC VALIDATION
    // ============================================
    
    const contactForm = {
        init() {
            const form = document.querySelector('#contact-form');
            if (!form) return;
            
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                // Animation du bouton
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Envoi...';
                submitBtn.disabled = true;
                
                // Simulation d'envoi (remplacer par votre logique)
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                // Success
                submitBtn.innerHTML = '<i class="fas fa-check mr-2"></i>Envoyé !';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                
                // Réinitialiser après 3 secondes
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    form.reset();
                }, 3000);
            });
            
            // Validation en temps réel
            const inputs = form.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    validateField(input);
                });
            });
        }
    };
    
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let message = '';
        
        if (field.hasAttribute('required') && value === '') {
            isValid = false;
            message = 'Ce champ est requis';
        } else if (field.type === 'email' && !isValidEmail(value)) {
            isValid = false;
            message = 'Email invalide';
        }
        
        if (!isValid) {
            field.classList.add('invalid');
            showError(field, message);
        } else {
            field.classList.remove('invalid');
            hideError(field);
        }
    }
    
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    function showError(field, message) {
        let error = field.nextElementSibling;
        if (!error || !error.classList.contains('error-message')) {
            error = document.createElement('span');
            error.className = 'error-message';
            field.parentNode.insertBefore(error, field.nextSibling);
        }
        error.textContent = message;
    }
    
    function hideError(field) {
        const error = field.nextElementSibling;
        if (error && error.classList.contains('error-message')) {
            error.remove();
        }
    }
    
    // ============================================
    // SCROLL TO TOP BUTTON
    // ============================================
    
    const scrollToTop = {
        init() {
            const btn = document.createElement('button');
            btn.className = 'scroll-to-top';
            btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
            document.body.appendChild(btn);
            
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 500) {
                    btn.classList.add('show');
                } else {
                    btn.classList.remove('show');
                }
            });
            
            btn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    };
    
    // ============================================
    // INITIALISATION AU CHARGEMENT
    // ============================================
    
    document.addEventListener('DOMContentLoaded', () => {
        cursor.init();
        scrollAnimations.init();
        navbar.init();
        smoothScroll.init();
        projectFilter.init();
        typingEffect.init();
        particlesBackground.init();
        contactForm.init();
        scrollToTop.init();
        
        console.log('%c🚀 Portfolio chargé avec succès !', 'color: #06b6d4; font-size: 16px; font-weight: bold;');
    });
    
    // Loading screen
    window.addEventListener('load', () => {
        const loader = document.querySelector('.page-loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
            }, 500);
        }
    });
    
})();