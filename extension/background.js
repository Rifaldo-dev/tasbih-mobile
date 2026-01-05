// Background script untuk mengirim data ke Vercel
let vercelEndpoint = '';

// Load endpoint dari storage
chrome.storage.sync.get(['vercelEndpoint'], (result) => {
  if (result.vercelEndpoint) {
    vercelEndpoint = result.vercelEndpoint;
  }
});

// Listen untuk pesan dari content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'SONG_UPDATE') {
    sendToVercel(message.data);
  } else if (message.type === 'SET_ENDPOINT') {
    vercelEndpoint = message.endpoint;
    chrome.storage.sync.set({ vercelEndpoint: message.endpoint });
    sendResponse({ success: true });
  } else if (message.type === 'GET_ENDPOINT') {
    sendResponse({ endpoint: vercelEndpoint });
  }
});

// Fungsi untuk mengirim data ke Vercel
async function sendToVercel(songData) {
  if (!vercelEndpoint) {
    console.log('Vercel endpoint belum diset');
    return;
  }
  
  try {
    const response = await fetch(vercelEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...songData,
        source: 'youtube-music-extension'
      })
    });
    
    if (response.ok) {
      console.log('Data berhasil dikirim ke Vercel:', songData.title);
      
      // Simpan status terakhir
      chrome.storage.local.set({
        lastSong: songData,
        lastSent: Date.now()
      });
    } else {
      console.error('Gagal mengirim ke Vercel:', response.status);
    }
  } catch (error) {
    console.error('Error mengirim ke Vercel:', error);
  }
}

// Kirim ping setiap 30 detik jika ada lagu yang sedang diputar
setInterval(async () => {
  const result = await chrome.storage.local.get(['lastSong']);
  if (result.lastSong && result.lastSong.isPlaying) {
    // Kirim heartbeat
    if (vercelEndpoint) {
      try {
        await fetch(vercelEndpoint + '/heartbeat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type: 'heartbeat',
            timestamp: Date.now(),
            song: result.lastSong
          })
        });
      } catch (error) {
        console.error('Heartbeat error:', error);
      }
    }
  }
}, 30000);