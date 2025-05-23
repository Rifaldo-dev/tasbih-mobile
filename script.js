
// Services data
const services = [
    {
        title: 'IT Services',
        description: 'Hardware & Software Solutions',
        icon: 'computer'
    },
    {
        title: 'Electrical',
        description: 'Electrical Installation & Repair',
        icon: 'bolt'
    },
    {
        title: 'Civil Engineering',
        description: 'Construction & Maintenance',
        icon: 'building'
    },
    {
        title: 'General Services',
        description: 'Cleaning & Maintenance',
        icon: 'tools'
    }
];

// Load services
function loadServices() {
    const serviceGrid = document.querySelector('.service-grid');
    services.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.innerHTML = `
            <i class="fas fa-${service.icon}"></i>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;
        serviceGrid.appendChild(serviceCard);
    });
}

// Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(44, 62, 80, 0.9)';
    } else {
        navbar.style.background = 'var(--primary)';
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadServices();
});

// Form validation
const registerBtn = document.querySelector('.register-btn');
registerBtn.addEventListener('click', () => {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h2>Register Now</h2>
            <form id="registerForm">
                <input type="text" placeholder="Name" required>
                <input type="email" placeholder="Email" required>
                <input type="tel" placeholder="Phone" required>
                <button type="submit">Submit</button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
});
