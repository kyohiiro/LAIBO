/* DATA AWAL — transaksi, antrean, dan perolehan. Dibangun lewat pemegang eksemplar/lisensi agar angka ketersediaan konsisten. */
(function (L) {
  const D = (n, h) => L.u.daysFromNow(n, h);
  const HR = (h) => new Date(L.u.now() + h * 3600000).toISOString();
  const rnd = (i, k) => {
    const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };

  L.PHYS_ACTIVE = [
    "Menunggu Persetujuan",
    "Siap Diambil",
    "Sedang Dipinjam",
    "Terlambat",
  ];

  L.seedTransactions = function (S) {
    const tx = [];
    const queue = [];
    let n = 1000;
    const policy = L.DEFAULT_POLICY;
    const nid = () => "TRX-" + ++n;
    const book = (id) => S.books.find((b) => b.id === id);
    const hold = (bookId, branch) => {
      const c = S.copies.find(
        (x) =>
          x.bookId === bookId &&
          x.status === "Tersedia" &&
          (!branch || x.branch === branch),
      );
      if (!c)
        throw new Error("Seed: tidak ada salinan tersedia untuk " + bookId);
      return c;
    };
    const anyCopy = (bookId) =>
      S.copies.find((x) => x.bookId === bookId) || { id: null, branch: "PST" };

    /* Fisik aktif: memegang eksemplar */
    const phys = (mid, bid, status, o = {}) => {
      const c = hold(bid, o.branch);
      c.status = {
        "Menunggu Persetujuan": "Direservasi",
        "Siap Diambil": "Direservasi",
        "Sedang Dipinjam": "Sedang dipinjam",
        Terlambat: "Terlambat dikembalikan",
      }[status];
      tx.push(
        Object.assign(
          {
            id: nid(),
            kind: "physical",
            memberId: mid,
            bookId: bid,
            copyId: c.id,
            branch: c.branch,
            status,
            createdAt: D(-1),
            startAt: null,
            dueAt: null,
            pickupDeadline: null,
            returnedAt: null,
            renewals: 0,
            fine: 0,
            note: "",
            rejectReason: "",
          },
          o,
        ),
      );
    };
    /* Fisik riwayat: tidak memegang eksemplar */
    const physHist = (mid, bid, status, startDays, o = {}) => {
      const c = anyCopy(bid);
      const base = {
        id: nid(),
        kind: "physical",
        memberId: mid,
        bookId: bid,
        copyId: c.id,
        branch: c.branch,
        status,
        createdAt: D(startDays - 1),
        startAt: null,
        dueAt: null,
        pickupDeadline: null,
        returnedAt: null,
        renewals: 0,
        fine: 0,
        note: "",
        rejectReason: "",
      };
      if (status === "Selesai") {
        base.startAt = D(startDays);
        base.dueAt = D(startDays + policy.physicalLoanDays);
        base.returnedAt = D(startDays + 9 + Math.floor(rnd(n, 2) * 4));
      }
      tx.push(Object.assign(base, o));
    };
    const dig = (mid, bid, status, startDays, o = {}) => {
      const days = book(bid).digital.loanDays;
      const base = {
        id: nid(),
        kind: "digital",
        memberId: mid,
        bookId: bid,
        copyId: null,
        branch: null,
        status,
        createdAt: D(startDays),
        startAt: D(startDays),
        dueAt: D(startDays + days),
        returnedAt: null,
        renewals: 0,
        fine: 0,
        progress: 0,
        bookmarks: [],
        note: "",
      };
      if (status === "Selesai")
        base.returnedAt = D(startDays + Math.min(days - 1, 2));
      Object.assign(base, o);
      if (base.progress)
        base.progress = Math.min(
          base.progress,
          Math.max(1, L.readerTotal(bid) || 1),
        ); // progres tak melebihi jumlah halaman reader
      tx.push(base);
    };
    const q = (mid, bid, track, joinedAt, branch) =>
      queue.push({
        id: "ANT-" + (queue.length + 1).toString().padStart(3, "0"),
        memberId: mid,
        bookId: bid,
        track,
        branch: branch || (track === "physical" ? "PST" : null),
        joinedAt,
        status: "Menunggu",
        offerDeadline: null,
        copyId: null,
      });

    /* Variasi status eksemplar (inventaris) */
    const setCopy = (bid, idx, patch) => {
      const cs = S.copies.filter((c) => c.bookId === bid);
      Object.assign(cs[idx], patch);
    };
    setCopy("book-009", 1, {
      status: "Dalam perbaikan",
      condition: "Sampul terlepas sebagian",
      note: "Menunggu penjilidan ulang.",
    });
    setCopy("book-001", 1, {
      status: "Menunggu pemeriksaan",
      condition: "Belum diperiksa",
      note: "Dikembalikan hari ini; perlu pemeriksaan.",
    });
    setCopy("book-002", 1, {
      status: "Tidak untuk dipinjamkan",
      condition: "Baik",
      note: "Eksemplar rujukan ruang baca.",
    });

    /* Semua transaksi awal terjadi pada/setelah tanggal bergabung anggota (11–27 Nov 2026) dan tidak setelah "sekarang".
       Anggota bawaan baru bergabung hari ini, sehingga seluruh aktivitasnya hanya hari ini. Tenggat boleh di masa depan. */
    const id = (name) => L.idOf[name];
    const ME = id("M. Satria Firjatullah");
    const AT = (ymd, h) => L.u.dateAt(ymd, h || 10);
    const DUE = (ymd, days) => {
      const d = new Date(AT(ymd, 16));
      d.setDate(d.getDate() + days);
      return d.toISOString();
    };
    const P = policy.physicalLoanDays;

    /* --- Anggota bawaan: hanya aktivitas hari ini --- */
    dig(ME, "book-001", "Aktif", 0, {
      createdAt: HR(-5),
      startAt: HR(-5),
      dueAt: HR(-5 + 24 * 7),
      progress: 3,
    });
    phys(ME, "book-006", "Menunggu Persetujuan", {
      branch: "PST",
      createdAt: HR(-3),
    });
    phys(ME, "book-003", "Siap Diambil", {
      branch: "PST",
      createdAt: HR(-4),
      pickupDeadline: D(2, 16),
    });
    phys(ME, "book-009", "Sedang Dipinjam", {
      branch: "PST",
      createdAt: HR(-6),
      startAt: HR(-2),
      dueAt: D(P, 16),
    });
    q(ME, "book-002", "digital", HR(-1));

    /* --- Anggota lain --- */
    phys(id("Sayyid Naufal A."), "book-004", "Terlambat", {
      branch: "PST",
      createdAt: AT("2026-11-12", 9),
      startAt: AT("2026-11-12", 10),
      dueAt: DUE("2026-11-12", P),
      fine: policy.finePerDay,
    });
    dig(id("Sayyid Naufal A."), "book-002", "Aktif", -3, { progress: 4 });
    dig(id("Afi Canessya"), "book-001", "Aktif", -7, { progress: 6 });
    phys(id("Afi Canessya"), "book-009", "Sedang Dipinjam", {
      branch: "TMR",
      createdAt: AT("2026-11-20", 9),
      startAt: AT("2026-11-20", 10),
      dueAt: DUE("2026-11-20", P),
    });
    dig(id("M. Briliant F."), "book-004", "Aktif", -4, { progress: 5 });
    phys(id("M. Dava Amerta"), "book-001", "Sedang Dipinjam", {
      branch: "PST",
      createdAt: AT("2026-11-18", 9),
      startAt: AT("2026-11-18", 10),
      dueAt: DUE("2026-11-18", P),
    });
    dig(id("Namuraa"), "book-003", "Aktif", -2, { progress: 3 });
    dig(id("Tanio Wibu"), "book-002", "Aktif", -2, { progress: 2 });
    phys(id("Sandi Winata"), "book-004", "Sedang Dipinjam", {
      branch: "TMR",
      createdAt: AT("2026-11-24", 9),
      startAt: AT("2026-11-24", 10),
      dueAt: DUE("2026-11-24", P),
    });
    dig(id("Sandi Winata"), "book-007", "Aktif", -2, { progress: 2 });
    phys(id("ini Ramzi"), "book-003", "Siap Diambil", {
      branch: "TMR",
      createdAt: HR(-8),
      pickupDeadline: D(1, 16),
    });
    dig(id("Ahmad Pake Raihansyah"), "book-002", "Aktif", -1);
    phys(id("Ahmad Pake Raihansyah"), "book-001", "Sedang Dipinjam", {
      branch: "TMR",
      createdAt: AT("2026-11-22", 9),
      startAt: AT("2026-11-22", 10),
      dueAt: DUE("2026-11-22", P),
    });
    dig(id("Rizkip4byt"), "book-009", "Aktif", -3, { progress: 4 });
    q(id("Rizkip4byt"), "book-002", "digital", D(-1, 10));
    dig(id("Hazel Imut"), "book-009", "Aktif", -1);
    q(id("Hazel Imut"), "book-006", "physical", D(0, 11), "PST");
    phys(id("Riziq Oppaaa"), "book-006", "Menunggu Persetujuan", {
      branch: "PST",
      createdAt: HR(-5),
    });

    /* --- Status Antrean: 8 judul tanpa lisensi digital / eksemplar fisik bebas, dengan antrean menunggu ---
       Lisensi digital & eksemplar fisik dipegang oleh pinjaman aktif anggota (bukan sekadar label), lalu antrean dibuat. */
    const QUEUE_BOOKS = [
      "book-010", // Atomic Habits
      "book-020", // Clean Architecture
      "book-019", // The Pragmatic Programmer
      "book-007", // 3726 mdpl
      "book-029", // The Strange House (fisik saja)
      "book-026", // On the Origin of Species
      "book-031", // Al-Islam (edisi baru)
      "book-008", // Sisi Tergelap Surga
    ];
    const POOL = [
      "Sayyid Naufal A.",
      "Afi Canessya",
      "M. Briliant F.",
      "M. Dava Amerta",
      "Namuraa",
      "Tanio Wibu",
      "Sandi Winata",
      "ini Ramzi",
      "Ahmad Pake Raihansyah",
      "Rizkip4byt",
      "Fahri Lekku",
      "Riziq Oppaaa",
    ].map(id);
    const isActive = (t, kind) =>
      t.kind === kind &&
      (kind === "digital"
        ? t.status === "Aktif"
        : L.PHYS_ACTIVE.includes(t.status));
    const load = (mid, kind) =>
      tx.filter((t) => t.memberId === mid && isActive(t, kind)).length;
    const involved = (mid, bid, kind) =>
      tx.some(
        (t) => t.memberId === mid && t.bookId === bid && isActive(t, kind),
      ) ||
      queue.some(
        (x) =>
          x.memberId === mid &&
          x.bookId === bid &&
          x.track === kind &&
          x.status === "Menunggu",
      );
    const nextMember = (bid, kind, max) => {
      const m = POOL.filter(
        (x) => !involved(x, bid, kind) && load(x, kind) < max,
      ).sort(
        (a, b) =>
          load(a, kind) - load(b, kind) || POOL.indexOf(a) - POOL.indexOf(b),
      )[0];
      if (!m)
        throw new Error(
          "Seed: tidak ada anggota untuk " + bid + " (" + kind + ")",
        );
      return m;
    };
    QUEUE_BOOKS.forEach((bid, bi) => {
      const b = book(bid);
      if (b.digital && b.digital.enabled) {
        const used = tx.filter(
          (t) => t.bookId === bid && isActive(t, "digital"),
        ).length;
        for (let k = used; k < b.digital.totalLicenses; k++)
          dig(nextMember(bid, "digital", policy.maxDigital), bid, "Aktif", -1);
        for (let k = 0; k < 2; k++)
          q(
            nextMember(bid, "digital", policy.maxDigital),
            bid,
            "digital",
            D(-1, 8 + bi + k),
          );
      }
      if (b.formats.includes("physical")) {
        const brs = [];
        S.copies
          .filter((c) => c.bookId === bid && c.status === "Tersedia")
          .forEach((c) => {
            if (!brs.includes(c.branch)) brs.push(c.branch);
            phys(
              nextMember(bid, "physical", policy.maxPhysical),
              bid,
              "Sedang Dipinjam",
              {
                branch: c.branch,
                createdAt: AT("2026-11-26", 9),
                startAt: AT("2026-11-26", 10),
                dueAt: DUE("2026-11-26", P),
              },
            );
          });
        q(
          nextMember(bid, "physical", policy.maxPhysical),
          bid,
          "physical",
          D(-1, 12 + bi),
          brs[0],
        );
      }
    });

    /* Riwayat (selesai/batal/lewat batas) */
    physHist(id("Sayyid Naufal A."), "book-009", "Selesai", -15);
    physHist(id("Afi Canessya"), "book-001", "Selesai", -14);
    physHist(id("M. Dava Amerta"), "book-003", "Selesai", -13);
    physHist(id("Habiburrahman"), "book-009", "Selesai", -10, {
      returnedAt: D(-3, 11),
    });
    physHist(id("Arya Pake y"), "book-009", "Dibatalkan", -6, {
      note: "Dibatalkan oleh anggota.",
    });
    physHist(id("Fahri Lekku"), "book-004", "Melewati Batas Pengambilan", -5, {
      pickupDeadline: D(-3, 16),
      note: "Tidak diambil sampai batas waktu.",
    });

    /* Riwayat digital selesai untuk statistik laporan (hanya setelah anggota bergabung) */
    const joinOf = {};
    S.members.forEach((m) => {
      joinOf[m.id] = new Date(m.joinedAt).getTime();
    });
    const people = S.members.filter((m) => !m.demoUser);
    const digBooks = S.books.filter((b) => b.formats.includes("digital"));
    let made = 0;
    for (let i = 0; i < 60 && made < 14; i++) {
      const b = digBooks[Math.floor(rnd(i, 3) * digBooks.length)];
      const m = people[Math.floor(rnd(i, 5) * people.length)];
      const day = -(3 + Math.floor(rnd(i, 7) * 13));
      if (new Date(D(day)).getTime() < joinOf[m.id] + 3600000) continue;
      dig(m.id, b.id, "Selesai", day);
      made++;
    }

    const acquisitions = [
      {
        id: "PRL-001",
        bookId: "book-003",
        source: "Pembelian",
        date: D(-16),
        party: "Toko Buku Abadi",
        qty: 2,
        doc: "Faktur F-2026/1104",
        note: "Pengadaan awal koleksi.",
      },
      {
        id: "PRL-002",
        bookId: "book-009",
        source: "Hibah/Sumbangan",
        date: D(-11),
        party: "Komunitas Guru Nusantara",
        qty: 1,
        doc: "Berita acara hibah",
        note: "Sumbangan buku pengembangan diri.",
      },
      {
        id: "PRL-003",
        bookId: "book-009",
        source: "Transfer dari unit/cabang lain",
        date: D(-9),
        party: "Cabang Pusat → Cabang Timur",
        qty: 1,
        doc: "Surat transfer 07",
        note: "",
      },
      {
        id: "PRL-004",
        bookId: "book-004",
        source: "Pembelian",
        date: D(-14),
        party: "Penerbit Mandala Ilmu",
        qty: 2,
        doc: "Faktur F-2026/1109",
        note: "",
      },
      {
        id: "PRL-005",
        bookId: "book-006",
        source: "Pengadaan program",
        date: D(-16),
        party: "Program Literasi Daerah",
        qty: 2,
        doc: "Dokumen program 2026",
        note: "Koleksi rujukan sejarah.",
      },
    ];
    return {
      transactions: tx,
      queue,
      acquisitions,
      counters: {
        tx: n,
        queue: queue.length,
        notif: 100,
        ticket: 1006,
        copy: 400,
        member: 16,
        staff: 4,
        act: 10,
        acq: 5,
        msg: 50,
      },
    };
  };
})(window.LAIBO);
