# LAIBO — Perpustakaan Hybrid Digital & Fisik

> _Your Library, Anywhere._

LAIBO adalah prototype web perpustakaan hybrid yang menggabungkan dua layanan dalam satu antarmuka: **Pinjam Digital** untuk koleksi e-book dan **Reservasi Buku Fisik** untuk koleksi cetak di cabang perpustakaan. Aplikasi memiliki dua area, yaitu area **anggota** dan area **pengelola** (Petugas dan Administrator).

> **Catatan penting:** LAIBO adalah prototype front-end. Seluruh data dan transaksi hanyalah **simulasi** di browser. Tidak ada backend, database, API eksternal, maupun autentikasi sungguhan.

## Daftar Isi

- [Tentang LAIBO](#tentang-laibo)
- [Tujuan Project & Tim Pengembang](#tujuan-project--tim-pengembang)
- [Fitur Utama](#fitur-utama)
- [Peran Pengguna & Area Aplikasi](#peran-pengguna--area-aplikasi)
- [Teknologi](#teknologi)
- [Prasyarat](#prasyarat)
- [Menjalankan Aplikasi](#menjalankan-aplikasi)
- [Arsitektur Aplikasi](#arsitektur-aplikasi)
- [Struktur Folder](#struktur-folder)
- [Penjelasan Modul Penting](#penjelasan-modul-penting)
- [Data & Alur Kerja](#data--alur-kerja)
- [Mengelola Koleksi](#mengelola-koleksi)
- [Cakupan Prototype & Batasan Teknis](#cakupan-prototype--batasan-teknis)
- [Catatan Tambahan](#catatan-tambahan)

## Tentang LAIBO

Istilah _hybrid_ pada LAIBO berarti satu sistem melayani dua jalur pemanfaatan koleksi:

| Jalur           | Istilah di antarmuka     | Cara kerja                                                                                                 |
| --------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Koleksi digital | **Pinjam Digital**       | Anggota meminjam akses e-book, membacanya di reader bawaan, lalu pinjaman berakhir sesuai masa pinjam.     |
| Koleksi fisik   | **Reservasi Buku Fisik** | Anggota mereservasi buku di cabang tertentu, mengambilnya di perpustakaan, lalu mengembalikannya langsung. |

Sebuah judul dapat tersedia dalam salah satu atau kedua format. Pada data contoh saat ini, 31 judul buku tersedia di dua cabang (Cabang Pusat dan Cabang Timur, Palembang): 29 judul punya koleksi digital, 22 punya koleksi fisik, dan 20 di antaranya tersedia dalam kedua format.

Rancangan konsep dan spesifikasi prototype dijelaskan lebih lengkap di [`docs/LAIBO_Blueprint_Prototype.md`](docs/LAIBO_Blueprint_Prototype.md).

## Tujuan Project & Tim Pengembang

Project ini dibuat untuk memenuhi tugas akhir mata kuliah **Pengantar Teknologi Informasi** yang dibimbing oleh dosen pengampu **Ibu Iin Seprina, M. Kom.**

**Kelompok 3**

| Nama Anggota               |      NIM       |
| -------------------------- | :------------: |
| Afi Canessya               | 09021282631071 |
| Nayla Mufida Rachman       | 09021282631075 |
| M. Brilliant Faezanu Akbar | 09021282631117 |
| M. Dava Amerta             | 09021282631109 |
| M. Satria Firjatullah      | 09021282631100 |
| Sayyid Naufal Amani        | 09021282631103 |

Program Studi Teknik Informatika, Fakultas Ilmu Komputer, Universitas Sriwijaya, Tahun 2026.

## Fitur Utama

**Area anggota**

- Pendaftaran dan masuk (simulasi), serta halaman Beranda dengan rekomendasi, kategori, dan koleksi terbaru.
- Pencarian dengan filter lanjutan (kategori, bidang ilmu, bahasa, dan lainnya) serta pilihan pengurutan.
- Detail buku dengan jalur Pinjam Digital dan Reservasi Buku Fisik yang terpisah, tab informasi (termasuk ulasan), dan rekomendasi buku serupa.
- Pinjam Digital, Reservasi Buku Fisik, antrean untuk buku yang sedang tidak tersedia, dan perpanjangan.
- **Rak Saya** untuk pinjaman digital dan fisik, **Wishlist**, dan **Notifikasi**.
- Reader digital dengan mode halaman atau gulir, daftar isi, bookmark, penyimpanan progres baca, pengaturan font, ukuran, dan latar. Buku berbahasa asing memiliki pilihan **Bahasa Bacaan** (bahasa asli atau terjemahan Indonesia).
- Akun, pengaturan (tema terang/gelap/ikuti sistem), Pusat Bantuan (tiket), Ketentuan Layanan, dan Kebijakan Privasi.

**Area pengelola**

- Dashboard ringkasan operasional.
- Katalog & Koleksi: tambah dan ubah buku, serta atur status tayang.
- Inventaris/Eksemplar: pemeriksaan eksemplar dan pencatatan akuisisi.
- Sirkulasi: serah terima buku, peminjaman langsung di tempat, dan pengembalian.
- Reservasi & Antrean: persetujuan atau penolakan reservasi.
- Anggota: daftar dan detail anggota, penangguhan/penonaktifan (khusus Administrator), pengajuan peninjauan, pengaktifan kembali, dan pencatatan denda selesai.
- Pusat Bantuan: menanggapi tiket anggota.
- Laporan & Aktivitas: ringkasan visual dan ekspor CSV.
- Pengaturan kebijakan sirkulasi dan Manajemen Staf (khusus Administrator).

## Peran Pengguna & Area Aplikasi

| Peran             | Area      | Pintu masuk         | Catatan                                                                                                 |
| ----------------- | --------- | ------------------- | ------------------------------------------------------------------------------------------------------- |
| **Anggota**       | Anggota   | `#/masuk`           | Mengakses katalog, pinjaman, reader, dan layanan akun.                                                  |
| **Petugas**       | Pengelola | `#/pengelola/masuk` | Mengelola koleksi, sirkulasi, reservasi, anggota, dan tiket bantuan.                                    |
| **Administrator** | Pengelola | `#/pengelola/masuk` | Seluruh akses Petugas, ditambah perubahan kebijakan sirkulasi, manajemen staf, dan penangguhan anggota. |

Rute dilindungi oleh penjaga akses di router: halaman anggota hanya dapat dibuka oleh sesi anggota, halaman `/admin` hanya oleh sesi Petugas atau Administrator, dan `/admin/staf` hanya oleh Administrator.

## Teknologi

- **HTML5, CSS3, dan JavaScript vanilla.** Skrip berupa skrip klasik (bukan ES module) dengan namespace global `window.LAIBO`.
- **Router berbasis hash** (`#/rute`) buatan sendiri di `js/router.js`.
- **`localStorage` / `sessionStorage`** untuk data demo, preferensi, sesi, dan posisi gulir.
- **Ikon:** [Tabler Icons](https://tabler.io/icons) v3.55.0 (lisensi MIT). Ikon di-inline di `js/utils/icons.js`; salinan SVG asli ada di `assets/icons/tabler/`.
- **Font:** DotGothic16, Inter, dan Poppins dari Google Fonts (dimuat lewat `<link>` di `index.html`).
- Tanpa framework, tanpa dependensi npm, dan tanpa langkah build.

## Prasyarat

- Browser modern (Chrome, Edge, Firefox, atau Safari terbaru).
- [Visual Studio Code](https://code.visualstudio.com/) dengan ekstensi **Live Server** (`ritwickdey.LiveServer`). Ekstensi ini sudah direkomendasikan di `.vscode/extensions.json`, bersama Prettier (`esbenp.prettier-vscode`).
- Koneksi internet untuk memuat font Google. Tanpa internet, aplikasi tetap berjalan dengan font cadangan sistem.
- _Opsional:_ Python 3 jika ingin memakai `npm start` (butuh `npm`) atau menjalankan `python3 -m http.server` secara langsung.

Node.js tidak diperlukan untuk menjalankan aplikasi, dan tidak ada paket yang perlu dipasang.

## Menjalankan Aplikasi

### Opsi 1 — Live Server di VS Code (disarankan)

1. Buka folder `LAIBO` di VS Code (**File → Open Folder…**).
2. Pasang ekstensi yang direkomendasikan jika VS Code menawarkannya.
3. Buka `index.html`, lalu klik **Go Live** di kanan bawah status bar (atau klik kanan → **Open with Live Server**).
4. Browser akan terbuka di `http://127.0.0.1:5500` (port diatur di `.vscode/settings.json`).

### Opsi 2 — Server lokal lewat terminal

Dari folder `LAIBO`:

```bash
npm start
# atau, tanpa npm:
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`. Skrip `start` di `package.json` hanya menjalankan `python3 -m http.server 8000`.

### Opsi 3 — Buka langsung

Karena memakai skrip klasik dan router hash, aplikasi juga dapat dibuka langsung dengan membuka `index.html` di browser (`file://`).

### Akses cepat (tanpa kredensial)

| Tujuan                | Langkah                                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------------------- |
| Masuk sebagai Anggota | Buka `#/masuk`, lalu klik **Masuk sebagai Anggota**.                                                 |
| Masuk sebagai Petugas | Buka `#/pengelola/masuk`, lalu klik **Masuk sebagai Petugas**.                                       |
| Masuk sebagai Admin   | Buka `#/pengelola/masuk`, lalu klik **Masuk sebagai Administrator**.                                 |
| Setel ulang data demo | Anggota: **Pengaturan → Setel Ulang Data**. Pengelola: **Pengaturan → Data Aplikasi → Setel Ulang**. |

Form email/kata sandi pada halaman masuk anggota hanya memvalidasi format isian, lalu masuk sebagai anggota demo. Form masuk pengelola tidak mengautentikasi apa pun; gunakan tombol akses cepat di atas.

## Arsitektur Aplikasi

LAIBO adalah _single-page application_ sederhana. `index.html` menyediakan satu elemen `<div id="app">`, lalu seluruh tampilan dirender oleh JavaScript.

**Urutan pemuatan.** `index.html` memuat skrip secara berurutan, dan urutan ini penting karena tidak ada module bundler:

1. `utils/` (helper, ikon, sampul bawaan)
2. `data/` (data awal)
3. `services/` (store dan aturan simulasi)
4. `utils/theme.js`
5. `components/` (UI bersama dan shell)
6. `router.js`
7. `pages/user/*` lalu `pages/admin/*`
8. `app.js` (daftar rute dan boot)

**Lapisan aplikasi.** Semua modul mendaftarkan dirinya ke namespace `window.LAIBO` (disingkat `L`):

| Namespace                                                                | Isi                                                                   |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `L.u`                                                                    | Utilitas umum (tanggal, escape HTML, CSV, format rupiah, dan lainnya) |
| `L.icon`                                                                 | Pembuat ikon SVG                                                      |
| `L.BOOKS`, `L.REVIEWS`, `L.READER_CONTENT`, `L.ROSTER`, `L.STAFF_ROSTER` | Data awal                                                             |
| `L.store`                                                                | Penyimpanan status, preferensi, dan sesi                              |
| `L.svc`                                                                  | Aturan bisnis dan aksi simulasi                                       |
| `L.theme`                                                                | Tema aplikasi                                                         |
| `L.ui`, `L.c`                                                            | Komponen UI bersama dan komponen berulang                             |
| `L.shells`                                                               | Kerangka area anggota dan pengelola                                   |
| `L.router`                                                               | Router hash                                                           |
| `L.pages.user`, `L.pages.admin`                                          | Halaman                                                               |

**Alur render.** `app.js` menjalankan `boot()`: `L.store.init()` → `L.theme.apply()` → `L.svc.sweep()` → `L.router.render()`. Pada setiap navigasi, router:

1. mencocokkan hash dengan rute yang didaftarkan di `app.js`;
2. menjalankan penjaga akses berdasarkan sesi;
3. memilih _shell_ sesuai area (`member`, `admin`, atau polos untuk halaman publik dan reader);
4. memanggil `page.render()` lalu `page.mount()`.

Setiap halaman adalah objek dengan `render(ctx)` dan, bila perlu, `mount(el, ctx)` serta `unmount()`. Router juga memulihkan posisi gulir saat pengguna menekan Kembali/Maju.

**Daftar rute** (didefinisikan di `js/app.js`):

| Area                      | Rute                                                                                                                                                                                     |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Publik                    | `/splash`, `/masuk`, `/daftar`, `/pengelola/masuk`, `/ketentuan`, `/privasi`                                                                                                             |
| Anggota                   | `/beranda`, `/cari`, `/buku/:id`, `/rak`, `/wishlist`, `/notifikasi`, `/akun`, `/pengaturan`, `/bantuan`                                                                                 |
| Reader (tanpa shell)      | `/baca/:id`                                                                                                                                                                              |
| Pengelola                 | `/admin`, `/admin/katalog`, `/admin/inventaris`, `/admin/sirkulasi`, `/admin/reservasi`, `/admin/anggota`, `/admin/anggota/:id`, `/admin/bantuan`, `/admin/laporan`, `/admin/pengaturan` |
| Pengelola (Administrator) | `/admin/staf`                                                                                                                                                                            |

## Struktur Folder

Struktur berikut mengikuti isi proyek saat ini (folder `.git/` tidak ditampilkan).

```text
LAIBO/
├── .vscode/
│   ├── extensions.json                # Rekomendasi ekstensi: Live Server, Prettier
│   └── settings.json                  # Port Live Server (5500), tab 2 spasi, EOL LF
├── assets/
│   ├── icons/
│   │   ├── LAIBO.png                  # Logo aplikasi (favicon & apple-touch-icon)
│   │   ├── LAIBOicon.png              # Varian ikon LAIBO (belum dirujuk di kode)
│   │   ├── preview.png                # Gambar pratinjau (Open Graph)
│   │   └── tabler/                    # Salinan SVG Tabler Icons + LICENSE
│   │       ├── outline/               # 109 ikon outline
│   │       └── filled/                # 10 ikon filled (status aktif navigasi)
│   └── images/
│       └── covers/                    # 35 berkas sampul buku (JPG/JPEG), 31 dipakai di books.js
├── css/
│   ├── tokens.css                     # Token warna, tipografi, dan spasi (tema terang & gelap)
│   ├── base.css                       # Reset dan gaya dasar
│   ├── layout.css                     # Tata letak halaman dan shell
│   ├── components.css                 # Gaya komponen UI bersama
│   ├── user.css                       # Gaya halaman anggota dan reader
│   └── admin.css                      # Gaya halaman pengelola
├── docs/
│   └── LAIBO_Blueprint_Prototype.md   # Blueprint produk & prototype
├── js/
│   ├── app.js                         # Titik masuk: daftar rute, handler global, boot
│   ├── router.js                      # Router hash, penjaga akses, pemulihan gulir
│   ├── components/
│   │   ├── ui.js                      # Modal, drawer, konfirmasi, toast, badge status
│   │   ├── components.js              # Kartu buku, grid/rail, skeleton, empty state, form field
│   │   ├── shell-member.js            # Header, panel pencarian, dan bottom navigation anggota
│   │   └── shell-admin.js             # Sidebar dan topbar pengelola
│   ├── data/
│   │   ├── books.js                   # Metadata 31 buku, kategori, bidang, cabang, pembangun eksemplar
│   │   ├── reader-content.js          # Isi bacaan reader per buku (dengan versi terjemahan)
│   │   ├── reviews.js                 # Ulasan per buku
│   │   ├── users.js                   # Anggota, staf, status eksemplar, kebijakan awal
│   │   ├── transactions.js            # Transaksi, antrean, dan akuisisi awal
│   │   └── notifications.js           # Notifikasi, tiket bantuan, log aktivitas awal
│   ├── pages/
│   │   ├── user/
│   │   │   ├── auth.js                # Splash, masuk, daftar, dan masuk pengelola
│   │   │   ├── home.js                # Beranda
│   │   │   ├── search.js              # Pencarian dan filter
│   │   │   ├── detail.js              # Detail buku
│   │   │   ├── lists.js               # Wishlist, Notifikasi, Rak Saya
│   │   │   ├── account.js             # Akun, pengaturan, bantuan, ketentuan, privasi, 404/akses ditolak
│   │   │   └── reader.js              # Reader digital
│   │   └── admin/
│   │       ├── dashboard.js           # Dashboard + helper bersama area pengelola (L.adm)
│   │       ├── catalog.js             # Katalog & Koleksi
│   │       ├── inventory.js           # Inventaris/Eksemplar & akuisisi
│   │       ├── circulation.js         # Sirkulasi
│   │       ├── reservations.js        # Reservasi & Antrean
│   │       ├── members.js             # Daftar anggota & detail anggota
│   │       ├── support.js             # Pusat Bantuan (tiket)
│   │       ├── reports.js             # Laporan & Aktivitas, ekspor CSV
│   │       └── settings.js            # Pengaturan kebijakan & Manajemen Staf
│   ├── services/
│   │   ├── store.js                   # Penyimpanan state, preferensi, sesi (localStorage)
│   │   └── mock-service.js            # Aturan bisnis dan aksi simulasi (L.svc)
│   └── utils/
│       ├── helpers.js                 # Utilitas umum, jam virtual, format tanggal/rupiah, CSV
│       ├── icons.js                   # Set ikon SVG inline (Tabler)
│       ├── covers.js                  # Generator sampul bawaan (SVG)
│       └── theme.js                   # Tema terang/gelap/ikuti sistem
├── .editorconfig                      # Gaya penyuntingan (UTF-8, LF, indentasi 2 spasi)
├── .gitignore                         # Berkas yang diabaikan Git
├── PANDUAN-MENGELOLA-KOLEKSI.md       # Panduan menambah/mengubah koleksi
├── README.md                          # Dokumentasi proyek (berkas ini)
├── index.html                         # Entri aplikasi: memuat CSS, font, dan skrip berurutan
└── package.json                       # Skrip `start` opsional (tanpa dependensi)
```

## Penjelasan Modul Penting

### Inisialisasi dan routing

| Berkas         | Tanggung jawab                                                                                                                           |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`   | Memuat CSS dan skrip, serta menerapkan tema tersimpan sebelum render pertama agar tidak berkedip.                                        |
| `js/app.js`    | Mendaftarkan seluruh rute, memasang handler klik global (wishlist, keluar, ganti tema), dan menjalankan `boot()`.                        |
| `js/router.js` | Mencocokkan hash dengan rute, menjaga akses berdasarkan peran, merender halaman ke dalam shell yang sesuai, dan memulihkan posisi gulir. |

### Antarmuka anggota

- **`shell-member.js`**: header (desktop dan mobile), panel pencarian dengan pencarian populer, dan bottom navigation.
- **`pages/user/`**: satu berkas per kelompok halaman (lihat pohon di atas). `reader.js` membaca isi dari `reader-content.js` dan menyimpan preferensi baca serta bahasa per buku.

### Antarmuka pengelola

- **`shell-admin.js`**: sidebar (menjadi drawer di mobile) dan topbar. Menu `Manajemen Staf` hanya ditampilkan untuk Administrator.
- **`pages/admin/`**: satu berkas per menu. `dashboard.js` juga menyediakan helper tampilan bersama (`L.adm`: kepala halaman, tabel, kotak pencarian, kartu statistik).

### Komponen bersama

- **`ui.js`**: modal, drawer, dialog konfirmasi, toast, dan badge status (termasuk label "Data Demo").
- **`components.js`**: kartu buku, grid dan rail buku, skeleton, _empty state_, kepala halaman, avatar, field form, dan penanda wishlist.

### Data

| Berkas              | Isi                                                                                                                                                        |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `books.js`          | Satu-satunya sumber metadata buku (`L.BOOKS`), serta daftar kategori, bidang ilmu, dan cabang. `L.buildBooks()` membuat eksemplar fisik dari data koleksi. |
| `reader-content.js` | Isi bacaan per ID buku. Buku berbahasa Indonesia punya satu versi; buku berbahasa lain punya versi asli dan terjemahan Indonesia.                          |
| `reviews.js`        | Ulasan per buku. Rating dan jumlah ulasan pada kartu dan detail buku dihitung dari data ini.                                                               |
| `users.js`          | Daftar anggota dan staf, status eksemplar, serta kebijakan peminjaman awal (`L.DEFAULT_POLICY`).                                                           |
| `transactions.js`   | Transaksi, antrean, dan akuisisi awal, dibangun agar angka ketersediaan konsisten.                                                                         |
| `notifications.js`  | Notifikasi, tiket bantuan, dan log aktivitas awal.                                                                                                         |

### Layanan

- **`store.js`**: menyimpan state di `localStorage`, menyediakan `commit`/`save`/`on` untuk pembaruan dan langganan, `reset()` untuk mengembalikan data awal, serta mengelola preferensi dan sesi.
- **`mock-service.js`**: seluruh aturan bisnis simulasi (`L.svc`): ketersediaan, pinjam digital, reservasi, antrean, perpanjangan, denda, persetujuan, sirkulasi, penangguhan anggota, tiket, manajemen staf, dan penyimpanan kebijakan. Fungsi `svc.sweep()` memperbarui status berbasis waktu (misalnya reservasi yang melewati batas pengambilan) setiap aplikasi dibuka dan setiap pindah halaman.

### Utilitas, tema, dan preferensi

- **`helpers.js`**: fungsi umum (`L.u`) dan jam virtual aplikasi.
- **`icons.js`**: ikon SVG inline berbasis Tabler (`L.icon`, `L.iconDuo` untuk varian filled).
- **`covers.js`**: sampul bawaan berbentuk SVG, dipakai saat berkas sampul tidak tersedia.
- **`theme.js`**: tema terang, gelap, atau ikuti sistem. Pilihan disimpan sebagai preferensi (`laibo.prefs.v1`).

## Data & Alur Kerja

**Data awal.** Saat pertama kali dibuka, `store.init()` membangun state dari data di `js/data/` (buku, eksemplar, anggota, staf, transaksi, antrean, notifikasi, tiket, dan log aktivitas), lalu menyimpannya di `localStorage`. Data awal saat ini mencakup 31 buku, 105 ulasan, 16 anggota, dan 4 staf.

**Pembaruan data awal.** State menyimpan nomor versi dan _signature_ dari `books.js`, `reviews.js`, dan `users.js`. Jika salah satunya berubah, data di browser dibangun ulang otomatis saat halaman dimuat ulang. Perubahan yang dibuat lewat aplikasi (pinjaman baru, reservasi, dan sebagainya) ikut kembali ke data awal.

**Jam virtual.** Tanggal acuan aplikasi adalah **27 November 2026** (`L.REF_DATE`, pukul 14.00), lalu berjalan normal. Semua data awal dihitung relatif terhadap tanggal ini sehingga selalu terasa "hari ini", berapa pun tanggal sistem browser.

**Penyimpanan di browser**

| Penyimpanan      | Kunci                                                                    | Isi                                                                         |
| ---------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| `localStorage`   | `laibo.demo.v1`                                                          | State aplikasi (buku, anggota, transaksi, dan lainnya)                      |
| `localStorage`   | `laibo.prefs.v1`                                                         | Preferensi: tema, bahasa, notifikasi, dan pengaturan reader                 |
| `localStorage`   | `laibo.session.v1`                                                       | Sesi: hanya peran dan ID akun                                               |
| `localStorage`   | `laibo.flag.*`                                                           | Penanda kecil antarsesi                                                     |
| `sessionStorage` | `laibo.splash`, `laibo.termsDismissed`, `laibo.fails`, `laibo.scroll.v1` | Status splash, modal ketentuan, percobaan masuk pengelola, dan posisi gulir |

Tidak ada kata sandi atau token yang disimpan.

**Aturan akun dan kebijakan**

- Format ID akun: `#<peran><MM><DD><YY><urut>`. Kode peran: Administrator `00`, Petugas `01`, Anggota `11`.
- Nilai awal kebijakan sirkulasi (`L.DEFAULT_POLICY`): maksimal 3 pinjaman digital, 3 pinjaman fisik, masa pinjam fisik 14 hari, perpanjangan maksimal 1 kali, batas pengambilan reservasi 2 hari, denda Rp 1.000 per hari, dan penawaran antrean berlaku 2 hari. Administrator dapat mengubahnya di **Pengaturan**.

**Alur peminjaman (ringkas)**

1. **Digital:** anggota menekan Pinjam Digital → buku masuk ke Rak Saya → dibaca di reader → pinjaman berakhir otomatis atau dikembalikan manual.
2. **Fisik:** anggota mereservasi buku di sebuah cabang → petugas menyetujui bila koleksi memerlukan persetujuan → anggota mengambil buku (serah terima dicatat petugas) → buku dikembalikan dan dicatat di Sirkulasi.
3. **Antrean:** jika semua eksemplar atau lisensi terpakai, anggota dapat masuk antrean dan diberi tahu lewat notifikasi saat buku tersedia.

## Mengelola Koleksi

Menambah atau mengubah buku dilakukan langsung di file proyek. Petunjuk lengkap dan contoh objek buku ada di komentar pembuka `js/data/books.js`, dan panduan terpisah ada di [`PANDUAN-MENGELOLA-KOLEKSI.md`](PANDUAN-MENGELOLA-KOLEKSI.md). Poin pentingnya:

- Tambahkan objek baru di **akhir** array `L.BOOKS` dengan `id` unik (`book-NNN`). ID dipakai oleh transaksi, ulasan, isi reader, wishlist, dan daftar buku terkait.
- Simpan berkas sampul di `assets/images/covers/` dan isi jalurnya pada `cover`. Jika berkas tidak ada, LAIBO memakai sampul bawaan dari `coverStyle`.
- Blok `collection.physical` (daftar kode cabang, satu item = satu eksemplar) dan `collection.digital` (lisensi, masa pinjam, ukuran berkas) menentukan format yang tersedia.
- Isi bacaan untuk buku digital ditambahkan di `js/data/reader-content.js` dengan ID yang sama; ulasan di `js/data/reviews.js`.
- Setelah menyimpan, muat ulang halaman. Data di browser dibangun ulang otomatis.

## Cakupan Prototype & Batasan Teknis

- Semua operasi (pinjam, reservasi, antrean, denda, penangguhan, balasan tiket, ekspor CSV) hanya diproses di browser, bukan transaksi server.
- Tidak ada pengiriman email dan tidak ada autentikasi sungguhan (termasuk Google/OAuth). Form masuk hanya memvalidasi isian; akses sebenarnya melalui tombol akses cepat.
- Data tersimpan per browser dan per perangkat. Membersihkan data situs atau memakai mode privat akan mengembalikan aplikasi ke data awal.
- Pilihan bahasa antarmuka baru tersedia dalam Bahasa Indonesia; opsi English ditandai belum tersedia.
- Denda hanya dihitung dan dicatat. Tidak ada pembayaran sungguhan; petugas hanya menandai denda selesai (**Tandai Denda Selesai**).
- Metadata buku (judul, penulis, penerbit) merujuk pada buku sungguhan, tetapi **isi pada reader adalah teks contoh** yang ditulis tim berdasarkan deskripsi buku, bukan isi asli buku.
- Nama anggota, email, dan ulasan pada data awal adalah data contoh.

## Catatan Tambahan

- Tidak ada langkah build maupun _test runner_. Pemeriksaan dilakukan dengan membuka aplikasi di browser.
- Gaya penyuntingan diatur di `.editorconfig` dan `.vscode/settings.json`: UTF-8, akhir baris LF, indentasi 2 spasi.
- Pada `index.html`, tautan favicon 32×32 mengarah ke `assets/icons/favicon-32.png` yang belum ada di proyek. Favicon lain memakai `assets/icons/LAIBO.png`.
- Empat berkas sampul belum dipakai oleh data buku: `a-brief-history-indonesia.jpg`, `kami-bukan-sarjana-kertas.jpg`, `langit-mengambil.jpg`, dan `toefl.jpg`.
- Lisensi ikon Tabler tersedia di `assets/icons/tabler/LICENSE`.
