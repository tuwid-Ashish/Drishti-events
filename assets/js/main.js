/**
 * Drishti Events - Main JavaScript File
 * Professional Event Management Website
 */

(function() {
    'use strict';

    // ===================================
    // Initialize AOS (Animate On Scroll)
    // ===================================
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false,
        offset: 100
    });

    // ===================================
    // Navbar Scroll Effect
    // ===================================
    const navbar = document.getElementById('navbar');
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarNav = document.getElementById('navbarNav');
    const navbarOverlay = document.getElementById('navbarOverlay');
    let lastScroll = 0;

    // Add scrolled class when page is scrolled
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile Menu Toggle
    navbarToggle.addEventListener('click', () => {
        navbarToggle.classList.toggle('active');
        navbarNav.classList.toggle('active');
        navbarOverlay.classList.toggle('active');
        document.body.style.overflow = navbarNav.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when overlay is clicked
    navbarOverlay.addEventListener('click', () => {
        navbarToggle.classList.remove('active');
        navbarNav.classList.remove('active');
        navbarOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close mobile menu when nav link is clicked
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navbarToggle.classList.remove('active');
                navbarNav.classList.remove('active');
                navbarOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // ===================================
    // Smooth Scroll for Navigation Links
    // ===================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navbarHeight = navbar.offsetHeight || 80;
                const targetPosition = target.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===================================
    // Active Navigation Link
    // ===================================
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNavLink() {
        const scrollPosition = window.pageYOffset + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Set Home as active when at top of page
        if (window.pageYOffset < 100) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === 'index.html' || link.textContent.trim() === 'Home') {
                    link.classList.add('active');
                }
            });
        }
    }

    window.addEventListener('scroll', updateActiveNavLink);

    // ===================================
    // Contact Form Handling
    // ===================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(contactForm);
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Show success message
                showNotification('success', 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.');
                
                // Reset form
                contactForm.reset();
                
                // Reset button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // ===================================
    // Notification System
    // ===================================
    function showNotification(type, message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'success' ? 'success' : 'danger'} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-5`;
        notification.style.cssText = 'z-index: 9999; max-width: 500px;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    // ===================================
    // Counter Animation for Statistics
    // ===================================
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16); // 60 FPS
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // Trigger counter animation when stats section is visible
    const statElements = document.querySelectorAll('.stat-box h3, .counter');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const targetValue = parseInt(entry.target.getAttribute('data-target') || entry.target.textContent);
                animateCounter(entry.target, targetValue);
            }
        });
    }, observerOptions);

    statElements.forEach(element => statObserver.observe(element));

    // ===================================
    // Gallery Image Loading
    // ===================================
    const galleryImages = document.querySelectorAll('.gallery-item img');
    
    galleryImages.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });

        // Add loading class
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
    });

    // ===================================
    // Preloader (Optional)
    // ===================================
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        
        // Refresh AOS after page load
        AOS.refresh();
    });

    // ===================================
    // Parallax Effect for Hero Section
    // ===================================
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            
            if (scrolled < window.innerHeight) {
                heroSection.style.backgroundPositionY = `${scrolled * parallaxSpeed}px`;
            }
        });
    }

    // ===================================
    // Form Validation Enhancement
    // ===================================
    const forms = document.querySelectorAll('.needs-validation');
    
    forms.forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });

    // ===================================
    // Mobile Menu Auto Close on Resize
    // ===================================
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 768 && navbarNav.classList.contains('active')) {
                navbarToggle.classList.remove('active');
                navbarNav.classList.remove('active');
                navbarOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        }, 250);
    });

    // ===================================
    // Initialize Tooltips (Bootstrap 5)
    // ===================================
    // Initialize Tooltips (Bootstrap 5)
    // ===================================
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // ===================================
    // Gallery Lightbox Modal
    // ===================================
    const galleryModal = document.getElementById('galleryModal');
    const modalImage = document.getElementById('modalImage');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.getAttribute('data-img');
            const imgAlt = this.querySelector('img').getAttribute('alt');
            
            if (modalImage && imgSrc) {
                modalImage.src = imgSrc;
                modalImage.alt = imgAlt || 'Gallery Image';
            }
        });
    });

    // Reset modal image when closed
    if (galleryModal) {
        galleryModal.addEventListener('hidden.bs.modal', function() {
            if (modalImage) {
                modalImage.src = '';
            }
        });
    }

    // ===================================
    // Testimonial Carousel Auto-play
    // ===================================
    const testimonialCarousel = document.getElementById('testimonialCarousel');
    if (testimonialCarousel) {
        const carousel = new bootstrap.Carousel(testimonialCarousel, {
            interval: 5000,
            wrap: true,
            touch: true,
            pause: 'hover'
        });
    }

    // ===================================
    // Console Welcome Message
    // ===================================
    console.log('%c Drishti Events ', 'background: #D4AF37; color: #1a2332; font-size: 20px; font-weight: bold; padding: 10px;');
    console.log('%c Professional Event Management Services ', 'color: #1a2332; font-size: 14px;');

})();
