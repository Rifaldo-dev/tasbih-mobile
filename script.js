const packages = [
    {
        title: 'Paket Basic',
        image: 'https://source.unsplash.com/400x300/?repair',
        features: [
            'Cuci AC Standard',
            'Service Komputer Basic',
            'Instalasi Jaringan Rumah'
        ],
        price: 'Mulai 200rb'
    },
    {
        title: 'Paket Premium',
        image: 'https://source.unsplash.com/400x300/?technician',
        features: [
            'Full Service AC',
            'Upgrade Komputer',
            'Setup Network Security'
        ],
        price: 'Mulai 500rb'
    },
    {
        title: 'Paket Business',
        image: 'https://source.unsplash.com/400x300/?business,tech',
        features: [
            'Maintenance Bulanan',
            'Setup Jaringan Kantor',
            'Instalasi CCTV'
        ],
        price: 'Mulai 1jt'
    }
];

function showLoading() {
    document.querySelector('.loading-overlay').style.display = 'flex';
}

function hideLoading() {
    document.querySelector('.loading-overlay').style.display = 'none';
}

function loadPackages() {
    const container = document.getElementById('packageContainer');
    packages.forEach(pkg => {
        const card = document.createElement('div');
        card.className = 'col-lg-4 col-md-6';
        card.innerHTML = `
            <div class="package-card" onclick="orderPackage('${pkg.title}')">
                <img src="${pkg.image}" alt="${pkg.title}">
                <h3>${pkg.title}</h3>
                <p class="price">${pkg.price}</p>
                <ul>
                    ${pkg.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                <button class="default-btn">Pesan Sekarang</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function orderPackage(packageName) {
    showLoading();
    setTimeout(() => {
        hideLoading();
        window.location.href = `https://wa.me/6283181222378?text=Saya%20tertarik%20dengan%20${encodeURIComponent(packageName)}`;
    }, 1000);
}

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

function sendToWhatsApp(e) {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    const telepon = document.getElementById('telepon').value;
    const layanan = document.getElementById('layanan').value;
    const pesan = document.getElementById('pesan').value;
    
    const text = `Halo, saya ${nama}\nTelepon: ${telepon}\nLayanan: ${layanan}\nPesan: ${pesan}`;
    const whatsappURL = `https://wa.me/6283181222378?text=${encodeURIComponent(text)}`;
    window.open(whatsappURL, '_blank');
}

function revealOnScroll() {
    const elements = document.querySelectorAll('.service-card, .package-card, .section-title');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        } else {
            element.style.opacity = '0';
            element.style.transform = 'translateY(50px)';
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    loadPackages();
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
    // Preloader
    window.addEventListener('load', function() {
        document.querySelector('.preloader').style.display = 'none';
    });

    // Mobile Menu
    const menuBtn = document.querySelector('.navbar-toggler');
    const navLinks = document.querySelector('.navbar-collapse');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Go Top Button
    const goTop = document.querySelector('.go-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            goTop.classList.add('active');
        } else {
            goTop.classList.remove('active');
        }
    });

    if (goTop) {
        goTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    loadServices();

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