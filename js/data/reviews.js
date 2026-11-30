/* ==========================================================================================
   ULASAN BUKU — dikelompokkan per ID buku. Nama penulis ulasan harus sama dengan nama di L.ROSTER (js/data/users.js);
   tanggal ulasan harus pada atau setelah tanggal bergabung anggota tersebut. Email anggota tidak ditampilkan.
   Nilai rating dan jumlah ulasan pada kartu/detail buku dihitung otomatis dari data ini (js/data/books.js → buildBooks).
   ► Menambah ulasan: tambahkan objek { name, rating (1–5), date: 'YYYY-MM-DD', text } pada array buku terkait.
   ========================================================================================== */
(function (L) {
  L.REVIEWS = {
    "book-001": [
      {
        name: "Afi Canessya",
        rating: 5,
        date: "2026-11-15",
        text: "Geloo, baru nemu buku sekeren ini. Bagian catatan harian di tiap undakan bikin aku nahan napas.",
      },
      {
        name: "Namuraa",
        rating: 5,
        date: "2026-11-18",
        text: "Awalnya iseng baca, eh malah keterusan sampai tamat semalam.",
      },
      {
        name: "Sandi Winata",
        rating: 4,
        date: "2026-11-20",
        text: "Ceritanya hangat, cocok buat yang lagi kangen rumah. Agak pelan di tengah, tapi endingnya dapet.",
      },
      {
        name: "Fahri Lekku",
        rating: 4,
        date: "2026-11-22",
        text: "Vibes pulang kampungnya kerasa banget. Bacanya adem.",
      },
      {
        name: "ini Ramzi",
        rating: 3,
        date: "2026-11-24",
        text: "Jujur, bagian tengahnya agak bikin ngantuk. Tapi bab terakhirnya lumayan bikin mikir.",
      },
    ],
    "book-002": [
      {
        name: "Sayyid Naufal A.",
        rating: 5,
        date: "2026-11-14",
        text: "Plot-nya nggak ketebak, valid masuk wishlist.",
      },
      {
        name: "M. Dava Amerta",
        rating: 5,
        date: "2026-11-17",
        text: "Buku josjis banget ini. Tiap dentang lonceng ada petunjuk baru, mantap.",
      },
      {
        name: "Tanio Wibu",
        rating: 4,
        date: "2026-11-19",
        text: "Lebih better buku ini daripada misteri yang kemarin aku baca wkwk.",
      },
      {
        name: "Ahmad Pake Raihansyah",
        rating: 4,
        date: "2026-11-21",
        text: "Tersangkanya banyak banget, sempet salah tebak tiga kali.",
      },
      {
        name: "Rizkip4byt",
        rating: 4,
        date: "2026-11-23",
        text: "Seru, tapi beberapa penjelasan kodenya kerasa kepanjangan.",
      },
      {
        name: "Hazel Imut",
        rating: 4,
        date: "2026-11-26",
        text: "Laras karakternya relate banget. Cuma pengin dialognya lebih banyak.",
      },
    ],
    "book-003": [
      {
        name: "M. Briliant F.",
        rating: 5,
        date: "2026-11-16",
        text: "Worth it banget, ide ingatan di tiap pohon itu unik parah.",
      },
      {
        name: "Habiburrahman",
        rating: 4,
        date: "2026-11-19",
        text: "Suasana kabutnya dapet, bacanya kayak ikut nyasar di hutan.",
      },
      {
        name: "Arya Pake y",
        rating: 5,
        date: "2026-11-21",
        text: "Kala gampang banget disayang. Aku ikut deg-degan pas ketemu si Pelupa.",
      },
      {
        name: "Riziq Oppaaa",
        rating: 4,
        date: "2026-11-26",
        text: "Cocok buat remaja, tapi orang dewasa juga bakal suka. Endingnya agak buru-buru sih.",
      },
    ],
    "book-004": [
      {
        name: "M. Dava Amerta",
        rating: 5,
        date: "2026-11-18",
        text: "Proyek kecil di tiap bab bikin gampang praktik, nggak cuma teori doang.",
      },
      {
        name: "Tanio Wibu",
        rating: 4,
        date: "2026-11-20",
        text: "Bagus buat pemula. Semoga ada lanjutan yang bahas JavaScript lebih dalam.",
      },
      {
        name: "Sandi Winata",
        rating: 5,
        date: "2026-11-21",
        text: "Penjelasannya runtut, aku yang awam banget bisa bikin halaman pertama dalam sejam.",
      },
      {
        name: "M. Briliant F.",
        rating: 4,
        date: "2026-11-24",
        text: "Worth it buat belajar dasar. Beberapa contoh emang basic, tapi namanya juga buat pemula.",
      },
      {
        name: "Sayyid Naufal A.",
        rating: 4,
        date: "2026-11-25",
        text: "Enak diikutin, cuma latihan CSS layout-nya kurang banyak.",
      },
    ],
    "book-005": [
      {
        name: "Namuraa",
        rating: 5,
        date: "2026-11-20",
        text: "Jujur, ini salah satu bacaan paling menarik yang aku temuin soal sejarah. Bagian teknologi perahunya keren.",
      },
      {
        name: "Afi Canessya",
        rating: 5,
        date: "2026-11-23",
        text: "Banyak hal baru yang bisa dipelajari, ternyata jalur dagang lautnya serinci ini.",
      },
      {
        name: "Fahri Lekku",
        rating: 4,
        date: "2026-11-25",
        text: "Informatif banget tapi tebel, bacanya harus sabar.",
      },
    ],
    "book-006": [
      {
        name: "Habiburrahman",
        rating: 5,
        date: "2026-11-18",
        text: "Aku coba trik kebiasaan dua menitnya, ternyata beneran kepake.",
      },
      {
        name: "Ahmad Pake Raihansyah",
        rating: 4,
        date: "2026-11-22",
        text: "Isinya bagus, cuma beberapa bab agak mirip satu sama lain.",
      },
      {
        name: "Rizkip4byt",
        rating: 4,
        date: "2026-11-24",
        text: "Ringan dibaca dan contohnya relate sama hidup sehari-hari.",
      },
      {
        name: "Riziq Oppaaa",
        rating: 4,
        date: "2026-11-26",
        text: "Lumayan buat reset diri. Nggak menggurui, itu nilai plusnya.",
      },
      {
        name: "Hazel Imut",
        rating: 4,
        date: "2026-11-27",
        text: "Singkat, padat, cocok dibaca pas lagi males-malesan.",
      },
    ],
    "book-007": [
      {
        name: "ini Ramzi",
        rating: 4,
        date: "2026-11-23",
        text: "Studi kasusnya enak diikutin, jadi kebayang cara mulai usaha kecil.",
      },
      {
        name: "Arya Pake y",
        rating: 4,
        date: "2026-11-22",
        text: "Bagian harga sama pasar paling kepake buat aku.",
      },
      {
        name: "Sandi Winata",
        rating: 3,
        date: "2026-11-26",
        text: "Isinya oke tapi bahasan hak ciptanya kurang dalam. Pas buat pemula banget, kalau udah paham dasar bakal kerasa tipis.",
      },
    ],
    "book-008": [
      {
        name: "Habiburrahman",
        rating: 5,
        date: "2026-11-20",
        text: "Jujur, ini salah satu bacaan yang bikin aku susah berhenti. Worth it banget.",
      },
      {
        name: "Arya Pake y",
        rating: 4,
        date: "2026-11-20",
        text: "Lumayan seru, cocok buat dibaca pas santai.",
      },
      {
        name: "Namuraa",
        rating: 4,
        date: "2026-11-25",
        text: "Bacanya enak ngalir, cuma beberapa bagian terasa agak panjang.",
      },
    ],
    "book-009": [
      {
        name: "Namuraa",
        rating: 4,
        date: "2026-11-21",
        text: "Ringan dibaca dan nggak menggurui, itu nilai plusnya.",
      },
      {
        name: "Riziq Oppaaa",
        rating: 5,
        date: "2026-11-25",
        text: "Worth it banget buat yang mau mulai ngatur keuangan. Bab-babnya pendek jadi nggak bikin capek.",
      },
      {
        name: "ini Ramzi",
        rating: 5,
        date: "2026-11-26",
        text: "Banyak hal baru soal cara mikir duit, bahasanya juga gampang dicerna.",
      },
      {
        name: "Afi Canessya",
        rating: 4,
        date: "2026-11-27",
        text: "Isinya bagus, cuma beberapa contoh kerasa kurang dekat sama kondisi kita.",
      },
    ],
    "book-010": [
      {
        name: "Ahmad Pake Raihansyah",
        rating: 4,
        date: "2026-11-20",
        text: "Bagus banget, cuma beberapa bab mirip satu sama lain.",
      },
      {
        name: "Habiburrahman",
        rating: 5,
        date: "2026-11-21",
        text: "Aku coba satu per satu triknya, ternyata beneran kepake buat bangun rutinitas.",
      },
      {
        name: "Fahri Lekku",
        rating: 5,
        date: "2026-11-25",
        text: "Salah satu bacaan paling berguna yang aku temuin di sini.",
      },
      {
        name: "M. Dava Amerta",
        rating: 5,
        date: "2026-11-26",
        text: "Penjelasannya runtut dan gampang diikutin, cocok buat pemula.",
      },
      {
        name: "Tanio Wibu",
        rating: 5,
        date: "2026-11-27",
        text: "Geloo, bukunya relate banget sama kebiasaan sehari-hari. Mantap.",
      },
    ],
    "book-011": [
      {
        name: "M. Dava Amerta",
        rating: 5,
        date: "2026-11-20",
        text: "Banyak hal baru yang bisa dipelajari, aku jadi lebih sabar ngadepin masalah.",
      },
      {
        name: "ini Ramzi",
        rating: 4,
        date: "2026-11-21",
        text: "Isinya bagus, cuma pengin contoh kasusnya lebih banyak.",
      },
      {
        name: "Sandi Winata",
        rating: 5,
        date: "2026-11-25",
        text: "Bacaan yang menenangkan, pas banget buat yang lagi overthinking.",
      },
      {
        name: "Namuraa",
        rating: 5,
        date: "2026-11-25",
        text: "Bahasanya santai jadi filosofinya nggak terasa berat. Josjis.",
      },
    ],
    "book-012": [
      {
        name: "Afi Canessya",
        rating: 5,
        date: "2026-11-20",
        text: "Suasananya dapet banget, bacanya jadi ikut larut.",
      },
      {
        name: "Hazel Imut",
        rating: 4,
        date: "2026-11-24",
        text: "Ceritanya bagus, cuma di tengah agak pelan. Endingnya dapet.",
      },
      {
        name: "Tanio Wibu",
        rating: 5,
        date: "2026-11-27",
        text: "Awalnya iseng buka, eh malah keterusan sampai halaman terakhir.",
      },
    ],
    "book-013": [
      {
        name: "Afi Canessya",
        rating: 4,
        date: "2026-11-20",
        text: "Seru, cuma butuh waktu buat masuk ke ceritanya.",
      },
      {
        name: "Sandi Winata",
        rating: 4,
        date: "2026-11-23",
        text: "Vibes-nya beda dari yang biasa aku baca, bacanya enak.",
      },
      {
        name: "Habiburrahman",
        rating: 5,
        date: "2026-11-25",
        text: "Plot-nya susah ditebak, valid masuk wishlist.",
      },
    ],
    "book-014": [
      {
        name: "Sayyid Naufal A.",
        rating: 4,
        date: "2026-11-24",
        text: "Ringan dan menghibur, pas buat dibaca sebelum tidur.",
      },
      {
        name: "M. Dava Amerta",
        rating: 5,
        date: "2026-11-26",
        text: "Manis banget, bacanya bikin senyum-senyum sendiri wkwk.",
      },
    ],
    "book-015": [
      {
        name: "Ahmad Pake Raihansyah",
        rating: 5,
        date: "2026-11-21",
        text: "Worth it banget, tiap bab bikin penasaran.",
      },
      {
        name: "Riziq Oppaaa",
        rating: 4,
        date: "2026-11-25",
        text: "Ceritanya padat dan seru, tapi butuh fokus buat ngikutinnya.",
      },
      {
        name: "M. Briliant F.",
        rating: 5,
        date: "2026-11-27",
        text: "Susah ditaruh kalau udah mulai baca, mantap.",
      },
    ],
    "book-016": [
      {
        name: "Habiburrahman",
        rating: 4,
        date: "2026-11-21",
        text: "Bacanya adem, cocok buat yang suka cerita misteri ringan.",
      },
      {
        name: "ini Ramzi",
        rating: 5,
        date: "2026-11-23",
        text: "Mantap, aku suka cara ceritanya ngalir pelan tapi bikin penasaran.",
      },
      {
        name: "Ahmad Pake Raihansyah",
        rating: 4,
        date: "2026-11-24",
        text: "Seru, cuma pengin dialognya lebih banyak.",
      },
      {
        name: "Hazel Imut",
        rating: 4,
        date: "2026-11-24",
        text: "Lumayan banget buat teman baca di sela-sela kegiatan.",
      },
    ],
    "book-017": [
      {
        name: "M. Dava Amerta",
        rating: 5,
        date: "2026-11-21",
        text: "Lucu banget, bacanya bikin mood naik wkwk.",
      },
      {
        name: "Namuraa",
        rating: 5,
        date: "2026-11-26",
        text: "Geloo, karakternya gampang banget disayang.",
      },
      {
        name: "Rizkip4byt",
        rating: 4,
        date: "2026-11-27",
        text: "Menghibur, cuma beberapa bagian kerasa agak berulang.",
      },
    ],
    "book-018": [
      {
        name: "Tanio Wibu",
        rating: 5,
        date: "2026-11-25",
        text: "Seru banget, aku baca sampai lupa waktu.",
      },
      {
        name: "Riziq Oppaaa",
        rating: 4,
        date: "2026-11-27",
        text: "Bagus buat yang suka cerita petualangan. Alurnya enak diikutin.",
      },
    ],
    "book-019": [
      {
        name: "Ahmad Pake Raihansyah",
        rating: 5,
        date: "2026-11-20",
        text: "Penjelasannya jelas dan nggak bertele-tele. Mantap.",
      },
      {
        name: "Sandi Winata",
        rating: 4,
        date: "2026-11-24",
        text: "Enak dibaca per bab, jadi gampang dicicil.",
      },
      {
        name: "Fahri Lekku",
        rating: 4,
        date: "2026-11-25",
        text: "Isinya bagus, tapi beberapa bagian lebih cocok buat yang udah punya pengalaman.",
      },
      {
        name: "Afi Canessya",
        rating: 5,
        date: "2026-11-26",
        text: "Banyak tips yang langsung bisa dipraktikkan, worth it banget buat yang lagi belajar ngoding.",
      },
    ],
    "book-020": [
      {
        name: "Sandi Winata",
        rating: 4,
        date: "2026-11-22",
        text: "Cocok buat yang udah paham dasar. Contohnya cukup membantu.",
      },
      {
        name: "Namuraa",
        rating: 5,
        date: "2026-11-23",
        text: "Bikin cara mikir soal struktur kode jadi lebih rapi. Worth it.",
      },
      {
        name: "Rizkip4byt",
        rating: 4,
        date: "2026-11-25",
        text: "Bagus, cuma butuh sabar bacanya karena cukup padat.",
      },
    ],
    "book-021": [
      {
        name: "Afi Canessya",
        rating: 5,
        date: "2026-11-21",
        text: "Gila sih, tiap bab ada aja yang bikin penasaran.",
      },
      {
        name: "M. Dava Amerta",
        rating: 5,
        date: "2026-11-23",
        text: "Salah satu bacaan paling menarik yang aku temuin di sini.",
      },
      {
        name: "Rizkip4byt",
        rating: 4,
        date: "2026-11-24",
        text: "Bagus banget, tapi tebel jadi bacanya harus sabar.",
      },
      {
        name: "M. Briliant F.",
        rating: 5,
        date: "2026-11-26",
        text: "Dunianya detail banget, aku ikut kebawa dari awal.",
      },
    ],
    "book-022": [
      {
        name: "Afi Canessya",
        rating: 4,
        date: "2026-11-21",
        text: "Pendek, padat, cocok dibaca sekali duduk.",
      },
      {
        name: "Habiburrahman",
        rating: 5,
        date: "2026-11-23",
        text: "Singkat tapi ngena, bikin mikir lama setelah selesai baca.",
      },
    ],
    "book-023": [
      {
        name: "Afi Canessya",
        rating: 4,
        date: "2026-11-20",
        text: "Bagus, cuma lebih enak dibaca pas lagi tenang.",
      },
      {
        name: "Tanio Wibu",
        rating: 5,
        date: "2026-11-21",
        text: "Bacaannya berat tapi bikin mikir, aku suka.",
      },
      {
        name: "Namuraa",
        rating: 5,
        date: "2026-11-26",
        text: "Jujur, ini bikin aku termenung beberapa lama setelah selesai.",
      },
    ],
    "book-024": [
      {
        name: "Sayyid Naufal A.",
        rating: 4,
        date: "2026-11-20",
        text: "Ceritanya dalam dan bikin mikir, cuma beberapa bagian agak panjang.",
      },
      {
        name: "Arya Pake y",
        rating: 4,
        date: "2026-11-23",
        text: "Bagus, bacanya butuh kesabaran tapi hasilnya dapet.",
      },
      {
        name: "Sandi Winata",
        rating: 5,
        date: "2026-11-24",
        text: "Worth it banget walau tebel, ceritanya bikin penasaran sampai akhir.",
      },
    ],
    "book-025": [
      {
        name: "Tanio Wibu",
        rating: 5,
        date: "2026-11-22",
        text: "Penjelasannya runtut, aku yang awam bisa paham dasar-dasarnya.",
      },
      {
        name: "M. Briliant F.",
        rating: 4,
        date: "2026-11-25",
        text: "Cocok buat pemula. Beberapa bagian terasa basic, tapi namanya juga pengenalan.",
      },
    ],
    "book-026": [
      {
        name: "Fahri Lekku",
        rating: 5,
        date: "2026-11-21",
        text: "Banyak hal baru yang bisa dipelajari, walau bahasanya perlu dibaca pelan-pelan.",
      },
      {
        name: "Sayyid Naufal A.",
        rating: 5,
        date: "2026-11-26",
        text: "Bacaan klasik yang worth it buat dikoleksi.",
      },
      {
        name: "Afi Canessya",
        rating: 4,
        date: "2026-11-26",
        text: "Isinya berbobot tapi tebel, jadi bacanya dicicil.",
      },
    ],
    "book-027": [
      {
        name: "Arya Pake y",
        rating: 5,
        date: "2026-11-23",
        text: "Geloo, bikin senyum-senyum sendiri.",
      },
      {
        name: "Riziq Oppaaa",
        rating: 4,
        date: "2026-11-25",
        text: "Ringan dan menghibur, cocok buat dibaca pas santai.",
      },
      {
        name: "ini Ramzi",
        rating: 5,
        date: "2026-11-26",
        text: "Manis banget, bacanya bikin hati adem wkwk.",
      },
      {
        name: "Namuraa",
        rating: 4,
        date: "2026-11-27",
        text: "Enak dibaca, cuma pengin alurnya sedikit lebih cepat.",
      },
    ],
    "book-028": [
      {
        name: "Sayyid Naufal A.",
        rating: 5,
        date: "2026-11-20",
        text: "Seru banget, tiap karakternya punya daya tarik sendiri.",
      },
      {
        name: "M. Dava Amerta",
        rating: 4,
        date: "2026-11-24",
        text: "Lumayan, bacanya enak dan nggak bikin capek.",
      },
      {
        name: "Riziq Oppaaa",
        rating: 4,
        date: "2026-11-25",
        text: "Menghibur, cuma ada bagian yang bikin gemes sendiri wkwk.",
      },
    ],
    "book-029": [
      {
        name: "Hazel Imut",
        rating: 5,
        date: "2026-11-24",
        text: "Plot-nya nggak ketebak, sempet salah tebak pelakunya beberapa kali.",
      },
      {
        name: "Tanio Wibu",
        rating: 4,
        date: "2026-11-25",
        text: "Seru, tapi beberapa penjelasannya kerasa kepanjangan.",
      },
      {
        name: "Arya Pake y",
        rating: 5,
        date: "2026-11-26",
        text: "Josjis banget sih ini, mantap.",
      },
    ],
    "book-030": [
      {
        name: "Riziq Oppaaa",
        rating: 4,
        date: "2026-11-25",
        text: "Bagus buat dibaca santai, endingnya lumayan bikin mikir.",
      },
      {
        name: "Habiburrahman",
        rating: 5,
        date: "2026-11-26",
        text: "Pendek tapi dapet banget suasananya. Bacanya adem.",
      },
    ],
    "book-031": [
      {
        name: "Ahmad Pake Raihansyah",
        rating: 5,
        date: "2026-11-24",
        text: "Bahasanya mudah dipahami, cocok buat belajar pelan-pelan.",
      },
      {
        name: "M. Dava Amerta",
        rating: 4,
        date: "2026-11-25",
        text: "Informatif dan runtut, cuma beberapa bagian perlu dibaca ulang.",
      },
    ],
  };
  L.reviewsFor = function (book) {
    const id = typeof book === "string" ? book : book.id;
    return (L.REVIEWS[id] || [])
      .slice()
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((r) => ({
        name: r.name,
        rating: r.rating,
        text: r.text,
        date: L.u.dateAt(r.date, 12),
      }));
  };
})(window.LAIBO);
