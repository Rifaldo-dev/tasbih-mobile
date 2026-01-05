// API endpoint untuk cek status dan statistik
let stats = {
  totalRequests: 0,
  lastUpdate: null,
  startTime: Date.now()
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  if (req.method === 'GET') {
    stats.totalRequests++;
    
    const uptime = Date.now() - stats.startTime;
    const uptimeHours = Math.floor(uptime / (1000 * 60 * 60));
    const uptimeMinutes = Math.floor((uptime % (1000 * 60 * 60)) / (1000 * 60));
    
    return res.status(200).json({
      status: 'online',
      message: 'YouTube Music Vercel API is running',
      version: '1.0.0',
      uptime: {
        milliseconds: uptime,
        formatted: `${uptimeHours}h ${uptimeMinutes}m`
      },
      stats: {
        totalRequests: stats.totalRequests,
        lastUpdate: stats.lastUpdate
      },
      endpoints: {
        music: '/api/music',
        svg: '/now-playing.svg',
        status: '/api/status'
      },
      timestamp: new Date().toISOString()
    });
  }
  
  return res.status(405).json({ error: 'Method not allowed' });
}