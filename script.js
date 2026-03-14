/* ========================================
   SMOOTH SCROLLING & NAVIGATION
   ======================================== */

/**
 * Smooth scroll to a target section
 * @param {string} targetId - The ID of the target section
 */
function smoothScroll(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add smooth scroll behavior to all navigation links
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            smoothScroll(targetId);
        });
    });

    // Add subtle background color change on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(15, 23, 46, 0.98)';
            navbar.style.borderBottomColor = 'rgba(255, 122, 61, 0.2)';
        } else {
            navbar.style.backgroundColor = 'rgba(15, 23, 46, 0.95)';
            navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.05)';
        }
    });
});

/* ========================================
   FORM HANDLING & VALIDATION
   ======================================== */

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            showFormMessage('Please fill in all fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission (in a real application, this would send to a backend)
        const formData = {
            name: name,
            email: email,
            subject: subject,
            message: message,
            timestamp: new Date().toISOString()
        };
        
        console.log('Form submitted:', formData);
        
        // Show success message
        showFormMessage('Thank you! We\'ve received your message. We\'ll be in touch shortly.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.classList.remove('success', 'error');
            formMessage.textContent = '';
        }, 5000);
    });
}

/**
 * Display form message with styling
 * @param {string} message - The message to display
 * @param {string} type - 'success' or 'error'
 */
function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.classList.remove('success', 'error');
    formMessage.classList.add(type);
}

/* ========================================
   ACTIVE NAV LINK INDICATOR
   ======================================== */

/**
 * Update active navigation link based on scroll position
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.style.color = '#ff6b35';
            link.style.borderBottom = '2px solid #ff6b35';
        } else {
            link.style.borderBottom = 'none';
        }
    });
}

// Update active link on scroll and page load
window.addEventListener('scroll', updateActiveNavLink);
window.addEventListener('DOMContentLoaded', updateActiveNavLink);

/* ========================================
   BUTTON RIPPLE EFFECT
   ======================================== */

/**
 * Add ripple effect to buttons on click
 */
function addRippleEffect(button, event) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Apply ripple effect to all buttons (optional enhancement)
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.classList.contains('nav-link')) {
        // Ripple effect is handled by CSS transitions for better performance
    }
});

/* ========================================
   INTERSECTION OBSERVER FOR ANIMATIONS
   ======================================== */

/**
 * Animate elements as they come into view
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards and community items
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .community-item');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.6s cubic-bezier(0.23, 1, 0.320, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.23, 1, 0.320, 1) ${index * 0.1}s`;
        observer.observe(el);
    });
});

/* ========================================
   KEYBOARD NAVIGATION
   ======================================== */

/**
 * Enable keyboard navigation for better accessibility
 */
document.addEventListener('keydown', (e) => {
    // Escape key to close any open modals (if added in future)
    if (e.key === 'Escape') {
        // Handle escape key actions
    }
    
    // Tab key navigation is handled by browser by default
});

/* ========================================
   UTILITY FUNCTIONS
   ======================================== */

/**
 * Get URL parameter value
 * @param {string} param - Parameter name
 * @returns {string|null} - Parameter value or null
 */
function getUrlParameter(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

/**
 * Format phone number
 * @param {string} phone - Raw phone number
 * @returns {string} - Formatted phone number
 */
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
}

/* ========================================
   ERROR TRACKING (Optional - for debugging)
   ======================================== */

/**
 * Log errors in console for development
 */
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
});

// Prevent FOUC (Flash of Unstyled Content)
document.documentElement.style.visibility = 'visible';
