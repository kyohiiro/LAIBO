# Panduan Mengelola Koleksi LAIBO

Panduan ini menjelaskan cara menambah, mengubah, dan merapikan koleksi buku di LAIBO langsung dari file proyek, tanpa alat tambahan. Semua contoh sesuai dengan kode yang ada saat ini.

Tiga file utama yang perlu Anda kenal:

| Keperluan | File |
|---|---|
| Data buku (judul, penulis, cover, stok, buku terkait) | `js/data/books.js` |
| Isi bacaan untuk reader digital | `js/data/reader-content.js` |
| Ulasan pembaca | `js/data/reviews.js` |

---

## A. Struktur Folder

```
LAIBO/
├── index.html
├── PANDUAN-MENGELOLA-KOLEKSI.md   ← panduan ini
├── assets/
│   ├── icons/favicon.svg
│   └── images/covers/             ← semua file cover (PNG) disimpan di sini
├── css/                           ← tokens, base, components, layout, user, admin
└── js/
    ├── data/
    │   ├── books.js               ← SUMBER TUNGGAL metadata buku (array L.BOOKS)
    │   ├── reader-content.js      ← isi bacaan per buku (L.READER_CONTENT)
    │   ├── reviews.js             ← ulasan per buku (L.REVIEWS)
    │   ├── users.js               ← daftar anggota & staf awal
    │   ├── transactions.js        ← pinjaman, antrean, perolehan awal
    │   └── notifications.js       ← notifikasi, tiket bantuan, log aktivitas awal
    ├── services/                  ← penyimpanan (store.js) dan logika layanan
    ├── components/ pages/         ← tampilan
    └── app.js                     ← pendaftaran rute
```

Cukup buka `index.html` di browser (atau pakai Live Server di VS Code). Tidak perlu proses build.

**Cara kerja singkat.** Saat aplikasi dibuka, data awal dibangun dari file di `js/data/` lalu disimpan di `localStorage` browser. Bila Anda mengubah `books.js`, `reviews.js`, atau `users.js`, aplikasi mendeteksi perubahan itu dan otomatis membangun ulang data saat halaman dimuat ulang (F5). Perubahan yang dibuat lewat aplikasi (misalnya meminjam buku) ikut kembali ke keadaan awal pada saat itu.

---

## B. Cara Menambahkan Buku Baru

1. Siapkan file cover PNG dan simpan di `assets/images/covers/`. Gunakan nama huruf kecil, tanpa spasi, dipisah tanda `-`, misalnya `bumi-dan-bintang.png`. Disarankan rasio 2:3 (misalnya 600 × 900 px).
2. Buka `js/data/books.js`, cari `L.BOOKS = [` lalu tambahkan satu objek baru di **akhir** array (sebelum tanda `];`). Jangan lupa koma setelah objek sebelumnya.
3. Beri `id` yang unik, yaitu `book-` diikuti nomor tiga digit berikutnya.
4. Isi metadata dan blok `collection` (lihat contoh di bawah).
5. Simpan, lalu muat ulang halaman.

### Contoh siap salin

```js
{
  id: 'book-008',                              // wajib unik; jangan dipakai ulang
  title: 'Bumi dan Bintang',
  author: 'Nama Penulis',
  publisher: 'Nama Penerbit',
  year: 2025,
  isbn: '',                                    // kosongkan bila tidak ada; jangan mengarang ISBN
  language: 'Indonesia',
  categories: ['Fiksi'],                       // pilih dari L.CATEGORIES (bagian atas books.js)
  field: 'Sastra',                             // pilih dari L.FIELDS
  description: 'Ringkasan singkat isi buku dalam dua sampai tiga kalimat.',
  cover: 'assets/images/covers/bumi-dan-bintang.png',
  coverStyle: { hue: 210, pattern: 1 },        // cadangan bila file cover tidak ditemukan (pattern 0–4)
  pages: 280,
  rating: 4.5,                                 // dihitung otomatis bila ada ulasan di reviews.js
  ratingCount: 0,                              // idem
  classification: '899.221',
  collection: {
    physical: { copies: ['PST', 'TMR'], requiresApproval: false },
    digital: { licenses: 2, loanDays: 7, fileSizeMB: 3.5 }
  },
  related: ['book-001', 'book-002'],           // id buku lain yang sudah ada
  popularity: { day: 0, week: 0, month: 0, all: 0 },
  addedDaysAgo: 0,                             // 0 = baru ditambahkan hari ini
  status: 'aktif'                              // aktif | perlu-tinjauan | disembunyikan
},
```

### Arti bagian `collection`

- **`physical.copies`**: satu elemen = satu eksemplar fisik. `['PST', 'PST', 'TMR']` berarti dua eksemplar di Cabang Pusat dan satu di Cabang Timur. Kode cabang ada di `L.BRANCHES`.
- **`physical.requiresApproval`**: `true` bila reservasi harus disetujui petugas dulu (koleksi langka atau rujukan).
- **`digital.licenses`**: jumlah lisensi, yaitu berapa anggota yang boleh meminjam versi digital pada waktu yang sama. Lisensi yang penuh membuat anggota berikutnya masuk antrean.
- Buku hanya cetak: hapus baris `digital`. Buku hanya digital: hapus baris `physical`.

### Menambahkan buku terkait

Isi `related` dengan id buku lain. Id yang tidak ada di daftar akan diabaikan, jadi buku yang dihapus tidak menimbulkan galat. Sebaiknya hubungkan dua arah (A menunjuk B, B menunjuk A).

---

## C. Cara Mengubah Informasi Buku

Semua informasi buku ada di objek yang sama di `js/data/books.js`. Cari berdasarkan `id` atau judul (Ctrl+F), ubah nilainya, simpan, lalu muat ulang.

| Ingin mengubah | Ubah bagian |
|---|---|
| Judul, penulis, penerbit, tahun | `title`, `author`, `publisher`, `year` |
| Ringkasan | `description` |
| Kategori / bidang ilmu | `categories`, `field` |
| Jumlah halaman | `pages` |
| Jumlah eksemplar fisik | isi `collection.physical.copies` |
| Jumlah lisensi digital | `collection.digital.licenses` |
| Lama pinjam digital | `collection.digital.loanDays` |
| Buku terkait | `related` |
| Menyembunyikan buku dari katalog | `status: 'disembunyikan'` |

**Rating dan jumlah ulasan.** Bila buku punya ulasan di `js/data/reviews.js`, nilai rating dan jumlahnya dihitung otomatis dari ulasan itu. Untuk mengubahnya, ubah ulasan, bukan angka di `books.js`.

**Menghapus buku.** Hapus objeknya dari `L.BOOKS`. Setelah itu hapus juga entri buku yang sama di `reviews.js` dan `reader-content.js`, serta hapus id itu dari daftar `related` buku lain, supaya tidak ada rujukan yang menggantung. Data pinjaman awal di `js/data/transactions.js` yang masih menyebut id tersebut juga perlu disesuaikan.

---

## D. Cara Menambahkan Isi Buku ke Reader

Reader hanya menampilkan buku yang punya entri di `js/data/reader-content.js` dengan **id yang sama** seperti di `books.js`, dan hanya untuk buku yang punya `collection.digital`.

Struktur: buku → bab → halaman → paragraf. Satu array di dalam `pages` adalah satu halaman. Nomor halaman dihitung otomatis dari bab pertama sampai terakhir.

### Contoh siap salin

Tambahkan di dalam objek `L.READER_CONTENT`, dipisah koma dari entri sebelumnya:

```js
'book-008': {
  chapters: [
    { title: 'Judul Bab Pertama',
      pages: [
        ['Paragraf pertama halaman 1.', 'Paragraf kedua halaman 1.'],
        ['Paragraf pertama halaman 2.']
      ] },
    { title: 'Judul Bab Kedua',
      heading: 'Subjudul opsional',            // tampil di bawah judul bab
      pages: [
        ['Isi halaman 3.']
      ] }
  ]
},
```

Aturan isi:

- Gunakan hanya teks karangan sendiri atau naskah domain publik. Jangan menyalin isi buku yang dilindungi hak cipta.
- Daftar isi, penanda halaman, progres, dan pengaturan baca langsung ikut bekerja.
- Buku digital tanpa entri tetap bisa dipinjam. Reader menampilkan halaman "Isi buku belum tersedia" dengan tombol kembali ke Rak Digital.

---

## E. Cara Mengganti Cover

1. Simpan file PNG baru di `assets/images/covers/`.
2. Di objek bukunya (`js/data/books.js`), ubah `cover` ke jalur file itu, misalnya `'assets/images/covers/nama-file-baru.png'`. Atau cukup timpa file lama dengan nama yang sama.
3. Muat ulang halaman. Bila file lama masih tampil, tekan Ctrl+Shift+R agar cache gambar dibersihkan.

Hal yang perlu diketahui:

- Jalur selalu relatif dari `index.html`, tanpa awalan `/` atau `../`.
- Setiap cover ditampilkan dalam bingkai 2:3 dengan `object-fit: contain`, jadi gambar tidak terpotong dan ukuran file tidak memengaruhi tata letak. Cover berukuran lain tetap aman, hanya muncul dengan ruang kosong di tepi.
- Cara memeriksa: buka katalog dan halaman detail buku. Cover harus muncul di beranda, pencarian, wishlist, daftar terkait, dan halaman detail. Bila file tidak ditemukan, aplikasi otomatis memakai cover bawaan dari warna `coverStyle`, sehingga halaman tidak rusak.

---

## F. Troubleshooting

**Cover tidak muncul atau tampil cover bawaan berwarna.**
Jalur salah. Periksa: nama file persis sama (huruf besar/kecil dihitung), ekstensi `.png`, folder `assets/images/covers/`, dan tidak ada spasi. Buka Console browser (F12); permintaan file yang gagal terlihat di tab Network.

**ID ganda.**
Dua buku dengan `id` sama: buku kedua dilewati dan pesan `ID buku ganda dilewati` muncul di Console. Ubah salah satunya menjadi nomor yang belum dipakai.

**Rasio cover tidak pas (terlihat gepeng atau banyak ruang kosong).**
Gunakan gambar 2:3 (misalnya 600 × 900 px). Bingkai tetap 2:3, jadi gambar dengan rasio lain muncul dengan ruang kosong di sisinya, bukan terpotong.

**Reader tidak menampilkan isi.**
Periksa tiga hal: (1) id di `reader-content.js` sama persis dengan di `books.js`; (2) buku itu punya `collection.digital`; (3) setiap bab punya `pages`, dan tiap halaman berupa array paragraf (`[ 'teks' ]`). Setelah itu muat ulang. Bila entri belum ada, yang muncul adalah halaman "Isi buku belum tersedia".

**Metadata tidak berubah di tampilan.**
Pastikan file sudah disimpan dan halaman dimuat ulang. Bila masih tampak lama, hapus data situs dari browser (F12 → Application → Local Storage → hapus `laibo.demo.v1`) lalu muat ulang. Periksa juga tanda koma antarobjek; satu koma yang hilang membuat seluruh `books.js` gagal dibaca (galat terlihat di Console).

**Halaman kosong setelah mengubah `books.js`.**
Hampir selalu karena kesalahan sintaks (koma, kurung, atau tanda kutip). Buka Console dan lihat baris yang dilaporkan.

**Buku muncul tetapi tidak bisa dipinjam.**
Periksa `collection`: tanpa `digital.licenses` buku tidak punya akses digital, dan tanpa `physical.copies` tidak ada eksemplar fisik.

---

## G. Catatan Penting

- Semua data disimpan di browser (`localStorage`), tanpa server dan tanpa basis data. Membersihkan data situs mengembalikan aplikasi ke data awal dari folder `js/data/`.
- Buku yang ditambahkan lewat menu Katalog di area pengelola hanya tersimpan di browser tersebut dan hilang saat data disetel ulang atau dibangun ulang. Untuk koleksi yang permanen, tambahkan di `js/data/books.js`.
- Koleksi awal berisi tujuh buku fiktif beserta cover ilustrasi. Penulis, penerbit, dan isi bacaan adalah karangan untuk keperluan aplikasi; ISBN sengaja dikosongkan.
- Jangan menyalin cover, sinopsis, atau isi buku dari penerbit tanpa izin. Gunakan karya sendiri atau yang berlisensi bebas.
- Informasi akun, ID anggota, dan pinjaman awal ada di `js/data/users.js` dan `js/data/transactions.js`. Format ID akun: `#` + kode peran (`00` Administrator, `01` Petugas, `11` Anggota) + bulan + tanggal + tahun (2 digit) + nomor urut. Akun bawaan memakai ID `#11112272600`.
- Tanggal acuan aplikasi dipusatkan di `L.REF_DATE` (`js/utils/helpers.js`, saat ini 27 November 2026). Mengubahnya menggeser seluruh data awal.
- Kata sandi atau token tidak pernah disimpan. Tombol masuk cepat hanya menyimpan peran dan ID sesi.
- Batasan teknis aplikasi (tanpa server nyata, tanpa pengiriman email, pembatasan percobaan masuk hanya pada tampilan) dicatat di `README.md`.
