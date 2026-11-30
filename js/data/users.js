/* DATA AKUN — anggota & staf awal. Tidak ada kata sandi yang disimpan di sini.
   Tanggal acuan aplikasi: 27 November 2026 (L.REF_DATE). Akun awal dibuat antara 11–27 November 2026.
   Format ID akun: #<PERAN><MM><DD><YY><URUTAN>  → Administrator 00, Staf 01, Anggota 11 (lihat L.u.makeUserId). */
(function (L) {
  const u = L.u;
  const D = (n) => u.daysFromNow(n);

  L.COPY_STATUS = [
    "Baru/Diterima",
    "Menunggu pemeriksaan",
    "Tersedia",
    "Direservasi",
    "Sedang dipinjam",
    "Terlambat dikembalikan",
    "Dalam perbaikan",
    "Rusak/tidak layak",
    "Hilang",
    "Tidak untuk dipinjamkan",
  ];

  L.DEFAULT_POLICY = {
    /* Nilai awal kebijakan peminjaman — dapat diubah oleh Administrator di Pengaturan */
    maxDigital: 3,
    maxPhysical: 3,
    physicalLoanDays: 14,
    renewalMax: 1,
    pickupDays: 2,
    finePerDay: 1000,
    queueOfferDays: 2,
    note: "Kebijakan peminjaman",
  };

  /* Daftar anggota (sumber tunggal identitas). `id` hanya diisi untuk ID yang ditetapkan manual;
     selain itu ID dibuat otomatis dari tanggal bergabung. Pengguna bawaan ("Masuk sebagai Anggota") = demoUser. */
  L.ROSTER = [
    {
      id: "#11112272600",
      name: "M. Satria Firjatullah",
      email: "satsatriaa@gmail.com",
      joined: "2026-11-27",
      demoUser: true,
    },
    {
      name: "Sayyid Naufal A.",
      email: "yidsayid@gmail.com",
      joined: "2026-11-11",
    },
    { name: "Afi Canessya", email: "afiafii@gmail.com", joined: "2026-11-11" },
    {
      name: "M. Briliant F.",
      email: "brilili@gmail.com",
      joined: "2026-11-12",
    },
    {
      name: "M. Dava Amerta",
      email: "davakeren123@gmail.com",
      joined: "2026-11-13",
    },
    { name: "Namuraa", email: "namuraa@gmail.com", joined: "2026-11-14" },
    {
      name: "Tanio Wibu",
      email: "nakano0Miku@gmail.com",
      joined: "2026-11-15",
    },
    { name: "Habiburrahman", email: "habibbi@gmail.com", joined: "2026-11-16" },
    {
      name: "Sandi Winata",
      email: "katasandi123@gmail.com",
      joined: "2026-11-17",
    },
    {
      name: "ini Ramzi",
      email: "ramzisepuhgemini@gmail.com",
      joined: "2026-11-18",
    },
    {
      name: "Ahmad Pake Raihansyah",
      email: "raihansykuy@gmail.com",
      joined: "2026-11-19",
    },
    { name: "Arya Pake y", email: "aryacihuy@gmail.com", joined: "2026-11-20" },
    { name: "Fahri Lekku", email: "Lekku123@gmail.com", joined: "2026-11-21" },
    { name: "Rizkip4byt", email: "kikiii123@gmail.com", joined: "2026-11-22" },
    { name: "Hazel Imut", email: "zelhazel@gmail.com", joined: "2026-11-24" },
    { name: "Riziq Oppaaa", email: "ziqri@gmail.com", joined: "2026-11-25" },
  ];
  L.STAFF_ROSTER = [
    {
      name: "Gibran Raka Priambodo",
      role: "Administrator",
      code: "00",
      joined: "2026-11-11",
      status: "aktif",
    },
    {
      name: "Teddy Ihsan Wijaya",
      role: "Petugas",
      code: "01",
      joined: "2026-11-11",
      status: "aktif",
    },
    {
      name: "Massagus Winata",
      role: "Petugas",
      code: "01",
      joined: "2026-11-11",
      status: "aktif",
    },
    {
      name: "Satria Lahadalia",
      role: "Petugas",
      code: "01",
      joined: "2026-11-12",
      status: "nonaktif",
    },
  ];

  /* Pencarian ID menurut nama (dipakai data awal agar tidak menulis ID berulang) */
  L.idOf = {};

  L.buildPeople = function () {
    const seqs = {};
    const nextId = (code, ymd) => {
      const k = code + ymd;
      seqs[k] = seqs[k] || 0;
      return u.makeUserId(code, ymd, seqs[k]++);
    };
    const members = L.ROSTER.map((r) => {
      const id = r.id || nextId("11", r.joined);
      L.idOf[r.name] = id;
      return {
        id,
        name: r.name,
        email: r.email,
        status: "aktif",
        joinedAt: u.dateAt(r.joined, r.demoUser ? 0 : 9, r.demoUser ? 0 : 0),
        type: "Anggota Umum",
        fineDue: 0,
        actions: [],
        notes: [],
        demoUser: !!r.demoUser,
      };
    });
    const by = (name) => members.find((m) => m.name === name);

    /* status akun awal */
    const hb = by("Habiburrahman");
    hb.status = "ditangguhkan";
    hb.actions.push({
      id: "ACT-0001",
      type: "suspend",
      reason:
        "Laporan kerusakan buku belum ditindaklanjuti; akun ditangguhkan sementara selama peninjauan.",
      startAt: D(-3),
      durationDays: 14,
      actor: "Gibran Raka Priambodo",
      followUp: "Peninjauan berjalan",
      appeal: "Anggota dapat menghubungi petugas melalui Pusat Bantuan.",
    });
    const ar = by("Arya Pake y");
    ar.status = "nonaktif";
    ar.actions.push({
      id: "ACT-0002",
      type: "deactivate",
      reason: "Penonaktifan atas permintaan anggota.",
      startAt: D(-4),
      durationDays: null,
      actor: "Gibran Raka Priambodo",
      followUp: "Selesai",
      appeal: "",
    });
    by("Sayyid Naufal A.").fineDue = 1000;

    const staff = L.STAFF_ROSTER.map((r, i) => ({
      id: nextId(r.code, r.joined),
      name: r.name,
      role: r.role,
      status: r.status,
      joinedAt: u.dateAt(r.joined, 8),
      lastActive:
        r.status === "nonaktif"
          ? D(-5)
          : i === 0
            ? u.daysFromNow(0, 8)
            : D(-0.2 * i),
    }));
    L.staffIdOf = {};
    staff.forEach((s) => {
      L.staffIdOf[s.name] = s.id;
    });
    L.nextUserId = nextId;
    return { members, staff };
  };
})(window.LAIBO);
