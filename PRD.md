# PRD & Task Plan â€” Website Company Profile Condecip Mirror

**Draf:** 1 (23 Desember 2026)  
**Status:** Siap dieksekusi bertahap (step-by-step)  
**Pemilik:** Condecip Mirror

---

## 1. Ringkasan
Condecip Mirror adalah usaha baru penyewaan convex mirror dengan desain siap pakai dan custom. Aset awal: kaca mirror dan holder. Website company profile 1 halaman dibutuhkan untuk mengenalkan usaha, membangun kepercayaan, dan mengarahkan calon pelanggan ke WhatsApp.

## 2. Tujuan & Ukuran Keberhasilan (3 bulan pertama, usulan)
- Pengunjung memahami layanan dan kisaran harga tanpa harus bertanya dulu.
- Minimal **20 chat WhatsApp/bulan** berasal dari website.
- Minimal **5 pesanan/bulan** berasal dari chat tersebut.

## 3. Target Pengguna
- Calon pengantin/keluarga (properti foto wedding).
- Mahasiswa (sempro/sidang) dan teman yang memesankan.
- Pengunjung CFD & tempat jogging (kenal lewat lapak/konten).
- **Mayoritas mobile** â†’ tampilan mobile-first.

## 4. Keputusan Terkunci
| Item | Keputusan |
|---|---|
| Jenis | Website company profile **1 halaman** (single-page) |
| Stack | Statis: `index.html` + `styles.css` + `script.js` (tanpa framework/build) |
| Bahasa/tone | Indonesia, ramah & ceria |
| Area layanan | Jember |
| Domain | `condecipmirror.com` |
| Hosting | Netlify (static, HTTPS) |
| WhatsApp | `6281358609650` (wa.me link + pesan prefill) |
| Sosmed | Instagram & TikTok belum ada (placeholder â€œsegera hadirâ€, akan dibuat) |
| Warna frame produk | Merah â†’ jadi aksen utama brand di web |

**Template pesan WA (prefill):**  
`Halo Kak Condecip Mirror, saya mau tanya sewa convex mirror. Boleh info ketersediaan dan harganya?`  
**Link:** `https://wa.me/6287822503406?text=Halo%20Kak%20Condecip%20Mirror%2C%20saya%20mau%20sewa%20convex%20mirror.%0ANama%3A%20%0AAcara%20(wedding%2Fsempro%2FCFD%2Flainnya)%3A%20%0ADesain%3A%20%0ATanggal%20%26%20jam%3A%20%0ALokasi%3A%20%0ABoleh%20info%20ketersediaan%20dan%20total%20harganya%20ya%2C%20Kak.%20Terima%20kasih.`

## 5. Ruang Lingkup
**Termasuk (v1):** 1 halaman company profile, galeri, pricelist, CTA WhatsApp, info kontak & syarat sewa.  
**Belum termasuk:** form booking, kalender ketersediaan, pembayaran online, akun pelanggan, dashboard admin.

## 6. Struktur Halaman (Wajib / Nanti)
| # | Bagian | Isi | Prioritas |
|---|---|---|---|
| 1 | Beranda (Hero) | Nama, tagline â€œPantulkan Momen Serumuâ€, foto utama, CTA WhatsApp | Wajib |
| 2 | Tentang Kami | Cerita singkat usaha | Wajib |
| 3 | Layanan | Wedding, Sempro/Sidang, CFD & Komunitas, Custom Design | Wajib |
| 4 | Galeri Design | Scholar, White Bloom, Golden Vow, Sporty, Polos | Wajib |
| 5 | Pricelist | Harga â€œmulai dariâ€ tiap paket | Wajib |
| 6 | Cara Pesan | Pilih design â†’ chat admin â†’ bayar DP â†’ diantar/diambil | Wajib |
| 7 | Syarat Sewa | DP, ongkir, pembatalan, ganti rugi kerusakan | Wajib |
| 8 | Kontak | WhatsApp, Instagram, TikTok, area layanan (Jember) | Wajib |
| 9 | Testimoni | Ulasan asli pelanggan (tanpa klaim palsu) | Nanti (placeholder) |

## 7. Pricelist Awal (perkiraan, belum survei pasar)
| Paket | Durasi | Harga mulai dari |
|---|---|---:|
| CFD Fun | per sesi 5 menit | Rp5.000 |
| Sempro/Sidang (Scholar) | 2 jam | Rp75.000 |
| Polos | 3 jam | Rp90.000 |
| Wedding Classic (White Bloom) | 4 jam | Rp250.000 |
| Wedding Premium (Golden Vow) | 6 jam | Rp400.000 |
| Custom design | tambahan biaya | +Rp35.000 |

Catatan tampil di web: â€œHarga mulai dari, dapat berubah. Belum termasuk ongkir (jika ada).â€

## 8. Arah Desain (selaras frame merah)
- **Konsep:** bersih, ceria, foto produk sebagai fokus.
- **Palet:**
  - Background: `#FFFFFF` / hangat `#FFF9F8`
  - Teks utama: `#2B2B2B`; sekunder: `#6B6B6B`
  - Aksen utama (CTA/highlight, selaras frame): `#D94A4A` (hover `#C73E3E`)
  - Aksen lembut: blush `#FBEAEA`, peach `#FFD9D6` (badge)
- **UI:** rounded 12â€“16px, bayangan halus, whitespace lega, ikon SVG sederhana.
- **Font:** 1 keluarga sans bersih (Google Fonts, mis. Plus Jakarta Sans), 2â€“3 weight.
- **Aksesibilitas:** kontras aman, alt text, heading berurutan, target sentuh cukup besar.

## 9. Kebutuhan Teknis
- Mobile-first, cepat di jaringan seluler (tanpa lib berat).
- Gambar terkompresi (webp/jpg), `loading="lazy"` (hero eager), atribut width/height.
- Tombol WA selalu mudah dijangkau (floating) + prefill pesan.
- Harga/foto/nomor WA mudah diperbarui (1 lokasi jelas).
- SEO/share dasar: title, meta description, Open Graph, favicon, `lang="id"`.
- QR-ready: landing root `https://condecipmirror.com` (cocok untuk QR di holder).

## 10. Struktur File (target)
```text
/
  index.html
  styles.css
  script.js
  PRD.md
  assets/
    favicon.svg
    og-image.jpg
    hero.jpg
    gallery-scholar.jpg
    gallery-white-bloom.jpg
    gallery-golden-vow.jpg
    gallery-sporty.jpg
    gallery-polos.jpg
    logo.svg (opsional)
```

## 11. Materi yang Perlu Disiapkan (konten)
- [ ] Foto asli mirror + holder (hero) dan 5 foto galeri per desain.
- [ ] Logo/tulisan nama (jika ada).
- [ ] Handle Instagram & TikTok final.
- [x] Draft syarat sewa diisi (DP 50%, ongkir Jember, reschedule H-2/batal, ganti rugi) — bisa disesuaikan lagi.
- [ ] Domain `condecipmirror.com` siap (DNS) untuk dihubungkan ke Netlify.

---

## 12. Task Pengerjaan (Step-by-Step)

> Eksekusi **satu step per waktu**. Lanjut ke step berikutnya setelah step aktif disetujui/selesai.

### Step 1 â€” Fondasi proyek & kerangka HTML âœ…
- [x] Buat struktur file: `index.html`, `styles.css`, `script.js`, folder `assets/`.
- [x] Kerangka `index.html`: meta (lang id, viewport, title, description, OG dasar), link CSS/JS/font.
- [x] Markup semua section wajib (#beranda, #tentang, #layanan, #galeri, #harga, #cara-pesan, #syarat, #kontak) + navbar + footer + placeholder testimoni (tersembunyi/â€œsegera hadirâ€).
- [x] Semua copy Bahasa Indonesia sesuai PRD (placeholder jelas untuk data yang belum final).
- [x] CTA WA (nav/hero/kontak/floating) mengarah ke nomor & pesan prefill yang benar.
- **Output:** halaman bisa dibuka, konten lengkap (belum styling final).
- **Cek terima:** semua section ada; link WA benar ke `6287822503406`.

### Step 2 â€” Styling mobile-first (UI sesuai palet merah) âœ…
- [x] Implement `styles.css`: variabel palet, reset dasar, tipografi, layout container.
- [x] Style komponen: navbar sticky + hamburger mobile, hero, kartu layanan, grid galeri, tabel/kartu harga, langkah cara pesan, list syarat, kontak, footer, tombol WA floating.
- [x] Responsif (mobile 360px â†’ desktop), tanpa overflow horizontal.
- **Output:** tampilan bersih & ceria, mobile-first.
- **Cek terima:** nyaman dibuka di HP; CTA WA selalu mudah dijangkau.

### Step 3 â€” Interaksi JS ringan & aset placeholder âœ…
- [x] `script.js`: toggle menu mobile, smooth scroll anchor, lightbox galeri.
- [x] Konstanta `WA_NUMBER` & `WA_TEXT` di satu tempat.
- [x] Tambah aset placeholder: `favicon.svg`, `og-image`/`hero`/galeri placeholder (SVG) dengan nama file final agar mudah diganti.
- **Output:** interaksi dasar jalan; gambar tampil (placeholder).
- **Cek terima:** menu mobile jalan; galeri bisa dilihat; tidak ada error console (`node --check` lulus).

### Step 4 â€” Polish konten, SEO/share, & aksesibilitas âœ…
- [x] Rapikan copy final-placeholder, alt text, label, heading berurutan.
- [x] Lengkapi OG (`og:image`, `og:url` ke `https://condecipmirror.com`), canonical, twitter card, theme-color, favicon.
- [x] Pastikan lazy-load & ukuran gambar; cek performa dasar.
- **Output:** siap publish.
- **Cek terima:** meta lengkap; gambar lazy; tidak ada broken anchor; semua asset ref ada.

### Step 5 â€” Uji lokal & deploy Netlify
- [ ] Uji manual: semua anchor, semua tombol WA (prefill), tampilan 360px/768px/desktop, QR target URL.
- [ ] Siapkan deploy Netlify (drag-drop / connect repo) + catatan set domain `condecipmirror.com`.
- **Output:** site live di Netlify (+ panduan DNS domain).
- **Cek terima:** site terbuka via HTTPS; tombol WA & QR berfungsi di HP.

---

## 13. Definisi Selesai (v1)
- [ ] 9 section wajib tampil; testimoni tidak fiktif.
- [ ] Semua CTA WA membuka chat ke `6287822503406` dengan pesan terisi.
- [ ] Nyaman di HP, cepat, tanpa lib berat.
- [ ] Harga/foto/nomor WA mudah diubah (HTML/konstanta/assets).
- [ ] Ter-deploy di Netlify pada `condecipmirror.com` (atau subdomain Netlify sementara).

## 14. Risiko / Catatan
- Foto asli belum ada â†’ pakai placeholder dulu; kualitas foto sangat mempengaruhi kepercayaan.
- Syarat sewa (DP/ongkir/ganti rugi) belum final â†’ tampilkan placeholder jelas, jangan klaim pasti.
- Harga â€œmulai dariâ€ perlu validasi pasar.
- Domain `condecipmirror.com` harus dibeli & diarahkan DNS ke Netlify.

