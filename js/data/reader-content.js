/* ==========================================================================================
   ISI BACAAN READER — dipisah dari metadata buku (js/data/books.js)
   Reader hanya membaca `L.READER_CONTENT` di bawah. Kuncinya adalah ID buku yang SAMA dengan di books.js.
   Aturan umum: HANYA buku dengan blok `collection.digital` yang perlu punya isi di sini.

   ► ATURAN BAHASA (sumber kebenaran = field `language` di books.js)
   • Buku berbahasa INDONESIA  → satu versi saja, bentuk lama:  { chapters: [...] }
       Pemilih "Bahasa Bacaan" disembunyikan di reader.
   • Buku BERBAHASA LAIN (Inggris, Jepang, Rusia, dst.) → DUA versi dalam satu entri:
        'book-0XX': {
          original: { chapters: [...] },   // isi dalam bahasa asli buku (sama dengan `language` di books.js)
          id:       { chapters: [...] }    // terjemahan Bahasa Indonesia dari `original`
        }
       Reader menampilkan pemilih "Bahasa Bacaan" (Bahasa Asli / Bahasa Indonesia). Bawaannya Bahasa Asli.

   ► CARA MENAMBAH ISI BUKU
   1. Pastikan bukunya sudah ada di js/data/books.js dan memiliki blok `collection.digital`.
   2. Tambahkan satu entri baru dengan kunci id buku. Bentuk satu versi (`chapters`):
        'book-033': {
          chapters: [
            { title: 'Judul Bab Pertama',
              pages: [
                ['Paragraf 1 halaman 1.', 'Paragraf 2 halaman 1.'],   // satu array = satu halaman
                ['Paragraf 1 halaman 2.']
              ] },
            { title: 'Judul Bab Kedua',
              heading: 'Subjudul opsional',                           // opsional, tampil di bawah judul bab
              pages: [ ['Isi halaman 3.'] ] }
          ]
        }
      Untuk buku non-Indonesia, bungkus `chapters` yang sama ke dalam `original` dan `id` (lihat di atas).
   3. KEDUA VERSI HARUS SEJAJAR: jumlah bab, jumlah halaman per bab, dan jumlah paragraf per halaman sama persis,
      serta bab yang punya `heading` pada versi asli juga punya `heading` pada terjemahannya. Dengan begitu nomor halaman,
      tanda halaman, dan progres tetap sama ketika pembaca berpindah bahasa.
   4. Nomor halaman reader dihitung otomatis berurutan dari bab pertama sampai terakhir.
   5. Memperbarui isi: ubah teks di `original` dan `id` secara berpasangan (jangan hanya salah satunya).
   6. Gunakan HANYA teks orisinal atau domain publik. Jangan menyalin isi buku berhak cipta.
   7. Terjemahan belum siap? Cukup isi `original` dulu. Reader tetap aman: pilihan "Bahasa Indonesia" dinonaktifkan
      dengan keterangan "belum tersedia", dan isi asli tetap tampil. Buku tanpa entri sama sekali menampilkan
      keterangan "isi belum tersedia".
   Setelah menyimpan, muat ulang halaman (tidak perlu setel ulang data).
   ========================================================================================== */
(function (L) {
  L.READER_CONTENT = {
    "book-001": {
      chapters: [
        {
          title: "Diskusi di Ruang Belakang",
          heading: "Yogyakarta, awal 1990-an",
          pages: [
            [
              "Biru Laut Wibisono masih mahasiswa ketika ia mulai sering berkumpul dengan teman-teman sepemikiran di Yogyakarta. Mereka bertukar bacaan yang tidak beredar bebas, termasuk karya Pramoedya Ananta Toer. Dari lembar-lembar yang berpindah tangan itu, percakapan mereka tumbuh menjadi pertanyaan tentang negeri tempat mereka hidup.",
              "Tahun 1991 menjadi titik awal banyak hal. Seyegan dan Yogyakarta menjadi tempat mereka berdiskusi, menulis, dan menimbang langkah. Persahabatan terjalin lewat begadang, debat yang kadang panas, dan keyakinan bahwa bacaan yang dilarang pun layak dibicarakan secara terbuka.",
            ],
            [
              "Perhatian kelompok itu kemudian bergeser dari ruang diskusi ke persoalan nyata. Di Blangguan, para petani jagung kehilangan tanah mereka dengan cara yang dianggap tidak adil. Para mahasiswa memutuskan tidak berhenti pada wacana dan ikut membela warga yang tersisih.",
              "Langkah itu menempatkan mereka dalam sorotan. Di antara tawa dan rencana, ada kewaspadaan yang pelan-pelan tumbuh. Laut tahu risikonya, tetapi ia juga tahu bahwa diam bukan pilihan yang ingin ia ambil bersama kawan-kawannya.",
            ],
          ],
        },
        {
          title: "Dua Suara, Satu Kehilangan",
          heading: "Laut dan Asmara Jati",
          pages: [
            [
              "Novel ini tidak berjalan lurus. Pembaca diajak bolak-balik antara masa Laut sebagai mahasiswa dan buronan, dengan saat-saat ia berada dalam penahanan. Lompatan waktu itu membuat kenangan dan keadaan sekarang saling menyela, seperti ingatan yang datang tanpa diminta.",
              "Laut bukan satu-satunya penutur. Adiknya, Asmara Jati, juga bercerita dari sudut pandang orang pertama. Lewat dua suara itu, kisah tentang aktivisme remaja berubah menjadi kisah tentang rumah, ibu, ayah, dan kursi makan yang terus menunggu seseorang.",
            ],
            [
              "Setelah sejumlah mahasiswa tidak kembali, keluarga mereka memulai pencarian yang panjang. Bertahun-tahun berlalu tanpa jawaban yang jelas, sementara hidup harus tetap berjalan. Peristiwa 1998 menjadi bagian dari latar yang lebih luas bagi penantian itu.",
              "Di sinilah persahabatan, cinta, keluarga, dan kehilangan bertemu. Pertanyaan tentang kebenaran tidak hanya menjadi urusan para aktivis, tetapi juga mereka yang ditinggalkan dan tetap berharap kabar datang suatu hari nanti.",
            ],
          ],
        },
      ],
    },
    "book-002": {
      chapters: [
        {
          title: "Seorang Pribumi di Bangku HBS",
          heading: "Hindia Belanda, 1898 dan sesudahnya",
          pages: [
            [
              "Hindia Belanda pada penghujung abad ke-19 adalah dunia dengan garis pemisah yang tegas antara penguasa dan yang dikuasai. Di tengah tatanan itu, seorang pemuda pribumi bernama Minke berhasil duduk di bangku HBS, sekolah Belanda yang sebagian besar muridnya bukan berasal dari kalangan seperti dirinya.",
              "Minke gemar menulis, dan tulisannya menjadi cara ia memahami lingkungan di sekelilingnya. Ia terpelajar, berpikiran maju, dan terus bergulat dengan adat Jawa yang membatasi geraknya. Dari kegelisahan itulah tumbuh sikap yang kelak membuatnya berani mempertanyakan ketidakadilan.",
            ],
            [
              "Rentang waktu cerita, 1898 hingga 1918, bertepatan dengan masa Politik Etis dan tumbuhnya Kebangkitan Nasional. Gagasan baru tentang pendidikan, cara berpikir rasional, dan organisasi modern mulai masuk, meski ketimpangan kolonial tetap terasa dalam kehidupan sehari-hari.",
              "Novel ini membuka tetralogi yang dikenal sebagai Tetralogi Buru. Pramoedya Ananta Toer menerbitkannya pertama kali pada 1980 lewat Hasta Mitra, dan ceritanya menaruh seorang pelajar muda sebagai saksi perubahan zaman.",
            ],
          ],
        },
        {
          title: "Rumah Nyai Ontosoroh",
          heading: "Pendidikan, cinta, dan perlawanan",
          pages: [
            [
              "Di luar sekolah, Minke mengenal keluarga Mellema. Nyai Ontosoroh, perempuan yang berstatus gundik, tidak membiarkan keadaannya menentukan segalanya. Ia belajar sendiri dan berusaha menolak perlakuan yang merendahkannya. Sosoknya menjadi salah satu tokoh yang paling berkesan dalam novel ini.",
              "Di rumah itu pula Minke bertemu Annelies, putri Nyai Ontosoroh dan Mellema. Perasaan di antara keduanya berkembang hingga mereka menikah. Hubungan ini menyatukan kisah pribadi Minke dengan persoalan hukum, status, dan kuasa kolonial yang melingkupi keluarga tersebut.",
            ],
            [
              "Tema pendidikan sebagai jalan mengubah nasib berjalan sepanjang cerita, bersama nasionalisme, perlawanan, dan kritik terhadap ketidakadilan kolonial. Bagi Minke dan Nyai, belajar bukan sekadar urusan nilai, melainkan bekal untuk membela diri.",
              "Karya ini sempat dilarang Kejaksaan Agung pada 1981. Rujukan yang ada menyebut alasannya bersifat politis, bukan sastra. Pada September 2005, Lentera Dipantara menerbitkannya kembali di Indonesia, dan pada tahun itu novel ini telah diterjemahkan ke 33 bahasa.",
            ],
          ],
        },
      ],
    },
    "book-003": {
      chapters: [
        {
          title: "Sepuluh Murid untuk Sebuah Sekolah",
          heading: "Desa Gantung, Belitung Timur",
          pages: [
            [
              "Desa Gantung terletak di Belitung Timur, di Pulau Belitung. Di sana berdiri sebuah sekolah Muhammadiyah dengan fasilitas yang jauh dari mewah. Syarat agar sekolah itu tetap dibuka sederhana tetapi berat: harus ada sepuluh murid baru yang mendaftar.",
              "Sepuluh anak dari keluarga yang hidup serba pas-pasan akhirnya datang. Bersama mereka, ruang kelas yang sepi terisi, dan sekolah itu bertahan. Para murid itu kemudian menyebut kelas mereka Laskar Pelangi, nama yang melekat sepanjang cerita.",
            ],
            [
              "Pak Harfan sebagai kepala sekolah dan Bu Muslimah sebagai guru menjadi sosok penting bagi anak-anak itu. Dengan sumber daya terbatas, mereka tetap mengajar dan menjaga semangat belajar di kelas yang kecil.",
              "Novel ini terbit pada 2005 lewat Bentang Pustaka dan menjadi buku pertama Tetralogi Laskar Pelangi. Penulisnya, Andrea Hirata, menghadirkan latar pulau yang sederhana sebagai panggung bagi kisah tentang pendidikan dan kebersamaan.",
            ],
          ],
        },
        {
          title: "Ikal, Lintang, dan Kawan-kawan",
          heading: "Anak-anak dengan mimpinya masing-masing",
          pages: [
            [
              "Ikal bercerita dalam sudut pandang orang pertama. Ia suka menulis dan menyimpan perasaan pada A Ling, cinta pertamanya. Di sampingnya ada Lintang, anak yang sangat cerdas dan bermimpi menjadi matematikawan, serta Mahar, yang berbakat dalam seni dan penasaran pada hal-hal gaib.",
              "Anggota kelompok lain, seperti A Kiong, Sahara, Syahdan, Kucai, Borek, Trapani, dan Harun, memiliki kepribadian masing-masing. Perbedaan itu membuat hari-hari di kelas penuh warna, dari tingkah lucu sampai pertengkaran kecil yang cepat reda.",
            ],
            [
              "Hari-hari mereka dipenuhi petualangan sehari-hari, kesulitan, dan persahabatan yang erat. Kehadiran Flo, murid baru dari keluarga berada, menambah dinamika baru di tengah kelompok yang sudah akrab.",
              "Di balik keceriaan itu, cerita menyentuh tema pendidikan di tengah kemiskinan, kesetiaan antarkawan, dan harapan yang bertahan meski keadaan tidak mudah. Pembaca diajak mengikuti bagaimana mimpi anak-anak ini bertemu dengan kenyataan hidup mereka.",
            ],
          ],
        },
      ],
    },
    "book-004": {
      chapters: [
        {
          title: "Sebuah Keinginan yang Sederhana",
          pages: [
            [
              "Ale berusia tiga puluh tujuh tahun dan sudah lama merasa hari-harinya berjalan tanpa arah. Depresi berat membuat hal-hal yang dulu penting terasa jauh dan hambar, sementara orang di sekelilingnya tidak selalu tahu bagaimana harus bertanya.",
              "Novel ini membuka kisahnya dari titik yang sunyi itu, tanpa terburu-buru menjelaskan semuanya. Pembaca diajak mengenal Ale perlahan, dari kebiasaan kecil hingga cara ia menjaga jarak dari orang lain.",
            ],
            [
              "Di tengah kelelahan itu, Ale memiliki satu keinginan yang terdengar remeh: menikmati seporsi mie ayam. Makanan sederhana ini menjadi benang yang menuntunnya keluar dari rutinitas, bertemu orang-orang yang tidak ia rencanakan.",
              "Dari sini cerita bergerak lewat pertemuan demi pertemuan. Setiap pengalaman baru memberi Ale kesempatan melihat hidupnya dari sudut yang berbeda, tanpa janji bahwa semuanya akan mudah.",
            ],
          ],
        },
        {
          title: "Tentang Makna dan Kebersamaan",
          pages: [
            [
              "Buku ini membicarakan kehilangan makna dengan bahasa yang hangat. Ia tidak menjadikan penderitaan sebagai tontonan, melainkan mengajak pembaca memahami bahwa seseorang bisa tampak baik-baik saja sementara bergulat di dalam.",
              "Pertemuan-pertemuan Ale memperlihatkan peran kecil yang bisa dimainkan orang lain: mendengarkan, hadir, atau sekadar berbagi semangkuk makanan.",
            ],
            [
              "Sebagai bacaan, novel ini cocok dinikmati pelan-pelan. Temanya menyentuh, sehingga wajar bila ada bagian yang menguras perasaan dan perlu jeda.",
              "Bila Anda sendiri sedang merasa sangat berat, berbicara dengan tenaga profesional atau orang yang Anda percaya adalah langkah yang baik. Anda tidak harus menghadapinya sendirian.",
            ],
          ],
        },
      ],
    },
    "book-005": {
      chapters: [
        {
          title: "Mengenal Buku Ini",
          heading: "Gambaran dari sudut pandang para penyusun",
          pages: [
            [
              "Islam ala Prabowo: Cara Prabowo Subianto Mengamalkan Ajaran Islam adalah buku berbahasa Indonesia yang terbit pada 2025. Buku ini disusun oleh Abdur Rahim Hasan, Rikal Dikri, dan Mush'ab Muqoddas, dan diterbitkan oleh Atmosphere Publishing House.",
              "Judulnya sudah memberi gambaran arahnya: buku ini membahas kehidupan keagamaan, nilai-nilai Islam, karakter, dan kepemimpinan Presiden Indonesia Prabowo Subianto.",
            ],
            [
              "Perlu diingat bahwa isi buku ini adalah sudut pandang para penyusun dan kontributornya. Mereka berusaha menggambarkan nilai-nilai Islam yang menurut mereka tercermin dalam kehidupan sang tokoh, sehingga pembaca dipersilakan membacanya dengan kritis.",
              "Karena itu, buku ini lebih tepat dibaca sebagai gambaran tentang bagaimana seseorang dipahami oleh orang-orang yang menulis tentangnya, bukan sebagai kajian tunggal yang final.",
            ],
          ],
        },
        {
          title: "Dari Kehidupan Pribadi ke Kepemimpinan",
          heading: "Lingkup pembahasan",
          pages: [
            [
              "Cakupan pembahasannya cukup luas. Para penyusun menelusuri nilai-nilai yang mereka lihat dalam kehidupan pribadi, perjalanan militer, pandangan kebangsaan, diplomasi, dan gaya kepemimpinan Prabowo.",
              "Dengan begitu, agama tidak dibahas sebagai topik yang berdiri sendiri, melainkan dikaitkan dengan karakter dan sikap dalam berbagai peran yang pernah dijalani.",
            ],
            [
              "Bagi pembaca yang ingin memahami hubungan antara keyakinan dan kepemimpinan, buku setebal sekitar 346 halaman ini menawarkan satu pintu masuk yang bisa dibaca bertahap, bab demi bab.",
              "Untuk gambaran yang lebih seimbang, pembaca dapat memadukannya dengan sumber lain, seperti pemberitaan, biografi, dan kajian dari sudut pandang yang berbeda.",
            ],
          ],
        },
      ],
    },
    "book-006": {
      chapters: [
        {
          title: "Dari Keluarga Sederhana",
          heading: "Awal sebuah kisah hidup",
          pages: [
            [
              "Biografi biasanya dibuka dari tempat seorang tokoh berasal, dan buku ini menempuh jalan serupa. Menurut deskripsinya, kisah Joko Widodo dimulai dari masa kecil di tengah keluarga yang hidup sederhana. Latar itu menjadi titik berangkat untuk memahami perjalanan panjang yang kemudian diceritakan.",
              "Penulisnya, Yon Thayrun, menyusun kisah tersebut sebagai potret perjalanan hidup, bukan sekadar daftar jabatan. Pembaca diajak melihat bagaimana pengalaman masa kecil dipandang sebagai bagian dari cerita tentang seseorang yang kemudian dikenal luas di masyarakat.",
            ],
            [
              "Dalam gambaran buku ini, asal-usul sederhana dipertemukan dengan perjalanan hidup yang terus bergerak. Kisah semacam itu lazim dipakai penulis biografi untuk menunjukkan bahwa latar belakang seseorang ikut membentuk caranya memandang orang lain dan pekerjaan.",
              "Perlu diingat bahwa uraian ini bertumpu pada deskripsi buku. Rincian peristiwa, tahun, dan bab sebaiknya dibaca langsung pada teks lengkapnya, sebab setiap penulis biografi memilih sudut pandang dan penekanannya sendiri.",
            ],
          ],
        },
        {
          title: "Rakyat dan Antikorupsi",
          heading: "Citra yang dibangun buku",
          pages: [
            [
              "Judul buku ini memadukan kata pemimpin rakyat dengan jiwa rocker, sebuah perpaduan yang mencerminkan cara penulis membingkai tokohnya. Deskripsi buku menyebut Joko Widodo sebagai sosok yang dikenal karena sikap antikorupsi dan keberpihakannya kepada rakyat.",
              "Sebagaimana karya biografi pada umumnya, pandangan itu adalah penilaian penulis. Pembaca yang ingin memahami tokohnya secara utuh dapat membandingkannya dengan sumber lain, seperti catatan pemberitaan, dokumen resmi, dan tulisan dari sudut pandang berbeda.",
            ],
            [
              "Bagi pembaca, buku semacam ini berguna sebagai pintu masuk untuk mengenal bagaimana seorang tokoh publik digambarkan oleh penulisnya. Ia menunjukkan hal-hal yang dianggap penting untuk diceritakan: masa kecil, ketekunan, dan hubungan dengan masyarakat.",
              "Dengan menyadari bahwa isinya merupakan sudut pandang penulis, pembaca dapat menikmati kisahnya sambil tetap menimbang bagian-bagiannya secara mandiri dan tenang.",
            ],
          ],
        },
      ],
    },
    "book-007": {
      chapters: [
        {
          title: "Kampus dan Pendaki",
          heading: "Dua mahasiswa",
          pages: [
            [
              "Rangga Raja dikenal di kampusnya. Ia mahasiswa kehutanan, populer, dan lebih betah di jalur pendakian daripada di keramaian. Gunung bukan sekadar hobi baginya, melainkan cara memandang hidup yang tertib, sabar, dan menghargai alam.",
              "Di fakultas lain ada Andini Hangura, mahasiswi berprestasi yang namanya sering disebut karena ketekunannya. Dua dunia itu tampak berjauhan, tetapi kampus punya cara sendiri mempertemukan orang lewat kelas, kegiatan, dan percakapan yang tak direncanakan.",
            ],
            [
              "Sudah lama Rangga mengagumi Andini dari kejauhan. Rasa itu ia simpan hingga suatu hari ia memutuskan berterus terang. Keputusan seperti itu jarang mudah, sebab menyatakan perasaan berarti siap menerima jawaban apa pun.",
              "Bagi Andini, pernyataan tersebut datang pada waktu yang rumit. Ia belum sepenuhnya selesai dengan hubungan di masa lalu, sehingga memulai sesuatu yang baru terasa seperti melangkah di jalan yang belum ia kenal.",
            ],
          ],
        },
        {
          title: "Rinjani di Kejauhan",
          heading: "Gunung sebagai latar perjalanan",
          pages: [
            [
              "Gunung Rinjani di Nusa Tenggara Barat berdiri setinggi 3726 meter di atas permukaan laut, angka yang kemudian menjadi judul novel ini. Gunung itu hadir sebagai gambaran perjalanan hidup yang menantang sekaligus indah.",
              "Pendakian mengajarkan bahwa tujuan tidak bisa dikejar dengan tergesa. Langkah demi langkah, napas yang diatur, dan kesediaan beristirahat menjadi bagian dari perjalanan, dan pelajaran itu terasa dekat dengan urusan hati.",
            ],
            [
              "Selain kisah asmara, novel ini menaruh perhatian pada kesabaran dan rasa hormat terhadap alam Indonesia. Dunia kampus yang riuh dan lereng gunung yang tenang diletakkan berdampingan sebagai dua ruang tempat para tokohnya belajar.",
              "Ceritanya sendiri bermula dari AU yang digemari pembaca daring sebelum dikembangkan menjadi novel utuh. Bagaimana hubungan Rangga dan Andini berkembang, biarlah pembaca temukan sendiri di halaman-halaman berikutnya.",
            ],
          ],
        },
      ],
    },
    "book-008": {
      chapters: [
        {
          title: "Jakarta dari Tepi Jalan",
          pages: [
            [
              "Jakarta sering dibicarakan lewat gedung tinggi dan kemacetan. Novel ini memilih sudut lain: gang sempit, kolong jembatan, dan trotoar tempat sebagian warga kota menggantungkan hidup dari barang bekas dan suara mereka sendiri.",
              "Para pemulung dan pengamen di dalamnya bukan sekadar latar. Mereka punya kebiasaan, selera humor, dan cara berhitung tentang apa yang cukup untuk hari ini.",
            ],
            [
              "Cerita menyorot bagaimana ketimpangan terasa dalam hal-hal kecil: siapa yang punya tempat berteduh, siapa yang harus berpindah ketika lokasi dibersihkan, siapa yang jarang ditanya pendapatnya.",
              "Meski keras, penuturannya tetap menyisakan ruang bagi keluarga, persahabatan, dan tawa yang lahir dari keadaan sulit.",
            ],
          ],
        },
        {
          title: "Solidaritas di Tengah Kerasnya Kota",
          pages: [
            [
              "Bagian penting kisah ini adalah cara orang-orang kecil saling menjaga. Berbagi makanan, menitipkan anak, atau meminjamkan modal kecil menjadi bentuk solidaritas yang sering luput dari pandangan.",
              "Dari sana tumbuh harapan yang tidak bombastis: harapan agar esok sedikit lebih ringan daripada hari ini.",
            ],
            [
              "Judulnya mengajak pembaca bertanya tentang apa yang kita sebut surga dan sisi gelapnya dalam kehidupan kota. Novel ini tidak menawarkan jawaban tunggal, tetapi mengundang empati.",
              "Membacanya terasa seperti berjalan melewati kota yang sama dengan mata yang lebih peka.",
            ],
          ],
        },
      ],
    },
    "book-009": {
      original: {
        chapters: [
          {
            title: "Money Is Not Only About Math",
            heading: "The behavior behind the decisions",
            pages: [
              [
                "Many people assume financial decisions are a matter of numbers: interest rates, returns, and formulas. Morgan Housel invites readers to look at it from another side. In his view, how a person behaves around money often matters more than how skillfully he or she can calculate.",
                "That is why the book does not open with complicated theory. Housel uses short chapters built on stories and examples, so readers can recognize themselves in the situations described, from being tempted to buy something to feeling anxious when the market swings.",
              ],
              [
                "Emotions sit at the table whenever someone decides to save, spend, or invest. Fear, pride, and temptation often slip in unnoticed and push aside a plan that once made perfect sense.",
                "Understanding those biases is the first step. The book promises no shortcuts; instead, it asks readers to look honestly at their own habits before changing anything.",
              ],
            ],
          },
          {
            title: "Patience You Cannot See",
            heading: "Wealth and time",
            pages: [
              [
                "One of the book's standout ideas is that financial success depends heavily on patience and perspective. Technical skill is certainly useful, but without consistent habits it is easily shaken when circumstances change.",
                "Reviews of the book highlight its message about building wealth quietly, through savings and investments held over a long time rather than through flashy spending. Time and compounding work slowly, yet the results accumulate.",
              ],
              [
                "Real wealth is often invisible. It takes the form of choices not made, things not bought, and savings that grow without any spotlight. One review even notes that it never shows up on a social media account.",
                "For readers who want to get their finances in order, the message is simple: understand your own behavior, give it time, and do not compare yourself with people who love to show off what they own.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Uang Bukan Soal Hitungan Saja",
            heading: "Perilaku di balik keputusan",
            pages: [
              [
                "Banyak orang mengira keputusan keuangan adalah urusan angka: bunga, imbal hasil, dan rumus. Morgan Housel mengajak melihatnya dari sisi lain. Menurutnya, cara orang bertindak ketika berurusan dengan uang sering lebih menentukan daripada seberapa pintar ia menghitung.",
                "Karena itu bukunya tidak dibuka dengan teori rumit. Housel memakai bab-bab pendek yang bertumpu pada kisah dan contoh, sehingga pembaca bisa mengenali dirinya sendiri dalam situasi yang digambarkan, mulai dari tergoda membeli hingga cemas saat pasar bergejolak.",
              ],
              [
                "Emosi ikut duduk di meja setiap kali seseorang memutuskan menabung, membelanjakan, atau berinvestasi. Rasa takut, gengsi, dan tergiur sering menyelinap tanpa disadari, lalu menggeser rencana yang semula masuk akal.",
                "Memahami bias-bias itu adalah langkah awal. Buku ini tidak menjanjikan jalan pintas, melainkan mengajak pembaca lebih jujur mengamati kebiasaannya sendiri sebelum mengubah apa pun.",
              ],
            ],
          },
          {
            title: "Sabar yang Tak Terlihat",
            heading: "Kekayaan dan waktu",
            pages: [
              [
                "Salah satu gagasan yang menonjol ialah bahwa keberhasilan finansial banyak bergantung pada kesabaran dan sudut pandang. Keahlian teknis tentu berguna, tetapi tanpa kebiasaan yang konsisten, ia mudah goyah ketika keadaan berubah.",
                "Ulasan atas buku ini menyoroti pesan tentang membangun kekayaan secara tenang, lewat tabungan dan investasi yang dijalani lama, bukan lewat belanja yang mencolok. Waktu dan pertumbuhan majemuk bekerja pelan, namun hasilnya terkumpul.",
              ],
              [
                "Kekayaan yang sesungguhnya sering tidak tampak. Ia berupa pilihan yang tidak diambil, barang yang tidak dibeli, dan simpanan yang tumbuh tanpa sorotan. Sebuah ulasan bahkan menyebutnya tidak terpampang di akun media sosial.",
                "Bagi pembaca yang ingin menata keuangan, pesannya sederhana: kenali perilaku sendiri, beri waktu, dan jangan membandingkan diri dengan orang lain yang gemar memamerkan hartanya.",
              ],
            ],
          },
        ],
      },
    },
    "book-010": {
      original: {
        chapters: [
          {
            title: "One Percent Every Day",
            heading: "The power of small steps",
            pages: [
              [
                "Big change rarely arrives in a single leap. James Clear starts from a simple idea: if a person improves by one percent each day, the results pile up over time. For that reason he suggests starting with habits so light that they are hard to refuse.",
                "This approach is especially useful when someone wants to replace a harmful habit. Instead of fighting it with sheer willpower, readers are encouraged to put a small good habit in its place and let it slowly grow into a bigger one.",
              ],
              [
                "Clear also places the problem in the system rather than in a supposedly fixed character. Unwanted behavior, he says, is rooted in a chain of obstacles we build ourselves, and those obstacles can be taken down bit by bit.",
                "This way of seeing things lightens the load. There is no need to blame yourself for failing; it is enough to rearrange your surroundings and the steps you take each day.",
              ],
            ],
          },
          {
            title: "Cue, Craving, Response, Reward",
            heading: "The anatomy of a habit",
            pages: [
              [
                "According to Clear, every habit is made of four parts: cue, craving, response, and reward. A cue triggers a craving, the craving leads to an action, and the action ends in a satisfying result that encourages repetition.",
                "By understanding this sequence, readers can see where a habit can be changed. Making the cue obvious for a good habit, or making the path harder for a bad one, becomes a measurable first step.",
              ],
              [
                "The book also stresses identity. The goal is not just to run a marathon but to become a runner. Every small action counts as a vote for the kind of person you want to be.",
                "Among the practical techniques it mentions are habit stacking, which means starting a new habit right after an existing one, and temptation bundling, which means rewarding yourself after completing a habit you want to build.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Satu Persen Setiap Hari",
            heading: "Kekuatan langkah kecil",
            pages: [
              [
                "Perubahan besar jarang datang dalam sekali lompatan. James Clear memulai dari gagasan yang sederhana: jika seseorang memperbaiki dirinya satu persen setiap hari, hasilnya menumpuk seiring waktu. Karena itu ia menyarankan memulai dari kebiasaan yang begitu ringan sehingga sulit ditolak.",
                "Pendekatan ini terutama berguna saat seseorang ingin mengganti kebiasaan yang merugikan. Alih-alih melawannya dengan tekad besar, pembaca didorong menaruh kebiasaan kecil yang baik di tempatnya, lalu membiarkannya tumbuh pelan-pelan menjadi kebiasaan yang lebih besar.",
              ],
              [
                "Clear juga menempatkan masalah pada sistem, bukan pada watak yang dianggap tetap. Perilaku yang tidak diinginkan, katanya, berakar dari rangkaian hambatan yang dibuat sendiri, dan hambatan itu bisa dirobohkan sedikit demi sedikit.",
                "Cara pandang ini meringankan beban. Orang tidak perlu menyalahkan dirinya karena gagal, melainkan cukup menata ulang lingkungan dan langkah-langkah yang ia jalani sehari-hari.",
              ],
            ],
          },
          {
            title: "Isyarat, Hasrat, Respons, Imbalan",
            heading: "Anatomi sebuah kebiasaan",
            pages: [
              [
                "Menurut Clear, setiap kebiasaan tersusun dari empat bagian: isyarat, hasrat, respons, dan imbalan. Isyarat memicu keinginan, keinginan melahirkan tindakan, dan tindakan berujung pada hasil yang memuaskan sehingga mendorong pengulangan.",
                "Dengan memahami urutan itu, pembaca bisa melihat di titik mana sebuah kebiasaan dapat diubah. Memperjelas isyarat bagi kebiasaan baik atau menyulitkan jalan bagi kebiasaan buruk menjadi langkah awal yang terukur.",
              ],
              [
                "Bukunya juga menekankan identitas. Tujuannya bukan sekadar berlari sejauh satu maraton, tetapi menjadi seorang pelari. Setiap tindakan kecil dihitung sebagai suara bagi jenis orang yang ingin dijadikan.",
                "Di antara teknik praktis yang disebutkan ada penumpukan kebiasaan, yaitu memulai kebiasaan baru tepat setelah kebiasaan lama, serta penggabungan godaan, yakni memberi diri hadiah setelah menyelesaikan kebiasaan yang diinginkan.",
              ],
            ],
          },
        ],
      },
    },
    "book-011": {
      chapters: [
        {
          title: "Cemas yang Berlebihan",
          heading: "Mengapa pola pikir penting",
          pages: [
            [
              "Rasa khawatir seolah menjadi teman sehari-hari banyak orang, terutama anak muda. Henry Manampiring menulis Filosofi Teras sebagai tanggapan atas kondisi itu. Ia memulai dari pengamatan bahwa kecemasan yang berlebihan tidak datang begitu saja dari luar.",
              "Menurut buku ini, emosi negatif banyak berakar pada pola pikir yang keliru, yaitu cara kita menafsirkan kejadian. Jika tafsirannya bisa dibenahi, beban perasaan pun dapat dikurangi. Di titik inilah filsafat kuno ditawarkan sebagai alat yang praktis.",
            ],
            [
              "Pilihan ini bukan tanpa alasan. Stoikisme, yang dalam buku diterjemahkan sebagai Filsafat Teras, ditampilkan bukan sebagai teori yang jauh dari hidup, melainkan sebagai panduan moral yang bisa dipakai dalam keseharian.",
              "Karena ditujukan bagi pembaca muda, pendekatannya mengutamakan bahasa yang dekat dan persoalan yang dikenal. Filsafat diperlakukan sebagai bekal untuk menghadapi hari, bukan bahan hafalan.",
            ],
          ],
        },
        {
          title: "Yang Bisa dan Tak Bisa Dikendalikan",
          heading: "Dikotomi kendali",
          pages: [
            [
              "Ajaran inti yang diuraikan buku ini ialah dikotomi kendali. Gagasannya memisahkan hal-hal yang berada dalam kuasa kita dari hal-hal yang tidak. Pikiran, sikap, dan pilihan sendiri termasuk yang bisa diatur, sedangkan banyak peristiwa di luar diri tidak.",
              "Dengan membedakan keduanya, energi bisa diarahkan ke tempat yang berguna. Kecemasan sering muncul ketika kita berusaha menguasai sesuatu yang memang bukan wewenang kita, sehingga memahami batas ini memberi kelegaan tersendiri.",
            ],
            [
              "Buku ini menyatakan bahwa manusia dapat menentukan hal-hal yang membuatnya bahagia atau tidak. Artinya, kebahagiaan tidak sepenuhnya diserahkan pada keadaan, melainkan juga pada cara seseorang menanggapinya.",
              "Bagi pembaca yang sedang merasa tertekan, gagasan ini bisa menjadi pijakan awal. Bila beban terasa terlalu berat, berbicara dengan orang tepercaya atau tenaga profesional tetap langkah yang bijak, di samping membaca dan merenung.",
            ],
          ],
        },
      ],
    },
    "book-012": {
      chapters: [
        {
          title: "Dunia yang Dibentuk Teknologi dan Bencana",
          pages: [
            [
              "Novel ini berlatar masa depan ketika teknologi berkembang pesat, tetapi alam tetap bisa mengguncang segalanya. Bencana besar menjadi titik balik hidup Lail, yang kehilangan kedua orang tuanya pada usia belia.",
              "Dunia yang dibangun penulis menjadi panggung bagi pertanyaan yang sangat manusiawi: bagaimana seseorang bertahan dan tumbuh setelah kehilangan.",
            ],
            [
              "Dalam perjalanannya, Lail bertemu Esok. Persahabatan mereka tumbuh perlahan, ditemani kenangan, rasa bersalah, dan harapan yang tidak selalu bisa diucapkan.",
              "Kisah cinta dalam novel ini berjalan berdampingan dengan tema kehilangan, sehingga nuansanya hangat sekaligus getir.",
            ],
          ],
        },
        {
          title: "Kenangan dan Pilihan",
          pages: [
            [
              "Seiring cerita berjalan, masa lalu menuntut untuk dihadapi. Lail dihadapkan pada pilihan sulit tentang bagaimana ia memperlakukan kenangannya sendiri.",
              "Pertanyaan itu membuat novel ini lebih dari sekadar kisah fiksi ilmiah: ia berbicara tentang apakah ingatan sebaiknya dijaga, dilepaskan, atau diterima apa adanya.",
            ],
            [
              "Pembaca yang menyukai cerita bernuansa melankolis dengan latar masa depan akan menemukan banyak bahan renungan.",
              "Hujan dalam judulnya menjadi simbol yang terus kembali: kesedihan, kenangan, dan harapan yang jatuh bersamaan.",
            ],
          ],
        },
      ],
    },
    "book-013": {
      original: {
        chapters: [
          {
            title: "Awakening in an Unfamiliar World",
            heading: "Subaru and Lugunica",
            pages: [
              [
                "Subaru Natsuki is a young man who spends most of his time shut away at home. His life changes abruptly when he finds himself in another world, far from his room and his routines. He has no supplies and no explanation, only unfamiliar streets to face.",
                "The world turns out to be a fantasy kingdom called Lugunica. Its capital is bustling, and according to information circulating about the series, its design was inspired by Prague. For Subaru, every corner of the city is a new puzzle.",
              ],
              [
                "In the middle of his confusion, he meets Emilia, a half-elf who is searching for her own path. Emilia is one of the candidates to become the kingdom's next ruler, a position that comes with rivalry and suspicion.",
                "Subaru, who has no power of any kind, chooses to help anyway. That good intention leads him into his first danger, and that is where the real story begins.",
              ],
            ],
          },
          {
            title: "Returning from Death",
            heading: "The start of an ability",
            pages: [
              [
                "Subaru's first death comes while he is trying to save Emilia. But it is not the end for him. He wakes up again a few hours earlier, in the same place, with a complete memory of what happened.",
                "This experience teaches him that his new world follows strange rules. Each time he fails and dies, time pulls him back to a certain point, and only he remembers what came before.",
              ],
              [
                "The ability is not a gift without a price. Subaru must learn from repeated failures, rework his plans, and decide whom he wants to protect. Around him are people such as Rem, Ram, and Roswaal L. Mathers, who help shape the direction of the story.",
                "Armed with determination and a memory that cannot be erased, he begins to move forward. His journey in Lugunica has only just begun.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Terbangun di Dunia yang Asing",
            heading: "Subaru dan Lugunica",
            pages: [
              [
                "Subaru Natsuki adalah pemuda yang lebih banyak mengurung diri di rumah. Hidupnya berubah mendadak ketika ia mendapati dirinya berada di dunia lain, jauh dari kamar dan kebiasaannya. Tidak ada bekal, tidak ada penjelasan, hanya jalanan asing yang harus ia hadapi.",
                "Dunia itu ternyata berupa kerajaan fantasi bernama Lugunica. Ibu kotanya ramai, dan menurut keterangan yang beredar tentang serinya, rancangannya terinspirasi dari Praha. Bagi Subaru, setiap sudut kota adalah teka-teki baru.",
              ],
              [
                "Di tengah kebingungan itu, ia bertemu Emilia, perempuan setengah elf yang sedang mencari jalannya sendiri. Emilia merupakan salah satu kandidat untuk menjadi penguasa kerajaan berikutnya, sebuah posisi yang tidak lepas dari persaingan dan kecurigaan.",
                "Subaru, yang tidak punya kekuatan apa pun, tetap memilih membantu. Niat baik itu membawanya ke bahaya pertama, dan dari sanalah kisah yang sesungguhnya dimulai.",
              ],
            ],
          },
          {
            title: "Kembali dari Kematian",
            heading: "Awal sebuah kemampuan",
            pages: [
              [
                "Kematian pertama Subaru terjadi saat ia berusaha menolong Emilia. Namun ia tidak berakhir di sana. Ia terbangun lagi beberapa jam sebelumnya, di tempat yang sama, dengan ingatan utuh tentang apa yang terjadi.",
                "Pengalaman ini mengajarkannya bahwa dunia barunya punya aturan yang janggal. Setiap kali ia gagal dan mati, waktu menariknya kembali ke satu titik tertentu, dan hanya dia yang mengingat kejadian sebelumnya.",
              ],
              [
                "Kemampuan itu bukan hadiah tanpa harga. Subaru harus belajar dari kegagalan berulang, menyusun ulang rencananya, dan memutuskan siapa yang ingin ia lindungi. Di sekelilingnya ada orang-orang seperti Rem, Ram, dan Roswaal L. Mathers yang ikut menentukan arah ceritanya.",
                "Dengan modal kemauan dan ingatan yang tak bisa dihapus, ia mulai melangkah. Perjalanannya di Lugunica baru saja dimulai.",
              ],
            ],
          },
        ],
      },
    },
    "book-014": {
      chapters: [
        {
          title: "Dua Sekolah, Satu Pagar",
          heading: "Latar di Minato",
          pages: [
            [
              "Di kawasan Minato, Tokyo, berdiri dua sekolah yang bersebelahan tetapi terasa seperti dua dunia. Yang satu adalah SMA Chidori, tempat berkumpulnya siswa laki-laki yang dicap bandel. Yang lain adalah Akademi Kikyo, sekolah khusus putri yang dihuni anak-anak dari keluarga terpandang.",
              "Kedua sekolah ini jarang berinteraksi, dan siswa masing-masing sudah punya prasangka tentang tetangganya. Pagar di antara mereka lebih tebal oleh anggapan daripada oleh tembok.",
            ],
            [
              "Rintaro Tsumugi bersekolah di Chidori. Tubuhnya tinggi dan wajahnya sering membuat orang menjauh, padahal di luar jam sekolah ia membantu di toko kue milik keluarganya dan menekuni pekerjaan itu dengan sungguh-sungguh.",
              "Kebiasaan sehari-harinya tenang dan telaten, jauh dari citra yang melekat pada seragamnya. Hanya sedikit orang yang mau melihat sisi itu.",
            ],
          ],
        },
        {
          title: "Gadis dari Kikyo",
          heading: "Pertemuan di toko kue",
          pages: [
            [
              "Perubahan datang lewat Kaoruko Waguri, siswi Kikyo yang bertubuh mungil. Ia bertemu Rintaro dan memperlakukannya sewajarnya, tanpa terpengaruh oleh penampilan maupun reputasi sekolahnya.",
              "Bagi Rintaro, sikap seperti itu terasa asing sekaligus hangat. Selama ini ia terbiasa dihindari, sehingga perhatian yang tulus membuatnya canggung.",
            ],
            [
              "Dari pertemuan-pertemuan kecil, persahabatan mereka tumbuh. Seiring waktu, rasa nyaman itu berubah menjadi perasaan yang lebih dalam, meski keduanya harus menghadapi pandangan orang-orang di sekitar mereka.",
              "Ada pula teman-teman seperti Shohei Usami dan Saku Natsusawa yang ikut mewarnai hari-hari mereka. Kisah ini bergerak pelan, mengandalkan kejujuran perasaan dan humor sehari-hari.",
            ],
          ],
        },
      ],
    },
    "book-015": {
      original: {
        chapters: [
          {
            title: "冬木市の戦争",
            heading: "ゲームのルール",
            pages: [
              [
                "日本の冬木市は一見ごく普通の街に見えるが、その日常の裏では聖杯戦争と呼ばれる危険な儀式が行われている。第四次となるこの戦いのために、七人の魔術師がマスターとして選ばれた。",
                "賞品は、願いを叶えると言われる聖杯である。勝者はただ一人しか認められないため、参加者は誰もが、同盟がいつ崩れてもおかしくないことを知っている。",
              ],
              [
                "それぞれのマスターは、自らの側で戦う伝説の英雄、サーヴァントを召喚する。サーヴァントの力は普通の人間をはるかに超えており、戦略とマスターとサーヴァントの間の信頼が勝敗を左右する。",
                "本作は『Fate/stay night』の前日譚にあたり、読者はそのビジュアルノベルの物語より前に起きた出来事を目にすることになる。",
              ],
            ],
          },
          {
            title: "聖杯を狙う者たち",
            heading: "切嗣とその敵",
            pages: [
              [
                "参加者の一人が衛宮切嗣である。殺し屋であり傭兵でもある彼は、アインツベルン家の名のもとに戦う。その考え方は冷徹で計算高く、一般的な騎士のイメージとは大きく異なる。",
                "その傍らには、頼みの綱であるサーヴァントのセイバーがいる。二人の関係は、戦いの場で何が許されるのかという考え方の違いによって試されていく。",
              ],
              [
                "彼の家族もこの物語に関わっている。アイリスフィール・フォン・アインツベルンは彼の妻で、二人にはイリヤという娘がいる。この絆が、残酷な戦争の中に人間らしい一面をもたらしている。",
                "切嗣と対峙する者の中には、主な敵となる神父の言峰綺礼がいる。二人の戦いは力の問題だけでなく、生き方をめぐる考え方の衝突でもある。",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Perang di Kota Fuyuki",
            heading: "Aturan permainan",
            pages: [
              [
                "Kota Fuyuki di Jepang tampak seperti kota biasa, tetapi di balik kesehariannya berlangsung sebuah ritual berbahaya yang dikenal sebagai Perang Cawan Suci. Dalam putaran keempatnya, tujuh penyihir terpilih untuk ambil bagian sebagai Master.",
                "Hadiahnya adalah Cawan Suci, benda yang konon mampu mengabulkan keinginan. Karena hanya satu pemenang yang diizinkan, setiap peserta tahu bahwa persekutuan bisa runtuh kapan saja.",
              ],
              [
                "Masing-masing Master memanggil seorang Servant, sosok pahlawan legendaris yang bertarung di sisinya. Kekuatan para Servant jauh melampaui manusia biasa, sehingga strategi dan kepercayaan antara Master dan Servant menjadi penentu.",
                "Novel ini merupakan prekuel Fate/stay night, sehingga pembaca diajak melihat peristiwa yang terjadi sebelum kisah dalam visual novel tersebut.",
              ],
            ],
          },
          {
            title: "Para Pemburu Cawan",
            heading: "Kiritsugu dan lawan-lawannya",
            pages: [
              [
                "Salah satu peserta adalah Kiritsugu Emiya, pembunuh bayaran sekaligus tentara bayaran yang berperang atas nama keluarga Einzbern. Cara berpikirnya dingin dan terukur, sangat berbeda dari bayangan ksatria pada umumnya.",
                "Di sisinya ada Saber, Servant yang menjadi andalannya. Hubungan keduanya diuji oleh perbedaan cara pandang tentang apa yang pantas dilakukan dalam sebuah pertempuran.",
              ],
              [
                "Keluarganya ikut terlibat dalam kisah ini. Irisviel von Einzbern adalah istrinya, dan mereka memiliki seorang putri bernama Illya. Ikatan itu memberi sisi manusiawi di tengah perang yang kejam.",
                "Berhadapan dengan Kiritsugu, antara lain, ada Kirei Kotomine, seorang pendeta yang menjadi lawan utamanya. Pertarungan di antara mereka bukan hanya soal kekuatan, tetapi juga soal pandangan hidup.",
              ],
            ],
          },
        ],
      },
    },
    "book-016": {
      original: {
        chapters: [
          {
            title: "An Apothecary Behind the Palace Walls",
            heading: "Maomao",
            pages: [
              [
                "Maomao grew up close to her father, an apothecary, and from him she learned to recognize herbs, poisons, and how the human body works. That knowledge became part of her from a young age, long before she imagined living somewhere grand.",
                "But fate took her in another direction. She was sold and put to work in the emperor's palace, an environment full of rules, rivalry, and secrets that must not be learned carelessly.",
              ],
              [
                "There, Maomao chooses to be careful. She does not seek the spotlight and prefers to work quietly as an ordinary maid. Even so, her curiosity about anything to do with medicine and poison is hard to suppress.",
                "This attitude becomes the seed of everything that happens afterward, because the skill she keeps so tightly hidden turns out to be far too useful to conceal forever.",
              ],
            ],
          },
          {
            title: "Puzzles Within the Royal Court",
            heading: "Jinshi and the world of the palace",
            pages: [
              [
                "Quietly, Maomao begins to solve the various mysteries that arise around her. With her medical knowledge, she can read signs that others overlook and help those in need without saying much.",
                "Her deeds do not always escape notice. Someone influential in the palace begins to realize how sharp she is.",
              ],
              [
                "That person is Jinshi, a eunuch of considerable standing. His attention to Maomao gradually draws her into the problems faced by the royal court.",
                "The story is set in an imaginary land inspired by Tang dynasty China, so the customs and palace life feel familiar while still keeping a distance from actual history.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Apoteker di Balik Tembok Istana",
            heading: "Maomao",
            pages: [
              [
                "Maomao tumbuh di dekat ayahnya, seorang apoteker, dan dari sanalah ia belajar mengenali ramuan, racun, dan cara kerja tubuh manusia. Pengetahuan itu menjadi bagian dari dirinya sejak muda, jauh sebelum ia membayangkan hidup di tempat yang megah.",
                "Namun nasib membawanya ke arah lain. Ia dijual dan dipekerjakan di istana kaisar, sebuah lingkungan yang penuh aturan, persaingan, dan rahasia yang tidak boleh sembarang diketahui.",
              ],
              [
                "Di sana Maomao memilih bersikap hati-hati. Ia tidak mencari sorotan dan lebih suka bekerja tenang sebagai pelayan biasa. Meski begitu, rasa ingin tahunya terhadap hal-hal yang berkaitan dengan obat dan racun sulit ia padamkan.",
                "Sikap ini menjadi benih bagi segala hal yang terjadi kemudian, karena kemampuan yang ia simpan rapat-rapat ternyata terlalu berguna untuk disembunyikan selamanya.",
              ],
            ],
          },
          {
            title: "Teka-Teki di Lingkungan Kerajaan",
            heading: "Jinshi dan dunia istana",
            pages: [
              [
                "Diam-diam, Maomao mulai memecahkan berbagai misteri yang muncul di sekitarnya. Dengan bekal ilmu pengobatan, ia mampu membaca tanda-tanda yang luput dari orang lain dan menolong mereka yang membutuhkan tanpa banyak bicara.",
                "Perbuatannya tidak selamanya luput dari pengamatan. Seseorang yang berpengaruh di istana mulai menyadari ketajamannya.",
              ],
              [
                "Orang itu adalah Jinshi, seorang kasim dengan kedudukan penting. Perhatiannya pada Maomao membuat gadis itu perlahan dilibatkan dalam persoalan-persoalan yang dihadapi pihak kerajaan.",
                "Latar ceritanya adalah negeri rekaan yang terinspirasi Tiongkok zaman Dinasti Tang, sehingga adat dan kehidupan istana terasa akrab sekaligus tetap berjarak dari sejarah yang sebenarnya.",
              ],
            ],
          },
        ],
      },
    },
    "book-017": {
      original: {
        chapters: [
          {
            title: "The Seat Next to Alisa",
            heading: "One classroom, two students",
            pages: [
              [
                "At a private high school in Japan, there is one seat at the center of this story. It is where Alisa Kujou sits, a student known for being serious and not easy to approach. Her classmates admire her from a distance, because her manner makes people hesitant to greet her first.",
                "Beside her sits Masachika Kuze, a student who seems to prefer sleeping over following the lesson. From the outside, the two look like opposite poles that happen to have been placed close together. Yet it is precisely from the closeness of those desks that the story unfolds, and their relationship slowly changes from that of mere seatmates.",
              ],
              [
                "Alisa has a rather unusual habit. When her feelings are tangled, she occasionally whispers in Russian, as if it were a safe place to say what she does not dare say openly. She is sure no one around her can understand.",
                "She is wrong. Masachika secretly understands Russian, and he keeps it to himself. Every soft murmur beside him reaches his ears clearly. He pretends not to hear anything, while privately he begins to wonder what it all means for the two of them.",
              ],
            ],
          },
          {
            title: "A Secret Half Spoken",
            heading: "The circle around them",
            pages: [
              [
                "The story does not revolve around only two people. There is Maria Kujou, who is related to Alisa, as well as Yuki Suou, Ayano Kimishima, and several other students who add color to school life. Each brings a view of their own about the two students who seem so different.",
                "School life here is filled with familiar everyday things, from chatter in class to student activities. In the middle of it all, comedy arises from the gap between what Alisa says and what she actually feels, while only one person can catch both sides.",
              ],
              [
                "This light novel began as two short stories the author posted online in 2020, then grew into a series published in book form from 2021 with illustrations by Momoco. The printed version differs quite a bit from the original short stories.",
                "Over time the series has kept adding volumes and has reached readers beyond Japan, including through translated editions. For new readers, the first volume is enough as an entry point: get to know the two main characters, learn to read their small signals, and wait to see when the secret is finally revealed.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Bangku di Sebelah Alisa",
            heading: "Sebuah kelas, dua murid",
            pages: [
              [
                "Di sebuah sekolah menengah swasta di Jepang, ada satu bangku yang jadi pusat cerita ini. Di sanalah Alisa Kujou duduk, murid yang dikenal serius dan tidak mudah didekati. Teman-teman sekelas mengaguminya dari jauh, sebab sikapnya membuat orang segan untuk menyapa lebih dulu.",
                "Di sampingnya duduk Masachika Kuze, murid yang tampak lebih suka tidur daripada mengikuti pelajaran. Dari luar, keduanya seperti dua kutub yang kebetulan ditempatkan berdekatan. Namun justru dari kedekatan bangku itulah kisah ini bergulir, dan hubungan mereka pelan-pelan berubah dari sekadar teman sebangku.",
              ],
              [
                "Kebiasaan Alisa cukup unik. Ketika perasaannya sedang campur aduk, ia sesekali berbisik dalam bahasa Rusia, seolah itu tempat aman untuk mengucapkan hal yang tak berani ia katakan terang-terangan. Ia yakin tak ada orang di sekitarnya yang paham.",
                "Keyakinan itu keliru. Masachika diam-diam mengerti bahasa Rusia, dan ia menyimpannya sendiri. Setiap gumaman pelan di sebelahnya sampai ke telinganya dengan jelas. Ia berpura-pura tak mendengar apa pun, sementara dalam hati ia mulai bertanya-tanya apa arti semua itu bagi mereka berdua.",
              ],
            ],
          },
          {
            title: "Rahasia yang Setengah Terucap",
            heading: "Lingkaran di sekitar mereka",
            pages: [
              [
                "Cerita ini tidak hanya berputar pada dua orang. Ada Maria Kujou yang punya kaitan keluarga dengan Alisa, juga Yuki Suou, Ayano Kimishima, dan beberapa murid lain yang ikut mewarnai kehidupan sekolah. Masing-masing membawa sudut pandang sendiri tentang dua murid yang tampak berbeda itu.",
                "Kehidupan sekolah di sini diisi hal-hal sehari-hari yang akrab, dari obrolan di kelas sampai kegiatan murid. Di tengahnya, komedi muncul dari jarak antara apa yang Alisa ucapkan dan apa yang sebenarnya ia rasakan, sementara hanya satu orang yang bisa menangkap kedua sisinya.",
              ],
              [
                "Novel ringan ini bermula dari dua cerita pendek yang diunggah pengarangnya secara daring pada 2020, lalu dikembangkan menjadi seri yang terbit dalam bentuk buku mulai 2021 dengan ilustrasi Momoco. Versi cetaknya cukup berbeda dari cerita pendek awalnya.",
                "Seiring waktu, seri ini terus bertambah jilid dan menjangkau pembaca di luar Jepang, termasuk lewat edisi terjemahan. Bagi pembaca baru, jilid pertama cukup sebagai pintu masuk: kenalan dengan dua tokoh utamanya, belajar membaca isyarat kecil mereka, dan menunggu kapan rahasia itu akhirnya terungkap.",
              ],
            ],
          },
        ],
      },
    },
    "book-018": {
      original: {
        chapters: [
          {
            title: "アインクラッドへの扉",
            heading: "待ち望まれたゲーム",
            pages: [
              [
                "『ソードアート・オンライン』は、世界初のVRMMORPGとして紹介された。プレイヤーが画面を眺めるのではなく、異世界に直接入り込めるゲームである。プレイできる枠はわずか一万人に限られており、入れた者は誰もが特別な幸運を得たように感じていた。",
                "その幸運な一人が、発売初日から参加したゲーマーのキリトだ。彼は他のプレイヤーと同じように、待ち受ける新しい世界への好奇心でいっぱいだった。このゲームが余暇の時間よりはるかに多くのものを要求することになるとは、まだ誰も想像していなかった。",
              ],
              [
                "ゲームの舞台は、百の階層からなる巨大な城、アインクラッドである。各階層はそれぞれ独立した領域で、一つずつ攻略していかなければならず、プレイヤーは剣を主な武器として上へ上へと進んでいく。",
                "シリーズのタイトルもそれを指している。仮想世界における剣の技、という意味だ。序盤の雰囲気は普通の冒険そのもので、探索や修行、他のプレイヤーとの出会いの喜びに満ちていた。思いもよらないことがすべてを変えてしまうまでは。",
              ],
            ],
          },
          {
            title: "出口はどこにもない",
            heading: "帰るための百階層",
            pages: [
              [
                "変化が訪れたのは、プレイヤーたちが自分たちはゲームから出られないと気づいたときだった。あるはずのボタンはもう機能せず、続いて伝えられた知らせはさらに悪いものだった。ゲームの中で負ければ、現実世界でも命を失うというのである。",
                "遊びは命懸けの賭けに変わった。閉じ込められた数千人のうち、もう誰も楽しみのために遊んではいない。全員が同じ選択を迫られる。生き延びるか、仲間を助けるか、あるいはゲームを最後までクリアしようとするかである。",
              ],
              [
                "帰るための唯一の道は、アインクラッドの百階層すべてを攻略することだ。この条件によって、キリトや他のプレイヤーたちは長く危険な旅の一部となる。階層を一つ攻略するたびに、現実世界へ一歩近づくのだ。",
                "この第一巻は、その後数十巻にわたって続くシリーズへの導入として位置づけられている。読者は、この世界のルールや緊張感、そして物語の冒頭から主な視点人物となるキリトを知ることになる。",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Gerbang Menuju Aincrad",
            heading: "Permainan yang dinantikan",
            pages: [
              [
                "Sword Art Online diperkenalkan sebagai MMORPG realitas virtual pertama, permainan yang membuat pemain masuk langsung ke dunia lain dan bukan sekadar menatap layar. Slot untuk bermain dibatasi hanya 10.000 orang, sehingga siapa pun yang berhasil masuk merasa mendapat keistimewaan.",
                "Salah satu yang beruntung adalah Kirito, seorang gamer yang ikut dalam peluncuran itu. Ia datang seperti pemain lain, penuh rasa ingin tahu pada dunia baru yang menunggu. Belum ada yang membayangkan bahwa permainan ini akan menuntut jauh lebih banyak daripada waktu luang.",
              ],
              [
                "Dunia permainan tersebut berbentuk istana raksasa bernama Aincrad, yang tersusun dari seratus lantai. Setiap lantai adalah wilayah tersendiri yang harus ditaklukkan satu per satu, dan para pemain bergerak naik dengan senjata pedang sebagai andalan.",
                "Judul seri ini sendiri merujuk pada hal itu: seni bermain pedang di dunia virtual. Di tahap awal, suasananya masih seperti petualangan biasa, lengkap dengan kegembiraan menjelajah, berlatih, dan mengenal sesama pemain sebelum sesuatu yang tak terduga mengubah segalanya.",
              ],
            ],
          },
          {
            title: "Tak Ada Jalan Keluar",
            heading: "Seratus lantai untuk pulang",
            pages: [
              [
                "Perubahan itu datang ketika para pemain menyadari bahwa mereka tidak dapat keluar dari permainan. Tombol yang semestinya ada tak lagi berfungsi, dan kabar yang menyusul jauh lebih buruk: kalah di dalam game berarti kehilangan nyawa di dunia nyata.",
                "Hiburan berubah menjadi taruhan hidup. Dari ribuan orang yang terjebak, tak seorang pun lagi bermain demi kesenangan. Semua dihadapkan pada pilihan yang sama, yaitu bertahan, membantu sesama, atau mencoba menyelesaikan permainan sampai selesai.",
              ],
              [
                "Satu-satunya jalan pulang adalah menaklukkan seluruh seratus lantai Aincrad. Syarat itu menjadikan Kirito dan pemain lain sebagai bagian dari perjalanan panjang yang berbahaya, di mana tiap lantai yang ditaklukkan berarti satu langkah lebih dekat ke dunia nyata.",
                "Volume pertama ini berfungsi sebagai pengantar bagi seri yang kemudian terus berlanjut hingga puluhan volume. Pembaca diajak mengenal aturan dunianya, ketegangannya, dan sosok Kirito, tokoh yang menjadi sudut pandang utama cerita sejak awal.",
              ],
            ],
          },
        ],
      },
    },
    "book-019": {
      original: {
        chapters: [
          {
            title: "A Developer's Responsibility",
            heading: "From journeyman to master",
            pages: [
              [
                "The book's companion subtitle, From Journeyman to Master, shows its viewpoint: becoming a good programmer is a long journey, and most of it is traveled through everyday habits. The authors start from direct experience in the field, not from theory far removed from real work.",
                "One of its opening ideas concerns personal responsibility. Developers are invited to see their careers and their work as their own business, not merely their boss's or the project's. From that attitude come other habits, such as continuing to learn and daring to admit the limits of one's knowledge.",
              ],
              [
                "The book is arranged as short, self-contained sections. Readers need not read in order; a section can be opened when it is needed, complete with anecdotes, examples, and analogies that make abstract ideas feel close to day-to-day work.",
                "One problem it discusses is software rot, the tendency of code to slowly deteriorate when it is not cared for. Related to it is the danger of duplicating knowledge, when the same thing is scattered in many places so that every change demands fixes everywhere.",
              ],
            ],
          },
          {
            title: "Code That Survives Change",
            heading: "Small habits, long-term impact",
            pages: [
              [
                "Software almost always changes after it is written. That is why the book emphasizes code that is flexible, easy to adapt, and reusable. The goal is not beauty alone but making sure future changes do not become an ever-growing burden.",
                "Readers are also warned against programming by coincidence, that is, writing code that happens to work without truly understanding it. Such a habit is fragile. A clear understanding of what happens behind the code is the foundation for finding and fixing problems.",
              ],
              [
                "Other topics include contracts, assertions, and exceptions, which are ways of stating what is expected of a part of a program and how to react when that expectation is not met. Here, small acts of care help prevent bigger mistakes.",
                "The book also touches on gathering requirements, testing and automation, and building a pragmatic team. Its message is consistent: software quality grows from a series of good habits practiced continually, not from a single favorite technique.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Tanggung Jawab Seorang Pengembang",
            heading: "Dari tukang menuju ahli",
            pages: [
              [
                "Judul pendamping buku ini, dari pemagang menuju ahli, menunjukkan sudut pandangnya: menjadi pemrogram yang baik adalah perjalanan panjang, dan sebagian besar dijalani lewat kebiasaan sehari-hari. Penulisnya berangkat dari pengalaman langsung di lapangan, bukan dari teori yang jauh dari pekerjaan nyata.",
                "Salah satu gagasan awalnya menyangkut tanggung jawab pribadi. Pengembang diajak memandang karier dan hasil kerjanya sebagai urusannya sendiri, bukan hanya urusan atasan atau proyek. Dari sikap itu lahir kebiasaan lain, seperti mau belajar terus dan berani mengakui batas pengetahuan.",
              ],
              [
                "Buku ini ditata sebagai bagian-bagian pendek yang berdiri sendiri. Pembaca tak harus membaca berurutan; satu bagian bisa dibuka ketika dibutuhkan, lengkap dengan anekdot, contoh, dan analogi yang membuat gagasan abstrak terasa dekat dengan pekerjaan sehari-hari.",
                "Salah satu persoalan yang dibahas adalah software rot, yakni kecenderungan kode memburuk perlahan bila tidak dirawat. Berkaitan dengan itu ada pula bahaya duplikasi pengetahuan, ketika hal yang sama tersebar di banyak tempat sehingga setiap perubahan menuntut perbaikan di mana-mana.",
              ],
            ],
          },
          {
            title: "Kode yang Tahan Perubahan",
            heading: "Kebiasaan kecil, dampak panjang",
            pages: [
              [
                "Perangkat lunak hampir selalu berubah setelah ditulis. Karena itu buku ini menekankan kode yang fleksibel, mudah disesuaikan, dan bisa dipakai ulang. Tujuannya bukan keindahan semata, melainkan menjaga agar perubahan di kemudian hari tidak menjadi beban yang terus membesar.",
                "Pembaca juga diingatkan agar tidak memprogram berdasarkan kebetulan, yaitu menulis kode yang kebetulan berjalan tanpa benar-benar dipahami. Kebiasaan semacam itu rapuh. Pemahaman yang jelas atas apa yang terjadi di balik kode menjadi bekal untuk mencari dan memperbaiki masalah.",
              ],
              [
                "Topik lain yang dibahas ialah kontrak, assertion, dan exception, yakni cara menyatakan apa yang diharapkan dari sebuah bagian program dan bagaimana bereaksi ketika harapan itu tak terpenuhi. Di sini ketelitian kecil membantu mencegah kesalahan yang lebih besar.",
                "Selain itu, buku ini menyinggung penangkapan kebutuhan, pengujian dan otomasi, hingga cara membangun tim yang pragmatis. Pesannya konsisten: kualitas perangkat lunak tumbuh dari rangkaian kebiasaan baik yang dilakukan terus-menerus, bukan dari satu teknik andalan.",
              ],
            ],
          },
        ],
      },
    },
    "book-020": {
      original: {
        chapters: [
          {
            title: "From Clean Code to Clean Architecture",
            heading: "Stepping up to a higher level",
            pages: [
              [
                "Robert C. Martin was first known for books on how to write code and how to behave as a professional programmer. Clean Architecture carries that line of thought to a broader level: how an entire application is organized, not just its code line by line.",
                "The basic question is simple but important: how should a system be shaped so that it stays understandable and changeable over time? The author invites readers to see architecture as a set of decisions that affect teamwork, maintenance cost, and the lifespan of software.",
              ],
              [
                "The book introduces the core principles of architecture and design as a foundation. These principles are meant to apply across languages and technologies, so readers are not tied to one framework or one style of development.",
                "From that foundation, the discussion moves on to high-level structures for various kinds of applications. Readers are invited to compare ways of arranging the parts of a system and to see how each choice carries consequences for later development.",
              ],
            ],
          },
          {
            title: "The Role of the Architect and the Failure of Design",
            heading: "Learning from what works and what fails",
            pages: [
              [
                "Besides technique, the book discusses the role of the software architect. The architect is portrayed not as someone who merely decides on diagrams but as part of the working process, making sure design decisions support development goals and can be carried out by the team.",
                "Readers are also invited to understand the practices of professional designers: how they think, weigh options, and maintain quality over time. This emphasis on discipline is in line with the message of the author's earlier books.",
              ],
              [
                "Another important section discusses how design can fail. Understanding patterns of failure helps readers recognize warning signs early, before a system becomes hard to change and every small fix feels expensive.",
                "As a result, the book suits developers who want to move from writing features to thinking about the shape of the whole system. It serves as a general map that can be opened again whenever a project reaches a stage of major decisions.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Dari Kode Bersih ke Arsitektur Bersih",
            heading: "Melangkah ke tingkat yang lebih tinggi",
            pages: [
              [
                "Robert C. Martin lebih dulu dikenal lewat buku-buku tentang cara menulis kode dan bersikap sebagai pemrogram profesional. Clean Architecture melanjutkan garis pemikiran itu ke tingkat yang lebih luas, yakni bagaimana seluruh aplikasi disusun, bukan hanya baris demi baris kodenya.",
                "Pertanyaan dasarnya sederhana namun penting: bagaimana sebuah sistem dibentuk agar tetap bisa dipahami dan diubah seiring waktu? Penulis mengajak pembaca melihat arsitektur sebagai keputusan yang memengaruhi kerja tim, biaya perawatan, dan umur perangkat lunak.",
              ],
              [
                "Buku ini memperkenalkan prinsip inti arsitektur dan desain sebagai fondasi. Prinsip-prinsip tersebut dimaksudkan berlaku lintas bahasa dan teknologi, sehingga pembaca tidak terikat pada satu kerangka kerja atau satu gaya pengembangan tertentu.",
                "Dari fondasi itu, pembahasan bergerak ke struktur tingkat tinggi untuk berbagai jenis aplikasi. Pembaca diajak membandingkan cara menata bagian-bagian sistem dan melihat bagaimana tiap pilihan membawa konsekuensi bagi pengembangan selanjutnya.",
              ],
            ],
          },
          {
            title: "Peran Arsitek dan Kegagalan Desain",
            heading: "Belajar dari yang berhasil dan yang gagal",
            pages: [
              [
                "Selain teknik, buku ini membicarakan peran arsitek perangkat lunak. Arsitek digambarkan bukan sekadar penentu diagram, melainkan bagian dari proses kerja yang memastikan keputusan desain mendukung tujuan pengembangan dan dapat dijalankan oleh tim.",
                "Pembaca juga diajak memahami praktik para perancang profesional: bagaimana mereka berpikir, menimbang pilihan, dan menjaga kualitas dari waktu ke waktu. Tekanan pada kedisiplinan ini sejalan dengan pesan buku-buku sebelumnya dari penulis yang sama.",
              ],
              [
                "Bagian penting lain membahas bagaimana desain bisa gagal. Memahami pola kegagalan membantu pembaca mengenali tanda bahaya lebih awal, sebelum sebuah sistem menjadi sulit diubah dan setiap perbaikan kecil terasa mahal.",
                "Dengan begitu, buku ini cocok dibaca oleh pengembang yang ingin beranjak dari menulis fitur menuju memikirkan bentuk keseluruhan sistem. Ia berperan sebagai peta umum yang bisa dibuka kembali setiap kali proyek memasuki tahap keputusan besar.",
              ],
            ],
          },
        ],
      },
    },
    "book-021": {
      original: {
        chapters: [
          {
            title: "The Desert Planet Arrakis",
            heading: "A suspicious assignment",
            pages: [
              [
                "Far in the future, humanity lives under an order resembling interstellar feudalism. Noble Houses hold planets as their domains, and above them sits an Emperor. Old powers and court intrigue decide the fate of entire worlds.",
                "Within that order, Arrakis holds an irreplaceable position. This harsh desert planet is the only source of melange, the precious substance commonly called spice. Whoever controls Arrakis holds something that many parties fight over.",
              ],
              [
                "House Atreides is given the task of governing the planet. On the surface, it looks like a great honor. Yet many signs suggest that the assignment was deliberately designed by the Emperor and rival houses as a trap.",
                "The family is led by Duke Leto. With him are his young son, Paul, and Lady Jessica, Paul's mother, who comes from the Bene Gesserit sisterhood. Around them are loyal people such as Thufir Hawat the Mentat and the fighters Gurney Halleck and Duncan Idaho.",
              ],
            ],
          },
          {
            title: "Three Books, One Struggle",
            heading: "Houses, religion, and sand",
            pages: [
              [
                "Opposite House Atreides stands House Harkonnen, with Baron Vladimir Harkonnen and Feyd-Rautha among its figures. The tension between these two houses is one of the story's axes, and Arrakis becomes the stage where they meet.",
                "The Fremen, the people of the desert, also play an important role. Chani and Stilgar are two among them. Encountering the Fremen way of life leads the newcomers to see Arrakis not merely as a source of wealth but as an environment that demands understanding and respect.",
              ],
              [
                "The novel is arranged in three parts: Dune, Muad'Dib, and The Prophet. Each chapter opens with an excerpt from the fictional writings of Princess Irulan, which gives a historical frame and an additional viewpoint on the events about to be read.",
                "Its threads cover politics, religion, ecology, and human feeling. That is why Dune is often read both as an adventure story and as a reflection on power and humanity's relationship with its environment, without needing to stop at a single interpretation.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Planet Gurun Arrakis",
            heading: "Penugasan yang mencurigakan",
            pages: [
              [
                "Jauh di masa depan, umat manusia hidup dalam tatanan yang mirip feodalisme antarbintang. Wangsa-wangsa bangsawan memegang planet sebagai wilayah kekuasaan, dan di atas mereka duduk seorang Kaisar. Kekuatan lama dan intrik istana menentukan nasib seluruh dunia.",
                "Di tengah tatanan itu, Arrakis menempati posisi yang tak tergantikan. Planet gurun yang keras ini adalah satu-satunya sumber melange, zat berharga yang biasa disebut spice. Siapa pun yang mengendalikan Arrakis, berarti memegang sesuatu yang diperebutkan banyak pihak.",
              ],
              [
                "Keluarga Atreides menerima tugas memerintah planet tersebut. Di permukaan, itu tampak seperti kehormatan besar. Namun banyak tanda menunjukkan bahwa penugasan ini sengaja dirancang oleh Kaisar dan para rival sebagai jebakan.",
                "Keluarga itu dipimpin Duke Leto. Bersamanya ada putranya yang masih muda, Paul, dan Lady Jessica, ibu Paul yang berasal dari persaudaraan Bene Gesserit. Di sekitar mereka ada orang-orang setia, seperti Thufir Hawat sang Mentat serta pendekar Gurney Halleck dan Duncan Idaho.",
              ],
            ],
          },
          {
            title: "Tiga Buku, Satu Pertarungan",
            heading: "Wangsa, agama, dan pasir",
            pages: [
              [
                "Di seberang keluarga Atreides berdiri Wangsa Harkonnen, dengan Baron Vladimir Harkonnen dan Feyd-Rautha di antara tokohnya. Ketegangan antara dua wangsa ini menjadi salah satu poros cerita, dan Arrakis menjadi panggung pertemuan mereka.",
                "Bangsa Fremen, penghuni gurun, ikut memegang peranan penting. Chani dan Stilgar adalah dua di antara mereka. Perjumpaan dengan cara hidup Fremen membuat para pendatang melihat Arrakis bukan sekadar sumber kekayaan, tetapi juga lingkungan yang menuntut pemahaman dan penghormatan.",
              ],
              [
                "Novel ini disusun dalam tiga bagian: Dune, Muad'dib, dan The Prophet. Setiap bab dibuka dengan kutipan dari tulisan fiktif Putri Irulan, yang memberi bingkai sejarah dan sudut pandang tambahan pada peristiwa yang akan dibaca.",
                "Benang-benang ceritanya mencakup politik, agama, ekologi, dan perasaan manusia. Karena itulah Dune sering dibaca sebagai kisah petualangan sekaligus renungan tentang kekuasaan dan hubungan manusia dengan lingkungannya, tanpa harus berhenti pada satu tafsir saja.",
              ],
            ],
          },
        ],
      },
    },
    "book-022": {
      original: {
        chapters: [
          {
            title: "A Morning for Gregor Samsa",
            heading: "A body no longer familiar",
            pages: [
              [
                "Gregor Samsa is a traveling salesman who lives through his days with a demanding job and a tight routine. One morning he wakes up to find that he has been transformed into a monstrous insect-like creature. Kafka opens the story right from that point, with no explanation of cause and effect.",
                "What makes the story feel so strange is the way Gregor responds. He does not dwell on the shock but keeps worrying about the familiar things in his life, especially his job and obligations. This odd calm becomes a hallmark of the tone of Kafka's writing.",
              ],
              [
                "The new body makes even the simplest things difficult, from getting out of bed to opening the bedroom door. The arrival of the chief clerk from his office adds pressure, since Gregor should already have left for work.",
                "From here it becomes clear that the problem is not only about physical change. Gregor's value in the eyes of those around him is closely tied to his role as the breadwinner, and the change in him begins to shake the way they see him.",
              ],
            ],
          },
          {
            title: "The Family Behind the Door",
            heading: "A household that must adapt",
            pages: [
              [
                "The Samsa family depends on Gregor's income. His father, mother, and sister, Grete, must now face a new reality under the same roof. Their reactions are not uniform, and each shows a side that was not visible before.",
                "Grete takes on the role of caring for Gregor. From that vantage point, the novella follows how relationships within the home shift slowly, as care, weariness, and the burdens of daily life compete for space.",
              ],
              [
                "Beyond the immediate family, several supporting characters appear, such as the housemaid who is not afraid of Gregor and the three lodgers who are told nothing. They add layers to the atmosphere of an increasingly cramped household.",
                "Readers and critics have interpreted the work from many directions: alienation, the burden of family, a working life that shackles, and even the struggle of the artist in society. The story remains open to interpretation, and reading it yourself is the best way to choose a viewpoint.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Pagi Hari bagi Gregor Samsa",
            heading: "Tubuh yang tak lagi dikenal",
            pages: [
              [
                "Gregor Samsa adalah salesman keliling yang menjalani hari-hari dengan pekerjaan yang menuntut dan rutinitas yang rapat. Suatu pagi ia terbangun dan mendapati dirinya telah berubah menjadi makhluk serangga yang mengerikan. Kafka langsung membuka kisahnya dari titik itu, tanpa penjelasan sebab-akibat.",
                "Yang membuat cerita ini terasa janggal adalah cara Gregor menanggapinya. Ia tidak larut dalam keterkejutan, melainkan terus mencemaskan hal-hal yang akrab dalam hidupnya, terutama pekerjaan dan kewajiban. Ketenangan yang aneh ini menjadi ciri khas nada tulisan Kafka.",
              ],
              [
                "Tubuh baru itu menyulitkan hal-hal paling sederhana, dari bangkit dari tempat tidur hingga membuka pintu kamar. Kehadiran kepala juru tulis dari kantornya menambah tekanan, sebab Gregor semestinya sudah berangkat kerja.",
                "Dari sini tampak bahwa persoalannya tidak hanya soal perubahan fisik. Nilai Gregor di mata orang-orang sekitarnya terkait erat dengan perannya sebagai pencari nafkah, dan perubahan pada dirinya mulai mengguncang cara mereka memandangnya.",
              ],
            ],
          },
          {
            title: "Keluarga di Balik Pintu",
            heading: "Rumah yang harus menyesuaikan diri",
            pages: [
              [
                "Keluarga Samsa bergantung pada penghasilan Gregor. Ayah, ibu, dan adiknya, Grete, kini harus menghadapi kenyataan baru di bawah atap yang sama. Reaksi mereka tak seragam, dan masing-masing menunjukkan sisi yang sebelumnya tidak terlihat.",
                "Grete mengambil peran sebagai orang yang merawat Gregor. Dari sudut itu, novela ini mengikuti bagaimana hubungan di dalam rumah bergeser perlahan, ketika kepedulian, rasa lelah, dan beban hidup sehari-hari saling berebut tempat.",
              ],
              [
                "Selain keluarga inti, muncul pula beberapa tokoh pendukung, seperti perempuan pembantu rumah yang tak gentar pada Gregor dan tiga penyewa kamar yang tidak diberi tahu apa pun. Mereka menambah lapisan pada suasana rumah yang kian sempit.",
                "Para pembaca dan kritikus menafsirkan karya ini dari banyak arah: keterasingan, beban keluarga, kehidupan kerja yang membelenggu, hingga pergulatan seniman di tengah masyarakat. Cerita ini tetap terbuka bagi tafsir, dan membacanya sendiri adalah cara terbaik untuk memilih sudut pandang.",
              ],
            ],
          },
        ],
      },
    },
    "book-023": {
      original: {
        chapters: [
          {
            title: "Three Notebooks",
            heading: "How the story reaches the reader",
            pages: [
              [
                "The novel is not opened by its protagonist himself. An unnamed narrator first writes a preface, then hands over the contents of three notebooks belonging to a man named Oba Yozo. The narrator received the notebooks from a mutual acquaintance, roughly ten years after they were written.",
                "With this arrangement, readers are invited to open something that feels private, almost like peeking into someone else's drawer. The first notebook traces Yozo's childhood, while the next two move through his teenage years until he is in his late twenties. All of it is written in the first person.",
              ],
              [
                "Since childhood, Yozo has felt that he does not understand what other people are thinking. Not knowing how he is supposed to behave, he takes the path that feels safest to him: becoming a clown. He jokes, pretends to be cheerful, and makes people laugh so that no one guesses the fear he truly hides.",
                "The mask works reasonably well, but the price is high. The more smoothly he pretends, the farther he feels from the people around him. In this opening part, readers begin to meet the novel's hallmark: a sense of estrangement growing in the middle of a crowd.",
              ],
            ],
          },
          {
            title: "The Mask Caught Out",
            heading: "Youth, Tokyo, and a winding path in life",
            pages: [
              [
                "During his school years, one person sees through Yozo's act: his classmate Takeichi. Instead of keeping away, Yozo draws closer to him so that his secret stays safe. It is Takeichi who shows him a painting by Van Gogh and predicts that one day Yozo will become a great painter.",
                "From here painting becomes an important part of his life. But the talent does not immediately give him anything to hold on to. When he moves to Tokyo, Yozo lives aimlessly: drinking heavily, mingling in the dark corners of the city, and attending meetings of a communist group without ever being truly committed to its ideas.",
              ],
              [
                "Yozo's later life is marked by fragile relationships with several women, a friendship with an artist named Horiki that drags him into bad habits, and a marriage to Yoshiko, who hopes he will stop drinking. He works for a time as a cartoonist, but his old problems always return.",
                "The novel addresses heavy themes such as alienation, addiction, and depression honestly, without offering easy answers. Readers who feel these themes are too close to home should not keep them to themselves and should talk with a professional or someone they trust.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Tiga Buku Catatan",
            heading: "Cara cerita ini sampai kepada pembaca",
            pages: [
              [
                "Novel ini tidak dibuka oleh tokohnya sendiri. Seorang narator tanpa nama lebih dulu menulis kata pengantar, lalu menyerahkan isi tiga buku catatan milik seorang lelaki bernama Oba Yozo. Narator itu menerima catatan tersebut dari seorang kenalan bersama, sekitar sepuluh tahun setelah catatan itu ditulis.",
                "Dengan susunan seperti ini, pembaca diajak membuka sesuatu yang terasa pribadi, hampir seperti mengintip laci orang lain. Catatan pertama menelusuri masa kecil Yozo, sedangkan dua catatan berikutnya bergerak melewati masa remaja hingga ia berusia akhir dua puluhan. Semuanya ditulis dengan suara orang pertama.",
              ],
              [
                "Sejak kecil, Yozo merasa tidak memahami apa yang dipikirkan orang lain. Ia tak tahu bagaimana seharusnya bersikap, sehingga ia mengambil jalan yang paling aman baginya: menjadi badut. Ia melucu, berpura-pura riang, dan membuat orang tertawa agar tak seorang pun menebak ketakutan yang sebenarnya ia simpan.",
                "Topeng itu bekerja cukup baik, tetapi harganya mahal. Semakin lancar ia berpura-pura, semakin jauh ia merasa dari orang-orang di sekitarnya. Di bagian awal inilah pembaca mulai mengenal ciri khas novel ini, yaitu rasa asing yang tumbuh di tengah keramaian.",
              ],
            ],
          },
          {
            title: "Topeng yang Tertangkap Basah",
            heading: "Remaja, Tokyo, dan jalan hidup yang berliku",
            pages: [
              [
                "Pada masa sekolah, ada satu orang yang melihat menembus sandiwara Yozo, yaitu teman sekelasnya, Takeichi. Alih-alih menjauh, Yozo justru mendekatinya agar rahasianya tetap aman. Takeichi pula yang menunjukkan sebuah lukisan Van Gogh kepadanya dan meramalkan bahwa suatu hari Yozo akan menjadi pelukis besar.",
                "Dari sini melukis menjadi bagian penting dalam hidupnya. Namun bakat itu tidak serta-merta memberinya pegangan. Ketika pindah ke Tokyo, Yozo menjalani hari-hari yang tak tentu arah: banyak minum, bergaul di sudut-sudut kota yang gelap, dan menghadiri pertemuan kelompok komunis tanpa benar-benar terikat pada gagasannya.",
              ],
              [
                "Hidup Yozo selanjutnya diwarnai hubungan yang rapuh dengan sejumlah perempuan, pertemanan dengan seniman bernama Horiki yang menyeretnya ke kebiasaan buruk, dan pernikahan dengan Yoshiko yang berharap ia berhenti minum. Ia sempat bekerja sebagai pembuat kartun, tetapi masalah lamanya selalu kembali.",
                "Novel ini membahas tema berat seperti keterasingan, kecanduan, dan depresi dengan jujur, tanpa menawarkan jawaban mudah. Pembaca yang merasa tema-tema itu terlalu dekat dengan dirinya sebaiknya tidak memendamnya sendirian dan berbicara dengan tenaga profesional atau orang yang dipercaya.",
              ],
            ],
          },
        ],
      },
    },
    "book-024": {
      original: {
        chapters: [
          {
            title: "A Suffocating City",
            heading: "Saint Petersburg and a cornered student",
            pages: [
              [
                "The Saint Petersburg of the 1860s in this novel is not a grand city. Its streets are crowded and stifling, its rented rooms cramped, and its taverns full of people wrestling with poverty. Dostoevsky makes the city a mirror of the characters' inner states, so that the outer atmosphere and inner turmoil connect with each other.",
                "In the middle of that city lives Rodion Raskolnikov, a former law student with no money. He is intelligent and aware of his intelligence, sometimes to the point of arrogance, yet he can also be moved by the suffering of others. These two opposing sides make him hard to predict.",
              ],
              [
                "Raskolnikov does not walk alone. There is Razumikhin, his loyal old friend, and Dunya, his strong-willed sister who works as a private tutor. Dunya is engaged to Pyotr Luzhin, a wealthy lawyer who thinks more of his own interests.",
                "From the edges of the city comes Sonya Marmeladova as well, a gentle and devout young woman whose family has been pushed by poverty until she is forced onto a bitter path in life. The meeting of these characters prepares a web of relationships that will keep pressing on the protagonist's conscience.",
              ],
            ],
          },
          {
            title: "Ideas, Conscience, and an Investigator",
            heading: "How the novel is built and what is at stake",
            pages: [
              [
                "The novel is arranged in six parts and an epilogue. Many readers sense a mirror-like balance within it: the first half centers more on the pride of the protagonist's reasoning, while the second half centers on the restlessness and humility that slowly grow.",
                "The narration proceeds from a third-person point of view, yet it stays so close to the characters' minds that it feels like a stream of consciousness. Readers are invited to follow their doubts, suspicions, and inner debates minute by minute.",
              ],
              [
                "The big question that drives the story is whether a person regarded as extraordinary has the right to step over moral boundaries for a goal he believes in. Dostoevsky tests such a rationalist idea not through speeches but through its effects on a person.",
                "On the other side stands Porfiry Petrovich, an investigator who pursues a suspect not with violence but with patient psychological pressure. What takes center stage is not punishment from outside but the inner war, guilt, and the possibility of spiritual renewal through suffering and compassion.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Kota yang Menyesakkan",
            heading: "Saint Petersburg dan seorang mahasiswa yang terhimpit",
            pages: [
              [
                "Saint Petersburg pada 1860-an dalam novel ini bukan kota yang megah. Jalan-jalannya ramai dan pengap, kamar-kamar sewanya sempit, dan kedai-kedainya penuh orang yang bergulat dengan kemiskinan. Dostoevsky menjadikan kota itu cermin bagi keadaan batin tokoh-tokohnya, sehingga suasana luar dan gejolak dalam saling menyambung.",
                "Di tengah kota itulah hidup Rodion Raskolnikov, bekas mahasiswa hukum yang tak punya uang. Ia cerdas dan sadar akan kecerdasannya, kadang sampai angkuh, tetapi ia juga bisa tersentuh oleh penderitaan orang lain. Dua sisi yang bertolak belakang inilah yang membuatnya sulit ditebak.",
              ],
              [
                "Raskolnikov tidak berjalan sendirian. Ada Razumikhin, sahabat lamanya yang setia, serta Dunya, adiknya yang berkemauan keras dan bekerja sebagai guru privat. Dunya bertunangan dengan Pyotr Luzhin, pengacara berduit yang lebih memikirkan kepentingannya sendiri.",
                "Dari pinggiran kota muncul pula Sonya Marmeladova, perempuan muda yang lembut dan taat beragama, yang keluarganya terdesak kemiskinan hingga ia terpaksa menempuh jalan hidup yang pahit. Pertemuan para tokoh ini menyiapkan jaringan hubungan yang akan terus menekan batin sang tokoh utama.",
              ],
            ],
          },
          {
            title: "Gagasan, Hati Nurani, dan Seorang Penyidik",
            heading: "Cara novel ini disusun dan apa yang dipertaruhkan",
            pages: [
              [
                "Novel ini disusun dalam enam bagian dan sebuah epilog. Banyak pembaca merasakan keseimbangan seperti cermin di dalamnya: paruh pertama lebih berpusat pada kesombongan nalar sang tokoh, sedangkan paruh kedua pada kegelisahan dan kerendahan hati yang pelan-pelan tumbuh.",
                "Narasinya berjalan dalam sudut pandang orang ketiga, tetapi begitu dekat dengan pikiran para tokoh sehingga terasa seperti arus kesadaran. Pembaca diajak mengikuti keraguan, kecurigaan, dan perdebatan batin mereka dari menit ke menit.",
              ],
              [
                "Pertanyaan besar yang menggerakkan cerita adalah apakah orang yang dianggap luar biasa berhak melangkahi batas moral demi tujuan yang ia yakini. Dostoevsky menguji gagasan rasionalis semacam itu bukan lewat pidato, melainkan lewat akibatnya pada diri seseorang.",
                "Di sisi lain berdiri Porfiry Petrovich, penyidik yang tidak memburu tersangka dengan kekerasan, melainkan dengan tekanan psikologis yang sabar. Yang menjadi pusat perhatian bukanlah hukuman dari luar, melainkan perang batin, rasa bersalah, dan kemungkinan pembaruan rohani lewat penderitaan dan belas kasih.",
              ],
            ],
          },
        ],
      },
    },
    "book-025": {
      chapters: [
        {
          title: "Apa Itu Teknologi Informasi",
          heading: "Gambaran umum subjek",
          pages: [
            [
              "Teknologi informasi adalah istilah luas untuk perangkat dan cara kerja yang dipakai untuk mengolah, menyimpan, mengirim, dan menampilkan data. Komputer, jaringan, dan perangkat lunak adalah unsur yang paling sering dibicarakan, tetapi cakupannya juga menyentuh kebiasaan kita sehari-hari saat mencari, mencatat, dan berbagi keterangan.",
              "Buku-buku pengenalan di bidang ini umumnya dimulai dari pertanyaan sederhana: apa bedanya data dan informasi, dan mengapa informasi yang tertata baik begitu berharga bagi sekolah, kantor, maupun usaha kecil. Pemahaman dasar ini menjadi pijakan sebelum membahas alat dan teknik yang lebih rinci.",
            ],
            [
              "Sebuah sistem teknologi informasi biasanya dipahami lewat beberapa komponennya: perangkat keras, perangkat lunak, data, jaringan, dan orang yang menggunakannya. Tanpa pengguna yang paham tujuannya, perangkat secanggih apa pun hanya menjadi benda yang menganggur.",
              "Karena itu, pengantar yang baik tidak hanya mengenalkan istilah, tetapi juga membantu pembaca melihat bagaimana setiap komponen saling bergantung, mulai dari data yang diketik, diproses, disimpan, hingga dibaca kembali dalam bentuk laporan atau tampilan layar.",
            ],
          ],
        },
        {
          title: "Teknologi dalam Kehidupan Sehari-hari",
          heading: "Dari ruang kerja sampai genggaman tangan",
          pages: [
            [
              "Teknologi informasi hadir dalam banyak hal yang tampak biasa, seperti pesan singkat, pembayaran nontunai, dan pencatatan stok di toko. Perubahan ini memangkas pekerjaan manual yang berulang, tetapi juga menuntut kebiasaan baru dalam merapikan dan menjaga data.",
              "Bagi pemula, bagian paling membantu biasanya adalah contoh nyata yang dekat dengan pekerjaan mereka. Dari situ, istilah teknis yang semula terasa asing perlahan mendapat makna dan tidak lagi sekadar daftar yang harus dihafal.",
            ],
            [
              "Seiring meluasnya penggunaan teknologi, muncul pula pertanyaan tentang keamanan data, etika memakai informasi, dan kesiapan keterampilan. Topik semacam ini lazim dibahas dalam pengantar teknologi informasi agar pembaca tidak hanya bisa memakai alat, tetapi juga memakainya dengan bijak.",
              "Dengan bekal pemahaman dasar, pembaca dapat melanjutkan ke bidang yang lebih khusus, misalnya pemrograman, basis data, atau jaringan, sesuai kebutuhan belajar maupun pekerjaannya.",
            ],
          ],
        },
      ],
    },
    "book-026": {
      original: {
        chapters: [
          {
            title: "From the Beagle to the Writing Desk",
            heading: "How the idea took shape",
            pages: [
              [
                "In 1831 Charles Darwin boarded HMS Beagle as a naturalist. During the long voyage he recorded fossils in South America and observed how kinds of living things are distributed, including the birds of the Galapagos Islands. These observations slowly shook the assumption that each species was created separately and never changes.",
                "After returning from the voyage, Darwin read Malthus's work on population growth, and in 1838 he began to formulate the idea of natural selection. He wrote a sketch in 1842 and a longer essay in 1844, but kept them to himself for years while continuing to gather evidence.",
              ],
              [
                "Things changed in June 1858, when Darwin received a paper from Alfred Russel Wallace, who was working in the Malay Archipelago. Its content described a mechanism very similar to his own idea. By arrangement of Lyell and Hooker, the two papers were read together at the Linnean Society on 1 July 1858.",
                "That push led Darwin to prepare an abstract, which then grew into this book. The publisher John Murray agreed to publish it in March 1859, and the first edition of 1,250 copies sold out before it could be widely distributed.",
              ],
            ],
          },
          {
            title: "Natural Selection, Step by Step",
            heading: "The substance of the argument and the reception it met",
            pages: [
              [
                "Darwin begins with something familiar: breeders who select pigeons for mating until varieties that differ greatly in form appear. From that analogy he steps into the wild. Living things produce more offspring than can survive, resources are limited, individuals differ from one another, and some of those differences are inherited.",
                "Individuals better suited to their environment tend to survive and reproduce more. Over time, small differences accumulate and can form new species. He pictures the relationships among living things as branching from common ancestors.",
              ],
              [
                "In the following chapters Darwin responds to objections to his own theory, such as the absence of transitional forms, complex organs like the eye, and the instinct of ants that enslave other ants. He then weighs the geological record, extinction, and life on islands, as well as classification and embryology, as clues to common origin.",
                "The early reception was often harsh, and few reviewers truly understood his theory. Thomas Henry Huxley stepped forward to defend it. The book went through six editions during Darwin's lifetime, and the debate over the origin of humans, which was only touched on briefly, continued long afterward.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Dari Kapal Beagle ke Meja Tulis",
            heading: "Bagaimana gagasan itu terbentuk",
            pages: [
              [
                "Pada 1831 Charles Darwin naik ke kapal HMS Beagle sebagai naturalis. Dalam pelayaran panjang itu ia mencatat fosil di Amerika Selatan dan memperhatikan bagaimana jenis-jenis makhluk hidup tersebar, termasuk burung-burung di Kepulauan Galapagos. Pengamatan itu perlahan menggoyahkan anggapan bahwa tiap spesies tercipta terpisah dan tak berubah.",
                "Sepulang dari pelayaran, Darwin membaca karya Malthus tentang pertumbuhan penduduk, dan pada 1838 ia mulai merumuskan gagasan seleksi alam. Ia menulis sketsa pada 1842 dan esai yang lebih panjang pada 1844, tetapi menyimpannya bertahun-tahun sambil terus mengumpulkan bukti.",
              ],
              [
                "Keadaan berubah pada Juni 1858, ketika Darwin menerima makalah dari Alfred Russel Wallace yang bekerja di kepulauan Maluku. Isinya menggambarkan mekanisme yang sangat mirip dengan gagasannya. Atas pengaturan Lyell dan Hooker, kedua tulisan dibacakan bersama di Linnean Society pada 1 Juli 1858.",
                "Dorongan itu membuat Darwin menyusun ringkasan yang kemudian tumbuh menjadi buku ini. Penerbit John Murray menyetujui penerbitannya pada Maret 1859, dan edisi pertama yang berjumlah 1.250 eksemplar ludes sebelum sempat beredar luas.",
              ],
            ],
          },
          {
            title: "Seleksi Alam Langkah demi Langkah",
            heading: "Isi argumen dan sambutan terhadapnya",
            pages: [
              [
                "Darwin memulai dari hal yang akrab: para peternak yang memilih merpati untuk dikawinkan hingga muncul ragam bentuk yang berbeda jauh. Dari analogi itu ia melangkah ke alam liar. Makhluk hidup menghasilkan keturunan lebih banyak daripada yang bisa bertahan, sumber daya terbatas, individu saling berbeda, dan sebagian perbedaan itu diwariskan.",
                "Individu yang lebih cocok dengan lingkungannya cenderung bertahan dan berkembang biak lebih banyak. Seiring waktu, perbedaan kecil menumpuk dan dapat membentuk spesies baru. Ia membayangkan hubungan antarmakhluk hidup sebagai percabangan dari leluhur yang sama.",
              ],
              [
                "Dalam bab-bab berikutnya Darwin menanggapi keberatan terhadap teorinya sendiri, seperti ketiadaan bentuk peralihan, organ rumit semacam mata, dan naluri semut yang memperbudak semut lain. Ia lalu menimbang catatan geologi, kepunahan, dan kehidupan di pulau-pulau, serta klasifikasi dan embriologi sebagai petunjuk asal usul bersama.",
                "Sambutan awal sering keras, dan tak banyak pengulas yang benar-benar memahami teorinya. Thomas Henry Huxley tampil membela. Buku ini terbit enam kali semasa hidup Darwin, dan perdebatan tentang asal usul manusia, yang hanya disinggung sekilas, berlanjut jauh sesudahnya.",
              ],
            ],
          },
        ],
      },
    },
    "book-027": {
      original: {
        chapters: [
          {
            title: "An Umbrella on a Rainy Day",
            heading: "Two neighbors in the same apartment building",
            pages: [
              [
                "Amane Fujimiya is a quiet, somewhat reserved high school student. He lives alone in an apartment, so he handles the daily household chores himself. His life runs calmly, almost without surprises, and he does not seem to mind.",
                "In the unit next door lives Mahiru Shiina, a girl said to be the most beautiful at school. In her classmates' eyes she is nearly out of reach. To Amane, she is only a neighbor he has never really spoken to.",
              ],
              [
                "Everything changes one rainy day, when Amane lends his umbrella to Mahiru. That small act leaves an impression, and before long Mahiru comes by to offer help with taking care of things at Amane's home.",
                "The offer changes both of their routines. From two people separated only by a wall, they begin to share time, conversation, and habits, in small steps that are awkward yet warm.",
              ],
            ],
          },
          {
            title: "A Closeness That Grows Slowly",
            heading: "School, friends, and a new rhythm",
            pages: [
              [
                "The novel is classified as romantic comedy and slice of life, so its story emphasizes everyday life more than big events. The setting revolves around school and two adjoining apartments, where light conversations and trivial happenings slowly shape a relationship.",
                "Because it develops slowly, the change in the two characters' attitudes shows in small things: the way they respond to each other, the attention that begins to appear, and habits that quietly change.",
              ],
              [
                "Around them are friends who color the atmosphere, among them Itsuki Akasawa, Chitose Shirakawa, Yuta Kadowaki, and Ayaka Kido. Their presence gives Amane and Mahiru other people to talk with, as well as fresh perspectives on themselves.",
                "The story began as a web novel on the site Shosetsuka ni Naro, then was published as a light novel under the GA Bunko imprint. The main series totals 13 volumes, supplemented by several short-story volumes.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Payung di Hari Hujan",
            heading: "Dua tetangga di apartemen yang sama",
            pages: [
              [
                "Amane Fujimiya adalah siswa SMA yang pendiam dan cenderung tertutup. Ia tinggal seorang diri di apartemen, sehingga urusan rumah tangga sehari-hari ia jalani sendiri. Hidupnya berjalan tenang, nyaris tanpa kejutan, dan ia sepertinya tidak keberatan dengan itu.",
                "Di unit sebelahnya tinggal Mahiru Shiina, gadis yang disebut paling cantik di sekolah. Di mata teman-temannya ia sosok yang nyaris tak terjangkau. Bagi Amane, ia hanyalah tetangga yang belum pernah benar-benar ia ajak bicara.",
              ],
              [
                "Semua berubah pada suatu hari hujan, ketika Amane meminjamkan payungnya kepada Mahiru. Tindakan kecil itu ternyata meninggalkan kesan, dan tak lama kemudian Mahiru datang menawarkan bantuan untuk mengurus keperluan di rumah Amane.",
                "Tawaran itu mengubah rutinitas keduanya. Dari dua orang yang hanya bersebelahan dinding, mereka mulai berbagi waktu, obrolan, dan kebiasaan, dengan langkah-langkah kecil yang canggung namun hangat.",
              ],
            ],
          },
          {
            title: "Kedekatan yang Tumbuh Perlahan",
            heading: "Sekolah, teman, dan ritme baru",
            pages: [
              [
                "Novel ini digolongkan sebagai komedi romantis dan slice of life, sehingga ceritanya lebih menekankan keseharian ketimbang peristiwa besar. Latarnya berputar di sekolah dan dua apartemen yang bersebelahan, tempat percakapan ringan dan kejadian sepele perlahan membentuk hubungan.",
                "Karena berkembang pelan, perubahan sikap kedua tokoh terasa dari hal-hal kecil: cara menanggapi satu sama lain, perhatian yang mulai muncul, dan kebiasaan yang diam-diam berubah.",
              ],
              [
                "Di sekitar mereka ada teman-teman yang mewarnai suasana, di antaranya Itsuki Akasawa, Chitose Shirakawa, Yuta Kadowaki, dan Ayaka Kido. Kehadiran mereka memberi Amane dan Mahiru lawan bicara lain, juga sudut pandang baru tentang diri mereka sendiri.",
                "Cerita ini bermula sebagai web novel di situs Shosetsuka ni Naro, lalu terbit sebagai light novel di bawah label GA Bunko. Seri utamanya berjumlah 13 volume, dilengkapi beberapa volume cerita pendek.",
              ],
            ],
          },
        ],
      },
    },
    "book-028": {
      original: {
        chapters: [
          {
            title: "Toyohashi and a Quiet Student",
            heading: "Introducing the setting",
            pages: [
              [
                "Toyohashi, a city in Aichi Prefecture, is the stage for this entire story. A high school stands there, and its characters go through days that seem entirely ordinary: the morning bell, the crowded cafeteria, and conversations squeezed between lessons.",
                "In the middle of that atmosphere is Kazuhiko Nukumizu, a first-year student who prefers observing to getting involved. He is not the center of attention, and he apparently has no intention of becoming anyone in his class.",
              ],
              [
                "The novel is written by Takibi Amamori and illustrated by Imigimuru. It was first published in July 2021 through Shogakukan's Gagaga Bunko, and has since continued as a long series with nine main volumes and two short-story collections.",
                "Its Japanese title, Make Heroine ga Oosugiru!, is often shortened by fans to Makeine. The word make means to lose, and that is indeed the axis of the story: about female characters whose love goes unreturned.",
              ],
            ],
          },
          {
            title: "The Girl Who Was Turned Down",
            heading: "The start of a friendship",
            pages: [
              [
                "The turning point comes when Nukumizu witnesses Anna Yanami, a classmate liked by many, being rejected by her own childhood friend. The incident is brief, but it is enough for Nukumizu to give her a label in his mind: a losing heroine.",
                "From that event, the distance between the observer and the observed begins to narrow. Nukumizu finds himself close to Anna, although at first he only wanted to be a spectator.",
              ],
              [
                "Anna turns out not to be the only one. The story introduces several other girls such as Lemon Yakishio, Chika Komari, and Koto Tsukinoki, each with her own feelings and a love life that does not go as hoped.",
                "For that reason the story feels like a romantic comedy turned inside out. Its focus is not on who ends up together but on those who are left behind, and the way they keep hanging out and laughing together at school.",
              ],
              [
                "The series has also been adapted into a manga illustrated by Itachi and an anime produced by A-1 Pictures that aired in 2024. Its English edition is published by Seven Seas Entertainment in North America.",
                "For readers new to it, the first volume stands on its own as an entry point: an introduction to Nukumizu, to Anna, and to the question of what happens to those who lose in matters of the heart.",
              ],
            ],
          },
        ],
      },
      id: {
        chapters: [
          {
            title: "Kota Toyohashi dan Seorang Siswa Pendiam",
            heading: "Pengantar latar",
            pages: [
              [
                "Toyohashi, sebuah kota di Prefektur Aichi, menjadi panggung seluruh cerita ini. Di sanalah sebuah SMA berdiri dan para tokohnya menjalani hari-hari yang tampak biasa saja: bel masuk, kerumunan kantin, dan percakapan di sela pelajaran.",
                "Di tengah suasana itu ada Kazuhiko Nukumizu, siswa kelas satu yang lebih suka mengamati daripada ikut campur. Ia bukan pusat perhatian, dan agaknya ia memang tidak berniat menjadi siapa-siapa di kelasnya.",
              ],
              [
                "Novel ini ditulis Takibi Amamori dan dilengkapi gambar karya Imigimuru. Pertama terbit pada Juli 2021 lewat Gagaga Bunko milik Shogakukan, dan sejak itu berlanjut menjadi seri panjang dengan sembilan jilid utama serta dua kumpulan cerita pendek.",
                "Judul Jepangnya, Make Hiroin ga Ōsugiru!, sering dipendekkan penggemar menjadi Makeine. Kata make berarti kalah, dan memang itulah poros kisahnya: tentang tokoh perempuan yang cintanya tidak berbalas.",
              ],
            ],
          },
          {
            title: "Gadis yang Ditolak",
            heading: "Awal sebuah pertemanan",
            pages: [
              [
                "Titik balik datang ketika Nukumizu menyaksikan Anna Yanami, teman sekelas yang disukai banyak orang, ditolak oleh sahabat masa kecilnya sendiri. Kejadian itu singkat, tetapi cukup untuk membuat Nukumizu memberinya julukan dalam hati: seorang heroine yang kalah.",
                "Dari peristiwa tersebut, jarak antara pengamat dan yang diamati mulai menyempit. Nukumizu mendapati dirinya berada di dekat Anna, padahal semula ia hanya ingin menjadi penonton.",
              ],
              [
                "Anna ternyata bukan satu-satunya. Cerita memperkenalkan sejumlah gadis lain seperti Lemon Yakishio, Chika Komari, dan Koto Tsukinoki, yang masing-masing punya perasaan sendiri dan nasib asmara yang tidak berjalan sesuai harapan.",
                "Karena itu kisahnya terasa seperti komedi romantis yang dibalik arahnya. Fokusnya bukan pada siapa yang akhirnya berpasangan, melainkan pada mereka yang tertinggal, dan cara mereka tetap bergaul serta tertawa bersama di sekolah.",
              ],
              [
                "Seri ini juga diadaptasi menjadi manga bergambar Itachi serta anime produksi A-1 Pictures yang tayang pada 2024. Edisi bahasa Inggrisnya diterbitkan Seven Seas Entertainment di Amerika Utara.",
                "Bagi pembaca yang baru mengenalnya, jilid pertama cukup berdiri sendiri sebagai pintu masuk: perkenalan dengan Nukumizu, dengan Anna, dan dengan pertanyaan tentang apa yang terjadi pada mereka yang kalah dalam urusan hati.",
              ],
            ],
          },
        ],
      },
    },
    "book-029": {
      chapters: [
        {
          title: "Denah yang Tidak Masuk Akal",
          heading: "Awal penyelidikan",
          pages: [
            [
              "Cerita bermula dari selembar denah. Seorang penulis yang biasa menggarap kisah-kisah okultisme menerimanya dari seorang teman, dan pada pandangan pertama gambar itu tidak tampak istimewa: sebuah rumah dengan kamar, lorong, dan pintu seperti rumah mana pun.",
              "Namun makin lama ia menatapnya, makin banyak yang terasa janggal. Ada bagian yang seolah tidak punya tujuan, ada ruang yang letaknya sulit dijelaskan. Rasa penasaran itulah yang membawanya mulai mencari tahu.",
            ],
            [
              "Sebagai orang yang tidak paham soal bangunan, ia meminta bantuan Kurihara, seorang arsitek. Kurihara membaca denah dengan cara berbeda: bukan sebagai gambar, melainkan sebagai perhitungan tentang bagaimana orang hidup, bergerak, dan berpapasan di dalamnya.",
              "Dari sudut pandang itu, keganjilan rumah tersebut tidak lagi bisa dianggap kebetulan. Setiap pilihan tata ruang menimbulkan pertanyaan baru, dan keduanya sepakat bahwa jawabannya harus dicari lebih dalam.",
            ],
          ],
        },
        {
          title: "Ruang-Ruang yang Mengganggu",
          heading: "Hal-hal yang tampak di atas kertas",
          pages: [
            [
              "Di antara temuan awal mereka ada sebuah ruangan tanpa jendela. Bagi arsitek, ruang semacam itu mungkin saja ada, tetapi letaknya di rumah ini membuat orang bertanya untuk apa ia dibuat dan siapa yang diuntungkan oleh keberadaannya.",
              "Ada pula lorong tersembunyi dan susunan kamar yang tidak logis. Kepingan-kepingan itu belum membentuk gambaran utuh, tetapi cukup untuk membuat suasana pelan-pelan berubah dari rasa ingin tahu menjadi rasa tidak nyaman.",
            ],
            [
              "Manga ini digarap Kyō Ayano, yang menulis cerita sekaligus menggambarnya, dengan dasar novel Strange Houses karya Uketsu. Serialnya mulai tampil di majalah Comic Howl pada Januari 2023 dan dikumpulkan dalam volume oleh Ichijinsha.",
              "Daya tariknya terletak pada cara cerita memperlakukan ruang sebagai petunjuk. Pembaca diajak mengamati denah, menimbang, lalu menebak, sambil mengikuti sang penulis dan Kurihara menuju temuan yang mengusik.",
            ],
          ],
        },
      ],
    },
    "book-030": {
      chapters: [
        {
          title: "Seorang Pemimpi di Petersburg",
          heading: "Narator dan kotanya",
          pages: [
            [
              "Saint Petersburg dalam cerita ini adalah kota yang dikenal betul oleh tokohnya, meski ia nyaris tidak mengenal siapa pun di dalamnya. Sang narator masih muda, tidak disebut namanya, dan tinggal di apartemen kecil. Teman serumahnya hanyalah Matryona, pembantunya yang sudah tua.",
              "Hari-harinya sepi, dan dari kesepian itu tumbuh kebiasaan merenung serta membayangkan banyak hal. Ia berjalan menyusuri kota seakan mencari sesuatu yang belum ia ketahui namanya.",
            ],
            [
              "Dostoevsky menerbitkan karya ini pada 1848 di majalah sastra Otechestvennye Zapiski, dalam bahasa Rusia dengan judul Белые ночи. Cerita dituturkan dari sudut pandang orang pertama, sehingga pembaca mengikuti pikiran si narator langsung dari dalam.",
              "Gaya tutur itu membuat setiap pengamatan terasa pribadi, kadang malu-malu, kadang meluap. Kita tidak diberi tahu banyak tentang masa lalunya; yang tampak jelas adalah kerinduannya pada seseorang untuk diajak bicara.",
            ],
          ],
        },
        {
          title: "Empat Malam dan Satu Pagi",
          heading: "Pertemuan dengan Nastenka",
          pages: [
            [
              "Pada suatu malam, ia berjumpa dengan Nastenka, seorang perempuan muda yang tampak sedang bersedih. Pertemuan singkat itu menjadi awal dari serangkaian percakapan, dan keduanya sepakat untuk bertemu lagi pada malam-malam berikutnya.",
              "Susunan ceritanya mengikuti kesepakatan itu: Malam Pertama, Malam Kedua, lalu satu bagian khusus berjudul Kisah Nastenka, disusul Malam Ketiga, Malam Keempat, dan ditutup dengan Pagi.",
            ],
            [
              "Di bagian tengah, Nastenka menceritakan hidupnya sendiri. Ia tinggal bersama neneknya yang ketat, dan pernah ada seorang penyewa kamar yang kemudian pergi ke Moskow sambil berjanji akan kembali. Sejak itu Nastenka menunggu.",
              "Sementara ia bercerita, si narator mendengarkan dengan perasaan yang makin sulit ia sembunyikan. Bagaimana pertemuan malam demi malam itu berakhir, sebaiknya dibaca langsung dalam karyanya.",
            ],
            [
              "Novel pendek ini terus hidup di luar halaman bukunya. Luchino Visconti mengangkatnya ke layar sebagai Le notti bianche pada 1957, dan Robert Bresson membuat Four Nights of a Dreamer pada 1971.",
              "Adaptasi lain datang dari Rusia, Iran, India, hingga Amerika Serikat, termasuk Saawariya karya Sanjay Leela Bhansali pada 2007. Banyaknya versi itu menunjukkan betapa luas daya tarik kisah dua orang yang bertemu di malam-malam putih sebuah kota.",
            ],
          ],
        },
      ],
    },
    "book-031": {
      chapters: [
        {
          title: "Islam sebagai Satu Sistem",
          heading: "Gambaran umum buku",
          pages: [
            [
              "Al-Islam karya Said Hawwa memperkenalkan agama ini bukan sebagai kumpulan topik terpisah, melainkan sebagai suatu sistem yang saling berkaitan. Dalam keterangan penerbitnya, sistem itu digambarkan bersifat universal dan menyeluruh, atau dalam istilah yang dipakai, syamil.",
              "Pendekatan tersebut menjadi benang merah pembahasan. Pembaca diajak melihat bagaimana keyakinan, ibadah, dan perilaku sehari-hari dipandang penulis sebagai satu kesatuan, bukan bagian-bagian yang berdiri sendiri.",
            ],
            [
              "Menurut deskripsi yang tersedia, cakupan buku ini luas: akidah, ibadah, akhlak, lalu kehidupan sosial, politik, ekonomi, militer, pendidikan, dan hukum. Setiap bidang dipaparkan dari sudut pandang penulis tentang bagaimana ajaran Islam mengaturnya.",
              "Perlu dicatat bahwa uraian ini mencerminkan pandangan penulis dan penerbitnya. Pembaca yang ingin membandingkan dengan pendekatan lain tentu bebas membaca karya-karya berbeda sebagai pembanding.",
            ],
          ],
        },
        {
          title: "Bagian dari Sebuah Trilogi",
          heading: "Tempat buku dalam rangkaian",
          pages: [
            [
              "Buku ini bukan berdiri sendirian. Ia merupakan bagian ketiga dari trilogi yang disebut ushuluts tsalatsah, sehingga pembahasannya sering dibaca sebagai lanjutan dari dua buku sebelumnya dalam rangkaian yang sama.",
              "Said Hawwa menyusunnya sebagai pegangan untuk memahami garis besar ajaran, dengan fokus pada gambaran keseluruhan dibanding pembahasan rinci atas satu persoalan tertentu.",
            ],
            [
              "Edisi baru yang terbit pada Januari 2018 ini diterbitkan Gema Insani dan memuat 704 halaman. Ketebalan itu mencerminkan jangkauan topiknya yang lebar, dari urusan keyakinan pribadi hingga tata kehidupan bermasyarakat.",
              "Bagi pembaca umum, buku seperti ini bisa dibaca bertahap, bab demi bab, sambil mencatat bagian yang ingin didalami lebih jauh bersama guru atau sumber rujukan lain yang dipercaya.",
            ],
          ],
        },
      ],
    },
  };

  /* ---- Pembantu (jangan diubah) ----
     L.readerBook(id, variant) → { pages: [{ no, chapter, chapterNo, heading, first, paras }], chapters: [{ no, title, page }], total }
       atau null bila belum ada isi. `variant` = 'original' (bawaan) | 'id'. Bila terjemahan diminta tetapi belum ada,
       yang dikembalikan adalah versi asli (tidak pernah kosong/rusak).
     L.readerLangInfo(id, language) → { multi, hasTranslation, originalLabel, code } untuk pemilih "Bahasa Bacaan".
     L.readerLangCode(language) → kode bahasa HTML (id, en, ja, ...) untuk atribut lang pada teks bacaan. */
  const isIndo = (lang) => !lang || /^indonesia/i.test(String(lang).trim());
  const CODES = {
    indonesia: "id",
    inggris: "en",
    jepang: "ja",
    rusia: "ru",
    jerman: "de",
    prancis: "fr",
    arab: "ar",
    mandarin: "zh",
    korea: "ko",
    belanda: "nl",
    spanyol: "es",
  };
  L.readerLangCode = (language) =>
    CODES[
      String(language || "indonesia")
        .trim()
        .toLowerCase()
    ] || "id";

  const chaptersOf = (entry, variant) => {
    if (!entry) return null;
    if (Array.isArray(entry.chapters))
      return entry.chapters; /* bentuk satu versi */
    const pick = variant === "id" ? entry.id : entry.original;
    const fb =
      entry.original ||
      entry.id; /* cadangan bila versi yang diminta belum ada */
    const src =
      pick && Array.isArray(pick.chapters) && pick.chapters.length ? pick : fb;
    return src && Array.isArray(src.chapters) ? src.chapters : null;
  };

  const cache = {};
  L.readerBook = function (bookId, variant) {
    const v = variant === "id" ? "id" : "original";
    const key = bookId + "|" + v;
    if (cache[key] !== undefined) return cache[key];
    const chs = chaptersOf(L.READER_CONTENT[bookId], v);
    if (!chs || !chs.length) return (cache[key] = null);
    const pages = [];
    const chapters = [];
    chs.forEach((ch, ci) => {
      (ch.pages || []).forEach((paras, pi) => {
        pages.push({
          no: pages.length + 1,
          chapter: ch.title,
          chapterNo: ci + 1,
          heading: pi === 0 ? ch.heading || "" : "",
          first: pi === 0,
          paras: paras.slice(),
        });
        if (pi === 0)
          chapters.push({ no: ci + 1, title: ch.title, page: pages.length });
      });
    });
    return (cache[key] = pages.length
      ? { pages, chapters, total: pages.length }
      : null);
  };

  L.readerLangInfo = function (bookId, language) {
    const e = L.READER_CONTENT[bookId];
    const multi = !isIndo(language) && !!e;
    const t =
      e && e.id && Array.isArray(e.id.chapters) && e.id.chapters.length > 0;
    return {
      multi,
      hasTranslation: !!t,
      originalLabel: language || "Indonesia",
      code: L.readerLangCode(language),
    };
  };

  L.readerTotal = (bookId) => {
    const r = L.readerBook(bookId);
    return r ? r.total : 0;
  };
})(window.LAIBO);
