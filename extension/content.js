// Content script untuk YouTube Music
let currentSong = null;
let isPlaying = false;

// Fungsi untuk mendapatkan informasi lagu
function getCurrentSongInfo() {
  const titleElement = document.querySelector('.title.style-scope.ytmusic-player-bar');
  const artistElement = document.querySelector('.byline.style-scope.ytmusic-player-bar a');
  const albumElement = document.querySelector('.byline.style-scope.ytmusic-player-bar a:nth-child(3)');
  const thumbnailElement = document.querySelector('.image.style-scope.ytmusic-player-bar img');
  const playButton = document.querySelector('#play-pause-button');
  
  if (!titleElement || !artistElement) return null;
  
  const songInfo = {
    title: titleElement.textContent.trim(),
    artist: artistElement.textContent.trim(),
    album: albumElement ? albumElement.textContent.trim() : '',
    thumbnail: thumbnailElement ? thumbnailElement.src : '',
    isPlaying: playButton ? playButton.getAttribute('aria-label') === 'Jeda' || playButton.getAttribute('aria-label') === 'Pause' : false,
    timestamp: Date.now(),
    url: window.location.href
  };
  
  return songInfo;
}

// Fungsi untuk mengirim data ke background script
function sendSongData(songData) {
  chrome.runtime.sendMessage({
    type: 'SONG_UPDATE',
    data: songData
  });
}

// Observer untuk mendeteksi perubahan
function observeChanges() {
  const observer = new MutationObserver(() => {
    const songInfo = getCurrentSongInfo();
    
    if (songInfo && (
      !currentSong || 
      currentSong.title !== songInfo.title || 
      currentSong.artist !== songInfo.artist ||
      currentSong.isPlaying !== songInfo.isPlaying
    )) {
      currentSong = songInfo;
      console.log('Song updated:', songInfo);
      sendSongData(songInfo);
    }
  });
  
  // Observe perubahan pada player bar
  const playerBar = document.querySelector('ytmusic-player-bar');
  if (playerBar) {
    observer.observe(playerBar, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['aria-label', 'title']
    });
  }
  
  // Observe perubahan pada body untuk menangkap navigasi
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

// Inisialisasi
function init() {
  // Tunggu sampai player bar tersedia
  const checkPlayerBar = setInterval(() => {
    const playerBar = document.querySelector('ytmusic-player-bar');
    if (playerBar) {
      clearInterval(checkPlayerBar);
      observeChanges();
      
      // Kirim data awal jika ada lagu yang sedang diputar
      const initialSong = getCurrentSongInfo();
      if (initialSong) {
        currentSong = initialSong;
        sendSongData(initialSong);
      }
    }
  }, 1000);
}

// Jalankan setelah DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Listen untuk perubahan URL (SPA navigation)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    setTimeout(init, 2000); // Delay untuk memastikan konten sudah dimuat
  }
}).observe(document, { subtree: true, childList: true });