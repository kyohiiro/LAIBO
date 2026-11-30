/* ==========================================================================================
   DATA KOLEKSI BUKU — SATU-SATUNYA SUMBER METADATA BUKU LAIBO
   Semua halaman (beranda, pencarian, detail, wishlist, Rak Saya, admin) membaca daftar `L.BOOKS` di bawah.

   ► CARA MENAMBAH BUKU BARU
   1. TEMPAT: tambahkan satu objek baru di AKHIR array `L.BOOKS` (sebelum tanda `];` paling bawah),
      dipisah koma dari objek sebelumnya. Jangan menyisipkan di tengah daftar.
   2. ID UNIK: isi `id` dengan 'book-' + nomor 3 digit berikutnya, mis. setelah 'book-031' → 'book-033' (id 'book-005' dan 'book-032' dikosongkan sementara).
      ID tidak boleh sama dengan buku lain dan jangan diubah setelah dipakai (dipakai oleh transaksi, ulasan,
      isi reader, wishlist, dan daftar `related`).
   3. COVER: simpan file PNG sampul di  assets/images/covers/  lalu tulis jalurnya di `cover`,
      mis. 'assets/images/covers/judul-buku.png'. Gunakan nama berhuruf kecil, tanpa spasi, dipisah tanda '-'.
      Ukuran apa pun diterima (disarankan 2:3, mis. 600×900 px); tampilan selalu dibingkai 2:3 (object-fit: contain)
      dengan latar solid, jadi sampul tidak dipotong dan tinggi kartu tetap seragam.
      SAAT INI semua buku memakai `cover: "assets/images/covers/"` (hanya folder, tanpa nama berkas). Nilai itu dianggap
      "belum ada sampul": LAIBO menampilkan sampul bawaan (warna `coverStyle`), tanpa gambar rusak.
      Setelah PNG ditaruh di folder covers, ganti nilainya menjadi jalur lengkap berkas, lalu F5 dan periksa kartu
      di beranda, pencarian, serta halaman detail buku itu.
   4. METADATA: isi title, author, publisher, year, language, categories (pilih dari L.CATEGORIES),
      field (bidang ilmu, dari L.FIELDS), description, pages, classification, isbn (kosongkan bila tidak ada
      — JANGAN mengarang ISBN), rating & ratingCount (sesuaikan dengan ulasan di js/data/reviews.js).
   5. KETERSEDIAAN — ditentukan oleh blok `collection`:
        • buku CETAK  → `physical: { copies: ['PST', 'TMR'], requiresApproval: false }`
          setiap item di `copies` = SATU eksemplar fisik di cabang tersebut (kode cabang: lihat L.BRANCHES).
          `requiresApproval: true` = reservasi harus disetujui petugas (koleksi langka/rujukan).
        • buku DIGITAL → `digital: { licenses: 3, loanDays: 7, fileSizeMB: 4.2 }`
          `licenses` = jumlah lisensi (peminjam digital yang boleh membaca bersamaan).
        • Hapus blok yang tidak berlaku. Isi keduanya bila buku tersedia cetak DAN digital.
   6. BUKU TERKAIT: isi `related` dengan daftar id buku lain yang ada, mis. ['book-001', 'book-003'].
      Id yang tidak ada akan diabaikan secara otomatis.
   7. SUMBER: tulis URL sumber metadata di komentar `// Sumber:` di atas objek buku. Jangan mengarang ISBN,
      penerbit, penulis, atau tahun; kosongkan bila belum terverifikasi.
   8. ISI READER (opsional): untuk buku digital, tambahkan isi bacaan di js/data/reader-content.js
      dengan id yang SAMA. Tanpa isi, reader menampilkan keterangan "isi belum tersedia".
   Setelah menyimpan file ini cukup MUAT ULANG halaman (F5): LAIBO mendeteksi perubahan data awal dan otomatis
   membangun ulang data di browser (perubahan yang dibuat lewat aplikasi, mis. pinjaman baru, ikut kembali ke awal).

   ► CONTOH LENGKAP (salin, hilangkan tanda komentar, ubah isinya):
   {
     id: 'book-033',
     title: 'Judul Buku Baru',
     author: 'Nama Penulis',
     publisher: 'Nama Penerbit',
     year: 2025,
     isbn: '',                                   // kosongkan jika tidak ada
     language: 'Indonesia',
     categories: ['Fiksi'],                      // minimal satu, dari L.CATEGORIES
     field: 'Sastra',                            // dari L.FIELDS
     description: 'Ringkasan singkat isi buku, dua sampai tiga kalimat.',
     cover: 'assets/images/covers/judul-buku-baru.png',
     coverStyle: { hue: 210, pattern: 1 },       // hanya dipakai bila file cover tidak ada (pattern 0–4)
     pages: 280,
     rating: 4.5,
     ratingCount: 0,
     classification: '899.221',
     collection: {
       physical: { copies: ['PST', 'TMR'], requiresApproval: false },
       digital: { licenses: 2, loanDays: 7, fileSizeMB: 3.5 }
     },
     related: ['book-001', 'book-002'],
     popularity: { day: 0, week: 0, month: 0, all: 0 },
     addedDaysAgo: 0,                            // 0 = ditambahkan hari ini (untuk urutan "Koleksi Terbaru")
     status: 'aktif'                             // aktif | perlu-tinjauan | disembunyikan
   },
   ========================================================================================== */
(function (L) {
  L.BRANCHES = [
    {
      id: "PST",
      name: "Cabang Pusat",
      address:
        "Jl. Jenderal Ahmad Yani No. 83, Kecamatan Seberang Ulu I, Kota Palembang, Sumatera Selatan 30121",
      hours: "Setiap Hari, 08.00–22.00",
    },
    {
      id: "TMR",
      name: "Cabang Timur",
      address:
        "Jl. Srijaya Negara, Bukit Lama, Kec. Ilir Barat I, Kota Palembang, Sumatera Selatan 30128",
      hours: "Senin–Jumat, 08.00–17.00",
    },
  ];
  // Kategori & bidang ilmu: cukup tambah teks di sini, lalu dipakai otomatis oleh filter pencarian, beranda, dan form katalog admin.
  L.CATEGORIES = [
    "Fiksi",
    "Fantasi & Petualangan",
    "Misteri",
    "Romansa",
    "Fiksi Ilmiah",
    "Komik & Light Novel",
    "Biografi",
    "Sains & Teknologi",
    "Sejarah & Budaya",
    "Bisnis & Ekonomi",
    "Pengembangan Diri",
    "Agama & Spiritualitas",
    "Anak & Remaja",
  ];
  L.FIELDS = [
    "Sastra",
    "Budaya Populer",
    "Filsafat",
    "Agama",
    "Ilmu Alam",
    "Teknologi Informasi",
    "Ilmu Sosial",
    "Ekonomi",
    "Psikologi",
    "Sejarah",
    "Pendidikan",
    "Teknik & Arsitektur",
  ];

  /* ------------------------------ DAFTAR BUKU ------------------------------
     Urutan = urutan id. Rating/jumlah ulasan dihitung otomatis dari js/data/reviews.js. */
  L.BOOKS = [
    {
      id: "book-001",
      title: "Laut Bercerita",
      author: "Leila S. Chudori",
      publisher: "Kepustakaan Populer Gramedia (KPG)",
      year: 2017,
      isbn: "978-602-424-694-5",
      language: "Indonesia",
      categories: ["Fiksi", "Sejarah & Budaya"],
      field: "Sastra",
      description:
        "Novel Leila S. Chudori tentang sekelompok mahasiswa aktivis awal 1990-an dan keluarga yang mencari mereka yang hilang. Kisah dituturkan bergantian oleh Laut dan adiknya, Asmara Jati, dengan alur yang melompat antara masa lalu dan penahanan.",
      cover: "assets/images/covers/laut-bercerita.jpg",
      coverStyle: { hue: 215, pattern: 1 },
      pages: 379,
      rating: 0,
      ratingCount: 0,
      classification: "899.221",
      collection: {
        physical: { copies: ["PST", "PST", "TMR"], requiresApproval: false },
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 3.8 },
      },
      related: ["book-002", "book-008", "book-012"],
      popularity: { day: 3, week: 9, month: 28, all: 48 },
      addedDaysAgo: 8,
      status: "aktif",
    },

    {
      id: "book-002",
      title: "Bumi Manusia",
      author: "Pramoedya Ananta Toer",
      publisher: "Hasta Mitra",
      year: 1980,
      isbn: "9789799731234",
      language: "Indonesia",
      categories: ["Fiksi", "Sejarah & Budaya"],
      field: "Sejarah",
      description:
        "Novel pertama Tetralogi Buru karya Pramoedya Ananta Toer. Berlatar Hindia Belanda awal abad ke-20, kisahnya mengikuti Minke, pelajar pribumi di sekolah Belanda, bersama Nyai Ontosoroh dan Annelies di tengah ketidakadilan kolonial.",
      cover: "assets/images/covers/bumi-manusia.jpg",
      coverStyle: { hue: 250, pattern: 2 },
      pages: 535,
      rating: 0,
      ratingCount: 0,
      classification: "899.221",
      collection: {
        physical: { copies: ["PST", "PST"], requiresApproval: false },
        digital: { licenses: 3, loanDays: 7, fileSizeMB: 4.2 },
      },
      related: ["book-001", "book-003", "book-024"],
      popularity: { day: 2, week: 10, month: 30, all: 52 },
      addedDaysAgo: 13,
      status: "aktif",
    },

    {
      id: "book-003",
      title: "Laskar Pelangi",
      author: "Andrea Hirata",
      publisher: "Bentang Pustaka",
      year: 2005,
      isbn: "9793062797",
      language: "Indonesia",
      categories: ["Fiksi", "Anak & Remaja"],
      field: "Pendidikan",
      description:
        "Novel Andrea Hirata tentang sepuluh anak dari keluarga sederhana di Belitung Timur yang bersekolah di sekolah Muhammadiyah serba terbatas. Kisahnya merangkum persahabatan, mimpi, dan perjuangan belajar bersama guru yang setia.",
      cover: "assets/images/covers/laskar-pelangi.jpg",
      coverStyle: { hue: 145, pattern: 3 },
      pages: 529,
      rating: 0,
      ratingCount: 0,
      classification: "899.221",
      collection: {
        physical: { copies: ["PST", "TMR"], requiresApproval: false },
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 4.0 },
      },
      related: ["book-002", "book-012", "book-007"],
      popularity: { day: 4, week: 12, month: 33, all: 55 },
      addedDaysAgo: 1,
      status: "aktif",
    },

    {
      id: "book-004",
      title: "Seporsi Mie Ayam Sebelum Mati",
      author: "Brian Khrisna",
      publisher: "Gramedia Widiasarana Indonesia",
      year: 2025,
      isbn: "9786020531328",
      language: "Indonesia",
      categories: ["Fiksi"],
      field: "Psikologi",
      description:
        "Novel tentang Ale, pria berusia 37 tahun yang mengalami depresi berat dan merasa hidupnya kehilangan makna. Keinginan sederhananya menikmati seporsi mie ayam justru membawanya pada pertemuan dan pengalaman baru. Bila tema ini terasa dekat, bicaralah dengan tenaga profesional atau orang tepercaya.",
      cover: "assets/images/covers/seporsi-mie-ayam-sebelum-mati.jpg",
      coverStyle: { hue: 205, pattern: 4 },
      pages: 210,
      rating: 0,
      ratingCount: 0,
      classification: "899.221",
      collection: {
        physical: { copies: ["PST", "TMR"], requiresApproval: false },
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 2.8 },
      },
      related: ["book-023", "book-011", "book-010"],
      popularity: { day: 3, week: 8, month: 24, all: 40 },
      addedDaysAgo: 6,
      status: "aktif",
    },

    {
      id: "book-005",
      title: "Islam ala Prabowo",
      author: "	Abdur Rahim Hasan",
      publisher: "	Atmosphere Publishing House",
      year: 2025,
      isbn: "	978-623-89676-5-0",
      language: "Indonesia",
      categories: ["Biografi"],
      field: "Agama",
      description:
        "Islam ala Prabowo: Cara Prabowo Subianto Mengamalkan Ajaran Islam adalah buku berbahasa Indonesia yang membahas kehidupan keagamaan, nilai-nilai Islam, karakter, dan kepemimpinan Presiden Indonesia Prabowo Subianto. Buku tersebut disusun oleh Abdur Rahim Hasan, Rikal Dikri, dan Mush'ab Muqoddas serta diterbitkan pada 2025. Buku ini berusaha menggambarkan nilai-nilai Islam yang oleh para penyusun dan kontributornya dianggap tercermin dalam kehidupan pribadi, perjalanan militer, pandangan kebangsaan, diplomasi, serta gaya kepemimpinan Prabowo.",
      cover: "assets/images/covers/islam-ala-prabowo.jpg",
      coverStyle: { hue: 40, pattern: 1 },
      pages: 346,
      rating: 0,
      ratingCount: 0,
      classification: "923.1",
      collection: {
        physical: { copies: ["PST", "PST"], requiresApproval: false },
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 2.5 },
      },
      related: ["book-006", "book-031"],
      popularity: { day: 0, week: 2, month: 7, all: 12 },
      addedDaysAgo: 16,
      status: "aktif",
    },

    {
      id: "book-006",
      title: "Jokowi Pemimpin Rakyat Berjiwa Rocker",
      author: "Yon Thayrun",
      publisher: "Noura Books",
      year: 2012,
      isbn: "9786029498462",
      language: "Indonesia",
      categories: ["Biografi"],
      field: "Ilmu Sosial",
      description:
        "Biografi tentang Joko Widodo karya Yon Thayrun. Menurut deskripsinya, buku ini mengisahkan masa kecil dan perjalanan hidupnya dari keluarga sederhana hingga dikenal publik.",
      cover: "assets/images/covers/jokowi-pemimpin-rakyat.jpg",
      coverStyle: { hue: 40, pattern: 1 },
      pages: 230,
      rating: 5,
      ratingCount: 20,
      classification: "923.1",
      collection: {
        physical: { copies: ["PST", "PST"], requiresApproval: false },
        digital: { licenses: 3, loanDays: 7, fileSizeMB: 123 },
      },
      related: ["book-001", "book-008", "book-009"],
      popularity: { day: 0, week: 2, month: 7, all: 12 },
      addedDaysAgo: 16,
      status: "aktif",
    },

    {
      id: "book-007",
      title: "3726 mdpl",
      author: "Nurwina Sari",
      publisher: "Romancious",
      year: 2024,
      isbn: "9786233102599",
      language: "Indonesia",
      categories: ["Fiksi", "Romansa"],
      field: "Sastra",
      description:
        "Novel romansa kampus karya Nurwina Sari tentang Rangga, mahasiswa kehutanan pecinta gunung, dan Andini, mahasiswi berprestasi yang ragu membuka hati. Latarnya dunia kampus dan Gunung Rinjani.",
      cover: "assets/images/covers/3726-mdpl.jpg",
      coverStyle: { hue: 190, pattern: 2 },
      pages: 280,
      rating: 0,
      ratingCount: 0,
      classification: "899.221",
      collection: {
        physical: { copies: ["TMR"], requiresApproval: false },
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 3.2 },
      },
      related: ["book-030", "book-027", "book-014"],
      popularity: { day: 3, week: 7, month: 21, all: 36 },
      addedDaysAgo: 4,
      status: "aktif",
    },

    {
      id: "book-008",
      title: "Sisi Tergelap Surga",
      author: "Brian Khrisna",
      publisher: "Gramedia Pustaka Utama",
      year: 2025,
      isbn: "9786020674384",
      language: "Indonesia",
      categories: ["Fiksi"],
      field: "Ilmu Sosial",
      description:
        "Novel tentang masyarakat kecil yang berjuang bertahan di tengah kerasnya kehidupan kota Jakarta. Lewat kisah pemulung, pengamen, dan orang-orang yang hidup di jalanan, pembaca diajak melihat ketimpangan sosial, solidaritas, serta harapan.",
      cover: "assets/images/covers/sisi-tergelap-surga.jpg",
      coverStyle: { hue: 210, pattern: 3 },
      pages: 301,
      rating: 4.3,
      ratingCount: 3,
      classification: "899.221",
      collection: {
        physical: { copies: ["PST", "TMR"], requiresApproval: false },
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 3.5 },
      },
      related: ["book-001", "book-012", "book-002"],
      popularity: { day: 1, week: 4, month: 11, all: 18 },
      addedDaysAgo: 9,
      status: "aktif",
    },

    {
      id: "book-009",
      title: "The Psychology of Money",
      author: "Morgan Housel",
      publisher: "Harriman House",
      year: 2020,
      isbn: "978-0857197689",
      language: "Inggris",
      categories: ["Bisnis & Ekonomi", "Pengembangan Diri"],
      field: "Ekonomi",
      description:
        "Buku Morgan Housel tentang bagaimana perilaku dan emosi membentuk keputusan keuangan. Lewat bab-bab pendek berisi kisah, ia menekankan kesabaran dan sudut pandang di atas keahlian teknis.",
      cover: "assets/images/covers/the-psychology-of-money.jpg",
      coverStyle: { hue: 32, pattern: 4 },
      pages: 242,
      rating: 4.5,
      ratingCount: 4,
      classification: "332.024",
      collection: {
        physical: { copies: ["PST", "TMR", "TMR"], requiresApproval: false },
        digital: { licenses: 4, loanDays: 7, fileSizeMB: 3.0 },
      },
      related: ["book-010", "book-011", "book-020"],
      popularity: { day: 4, week: 11, month: 27, all: 46 },
      addedDaysAgo: 14,
      status: "aktif",
    },

    {
      id: "book-010",
      title: "Atomic Habits",
      author: "James Clear",
      publisher: "Avery",
      year: 2018,
      isbn: "978-0-735-21129-2",
      language: "Inggris",
      categories: ["Pengembangan Diri"],
      field: "Psikologi",
      description:
        "Buku pengembangan diri James Clear tentang membangun kebiasaan baik dan meninggalkan yang buruk lewat langkah-langkah kecil. Ia memaparkan siklus kebiasaan, pentingnya identitas, dan teknik praktis.",
      cover: "assets/images/covers/atomic-habits.jpg",
      coverStyle: { hue: 50, pattern: 0 },
      pages: 319,
      rating: 4.8,
      ratingCount: 5,
      classification: "158.1",
      collection: {
        physical: { copies: ["PST", "PST", "TMR"], requiresApproval: false },
        digital: { licenses: 5, loanDays: 7, fileSizeMB: 3.8 },
      },
      related: ["book-011", "book-009", "book-004"],
      popularity: { day: 5, week: 14, month: 36, all: 60 },
      addedDaysAgo: 2,
      status: "aktif",
    },

    {
      id: "book-011",
      title: "Filosofi Teras",
      author: "Henry Manampiring",
      publisher: "Penerbit Buku Kompas",
      year: 2018,
      isbn: "9786024125189",
      language: "Indonesia",
      categories: ["Pengembangan Diri"],
      field: "Filsafat",
      description:
        "Pengantar filsafat Stoa karya Henry Manampiring untuk pembaca muda. Buku ini menawarkan Stoikisme, atau Filsafat Teras, untuk menata pola pikir dan mengurangi kecemasan, dengan dikotomi kendali sebagai ajaran inti.",
      cover: "assets/images/covers/filosofi-teras.jpg",
      coverStyle: { hue: 155, pattern: 1 },
      pages: 344,
      rating: 4.8,
      ratingCount: 4,
      classification: "181",
      collection: {
        physical: { copies: ["PST", "TMR"], requiresApproval: false },
        digital: { licenses: 3, loanDays: 7, fileSizeMB: 3.6 },
      },
      related: ["book-010", "book-004", "book-023"],
      popularity: { day: 3, week: 8, month: 23, all: 38 },
      addedDaysAgo: 7,
      status: "aktif",
    },

    {
      id: "book-012",
      title: "Hujan",
      author: "Tere Liye",
      publisher: "Gramedia Pustaka Utama",
      year: 2016,
      isbn: "9786020324784",
      language: "Indonesia",
      categories: ["Fiksi", "Fiksi Ilmiah"],
      field: "Sastra",
      description:
        "Novel berlatar dunia masa depan yang dipenuhi kemajuan teknologi dan bencana alam. Lail, yang kehilangan kedua orang tuanya, menjalani persahabatan, cinta, kehilangan, dan kenangan bersama Esok, hingga harus menghadapi pilihan sulit tentang masa lalunya.",
      cover: "assets/images/covers/hujan.jpg",
      coverStyle: { hue: 5, pattern: 2 },
      pages: 320,
      rating: 4.7,
      ratingCount: 3,
      classification: "899.221",
      collection: {
        physical: { copies: ["PST", "TMR"], requiresApproval: false },
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 3.4 },
      },
      related: ["book-021", "book-003", "book-018"],
      popularity: { day: 3, week: 9, month: 26, all: 44 },
      addedDaysAgo: 12,
      status: "aktif",
    },

    {
      id: "book-013",
      title: "Re:Zero - Starting Life in Another World",
      author: "Tappei Nagatsuki",
      publisher: "Yen On",
      year: 2014,
      isbn: "9780316315302",
      language: "Inggris",
      categories: ["Komik & Light Novel", "Fantasi & Petualangan"],
      field: "Budaya Populer",
      description:
        "Seri light novel isekai karya Tappei Nagatsuki. Subaru Natsuki, pemuda penyendiri yang terseret ke dunia fantasi, menemukan kemampuan kembali ke masa lalu setelah mati, lalu memakainya untuk melindungi Emilia dan orang-orang di sekitarnya.",
      cover: "assets/images/covers/re-zero.jpeg",
      coverStyle: { hue: 270, pattern: 3 },
      pages: 231,
      rating: 4.3,
      ratingCount: 3,
      classification: "895.6",
      collection: {
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 4.6 },
      },
      related: ["book-015", "book-018", "book-016"],
      popularity: { day: 2, week: 6, month: 18, all: 30 },
      addedDaysAgo: 0,
      status: "aktif",
    },

    {
      id: "book-014",
      title: "The Fragrant Flower Blooms with Dignity",
      author: "Saka Mikami",
      publisher: "Elex Media Komputindo",
      year: 2022,
      isbn: "99786230049125 ",
      language: "Indonesia",
      categories: ["Komik & Light Novel", "Romansa"],
      field: "Budaya Populer",
      description:
        "Manga komedi romantis karya Saka Mikami. Rintaro, siswa berpenampilan garang dari sekolah anak nakal, berteman dengan Kaoruko dari akademi putri yang bergengsi, dan kedekatan mereka tumbuh menjadi cinta.",
      cover: "assets/images/covers/kaoru-hana.jpg",
      coverStyle: { hue: 290, pattern: 4 },
      pages: 192,
      rating: 4.5,
      ratingCount: 2,
      classification: "741.5",
      collection: {
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 2.5 },
      },
      related: ["book-017", "book-027", "book-028"],
      popularity: { day: 1, week: 4, month: 13, all: 22 },
      addedDaysAgo: 5,
      status: "aktif",
    },

    {
      id: "book-015",
      title: "Fate/Zero (4)",
      author: "Gen Urobuchi",
      publisher: "Type-Moon",
      year: 2006,
      isbn: "9784061389083",
      language: "Jepang",
      categories: ["Komik & Light Novel", "Fantasi & Petualangan"],
      field: "Budaya Populer",
      description:
        "Light novel empat volume karya Gen Urobuchi, prekuel Fate/stay night. Berlatar Perang Cawan Suci Keempat di Kota Fuyuki, ketika tujuh Master dan Servant legendaris mereka bertarung memperebutkan Cawan Suci.",
      cover: "assets/images/covers/fate-zero.jpg",
      coverStyle: { hue: 100, pattern: 0 },
      pages: 232,
      rating: 4.7,
      ratingCount: 3,
      classification: "895.6",
      collection: {
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 4.1 },
      },
      related: ["book-013", "book-018", "book-021"],
      popularity: { day: 1, week: 3, month: 12, all: 20 },
      addedDaysAgo: 10,
      status: "aktif",
    },

    {
      id: "book-016",
      title: "The Apothecary Diaries",
      author: "Natsu Hyuuga",
      publisher: "J-Novel Club",
      year: 2014,
      isbn: "9781718361188",
      language: "Inggris",
      categories: ["Komik & Light Novel", "Misteri"],
      field: "Budaya Populer",
      description:
        "Light novel misteri karya Hyūganatsu. Maomao, putri seorang apoteker yang dijual ke istana, diam-diam menggunakan ilmu pengobatannya untuk memecahkan teka-teki, hingga menarik perhatian Jinshi, kasim berpengaruh di lingkungan kerajaan.",
      cover: "assets/images/covers/kusuriya.jpg",
      coverStyle: { hue: 220, pattern: 1 },
      pages: 226,
      rating: 4.3,
      ratingCount: 4,
      classification: "895.6",
      collection: {
        physical: { copies: ["TMR", "TMR"], requiresApproval: false },
        digital: { licenses: 3, loanDays: 7, fileSizeMB: 4.4 },
      },
      related: ["book-029", "book-024", "book-013"],
      popularity: { day: 2, week: 5, month: 17, all: 28 },
      addedDaysAgo: 15,
      status: "aktif",
    },

    {
      id: "book-017",
      title: "Alya Sometimes Hides Her Feelings in Russian",
      author: "SunSunSun",
      publisher: "Yen On",
      year: 2021,
      isbn: "9781975347857",
      language: "Inggris",
      categories: ["Komik & Light Novel", "Romansa"],
      field: "Budaya Populer",
      description:
        "Light novel komedi romantis berlatar sekolah menengah di Jepang. Alisa Kujou kerap menggumamkan perasaannya dalam bahasa Rusia, tak sadar bahwa teman sebangkunya, Masachika Kuze, mengerti setiap katanya.",
      cover: "assets/images/covers/alya-san.jpg",
      coverStyle: { hue: 70, pattern: 2 },
      pages: 165,
      rating: 4.7,
      ratingCount: 3,
      classification: "895.6",
      collection: {
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 3.9 },
      },
      related: ["book-027", "book-014", "book-028"],
      popularity: { day: 1, week: 5, month: 14, all: 24 },
      addedDaysAgo: 3,
      status: "aktif",
    },

    {
      id: "book-018",
      title: "Sword Art Online 1: Aincrad",
      author: "Reki Kawahara",
      publisher: "ASCII Media Works (Dengeki Bunko)",
      year: 2009,
      isbn: "9784048677608",
      language: "Jepang",
      categories: ["Komik & Light Novel", "Fiksi Ilmiah"],
      field: "Budaya Populer",
      description:
        "Volume pertama seri light novel karya Reki Kawahara. Ribuan pemain terkurung di dalam MMORPG realitas virtual, dan satu-satunya jalan keluar adalah menaklukkan 100 lantai dunia permainan, sementara kematian di dalam game berarti kematian sungguhan.",
      cover: "assets/images/covers/sword-art-online.jpg",
      coverStyle: { hue: 35, pattern: 3 },
      pages: 352,
      rating: 4.5,
      ratingCount: 2,
      classification: "895.6",
      collection: {
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 4.3 },
      },
      related: ["book-013", "book-015", "book-021"],
      popularity: { day: 2, week: 5, month: 16, all: 26 },
      addedDaysAgo: 8,
      status: "aktif",
    },

    {
      id: "book-019",
      title: "The Pragmatic Programmer",
      author: "Andrew Hunt & David Thomas",
      publisher: "Addison-Wesley",
      year: 1999,
      isbn: "9780201616224 ",
      language: "Inggris",
      categories: ["Sains & Teknologi"],
      field: "Teknologi Informasi",
      description:
        "Buku praktis tentang cara mengubah kebutuhan menjadi kode yang berjalan dan mudah dirawat. Disusun dalam bagian-bagian pendek berisi anekdot dan contoh, dari tanggung jawab pribadi hingga pengujian dan kerja tim.",
      cover: "assets/images/covers/the-pragmatic-programmer.jpg",
      coverStyle: { hue: 140, pattern: 4 },
      pages: 321,
      rating: 4.5,
      ratingCount: 4,
      classification: "005.1",
      collection: {
        physical: { copies: ["PST", "TMR"], requiresApproval: false },
        digital: { licenses: 3, loanDays: 7, fileSizeMB: 8.4 },
      },
      related: ["book-020", "book-025", "book-010"],
      popularity: { day: 3, week: 9, month: 20, all: 34 },
      addedDaysAgo: 13,
      status: "aktif",
    },

    {
      id: "book-020",
      title: "Clean Architecture",
      author: "Robert C. Martin",
      publisher: "Prentice Hall",
      year: 2017,
      isbn: "9780134494166",
      language: "Inggris",
      categories: ["Sains & Teknologi"],
      field: "Teknologi Informasi",
      description:
        "Buku Robert C. Martin tentang arsitektur dan desain perangkat lunak, kelanjutan dari Clean Code dan The Clean Coder. Membahas prinsip inti, struktur aplikasi, peran arsitek, dan penyebab desain gagal.",
      cover: "assets/images/covers/clean-architecture.jpg",
      coverStyle: { hue: 310, pattern: 0 },
      pages: 432,
      rating: 4.3,
      ratingCount: 3,
      classification: "005.1",
      collection: {
        physical: { copies: ["PST"], requiresApproval: false },
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 9.2 },
      },
      related: ["book-019", "book-025", "book-010"],
      popularity: { day: 2, week: 6, month: 16, all: 27 },
      addedDaysAgo: 1,
      status: "aktif",
    },

    {
      id: "book-021",
      title: "Dune",
      author: "Frank Herbert",
      publisher: "Ace",
      year: 1965,
      isbn: "9780593099322",
      language: "Inggris",
      categories: ["Fiksi Ilmiah", "Fantasi & Petualangan"],
      field: "Sastra",
      description:
        "Novel fiksi ilmiah klasik Frank Herbert tentang Paul Atreides dan keluarganya yang ditugaskan memerintah Arrakis, planet gurun penghasil spice. Politik, agama, dan ekologi berkelindan dalam perebutan planet itu.",
      cover: "assets/images/covers/dune.jpg",
      coverStyle: { hue: 60, pattern: 1 },
      pages: 412,
      rating: 4.8,
      ratingCount: 4,
      classification: "813",
      collection: {
        digital: { licenses: 3, loanDays: 7, fileSizeMB: 5.6 },
      },
      related: ["book-018", "book-012", "book-022"],
      popularity: { day: 4, week: 10, month: 25, all: 42 },
      addedDaysAgo: 6,
      status: "aktif",
    },

    {
      id: "book-022",
      title: "The Metamorphosis",
      author: "Franz Kafka",
      publisher: "Bantam Classics",
      year: 1915,
      isbn: "9780553213690",
      language: "Inggris",
      categories: ["Fiksi"],
      field: "Sastra",
      description:
        "Novela Franz Kafka tentang Gregor Samsa, salesman keliling yang suatu pagi terbangun sebagai makhluk serangga. Kisah ini menyorot keterasingannya dan cara keluarganya yang bergantung padanya menanggapi perubahan itu.",
      cover: "assets/images/covers/the-metamorphosis.jpg",
      coverStyle: { hue: 175, pattern: 2 },
      pages: 201,
      rating: 4.5,
      ratingCount: 2,
      classification: "833",
      collection: {
        physical: { copies: ["PST", "TMR"], requiresApproval: false },
        digital: { licenses: 4, loanDays: 7, fileSizeMB: 2.8 },
      },
      related: ["book-023", "book-024", "book-030"],
      popularity: { day: 1, week: 4, month: 15, all: 25 },
      addedDaysAgo: 11,
      status: "aktif",
    },

    {
      id: "book-023",
      title: "No Longer Human",
      author: "Osamu Dazai",
      publisher: "New Directions",
      year: 1948,
      isbn: "978-0-8112-0481-1",
      language: "Inggris",
      categories: ["Fiksi"],
      field: "Sastra",
      description:
        "Novel semi-autobiografis Osamu Dazai tentang Oba Yozo, lelaki yang menyembunyikan dirinya di balik topeng badut dan merasa tak sanggup hidup di tengah manusia. Membahas keterasingan dan depresi. Bila tema ini terasa dekat, bicaralah dengan tenaga profesional atau orang tepercaya.",
      cover: "assets/images/covers/no-longer-human.jpg",
      coverStyle: { hue: 235, pattern: 3 },
      pages: 176,
      rating: 4.7,
      ratingCount: 3,
      classification: "895.6",
      collection: {
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 2.2 },
      },
      related: ["book-022", "book-004", "book-024"],
      popularity: { day: 2, week: 6, month: 17, all: 29 },
      addedDaysAgo: 16,
      status: "aktif",
    },

    {
      id: "book-024",
      title: "Crime and Punishment",
      author: "Fyodor Dostoevsky",
      publisher: "Penguin Random House",
      year: 1866,
      isbn: "9780140449136",
      language: "Inggris",
      categories: ["Fiksi", "Misteri"],
      field: "Sastra",
      description:
        "Novel Dostoevsky tentang Raskolnikov, mantan mahasiswa hukum miskin di Saint Petersburg yang bergulat dengan gagasan, rasa bersalah, dan hati nuraninya. Berlatar kota yang sesak, cerita ini mempertanyakan batas moral dan kemungkinan penebusan.",
      cover: "assets/images/covers/crime-and-punishment.jpg",
      coverStyle: { hue: 15, pattern: 4 },
      pages: 671,
      rating: 4.3,
      ratingCount: 3,
      classification: "891.73",
      collection: {
        digital: { licenses: 3, loanDays: 7, fileSizeMB: 6.7 },
      },
      related: ["book-022", "book-023", "book-029"],
      popularity: { day: 2, week: 7, month: 20, all: 33 },
      addedDaysAgo: 4,
      status: "aktif",
    },

    {
      id: "book-025",
      title: "Pengenalan Teknologi Informasi",
      author: "Abdul Kadir",
      publisher: "Andi Yogyakarta",
      year: 2003,
      isbn: "9797316378",
      language: "Indonesia",
      categories: ["Sains & Teknologi"],
      field: "Teknologi Informasi",
      description:
        "Buku Pengenalan Teknologi Informas merupakan panduan komprehensif yang dirancang untuk memberikan pemahaman menyeluruh mengenai konsep dasar komputasi, arsitektur perangkat keras dan perangkat lunak, pengelolaan basis data, infrastruktur jaringan internet, keamanan siber, hingga etika serta penerapan strategis teknologi informasi dalam menunjang kehidupan sehari-hari, dunia pendidikan, dan efisiensi kerja di era transformasi digital.",
      cover: "assets/images/covers/pengenalan-teknologi-informasi.jpg",
      coverStyle: { hue: 120, pattern: 0 },
      pages: 600,
      rating: 4.5,
      ratingCount: 2,
      classification: "004",
      collection: {
        physical: { copies: ["PST", "TMR", "TMR"], requiresApproval: false },
      },

      related: ["book-019", "book-020", "book-026"],
      popularity: { day: 1, week: 3, month: 9, all: 15 },
      addedDaysAgo: 9,
      status: "aktif",
    },

    {
      id: "book-026",
      title: "On the Origin of Species",
      author: "Charles Darwin",
      publisher: "John Murray",
      year: 1859,
      isbn: "9780007902231",
      language: "Inggris",
      categories: ["Sains & Teknologi"],
      field: "Ilmu Alam",
      description:
        "Karya Charles Darwin (1859) yang mengajukan bahwa keanekaragaman hayati lahir dari keturunan bersama dan seleksi alam. Buku ini menyusun argumen dari peternakan merpati, catatan fosil, hingga persebaran makhluk hidup di pulau.",
      cover: "assets/images/covers/the-origin-of-species.jpg",
      coverStyle: { hue: 260, pattern: 1 },
      pages: 502,
      rating: 4.7,
      ratingCount: 3,
      classification: "576.8",
      collection: {
        physical: { copies: ["PST"], requiresApproval: false },
        digital: { licenses: 4, loanDays: 7, fileSizeMB: 5.0 },
      },
      related: ["book-025", "book-019", "book-021"],
      popularity: { day: 1, week: 5, month: 12, all: 21 },
      addedDaysAgo: 14,
      status: "aktif",
    },

    {
      id: "book-027",
      title: "The Angel Next Door Spoils Me Rotten",
      author: "Saekisan",
      publisher: "Yen On",
      year: 2019,
      isbn: "9781975319236",
      language: "Inggris",
      categories: ["Komik & Light Novel", "Romansa"],
      field: "Budaya Populer",
      description:
        "Light novel komedi romantis karya Saekisan tentang Amane Fujimiya, siswa SMA yang hidup sendiri, dan Mahiru Shiina, tetangga sekaligus gadis paling dikagumi di sekolah. Sebuah payung di hari hujan membuka kedekatan mereka perlahan.",
      cover: "assets/images/covers/the-angel-next-door.jpg",
      coverStyle: { hue: 330, pattern: 2 },
      pages: 248,
      rating: 4.5,
      ratingCount: 4,
      classification: "895.6",
      collection: {
        physical: { copies: ["TMR"], requiresApproval: false },
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 3.2 },
      },
      related: ["book-017", "book-028", "book-014"],
      popularity: { day: 2, week: 6, month: 19, all: 31 },
      addedDaysAgo: 2,
      status: "aktif",
    },

    {
      id: "book-028",
      title: "Too Many Losing Heroines!",
      author: "Takibi Amamori",
      publisher: "Airship (Seven Seas)",
      year: 2021,
      isbn: "9798893734485",
      language: "Inggris",
      categories: ["Komik & Light Novel", "Romansa"],
      field: "Budaya Populer",
      description:
        "Light novel komedi romantis dari Jepang tentang Nukumizu, siswa SMA yang pendiam, yang mendapati teman sekelasnya, Anna Yanami, ditolak sahabat masa kecilnya. Ia pun terseret dalam lingkaran gadis-gadis yang kisah cintanya tak berujung manis.",
      cover: "assets/images/covers/makeine.jpg",
      coverStyle: { hue: 85, pattern: 3 },
      pages: 249,
      rating: 4.3,
      ratingCount: 3,
      classification: "895.6",
      collection: {
        physical: { copies: ["PST"], requiresApproval: false },
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 3.9 },
      },
      related: ["book-027", "book-017", "book-014"],
      popularity: { day: 1, week: 4, month: 14, all: 23 },
      addedDaysAgo: 7,
      status: "aktif",
    },

    {
      id: "book-029",
      title: "The Strange House",
      author: "Kyō Ayano",
      publisher: "Ichijinsha (HOWL Comics)",
      year: 2023,
      isbn: "9798891606111",
      language: "Inggris",
      categories: ["Komik & Light Novel", "Misteri"],
      field: "Budaya Populer",
      description:
        "Novel misteri-horor tentang denah rumah yang ganjil. Seorang penulis cerita okultisme dan arsitek Kurihara menelusuri keanehan tata ruangnya, dari ruang tanpa jendela hingga lorong tersembunyi, dan menemukan sesuatu yang meresahkan.",
      cover: "assets/images/covers/teka-teki-rumah-aneh.jpg",
      coverStyle: { hue: 195, pattern: 4 },
      pages: 0,
      rating: 4.7,
      ratingCount: 3,
      classification: "741.5",
      collection: {
        physical: { copies: ["PST", "TMR"], requiresApproval: false },
      },
      related: ["book-016", "book-024", "book-015"],
      popularity: { day: 3, week: 8, month: 21, all: 35 },
      addedDaysAgo: 12,
      status: "aktif",
    },

    {
      id: "book-030",
      title: "White Nights",
      author: "Fyodor Dostoevsky",
      publisher: "Bahtera Books",
      year: 1848,
      isbn: "9786349720922",
      language: "Indonesia",
      categories: ["Fiksi", "Romansa"],
      field: "Sastra",
      description:
        "Cerita pendek Dostoevsky tentang seorang pemuda penyendiri di Saint Petersburg yang bertemu Nastenka dan menghabiskan beberapa malam berbincang dengannya. Kisah tentang kesepian, harapan, dan penantian, disusun dalam empat malam dan satu pagi.",
      cover: "assets/images/covers/white-nights.jpg",
      coverStyle: { hue: 225, pattern: 0 },
      pages: 124,
      rating: 4.5,
      ratingCount: 2,
      classification: "891.73",
      collection: {
        digital: { licenses: 3, loanDays: 7, fileSizeMB: 1.8 },
      },
      related: ["book-024", "book-023", "book-007"],
      popularity: { day: 0, week: 2, month: 8, all: 14 },
      addedDaysAgo: 0,
      status: "aktif",
    },

    {
      id: "book-031",
      title: "Al-Islam (edisi baru)",
      author: "Said Hawwa",
      publisher: "Gema Insani",
      year: 2018,
      isbn: "9786022504764",
      language: "Indonesia",
      categories: ["Agama & Spiritualitas"],
      field: "Agama",
      description:
        "Buku nonfiksi karya Said Hawwa terbitan Gema Insani (edisi baru, 704 halaman). Menurut deskripsi penerbit, isinya memaparkan Islam sebagai sistem menyeluruh yang mencakup akidah, ibadah, akhlak, hingga kehidupan sosial, politik, ekonomi, pendidikan, dan hukum.",
      cover: "assets/images/covers/al-islam.jpg",
      coverStyle: { hue: 345, pattern: 1 },
      pages: 704,
      rating: 4.5,
      ratingCount: 2,
      classification: "297",
      collection: {
        physical: { copies: ["PST", "PST"], requiresApproval: false },
        digital: { licenses: 2, loanDays: 7, fileSizeMB: 6.8 },
      },
      related: ["book-011", "book-010", "book-004"],
      popularity: { day: 1, week: 3, month: 10, all: 16 },
      addedDaysAgo: 5,
      status: "aktif",
    },
  ];

  /* ------------------------------------------------------------------------------------------
     Pembangun data (JANGAN diubah untuk menambah buku): mengubah `L.BOOKS` menjadi struktur yang dipakai aplikasi
     (daftar judul + eksemplar fisik). Kode di bawah hanya menerjemahkan isi objek di atas.
     ------------------------------------------------------------------------------------------ */
  const rnd = (i, k) => {
    const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };

  L.buildBooks = function () {
    const books = [];
    const copies = [];
    let copyNo = 124;
    const seen = {};
    L.BOOKS.forEach((s, i) => {
      if (seen[s.id]) {
        console.error("LAIBO: ID buku ganda dilewati:", s.id);
        return;
      }
      seen[s.id] = true;
      const phys = s.collection && s.collection.physical,
        dig = s.collection && s.collection.digital;
      const rv = (L.REVIEWS && L.REVIEWS[s.id]) || [];
      const fmts = [];
      if (phys) fmts.push("physical");
      if (dig) fmts.push("digital");
      const cls = s.classification || "000";
      const book = {
        id: s.id,
        title: s.title,
        author: s.author,
        publisher: s.publisher,
        publishedYear: s.year,
        isbn: s.isbn || "",
        eisbn: "",
        language: s.language || "Indonesia",
        categories: s.categories || [],
        field: s.field || "",
        pages: s.pages || 0,
        synopsis: s.description || "",
        rating: rv.length
          ? Math.round(
              (rv.reduce((a, r) => a + r.rating, 0) / rv.length) * 10,
            ) / 10
          : s.rating || 0,
        ratingCount: rv.length || s.ratingCount || 0,
        formats: fmts,
        cover: s.cover || "",
        hue: (s.coverStyle || {}).hue,
        pat: (s.coverStyle || {}).pattern,
        classification: cls,
        callNo:
          cls +
          " " +
          String(s.author)
            .replace(/^(Dr\.|Prof\.|Ir\.)\s*/, "")
            .slice(0, 3)
            .toUpperCase(),
        requiresApproval: !!(phys && phys.requiresApproval),
        publishStatus: s.status || "aktif",
        similar: (s.related || []).slice(),
        addedAt: L.u.daysFromNow(-(s.addedDaysAgo || 0)),
        popularity: {
          day: (s.popularity || {}).day || 0,
          week: (s.popularity || {}).week || 0,
          month: (s.popularity || {}).month || 0,
          all: (s.popularity || {}).all || 0,
        },
        stats: {
          reads: Math.round(((s.popularity || {}).all || 0) * 1.6),
          loans: (s.popularity || {}).all || 0,
        },
        digital: dig
          ? {
              enabled: true,
              totalLicenses: dig.licenses,
              loanDays: dig.loanDays || 7,
              fileSizeMB: dig.fileSizeMB || 0,
              format: "EPUB (reader web)",
              rights: "Lisensi akses terbatas",
              lastCheck: null,
            }
          : null,
        physicalInfo: phys
          ? {
              pickupNote: phys.requiresApproval
                ? "Persetujuan petugas diperlukan sebelum reservasi dikonfirmasi."
                : "Tidak memerlukan persetujuan khusus.",
              accessNote: phys.requiresApproval
                ? "Koleksi rujukan/langka — dibaca dan dipinjam dengan penanganan khusus."
                : "",
            }
          : null,
      };
      /* eksemplar fisik: satu elemen `copies` = satu eksemplar */
      ((phys && phys.copies) || []).forEach((br, k) => {
        const n = copyNo++;
        const acq = [
          "Pembelian",
          "Pembelian",
          "Hibah/Sumbangan",
          "Transfer cabang",
          "Pengadaan program",
        ][Math.floor(rnd(i, k) * 5)];
        copies.push({
          id: "LBO-FIS-" + L.u.pad(n, 6),
          bookId: s.id,
          branch: br,
          classification: cls,
          room:
            br === "PST"
              ? s.field === "Teknologi Informasi" || s.field === "Ilmu Alam"
                ? "Ruang Referensi Sains"
                : "Ruang Koleksi Umum"
              : "Ruang Baca Timur",
          shelf: "R-" + L.u.pad(1 + Math.floor(rnd(i, k + 3) * 14), 2),
          level: 1 + Math.floor(rnd(i, k + 5) * 4),
          acquiredAt: L.u.daysFromNow(
            -((s.addedDaysAgo || 0) + Math.floor(rnd(i, k) * 2)),
          ),
          source: acq,
          price: 60000 + Math.floor(rnd(i, k + 9) * 12) * 10000,
          condition: "Baik",
          status: "Tersedia",
          lastInspection: L.u.daysFromNow(
            -Math.floor(1 + rnd(i, k + 7) * Math.max(1, s.addedDaysAgo || 1)),
          ),
          note: "",
        });
      });
      books.push(book);
    });
    return { books, copies };
  };
})(window.LAIBO);
