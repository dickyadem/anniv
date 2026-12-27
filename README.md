# Cerita Kita

Website ulang tahun / kenangan romantis untuk pasangan, bertema **29 . 01 . 2026**.

Dirancang sebagai halaman one-page dengan banyak animasi scroll, galeri 3D, video cinema, dan pemutar musik dengan lirik sinkron.

---

## 📂 Struktur Berkas

```
romantic desaign/
├── index.html              # Halaman utama (semua section & markup)
├── style.css               # Styling lengkap (2041 baris)
├── script.js               # Kosong (placeholder)
├── teks.md                 # Daftar teks & saran revisi (humanize)
├── lirik.teks              # Kosong
├── README.md               # Dokumentasi proyek (file ini)
├── music.webm              # Musik latar (loop)
├── music1.mpeg
├── music2.mpeg
├── Overnight - Kita Lewati Berdua.lrc  # Lirik lagu dengan timestamp
├── foto/                   # Gambar asli
├── foto/web/               # Gambar yang dipakai di web (.webp)
├── video/web/              # Video yang dipakai di web (.mp4)
├── js-animations.js        # GSAP timeline & parallax hero
├── js-cinema.js            # Logic cinema reel + split carousel (Motion.js)
├── js-counter-letter.js    # Penghitung hari + lirik sinkron
├── js-gallery-effects.js   # Efek sticker klik + carousel 3D putar
├── js-hearts.js            # Canvas hati melayang di hero
├── js-intro.js             # Intro overlay (tirai) + animasi hero
├── js-lightbox.js          # Modal lightbox untuk galeri foto
├── js-sphere-gallery.js    # Galeri bola 3D (Fibonacci) + konstelasi
├── js-video-observer.js    # Play/pause video otomatis saat masuk layar
└── motion-enhancements.js  # Animasi fade-in-up (Motion.js)
```

---

## 🎬 Section-section di Halaman

| # | Section | Deskripsi |
|---|---------|-----------|
| 1 | **Hero** | Judul "Cerita Kita", tagline, tanggal 29.01.2026, overlay tirai (curtain) yang dibuka dengan klik, canvas hati melayang |
| 2 | **Counter** | Penghitung hari bersama sejak 29 Januari 2026 |
| 3 | **Split Section** | Teks kiri + carousel foto kanan (8 slide, autoplay 4 detik, indikator dots) |
| 4 | **Zoom Cinema** | Video sticky dengan overlay teks "Kuat bersama" |
| 5 | **Quote** | Kutipan: *"Kamu adalah rumah yang selalu membuatku ingin pulang."* |
| 6 | **Duo Photos** | Dua foto berdampingan dengan badge caption |
| 7 | **Strip / Photomatics** | Satu foto dalam frame strip |
| 8 | **Gallery** | Carousel 3D berputar (dapat di-drag, zoom dengan wheel) |
| 9 | **Video Section 2** | Video layar penuh |
| 10 | **3D Sphere Gallery & Journey** | Galeri bola 3D (Fibonacci sphere) + teks dinamis saat scroll |
| 11 | **Cinema Reel Showcase** | Pemilih video dengan thumbnail video (6 video) |
| 12 | **Lightbox Modal** | Pembuka foto besar dengan navigasi prev/next |
| 13 | **Intro Overlay** | Layar pembuka dengan tirai, seal, dan hint "sentuh untuk membuka" |
| 14 | **Music** | Tombol musik (toggle mute/unmute) dengan equalizer visual |
| 15 | **Floating Lyrics Bar** | Bar lirik sinkron dengan waktu putar lagu |
| 16 | **Closing** | "Semoga selamanya" |

---

## ⚙️ Teknologi & Library

- **GSAP + ScrollTrigger** — animasi scroll & parallax
- **anime.js** — animasi hero & partikel
- **Motion.js** (`motion@latest`) — animasi spring & scroll enhancements
- **Font:** Cormorant Garamond + DM Sans (Google Fonts)
- Semua JS diletakkan di root dengan atribut `defer` / `type="module"`

---

## 🚀 Cara Menjalankan

Ini adalah website statis (HTML/CSS/JS murni), tidak perlu build step.

1. Buka folder proyek di file explorer.
2. Double-klik `index.html`, atau
3. Buka dengan live server (misal extension *Live Server* di VS Code) untuk pengembangan yang lebih nyaman.

Catatan: Beberapa fitur (audio, video, IntersectionObserver) membutuhkan akses melalui `http://` (localhost) karena kebijakan browser mengenai autoplay dan file `file://`.

---

## 🎨 Kustomisasi

### Mengubah teks
Edit langsung di `index.html` atau lihat saran revisi di `teks.md` (kolom *Saran (humanize)*).

### Mengganti musik
Ganti file `music.webm` (atau `music1.mpeg` / `music2.mpeg`) dan sesuaikan `<source>` di:
- `index.html` → `<audio id="js-music">`

### Mengganti gambar / video
Ganti file di `foto/web/` atau `video/web/` lalu sesuaikan `src` di `index.html` dan file JS terkait (`js-sphere-gallery.js`, `js-cinema.js`, dll.).

### Mengubah tanggal
- Hero & closing: `index.html` (tanggal `29 . 01 . 2026`)
- Counter: `js-counter-letter.js` (`new Date('2026-01-29T00:00:00')`)

---

## 📄 Berkas Pendukung

- `teks.md` — Panduan editing teks agar lebih personal dan tidak kaku.
- `Overnight - Kita Lewati Berdua.lrc` — Lirik lagu resmi dengan timestamp yang disinkronkan di `js-counter-letter.js`.

---

## 📜 Lisensi

Proyek ini dibuat untuk pribadi / kenangan pasangan. Bebas untuk dimodifikasi sesuai kebutuhan.