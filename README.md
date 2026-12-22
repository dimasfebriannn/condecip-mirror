# Condecip Mirror — Company Profile

Landing page 1 halaman untuk **Condecip Mirror** (sewa convex mirror, Jember).  
Tagline: **Pantulkan Momen Serumu**.

## Demo / URL
- Production: https://condecip-mirror.netlify.app
- Area layanan: Jember, Jawa Timur

## Fitur
- Single-page mobile-first (HTML/CSS/JS statis, tanpa build)
- Section: Beranda, Tentang, Layanan, Galeri, Harga, Cara Pesan, Syarat Sewa, Kontak
- CTA WhatsApp (prefill pesan) + tombol floating
- Galeri dengan lightbox ringan
- SEO dasar (meta, Open Graph, canonical)

## Struktur Proyek
```text
.
├── index.html
├── styles.css
├── script.js
├── PRD.md
└── assets/
    ├── favicon.svg
    ├── og-image.svg
    ├── hero.svg
    └── gallery-*.svg        

## Menjalankan Lokal
Buka index.html langsung, atau jalankan server lokal:
py -m http.server 8000
# buka http://localhost:8000
## Cara Update Konten
- Nomor & template WhatsApp: edit konstanta WA_NUMBER dan WA_TEXT di script.js (sumber utama). Link WA di index.html juga bisa disamakan.
- Harga/paket: edit tabel di section #harga pada index.html.
- Syarat sewa (DP/ongkir/batal/ganti rugi): edit section #syarat pada index.html.
- Foto/galeri: ganti file di assets/ dengan nama yang sama (disarankan .jpg/.webp terkompresi, ratio 4:5 untuk galeri).
- Sosmed/kontak: edit section #kontak pada index.html.
- Warna/brand: edit variabel :root di styles.css (aksen utama --accent: #D94A4A).
## Deploy (Gratis) — Netlify
1. Push repo ke GitHub.
2. Netlify → Add new site → Import from Git → pilih repo.
3. Build command: (kosong), Publish directory: . 
4. Deploy. (Opsional) set nama site → condecip-mirror.netlify.app.
## Deploy (Gratis) — GitHub Pages (alternatif)
1. Push ke GitHub.
2. Settings → Pages → Source: Deploy from branch main / (root).
## Kontak
- WhatsApp: +62 878-2250-3406
- Lokasi: Jember, Jawa Timur
