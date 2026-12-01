# NEXUS — Website Portfolio Tim

Template website portfolio tim untuk studi kasus workshop **Git & GitHub 101**.

Dibuat dengan HTML, CSS, dan JavaScript murni — **tanpa framework**, tanpa
build step, tanpa dependency. Cukup buka `index.html` di browser.

> **Status: siap pakai.** Semua data sudah terisi data dummy — 6 anggota,
> 6 proyek, foto avatar, statistik, dan seluruh section. Website bisa langsung
> dibuka dan dipresentasikan tanpa mengubah apa pun.

---

## Cara Menjalankan

**Cara paling cepat:** klik dua kali `index.html`.

**Cara yang disarankan** (agar mirip kondisi server sungguhan):

```bash
# Python 3 (sudah terpasang di macOS/Linux)
python3 -m http.server 8000

# lalu buka http://localhost:8000
```

> Catatan: kalau membuka lewat `file://`, semua fitur tetap jalan. Hanya saja
> foto lokal dan beberapa perilaku browser bisa berbeda saat di-host.

---

## Struktur File

```
projek/
├── index.html     ← struktur halaman (5 section + 2 modal)
├── style.css      ← semua tampilan, animasi, dan responsivitas
├── script.js      ← data tim & proyek + seluruh logika interaktif
├── foto/          ← 6 foto avatar anggota (SVG)
│   ├── raka.svg   salsa.svg   bagas.svg
│   ├── nadia.svg  fajar.svg   intan.svg
└── README.md      ← file ini
```

File dipisah dengan sengaja agar mudah dipelajari dan di-*commit*
satu per satu selama workshop.

---

## Isi Website

| Section | Isi |
|---|---|
| **Hero** | Judul gradient, 3 statistik berjalan, kartu kode melayang, 3 chip |
| **Tim** | 6 kartu anggota berfoto — klik untuk modal profil lengkap |
| **Tentang** | Cerita tim, panel 4 angka, 3 pilar cara kerja |
| **Proyek** | 6 kartu + filter kategori + modal detail (masalah, solusi, fitur) |
| **Kontak** | Info kontak + form bervalidasi |

### Data dummy yang sudah terisi

**Anggota tim** — Raka Pratama (Team Lead & Backend), Salsabila Putri (UI/UX
Designer), Bagas Wirawan (Frontend), Nadia Kusuma (Data & Analytics), Fajar
Ramadhan (DevOps), Intan Maharani (Content & Docs). Masing-masing punya foto,
bio, 3 keahlian, dan tautan sosial.

**Proyek** — Sistem Informasi Akademik, Dashboard Analitik Penjualan, Aplikasi
Kasir Kedai Kopi, Portfolio Generator, Bot Pengingat Tugas, Desain Ulang Situs
Kampus. Masing-masing punya status, durasi, masalah, solusi, 4 fitur, dan stack.

---

## Bagian yang Perlu Kamu Edit

### 1. Tambah profilmu — `script.js` baris ~58

Buka `script.js`, cari `const teamMembers = [`. Salin satu objek `{ ... }`
yang sudah ada, tempel di bawahnya, lalu ubah isinya:

```js
{
  name: "Nama Kamu",
  role: "Peran Kamu",
  bio: "Deskripsi singkat, satu atau dua kalimat saja.",
  skills: ["Skill 1", "Skill 2", "Skill 3"],
  photo: "foto/nama.svg",   // atau "" untuk memakai emoji
  emoji: "🌟",              // cadangan bila foto kosong/gagal
  color: "cyan",            // violet | cyan | purple | teal | green | pink
  socials: {
    github: "https://github.com/username-kamu",
    linkedin: "https://linkedin.com/in/username-kamu",
    email: "email@kamu.com",
  },
}
```

**Jangan lupa beri tanda koma** di akhir objek sebelumnya. Ini kesalahan
paling umum saat pertama kali mengedit JavaScript.

### 2. Mengganti foto profil

1. Simpan fotomu di folder `foto/`, misalnya `foto/nama.jpg`
2. Isi field `photo: "foto/nama.jpg"`

Kalau nama file salah atau foto belum ada, avatar otomatis kembali
menampilkan emoji — tidak akan muncul gambar rusak.

### 3. Menambah proyek — `script.js` baris ~170

Cari `const projects = [`, lalu tambahkan objek baru dengan pola yang sama.
Field yang dipakai: `title`, `desc`, `cat`, `year`, `stack`, `emoji`, `color`,
`status`, `duration`, `role`, `problem`, `solution`, `features`, `link`.

### 4. Mengubah teks hero & section Tentang

Buka `index.html`, cari `<section class="hero" id="hero">` atau
`<section class="section section--alt" id="about">`.

### 5. Mengubah warna tema

Buka `style.css`, lihat bagian **01. Variabel Warna & Dasar** di paling atas.
Semua warna website diambil dari situ — ubah satu nilai, seluruh halaman
ikut berubah.

---

## Tema Terang & Gelap

Website punya dua tema. Tombol bulat di navbar (ikon ☀ / 🌙) untuk
mengganti tampilan kapan saja.

### Cara kerjanya

Tema disimpan di atribut `<html data-theme="dark">` atau
`<html data-theme="light">`. Seluruh warna di `style.css` membaca token
CSS (`--bg`, `--text`, `--surface`, dan seterusnya), jadi mengganti
atribut itu langsung mengubah seluruh halaman tanpa reload.

**Pilihan pengguna disimpan** di `localStorage` dengan kunci
`nexus-theme`, sehingga tema tetap sama saat halaman dibuka lagi.
Kalau pengguna belum pernah memilih, website otomatis mengikuti
pengaturan sistem operasi (`prefers-color-scheme`).

### Mengubah warna tema

Di `style.css` ada dua blok:

```css
:root { ... }                  /* tema gelap (default) */
[data-theme="light"] { ... }   /* tema terang */
```

Keduanya berisi daftar token yang sama. Untuk mengubah warna tema
terang, cukup ubah nilai token di blok kedua — tidak perlu menyentuh
satu pun aturan layout.

Contoh, mengganti latar tema terang menjadi krem:

```css
[data-theme="light"] {
  --bg: #fdfaf3;
}
```

### Menambah tema ketiga (opsional)

Salin blok `[data-theme="light"]`, ganti namanya, lalu sesuaikan nilainya:

```css
[data-theme="sepia"] {
  --bg: #f4ecd8;
  --text: #3b2f1e;
  /* ...token lainnya... */
}
```

Lalu di `script.js`, tambahkan pilihan tersebut pada fungsi
`getPreferredTheme()` dan tombol `themeToggle`.

### Catatan aksesibilitas

Seluruh teks di kedua tema sudah diuji memenuhi **WCAG AA** (rasio
kontras minimal 4.5:1). Nilai terendah: 4.71:1 pada label kategori
proyek di tema terang. Kalau kamu mengganti warna, periksa ulang
kontrasnya — ada banyak alat gratis seperti WebAIM Contrast Checker.

---

## Alur Latihan Git yang Disarankan

Ini urutan commit yang mencerminkan proses kerja tim sungguhan:

```bash
# 1. Simpan versi awal (sudah lengkap dengan data dummy)
git init
git add .
git commit -m "setup awal: struktur HTML, CSS, dan JS"

# 2. Ganti profil dengan data sendiri
git add script.js foto/
git commit -m "ganti profil [namamu]"

# 3. Push ke GitHub
git remote add origin https://github.com/username/repo-kamu.git
git branch -M main
git push -u origin main
```

Setiap anggota tim melakukan langkah 2 secara bergantian, sehingga riwayat
commit menampilkan siapa menambahkan apa dan kapan.

---

## Fitur yang Sudah Ada

| Fitur | Keterangan |
|---|---|
| **Tema terang & gelap** | Tombol di navbar, tersimpan, ikut preferensi sistem |
| Hero dinamis | Judul gradient, statistik berjalan, chip melayang |
| Kartu tim berfoto | Klik kartu → modal berisi profil lengkap |
| Filter proyek | Tombol kategori menyaring kartu tanpa reload |
| Detail proyek | Klik kartu → modal masalah, solusi, fitur, teknologi |
| Form kontak | Validasi nama, email, dan pesan di sisi klien |
| Efek parallax | Elemen bergerak lebih lambat dari scroll |
| Efek tilt 3D | Kartu kode miring mengikuti posisi kursor |
| Kursor kustom | Titik + cincin yang mengikuti kursor |
| Progress bar | Indikator posisi scroll di atas halaman |
| Animasi reveal | Elemen muncul saat masuk layar |
| Responsif | Diuji pada 390px, 768px, 1024px, dan 1440px |

Semua efek otomatis **nonaktif** di perangkat sentuh dan saat pengguna
mengaktifkan *reduce motion* di sistem operasinya.

---

## Catatan Teknis

- **Tanpa dependency** — tidak ada `npm install`, tidak ada `node_modules`
- **Tanpa build step** — file langsung bisa dibuka di browser
- **Aman dari XSS** — semua data yang di-render lewat JavaScript di-escape
  terlebih dahulu (lihat fungsi `escapeHtml` di `script.js`)
- **Aksesibel** — kartu bisa dibuka dengan keyboard (Tab + Enter), modal
  bisa ditutup dengan Escape, ada `aria-label` pada tombol penting
- **Foto avatar** berasal dari [DiceBear](https://dicebear.com) (lisensi CC0),
  dibuat khusus untuk data dummy ini

---

## Lisensi

Bebas dipakai dan dimodifikasi untuk keperluan belajar.
