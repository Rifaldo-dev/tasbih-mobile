const services = [
    {
        title: 'Bidang IT',
        description: 'Instalasi & Perbaikan Hardware',
        icon: 'computer'
    },
    {
        title: 'Mechanical Electrical',
        description: 'Instalasi & Service AC, Listrik',
        icon: 'bolt'
    },
    {
        title: 'Bidang Sipil',
        description: 'Renovasi & Pembangunan',
        icon: 'building'
    },
    {
        title: 'Bidang Umum',
        description: 'Cleaning & Maintenance',
        icon: 'broom'
    }
];

const testimonials = [
    {
        name: 'Ahmad',
        text: 'Pelayanan sangat cepat dan profesional. Hasil kerja memuaskan!'
    },
    {
        name: 'Linda',
        text: 'Team yang sangat bertanggung jawab dan amanah dalam bekerja.'
    },
    {
        name: 'Budi',
        text: 'Harga terjangkau dengan kualitas pelayanan terbaik.'
    }
];

function loadServices() {
    const serviceGrid = document.querySelector('.service-grid');
    services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'feature-card';
        card.innerHTML = `
            <i class="fas fa-${service.icon}"></i>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;
        serviceGrid.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    loadServices();

    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(44, 62, 80, 0.9)';
        } else {
            navbar.style.background = 'var(--primary)';
        }
    });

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
});