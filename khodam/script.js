let currentSlide = 1;
const totalSlides = 6;

// Generate user-specific data
const khodamNames = [
  'Macan Putih', 'Naga Emas', 'Harimau Hitam', 'Elang Sakti', 'Singa Bersayap',
  'Garuda Merah', 'Ular Naga', 'Kuda Terbang', 'Serigala Biru', 'Banteng Emas',
  'Kerbau Putih', 'Burung Phoenix', 'Kura-kura Sakti', 'Kucing Hitam', 'Rusa Emas'
];
const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember', 'Ramadan'];
const khodamImages = [
  { img: './assets/images/iput.jpg', name: 'Iput' },
  { img: './assets/images/kak-gem.jpg', name: 'Kak Gem' },
  { img: './assets/images/sahroni.jpg', name: 'Sahroni' },
  { img: './assets/images/uni-bakwan.jpg', name: 'Uni Bakwan' }
];
const activities = [
  { label: 'Meditasi', unit: ' jam' },
  { label: 'Yoga Spiritual', unit: ' sesi' },
  { label: 'Puasa Sunah', unit: ' hari' },
  { label: 'Dzikir Malam', unit: ' malam' },
  { label: 'Sholat Tahajud', unit: ' kali' }
];
const mantrasTypes = [
  { label: 'Mantra Dibaca', unit: '' },
  { label: 'Ayat Suci', unit: '' },
  { label: 'Doa Harian', unit: '' },
  { label: 'Wirid Pagi', unit: '' },
  { label: 'Zikir Petang', unit: '' }
];
const energyTypes = [
  { label: 'Energi Terkumpul', unit: ' poin' },
  { label: 'Aura Spiritual', unit: ' level' },
  { label: 'Pahala Tersimpan', unit: ' poin' },
  { label: 'Berkah Didapat', unit: ' kali' },
  { label: 'Kebaikan Tercatat', unit: ' amalan' }
];

function generateHash() {
  const nav = navigator.userAgent + navigator.language + screen.width + screen.height;
  let hash = 0;
  for (let i = 0; i < nav.length; i++) {
    const char = nav.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

function seededRandom(seed) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function shuffleArray(array, seed) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(seededRandom(seed + i) * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

const userHash = generateHash();
const topKhodam = khodamNames[Math.floor(seededRandom(userHash) * khodamNames.length)];
const khodamCalls = Math.floor(seededRandom(userHash + 1) * 300) + 150;
const totalRituals = Math.floor(seededRandom(userHash + 2) * 500) + 500;

// Random activities
const selectedActivity = activities[Math.floor(seededRandom(userHash + 3) * activities.length)];
const activityValue = Math.floor(seededRandom(userHash + 4) * 400) + 200;

const selectedMantra = mantrasTypes[Math.floor(seededRandom(userHash + 5) * mantrasTypes.length)];
const mantraValue = Math.floor(seededRandom(userHash + 6) * 2000) + 800;

const selectedEnergy = energyTypes[Math.floor(seededRandom(userHash + 7) * energyTypes.length)];
const energyValue = Math.floor(seededRandom(userHash + 8) * 15000) + 5000;

const topMonth = months[Math.floor(seededRandom(userHash + 9) * months.length)];
const monthRituals = Math.floor(seededRandom(userHash + 10) * 200) + 100;
const shuffledKhodams = shuffleArray(khodamImages, userHash + 11);

// Update DOM with random data
window.addEventListener('DOMContentLoaded', () => {
  document.querySelector('[data-slide="2"] .title-medium').textContent = topKhodam;
  document.querySelector('[data-slide="2"] .stat-number').textContent = khodamCalls;
  document.querySelector('[data-slide="4"] .title-medium').textContent = totalRituals + ' Ritual';
  
  // Update stat rows with random activities
  const statRows = document.querySelectorAll('.stat-row');
  statRows[0].querySelector('span:first-child').textContent = selectedActivity.label;
  statRows[0].querySelector('.stat-value').textContent = activityValue + selectedActivity.unit;
  
  statRows[1].querySelector('span:first-child').textContent = selectedMantra.label;
  statRows[1].querySelector('.stat-value').textContent = mantraValue.toLocaleString('id-ID') + selectedMantra.unit;
  
  statRows[2].querySelector('span:first-child').textContent = selectedEnergy.label;
  statRows[2].querySelector('.stat-value').textContent = energyValue.toLocaleString('id-ID') + selectedEnergy.unit;
  
  document.querySelector('[data-slide="5"] .title-large').textContent = topMonth;
  document.querySelector('[data-slide="5"] .description').textContent = `Kamu paling aktif di bulan ${topMonth} dengan ${monthRituals} ritual spiritual`;
  
  // Update khodam cards with shuffled data
  const khodamCards = document.querySelectorAll('.khodam-card');
  shuffledKhodams.forEach((khodam, index) => {
    if (khodamCards[index]) {
      khodamCards[index].querySelector('img').src = khodam.img;
      khodamCards[index].querySelector('img').alt = khodam.name;
      khodamCards[index].querySelector('p').textContent = khodam.name;
    }
  });
});

function updateSlides() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  
  slides.forEach((slide, index) => {
    const slideNumber = index + 1;
    slide.classList.remove('active', 'prev');
    
    if (slideNumber === currentSlide) {
      slide.classList.add('active');
    } else if (slideNumber < currentSlide) {
      slide.classList.add('prev');
    }
  });
  
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index + 1 === currentSlide);
  });
}

function nextSlide() {
  if (currentSlide < totalSlides) {
    currentSlide++;
    updateSlides();
  }
}

function prevSlide() {
  if (currentSlide > 1) {
    currentSlide--;
    updateSlides();
  }
}

function goToSlide(slideNumber) {
  currentSlide = slideNumber;
  updateSlides();
}

function restartSlides() {
  currentSlide = 1;
  updateSlides();
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ') {
    nextSlide();
  } else if (e.key === 'ArrowLeft') {
    prevSlide();
  }
});

// Touch swipe support
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  if (touchEndX < touchStartX - 50) {
    nextSlide();
  }
  if (touchEndX > touchStartX + 50) {
    prevSlide();
  }
}
