// Main JavaScript for Aesthetic Precision Surgery Website

document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
            
            // Animate hamburger to X
            const spans = this.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Mobile Dropdown Toggle
    const dropdownParents = document.querySelectorAll('.has-dropdown, .has-megamenu');
    
    dropdownParents.forEach(parent => {
        const link = parent.querySelector('a');
        
        if (window.innerWidth <= 768) {
            link.addEventListener('click', function(e) {
                if (!parent.classList.contains('active')) {
                    e.preventDefault();
                    // Close other open dropdowns
                    dropdownParents.forEach(item => {
                        if (item !== parent) {
                            item.classList.remove('active');
                        }
                    });
                    parent.classList.toggle('active');
                }
            });
        }
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 && navMenu.classList.contains('active')) {
            if (!e.target.closest('.main-nav') && !e.target.closest('.mobile-menu-toggle')) {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
                
                // Close all dropdowns
                dropdownParents.forEach(parent => {
                    parent.classList.remove('active');
                });
            }
        }
    });
    
    // Consultation Modal
    const consultationModal = document.getElementById('consultationModal');
    const modalClose = document.querySelector('.modal-close');
    const navCta = document.querySelector('.nav-cta');
    
    // Function to open modal
    function openModal() {
        consultationModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Function to close modal
    function closeModal() {
        consultationModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Open modal when clicking navigation CTA
    if (navCta && consultationModal) {
        navCta.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '/contact/consultation.html') {
                e.preventDefault();
                openModal();
            }
        });
    }
    
    // Close modal when clicking close button or outside modal
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    consultationModal.addEventListener('click', function(e) {
        if (e.target === consultationModal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && consultationModal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Consultation Form Submission
    const consultationForm = document.getElementById('consultationForm');
    
    if (consultationForm) {
        consultationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const inputs = this.querySelectorAll('input, select, textarea');
            let isValid = true;
            
            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#dc3545';
                } else {
                    input.style.borderColor = '#e9ecef';
                }
            });
            
            if (isValid) {
                // In a real implementation, you would send the form data to a server
                // For demo purposes, we'll show a success message and reset the form
                alert('Thank you for your consultation request. Our team will contact you within 24 hours to schedule your appointment.');
                this.reset();
                closeModal();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
    
    // Testimonial Slider
    const testimonialSlider = document.querySelector('.testimonials-slider');
    
    if (testimonialSlider && testimonialSlider.children.length > 1) {
        const testimonials = Array.from(testimonialSlider.children);
        let currentIndex = 0;
        
        function showTestimonial(index) {
            testimonials.forEach((testimonial, i) => {
                testimonial.style.display = i === index ? 'block' : 'none';
            });
        }
        
        // Initialize
        showTestimonial(currentIndex);
        
        // Auto-rotate testimonials every 5 seconds
        setInterval(() => {
            currentIndex = (currentIndex + 1) % testimonials.length;
            showTestimonial(currentIndex);
        }, 5000);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                    const spans = mobileMenuToggle.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Sticky header on scroll
    const mainHeader = document.querySelector('.main-header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 200) {
            mainHeader.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            
            if (scrollTop > lastScrollTop && scrollTop > 400) {
                // Scrolling down
                mainHeader.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                mainHeader.style.transform = 'translateY(0)';
            }
        } else {
            mainHeader.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            mainHeader.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Animate elements on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.procedure-card, .feature, .testimonial');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animated elements
    document.querySelectorAll('.procedure-card, .feature, .testimonial').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    // Trigger once on load
    animateOnScroll();
    
    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {
                        img.src = src;
                        img.classList.remove('lazy');
                        observer.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
    }
});