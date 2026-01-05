// API endpoint untuk serve SVG Now Playing di /now-playing.svg
// Shared storage dengan music.js (dalam production gunakan database)
let currentSong = {
  title: 'No song playing',
  artist: 'Unknown',
  album: '',
  isPlaying: false,
  timestamp: Date.now(),
  thumbnail: ''
};

export default async function handler(req, res) {
  // Set headers untuk SVG
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  if (req.method === 'GET') {
    try {
      // Generate SVG dengan data terbaru
      const svg = generateNowPlayingSVG(currentSong);
      return res.status(200).send(svg);
    } catch (error) {
      console.error('Error generating SVG:', error);
      
      // Return default SVG jika error
      const defaultSvg = generateDefaultSVG();
      return res.status(200).send(defaultSvg);
    }
  }
  
  return res.status(405).send('<svg><text>Method not allowed</text></svg>');
}

// Fungsi untuk generate SVG
function generateNowPlayingSVG(songData) {
  const { title, artist, album, isPlaying } = songData;
  const status = isPlaying ? '▶️ Now Playing' : '⏸️ Paused';
  const maxLength = 35;
  
  const truncatedTitle = title.length > maxLength ? 
    title.substring(0, maxLength) + '...' : title;
  const truncatedArtist = artist.length > maxLength ? 
    artist.substring(0, maxLength) + '...' : artist;
  const truncatedAlbum = album && album.length > maxLength ? 
    album.substring(0, maxLength) + '...' : album;
  
  const escapeHtml = (text) => {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };
  
  const safeTitle = escapeHtml(truncatedTitle);
  const safeArtist = escapeHtml(truncatedArtist);
  const safeAlbum = truncatedAlbum ? escapeHtml(truncatedAlbum) : '';
  
  return `<svg width="450" height="140" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
    </filter>
  </defs>
  
  <rect width="450" height="140" fill="url(#bg)" rx="12" filter="url(#shadow)"/>
  
  <rect x="15" y="15" width="4" height="20" fill="${isPlaying ? '#4CAF50' : '#FF9800'}" rx="2"/>
  
  <text x="30" y="30" font-family="'Segoe UI', Arial, sans-serif" font-size="13" font-weight="500" fill="white" opacity="0.9">
    ${status}
  </text>
  
  <text x="20" y="60" font-family="'Segoe UI', Arial, sans-serif" font-size="18" font-weight="bold" fill="white">
    ${safeTitle}
  </text>
  
  <text x="20" y="85" font-family="'Segoe UI', Arial, sans-serif" font-size="15" fill="white" opacity="0.9">
    by ${safeArtist}
  </text>
  
  ${safeAlbum ? `<text x="20" y="105" font-family="'Segoe UI', Arial, sans-serif" font-size="13" fill="white" opacity="0.7">from ${safeAlbum}</text>` : ''}
  
  <text x="20" y="125" font-family="'Segoe UI', Arial, sans-serif" font-size="11" fill="white" opacity="0.6">
    Last updated: ${new Date().toLocaleString('id-ID')}
  </text>
  
  <g transform="translate(380, 25)">
    <circle cx="0" cy="0" r="20" fill="white" opacity="0.15"/>
    <text x="-8" y="6" font-family="Arial, sans-serif" font-size="20" fill="white" opacity="0.8">♪</text>
    ${isPlaying ? `
    <circle cx="0" cy="0" r="25" fill="none" stroke="white" stroke-width="1" opacity="0.3">
      <animate attributeName="r" values="20;30;20" dur="2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite"/>
    </circle>
    ` : ''}
  </g>
  
  <circle cx="400" cy="120" r="3" fill="white" opacity="0.3"/>
  <circle cx="415" cy="110" r="2" fill="white" opacity="0.2"/>
  <circle cx="425" cy="125" r="1.5" fill="white" opacity="0.4"/>
</svg>`;
}

function generateDefaultSVG() {
  return `<svg width="450" height="140" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#666;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#333;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <rect width="450" height="140" fill="url(#bg)" rx="12"/>
  
  <text x="20" y="60" font-family="'Segoe UI', Arial, sans-serif" font-size="18" font-weight="bold" fill="white">
    No music playing
  </text>
  
  <text x="20" y="85" font-family="'Segoe UI', Arial, sans-serif" font-size="15" fill="white" opacity="0.7">
    Waiting for YouTube Music data...
  </text>
  
  <text x="20" y="125" font-family="'Segoe UI', Arial, sans-serif" font-size="11" fill="white" opacity="0.6">
    ${new Date().toLocaleString('id-ID')}
  </text>
  
  <g transform="translate(380, 70)">
    <circle cx="0" cy="0" r="20" fill="white" opacity="0.1"/>
    <text x="-8" y="6" font-family="Arial, sans-serif" font-size="20" fill="white" opacity="0.3">♪</text>
  </g>
</svg>`;
}