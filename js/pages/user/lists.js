/* Wishlist, Notifikasi, Rak Saya */
(function (L) {
  const u = L.u,
    icon = L.icon,
    c = L.c,
    svc = L.svc,
    ui = L.ui;

  /* ---------- Wishlist ---------- */
  L.pages.user.wishlist = {
    render(ctx) {
      const sort = ctx.query.sort || "baru";
      let list = svc
        .wishlist()
        .map((w) => ({ w, b: svc.book(w.bookId) }))
        .filter((x) => x.b && x.b.publishStatus === "aktif");
      const S = {
        baru: (a, b) => new Date(b.w.addedAt) - new Date(a.w.addedAt),
        lama: (a, b) => new Date(a.w.addedAt) - new Date(b.w.addedAt),
        az: (a, b) => a.b.title.localeCompare(b.b.title, "id"),
        za: (a, b) => b.b.title.localeCompare(a.b.title, "id"),
      };
      list.sort(S[sort] || S.baru);
      return `<div class="container">${c.pageHead(
        "Wishlist",
        "Buku yang Anda simpan untuk dilihat kembali.",
        list.length
          ? `<div><label class="sr-only" for="wsort">Urutkan</label><select id="wsort" class="select" style="width:auto">${[
              ["baru", "Terbaru ditambahkan"],
              ["lama", "Terlama ditambahkan"],
              ["az", "Judul A–Z"],
              ["za", "Judul Z–A"],
            ]
              .map(
                (o) =>
                  `<option value="${o[0]}"${sort === o[0] ? " selected" : ""}>${o[1]}</option>`,
              )
              .join("")}</select></div>`
          : "",
      )}
        ${
          list.length
            ? `<div class="stack">${list
                .map(({ w, b }) => {
                  const a = svc.availability(b);
                  return `<article class="card list-row"><a href="#/buku/${b.id}" aria-label="Buka detail ${u.esc(b.title)}">${c.cover(b)}</a>
          <div class="grow"><h3><a href="#/buku/${b.id}">${u.esc(b.title)}</a></h3><p class="muted small mb-1">${u.esc(b.author)} · ditambahkan ${u.fmtShort(w.addedAt)}</p><div class="row wrap">${ui.badge(a.label, a.tone)} ${c.formatChips(b)}</div></div>
          <div class="stack" style="gap:6px"><a class="btn btn-sm" href="#/buku/${b.id}">Lihat Detail</a><button type="button" class="btn btn-sm btn-danger-outline" data-remove="${b.id}" aria-label="Hapus ${u.esc(b.title)} dari Wishlist">${icon("trash", 14)} Hapus</button></div></article>`;
                })
                .join("")}</div>`
            : c.empty({
                icon: "heart",
                title: "Wishlist masih kosong",
                text: "Ketuk ikon hati pada buku yang menarik untuk menyimpannya di sini.",
                action: '<a class="btn" href="#/cari">Jelajahi Buku</a>',
              })
        }</div>`;
    },
    mount(el) {
      const s = el.querySelector("#wsort");
      if (s)
        s.addEventListener("change", () => {
          L.router.setQuery({ sort: s.value });
          L.router.refresh();
        });
      el.addEventListener("click", (e) => {
        const r = e.target.closest("[data-remove]");
        if (!r) return;
        ui.result(svc.toggleWish(r.dataset.remove));
        L.router.refresh();
      });
    },
  };

  /* ---------- Notifikasi ---------- */
  const NICON = {
    info: "info",
    reminder: "clock",
    queue: "list",
    security: "shield",
    status: "clipboard",
  };
  const NCAT = [
    ["all", "Semua"],
    ["status", "Transaksi"],
    ["reminder", "Pengingat"],
    ["queue", "Antrean"],
    ["info", "Informasi"],
    ["security", "Keamanan"],
  ];
  L.pages.user.notifications = {
    render(ctx) {
      const cat = ctx.query.cat || "all";
      const all = svc.myNotifs();
      const list = all.filter((n) => cat === "all" || n.type === cat);
      const groups = {};
      list.forEach((n) => {
        (groups[u.dayBucket(n.createdAt)] =
          groups[u.dayBucket(n.createdAt)] || []).push(n);
      });
      const order = ["Hari ini", "Kemarin", "Minggu ini", "Lebih lama"];
      return `<div class="container">${c.pageHead("Notifikasi", "Pembaruan terbaru tentang akun, pinjaman, dan layanan.", all.some((n) => !n.read) ? '<button type="button" class="btn btn-secondary btn-sm" id="readAll">Tandai semua dibaca</button>' : "")}
        <div class="chip-row" role="group" aria-label="Kategori notifikasi">${NCAT.map((k) => `<button type="button" class="btn chip" data-cat="${k[0]}" aria-pressed="${cat === k[0]}">${k[1]}</button>`).join("")}</div>

        ${
          list.length
            ? order
                .filter((g) => groups[g])
                .map(
                  (g) =>
                    `<section class="notif-group"><h3>${g}</h3>${groups[g]
                      .map(
                        (
                          n,
                        ) => `<article class="notif-item ${n.read ? "" : "unread"}" data-id="${n.id}"><span class="n-ico">${icon(NICON[n.type] || "info", 20)}</span>
          <div class="grow"><h4>${u.esc(n.title)} ${n.read ? "" : '<span class="badge badge-info no-dot">Baru</span>'}</h4><p>${u.esc(n.body)}</p><span class="n-time">${u.relTime(n.createdAt)}</span>
          <div class="n-actions">${n.security ? (n.resolved ? `<span class="badge badge-neutral no-dot">Ditandai: ${n.resolved === "me" ? "Ya, ini saya" : "Bukan saya"}</span>` : '<button type="button" class="btn btn-sm" data-sec="me">Ya, ini saya</button><button type="button" class="btn btn-sm btn-danger-outline" data-sec="notme">Bukan saya</button>') : ""}
          ${n.href ? `<a class="btn btn-sm btn-secondary" href="${n.href}" data-open="${n.id}">Buka</a>` : ""}${n.read ? "" : '<button type="button" class="btn btn-sm btn-ghost" data-read="' + n.id + '">Tandai dibaca</button>'}</div></div></article>`,
                      )
                      .join("")}</section>`,
                )
                .join("")
            : c.empty({
                icon: "bell",
                title: all.length
                  ? "Tidak ada notifikasi di kategori ini"
                  : "Belum ada notifikasi",
                text: "Pembaruan tentang reservasi, antrean, dan pengingat pengembalian akan muncul di sini.",
                action: all.length
                  ? '<button type="button" class="btn btn-secondary" data-cat="all">Tampilkan Semua</button>'
                  : "",
              })
        }</div>`;
    },
    mount(el) {
      el.addEventListener("click", (e) => {
        const cat = e.target.closest("[data-cat]");
        if (cat) {
          L.router.setQuery({
            cat: cat.dataset.cat === "all" ? "" : cat.dataset.cat,
          });
          L.router.refresh();
          return;
        }
        if (e.target.closest("#readAll")) {
          svc.markAllRead();
          L.router.refresh();
          return;
        }
        const r = e.target.closest("[data-read]");
        if (r) {
          svc.markRead(r.dataset.read);
          L.router.refresh();
          return;
        }
        const o = e.target.closest("[data-open]");
        if (o) svc.markRead(o.dataset.open);
        const sec = e.target.closest("[data-sec]");
        if (sec) {
          const id = sec.closest(".notif-item").dataset.id;
          const me = sec.dataset.sec === "me";
          ui.modal({
            title: me
              ? "Terima kasih, sudah dikonfirmasi"
              : "Kami mencatat laporan Anda",
            size: "sm",
            body: me
              ? "<p>Login tersebut ditandai sebagai aktivitas Anda.</p>"
              : "<p>Jika ini bukan Anda, segera ganti kata sandi dan periksa sesi aktif Anda.</p>",
            actions: [
              {
                label: "Mengerti",
                handler: () => {
                  svc.resolveSecurity(id, sec.dataset.sec);
                  L.router.refresh();
                },
              },
            ],
          });
        }
      });
    },
  };

  /* ---------- Rak Saya ---------- */
  const TABS = [
    ["digital", "Rak Digital"],
    ["fisik", "Reservasi Fisik"],
    ["antrean", "Antrean"],
    ["riwayat", "Riwayat"],
  ];
  function lists() {
    const tx = svc.myTx();
    const rank = {
      Terlambat: 0,
      "Siap Diambil": 1,
      "Menunggu Persetujuan": 2,
      "Sedang Dipinjam": 3,
    };
    return {
      digital: tx.filter((t) => t.kind === "digital" && t.status === "Aktif"),
      fisik: tx
        .filter(
          (t) => t.kind === "physical" && L.PHYS_ACTIVE.includes(t.status),
        )
        .sort((a, b) => rank[a.status] - rank[b.status]),
      antrean: svc
        .myQueue()
        .filter((q) => q.status === "Menunggu" || q.status === "Tersedia"),
      riwayat: tx
        .filter((t) =>
          ["Selesai", "Dibatalkan", "Melewati Batas Pengambilan"].includes(
            t.status,
          ),
        )
        .sort(
          (a, b) =>
            new Date(b.returnedAt || b.createdAt) -
            new Date(a.returnedAt || a.createdAt),
        ),
    };
  }

  function digitalCard(t) {
    const b = svc.book(t.bookId);
    const left = u.diffDays(t.dueAt);
    const tot = L.readerTotal(b.id);
    const pct = tot
      ? Math.min(100, Math.round((Math.max(0, t.progress) / tot) * 100))
      : 0;
    return `<article class="card loan-card">${c.cover(b)}<div class="loan-body"><div class="row wrap">${ui.status("Aktif")} ${left <= 2 ? ui.badge("Hampir berakhir", "warning") : ""} <span class="badge badge-info no-dot">${icon("tablet", 12)} Digital</span></div>
      <h3><a href="#/buku/${b.id}">${u.esc(b.title)}</a></h3><div class="loan-meta"><span>${u.esc(b.author)}</span><span>Dipinjam sampai <b>${u.fmtDate(t.dueAt)}</b> · ${u.dueText(t.dueAt)}</span></div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Progres baca"><span style="width:${pct}%"></span></div><span class="label-sm">${t.progress && tot ? `Halaman ${t.progress} dari ${tot} (${pct}%)` : "Belum mulai dibaca"}</span>
      <div class="loan-actions"><a class="btn btn-sm" href="#/baca/${t.id}">${t.progress ? "Lanjutkan Membaca" : "Mulai Membaca"}</a><button type="button" class="btn btn-sm btn-secondary" data-info="${t.id}">Detail Pinjaman</button><button type="button" class="btn btn-sm btn-ghost" data-return-d="${t.id}">Kembalikan</button></div></div></article>`;
  }
  function physCard(t) {
    const b = svc.book(t.bookId);
    const br = svc.branch(t.branch);
    const p = svc.policy();
    let info = "",
      acts = "";
    if (t.status === "Menunggu Persetujuan") {
      info = "Menunggu persetujuan petugas sebelum dikonfirmasi.";
      acts = `<button type="button" class="btn btn-sm btn-danger-outline" data-cancel="${t.id}">Batalkan Reservasi</button>`;
    } else if (t.status === "Siap Diambil") {
      info = `Ambil di <b>${u.esc(br.name)}</b> sebelum <b>${u.fmtDate(t.pickupDeadline)}</b> (${u.dueText(t.pickupDeadline)}).`;
      acts = `<button type="button" class="btn btn-sm" data-loc="${t.id}">Lihat Lokasi Pengambilan</button><button type="button" class="btn btn-sm btn-danger-outline" data-cancel="${t.id}">Batalkan Reservasi</button>`;
    } else if (t.status === "Sedang Dipinjam") {
      info = `Jatuh tempo <b>${u.fmtDate(t.dueAt)}</b> · ${u.dueText(t.dueAt)}. Pengembalian dilakukan langsung di perpustakaan.`;
      acts = `<button type="button" class="btn btn-sm btn-secondary" data-renew="${t.id}">Perpanjang</button><button type="button" class="btn btn-sm btn-ghost" data-loc="${t.id}">Lokasi Pengembalian</button>`;
    } else {
      info = `<b>Terlambat ${svc.lateDays(t)} hari</b> sejak ${u.fmtDate(t.dueAt)}. Denda: <b>${u.rupiah(svc.accruedFine(t))}</b> (${u.rupiah(p.finePerDay)}/hari). Segera kembalikan langsung ke perpustakaan.`;
      acts = `<button type="button" class="btn btn-sm btn-ghost" data-loc="${t.id}">Lokasi Pengembalian</button>`;
    }
    return `<article class="card loan-card">${c.cover(b)}<div class="loan-body"><div class="row wrap">${ui.status(t.status)} <span class="badge badge-neutral no-dot">${icon("building", 12)} Fisik</span>${t.renewals ? ui.badge("Diperpanjang " + t.renewals + "×", "neutral") : ""}</div>
      <h3><a href="#/buku/${b.id}">${u.esc(b.title)}</a></h3><div class="loan-meta"><span>${u.esc(b.author)} · ${u.esc(br.name)}</span><span>${info}</span></div><div class="loan-actions">${acts}</div></div></article>`;
  }
  function queueCard(q) {
    const b = svc.book(q.bookId);
    const pos = svc.queuePosition(q);
    const offer = q.status === "Tersedia";
    return `<article class="card loan-card">${c.cover(b)}<div class="loan-body"><div class="row wrap">${ui.status(q.status)} <span class="badge badge-neutral no-dot">${icon(q.track === "digital" ? "tablet" : "building", 12)} Antrean ${q.track === "digital" ? "digital" : "fisik"}</span></div>
      <h3><a href="#/buku/${b.id}">${u.esc(b.title)}</a></h3><div class="loan-meta"><span>${u.esc(b.author)}</span><span>${offer ? `<b>Giliran Anda!</b> Konfirmasi sebelum ${u.fmtDate(q.offerDeadline)}.` : `Posisi antrean: <b>${pos}</b> · bergabung ${u.fmtShort(q.joinedAt)}`}</span></div>
      <div class="loan-actions">${offer ? `<button type="button" class="btn btn-sm" data-confirm-offer="${q.id}">${q.track === "digital" ? "Pinjam Digital Sekarang" : "Reservasi Sekarang"}</button>` : ""}<button type="button" class="btn btn-sm btn-danger-outline" data-leave="${q.id}">Keluar Antrean</button></div></div></article>`;
  }
  function historyRow(t) {
    const b = svc.book(t.bookId);
    return `<tr><td><div class="cell-book"><img class="mini-cover" src="${c.coverSrc(b)}" alt=""><div><a href="#/buku/${b.id}"><strong>${u.esc(b.title)}</strong></a><div class="label-sm">${u.esc(b.author)}</div></div></div></td><td>${t.kind === "digital" ? "Pinjam Digital" : "Buku Fisik"}</td><td>${u.fmtShort(t.startAt || t.createdAt)}</td><td>${u.fmtShort(t.returnedAt || t.createdAt)}</td><td>${ui.status(t.status)}${t.rejectReason || t.note ? `<div class="label-sm">${u.esc(t.rejectReason || t.note)}</div>` : ""}${t.fine ? `<div class="label-sm">Denda ${u.rupiah(t.fine)}</div>` : ""}</td></tr>`;
  }

  L.pages.user.shelf = {
    render(ctx) {
      const tab = TABS.some((t) => t[0] === ctx.query.tab)
        ? ctx.query.tab
        : "digital";
      const l = lists();
      const body = {
        digital: () =>
          l.digital.length
            ? `<div class="loan-list">${l.digital.map(digitalCard).join("")}</div>`
            : c.empty({
                icon: "tablet",
                title: "Rak Digital masih kosong",
                text: "Pinjam buku digital dari halaman detail untuk mulai membaca di sini.",
                action:
                  '<a class="btn" href="#/cari?jenis=digital">Cari Buku Digital</a>',
              }),
        fisik: () =>
          l.fisik.length
            ? `<div class="loan-list">${l.fisik.map(physCard).join("")}</div>`
            : c.empty({
                icon: "building",
                title: "Belum ada reservasi atau pinjaman fisik",
                text: "Reservasi buku fisik dari halaman detail, lalu ambil di perpustakaan.",
                action:
                  '<a class="btn" href="#/cari?jenis=fisik">Cari Buku Fisik</a>',
              }),
        antrean: () =>
          l.antrean.length
            ? `<div class="loan-list">${l.antrean.map(queueCard).join("")}</div>`
            : c.empty({
                icon: "list",
                title: "Tidak ada antrean aktif",
                text: "Jika buku yang Anda inginkan sedang tidak tersedia, Anda dapat masuk antrean dari halaman detail.",
                action: '<a class="btn" href="#/cari">Telusuri Koleksi</a>',
              }),
        riwayat: () =>
          l.riwayat.length
            ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Buku</th><th>Jenis</th><th>Mulai</th><th>Selesai</th><th>Status</th></tr></thead><tbody>${l.riwayat.map(historyRow).join("")}</tbody></table></div>`
            : c.empty({
                icon: "clock",
                title: "Belum ada riwayat",
                text: "Transaksi yang selesai atau dibatalkan akan tercatat di sini.",
              }),
      }[tab]();
      return `<div class="container">${c.pageHead("Rak Saya", "Pinjaman digital, reservasi buku fisik, antrean, dan riwayat Anda.")}
        <div class="tabs" role="tablist" aria-label="Rak Saya">${TABS.map((t) => `<button type="button" class="tab" role="tab" data-tab="${t[0]}" aria-selected="${tab === t[0]}">${t[1]}<span class="count">${l[t[0]].length}</span></button>`).join("")}</div>
        <div class="tab-panel" role="tabpanel">${body}</div>
        <p class="demo-note" style="margin-top:20px">${icon("info", 14)}<span>Reservasi tidak otomatis berarti buku sudah dipinjam. Peminjaman tercatat setelah petugas menyerahkan buku.</span></p></div>`;
    },
    mount(el) {
      el.querySelectorAll("[data-tab]").forEach((t) =>
        t.addEventListener("click", () => {
          L.router.setQuery({ tab: t.dataset.tab });
          L.router.refresh();
        }),
      );
      el.addEventListener("click", (e) => {
        const g = (a) => {
          const x = e.target.closest("[" + a + "]");
          return x ? x.getAttribute(a) : null;
        };
        let id;
        if ((id = g("data-info"))) return loanInfo(svc.tx(id));
        if ((id = g("data-loc"))) return locModal(svc.tx(id));
        if ((id = g("data-return-d"))) {
          const t = svc.tx(id);
          return ui.confirm({
            title: "Kembalikan buku digital?",
            message: `Akses “${u.esc(svc.title(t.bookId))}” akan berakhir dan lisensinya dilepas untuk pengguna lain.`,
            confirmLabel: "Kembalikan",
            onConfirm: () => {
              ui.result(svc.returnDigital(id));
              L.router.refresh();
            },
          });
        }
        if ((id = g("data-cancel"))) {
          const t = svc.tx(id);
          return ui.confirm({
            title: "Batalkan reservasi?",
            message: `Reservasi “${u.esc(svc.title(t.bookId))}” akan dibatalkan dan eksemplar dilepas.`,
            confirmLabel: "Batalkan Reservasi",
            danger: true,
            cancelLabel: "Kembali",
            onConfirm: () => {
              ui.result(svc.cancelReservation(id));
              L.router.refresh();
            },
          });
        }
        if ((id = g("data-renew"))) {
          const r = svc.renew(id);
          ui.result(r);
          return L.router.refresh();
        }
        if ((id = g("data-leave"))) {
          return ui.confirm({
            title: "Keluar dari antrean?",
            message: "Anda akan kehilangan posisi antrean saat ini.",
            confirmLabel: "Keluar Antrean",
            danger: true,
            cancelLabel: "Tetap di Antrean",
            onConfirm: () => {
              ui.result(svc.leaveQueue(id));
              L.router.refresh();
            },
          });
        }
        if ((id = g("data-confirm-offer"))) {
          const q = L.store.get().queue.find((x) => x.id === id);
          const r =
            q.track === "digital"
              ? svc.borrowDigital(q.bookId)
              : svc.reservePhysical(
                  q.bookId,
                  q.branch === "ANY" ? null : q.branch,
                );
          ui.result(r);
          if (r.ok)
            L.router.go(
              q.track === "digital" ? "/rak?tab=digital" : "/rak?tab=fisik",
            );
          else L.router.refresh();
        }
      });
    },
  };

  function loanInfo(t) {
    const b = svc.book(t.bookId);
    ui.modal({
      title: "Detail Pinjaman Digital",
      size: "sm",
      body: `<p><strong>${u.esc(b.title)}</strong></p><dl class="kv"><dt>ID transaksi</dt><dd>${t.id}</dd><dt>Mulai</dt><dd>${u.fmtDateTime(t.startAt)}</dd><dt>Berakhir</dt><dd>${u.fmtDateTime(t.dueAt)} (${u.dueText(t.dueAt)})</dd><dt>Lisensi</dt><dd>${u.esc(b.digital.rights)}</dd><dt>Penanda</dt><dd>${(t.bookmarks || []).length} halaman</dd></dl>${t.note ? `<p class="small muted">${u.esc(t.note)}</p>` : ""}`,
      actions: [
        { label: "Tutup", variant: "secondary" },
        { label: "Buka Reader", handler: () => L.router.go("/baca/" + t.id) },
      ],
    });
  }
  function locModal(t) {
    const b = svc.book(t.bookId);
    const br = svc.branch(t.branch);
    const cp = svc.copy(t.copyId);
    ui.modal({
      title:
        t.status === "Siap Diambil"
          ? "Lokasi Pengambilan"
          : "Lokasi & Pengembalian",
      size: "sm",
      body: `<p><strong>${u.esc(b.title)}</strong></p><dl class="kv"><dt>Cabang</dt><dd>${u.esc(br.name)}</dd><dt>Alamat</dt><dd>${u.esc(br.address)}</dd><dt>Jam layanan</dt><dd>${u.esc(br.hours)}</dd>${cp ? `<dt>Ruang / rak</dt><dd>${u.esc(cp.room)} · ${u.esc(cp.shelf)} · tingkat ${cp.level}</dd>` : ""}<dt>Kode klasifikasi</dt><dd>${u.esc(b.callNo)}</dd></dl><p class="small">Bawa kartu anggota (ID ${u.esc(svc.me().id)}). Peminjaman baru tercatat saat petugas menyerahkan buku.</p>`,
      actions: [{ label: "Tutup" }],
    });
  }
})(window.LAIBO);
