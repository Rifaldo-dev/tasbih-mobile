// API endpoint untuk menerima data YouTube Music
// In-memory storage untuk demo (gunakan database untuk production)
let currentSong = {
  title: 'No song playing',
  artist: 'Unknown',
  album: '',
  isPlaying: false,
  timestamp: Date.now(),
  thumbnail: ''
};

export default async function handler(req, res) {
  // Set CORS headers untuk semua response
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Max-Age', '86400');
  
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
      
      // Update current song
      currentSong = {
        title: songData.title,
        artist: songData.artist,
        album: songData.album || '',
        isPlaying: songData.isPlaying || false,
        timestamp: songData.timestamp || Date.now(),
        thumbnail: songData.thumbnail || '',
        url: songData.url || ''
      };
      
      console.log('Updated song:', {
        title: currentSong.title,
        artist: currentSong.artist,
        isPlaying: currentSong.isPlaying,
        timestamp: new Date(currentSong.timestamp).toISOString()
      });
      
      return res.status(200).json({ 
        success: true, 
        message: 'Song data received and SVG generated',
        song: currentSong,
        svgUrl: '/now-playing.svg'
      });
      
    } catch (error) {
      console.error('Error processing song data:', error);
      return res.status(500).json({ 
        error: 'Internal server error',
        details: error.message
      });
    }
  }
  
  // GET request - return current song info
  if (req.method === 'GET') {
    return res.status(200).json({
      success: true,
      song: currentSong,
      lastUpdate: new Date(currentSong.timestamp).toISOString(),
      svgUrl: '/now-playing.svg'
    });
  }
  
  return res.status(405).json({ error: 'Method not allowed' });
}