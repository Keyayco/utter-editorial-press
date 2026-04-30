document.addEventListener('DOMContentLoaded', () => {
    // Reveal animations using IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal');
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: stop observing once revealed
                // revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // Parallax animations
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    function updateParallax() {
        const scrolled = window.scrollY;
        const viewportHeight = window.innerHeight;
        const totalHeight = document.documentElement.scrollHeight;
        
        // Calculate scroll progress (0 to 1)
        const scrollProgress = scrolled / (totalHeight - viewportHeight);
        
        parallaxElements.forEach(el => {
            const range = parseFloat(el.getAttribute('data-parallax'));
            const yTransform = scrollProgress * range;
            el.style.transform = `translateY(${yTransform}px)`;
        });
        
        requestAnimationFrame(updateParallax);
    }

    // Initialize parallax loop
    if (parallaxElements.length > 0) {
        requestAnimationFrame(updateParallax);
    }
});
