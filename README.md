# Portofolio Teknis — Ridho Gustiawan

Website portofolio statis (v1) bertema *Industrial Dossier* yang merangkum profil, keahlian perangkat, 15 dokumentasi proyek lapangan **IT Infrastructure & ELV**, pengalaman kerja, pendidikan, serta sertifikasi **Ridho Gustiawan**.

- **Live Demo:** https://portofolio-ridho-gustiawan.vercel.app/
- **CV Terbaru:** [`assets/docs/CV_Ridho_Gustiawan.pdf`](assets/docs/CV_Ridho_Gustiawan.pdf)

---

## Fitur Utama

- **Arsip Proyek Interaktif (Single Source of Truth):** 15 dokumentasi proyek lapangan di-render dinamis dari satu sumber data di `script.js` lengkap dengan filter kategori (*Jaringan & Kabel*, *Surveillance CCTV*, *IP PBX & TOA*, *Hardware & Sistem*) dan penghitung otomatis.
- **Modal Detail Aksesibel:** Dilengkapi navigasi `Prev / Next`, dukungan keyboard (`Esc`, `←`, `→`), serta fokus yang terjaga.
- **Export Dossier PDF:** Tombol cetak khusus dengan `@media print` A4 (layout 2×2 kartu per halaman) yang memuat gambar secara otomatis sebelum dicetak.
- **Pendidikan & Sertifikasi:** Sinkron dengan CV terbaru (S1 Teknik Informatika UIKA Bogor + 7 sertifikasi dari Cisco Networking Academy, BNSP, Udemy, dan Dicoding).
- **Responsif & Ringan:** Tanpa framework/bundler berat, dilengkapi menu navigasi mobile, animasi *scroll reveal*, dan meta SEO Open Graph.

---

## Tech Stack (v1)

- **HTML5** semantik + Open Graph / Twitter meta tags
- **CSS3** (Custom Properties, CSS Grid/Flexbox, `@media print` A4)
- **Vanilla JavaScript (ES6+)** tanpa dependensi eksternal

---

## Struktur Direktori

```text
portofolio-ridho-gustiawan/
├── index.html                        # Struktur halaman utama & metadata SEO
├── styles.css                        # Tema Industrial Dossier, responsif & print A4
├── script.js                         # Data proyek, filter, modal, print & mobile nav
├── robots.txt                        # Aturan crawler mesin pencari
├── sitemap.xml                       # Peta situs dasar
├── LICENSE                           # Lisensi kode & pengecualian aset pribadi
├── .gitignore                        # Pengecualian file lokal/OS/editor
├── .editorconfig                     # Konsistensi format kode
├── .vscode/
│   └── extensions.json               # Rekomendasi ekstensi editor (Open VSX)
└── assets/
    ├── docs/
    │   └── CV_Ridho_Gustiawan.pdf    # CV terbaru
    └── images/                       # Foto profil & 15 dokumentasi lapangan (.jpg)
```

---

## Menjalankan Secara Lokal

Karena ini proyek web statis murni tanpa build step, kamu bisa langsung membuka `index.html` di browser atau menjalankan server lokal sederhana:

```bash
# Menggunakan Python 3
python3 -m http.server 8000

# Atau menggunakan Node.js
npx serve .
```

Lalu buka `http://localhost:8000` di browser.

---

## Rencana Pengembangan (v2)

Versi berikutnya direncanakan berkembang menjadi **Personal Branding Hub** lintas bidang (*IT Infrastructure & ELV*, *GIS / WebGIS*, *Web & Sistem Informasi*, *Homelab*, dan *Blog Teknis*) dengan **Portal Admin + Page Builder** agar pengelolaan konten dan halaman baru bisa dilakukan langsung tanpa menyentuh kode, siap di-deploy mandiri dengan domain pribadi.

---

## Lisensi & Hak Cipta

- **Kode Sumber** (`index.html`, `styles.css`, `script.js`): dilisensikan di bawah [MIT License](LICENSE).
- **Aset Pribadi & Konten** (foto di `assets/images/`, file CV di `assets/docs/`, nama, dan detail identitas pribadi): **All Rights Reserved** — tidak diizinkan untuk disalin, dipublikasikan ulang, atau digunakan atas nama pihak lain tanpa izin tertulis dari pemilik.
