// Popup script untuk YouTube Music to Vercel extension
let currentSong = null;

document.addEventListener('DOMContentLoaded', () => {
    // Load saved endpoint
    chrome.runtime.sendMessage({ type: 'GET_ENDPOINT' }, (response) => {
        if (response && response.endpoint) {
            document.getElementById('endpoint').value = response.endpoint;
        }
    });
    
    // Load current song info
    loadCurrentSong();
    
    // Event listeners
    document.getElementById('save-endpoint').addEventListener('click', saveEndpoint);
    document.getElementById('test-endpoint').addEventListener('click', testEndpoint);
    document.getElementById('refresh').addEventListener('click', loadCurrentSong);
    document.getElementById('send-now').addEventListener('click', sendCurrentSong);
    document.getElementById('toggle-dark').addEventListener('click', toggleDarkMode);
    
    // Auto refresh setiap 5 detik
    setInterval(loadCurrentSong, 5000);
});

function saveEndpoint() {
    const endpoint = document.getElementById('endpoint').value.trim();
    if (!endpoint) {
        addLog('❌ URL endpoint tidak boleh kosong');
        return;
    }
    
    try {
        new URL(endpoint); // Validasi URL
        chrome.runtime.sendMessage({ 
            type: 'SET_ENDPOINT', 
            endpoint: endpoint 
        }, (response) => {
            if (response && response.success) {
                addLog('✅ Endpoint berhasil disimpan');
            } else {
                addLog('❌ Gagal menyimpan endpoint');
            }
        });
    } catch (error) {
        addLog('❌ URL tidak valid');
    }
}

async function testEndpoint() {
    const endpoint = document.getElementById('endpoint').value.trim();
    if (!endpoint) {
        addLog('❌ Masukkan URL endpoint terlebih dahulu');
        return;
    }
    
    addLog('🔄 Testing endpoint...');
    
    try {
        const testData = {
            title: 'Test Song',
            artist: 'Test Artist',
            album: 'Test Album',
            isPlaying: true,
            timestamp: Date.now(),
            source: 'youtube-music-extension-test'
        };
        
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(testData)
        });
        
        if (response.ok) {
            addLog('✅ Test berhasil! Endpoint dapat menerima data');
        } else {
            addLog(`❌ Test gagal: ${response.status} ${response.statusText}`);
        }
    } catch (error) {
        addLog(`❌ Test error: ${error.message}`);
    }
}

function loadCurrentSong() {
    chrome.storage.local.get(['lastSong', 'lastSent'], (result) => {
        if (result.lastSong) {
            currentSong = result.lastSong;
            updateSongDisplay(result.lastSong);
            
            if (result.lastSent) {
                const lastSentTime = new Date(result.lastSent).toLocaleTimeString();
                document.getElementById('last-update').textContent = lastSentTime;
            }
        } else {
            document.getElementById('song-title').textContent = 'Tidak ada lagu';
            document.getElementById('song-artist').textContent = '-';
            document.getElementById('song-album').textContent = '-';
            document.getElementById('song-status').textContent = 'Tidak aktif';
            document.getElementById('last-update').textContent = '-';
        }
    });
}

function updateSongDisplay(song) {
    document.getElementById('song-title').textContent = song.title || '-';
    document.getElementById('song-artist').textContent = song.artist || '-';
    document.getElementById('song-album').textContent = song.album || '-';
    document.getElementById('song-status').textContent = song.isPlaying ? '▶️ Playing' : '⏸️ Paused';
}

function sendCurrentSong() {
    if (!currentSong) {
        addLog('❌ Tidak ada lagu untuk dikirim');
        return;
    }
    
    const endpoint = document.getElementById('endpoint').value.trim();
    if (!endpoint) {
        addLog('❌ Set endpoint terlebih dahulu');
        return;
    }
    
    addLog(`🔄 Mengirim: ${currentSong.title} - ${currentSong.artist}`);
    
    // Kirim via background script
    chrome.runtime.sendMessage({
        type: 'SONG_UPDATE',
        data: currentSong
    });
}

function addLog(message) {
    const logDiv = document.getElementById('log');
    const time = new Date().toLocaleTimeString();
    const logEntry = document.createElement('div');
    logEntry.innerHTML = `<span class="text-muted">[${time}]</span> ${message}`;
    
    // Hapus placeholder jika ada
    if (logDiv.querySelector('.text-muted:only-child')) {
        logDiv.innerHTML = '';
    }
    
    logDiv.appendChild(logEntry);
    logDiv.scrollTop = logDiv.scrollHeight;
    
    // Batasi jumlah log (max 50 entries)
    while (logDiv.children.length > 50) {
        logDiv.removeChild(logDiv.firstChild);
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    chrome.storage.local.set({ darkMode: isDark });
}

// Load dark mode preference
chrome.storage.local.get(['darkMode'], (result) => {
    if (result.darkMode) {
        document.body.classList.add('dark');
    }
});

// Listen untuk pesan dari background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'SONG_SENT') {
        addLog(`✅ Berhasil dikirim: ${message.song.title}`);
    } else if (message.type === 'SEND_ERROR') {
        addLog(`❌ Gagal mengirim: ${message.error}`);
    }
});
