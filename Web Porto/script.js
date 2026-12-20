// ===============================
// ELEMENT SELECTORS
// ===============================

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('header');
const backToTop = document.querySelector('.back-to-top');


// ===============================
// MOBILE NAVIGATION
// ===============================

function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    document.body.classList.remove('menu-open');
}

if (menuToggle && navLinks) {

    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');

        menuToggle.classList.toggle('active', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );

        document.body.classList.toggle('menu-open', isOpen);
    });

    // Close menu after selecting a navigation link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMenu();
        }
    });

    // Close mobile menu when returning to desktop size
    window.addEventListener('resize', () => {
        if (window.innerWidth > 760) {
            closeMenu();
        }
    });
}


// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

function handleNavbarScroll() {
    if (!navbar) return;

    navbar.classList.toggle('scrolled', window.scrollY > 50);
}

window.addEventListener('scroll', handleNavbarScroll, {
    passive: true
});

handleNavbarScroll();


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
    '.section-heading, .about-text, .about-info, ' +
    '.skill-card, .experience-item, .project-card, .education-item'
);

const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if ('IntersectionObserver' in window && !prefersReducedMotion) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });

} else {

    // Show everything if animation is unsupported or disabled
    revealElements.forEach(element => {
        element.classList.add('show');
    });

}


// ===============================
// AUTOMATIC FOOTER YEAR
// ===============================

const yearElement = document.querySelector('#current-year');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ===============================
// BACK TO TOP BUTTON
// ===============================

function handleBackToTop() {
    if (!backToTop) return;

    backToTop.classList.toggle('visible', window.scrollY > 400);
}

window.addEventListener('scroll', handleBackToTop, {
    passive: true
});

handleBackToTop();

if (backToTop) {

    backToTop.addEventListener('click', () => {

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });

    });

}