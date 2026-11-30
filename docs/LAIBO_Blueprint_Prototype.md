# LAIBO — Product & Prototype Blueprint

**Nama produk:** LAIBO  
**Tagline:** *Your Library, Anywhere.*  
**Jenis produk:** Sistem perpustakaan hybrid berbasis web  
**Platform prototype:** Web responsif (desktop, tablet, dan mobile)  
**Teknologi:** HTML, CSS, dan JavaScript Vanilla  
**Status dokumen:** Rancangan konsep dan spesifikasi prototype UI/UX  
**Versi:** 1.0  
**Tanggal:** 26 November 2026

---

## 1. Ringkasan Produk

LAIBO merupakan rancangan sistem perpustakaan hybrid yang menghubungkan layanan perpustakaan fisik dengan layanan koleksi digital melalui satu antarmuka web. Sistem memiliki dua area utama: **area anggota/peminjam** untuk menemukan dan memanfaatkan koleksi, serta **area pengelola** untuk mengatur koleksi, inventaris, sirkulasi, anggota, dan layanan bantuan.

Gagasan utama LAIBO adalah membuat layanan perpustakaan terasa lebih dekat dengan aktivitas sehari-hari. Pengguna dapat mencari koleksi, melihat ketersediaan, membaca koleksi digital yang dipinjam, atau melakukan reservasi buku fisik sebelum datang ke perpustakaan. Tagline *Your Library, Anywhere.* menekankan kemudahan menemukan dan mengakses layanan perpustakaan dari berbagai tempat, bukan menjanjikan bahwa seluruh koleksi fisik dapat dibaca secara digital.

Karena proyek ini merupakan prototype berbasis front-end, fokus pengembangan berada pada:

- Konsistensi antarmuka dan pengalaman pengguna.
- Alur navigasi yang jelas untuk anggota dan pengelola.
- Interaksi yang terasa nyata, seperti pencarian, filter, tab detail, wishlist, notifikasi, modal konfirmasi, dan perubahan status tampilan.
- Data contoh (*mock data*) yang cukup realistis untuk memperlihatkan penggunaan sistem.

Prototype **tidak** memerlukan database, autentikasi sungguhan, pembayaran denda, sinkronisasi inventaris, atau layanan e-book berlisensi yang benar-benar berjalan. Bagian yang belum terhubung ke backend harus diperlakukan sebagai simulasi, bukan ditampilkan seolah-olah transaksi sungguhan telah diproses.

## 2. Konsep dan Batasan Sistem

### 2.1 Model perpustakaan hybrid

Istilah *hybrid* pada LAIBO berarti satu sistem menyediakan dua jalur pemanfaatan koleksi:

| Jalur | Istilah pada antarmuka | Pengertian | Alur utama |
|---|---|---|---|
| Koleksi digital | **Pinjam Digital** | Pengguna meminjam akses ke e-book atau koleksi digital yang memang tersedia dan memiliki hak akses yang sesuai. | Pinjam → masuk ke Rak Digital → baca melalui reader → kembalikan atau tunggu masa pinjam berakhir. |
| Koleksi fisik | **Reservasi Buku Fisik** | Pengguna memesan atau mengajukan reservasi buku yang tersedia di lokasi perpustakaan. Buku tetap diambil dan dikembalikan secara langsung. | Reservasi → menunggu konfirmasi/persetujuan jika diperlukan → datang mengambil → peminjaman dicatat petugas → pengembalian langsung. |

**Catatan penting:** Hindari memakai label pilihan yang hanya berbunyi “Online” dan “Offline”. Istilah tersebut bisa ditafsirkan sebagai cara mengakses aplikasi, bukan jenis koleksi. Gunakan “Pinjam Digital” dan “Reservasi Buku Fisik” agar konsekuensi setiap pilihan langsung dipahami.

Peminjaman digital dan reservasi buku fisik juga perlu dibedakan dari sisi ketersediaan. Satu judul bisa memiliki beberapa eksemplar fisik, sedangkan koleksi digital dapat memiliki batas jumlah akses/lisensi secara bersamaan. Jangan menganggap kedua jumlah tersebut selalu sama.

### 2.2 Pengguna dan peran

1. **Anggota/Peminjam** — mencari koleksi, menyimpan wishlist, meminjam koleksi digital, melakukan reservasi buku fisik, melihat status pinjaman, dan menghubungi layanan bantuan.
2. **Petugas Perpustakaan** — mengelola data koleksi dan eksemplar, memproses peminjaman/pengembalian, memeriksa kondisi buku, serta menanggapi pertanyaan anggota.
3. **Administrator/Pengelola Utama** — mengatur akun staf dan hak akses, meninjau laporan, serta menangani tindakan administratif yang berdampak pada akun anggota.

Pemisahan petugas dan administrator disarankan meskipun pada prototype keduanya dapat berada dalam satu area pengelola. Tidak semua petugas perlu memiliki izin untuk menonaktifkan akun, mengubah kebijakan, atau mengelola akun staf.

### 2.3 Batas cakupan prototype

**Termasuk dalam prototype:**

- Halaman login dan registrasi sebagai simulasi alur.
- Area anggota dan area pengelola.
- Katalog, detail buku, pencarian, filter, wishlist, notifikasi, profil, pengaturan, dan pusat bantuan.
- Rak pinjaman digital/fisik, status pinjaman, antrean, serta reader visual untuk contoh e-book.
- Dashboard pengelola, data koleksi, inventaris, pemeriksaan kondisi, sirkulasi, anggota, dan pusat bantuan.
- Data buku, komentar, notifikasi, akun, statistik, dan transaksi contoh yang ditanam langsung dalam JavaScript.

**Di luar cakupan prototype:**

- Login Gmail/Google sungguhan dan penyimpanan kata sandi.
- Database, API, sinkronisasi antarperangkat, dan transaksi real-time.
- Pembayaran denda, tanda tangan digital, pemindaian barcode sungguhan, atau verifikasi identitas.
- Pengiriman e-book berhak cipta tanpa lisensi, pengunduhan file produksi, atau perlindungan DRM.
- Pengiriman email/push notification sungguhan dan percakapan customer service secara real-time.

Gunakan label seperti **“Simulasi Prototype”** atau **“Data Demo”** pada bagian yang menampilkan transaksi dan statistik contoh agar batas kemampuan produk tetap jujur.

## 3. Sasaran Pengguna dan Prinsip UX

### 3.1 Sasaran pengguna

- Remaja dan pelajar yang membutuhkan pengalaman menjelajahi buku yang ringan dan tidak terasa kaku.
- Mahasiswa dan pembaca umum yang membutuhkan pencarian koleksi yang terstruktur.
- Petugas perpustakaan yang memerlukan alur operasional yang mudah dipahami dan tidak dipenuhi elemen dekoratif.

### 3.2 Prinsip pengalaman pengguna

1. **Mudah ditemukan:** pencarian selalu mudah dijangkau dan kategori koleksi terlihat jelas.
2. **Status transparan:** ketersediaan, antrean, lokasi rak, masa pinjam, tenggat pengembalian, dan syarat persetujuan ditampilkan sebelum pengguna mengambil tindakan.
3. **Tindakan tidak ambigu:** setiap tombol menggunakan kata kerja yang spesifik, misalnya “Pinjam Digital”, “Reservasi Buku Fisik”, “Masuk Antrean”, dan “Batalkan Reservasi”.
4. **Ramah pembaca:** sampul menjadi daya tarik visual utama, tetapi judul, penulis, dan status buku tetap mudah dibaca.
5. **Formal secukupnya:** bahasa ramah, tetapi tetap profesional dan konsisten.
6. **Responsif dan aksesibel:** tampilan menyesuaikan perangkat, fokus keyboard terlihat, ukuran teks memadai, dan warna bukan satu-satunya penanda status.
7. **Tidak menyesatkan:** interaksi yang hanya simulasi tidak boleh mengesankan bahwa data sungguhan telah dikirim atau disimpan ke server.

## 4. Identitas Visual dan Design System

### 4.1 Arah visual

LAIBO menggunakan gaya **modern, youthful, dan sedikit urban**, dengan karakter visual yang mengambil inspirasi dari aplikasi bacaan digital: kartu sampul buku, ruang putih yang cukup, tipografi bersih, kategori yang mudah dipindai, dan navigasi yang sederhana.

Kesan formal dipertahankan melalui grid yang konsisten, hierarki informasi yang jelas, warna yang terkontrol, serta komponen antarmuka yang tidak terlalu dekoratif. Glassmorphism tidak dijadikan gaya utama. Efek blur/transparansi hanya digunakan secara terbatas, misalnya pada backdrop modal atau panel pencarian sementara.

### 4.2 Palet warna tema terang

Warna yang sudah ditentukan tetap menjadi dasar, dengan beberapa warna pendukung untuk kebutuhan teks dan status.

| Token | Warna | Penggunaan |
|---|---|---|
| `--color-bg` | `#F1F1F1` | Latar utama halaman. |
| `--color-surface` | `#FFFFFF` | Kartu, panel, modal, dan area konten. |
| `--color-primary` | `#2364FF` | Tombol utama, tautan aktif, dan indikator interaksi. |
| `--color-primary-deep` | `#05257C` | Judul/aksen kuat, navigasi terpilih, atau elemen branding. |
| `--color-secondary` | `#ADCFFD` | Aksen lembut, chip kategori, dan bidang pendukung. |
| `--color-accent` | `#F4D887` | Sorotan terbatas, label rekomendasi, atau aksen ilustratif. |
| `--color-text` | `#182238` | Teks utama. |
| `--color-text-muted` | `#667085` | Keterangan sekunder. |
| `--color-border` | `#E1E6EF` | Garis pemisah dan batas komponen. |
| `--color-success` | `#18794E` | Status berhasil/tersedia. |
| `--color-warning` | `#A8640A` | Status perlu perhatian/menunggu. |
| `--color-danger` | `#C43D4B` | Status terlambat, gagal, atau tindakan berisiko. |

Warna sekunder `#ADCFFD` digunakan sebagai aksen permukaan dan bidang pendukung, bukan sebagai warna teks kecil di atas latar putih.

### 4.3 Palet warna tema gelap

Tema gelap sebaiknya bukan sekadar membalik semua warna. Gunakan latar biru keabu-abuan gelap agar transisi dari identitas biru LAIBO terasa halus.

| Token | Warna | Penggunaan |
|---|---|---|
| `--color-bg` | `#101827` | Latar utama. |
| `--color-surface` | `#172338` | Kartu dan panel. |
| `--color-surface-raised` | `#202F49` | Modal, dropdown, dan panel bertingkat. |
| `--color-primary` | `#6F96FF` | Tombol utama dan tautan aktif. |
| `--color-primary-deep` | `#AFC5FF` | Aksen/teks biru terang di latar gelap. |
| `--color-secondary` | `#334B70` | Bidang aksen biru gelap. |
| `--color-accent` | `#D8BD72` | Aksen hangat yang setara dengan kuning tema terang. |
| `--color-text` | `#EDF2FA` | Teks utama. |
| `--color-text-muted` | `#A7B3C7` | Teks sekunder. |
| `--color-border` | `#304057` | Garis pemisah. |
| `--color-success` | `#58C69A` | Status berhasil/tersedia. |
| `--color-warning` | `#E9BB65` | Status menunggu/perlu perhatian. |
| `--color-danger` | `#F17C86` | Status gagal/terlambat. |

**Perilaku tema:** simpan pilihan tema di `localStorage` untuk kebutuhan demo; sediakan pilihan Terang, Gelap, dan Ikuti Sistem jika ingin lebih lengkap. Gunakan transisi warna sekitar 180–220 ms. Hindari animasi yang terlalu lama atau berkedip.

### 4.4 Tipografi

Rekomendasi utama adalah menggunakan maksimal dua keluarga font agar tampilan tetap konsisten.

- **Poppins:** logo LAIBO, judul halaman, heading, dan judul bagian. Bentuknya ramah dan memiliki karakter modern.
- **Inter** atau **Manrope:** isi teks, formulir, label, tabel, dan elemen dashboard. Keduanya sangat sesuai untuk antarmuka yang padat informasi.

Montserrat dapat menjadi alternatif untuk judul jika ingin kesan lebih tegas, tetapi tidak perlu digunakan bersamaan dengan Poppins dan Inter. Terlalu banyak keluarga font akan membuat identitas visual kurang konsisten.

Skala awal yang disarankan:

| Elemen | Ukuran desktop | Catatan |
|---|---:|---|
| Display/hero title | 32–40 px | Hanya untuk judul utama/hero. |
| Heading halaman | 24–30 px | Judul halaman dan dashboard. |
| Heading bagian | 18–22 px | Judul section. |
| Body | 14–16 px | Teks utama. |
| Label/keterangan | 12–13 px | Tetap jelas dan tidak terlalu kecil. |

### 4.5 Komponen dan gaya

- **Kartu buku:** radius 12–16 px, sampul dengan rasio konsisten, judul maksimal dua baris, penulis satu atau dua baris, serta label ketersediaan yang ringkas.
- **Tombol utama:** warna biru primer, teks kontras, tinggi sentuh memadai, dan status hover/focus/disabled yang jelas.
- **Modal dan drawer:** latar permukaan solid; blur tipis hanya pada backdrop.
- **Badge status:** gunakan label dan warna sekaligus, misalnya “Tersedia”, “Dipinjam”, atau “Dalam Perbaikan”.
- **Ikon:** gunakan satu keluarga ikon yang konsisten; jangan mencampur gaya outline, filled, dan emoji secara acak.
- **Bayangan:** lembut dan terbatas. Perbedaan permukaan lebih baik dibentuk melalui warna dan border daripada bayangan berat.

## 5. Struktur Navigasi dan Arsitektur Informasi

LAIBO memiliki dua area terpisah setelah autentikasi simulasi. Label navigasi harus tetap sama di semua halaman agar pengguna tidak perlu mempelajari ulang pola interaksi.

### 5.1 Navigasi area anggota

**Desktop:** header atas berisi logo, kolom pencarian, Wishlist, Notifikasi, dan menu Akun. Navigasi utama dapat ditempatkan di header atau sebagai tab ringkas.

**Mobile:** header ringkas di bagian atas dan bottom navigation yang tetap terlihat.

| Menu | Fungsi |
|---|---|
| Beranda | Rekomendasi dan koleksi pilihan. |
| Cari | Katalog lengkap, pencarian, urutan, dan filter lanjutan. |
| Rak Saya | Buku digital yang dipinjam, reservasi buku fisik, antrean, dan riwayat. |
| Wishlist | Buku yang disimpan untuk dilihat kembali. |
| Akun | Profil, status pinjaman, pengaturan, bantuan, dan keluar. |

Wishlist dan Notifikasi dapat tetap berada di header desktop. Pada layar mobile, Notifikasi dapat ditempatkan di header, sedangkan Wishlist bisa diakses dari halaman Akun atau shortcut di Beranda. Hindari menjejalkan terlalu banyak item ke bottom navigation.

### 5.2 Navigasi area pengelola

Area pengelola menggunakan **sidebar di desktop** karena memiliki lebih banyak kelompok fungsi. Pada mobile, sidebar berubah menjadi drawer yang dibuka melalui tombol menu.

1. Dashboard
2. Katalog & Koleksi
3. Inventaris/Eksemplar
4. Sirkulasi
5. Reservasi & Antrean
6. Anggota
7. Pusat Bantuan
8. Laporan & Aktivitas
9. Pengaturan

Menu **Manajemen Staf** hanya terlihat bagi Administrator/Pengelola Utama.

## 6. Spesifikasi Antarmuka Anggota

### 6.1 Splash screen

**Tujuan:** memperkenalkan identitas LAIBO sebelum pengguna masuk ke halaman autentikasi.

- Logo teks `LAIBO` menggunakan Poppins SemiBold/Bold.
- Tagline: *Your Library, Anywhere.*
- Latar menggunakan komposisi bidang warna atau gradasi halus dari biru utama ke biru gelap, dengan aksen kuning yang sangat terbatas.
- Hindari elemen bergerak yang berlebihan.
- Durasi bukan timer wajib 4 detik. Tampilkan selama proses inisialisasi; pada prototype, transisi sekitar 1–1,5 detik umumnya sudah cukup. Jangan memaksa pengguna menunggu bila konten telah siap.

### 6.2 Login dan registrasi

#### Halaman login

Komponen:

- Logo LAIBO dan kalimat sambutan singkat.
- Input email.
- Input kata sandi dengan opsi tampil/sembunyikan.
- Tombol “Masuk”.
- Tautan “Belum punya akun? Daftar”.
- Tautan atau tombol terpisah “Masuk sebagai Pengelola”.
- Pesan validasi yang muncul dekat kolom terkait.

Untuk prototype, formulir hanya memvalidasi format input dan mengarahkan pengguna ke halaman demo. Jangan menyimpan kata sandi yang diketik ke `localStorage`, log, atau file JavaScript.

#### Halaman registrasi

Komponen:

- Nama lengkap.
- Alamat email.
- Kata sandi.
- Konfirmasi kata sandi.
- Indikator kekuatan kata sandi.
- Checklist persyaratan kata sandi.
- Persetujuan syarat layanan dan kebijakan privasi.
- Tombol “Buat Akun”.

Untuk demonstrasi, aturan yang mudah dipahami dapat berupa minimal 8 karakter, huruf besar, huruf kecil, angka, dan karakter khusus. Checklist harus memperlihatkan secara langsung syarat mana yang sudah terpenuhi. Ini hanya pemeriksaan antarmuka; bukan pengamanan akun yang sebenarnya.

#### Login pengelola dan percobaan gagal

Sediakan halaman/route login pengelola yang berbeda secara visual dari login anggota, tetapi tetap memakai identitas LAIBO. **Jangan menanam kredensial administrator yang mudah ditebak di kode front-end atau menampilkan kata sandi demo pada antarmuka.** Jika tugas membutuhkan akses demo, gunakan tombol “Buka Demo Pengelola” atau kredensial simulasi yang hanya digunakan pada lingkungan lokal dan jelaskan bahwa mekanisme ini tidak aman untuk produksi.

Untuk menggambarkan pesan setelah lima percobaan gagal, tampilkan modal:

> **Terlalu banyak percobaan masuk**  
> Kami mendeteksi beberapa percobaan login yang tidak berhasil. Untuk sementara, akses demo ini dihentikan. Silakan periksa kembali data masuk atau hubungi administrator.

Pada prototype, hitungan dapat disimulasikan di sisi antarmuka. Pada produk nyata, pembatasan percobaan harus dijalankan dan diawasi server; jangan mengandalkan JavaScript browser sebagai perlindungan keamanan.

### 6.3 Ketentuan layanan saat pertama masuk

Tampilkan modal ringkas ketika anggota pertama kali memasuki area pengguna. Modal tidak perlu memuat dokumen yang terlalu panjang. Sediakan ringkasan, tautan “Baca Ketentuan Lengkap”, checkbox persetujuan, dan tombol “Saya Mengerti”. Pengguna harus dapat menutup atau menolak dan kembali ke halaman sebelumnya tanpa dipaksa menerima ketentuan yang belum dibaca.

Pokok isi yang relevan untuk sistem hybrid:

1. **Keanggotaan dan akun:** data akun harus benar; pengguna bertanggung jawab menjaga akses akunnya.
2. **Penggunaan koleksi:** koleksi digunakan sesuai fungsi dan hak akses yang diberikan; konten digital tidak boleh disalin atau disebarluaskan tanpa izin.
3. **Peminjaman digital:** masa akses, batas lisensi, antrean, dan tata cara pengembalian mengikuti informasi yang ditampilkan pada koleksi.
4. **Reservasi fisik:** reservasi bukan berarti buku sudah berada di tangan pengguna; pengambilan tetap mengikuti konfirmasi, jam layanan, dan batas waktu pengambilan.
5. **Pengembalian dan keterlambatan:** tanggal jatuh tempo, ketentuan perpanjangan, denda, atau pembatasan layanan harus ditampilkan sebelum/ketika transaksi dilakukan.
6. **Kondisi buku:** pengguna wajib menjaga koleksi fisik dan melaporkan kerusakan atau kehilangan kepada petugas.
7. **Perilaku dan penegakan aturan:** penyalahgunaan layanan dapat ditindaklanjuti secara proporsional, dengan alasan yang jelas dan saluran keberatan/bantuan.
8. **Privasi:** jelaskan data apa yang dikumpulkan, untuk tujuan apa, siapa yang dapat mengakses, dan berapa lama data disimpan.
9. **Gangguan layanan dan perubahan kebijakan:** pengguna diberi informasi jika layanan atau ketentuan berubah.

Ketentuan tentang jumlah maksimal buku, lama peminjaman, masa pengambilan, nominal denda, dan perpanjangan **jangan ditentukan secara asal**. Nilainya berbeda antarperpustakaan dan harus dapat disesuaikan dengan kebijakan institusi. Pada prototype, gunakan nilai contoh dengan label “Contoh kebijakan — dapat diubah”.

Contoh layanan perpustakaan menunjukkan variasi kebijakan: Perpustakaan Jakarta menyebut batas dua eksemplar dan masa pinjam 14 hari untuk jenis keanggotaan tertentu, sedangkan aturan perpustakaan lain dapat berbeda. Jadikan angka tersebut sebagai bukti bahwa kebijakan bersifat institusional, bukan standar universal. Referensi: [Layanan Perpustakaan Jakarta](https://dispusip.jakarta.go.id/dinas/library/services/layanan-stationary) dan [Tata Tertib Cyber Library Universitas Nasional](https://perpustakaan.unas.ac.id/regulasi/).

### 6.4 Beranda anggota

**Tujuan:** menjadi titik masuk untuk menemukan koleksi dan aktivitas membaca.

#### Header

- Logo LAIBO di sisi kiri.
- Search bar di area tengah dengan placeholder yang disarankan: **“Mau baca apa hari ini?”**. Versi Inggris “What would you like to read today?” dapat digunakan jika seluruh antarmuka memang bilingual; hindari mencampur bahasa secara acak.
- Ikon Wishlist, Notifikasi, dan Akun di sisi kanan pada desktop.
- Saat halaman digulir ke bawah, header dapat mengecil menjadi versi ringkas. Search bar dapat berubah menjadi ikon pencarian, tetapi pastikan pengguna tetap mudah mengakses pencarian.
- Saat pengguna menggulir kembali ke atas, header dapat tampil penuh lagi. Hindari perubahan ukuran yang terlalu agresif.

#### Konten beranda

Susunan rekomendasi yang disarankan:

1. **Hero/featured collection:** satu banner koleksi pilihan atau tema bacaan. Jangan terlalu tinggi agar katalog tetap terlihat tanpa banyak scroll.
2. **Lanjutkan Membaca:** muncul hanya jika ada progres bacaan digital.
3. **Pilihan untukmu:** beberapa rekomendasi berdasarkan kategori/popularitas contoh.
4. **Sedang Populer:** koleksi dengan label periode, misalnya “Minggu ini”.
5. **Jelajahi Kategori:** genre atau bidang ilmu.
6. **Koleksi Terbaru:** buku yang baru ditambahkan.

Untuk tampilan katalog, gunakan grid yang konsisten daripada masonry Pinterest sebagai pola utama. Sampul memiliki rasio tetap agar halaman tidak terasa berantakan. Rekomendasi jumlah kolom: 2 kolom pada mobile kecil, 3 kolom pada mobile lebar/tablet kecil, 4 kolom pada tablet/desktop kecil, dan 5 kolom pada desktop lebar. Sesuaikan berdasarkan lebar kartu dan keterbacaan judul.

Isi kartu buku:

- Sampul buku.
- Judul buku.
- Nama penulis.
- Badge kecil ketersediaan, bila relevan.

Sampul menjadi daya tarik utama, tetapi jangan mengorbankan teks alternatif gambar dan informasi judul/penulis.

### 6.5 Detail buku

Halaman detail buku perlu menjawab tiga hal sebelum pengguna melakukan tindakan: **buku ini tentang apa, tersedia dengan cara apa, dan apa yang harus dilakukan untuk meminjamnya?**

#### Area informasi utama

- Sampul buku.
- Judul.
- Penulis/pengarang.
- Tahun terbit.
- Rating dan jumlah ulasan.
- Kategori/genre.
- Status koleksi.
- Tombol Wishlist.
- Tombol tindakan utama yang menyesuaikan status dan jenis koleksi.

#### Ringkasan ketersediaan

Pisahkan angka yang berkaitan dengan koleksi fisik dan digital. Hindari satu angka “Total Copy” jika tidak jelas apakah yang dimaksud eksemplar fisik atau lisensi digital.

Informasi yang dapat ditampilkan:

- Eksemplar fisik tersedia.
- Eksemplar fisik sedang dipinjam.
- Eksemplar fisik dalam perbaikan.
- Kuota/lisensi digital tersedia (bila koleksi digital memiliki batas akses).
- Jumlah pengguna dalam antrean.

Angka seperti “telah dibaca oleh” atau “sedang dipinjam oleh” boleh ditampilkan sebagai statistik agregat contoh, tetapi tidak perlu mengungkap identitas peminjam lain.

#### Tombol pinjam

Ubah tombol generik “Pinjam” menjadi tindakan yang lebih jelas:

- **Pinjam Digital** — jika versi digital tersedia dan pengguna memenuhi syarat.
- **Reservasi Buku Fisik** — jika eksemplar fisik tersedia untuk reservasi.
- **Masuk Antrean** — jika jalur yang dipilih sedang tidak tersedia tetapi antrean dibuka.
- **Tidak Tersedia** — jika koleksi tidak dapat dipinjam saat itu.

Saat pengguna memilih tindakan, tampilkan panel/modal ringkas yang menjelaskan jenis peminjaman, durasi, tenggat, dan syarat. Sediakan tombol kembali/batal yang jelas.

#### Tab informasi lanjutan

Gunakan tab horizontal atau segmented control:

1. **Deskripsi** — tab default; tampilkan ringkasan dan tombol “Baca selengkapnya” jika teks panjang.
2. **Detail** — pengarang, penerbit, tahun terbit, ISBN/e-ISBN jika tersedia, kategori, bahasa, jumlah halaman, format, dan opsi salin sitasi.
3. **Ulasan** — avatar/inisial, nama tampilan, rating, tanggal, dan isi ulasan. Pada prototype, ulasan ditampilkan dari data contoh. Jangan tampilkan form ulasan seolah-olah menyimpan ulasan sungguhan jika belum ada backend.
4. **Informasi Buku Fisik** — lokasi cabang, alamat/jam layanan jika diperlukan, kode rak, status eksemplar, kebijakan pengambilan, kebutuhan persetujuan, dan batas waktu pengambilan setelah reservasi dikonfirmasi.

Untuk buku yang membutuhkan persetujuan khusus, gunakan kalimat yang lebih informatif daripada hanya “Persetujuan: Ya”. Contoh: **“Persetujuan petugas diperlukan sebelum reservasi dikonfirmasi.”** Jika tidak ada, tampilkan **“Tidak memerlukan persetujuan khusus.”**

Informasi tambahan yang layak untuk jalur fisik:

- Nama cabang/lokasi perpustakaan.
- Kode klasifikasi dan kode rak.
- Kondisi eksemplar (baik, perlu perbaikan, dan sebagainya).
- Jumlah eksemplar yang dapat dipinjam.
- Jam layanan dan hari operasional.
- Batas waktu pengambilan setelah reservasi disetujui.
- Catatan aksesibilitas atau pembatasan koleksi jika ada.

“Ukuran file” hanya ditampilkan untuk koleksi digital, bukan sebagai informasi umum untuk semua buku. Untuk koleksi cetak, metadata ISBN lebih relevan; e-ISBN hanya ditampilkan jika memang tersedia. Fitur sitasi sebaiknya menjadi tombol “Salin Sitasi” dengan format yang jelas, misalnya APA 7, dan menggunakan metadata buku yang ada.

#### Buku serupa

Tempatkan setelah detail dan tab informasi. Gunakan kartu dengan pola yang sama seperti katalog beranda. Rekomendasi dapat didasarkan pada kategori, penulis, atau topik yang sama; pada prototype cukup menggunakan relasi manual di data contoh.

### 6.6 Pencarian dan katalog

Halaman Cari menjadi tempat utama untuk menjelajahi seluruh koleksi.

Komponen:

- Kolom input pencarian yang tetap terlihat di bagian atas.
- Hasil jumlah koleksi yang ditemukan.
- Tombol filter lanjutan.
- Dropdown urutan, misalnya Relevansi, Terbaru, Terlama, Judul A–Z, Judul Z–A, Rating tertinggi, dan Terpopuler.
- Grid katalog yang responsif.
- Pagination sederhana atau tombol “Muat lainnya” untuk prototype.

**Filter lanjutan** disarankan berbentuk drawer dari sisi kanan pada desktop dan bottom sheet/half-screen sheet pada mobile. Kelompok filter:

- Genre/kategori.
- Penulis.
- Penerbit.
- Tahun terbit (rentang atau pilihan tahun).
- Bahasa.
- Bidang ilmu.
- Jenis koleksi (digital/fisik).
- Ketersediaan (tersedia, dipinjam, antrean, dalam perbaikan/tidak tersedia).
- Popularitas (hari ini, minggu ini, bulan ini, sepanjang waktu).
- ISBN/e-ISBN.

Sediakan tombol “Terapkan Filter” dan “Reset”. Jumlah filter aktif sebaiknya terlihat sebagai badge kecil. Jangan membuat filter yang tidak dapat mengubah daftar hasil pada prototype.

Saat search bar di header diklik:

- Fokus berpindah ke input pencarian.
- Tampilkan panel saran/tren dengan maksimal tiga contoh pencarian populer.
- Backdrop boleh sedikit menggelapkan atau memburamkan halaman.
- Enter atau pemilihan saran membawa pengguna ke halaman Cari dengan kata kunci sudah terisi.

Sediakan keadaan halaman: hasil ditemukan, tidak ada hasil, pencarian kosong, dan sedang memuat.

### 6.7 Wishlist

- Tampilkan daftar buku yang disimpan pengguna.
- Sediakan urutan Judul A–Z, Judul Z–A, Terbaru ditambahkan, dan Terlama ditambahkan.
- Setiap item memiliki tindakan untuk membuka detail atau menghapus dari wishlist.
- Jika kosong, tampilkan ilustrasi/ikon sederhana, pesan ramah, dan tombol “Jelajahi Buku”.

### 6.8 Notifikasi

Notifikasi disusun dari yang terbaru dan dapat dikelompokkan berdasarkan tanggal atau kategori.

Jenis notifikasi contoh:

1. **Informasi perpustakaan:** perubahan jam layanan, hari libur, atau pengumuman.
2. **Pengingat pengembalian:** informasi tanggal jatuh tempo dan sisa waktu.
3. **Antrean tersedia:** buku yang ditunggu telah tersedia, disertai batas waktu konfirmasi/pengambilan jika berlaku.
4. **Aktivitas akun:** pemberitahuan login dari perangkat baru sebagai contoh keamanan.
5. **Status transaksi:** reservasi diterima, menunggu persetujuan, siap diambil, peminjaman selesai, atau buku dikembalikan.

Untuk notifikasi keamanan, gunakan tindakan yang eksplisit: **“Ya, ini saya”** dan **“Bukan saya”**. Dalam prototype, klik hanya mengubah status demo atau membuka panel penjelasan; jangan mengklaim akun benar-benar telah diamankan.

Notifikasi “perpustakaan akan segera ditutup” hanya masuk akal jika sistem mengetahui cabang yang digunakan dan jam operasionalnya. Untuk prototype, isi dengan data contoh yang mencantumkan cabang dan waktu.

### 6.9 Profil dan Rak Saya

Akun pengguna sebaiknya tidak hanya menjadi tempat melihat nama. Gunakan profil sebagai pusat aktivitas peminjaman.

#### Profil

- Foto profil atau avatar inisial.
- Nama pengguna.
- ID anggota.
- Email (boleh disamarkan sebagian).
- Status keanggotaan.
- Tombol edit profil (simulasi).

#### Ringkasan aktivitas

- Pinjaman digital aktif.
- Reservasi buku fisik aktif.
- Antrean aktif.
- Buku yang harus dikembalikan segera.
- Riwayat peminjaman.
- Denda atau catatan administratif jika ada.

Buat status mudah dibedakan: Aktif, Menunggu Persetujuan, Siap Diambil, Sedang Dipinjam, Terlambat, Selesai, dan Dibatalkan.

**Rak Saya** dapat memecah aktivitas menjadi tab:

- Rak Digital — buku digital yang sedang dipinjam dan tombol “Lanjutkan Membaca”.
- Reservasi Fisik — reservasi yang menunggu/siap diambil.
- Antrean — daftar buku yang sedang ditunggu.
- Riwayat — transaksi yang telah selesai atau dibatalkan.

### 6.10 Pengaturan

Pisahkan pengaturan umum dan pengaturan membaca agar pengguna paham bahwa beberapa opsi hanya mengubah reader, bukan seluruh tampilan aplikasi.

| Kelompok | Pengaturan |
|---|---|
| Umum | Tema terang/gelap/ikuti sistem, bahasa, notifikasi. |
| Tampilan Membaca | Ukuran teks, jenis font reader, jarak baris, margin, warna latar halaman, warna teks, dan mode halaman. |
| Privasi & Akun | Kebijakan privasi, ketentuan layanan, sesi/perangkat (sekadar tampilan demo), dan keluar akun. |
| Bantuan | Pusat Bantuan, FAQ, dan hubungi petugas. |
| Tentang LAIBO | Versi prototype, informasi aplikasi, dan kredit. |

Fitur “Hapus riwayat” perlu dijelaskan cakupannya. Bedakan riwayat pencarian/baca dari riwayat transaksi peminjaman. Pada sistem nyata, riwayat transaksi mungkin perlu disimpan untuk keperluan operasional dan audit, sehingga tidak seharusnya dihapus melalui tombol yang sama.

### 6.11 Reader digital

Karena LAIBO menawarkan jalur pinjam digital, reader adalah bagian penting yang belum disebutkan secara eksplisit dalam rancangan awal.

Komponen reader prototype:

- Judul buku dan nama penulis.
- Tombol kembali ke Rak Digital.
- Area halaman/teks bacaan contoh.
- Navigasi halaman sebelumnya/berikutnya.
- Indikator progres baca.
- Pengaturan ukuran teks, font, jarak baris, dan tema halaman.
- Bookmark/tandai halaman.
- Daftar isi atau navigasi bab jika diperlukan.
- Informasi masa pinjam yang dapat dibuka dari panel detail.

Prototype dapat memakai teks contoh atau konten yang memang bebas digunakan. Jangan mengisi reader dengan salinan buku berhak cipta tanpa izin. Reader tidak perlu memiliki fitur unduh pada tahap ini.

### 6.12 Customer Service / Pusat Bantuan anggota

Halaman bantuan menampilkan tampilan percakapan seperti layanan chat, tetapi untuk prototype:

- Gunakan pesan contoh dari pengguna dan petugas.
- Kolom pesan boleh dibuat nonaktif atau diberi label “Simulasi — pesan tidak dikirim”.
- Sediakan contoh status percakapan: Menunggu, Dibalas, dan Selesai.
- Sediakan tombol kembali dan informasi jam layanan.

Jika ingin memperlihatkan interaksi tanpa backend, tombol quick reply dapat mengganti isi percakapan menjadi skenario demo. Jangan menampilkan indikator “online” atau “pesan terkirim” yang mengesankan adanya petugas sungguhan.

## 7. Spesifikasi Area Pengelola

### 7.1 Prinsip desain dashboard

Area pengelola perlu lebih fungsional daripada area anggota. Utamakan tabel, status, pencarian internal, filter, dan tindakan yang jelas. Gunakan identitas warna LAIBO yang sama, tetapi kurangi elemen dekoratif.

Dashboard tidak harus menampilkan semua data sekaligus. Sajikan ringkasan operasional dan daftar hal yang perlu ditangani.

### 7.2 Dashboard pengelola

Ringkasan yang disarankan:

- Total judul koleksi.
- Total eksemplar fisik.
- Total koleksi digital/lisensi akses.
- Peminjaman aktif.
- Reservasi menunggu persetujuan.
- Pengembalian terlambat.
- Buku dalam perbaikan.
- Pesan bantuan yang belum ditangani.

Di bawah kartu ringkasan, tampilkan:

- Aktivitas peminjaman/pengembalian terbaru.
- Reservasi yang perlu diproses.
- Daftar buku yang perlu pemeriksaan atau perbaikan.
- Ringkasan tiket bantuan.

Angka pada prototype berasal dari data contoh dan harus diberi penanda “Data Demo”. Jangan mengesankan statistik tersebut berasal dari database aktif.

### 7.3 Katalog dan data bibliografi

Halaman Katalog & Koleksi digunakan untuk melihat dan mengelola **data judul buku**, bukan status setiap eksemplar.

Kolom tabel yang disarankan:

- Sampul.
- Judul.
- Penulis.
- Kategori.
- Tahun terbit.
- Jenis koleksi (fisik/digital/keduanya).
- Jumlah eksemplar/lisensi.
- Status publikasi (aktif, disembunyikan, perlu tinjauan).
- Tindakan detail/edit.

Form tambah/edit judul:

- Judul.
- Pengarang/penulis.
- Penerbit.
- Tahun terbit.
- ISBN dan/atau e-ISBN jika tersedia.
- Bahasa.
- Kategori/genre dan bidang ilmu.
- Deskripsi/sinopsis.
- Sampul.
- Jenis koleksi: fisik, digital, atau keduanya.
- Format dan ukuran file khusus koleksi digital.
- Status hak akses/lisensi digital (untuk rancangan masa depan).

### 7.4 Inventaris, kodefikasi, dan kondisi eksemplar

Pisahkan **data judul** dari **data eksemplar**. Satu judul dapat memiliki beberapa salinan fisik dengan lokasi dan kondisi berbeda. Ini penting agar petugas tidak hanya melihat “buku tersedia” tanpa mengetahui eksemplar mana yang tersedia.

Setiap eksemplar fisik dapat memiliki:

- Kode inventaris unik/barcode atau QR (visual saja pada prototype).
- Kode klasifikasi (misalnya sistem klasifikasi yang dipakai institusi).
- Lokasi cabang, ruang, rak, dan tingkat.
- Tahun/tanggal perolehan.
- Sumber perolehan.
- Harga/perkiraan nilai jika kebijakan institusi memerlukannya.
- Kondisi terakhir.
- Status sirkulasi.

Contoh kode internal untuk visual prototype: `LBO-FIS-000124`. Format tersebut hanya contoh dan perlu disesuaikan dengan aturan kode institusi. Jika perpustakaan memakai DDC atau sistem klasifikasi lain, tampilkan sebagai kolom berbeda dari kode inventaris internal.

Status eksemplar yang disarankan:

- Baru/Diterima.
- Menunggu pemeriksaan.
- Tersedia.
- Direservasi.
- Sedang dipinjam.
- Terlambat dikembalikan.
- Dalam perbaikan.
- Rusak/tidak layak.
- Hilang.
- Tidak untuk dipinjamkan.

Status sebuah eksemplar tidak boleh bercampur dengan status publikasi judul. Contohnya, judul dapat tetap aktif di katalog meskipun salah satu eksemplarnya sedang diperbaiki.

### 7.5 Sumber perolehan buku

Catat asal koleksi agar riwayat inventaris lebih jelas:

- Pembelian.
- Hibah/sumbangan.
- Transfer dari unit/cabang lain.
- Pengadaan program atau sumber lain.

Detail dapat mencakup tanggal penerimaan, pihak/sumber, dokumen pendukung, jumlah eksemplar, dan catatan. Untuk prototype, tampilkan formulir dan tabel contoh tanpa proses akuntansi yang kompleks.

### 7.6 Pemeriksaan kelayakan buku

Buat halaman atau panel pemeriksaan yang dapat dibuka dari detail eksemplar.

Checklist pemeriksaan fisik:

- Sampul dan jilid dalam kondisi baik.
- Halaman lengkap.
- Tidak ada kerusakan yang mengganggu pembacaan.
- Informasi bibliografi sesuai.
- Kode inventaris dan label lokasi terbaca.
- Buku aman untuk disirkulasikan.

Pilihan hasil pemeriksaan:

- Layak dipinjam.
- Layak dengan catatan.
- Perlu perbaikan.
- Tidak layak/tidak disirkulasikan.

Untuk koleksi digital, pemeriksaan berbeda: file dapat dibuka, metadata sesuai, format terbaca, dan hak akses/lisensi telah dipastikan. Jangan menerapkan checklist kerusakan fisik pada e-book.

### 7.7 Sirkulasi: peminjaman dan pengembalian

Halaman Sirkulasi menjadi pusat pekerjaan petugas.

Fitur tampilan:

- Cari anggota berdasarkan ID/nama.
- Cari judul atau kode eksemplar.
- Tampilkan status keanggotaan dan pinjaman aktif.
- Catat penyerahan buku fisik.
- Catat pengembalian.
- Tampilkan tanggal pinjam dan tenggat.
- Tampilkan status terlambat/denda jika aturan institusi menggunakannya.
- Perpanjangan pinjaman jika diperbolehkan.
- Riwayat transaksi.

Untuk alur buku fisik, status reservasi “Siap Diambil” baru berubah menjadi “Sedang Dipinjam” setelah petugas mencatat penyerahan buku. Reservasi saja tidak otomatis berarti buku telah dipinjam.

Untuk peminjaman digital, proses aktivasi akses dapat ditampilkan sebagai skenario simulasi dan masuk ke Rak Digital. Masa pinjam harus tampak pada detail pinjaman.

### 7.8 Reservasi dan antrean

Halaman ini menampilkan:

- Reservasi baru.
- Menunggu persetujuan.
- Siap diambil.
- Melewati batas pengambilan.
- Dibatalkan.
- Antrean digital/fisik.

Petugas dapat membuka detail pemohon dan koleksi, menyetujui/menolak dengan alasan, serta mengubah status menjadi siap diambil. Sediakan konfirmasi sebelum tindakan yang mengubah status. Pada prototype, perubahan status cukup memperbarui data tampilan.

### 7.9 Manajemen anggota

Tabel anggota dapat menampilkan:

- Nama dan ID anggota.
- Email yang disamarkan pada tampilan daftar jika tidak dibutuhkan.
- Tanggal bergabung.
- Status akun (aktif, ditangguhkan, nonaktif).
- Jumlah pinjaman aktif.
- Tunggakan/denda jika ada.
- Tindakan lihat detail.

Halaman detail anggota berisi profil, status, pinjaman aktif, riwayat transaksi, dan catatan bantuan. Hindari menampilkan data pribadi lebih banyak daripada yang diperlukan.

#### Penangguhan dan pemblokiran akun

Fitur ini masuk akal untuk pengelolaan perpustakaan, tetapi harus memiliki batasan dan jejak tindakan.

- Petugas biasa sebaiknya hanya dapat **mengajukan peninjauan** atau menandai akun untuk diperiksa.
- Administrator dapat menangguhkan/nonaktifkan akun sesuai kewenangan.
- Setiap tindakan harus memuat alasan, tanggal mulai, durasi/masa tinjau, petugas yang melakukan, dan status tindak lanjut.
- Berikan jalur untuk menghubungi petugas atau mengajukan keberatan.
- Bedakan penangguhan sementara dari penonaktifan permanen.
- Jangan menjadikan keterlambatan kecil sebagai alasan otomatis untuk pemblokiran permanen; konsekuensinya harus sesuai kebijakan tertulis.

Untuk prototype, gunakan modal konfirmasi yang menyebut dampak tindakan dengan jelas.

### 7.10 Pusat Bantuan pengelola

Tampilan berupa inbox tiket/percakapan:

- Daftar pesan masuk.
- Nama/ID anggota.
- Subjek atau ringkasan masalah.
- Waktu pesan.
- Status (Baru, Diproses, Menunggu Balasan, Selesai).
- Prioritas jika diperlukan.
- Panel detail percakapan.

Pada prototype, percakapan berisi data contoh. Tombol balas dapat menampilkan respons simulasi atau dinonaktifkan dengan keterangan yang jelas.

### 7.11 Manajemen staf dan hak akses

Informasi jumlah pengelola boleh ditampilkan, tetapi lebih tepat berada di menu khusus yang hanya dapat diakses Administrator.

Data minimum:

- Nama staf.
- ID staf.
- Peran.
- Status akun.
- Terakhir aktif (data demo).

Contoh hak akses:

| Aksi | Petugas | Administrator |
|---|---:|---:|
| Melihat katalog dan inventaris | Ya | Ya |
| Mengubah data koleksi | Ya, sesuai kewenangan | Ya |
| Memproses sirkulasi | Ya | Ya |
| Menangani tiket bantuan | Ya | Ya |
| Mengajukan peninjauan akun | Ya | Ya |
| Menangguhkan akun | Tidak/terbatas | Ya |
| Mengelola akun staf | Tidak | Ya |
| Mengubah kebijakan sistem | Tidak | Ya |

### 7.12 Laporan dan aktivitas

Untuk prototype, laporan cukup berupa ringkasan visual:

- Koleksi paling sering dipinjam.
- Jumlah peminjaman per periode.
- Eksemplar tersedia/dipinjam/dalam perbaikan.
- Pengembalian terlambat.
- Reservasi yang diproses.
- Aktivitas pengelola terbaru.

Gunakan data demo dan label periode yang jelas. Fitur ekspor CSV/PDF dapat menjadi prioritas lanjutan, bukan kebutuhan inti prototype UI/UX.

## 8. Alur Pengguna Utama

### 8.1 Masuk sebagai anggota

`Splash Screen → Login → Beranda → Ketentuan Layanan (kunjungan pertama) → Beranda`

### 8.2 Registrasi anggota

`Login → Daftar → Isi data → Validasi kata sandi → Persetujuan ketentuan & privasi → Konfirmasi demo → Beranda`

### 8.3 Menemukan dan meminjam buku digital

`Beranda/Cari → Detail Buku → Pinjam Digital → Ringkasan masa pinjam & ketentuan → Konfirmasi → Rak Digital → Reader`

Jika lisensi tidak tersedia:

`Detail Buku → Masuk Antrean → Konfirmasi antrean → Rak Saya/Antrean → Notifikasi saat tersedia`

### 8.4 Reservasi buku fisik

`Beranda/Cari → Detail Buku → Informasi Buku Fisik → Reservasi Buku Fisik → Pilih cabang (jika ada lebih dari satu) → Konfirmasi → Status Reservasi`

Jika perlu persetujuan petugas, status awal menjadi “Menunggu Persetujuan”. Setelah disetujui, pengguna menerima notifikasi “Siap Diambil” beserta lokasi dan batas waktu pengambilan. Transaksi peminjaman baru dimulai saat buku diserahkan dan dicatat petugas.

### 8.5 Mengelola aktivitas pinjaman

`Akun/Rak Saya → Pilih tab Digital/Fisik/Antrean/Riwayat → Detail aktivitas → Lanjutkan membaca / lihat lokasi pengambilan / perpanjang (jika tersedia) / kembalikan`

### 8.6 Proses petugas

`Login Pengelola → Dashboard → Reservasi/Sirkulasi/Koleksi → Buka detail → Periksa data dan status → Konfirmasi tindakan → Status diperbarui → Aktivitas tercatat`

## 9. Status, Pesan Sistem, dan Keadaan Antarmuka

Setiap halaman perlu mempunyai keadaan yang dirancang, bukan hanya tampilan ideal.

| Keadaan | Contoh penerapan |
|---|---|
| Loading | Skeleton kartu buku atau indikator pada tombol. |
| Empty | Wishlist kosong, belum ada pinjaman, belum ada notifikasi. |
| Success | Reservasi demo berhasil dibuat; jelaskan bahwa data hanya simulasi. |
| Warning | Buku hampir jatuh tempo, antrean tersedia, atau ada persetujuan yang dibutuhkan. |
| Error | Input tidak valid, filter gagal diterapkan, atau pencarian tidak menemukan hasil. |
| Disabled | Tombol pinjam tidak aktif karena stok kosong atau akun demo tidak memenuhi syarat. |
| Confirmation | Konfirmasi pembatalan reservasi, pengembalian, penangguhan akun, atau penghapusan riwayat. |

Gunakan bahasa pesan yang jelas dan membantu. Hindari pesan generik seperti “Error 404” tanpa penjelasan tindakan berikutnya.

## 10. Rekomendasi Prioritas Pengembangan Prototype

Agar cakupan proyek tetap realistis, fitur dibagi menjadi tiga tingkat.

### Prioritas 1 — Wajib terlihat dan dapat didemonstrasikan

- Splash screen dan autentikasi simulasi.
- Beranda anggota dan katalog buku.
- Search, filter dasar, dan sorting.
- Detail buku dengan pemisahan jalur digital/fisik.
- Wishlist.
- Rak Saya dengan status pinjaman contoh.
- Profil dan pengaturan tema.
- Dashboard pengelola.
- Katalog/inventaris dasar.
- Alur simulasi peminjaman digital dan reservasi fisik.
- Alur dasar peminjaman/pengembalian dari sisi petugas.

### Prioritas 2 — Memperkuat pengalaman

- Reader digital.
- Antrean dan notifikasi.
- Tab ulasan dan salin sitasi.
- Pemeriksaan kondisi buku.
- Pusat bantuan anggota dan pengelola.
- Manajemen anggota dengan status akun.
- Filter lanjutan dan laporan ringkas.

### Prioritas 3 — Opsional jika waktu memungkinkan

- Grafik tren peminjaman.
- Detail manajemen staf dan hak akses.
- Riwayat aktivitas pengelola.
- Animasi mikro yang lebih kaya.
- Ekspor laporan simulasi.
- Rekomendasi buku yang lebih personal.

Jika waktu pengerjaan terbatas, prioritaskan alur inti yang saling terhubung daripada membuat banyak halaman statis yang tidak dapat digunakan.

## 11. Rekomendasi Implementasi Front-end

### 11.1 Struktur kode

Walaupun menggunakan Vanilla JavaScript, pisahkan file berdasarkan tanggung jawab. Contoh struktur:

```text
laibo/
├── index.html
├── assets/
│   ├── images/
│   │   ├── covers/
│   │   ├── avatars/
│   │   └── illustrations/
│   └── icons/
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── user.css
│   └── admin.css
├── js/
│   ├── app.js
│   ├── router.js
│   ├── data/
│   │   ├── books.js
│   │   ├── users.js
│   │   ├── notifications.js
│   │   └── transactions.js
│   ├── services/
│   │   └── mock-service.js
│   ├── components/
│   ├── pages/
│   │   ├── user/
│   │   └── admin/
│   └── utils/
└── README.md
```

Struktur tersebut merupakan rekomendasi, bukan kewajiban. Jika prototype masih kecil, jumlah file dapat disederhanakan, tetapi pisahkan data contoh, komponen berulang, dan logika navigasi dari kode halaman.

### 11.2 Data contoh

Simpan data buku sebagai objek JavaScript yang konsisten. Setiap judul sebaiknya memiliki ID unik, metadata, kategori, jalur koleksi, dan relasi ke data eksemplar fisik atau lisensi digital. Gunakan satu sumber data untuk kartu katalog dan halaman detail agar informasi tidak berbeda antarhalaman.

Contoh properti konseptual:

```js
{
  id: "book-001",
  title: "Judul Contoh",
  author: "Nama Penulis",
  publisher: "Penerbit Contoh",
  publishedYear: 2024,
  isbn: "978-...",
  language: "Indonesia",
  categories: ["Fiksi", "Petualangan"],
  cover: "assets/images/covers/book-001.jpg",
  formats: ["physical", "digital"],
  physicalCopies: [],
  digitalAccess: {
    enabled: true,
    availableLicenses: 2,
    loanPeriodLabel: "Contoh masa pinjam"
  }
}
```

Data di atas hanya skema ilustratif. Jangan mengisi ISBN, jumlah lisensi, atau informasi bibliografi dengan data yang dikarang jika nantinya ditampilkan sebagai informasi buku sungguhan.

### 11.3 Interaksi yang perlu berfungsi

Untuk menunjukkan prototype setengah jadi yang meyakinkan, minimal pastikan:

- Navigasi antarhalaman berfungsi tanpa reload yang tidak perlu.
- Search memfilter daftar data contoh.
- Sorting mengubah urutan katalog.
- Filter mengubah hasil dan dapat di-reset.
- Kartu buku membuka detail buku yang benar.
- Tab detail dapat berpindah.
- Wishlist dapat menambah/menghapus buku.
- Tombol Pinjam Digital/Reservasi Fisik memperbarui status demo.
- Rak Saya memperlihatkan perubahan status yang konsisten.
- Theme switch mengubah seluruh komponen, bukan hanya latar.
- Form login/registrasi memiliki validasi tampilan.
- Menu pengelola dan tabel dapat difilter/dicari.
- Modal konfirmasi dapat dibatalkan maupun dilanjutkan.

Gunakan `localStorage` hanya untuk preferensi dan status demo non-sensitif seperti tema, wishlist, atau halaman terakhir. Jangan menyimpan password, token rahasia, atau data pribadi sensitif di sana.

### 11.4 Responsivitas dan aksesibilitas

- Mulai dari mobile layout, lalu perluas untuk tablet dan desktop.
- Pastikan bottom navigation tidak menutupi tombol atau konten terakhir; tambahkan ruang bawah yang cukup.
- Tabel pengelola dapat berubah menjadi kartu ringkas atau memiliki scroll horizontal pada layar kecil.
- Semua input memiliki label, bukan placeholder saja.
- Tombol dan ikon interaktif memiliki nama aksesibel.
- Sediakan focus state yang terlihat dan dukungan keyboard.
- Gunakan teks alternatif untuk sampul/ilustrasi yang bermakna.
- Periksa kontras teks pada kedua tema; jangan memakai warna aksen muda sebagai teks kecil pada latar putih.
- Hormati preferensi `prefers-reduced-motion` untuk pengguna yang mengurangi animasi.

## 12. Hal yang Perlu Diputuskan Sebelum Implementasi

Berikut keputusan produk yang masih membutuhkan konteks institusi dan belum boleh dianggap final:

1. **Satu cabang atau banyak cabang:** menentukan apakah pengguna perlu memilih lokasi perpustakaan ketika reservasi fisik.
2. **Jenis koleksi digital:** apakah semua e-book dibaca di web, hanya sebagian, atau reader sekadar demonstrasi UI.
3. **Lisensi digital:** berapa akses bersamaan yang dimiliki setiap judul dan apa aturan antreannya.
4. **Kebijakan sirkulasi:** jumlah maksimal buku, durasi pinjam, perpanjangan, batas waktu pengambilan, denda, dan penangguhan.
5. **Persetujuan khusus:** jenis buku apa yang memerlukan persetujuan dan siapa yang berwenang menyetujuinya.
6. **Klasifikasi dan kodefikasi:** standar klasifikasi yang digunakan perpustakaan dan format kode inventaris internal.
7. **Bahasa antarmuka:** Bahasa Indonesia sebagai bahasa utama dengan tagline Inggris, atau aplikasi bilingual penuh.
8. **Peran pengelola:** batas kewenangan petugas, administrator, dan pengelola utama.

Untuk tugas prototype, keputusan yang belum tersedia dapat ditandai sebagai asumsi demo. Jangan mengarang kebijakan seolah-olah telah ditetapkan oleh perpustakaan tertentu.

## 13. Penilaian dan Saran Utama atas Rancangan Awal

Bagian ini merangkum perubahan yang paling berdampak pada kejelasan rancangan.

| Rancangan awal | Penilaian | Rekomendasi |
|---|---|---|
| Satu pilihan “Online/Offline” setelah tombol Pinjam | Berpotensi ambigu. | Ubah menjadi “Pinjam Digital” dan “Reservasi Buku Fisik”. |
| Menampilkan file size dan total copy pada semua buku | Tidak semua informasi berlaku untuk kedua jenis koleksi. | Pisahkan metadata digital, jumlah lisensi, dan jumlah eksemplar fisik. |
| Header mengecil saat scroll | Ide baik jika perilakunya konsisten. | Gunakan header ringkas, tetapi search tetap mudah ditemukan. |
| Katalog gaya Pinterest | Bisa menarik, tetapi tinggi kartu yang berbeda dapat menyulitkan pemindaian informasi. | Gunakan grid sampul dengan rasio konsisten sebagai pola utama. |
| Bottom navigation untuk semua menu | Bisa terlalu padat. | Batasi pada Beranda, Cari, Rak Saya, dan Akun; Wishlist/Notifikasi dapat menjadi shortcut. |
| Password harus memiliki kombinasi karakter | Baik sebagai demonstrasi validasi, tetapi bukan keamanan menyeluruh. | Gunakan checklist yang jelas; jelaskan bahwa autentikasi nyata membutuhkan backend. |
| Kredensial pengelola tetap di kode | Tidak aman untuk aplikasi sungguhan. | Jangan hardcode kredensial produksi; gunakan akses demo terpisah. |
| Peringatan setelah lima login gagal | Cocok untuk simulasi keamanan. | Tampilkan modal; produksi memerlukan pembatasan di server. |
| Petugas dapat memblokir pengguna | Kewenangan terlalu luas jika tanpa batas. | Pisahkan petugas dan admin; wajib alasan, durasi, pencatatan, serta jalur keberatan. |
| Statistik “telah dibaca/dipinjam” | Menarik, tetapi dapat membocorkan aktivitas orang lain jika terlalu rinci. | Gunakan statistik agregat dan data contoh. |
| Profil berisi status dan denda | Relevan bagi anggota. | Tambahkan tab Rak Saya untuk memisahkan aktivitas aktif dan riwayat. |
| Pengaturan font dan warna baca | Tepat untuk layanan e-book. | Tempatkan di kelompok “Tampilan Membaca”, terpisah dari tema aplikasi. |
| Customer service berupa halaman chat statis | Cukup untuk prototype visual. | Tandai sebagai simulasi dan jangan mengesankan pesan benar-benar terkirim. |
| Informasi jumlah admin/pengelola | Bermanfaat bagi pengelola utama, bukan semua petugas. | Letakkan di Manajemen Staf dengan akses administrator. |
| Kelayakan buku | Penting untuk perpustakaan fisik. | Buat checklist kondisi dan keputusan kelayakan per eksemplar. |

### Kesimpulan rancangan

Arah LAIBO sudah memiliki pembeda yang jelas: perpustakaan fisik dan digital dihubungkan melalui katalog dan akun yang sama. Nilai utama yang perlu dijaga adalah **kemudahan menemukan buku, kejelasan cara memperoleh akses, dan transparansi status koleksi**.

Perbaikan paling penting bukan menambah banyak fitur, melainkan memperjelas perbedaan antara judul buku, eksemplar fisik, lisensi digital, reservasi, dan transaksi peminjaman. Jika konsep-konsep ini tertata, antarmuka anggota dan pengelola akan lebih mudah dirancang serta lebih masuk akal secara operasional.

## 14. Referensi Pengamatan

Referensi berikut digunakan sebagai bahan pengamatan pola layanan, bukan untuk menyalin seluruh desain atau kebijakan. Ketentuan setiap institusi dapat berbeda.

1. **Perpustakaan Nasional Republik Indonesia — iPusnas, Petunjuk Penggunaan.** Menunjukkan pola laman utama, pencarian, profil, notifikasi, reader, rak pinjaman, rak antrean, dan riwayat.  
   https://landing-ipusnas.perpusnas.go.id/howto.html
2. **Perpustakaan Jakarta — Layanan Stationary.** Contoh penjelasan layanan peminjaman fisik, syarat keanggotaan, masa pinjam, perpanjangan, dan konsekuensi keterlambatan.  
   https://dispusip.jakarta.go.id/dinas/library/services/layanan-stationary
3. **SmartLib by Gramedia — Syarat dan Ketentuan.** Referensi untuk memahami bahwa akses konten digital berkaitan dengan layanan dan lisensi penggunaan. Ketentuan usia dan layanan pada platform tersebut bukan ketentuan yang otomatis berlaku untuk LAIBO.  
   https://smartlib.gramedia.com/terms-conditions/id
4. **Universitas Nasional — Tata Tertib Cyber Library.** Contoh bahwa aturan jumlah buku, masa pinjam, perpanjangan, dan denda ditetapkan oleh masing-masing institusi.  
   https://perpustakaan.unas.ac.id/regulasi/

---

**Dokumen ini merupakan blueprint prototype UI/UX LAIBO, bukan dokumen kebijakan operasional atau legal final.** Ketentuan layanan, perlindungan data, hak akses koleksi digital, dan prosedur sanksi perlu divalidasi oleh institusi yang nantinya menggunakan sistem.
