# YouTube Music to Vercel Extension

Ekstensi browser yang mengirim data lagu yang sedang diputar di YouTube Music ke web statis di Vercel untuk generate SVG atau update konten.

## Fitur

- 🎵 Deteksi otomatis lagu yang sedang diputar di YouTube Music
- 📡 Kirim data real-time ke endpoint Vercel
- 🎨 Generate SVG "Now Playing" 
- 🌙 Dark mode support
- 📊 Log aktivitas dan monitoring
- ⚡ Heartbeat untuk keep-alive connection

## Instalasi

1. Clone atau download ekstensi ini
2. Buka Chrome/Edge dan pergi ke `chrome://extensions/`
3. Aktifkan "Developer mode"
4. Klik "Load unpacked" dan pilih folder ekstensi
5. Ekstensi akan muncul di toolbar browser

## Setup Vercel API

1. Buat project baru di Vercel
2. Buat file `/api/music.js` dengan kode dari `vercel-api-example.js`
3. Deploy project ke Vercel
4. Copy URL endpoint (contoh: `https://your-app.vercel.app/api/music`)

## Konfigurasi Ekstensi

1. Klik icon ekstensi di toolbar
2. Masukkan URL endpoint Vercel di field "Vercel Endpoint URL"
3. Klik "Simpan" untuk menyimpan konfigurasi
4. Klik "Test" untuk memastikan koneksi berhasil

## Cara Kerja

1. **Content Script** (`content.js`) - Berjalan di YouTube Music dan mendeteksi:
   - Judul lagu
   - Nama artist
   - Album
   - Status play/pause
   - Thumbnail (jika ada)

2. **Background Script** (`background.js`) - Mengirim data ke Vercel:
   - POST request ke endpoint yang dikonfigurasi
   - Heartbeat setiap 30 detik
   - Error handling dan retry logic

3. **Popup Interface** (`popup.html/js`) - Interface untuk:
   - Konfigurasi endpoint
   - Monitor status lagu saat ini
   - Log aktivitas
   - Manual trigger

## Data yang Dikirim

```json
{
  "title": "Nama Lagu",
  "artist": "Nama Artist", 
  "album": "Nama Album",
  "thumbnail": "URL thumbnail",
  "isPlaying": true,
  "timestamp": 1641234567890,
  "url": "https://music.youtube.com/watch?v=...",
  "source": "youtube-music-extension"
}
```

## Contoh Penggunaan

### Generate SVG Now Playing

API Vercel bisa generate SVG yang menampilkan lagu yang sedang diputar:

```javascript
// Di /api/music.js
const svg = generateNowPlayingSVG(songData);
// Simpan ke file atau return sebagai response
```

### Update README GitHub

```javascript
// Update README.md dengan lagu terbaru
const readmeContent = `
# My Profile
Currently listening to: **${songData.title}** by ${songData.artist}
`;
```

### Webhook ke Discord/Slack

```javascript
// Kirim notifikasi ke Discord
await fetch(DISCORD_WEBHOOK_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    content: `🎵 Now playing: **${songData.title}** by ${songData.artist}`
  })
});
```

## Troubleshooting

### Ekstensi tidak mendeteksi lagu
- Pastikan Anda berada di `music.youtube.com`
- Refresh halaman YouTube Music
- Cek console browser untuk error

### Data tidak terkirim ke Vercel
- Pastikan endpoint URL benar
- Cek CORS settings di API Vercel
- Test endpoint dengan tombol "Test"
- Lihat log di popup ekstensi

### Permission errors
- Pastikan manifest.json memiliki permission yang benar
- Reload ekstensi setelah perubahan

## Development

### File Structure
```
├── manifest.json       # Konfigurasi ekstensi
├── content.js          # Script yang berjalan di YouTube Music  
├── background.js       # Service worker untuk API calls
├── popup.html          # Interface popup
├── popup.js           # Logic popup
├── style.css          # Styling
└── icon.png           # Icon ekstensi
```

### Testing
1. Load ekstensi dalam developer mode
2. Buka YouTube Music dan play lagu
3. Cek popup untuk melihat data yang terdeteksi
4. Monitor network tab untuk API calls

## License

MIT License - bebas digunakan dan dimodifikasi.