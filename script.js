document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Leaflet Map Initialization
    // Coordinates provided: 25.163970803185894, 83.62652353676812
    const lat = 25.163970803185894;
    const lng = 83.62652353676812;
    
    // Initialize the map and set its view to our chosen geographical coordinates and a zoom level
    const map = L.map('hospital-map').setView([lat, lng], 14);
    
    // Add an OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Add a marker for the hospital
    const marker = L.marker([lat, lng]).addTo(map);
    
    // Add a popup to the marker
    marker.bindPopup("<b>Sri Balaji Life Line Hospital</b><br>Rural Healthcare Center.").openPopup();
});
