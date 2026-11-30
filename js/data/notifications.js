/* DATA AWAL — notifikasi, tiket bantuan, dan log aktivitas */
(function (L) {
  const HR = (h) => new Date(L.u.now() + h * 3600000).toISOString();
  const D = (n, h) => L.u.daysFromNow(n, h);

  L.buildNotifications = function (S) {
    const ME = L.idOf["M. Satria Firjatullah"];
    const bt = (id) => (S.books.find((b) => b.id === id) || {}).title;
    const mine = (st, bid) =>
      S.transactions.find(
        (t) =>
          t.memberId === ME && t.status === st && (!bid || t.bookId === bid),
      );
    const pick = mine("Siap Diambil"),
      loan = mine("Sedang Dipinjam");
    const mk = (i, type, title, body, at, read, extra = {}) =>
      Object.assign(
        {
          id: "NTF-" + String(i).padStart(3, "0"),
          memberId: ME,
          type,
          title,
          body,
          createdAt: at,
          read,
          resolved: null,
        },
        extra,
      );
    /* Semua notifikasi anggota bawaan terjadi hari ini (akun dibuat 27 November 2026) */
    return [
      mk(
        1,
        "status",
        "Reservasi siap diambil",
        `“${bt("book-003")}” siap diambil di Cabang Pusat. Ambil sebelum ${L.u.fmtDate(pick && pick.pickupDeadline)} (jam layanan berlaku). Peminjaman baru tercatat setelah petugas menyerahkan buku.`,
        HR(-4),
        false,
        { href: "#/rak?tab=fisik" },
      ),
      mk(
        2,
        "status",
        "Peminjaman buku tercatat",
        `Peminjaman “${bt("book-006")}” sudah dicatat petugas. Jatuh tempo ${L.u.fmtDate(loan && loan.dueAt)}. Anda dapat mengajukan perpanjangan dari Rak Saya.`,
        HR(-2),
        false,
        { href: "#/rak?tab=fisik" },
      ),
      mk(
        3,
        "queue",
        "Posisi antrean diperbarui",
        `Posisi Anda untuk “${bt("book-002")}” (akses digital) kini 2. Anda akan diberi tahu saat lisensi tersedia.`,
        HR(-1),
        false,
        { href: "#/rak?tab=antrean" },
      ),
      mk(
        4,
        "status",
        "Reservasi menunggu persetujuan",
        `Reservasi “${bt("book-005")}” menunggu persetujuan petugas sebelum dikonfirmasi.`,
        HR(-3),
        true,
        { href: "#/rak?tab=fisik" },
      ),
      mk(
        5,
        "status",
        "Pinjaman digital aktif",
        `“${bt("book-001")}” aktif di Rak Digital. Anda dapat melanjutkan membaca kapan saja selama masa pinjam.`,
        HR(-5),
        true,
        { href: "#/rak?tab=digital" },
      ),
      mk(
        6,
        "info",
        "Jam layanan Cabang Timur",
        "Cabang Timur buka Senin–Jumat, pukul 08.00–17.00.",
        HR(-6),
        true,
        {},
      ),
      mk(
        7,
        "info",
        "Selamat datang di LAIBO",
        "Akun Anda sudah aktif. Telusuri koleksi, simpan buku ke wishlist, dan pinjam buku fisik maupun digital.",
        D(0, 0),
        true,
        {},
      ),
    ];
  };

  L.buildTickets = function () {
    const id = (n) => L.idOf[n];
    const M = (i, from, text, at, sim) => ({
      id: "MSG-" + i,
      from,
      text,
      at,
      sim: !!sim,
    });
    const t = (n, mid, subject, status, priority, msgs, at) => ({
      id: "T-" + n,
      memberId: mid,
      subject,
      status,
      priority,
      createdAt: at,
      updatedAt: msgs[msgs.length - 1].at,
      messages: msgs,
      unreadStaff: status === "Baru",
      unreadMember: false,
    });
    return [
      t(
        1001,
        id("M. Satria Firjatullah"),
        "Pertanyaan perpanjangan pinjaman",
        "Menunggu Balasan",
        "Normal",
        [
          M(
            1,
            "member",
            "Halo, apakah buku fisik yang baru saya pinjam bisa diperpanjang sebelum jatuh tempo?",
            HR(-2.5),
          ),
          M(
            2,
            "staff",
            "Halo! Perpanjangan dapat dilakukan dari Rak Saya selama belum terlambat dan tidak ada antrean pada judul tersebut (maksimal 1 kali). Apakah Anda ingin kami bantu memeriksanya?",
            HR(-1.5),
            true,
          ),
        ],
        HR(-2.5),
      ),
      t(
        1002,
        id("Sayyid Naufal A."),
        "Pertanyaan tentang denda keterlambatan",
        "Baru",
        "Tinggi",
        [
          M(
            3,
            "member",
            "Saya melihat ada catatan denda di akun saya. Bagaimana cara menyelesaikannya?",
            HR(-4),
          ),
        ],
        HR(-4),
      ),
      t(
        1003,
        id("Habiburrahman"),
        "Keberatan atas penangguhan akun",
        "Diproses",
        "Tinggi",
        [
          M(
            4,
            "member",
            "Akun saya ditangguhkan. Saya ingin mengajukan keberatan dan menjelaskan kondisi buku tersebut.",
            D(-2, 9),
          ),
          M(
            5,
            "staff",
            "Terima kasih. Permintaan Anda sudah kami teruskan ke Administrator untuk ditinjau. Mohon siapkan keterangan tambahan jika ada.",
            D(-1, 11),
            true,
          ),
        ],
        D(-2, 9),
      ),
      t(
        1004,
        id("Rizkip4byt"),
        "Buku digital tidak dapat dibuka di reader",
        "Baru",
        "Normal",
        [
          M(
            6,
            "member",
            "Reader menampilkan layar kosong saat saya membuka buku digital.",
            HR(-9),
          ),
        ],
        HR(-9),
      ),
      t(
        1005,
        id("Fahri Lekku"),
        "Cara reservasi buku rujukan",
        "Selesai",
        "Rendah",
        [
          M(
            7,
            "member",
            "Bagaimana cara memesan buku rujukan yang butuh persetujuan?",
            D(-5, 14),
          ),
          M(
            8,
            "staff",
            "Pilih “Reservasi Buku Fisik” pada halaman detail. Petugas akan menyetujui sebelum status berubah menjadi Siap Diambil.",
            D(-5, 15),
            true,
          ),
          M(9, "member", "Baik, terima kasih!", D(-5, 16)),
        ],
        D(-5, 14),
      ),
      t(
        1006,
        id("Afi Canessya"),
        "Mengubah data profil",
        "Menunggu Balasan",
        "Rendah",
        [
          M(
            10,
            "member",
            "Nama saya salah ketik di profil. Bisa dibetulkan?",
            D(-3, 9),
          ),
          M(
            11,
            "staff",
            "Bisa. Mohon konfirmasi ejaan yang benar melalui balasan ini.",
            D(-3, 10),
            true,
          ),
        ],
        D(-3, 9),
      ),
    ];
  };

  L.buildActivity = function (S) {
    const a = (i, at, actor, action, target) => ({
      id: "LOG-" + String(i).padStart(4, "0"),
      at,
      actor,
      action,
      target,
    });
    const tx = (mid, bid, st) =>
      S.transactions.find(
        (t) =>
          t.memberId === L.idOf[mid] &&
          t.bookId === bid &&
          (!st || t.status === st),
      ) || {};
    const bt = (id) => (S.books.find((b) => b.id === id) || {}).title;
    const rep = S.copies.find((c) => c.status === "Dalam perbaikan") || {};
    const ME = "M. Satria Firjatullah";
    return [
      a(
        1,
        HR(-2),
        "Teddy Ihsan Wijaya",
        "Mencatat penyerahan buku",
        `${tx(ME, "book-006").id} · ${bt("book-006")}`,
      ),
      a(
        2,
        HR(-4),
        "Massagus Winata",
        "Menyiapkan reservasi untuk diambil",
        `${tx(ME, "book-003").id} · ${bt("book-003")}`,
      ),
      a(
        3,
        D(-3, 11),
        "Teddy Ihsan Wijaya",
        "Mencatat pengembalian",
        `${tx("Habiburrahman", "book-006").id} · ${bt("book-006")}`,
      ),
      a(
        4,
        D(-3, 9),
        "Gibran Raka Priambodo",
        "Menangguhkan akun",
        `${L.idOf["Habiburrahman"]} · Habiburrahman`,
      ),
      a(
        5,
        D(-4, 10),
        "Gibran Raka Priambodo",
        "Menonaktifkan akun",
        `${L.idOf["Arya Pake y"]} · Arya Pake y`,
      ),
      a(6, D(-5, 15), "Massagus Winata", "Membalas tiket bantuan", "T-1005"),
      a(
        7,
        D(-9, 10),
        "Massagus Winata",
        "Memeriksa eksemplar",
        `${rep.id} · Dalam perbaikan`,
      ),
      a(
        8,
        D(-11, 9),
        "Teddy Ihsan Wijaya",
        "Mencatat perolehan",
        "PRL-002 · Hibah 1 eksemplar",
      ),
      a(
        9,
        D(-14, 9),
        "Teddy Ihsan Wijaya",
        "Memperbarui data judul",
        `book-005 · ${bt("book-005")}`,
      ),
    ];
  };
})(window.LAIBO);
