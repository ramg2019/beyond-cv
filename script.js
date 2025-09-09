// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = 80; // Account for fixed header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Header background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .template-card, .testimonial-card, .step');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Template preview interactions
document.addEventListener('DOMContentLoaded', () => {
    const templatePreviews = document.querySelectorAll('.template-preview');
    
    templatePreviews.forEach(preview => {
        preview.addEventListener('click', () => {
            // Add click animation
            preview.style.transform = 'scale(0.95)';
            setTimeout(() => {
                preview.style.transform = 'scale(1)';
            }, 150);
            
            // Here you would typically open a modal or navigate to template details
            console.log('Template clicked:', preview.parentElement.querySelector('h3').textContent);
        });
    });
});

// CTA Button interactions
document.addEventListener('DOMContentLoaded', () => {
    const ctaButtons = document.querySelectorAll('.btn-primary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = '50%';
            ripple.style.top = '50%';
            ripple.style.width = '100px';
            ripple.style.height = '100px';
            ripple.style.marginLeft = '-50px';
            ripple.style.marginTop = '-50px';
            ripple.style.pointerEvents = 'none';
            
            const originalPosition = button.style.position;
            button.style.position = 'relative';
            button.appendChild(ripple);
            
            setTimeout(() => {
                button.removeChild(ripple);
                button.style.position = originalPosition;
            }, 600);
            
            // Here you would typically handle the CTA action
            console.log('CTA button clicked');
        });
    });
});

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Testimonials auto-rotation (optional)
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function rotateTestimonials() {
    if (testimonials.length > 3) { // Only rotate if there are more than 3 testimonials
        testimonials.forEach((testimonial, index) => {
            if (index >= currentTestimonial && index < currentTestimonial + 3) {
                testimonial.style.display = 'block';
            } else {
                testimonial.style.display = 'none';
            }
        });
        
        currentTestimonial = (currentTestimonial + 3) % testimonials.length;
    }
}

// Uncomment the line below if you want auto-rotating testimonials
// setInterval(rotateTestimonials, 5000);

// Stats counter animation
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    const countUp = (element, target) => {
        const start = 0;
        const increment = target / 100;
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            element.textContent = Math.floor(current).toLocaleString() + (target >= 1000 ? '+' : '%');
            
            if (current >= target) {
                element.textContent = target.toLocaleString() + (target >= 1000 ? '+' : '%');
                clearInterval(timer);
            }
        }, 20);
    };
    
    // Observer for stats section
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statsNumbers = entry.target.querySelectorAll('.stat-number');
                statsNumbers.forEach((stat, index) => {
                    const targets = [50000, 95, 24]; // Corresponding to the stats
                    countUp(stat, targets[index]);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        statsObserver.observe(heroStats);
    }
}

// Initialize stats animation
document.addEventListener('DOMContentLoaded', animateStats);

// Mobile menu toggle (if you want to add mobile navigation)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('mobile-open');
}

// Add click handlers for navigation links
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
});

// Form validation (if you add forms later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Newsletter signup (placeholder)
function handleNewsletterSignup(email) {
    if (validateEmail(email)) {
        console.log('Newsletter signup:', email);
        // Here you would typically send the email to your backend
        return true;
    } else {
        console.log('Invalid email:', email);
        return false;
    }
}

// Contact form handler (placeholder)
function handleContactForm(formData) {
    console.log('Contact form submitted:', formData);
    // Here you would typically send the form data to your backend
}

// Performance optimization: Lazy loading for images
document.addEventListener('DOMContentLoaded', () => {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img.lazy');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
});

// Analytics tracking (placeholder)
function trackEvent(eventName, properties = {}) {
    console.log('Analytics event:', eventName, properties);
    // Here you would typically send events to your analytics service
}

// Track CTA clicks
document.addEventListener('DOMContentLoaded', () => {
    const ctaButtons = document.querySelectorAll('.btn-primary');
    ctaButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            trackEvent('cta_click', {
                button_text: button.textContent.trim(),
                button_position: index
            });
        });
    });
});

console.log('Beyond CV landing page loaded successfully! 🚀');