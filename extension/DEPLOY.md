# 🚀 Deploy YouTube Music to Vercel

## 📁 Struktur Project (ROOT LEVEL)

```
youtube-music-vercel/
├── api/
│   ├── music.js              # POST endpoint untuk data lagu
│   ├── now-playing.svg.js    # GET endpoint untuk SVG
│   └── status.js             # GET endpoint untuk status
├── public/
│   └── index.html            # Landing page
├── package.json              # Dependencies
├── vercel.json              # Konfigurasi Vercel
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
   - Deploy otomatis

### Opsi 3: Drag & Drop

1. **Zip semua file di ROOT level**
2. **Upload ke Vercel dashboard**
3. **Deploy**

## ⚙️ Konfigurasi Vercel

File `vercel.json` sudah dikonfigurasi dengan:

- **Rewrites**: `/now-playing.svg` → `/api/now-playing.svg`
- **CORS Headers**: Allow all origins untuk API
- **SVG Headers**: Content-Type dan Cache-Control

## 🎯 Endpoints Setelah Deploy

Setelah deploy, Anda akan mendapat URL seperti `https://your-app.vercel.app`:

- **POST** `/api/music` - Terima data dari ekstensi
- **GET** `/now-playing.svg` - SVG Now Playing
- **GET** `/api/status` - Status API
- **GET** `/` - Landing page

## 🔗 Konfigurasi Ekstensi

Setelah deploy berhasil:

1. Copy URL Vercel Anda (contoh: `https://your-app.vercel.app`)
2. Buka ekstensi YouTube Music to Vercel
3. Set endpoint: `https://your-app.vercel.app/api/music`
4. Test koneksi
5. Play musik di YouTube Music

## 🎨 Menggunakan SVG

### Di README GitHub:
```markdown
![Now Playing](https://your-app.vercel.app/now-playing.svg)
```

### Di HTML:
```html
<img src="https://your-app.vercel.app/now-playing.svg" alt="Now Playing" />
```

## 🐛 Troubleshooting

### Error: "routes cannot be present"
✅ **SUDAH DIPERBAIKI** - Menggunakan `rewrites` dan `headers` terpisah

### Error: "Function not found"
- Pastikan file API ada di folder `/api/`
- Cek nama file sesuai dengan endpoint

### CORS Error
- Headers CORS sudah dikonfigurasi di `vercel.json`
- Jika masih error, cek console browser

### SVG tidak muncul
- Akses langsung `/now-playing.svg` di browser
- Cek apakah data sudah dikirim dari ekstensi
- Lihat logs di Vercel dashboard

## 📊 Monitoring

- **Status**: `https://your-app.vercel.app/api/status`
- **Logs**: Vercel Dashboard → Functions → View Logs
- **Analytics**: Vercel Dashboard → Analytics

## 🔄 Update Deploy

Untuk update setelah perubahan kode:

```bash
vercel --prod
```

Atau jika menggunakan GitHub integration, push ke repository:

```bash
git add .
git commit -m "Update"
git push
```

## ✅ Checklist Deploy

- [ ] File ada di ROOT level (bukan di subfolder)
- [ ] `vercel.json` ada dan valid
- [ ] API files ada di folder `/api/`
- [ ] Static files ada di folder `/public/`
- [ ] Deploy berhasil tanpa error
- [ ] Test endpoint `/api/status`
- [ ] Test SVG `/now-playing.svg`
- [ ] Konfigurasi ekstensi dengan URL yang benar

## 🎉 Selesai!

Setelah deploy berhasil, API siap menerima data dari ekstensi dan generate SVG real-time!