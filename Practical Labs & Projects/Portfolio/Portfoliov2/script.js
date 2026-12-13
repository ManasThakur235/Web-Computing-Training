// DOM Element References
const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');
const navLinkItems = document.querySelectorAll('.nav-links a');
const contactForm = document.querySelector('#contact-form');
const emailInput = document.querySelector('#email-input');
const formFeedback = document.querySelector('#form-feedback');

// 1. Mobile Menu Toggle
menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle between hamburger and close icon
    if (navLinks.classList.contains('active')) {
        menuIcon.classList.replace('fa-bars', 'fa-xmark');
    } else {
        menuIcon.classList.replace('fa-xmark', 'fa-bars');
    }
});

// 2. Auto-close mobile menu when a navigation item is clicked
navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            menuIcon.classList.replace('fa-xmark', 'fa-bars');
        }
    });
});

// 3. Close mobile menu if clicked outside
document.addEventListener('click', (e) => {
    if (!menuIcon.contains(e.target) && !navLinks.contains(e.target)) {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            menuIcon.classList.replace('fa-xmark', 'fa-bars');
        }
    }
});

// 4. Functional Contact Form with Validation
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValue) {
        showFeedback('Please enter your email address.', 'error');
        return;
    }

    if (!emailRegex.test(emailValue)) {
        showFeedback('Please enter a valid email format.', 'error');
        return;
    }

    // Success response simulation
    showFeedback(`Thank you! We received your message from ${emailValue}.`, 'success');
    contactForm.reset();

    // Clear feedback message after 5 seconds
    setTimeout(() => {
        formFeedback.textContent = '';
        formFeedback.className = 'form-feedback';
    }, 5000);
});

function showFeedback(message, type) {
    formFeedback.textContent = message;
    formFeedback.className = `form-feedback ${type}`;
}