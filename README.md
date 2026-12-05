# LAIBO — Perpustakaan Hybrid Digital & Fisik

Prototype web perpustakaan LAIBO dengan antarmuka **anggota** dan **pengelola (Petugas/Administrator)**. Seluruh data dan transaksi adalah **simulasi** di browser, tidak ada backend, database, API eksternal, atau autentikasi sungguhan.

## Teknologi

- HTML5, CSS3 (token tema terang/gelap), JavaScript vanilla (skrip klasik, namespace `window.LAIBO`)
- Router hash (`#/rute`), penyimpanan `localStorage` untuk data demo & preferensi
- Tanpa framework, tanpa dependensi, tanpa langkah build

**Akses cepat**

- Anggota: tombol _Masuk sebagai Anggota_ di `#/masuk`.
- Pengelola: `#/pengelola/masuk` → _Masuk sebagai Petugas_ / _Masuk sebagai Administrator_ (tanpa kredensial).
- Setel ulang data: Pengaturan pengelola → _Setel Ulang Data_.

## Tujuan Project

Dibuat sebagai pemenuhan tugas project akhir mata kuliah Pengantar Teknologi Informasi yang dibimbing oleh dosen pengampu Ibu Iin Seprina, M. Kom.

# kelompok 6

| Nama Anggota               |      NIM       |
| -------------------------- | :------------: |
| Afi Canessya               | 09021282631071 |
| Nayla Mufida Rachman       | 09021282631075 |
| M. Brilliant Faezanu Akbar | 09021282631117 |
| M. Dava Amerta             | 09021282631109 |
| M. Satria Firjatullah      | 09021282631100 |
| Sayyid Naufal Amani        | 09021282631103 |

Program studi Teknik Informatika, Fakultas Ilmu Komputer, Universitas Sriwijaya Tahun 2026.

## Folder utama

| Folder                            | Tanggung jawab                                                                 |
| --------------------------------- | ------------------------------------------------------------------------------ |
| `css/`                            | Token desain, dasar, tata letak, komponen, gaya anggota & pengelola            |
| `js/data/`                        | Data: 31 buku (`books.js`), isi reader, ulasan, anggota, transaksi, notifikasi |
| `assets/images/covers/`           | Cover buku (PNG, 2:3)                                                          |
| `js/services/`                    | Store localStorage dan aturan simulasi                                         |
| `js/components/`                  | Komponen UI dan shell anggota/pengelola                                        |
| `js/pages/user`, `js/pages/admin` | Halaman antarmuka anggota dan pengelola                                        |
| `js/utils/`                       | Helper, icon, sampul SVG, tema                                                 |
| `assets/icons/tabler`             | Aset statis (icon ui, interaksi)                                               |
| `docs/`                           | Blueprint sumber                                                               |

## Catatan & batasan teknis

- Format ID akun `#<peran><MM><DD><YY><urut>` (Administrator 00, Petugas 01, Anggota 11).
- Semua operasi (pinjam, reservasi, antrean, denda, penangguhan, balasan tiket, ekspor CSV) hanya diproses di browser, bukan transaksi server. Tidak ada email yang dikirim dan tidak ada autentikasi Google/OAuth.
- `localStorage` hanya menyimpan data aplikasi non-sensitif, preferensi, dan sesi (peran + ID). Tidak ada kata sandi atau token.
- Angka kebijakan peminjaman adalah nilai awal yang dapat diubah Administrator.
- Judul, penerbit, dan isi reader adalah karya asli yang kami hanya mengambil data identitas bukunya. Untuk isi pada halaman reader sendiri murni kalimat yang kami kembangkan dari deskripsi cerita buku(sebagai contoh).

## Struktur proyek

```
LAIBO/
├── .vscode/  # Pengaturan & rekomendasi ekstensi VS Code
│   ├── extensions.json
│   └── settings.json
├── assets/  # Aset statis
│   ├── icons/  # Ikon situs
│   │   └── favicon.svg  # Favicon
│   └── images/
│       └── covers/  # 31 cover buku (PNG 600×900)
├── css/  # Gaya
│   ├── admin.css  # Halaman pengelola
│   ├── base.css  # Reset & gaya dasar
│   ├── components.css  # Komponen UI bersama
│   ├── layout.css  # Tata letak & shell
│   ├── tokens.css  # Token warna/tipografi terang & gelap
│   └── user.css  # Halaman anggota
├── docs/  # Dokumentasi sumber
│   └── LAIBO_Blueprint_Prototype.md  # Blueprint (sumber kebenaran)
├── js/  # Logika aplikasi (skrip klasik, namespace window.LAIBO)
│   ├── components/  # Komponen & shell
│   │   ├── components.js  # Kartu buku, form, kosong, dll.
│   │   ├── shell-admin.js  # Sidebar/topbar pengelola
│   │   ├── shell-member.js  # Header/bottom-nav anggota
│   │   └── ui.js  # Modal, drawer, toast, lencana
│   ├── data/  # Data contoh (mock)
│   │   ├── books.js  # SUMBER TUNGGAL metadata 7 buku (+ petunjuk tambah buku)
│   │   ├── notifications.js  # Notifikasi, tiket, log aktivitas
│   │   ├── reader-content.js  # Isi bacaan reader per buku
│   │   ├── reviews.js  # Ulasan per buku
│   │   ├── transactions.js  # Transaksi & antrean awal
│   │   └── users.js  # Anggota, staf, kebijakan peminjaman
│   ├── pages/  # Halaman
│   │   ├── admin/  # Halaman pengelola
│   │   │   ├── catalog.js  # Katalog
│   │   │   ├── circulation.js  # Sirkulasi
│   │   │   ├── dashboard.js  # Dasbor (+ helper L.adm)
│   │   │   ├── inventory.js  # Inventaris & akuisisi
│   │   │   ├── members.js  # Anggota & detail
│   │   │   ├── reports.js  # Laporan
│   │   │   ├── reservations.js  # Reservasi & antrean
│   │   │   ├── settings.js  # Pengaturan & Manajemen Staf
│   │   │   └── support.js  # Pusat Bantuan
│   │   └── user/  # Halaman anggota
│   │       ├── account.js  # Akun, pengaturan, bantuan, ketentuan
│   │       ├── auth.js  # Splash, masuk, daftar
│   │       ├── detail.js  # Detail buku
│   │       ├── home.js  # Beranda
│   │       ├── lists.js  # Wishlist, notifikasi, Rak Saya
│   │       ├── reader.js  # Reader (isi dari reader-content.js)
│   │       └── search.js  # Pencarian & filter
│   ├── services/  # Layanan
│   │   ├── mock-service.js  # Aturan bisnis & aksi simulasi
│   │   └── store.js  # Penyimpanan localStorage (data demo)
│   ├── utils/  # Utilitas
│   │   ├── covers.js  # Sampul SVG buatan
│   │   ├── helpers.js  # Tanggal, escape, CSV, dll.
│   │   ├── icons.js  # Set ikon SVG
│   │   └── theme.js  # Tema terang/gelap/sistem
│   ├── app.js  # Tabel rute, boot, handler global
│   └── router.js  # Router hash + penjaga rute
├── .editorconfig  # Gaya penyuntingan
├── .gitignore  # Berkas yang diabaikan Git
├── PANDUAN-MENGELOLA-KOLEKSI.md  # Panduan menambah/mengubah koleksi (Indonesia)
├── README.md  # Dokumentasi proyek
├── index.html  # Entri aplikasi (memuat CSS & skrip berurutan)
└── package.json  # Skrip start opsional (tanpa dependensi)
```
