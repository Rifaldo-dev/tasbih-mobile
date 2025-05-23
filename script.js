const packages = [
    {
        title: 'Paket Makanan',
        image: 'https://source.unsplash.com/400x300/?food-delivery',
        features: [
            'Pengiriman Makanan',
            'Packaging Aman',
            'Estimasi Cepat',
            'Harga mulai 5.000/km'
        ],
        price: 'Mulai 5.000/km'
    },
    {
        title: 'Paket Dokumen',
        image: 'https://source.unsplash.com/400x300/?document',
        features: [
            'Pengiriman Dokumen',
            'Aman & Terpercaya',
            'Express Service',
            'Harga mulai 5.000/km'
        ],
        price: 'Mulai 5.000/km'
    },
    {
        title: 'Paket Penumpang',
        image: 'https://source.unsplash.com/400x300/?passenger',
        features: [
            'Antar Jemput',
            'Driver Berpengalaman',
            'Perjalanan Nyaman',
            'Harga mulai 5.000/km'
        ],
        price: 'Mulai 5.000/km'
    }
];

// Remove unused packages

function orderPackage(packageName) {
    const modalHtml = `
        <div class="modal fade" id="orderModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Pesan ${packageName}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="orderForm" onsubmit="submitOrder(event, '${packageName}')">
                            <div class="mb-3">
                                <input type="text" class="form-control" id="nama" placeholder="Nama Lengkap" required>
                            </div>
                            <div class="mb-3">
                                <input type="tel" class="form-control" id="telepon" placeholder="Nomor Telepon" required>
                            </div>
                            <div class="mb-3">
                                <input type="text" class="form-control" id="alamatJemput" placeholder="Alamat Penjemputan" required>
                            </div>
                            <div class="mb-3">
                                <input type="text" class="form-control" id="alamatTujuan" placeholder="Alamat Tujuan" required>
                            </div>
                            <div class="mb-3">
                                <input type="number" class="form-control" id="jarak" placeholder="Perkiraan Jarak (KM)" required>
                            </div>
                            <div class="mb-3">
                                <textarea class="form-control" id="keterangan" rows="3" placeholder="Keterangan Tambahan"></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary w-100">Pesan via WhatsApp</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Tambahkan modal ke body jika belum ada
    if (!document.getElementById('orderModal')) {
        document.body.insertAdjacentHTML('beforeend', modalHtml);
    }

    // Inisialisasi modal
    const modal = new bootstrap.Modal(document.getElementById('orderModal'));
    modal.show();

    // Handle form submission
    document.getElementById('orderForm').onsubmit = function(e) {
        e.preventDefault();
        const nama = document.getElementById('nama').value;
        const telepon = document.getElementById('telepon').value;
        const alamatJemput = document.getElementById('alamatJemput').value;
        const alamatTujuan = document.getElementById('alamatTujuan').value;
        const keterangan = document.getElementById('keterangan').value;

        const text = `Halo, saya ingin memesan ${packageName}\n\nNama: ${nama}\nTelepon: ${telepon}\nAlamat Jemput: ${alamatJemput}\nAlamat Tujuan: ${alamatTujuan}\nKeterangan: ${keterangan}`;
        
        window.open(`https://wa.me/6283181222378?text=${encodeURIComponent(text)}`, '_blank');
        modal.hide();
    };
}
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
    if (!container) return;
    
    container.innerHTML = '';
    packages.forEach(pkg => {
        const card = document.createElement('div');
        card.className = 'col-lg-4 col-md-6 mb-4';
        card.innerHTML = `
            <div class="package-card animate__animated animate__fadeIn">
                <img src="${pkg.image}" alt="${pkg.title}" onerror="this.src='https://via.placeholder.com/400x300?text=Paket+Tidak+Tersedia'">
                <h3 class="mt-4">${pkg.title}</h3>
                <p class="price text-primary">${pkg.price}</p>
                <ul class="list-unstyled">
                    ${pkg.features.map(feature => `<li class="mb-2"><i class="bx bx-check text-success"></i> ${feature}</li>`).join('')}
                </ul>
                <div class="contact-buttons">
                    <button class="default-btn" onclick="orderPackage('${pkg.title}')">
                        <i class="bx bxl-whatsapp"></i> WhatsApp
                    </button>
                    <a href="tel:+6283181222378" class="default-btn btn-phone">
                        <i class="bx bx-phone"></i> Telepon
                    </a>
                </div>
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
        title: 'Pengiriman Makanan',
        description: 'Antar makanan aman dan cepat',
        icon: 'utensils'
    },
    {
        title: 'Pengiriman Dokumen',
        description: 'Kirim dokumen penting tepat waktu',
        icon: 'file-alt'
    },
    {
        title: 'Antar Jemput',
        description: 'Layanan antar jemput penumpang',
        icon: 'car'
    },
    {
        title: 'Pengiriman Barang',
        description: 'Kirim paket & barang aman',
        icon: 'box'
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
    const container = document.getElementById('serviceContainer');
    if (!container) return;
    
    services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'col-lg-3 col-md-6';
        card.innerHTML = `
            <div class="service-card" onclick="window.location.href='https://wa.me/6283181222378?text=Saya tertarik dengan layanan ${encodeURIComponent(service.title)}'">
                <i class="bx bx-${service.icon}"></i>
                <h3>${service.title}</h3>
                <p>${service.description}</p>
                <button class="default-btn">Pesan Sekarang</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function submitOrder(e, packageName) {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    const telepon = document.getElementById('telepon').value;
    const alamatJemput = document.getElementById('alamatJemput').value;
    const alamatTujuan = document.getElementById('alamatTujuan').value;
    const jarak = document.getElementById('jarak').value;
    const keterangan = document.getElementById('keterangan').value;
    
    const estimasiBiaya = jarak * 5000;
    
    const text = `Halo, saya ingin memesan ${packageName}\n\n` +
        `Nama: ${nama}\n` +
        `Telepon: ${telepon}\n` +
        `Alamat Jemput: ${alamatJemput}\n` +
        `Alamat Tujuan: ${alamatTujuan}\n` +
        `Jarak: ${jarak} KM\n` +
        `Estimasi Biaya: Rp ${estimasiBiaya.toLocaleString()}\n` +
        `Keterangan: ${keterangan}`;
    
    const whatsappURL = `https://wa.me/6283181222378?text=${encodeURIComponent(text)}`;
    window.open(whatsappURL, '_blank');
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('orderModal'));
    modal.hide();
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