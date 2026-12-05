# Satrio Aji Wibowo — Website Portofolio Pribadi

Website portofolio pribadi berbasis frontend untuk **Satrio Aji Wibowo**, mahasiswa D4 Teknik Telekomunikasi di Politeknik Negeri Semarang. Mengusung konsep **Dark Navy Technology** yang modern, profesional, dan responsif untuk menampilkan proyek rekayasa telekomunikasi, pengalaman magang NOC, pengalaman organisasi, aktivitas kepemimpinan, serta sertifikat terverifikasi.

## Gambaran Proyek

Portofolio ini terdiri dari 10 section terstruktur dan berjalan sepenuhnya tanpa backend atau database:

1. **Beranda / Hero** — Pengantar singkat, fokus bidang telekomunikasi, foto profil, serta tombol Unduh CV.
2. **Tentang Saya** — Profil akademik, fokus teknis, serta komitmen pengembangan diri dan kepemimpinan.
3. **Pendidikan** — D4 Teknik Telekomunikasi di Politeknik Negeri Semarang dan Teknik Elektronika Industri di SMK N 4 Semarang.
4. **Keahlian & Kompetensi** — Jaringan & infrastruktur, Wireless Communication, RF & optik, elektronika & Internet of Things (IoT), serta soft skills.
5. **Proyek Unggulan** — Lima proyek rekayasa (Smart Watch Health Monitoring, Network Design at Puskesmas Gringsing II, Microstrip Patch Antenna Design, FTTH Network Design & Simulation, dan Cellular Network Planning & Optimization) lengkap dengan modal detail.
6. **Pengalaman Profesional** — NOC Intern di ION Network (PT Parsaoran Global Datatrans).
7. **Pengalaman Organisasi** — Linimasa kronologis (terbaru ke terlama) di BEM POLINES dan UKM NEW PLBS FM.
8. **Kepemimpinan & Aktivitas** — Kartu aktivitas kepanitiaan (terbaru ke terlama) mencakup WARNA, GALAKSIAR, ABDIMAS, dan LKMM Madya.
9. **Sertifikat & Pencapaian** — Galeri 6 sertifikat dengan fitur lightbox untuk memperbesar dan navigasi antarsertifikat.
10. **Kontak** — Saluran kontak langsung (email, telepon/WhatsApp, Instagram, domisili), tautan Unduh CV, serta formulir pesan berbasis `mailto:`.

## Teknologi yang Digunakan

- **HTML5** — Struktur semantik dan atribut aksesibilitas ARIA (`index.html`).
- **CSS3** — CSS custom properties, CSS Grid/Flexbox, desain responsif lintas perangkat, dan transisi halus (`styles.css`).
- **Vanilla JavaScript** — Rendering dinamis data proyek dan sertifikat, kontrol modal & lightbox, animasi scroll reveal, indikator navigasi aktif, dan menu mobile (`script.js`).

## Fitur Website

- Navigasi sticky dengan indikator section aktif dan menu hamburger untuk perangkat mobile.
- Smooth scrolling dan tombol kembali ke atas (*back to top*).
- Animasi scroll reveal yang ringan (mendukung `prefers-reduced-motion`).
- Kartu proyek dengan tombol **Lihat Detail** yang membuka modal berisi gambaran proyek, tujuan, perangkat/spesifikasi, lingkup pekerjaan, hasil, catatan faktual, serta gambar dokumentasi (termasuk 2 dokumentasi terpisah untuk Atoll dan TEMS Investigation).
- Galeri sertifikat dengan **Lightbox** dan navigasi tombol serta keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).
- Tombol **Unduh CV** yang terhubung langsung ke `assets/documents/cv-satrio.pdf`.
- Siap di-deploy sebagai static site di Vercel tanpa proses build khusus.

## Struktur Folder

```text
personal-portofolio/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── certificates/
    │   ├── satrio-abdimas.png
    │   ├── satrio-hrd.jpg
    │   ├── satrio-linux.png
    │   ├── satrio-network.png
    │   ├── satrio-switching.png
    │   └── satrio-warna.png
    ├── documents/
    │   └── cv-satrio.pdf
    └── image/
        ├── atoll-bts-planning.jpg
        ├── ftth-network.jpg
        ├── microstrip-antenna.jpg
        ├── profile-placeholder.jpg
        ├── puskesmas-network.jpg
        ├── smart-watch-health.jpeg
        └── tems-handover.jpg
```

## Cara Menjalankan Secara Lokal

Anda dapat membuka `index.html` langsung di browser, atau menjalankan server lokal statis dari direktori root proyek:

### Menggunakan Node.js (`npx serve`)

```bash
npx serve .
```

### Menggunakan Python

```bash
python -m http.server 8080
```

Kemudian buka `http://localhost:8080` di browser.

### Menggunakan VS Code Live Server

Buka folder proyek di VS Code, lalu klik **Go Live** pada file `index.html`.

## Cara Deployment ke Vercel

Karena website ini menggunakan HTML, CSS, dan Vanilla JavaScript statis tanpa proses build:

### Opsi 1: Vercel CLI

1. Pastikan Vercel CLI terpasang (`npm i -g vercel`).
2. Jalankan perintah `vercel` pada direktori root proyek dan ikuti instruksi (kosongkan *Build Command* dan gunakan `.` sebagai *Output Directory*).
3. Jalankan `vercel --prod` untuk deployment produksi.

### Opsi 2: Vercel Dashboard (Integrasi Git)

1. Unggah proyek ke repositori GitHub, GitLab, atau Bitbucket.
2. Masuk ke [vercel.com](https://vercel.com), pilih **Add New Project**, lalu impor repositori tersebut.
3. Pilih **Framework Preset: Other** (tanpa build command khusus).
4. Klik **Deploy**.
