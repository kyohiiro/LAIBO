/* Akun, Pengaturan, Pusat Bantuan, Ketentuan & Privasi, halaman galat */
(function (L) {
  const u = L.u,
    icon = L.icon,
    c = L.c,
    svc = L.svc,
    ui = L.ui;

  /* ---------- Akun ---------- */
  L.pages.user.account = {
    render() {
      const m = svc.me();
      const s = svc.memberSummary(m.id);
      const tile = (href, n, lbl, warn) =>
        `<a class="stat-tile ${warn && n ? "warn" : ""}" href="${href}"><div class="num">${n}</div><div class="lbl">${lbl}</div></a>`;
      return `<div class="container">
        <section class="card profile-card"><span class="avatar lg">${u.esc(u.initials(m.name))}</span>
          <div class="p-info"><h1>${u.esc(m.name)}</h1><p class="muted mb-1">ID anggota: <strong>${u.esc(m.id)}</strong> · ${u.esc(m.email)}</p>
            <div class="row wrap">${ui.status(m.status)} <span class="badge badge-neutral no-dot">${u.esc(m.type)}</span><span class="label-sm">Bergabung ${u.fmtShort(m.joinedAt)}</span></div></div>
          <button type="button" class="btn btn-secondary" id="editProfile">${icon("edit", 16)} Edit Profil</button></section>
        <section class="section"><div class="panel-head"><h2>Ringkasan Aktivitas</h2></div>
          <div class="tile-grid">${tile("#/rak?tab=digital", s.digital, "Pinjaman digital aktif")}${tile("#/rak?tab=fisik", s.reservations, "Reservasi buku fisik aktif")}${tile("#/rak?tab=antrean", s.queue, "Antrean aktif")}${tile("#/rak?tab=fisik", s.dueSoon, "Perlu dikembalikan segera (≤3 hari)", true)}${tile("#/rak?tab=fisik", s.borrowed, "Buku fisik sedang dipinjam")}${tile("#/rak?tab=riwayat", s.history, "Riwayat peminjaman")}</div>
          ${s.fines ? `<div class="alert alert-warning" style="margin-top:12px">${icon("alert", 18)}<div><strong>Catatan denda: ${u.rupiah(s.fines)}.</strong> Denda dihitung ${u.rupiah(svc.policy().finePerDay)}/hari.  Hubungi petugas untuk penyelesaian pada layanan nyata.</div></div>` : ""}</section>
        <section class="section"><div class="panel-head"><h2>Pintasan</h2></div>
          <div class="card flush"><div class="menu" style="position:static;box-shadow:none;border:0;animation:none;padding:6px;min-width:0">
            <a href="#/wishlist">${icon("heart", 18)} Wishlist <span class="muted small" style="margin-left:auto">${svc.wishlist().length} buku</span></a>
            <a href="#/notifikasi">${icon("bell", 18)} Notifikasi <span class="muted small" style="margin-left:auto">${svc.unreadCount()} belum dibaca</span></a>
            <a href="#/pengaturan">${icon("settings", 18)} Pengaturan</a><a href="#/bantuan">${icon("help", 18)} Pusat Bantuan</a><button type="button" data-logout>${icon("logout", 18)} Keluar</button></div></div></section>
      </div>`;
    },
    mount(el) {
      el.querySelector("#editProfile").addEventListener("click", () => {
        const m = svc.me();
        ui.modal({
          title: "Edit Profil",
          size: "sm",
          body: `<form id="pf" novalidate>${c.field({ id: "pname", label: "Nama tampilan", value: m.name, required: true })}<p class="small muted">Email tidak dapat diubah dari halaman ini.</p></form>`,
          actions: [
            { label: "Batal", variant: "secondary" },
            {
              label: "Simpan",
              handler: (ctrl) => {
                const v = ctrl.el.querySelector("#pname").value.trim();
                if (v.length < 3) {
                  c.setError(ctrl.el, "pname", "Nama minimal 3 karakter.");
                  return false;
                }
                L.store.commit(() => {
                  m.name = v;
                });
                ui.toast("Profil diperbarui.", "success");
                L.router.refresh();
              },
            },
          ],
        });
      });
    },
  };

  /* ---------- Pengaturan ---------- */
  const FONTS = {
    serif: ["Serif (Georgia)", 'Georgia, "Times New Roman", serif'],
    sans: ["Sans-serif (Inter)", "Inter, system-ui, sans-serif"],
    mono: ["Monospace", '"Courier New", ui-monospace, monospace'],
  };
  const BGS = {
    white: ["Putih", "#FFFFFF", "#182238"],
    sepia: ["Krem", "#F4ECD8", "#3B2F1E"],
    gray: ["Abu-abu", "#E6E8EC", "#1C2433"],
    dark: ["Gelap", "#101827", "#E3E8F2"],
  };
  L.READER_FONTS = FONTS;
  L.READER_BGS = BGS;

  /* opts.lang (opsional, hanya dari reader): { value: 'original'|'id', originalLabel, hasTranslation } → tampilkan "Bahasa Bacaan" */
  function readerControls(r, opts) {
    const lg = opts && opts.lang;
    const langField = lg
      ? `<div class="field" id="rd-lang-field"><span class="lbl">Bahasa Bacaan</span><div class="segmented" role="group" aria-label="Bahasa Bacaan"><button type="button" data-lang="original" aria-pressed="${lg.value === "original"}">Bahasa Asli</button><button type="button" data-lang="id" aria-pressed="${lg.value === "id"}"${lg.hasTranslation ? "" : ' disabled aria-disabled="true"'}>Bahasa Indonesia</button></div><p class="small muted" style="margin:6px 0 0">Bahasa asli buku ini: ${String(lg.originalLabel).replace(/[&<>"]/g, "")}.${lg.hasTranslation ? "" : " Terjemahan Bahasa Indonesia belum tersedia."}</p></div>`
      : "";
    const range = (id, label, min, max, step, val, unit) =>
      `<div class="field"><label for="${id}">${label}: <output id="${id}-o">${val}${unit}</output></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></div>`;
    return `${langField}${range("rd-size", "Ukuran teks", 14, 28, 1, r.size, " px")}
      <div class="field"><label for="rd-font">Jenis font reader</label><select id="rd-font">${Object.entries(
        FONTS,
      )
        .map(
          ([k, v]) =>
            `<option value="${k}"${r.font === k ? " selected" : ""}>${v[0]}</option>`,
        )
        .join("")}</select></div>
      ${range("rd-lh", "Jarak baris", 1.3, 2.2, 0.05, r.lh, "")}${range("rd-margin", "Margin halaman", 0, 48, 4, r.margin, " px")}
      <div class="field"><span class="lbl">Warna latar &amp; teks halaman</span><div class="chip-row" role="group" aria-label="Warna halaman">${Object.entries(
        BGS,
      )
        .map(
          ([k, v]) =>
            `<button type="button" class="chip" data-bg="${k}" aria-pressed="${r.bg === k}" style="background:${v[1]};color:${v[2]};border-color:var(--color-border)">${v[0]}</button>`,
        )
        .join("")}</div></div>
      <div class="field"><span class="lbl">Mode halaman</span><div class="segmented" role="group" aria-label="Mode halaman"><button type="button" data-mode="page" aria-pressed="${r.mode === "page"}">Per halaman</button><button type="button" data-mode="scroll" aria-pressed="${r.mode === "scroll"}">Gulir</button></div></div>`;
  }
  /* sambungkan kontrol pengaturan membaca ke preferensi; onChange dipanggil setelah setiap perubahan */
  /* opts.onLang(variant) (opsional) dipanggil saat pembaca memilih Bahasa Asli / Bahasa Indonesia di reader */
  L.wireReaderControls = function (root, onChange, opts) {
    const upd = (patch) => {
      L.store.setPrefs({ reader: patch });
      if (onChange) onChange(L.store.prefs().reader);
    };
    [
      ["rd-size", "size", " px", Number],
      ["rd-lh", "lh", "", Number],
      ["rd-margin", "margin", " px", Number],
    ].forEach(([id, key, unit, cast]) => {
      const el = root.querySelector("#" + id);
      if (!el) return;
      el.addEventListener("input", () => {
        root.querySelector("#" + id + "-o").textContent = el.value + unit;
        upd({ [key]: cast(el.value) });
      });
    });
    const f = root.querySelector("#rd-font");
    if (f) f.addEventListener("change", () => upd({ font: f.value }));
    root.addEventListener("click", (e) => {
      const bg = e.target.closest("[data-bg]"),
        md = e.target.closest("[data-mode]"),
        lg = e.target.closest("[data-lang]");
      if (lg && !lg.disabled && opts && opts.onLang) {
        root
          .querySelectorAll("[data-lang]")
          .forEach((x) => x.setAttribute("aria-pressed", String(x === lg)));
        opts.onLang(lg.dataset.lang);
      }
      if (bg) {
        root
          .querySelectorAll("[data-bg]")
          .forEach((x) => x.setAttribute("aria-pressed", String(x === bg)));
        upd({ bg: bg.dataset.bg });
      }
      if (md) {
        root
          .querySelectorAll("[data-mode]")
          .forEach((x) => x.setAttribute("aria-pressed", String(x === md)));
        upd({ mode: md.dataset.mode });
      }
    });
  };
  L.readerControlsHtml = readerControls;
  L.readerStyle = (r) => {
    const bg = BGS[r.bg] || BGS.white;
    return `--rd-bg:${bg[1]};--rd-fg:${bg[2]};--rd-font:${(FONTS[r.font] || FONTS.serif)[1]};--rd-size:${r.size}px;--rd-lh:${r.lh};--rd-margin:${r.margin}px`;
  };

  L.pages.user.settings = {
    render() {
      const p = L.store.prefs();
      const r = p.reader;
      const m = svc.me();
      const sw = (id, label, sub, on, dis) =>
        `<div class="setting-row"><div class="s-text"><b>${label}</b><span>${sub}</span></div><label class="switch"><input type="checkbox" id="${id}" ${on ? "checked" : ""} ${dis ? "disabled" : ""} aria-label="${label}"><span class="track"></span></label></div>`;
      return `<div class="container" style="max-width:820px">${c.pageHead("Pengaturan", "Atur tampilan aplikasi, pengalaman membaca, dan akun Anda.")}
        <section class="card settings-group"><h2>Umum</h2>
          <div class="setting-row stack-sm"><div class="s-text"><b>Tema aplikasi</b><span>Berlaku untuk seluruh antarmuka. Tema halaman reader diatur terpisah di bawah.</span></div>
            <div class="segmented s-ctl" role="group" aria-label="Tema">${[
              ["light", "Terang"],
              ["dark", "Gelap"],
              ["system", "Ikuti Sistem"],
            ]
              .map(
                (t) =>
                  `<button type="button" data-theme="${t[0]}" aria-pressed="${p.theme === t[0]}">${t[1]}</button>`,
              )
              .join("")}</div></div>
          <div class="setting-row"><div class="s-text"><b>Bahasa</b><span>Tetapkan bahasa.</span></div><select class="select s-ctl" id="lang" aria-label="Bahasa" style="width:auto"><option value="id" selected>Bahasa Indonesia</option><option value="en" disabled>English (belum tersedia)</option></select></div>
          <h3 style="margin:14px 0 0">Notifikasi</h3>
          ${sw("n-status", "Status transaksi", "Reservasi diterima, siap diambil, peminjaman selesai.", p.notifOn.status)}${sw("n-reminder", "Pengingat pengembalian", "Tanggal jatuh tempo dan sisa waktu.", p.notifOn.reminder)}${sw("n-queue", "Antrean tersedia", "Saat buku yang Anda tunggu tersedia.", p.notifOn.queue)}${sw("n-info", "Informasi perpustakaan", "Jam layanan, hari libur, pengumuman.", p.notifOn.info)}${sw("n-sec", "Aktivitas akun (keamanan)", "Selalu aktif.", true, true)}
        </section>
        <section class="card settings-group"><h2>Tampilan Membaca</h2>
          <div class="form-grid cols-2"><div>${readerControls(r)}</div>
          <div><span class="lbl" style="font-weight:700;font-size:13.5px">Pratinjau</span><div class="reading-preview" id="rdPrev" style="${L.readerStyle(r)};background:var(--rd-bg);color:var(--rd-fg);font-family:var(--rd-font);font-size:var(--rd-size);line-height:var(--rd-lh);padding:16px var(--rd-margin)"><p style="margin:0">Pagi itu, perpustakaan masih lengang. Cahaya menembus jendela dan jatuh di atas rak-rak yang tersusun rapi, seakan mengundang siapa pun untuk memilih satu buku dan duduk sebentar.</p></div></div></div></section>
        <section class="card settings-group"><h2>Privasi & Akun</h2>
          <div class="setting-row"><div class="s-text"><b>Kebijakan Privasi</b><span>Data apa yang dikumpulkan dan untuk apa.</span></div><a class="btn btn-secondary btn-sm" href="#/privasi">Buka</a></div>
          <div class="setting-row"><div class="s-text"><b>Ketentuan Layanan</b><span>Aturan penggunaan koleksi, peminjaman, dan reservasi.</span></div><a class="btn btn-secondary btn-sm" href="#/ketentuan">Buka</a></div>
          <div class="setting-row"><div class="s-text"><b>Sesi &amp; perangkat</b><span>Perangkat yang sedang dipakai.</span></div><button type="button" class="btn btn-secondary btn-sm" id="sessions">Lihat</button></div>
          <div class="setting-row"><div class="s-text"><b>Hapus riwayat pencarian &amp; bacaan</b><span>Hanya riwayat pencarian dan progres baca lokal. <strong>Riwayat transaksi peminjaman tidak ikut terhapus</strong> karena diperlukan untuk operasional dan audit.</span></div><button type="button" class="btn btn-danger-outline btn-sm" id="clearHist">Hapus</button></div>
          <div class="setting-row"><div class="s-text"><b>Keluar akun</b><span>Mengakhiri sesi ini.</span></div><button type="button" class="btn btn-secondary btn-sm" data-logout>${icon("logout", 16)} Keluar</button></div></section>
        <section class="card settings-group"><h2>Bantuan</h2>
          <div class="setting-row"><div class="s-text"><b>Pusat Bantuan &amp; hubungi petugas</b><span>Percakapan dengan petugas.</span></div><a class="btn btn-secondary btn-sm" href="#/bantuan">Buka</a></div>
          <div class="setting-row"><div class="s-text"><b>FAQ</b><span>Pertanyaan yang sering diajukan.</span></div><a class="btn btn-secondary btn-sm" href="#/bantuan?faq=1">Lihat FAQ</a></div></section>
        <section class="card settings-group"><h2>Tentang LAIBO</h2>
          <dl class="kv"><dt>Versi</dt><dd>1.0 (27 November 2026)</dd><dt>Tagline</dt><dd><em>Your Library, Anywhere.</em></dd><dt>Teknologi</dt><dd>HTML, CSS, dan JavaScript Vanilla tanpa database.</dd><dt>Data</dt><dd>Seluruh judul, anggota, dan transaksi adalah data fiktif yang tersimpan di localStorage browser ini.</dd><dt>Kredit</dt><dd>Dirancang berdasarkan ide Briliant, Afi, Satria, Sayyid, Namura, Dava😹.</dd></dl>
          <button type="button" class="btn btn-danger-outline btn-sm" id="resetDemo" style="margin-top:10px">${icon("refresh", 16)} Setel Ulang Data</button></section>
      </div>`;
    },
    mount(el) {
      el.querySelectorAll("[data-theme]").forEach((b) =>
        b.addEventListener("click", () => {
          L.theme.set(b.dataset.theme);
          el.querySelectorAll("[data-theme]").forEach((x) =>
            x.setAttribute("aria-pressed", String(x === b)),
          );
          const tb = document.querySelector("[data-theme-toggle]");
          if (tb)
            tb.innerHTML = icon(L.theme.resolved() === "dark" ? "sun" : "moon");
        }),
      );
      ["status", "reminder", "queue", "info"].forEach((k) => {
        const i = el.querySelector("#n-" + k);
        i.addEventListener("change", () => {
          L.store.setPrefs({ notifOn: { [k]: i.checked } });
          ui.toast("Preferensi notifikasi disimpan.");
        });
      });
      const prev = el.querySelector("#rdPrev");
      L.wireReaderControls(el, (r) => {
        prev.setAttribute(
          "style",
          L.readerStyle(r) +
            ";background:var(--rd-bg);color:var(--rd-fg);font-family:var(--rd-font);font-size:var(--rd-size);line-height:var(--rd-lh);padding:16px var(--rd-margin)",
        );
      });
      el.querySelector("#sessions").addEventListener("click", () =>
        ui.modal({
          title: "Sesi & Perangkat",
          size: "sm",
          body: `<ul class="list-plain"><li><div class="l-main"><strong>Perangkat ini</strong><div class="l-sub">Browser saat ini · aktif sekarang</div></div>${ui.badge("Saat ini", "success")}</li></ul>`,
          actions: [{ label: "Tutup" }],
        }),
      );
      el.querySelector("#clearHist").addEventListener("click", () =>
        ui.confirm({
          title: "Hapus riwayat pencarian & bacaan?",
          message:
            "Riwayat pencarian dan progres baca lokal akan dihapus. <strong>Riwayat transaksi peminjaman tidak dihapus.</strong>",
          confirmLabel: "Hapus Riwayat",
          danger: true,
          onConfirm: () => {
            svc.clearSearchHistory();
            L.store.commit(() => {
              svc.myTx("digital").forEach((t) => {
                t.progress = 0;
                t.bookmarks = [];
              });
            });
            ui.toast(
              "Riwayat pencarian dan progres baca dihapus. Transaksi tidak terpengaruh.",
              "success",
            );
          },
        }),
      );
      el.querySelector("#resetDemo").addEventListener("click", () =>
        ui.confirm({
          title: "Setel ulang data?",
          message:
            "Semua perubahan (pinjaman, reservasi, wishlist, akun baru) dikembalikan ke data awal. Preferensi tema dan reader dipertahankan.",
          confirmLabel: "Setel Ulang",
          danger: true,
          onConfirm: () => {
            L.store.reset();
            L.store.setSession({ role: "member", id: L.svc.demoMemberId() });
            L.store.flag("terms-accepted", null);
            ui.toast("Data disetel ulang.", "success");
            L.router.go("/beranda");
          },
        }),
      );
    },
  };

  /* ---------- Pusat Bantuan  ---------- */
  const FAQ = [
    [
      "Apa beda Pinjam Digital dan Reservasi Buku Fisik?",
      "Pinjam Digital memberi akses baca di reader web selama masa pinjam. Reservasi Buku Fisik memesan eksemplar cetak; buku tetap diambil dan dikembalikan langsung di perpustakaan, dan peminjaman tercatat setelah petugas menyerahkan buku.",
    ],
    [
      "Kenapa tombol berubah menjadi “Masuk Antrean”?",
      "Karena lisensi digital atau eksemplar fisik sedang habis. Anda akan diberi notifikasi saat giliran Anda tiba.",
    ],
    [
      "Apakah reservasi berarti buku sudah dipinjam?",
      "Belum. Status baru berubah menjadi Sedang Dipinjam setelah petugas mencatat penyerahan buku.",
    ],
    [
      "Bagaimana memperpanjang pinjaman?",
      "Buka Rak Saya → Reservasi Fisik → Perpanjang, selama belum terlambat dan tidak ada antrean.",
    ],
  ];
  const QUICK = [
    [
      "Cara memperpanjang pinjaman",
      "Bagaimana cara memperpanjang pinjaman fisik saya?",
      "Buka Rak Saya → Reservasi Fisik lalu pilih Perpanjang. Perpanjangan tidak tersedia bila buku terlambat atau ada antrean (kebijakan: 1 kali).",
    ],
    [
      "Reservasi belum disetujui",
      "Reservasi saya masih “Menunggu Persetujuan”. Berapa lama?",
      "Judul tertentu memerlukan persetujuan petugas. Anda akan menerima notifikasi saat statusnya menjadi Siap Diambil.",
    ],
    [
      "Buku digital tidak bisa dibuka",
      "Reader tidak menampilkan buku digital saya.",
      "Coba muat ulang halaman dan pastikan masa pinjam masih aktif di Rak Digital. Jika berlanjut, petugas akan memeriksa file dan lisensinya.",
    ],
  ];
  L.pages.user.help = {
    render(ctx) {
      const tickets = svc
        .myTickets()
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      const t = tickets.find((x) => x.id === ctx.query.t) || tickets[0];
      const stat = t ? svc.memberStatusLabel(t) : "";
      return `<div class="container" style="max-width:860px"><a href="#/akun" class="small row" style="gap:4px;margin-bottom:8px">${icon("arrow-left", 16)} Kembali ke Akun</a>
        ${c.pageHead("Pusat Bantuan", "Hubungi petugas perpustakaan atau baca pertanyaan umum.")}
        <div class="card" style="margin-top:14px"><div class="panel-head"><h2>Percakapan ${t ? ui.status(stat === "Dibalas" ? "Dibalas" : stat === "Selesai" ? "Selesai" : "Menunggu") : ""}</h2><button type="button" class="btn btn-secondary btn-sm" id="newTicket">${icon("plus", 16)} Percakapan Baru</button></div>
          ${tickets.length > 1 ? `<label class="sr-only" for="tsel">Pilih percakapan</label><select id="tsel" class="select mb-1">${tickets.map((x) => `<option value="${x.id}"${t && x.id === t.id ? " selected" : ""}>${u.esc(x.subject)} — ${svc.memberStatusLabel(x)}</option>`).join("")}</select>` : ""}
          ${
            t
              ? `<p class="small muted mb-1">${u.esc(t.subject)} · ${t.id}</p><div class="chat" id="chat" tabindex="0" aria-label="Isi percakapan">${t.messages.map((m) => `<div class="msg ${m.from === "member" ? "me" : "staff"} ${m.sim ? "sim" : ""}">${u.esc(m.text)}<span class="m-meta">${m.from === "member" ? "Anda" : "Petugas" + (m.sim ? "" : "")} · ${u.fmtDateTime(m.at)}</span></div>`).join("")}</div>
          <div class="quick-replies" aria-label="Balasan cepat">${QUICK.map((q, i) => `<button type="button" class="chip" data-quick="${i}">${q[0]}</button>`).join("")}</div>
          <form class="chat-input" id="chatForm"><label class="sr-only" for="chatMsg">Pesan</label><input id="chatMsg" class="input" placeholder="Tulis pesan Anda" ${t.status === "Selesai" ? "disabled" : ""}><button class="btn" type="submit" ${t.status === "Selesai" ? "disabled" : ""}>${icon("send", 16)} Kirim</button></form>`
              : c.empty({
                  icon: "message",
                  title: "Belum ada percakapan",
                  text: "Mulai percakapan baru untuk mengajukan pertanyaan atau keberatan.",
                  action: "",
                })
          }
        </div>
        <section class="section"><div class="panel-head"><h2>Jam Layanan Bantuan</h2></div><div class="card"><p class="mb-1">${L.BRANCHES.map((b) => `<strong>${u.esc(b.name)}:</strong> ${u.esc(b.hours)}`).join("<br>")}</p><p class="small muted mb-0">Jam layanan dapat berbeda pada hari libur nasional.</p></div></section>
        <section class="section" id="faq"><div class="panel-head"><h2>FAQ</h2></div><div class="accordion">${FAQ.map((f) => `<details><summary>${f[0]}</summary><div class="acc-body">${f[1]}</div></details>`).join("")}</div></section></div>`;
    },
    mount(el, ctx) {
      if (ctx.query.faq) {
        const f = el.querySelector("#faq");
        if (f) f.scrollIntoView();
      }
      const chat = el.querySelector("#chat");
      if (chat) chat.scrollTop = chat.scrollHeight;
      const sel = el.querySelector("#tsel");
      if (sel)
        sel.addEventListener("change", () => {
          L.router.setQuery({ t: sel.value });
          L.router.refresh();
        });
      const cur =
        svc
          .myTickets()
          .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
          .find((x) => x.id === ctx.query.t) ||
        svc
          .myTickets()
          .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))[0];
      const form = el.querySelector("#chatForm");
      if (form)
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const v = form.chatMsg.value.trim();
          if (!v) return;
          svc.addTicketMessage(cur.id, "member", v, false);
          L.router.refresh();
          ui.toast("Pesan disimpan di browser ini.");
        });
      el.querySelectorAll("[data-quick]").forEach((b) =>
        b.addEventListener("click", () => {
          const q = QUICK[Number(b.dataset.quick)];
          svc.addTicketMessage(cur.id, "member", q[1], false);
          svc.addTicketMessage(cur.id, "staff", q[2], true);
          L.router.refresh();
        }),
      );
      el.querySelector("#newTicket").addEventListener("click", () =>
        ui.modal({
          title: "Percakapan Baru",
          body: `<form novalidate>${c.field({ id: "tsub", label: "Subjek", required: true })}${c.field({ id: "tmsg", label: "Pesan", type: "textarea", required: true })}</form>`,
          actions: [
            { label: "Batal", variant: "secondary" },
            {
              label: "Simpan Pesan",
              handler: (ctrl) => {
                const r = svc.memberCreateTicket(
                  ctrl.el.querySelector("#tsub").value,
                  ctrl.el.querySelector("#tmsg").value,
                );
                if (!r.ok) {
                  ui.result(r);
                  return false;
                }
                ui.result(r);
                L.router.setQuery({ t: r.ticket.id });
                L.router.refresh();
              },
            },
          ],
        }),
      );
    },
  };

  /* ---------- Ketentuan Layanan & Privasi ---------- */
  L.pages.user.terms = {
    render() {
      const p = svc.policy();
      const sec = [
        [
          "Keanggotaan dan akun",
          "Data akun yang Anda berikan harus benar. Anda bertanggung jawab menjaga akses akun Anda.",
        ],
        [
          "Penggunaan koleksi",
          "Koleksi digunakan sesuai fungsi dan hak akses. Konten digital tidak boleh disalin atau disebarluaskan tanpa izin.",
        ],
        [
          "Peminjaman digital",
          "Masa akses, batas lisensi, antrean, dan tata cara pengembalian mengikuti informasi pada halaman koleksi.",
        ],
        [
          "Reservasi fisik",
          "Reservasi bukan berarti buku sudah di tangan Anda; pengambilan mengikuti konfirmasi, jam layanan, dan batas waktu pengambilan.",
        ],
        [
          "Pengembalian dan keterlambatan",
          "Tanggal jatuh tempo, ketentuan perpanjangan, denda, atau pembatasan layanan ditampilkan sebelum/ketika transaksi dilakukan.",
        ],
        [
          "Kondisi buku",
          "Anda wajib menjaga koleksi fisik dan melaporkan kerusakan atau kehilangan kepada petugas.",
        ],
        [
          "Perilaku dan penegakan aturan",
          "Penyalahgunaan layanan dapat ditindaklanjuti secara proporsional, dengan alasan yang jelas dan saluran keberatan/bantuan.",
        ],
        [
          "Privasi",
          "Lihat Kebijakan Privasi untuk data yang dikumpulkan, tujuan, akses, dan masa simpan.",
        ],
        [
          "Gangguan layanan dan perubahan kebijakan",
          "Anda diberi informasi jika layanan atau ketentuan berubah.",
        ],
      ];
      return `<div class="container" style="max-width:820px">${c.pageHead("Ketentuan Layanan", "Ketentuan penggunaan layanan perpustakaan LAIBO.")}
        <div class="alert alert-warning">${icon("info", 18)}<div><strong>Kebijakan Peminjaman.</strong> Kebijakan berbeda antarperpustakaan; misalnya <a href="https://dispusip.jakarta.go.id/dinas/library/services/layanan-stationary" target="_blank" rel="noopener">Layanan Perpustakaan Jakarta</a> dan <a href="https://perpustakaan.unas.ac.id/regulasi/" target="_blank" rel="noopener">Tata Tertib Cyber Library Universitas Nasional</a> menetapkan aturan masing-masing.</div></div>
        <ol class="mt-2" style="padding-left:20px">${sec.map((s) => `<li style="margin-bottom:10px"><strong>${s[0]}.</strong> ${s[1]}</li>`).join("")}</ol>
        <h2>Nilai Kebijakan</h2><div class="table-wrap"><table class="data-table" style="min-width:420px"><thead><tr><th>Ketentuan</th><th>Nilai</th></tr></thead><tbody>
          <tr><td>Maksimal pinjaman digital aktif</td><td>${p.maxDigital}</td></tr><tr><td>Maksimal reservasi + pinjaman fisik aktif</td><td>${p.maxPhysical}</td></tr><tr><td>Masa pinjam buku fisik</td><td>${p.physicalLoanDays} hari</td></tr><tr><td>Perpanjangan</td><td>${p.renewalMax} kali (jika tanpa antrean &amp; belum terlambat)</td></tr><tr><td>Batas pengambilan reservasi</td><td>${p.pickupDays} hari</td></tr><tr><td>Batas konfirmasi giliran antrean</td><td>${p.queueOfferDays} hari</td></tr><tr><td>Denda keterlambatan</td><td>${u.rupiah(p.finePerDay)} per hari</td></tr></tbody></table></div>
        <p class="small muted mt-2">Pembayaran denda dilakukan langsung di perpustakaan.</p></div>`;
    },
  };
  L.pages.user.privacy = {
    render() {
      return `<div class="container" style="max-width:820px">${c.pageHead("Kebijakan Privasi", "Ketentuan penggunaan layanan perpustakaan LAIBO.")}
        <div class="alert alert-info">${icon("info", 18)}<div>Data akun Anda disimpan di browser ini dan tidak dikirim ke server.</div></div>
        <h2 class="mt-2">Data yang dikumpulkan</h2><ul><li>Nama tampilan dan email tersamar untuk akun.</li><li>Wishlist, riwayat pencarian, progres baca, dan transaksi.</li><li>Preferensi tema dan pengaturan reader.</li><li><strong>Tidak</strong> menyimpan kata sandi, token, atau data pribadi sensitif.</li></ul>
        <h2>Tujuan</h2><p>Mendukung layanan peminjaman, reservasi, dan membaca.</p><h2>Siapa yang dapat mengakses</h2><p>Hanya Anda di browser ini. Petugas berwenang mengakses data operasional sesuai peran.</p><h2>Masa simpan</h2><p>Sampai Anda menghapus data situs atau memakai “Setel Ulang Data” di Pengaturan. Riwayat transaksi disimpan sesuai kebutuhan operasional dan audit.</p></div>`;
    },
  };

  /* ---------- Halaman galat ---------- */
  L.pages.notFound = {
    render() {
      return `<div class="container">${c.empty({ icon: "search", title: "Halaman tidak ditemukan", text: "Alamat yang Anda buka tidak tersedia. Periksa kembali tautannya atau kembali ke halaman utama.", action: '<a class="btn" href="#/">Kembali ke Awal</a>' })}</div>`;
    },
  };
  L.pages.denied = {
    render() {
      return `<div class="container">${c.empty({ icon: "lock", title: "Akses terbatas", text: "Halaman ini hanya dapat dibuka oleh Administrator. Petugas dapat menghubungi Administrator bila memerlukan perubahan.", action: '<a class="btn" href="#/admin">Ke Dashboard</a>' })}</div>`;
    },
  };
})(window.LAIBO);
