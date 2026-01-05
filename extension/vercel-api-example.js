// Contoh API route untuk Vercel
// Simpan file ini sebagai /api/music.js di project Vercel Anda

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  if (req.method === 'POST') {
    try {
      const songData = req.body;
      
      // Validasi data
      if (!songData.title || !songData.artist) {
        return res.status(400).json({ 
          error: 'Title and artist are required' 
        });
      }
      
      // Log data yang diterima
      console.log('Received song data:', {
        title: songData.title,
        artist: songData.artist,
        album: songData.album,
        isPlaying: songData.isPlaying,
        timestamp: new Date(songData.timestamp).toISOString()
      });
      
      // Di sini Anda bisa:
      // 1. Simpan ke database
      // 2. Generate SVG
      // 3. Update file statis
      // 4. Trigger webhook
      
      // Contoh generate SVG sederhana
      const svg = generateNowPlayingSVG(songData);
      
      // Simpan SVG ke file atau database
      // await saveToFile('now-playing.svg', svg);
      
      return res.status(200).json({ 
        success: true, 
        message: 'Song data received',
        svg: svg
      });
      
    } catch (error) {
      console.error('Error processing song data:', error);
      return res.status(500).json({ 
        error: 'Internal server error' 
      });
    }
  }
  
  // GET request - return current song info
  if (req.method === 'GET') {
    // Return last known song or default
    return res.status(200).json({
      message: 'YouTube Music API endpoint is working',
      lastUpdate: new Date().toISOString()
    });
  }
  
  return res.status(405).json({ error: 'Method not allowed' });
}

// Fungsi untuk generate SVG
function generateNowPlayingSVG(songData) {
  const { title, artist, album, isPlaying } = songData;
  const status = isPlaying ? '▶️ Now Playing' : '⏸️ Paused';
  const maxLength = 30;
  
  // Truncate text jika terlalu panjang
  const truncatedTitle = title.length > maxLength ? 
    title.substring(0, maxLength) + '...' : title;
  const truncatedArtist = artist.length > maxLength ? 
    artist.substring(0, maxLength) + '...' : artist;
  
  return `
<svg width="400" height="120" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Background -->
  <rect width="400" height="120" fill="url(#bg)" rx="10"/>
  
  <!-- Status -->
  <text x="20" y="25" font-family="Arial, sans-serif" font-size="12" fill="white" opacity="0.8">
    ${status}
  </text>
  
  <!-- Title -->
  <text x="20" y="50" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="white">
    ${truncatedTitle}
  </text>
  
  <!-- Artist -->
  <text x="20" y="70" font-family="Arial, sans-serif" font-size="14" fill="white" opacity="0.9">
    ${truncatedArtist}
  </text>
  
  <!-- Album (if available) -->
  ${album ? `<text x="20" y="90" font-family="Arial, sans-serif" font-size="12" fill="white" opacity="0.7">${album.length > maxLength ? album.substring(0, maxLength) + '...' : album}</text>` : ''}
  
  <!-- Timestamp -->
  <text x="20" y="110" font-family="Arial, sans-serif" font-size="10" fill="white" opacity="0.6">
    Last updated: ${new Date().toLocaleString()}
  </text>
  
  <!-- Music note icon -->
  <circle cx="360" cy="30" r="15" fill="white" opacity="0.2"/>
  <text x="355" y="35" font-family="Arial, sans-serif" font-size="16" fill="white">♪</text>
</svg>`.trim();
}