// Initialize AOS
AOS.init({
    once: true,
    offset: 100,
    duration: 800,
    easing: 'ease-in-out',
});

// Navbar Scroll Effect
const navbar = document.getElementById('mainNav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-black', 'shadow');
        navbar.style.padding = '0.5rem 0';
    } else {
        // Keep background but maybe adjust padding or transparency if needed
        // For this design, we keep it consistent or make it transparent at very top if desired
        // But let's stick to the premium solid/semi-transparent look
        if(window.scrollY === 0) {
             navbar.style.padding = '1rem 0';
        }
    }
});
