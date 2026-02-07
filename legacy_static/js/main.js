document.addEventListener('DOMContentLoaded', () => {
    
    // Selectors
    const navbar = document.querySelector('.navbar');
    const fadeElements = document.querySelectorAll('.fade-in-up');
    
    // --- Navigation Scroll Effect ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Intersection Observer for Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // --- Hero Image/Video Loader (Optional Future Expansion) ---
    // Can add logic here to lazy load high-res assets

    console.log("L'Essence Luxury Experience Loaded");
});
