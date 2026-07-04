document.addEventListener('DOMContentLoaded', () => {

    // --- Dynamic Navigation Scroll States ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Responsive Drawer Navigation ---
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinksContainer = document.querySelector('.nav-links');
    const IndividualLinks = document.querySelectorAll('.nav-links a');

    const toggleMobileMenu = () => {
        mobileMenuBtn.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    };

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    IndividualLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinksContainer.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // --- Lightweight Scroll Reveal Animation (Intersection Observer API) ---
    const revealTargets = document.querySelectorAll('.scroll-reveal');
    
    const revealOptions = {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    };

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animates strictly once on entry loop
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    revealTargets.forEach(target => revealObserver.observe(target));

    // --- Elegant Form Event Interception ---
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Scaffolding input elements for future live dynamic pipelines
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Immediate UI validation feedback placeholder
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending Message... <i class="fa-solid fa-spinner fa-spin"></i>';
        
        setTimeout(() => {
            submitBtn.innerHTML = 'Message Sent! <i class="fa-solid fa-check"></i>';
            submitBtn.style.backgroundColor = '#10b981'; // Dynamic transition to Success Green
            contactForm.reset();
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                submitBtn.style.backgroundColor = ''; // Reverts cleanly to standard variable
            }, 3000);
        }, 1200);
    });
});