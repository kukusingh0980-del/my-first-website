document.addEventListener("DOMContentLoaded", () => {
    // Dynamically set current year in footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Highlight active link in navbar for clean routes (/about, /login, etc.)
    const currentLocation = location.pathname;
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const path = currentLocation === "/" ? "/" : currentLocation.replace(/\/+$/, "");

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === path) {
            link.classList.add('active');
        }
    });

    // Simple newsletter form prevent default
    const subscribeBtn = document.getElementById('subscribeBtn');
    if(subscribeBtn) {
        subscribeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletterEmail');
            if(emailInput && emailInput.value) {
                alert('Thank you for subscribing to TechCars!');
                emailInput.value = '';
            }
        });
    }
});
