# 🚀 Deploy YouTube Music to Vercel

## ⚠️ PENTING: Node.js Version Fix

Jika mendapat error **"Found invalid Node.js Version: "24.x""**, gunakan salah satu solusi ini:

### Solusi 1: Update vercel.json (SUDAH DIPERBAIKI)
File `vercel.json` sudah ditambahkan konfigurasi Node.js 18.x:
```json
{
  "functions": {
    "api/**/*.js": {
      "runtime": "@vercel/node@18.x"
    }
  }
}
```

### Solusi 2: Set via Vercel Dashboard
1. Buka project di Vercel Dashboard
2. Go to **Settings** → **General**
3. Scroll ke **Node.js Version**
4. Pilih **18.x**
5. Save dan redeploy

### Solusi 3: Gunakan konfigurasi minimal
Jika masih error, gunakan vercel-simple.json:
```bash
mv vercel.json vercel-backup.json
mv vercel-simple.json vercel.json
vercel --prod
```

## 📁 Struktur Project (ROOT LEVEL)

```
youtube-music-vercel/
├── api/
│   ├── music.js              # POST endpoint untuk data lagu
│   ├── now-playing.svg.js    # GET endpoint untuk SVG
│   └── status.js             # GET endpoint untuk status
├── public/
│   └── index.html            # Landing page
├── package.json              # Dependencies (Node 18.x)
├── vercel.json              # Konfigurasi Vercel (FIXED)
├── vercel-simple.json       # Konfigurasi minimal (backup)
├── .gitignore               # Git ignore
└── DEPLOY.md                # Panduan deploy ini
```

## 🔧 Cara Deploy

### Opsi 1: Vercel CLI (Recommended)

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login ke Vercel:**
```bash
vercel login
```

3. **Deploy dari ROOT directory:**
```bash
# Pastikan Anda di root directory (bukan di vercel-project/)
vercel --prod
```

### Opsi 2: GitHub Integration

1. **Push ke GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/youtube-music-vercel.git
git push -u origin main
```

2. **Connect di Vercel Dashboard:**
   - Buka [vercel.com](https://vercel.com)
   - Import GitHub repository
   - **PENTING**: Set Node.js Version ke 18.x di Settings
   - Deploy otomatis

### Opsi 3: Drag & Drop

1. **Zip semua file di ROOT level**
2. **Upload ke Vercel dashboard**
3. **Set Node.js Version ke 18.x di Settings**
4. **Deploy**

## 🎯 Quick Fix Commands

Jika deploy gagal, coba command ini:

```bash
# Opsi 1: Deploy dengan konfigurasi yang sudah diperbaiki
vercel --prod

# Opsi 2: Jika masih error, gunakan konfigurasi minimal
mv vercel.json vercel-backup.json
mv vercel-simple.json vercel.json
vercel --prod

# Opsi 3: Deploy tanpa konfigurasi sama sekali
rm vercel.json
vercel --prod
```

## ✅ Masalah yang Sudah Diperbaiki:

1. ✅ **Node.js Version**: Set ke 18.x di vercel.json dan package.json
2. ✅ **Routes Error**: Menggunakan `rewrites` dan `headers` terpisah
3. ✅ **CORS Headers**: Dikonfigurasi untuk semua API endpoints
4. ✅ **SVG Endpoint**: `/now-playing.svg` via rewrite
5. ✅ **Dependencies**: Dihapus dependency yang tidak perlu

## 🎯 Endpoints Setelah Deploy

- **POST** `/api/music` - Terima data dari ekstensi
- **GET** `/now-playing.svg` - SVG Now Playing
- **GET** `/api/status` - Status API
- **GET** `/` - Landing page

## 🔗 Konfigurasi Ekstensi

Setelah deploy berhasil:

1. Copy URL Vercel: `https://your-app.vercel.app`
2. Set di ekstensi: `https://your-app.vercel.app/api/music`
3. Test dan play musik di YouTube Music

## 🎉 Selesai!

Project siap deploy dengan Node.js 18.x dan konfigurasi yang benar!