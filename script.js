/**
 * Personal Portfolio Interactivity
 * Latheekaa G.S.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Premium Custom Cursor Tracking
    // ==========================================
    const cursor = document.getElementById('customCursor');
    const cursorDot = document.getElementById('customCursorDot');
    
    if (cursor && cursorDot) {
        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;
        
        // Track mouse position
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Instantly move the small inner dot
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });
        
        // Animate the outer cursor circle with interpolation (lag effect)
        const animateCursor = () => {
            let distX = mouseX - cursorX;
            let distY = mouseY - cursorY;
            
            // 0.15 is the speed of the trailing circle
            cursorX += distX * 0.15;
            cursorY += distY * 0.15;
            
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;
            
            requestAnimationFrame(animateCursor);
        };
        animateCursor();
        
        // Add hover effects for interactive elements
        const hoverElements = document.querySelectorAll('a, button, .form-input, .scroll-indicator, .award-item, .achievement-main-img-wrap, .ambition-img-wrap');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
            });
        });
    }

    // ==========================================
    // 2. Header Scroll state & Sticky Behaviour
    // ==========================================
    const header = document.querySelector('.header');
    
    const checkScroll = () => {
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    };
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Initial check

    // ==========================================
    // 3. Mobile Navigation Menu Toggle
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            body.classList.toggle('mobile-nav-active');
        });
        
        // Close menu when links are clicked
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                body.classList.remove('mobile-nav-active');
            });
        });
    }

    // ==========================================
    // 4. Scroll triggered Animations (Fade In)
    // ==========================================
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeObserverOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Stop observing once it appears
            }
        });
    }, fadeObserverOptions);
    
    fadeElements.forEach(el => {
        fadeObserver.observe(el);
    });

    // ==========================================
    // 5. Active Navigation Link Tracker on Scroll
    // ==========================================
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');
    
    const sectionObserverOptions = {
        threshold: 0.4,
        root: null
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${id}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, sectionObserverOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ==========================================
    // 6. Contact Form Processing (Simulation)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form inputs
            const submitBtn = contactForm.querySelector('.form-submit-btn');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnIcon = submitBtn.querySelector('.btn-icon');
            
            const originalText = btnText.textContent;
            
            // Visual loading state
            btnText.textContent = "Sending...";
            btnIcon.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            
            // Simulate API request (1.5 seconds delay)
            setTimeout(() => {
                // Success message
                formFeedback.textContent = "Thank you, Latheekaa has received your message and will reach out to you shortly!";
                formFeedback.className = "form-feedback success";
                
                // Clear inputs
                contactForm.reset();
                
                // Revert button styling
                btnText.textContent = originalText;
                btnIcon.innerHTML = '<i class="fa-solid fa-arrow-right-long"></i>';
                submitBtn.disabled = false;
                
                // Clear message after 5 seconds
                setTimeout(() => {
                    formFeedback.textContent = "";
                    formFeedback.className = "form-feedback";
                }, 6000);
                
            }, 1500);
        });
    }
});
