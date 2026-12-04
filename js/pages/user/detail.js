/* Detail buku: jalur digital vs fisik dipisahkan, aksi eksplisit, tab informasi */
(function (L) {
  const u = L.u,
    icon = L.icon,
    c = L.c,
    svc = L.svc,
    ui = L.ui;

  function apa(b) {
    const parts = b.author
      .replace(/\b(Dr|Prof|Ir)\.\s*/g, "")
      .replace(/,\s*M\.[A-Za-z.]+/g, "")
      .trim()
      .split(/\s+/);
    const last = parts.pop();
    const ini = parts.map((p) => p[0].toUpperCase() + ".").join(" ");
    return `${last}${ini ? ", " + ini : ""} (${b.publishedYear || "t.t."}). ${b.title}.${b.publisher && b.publisher !== "—" ? " " + b.publisher + "." : ""}`;
  }

  /* Panel lipat "Pinjam Digital" / "Reservasi Buku Fisik": judul panel menjadi <button aria-expanded>, isi dibungkus .acq-body.
     Di layar ≤ 759px panel tertutup awalnya (initAcc); di tablet/desktop selalu terbuka dan tombol tidak aktif. */
  let accOff = null;
  function accordion(html, key) {
    const m = html.match(
      /^<div class="(acq-card[^"]*)"><div class="acq-head">([\s\S]*?)<\/div>([\s\S]*)<\/div>$/,
    );
    if (!m) return html;
    const id = "acq-" + key;
    return `<div class="${m[1]}" data-acc="${key}"><h3 class="acq-h"><button type="button" class="acq-head acq-toggle" id="${id}-btn" aria-expanded="true" aria-controls="${id}-body">${m[2]}<span class="acq-chev" aria-hidden="true">${icon("chevron-down", 18)}</span></button></h3><div class="acq-body" id="${id}-body" role="region" aria-labelledby="${id}-btn"><div class="acq-body-in">${m[3]}</div></div></div>`;
  }
  function initAcc(root) {
    const mq = window.matchMedia("(max-width: 759px)");
    const cards = [...root.querySelectorAll(".acq-card[data-acc]")];
    const set = (card, open, instant) => {
      const btn = card.querySelector(".acq-toggle");
      const body = card.querySelector(".acq-body");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      card.classList.toggle("is-collapsed", !open);
      if (instant) card.classList.add("no-anim");
      if (open) body.removeAttribute("inert");
      else body.setAttribute("inert", "");
      if (instant)
        requestAnimationFrame(() =>
          requestAnimationFrame(() => card.classList.remove("no-anim")),
        );
    };
    const apply = () =>
      cards.forEach((card) => {
        card.classList.toggle("acc-on", mq.matches);
        set(card, !mq.matches, true);
        card.querySelector(".acq-toggle").disabled = false;
        card.querySelector(".acq-toggle").tabIndex = mq.matches ? 0 : -1;
      });
    cards.forEach((card) =>
      card.querySelector(".acq-toggle").addEventListener("click", () => {
        if (!mq.matches) return;
        set(card, card.classList.contains("is-collapsed"), false);
      }),
    );
    apply();
    if (mq.addEventListener) mq.addEventListener("change", apply);
    else mq.addListener(apply);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", apply);
      else mq.removeListener(apply);
    };
  }
  function digitalCard(b, m) {
    const di = svc.digitalInfo(b.id);
    const mine = svc.activeLoanOf(b.id, "digital");
    const offer = svc.myQueueEntry(b.id, "digital");
    if (!di.enabled)
      return `<div class="acq-card off"><div class="acq-head">${icon("tablet", 20)} Pinjam Digital</div><p class="muted small mb-0">Judul ini tidak memiliki versi digital. Anda dapat mereservasi buku fisik.</p><button class="btn" disabled>Tidak Tersedia</button></div>`;
    const blocked = m.status !== "aktif";
    let action;
    if (mine)
      action = `<a class="btn" href="#/baca/${mine.id}">${icon("book", 18)} Baca di Reader</a><a class="small" href="#/rak?tab=digital">Sudah dipinjam sampai ${u.fmtShort(mine.dueAt)} — lihat Rak Digital</a>`;
    else if (blocked)
      action = `<button class="btn" disabled>Pinjam Digital</button><span class="small muted">Akun ${m.status}: peminjaman dinonaktifkan.</span>`;
    else if (offer && offer.status === "Tersedia")
      action = `<button class="btn" data-act="borrow-digital">Pinjam Digital (giliran Anda)</button><span class="small">Konfirmasi sebelum ${u.fmtShort(offer.offerDeadline)}.</span>`;
    else if (offer)
      action = `<button class="btn" disabled>Dalam Antrean — posisi ${svc.queuePosition(offer)}</button><a class="small" href="#/rak?tab=antrean">Lihat antrean saya</a>`;
    else if (di.available > 0)
      action = `<button class="btn" data-act="borrow-digital">Pinjam Digital</button>`;
    else
      action = `<button class="btn" data-act="queue-digital">Masuk Antrean</button><span class="small muted">Lisensi sedang habis dipakai.</span>`;
    return `<div class="acq-card"><div class="acq-head">${icon("tablet", 20)} Pinjam Digital ${di.available > 0 ? ui.badge("Tersedia", "success") : ui.badge("Lisensi penuh", "warning")}</div>
      <ul><li>Lisensi tersedia: <b>${di.available} dari ${di.total}</b></li><li>Masa pinjam: <b>${b.digital.loanDays} hari</b> · dibaca di reader web</li><li>Antrean digital: <b>${di.queue} orang</b></li></ul>${action}</div>`;
  }
  function physCard(b, m) {
    if (!b.formats.includes("physical"))
      return `<div class="acq-card off"><div class="acq-head">${icon("building", 20)} Reservasi Buku Fisik</div><p class="muted small mb-0">Judul ini hanya tersedia dalam versi digital.</p><button class="btn" disabled>Tidak Tersedia</button></div>`;
    const pi = svc.physInfo(b.id);
    const mine = svc.activeLoanOf(b.id, "physical");
    const offer = svc.myQueueEntry(b.id, "physical");
    const blocked = m.status !== "aktif";
    let action;
    if (mine)
      action = `<button class="btn" disabled>${u.esc(mine.status)}</button><a class="small" href="#/rak?tab=fisik">Lihat status di Rak Saya</a>`;
    else if (blocked)
      action = `<button class="btn" disabled>Reservasi Buku Fisik</button><span class="small muted">Akun ${m.status}: reservasi dinonaktifkan.</span>`;
    else if (offer && offer.status === "Tersedia")
      action = `<button class="btn" data-act="reserve">Reservasi Buku Fisik (giliran Anda)</button><span class="small">Konfirmasi sebelum ${u.fmtShort(offer.offerDeadline)}.</span>`;
    else if (offer)
      action = `<button class="btn" disabled>Dalam Antrean — posisi ${svc.queuePosition(offer)}</button><a class="small" href="#/rak?tab=antrean">Lihat antrean saya</a>`;
    else if (pi.available > 0)
      action = `<button class="btn" data-act="reserve">Reservasi Buku Fisik</button>`;
    else if (pi.borrowed + pi.reserved > 0)
      action = `<button class="btn" data-act="queue-physical">Masuk Antrean</button><span class="small muted">Semua eksemplar sedang dipinjam/direservasi.</span>`;
    else
      action = `<button class="btn" disabled>Tidak Tersedia</button><span class="small muted">Tidak ada eksemplar yang dapat dipinjamkan saat ini.</span>`;
    return `<div class="acq-card"><div class="acq-head">${icon("building", 20)} Reservasi Buku Fisik ${pi.available > 0 ? ui.badge("Tersedia", "success") : ui.badge("Ikut Antrean", "warning")}</div>
      <ul><li>Eksemplar tersedia: <b>${pi.available}</b> · dipinjam: <b>${pi.borrowed}</b>${pi.reserved ? ` · direservasi: <b>${pi.reserved}</b>` : ""}${pi.repair ? ` · dalam perbaikan: <b>${pi.repair}</b>` : ""}</li>
      <li>${b.requiresApproval ? icon("alert", 14) + " <b>Persetujuan petugas diperlukan</b> sebelum reservasi dikonfirmasi." : "Tidak memerlukan persetujuan khusus."}</li><li>Antrean fisik: <b>${pi.queue} orang</b></li></ul>${action}</div>`;
  }

  function tabDesc(b) {
    const long = b.synopsis.length > 200;
    return `<p class="synopsis ${long ? "collapsed" : ""}" id="syn">${u.esc(b.synopsis)}</p>${long ? '<button type="button" class="btn btn-ghost btn-sm" id="synToggle" aria-expanded="false">Baca selengkapnya</button>' : ""}`;
  }
  function tabDetail(b) {
    const rows = [
      ["Pengarang", b.author],
      ["Penerbit", b.publisher],
      b.publishedYear && ["Tahun terbit", b.publishedYear],
      b.isbn && ["ISBN", b.isbn],
      b.eisbn && ["e-ISBN", b.eisbn],
      [
        "Kategori",
        {
          html: b.categories
            .map((k) => L.catIconSvg(k, 16, 'class="cat-ico"') + u.esc(k))
            .join(", "),
        },
      ],
      ["Bidang ilmu", b.field],
      ["Bahasa", b.language],
      b.pages && ["Jumlah halaman", b.pages],
      [
        "Format",
        b.formats
          .map((f) =>
            f === "digital" ? "Digital (" + b.digital.format + ")" : "Cetak",
          )
          .join(" · "),
      ],
      b.digital && ["Ukuran file (digital)", b.digital.fileSizeMB + " MB"],
    ].filter(Boolean);
    return `<dl class="kv">${rows.map((r) => `<dt>${r[0]}</dt><dd>${r[1] && r[1].html ? r[1].html : u.esc(r[1])}</dd>`).join("")}</dl>
      <div class="citation-box"><strong>Sitasi (APA 7)</strong><p class="mb-1" id="citeText" style="margin-top:4px">${u.esc(apa(b))}</p><button type="button" class="btn btn-secondary btn-sm" id="copyCite">${icon("copy", 16)} Salin Sitasi</button> </div>`;
  }
  function tabReviews(b) {
    const rv = L.reviewsFor(b);
    return `<div class="row wrap mb-2"><span style="font-size:28px;font-weight:700;font-family:var(--font-display)">${b.rating.toFixed(1)}</span>${c.stars(b.rating, 18)}<span class="muted">${b.ratingCount} ulasan</span></div>
      ${rv.map((r) => `<div class="review">${c.avatar(r.name, "sm")}<div><div class="r-top"><strong>${u.esc(r.name)}</strong>${c.stars(r.rating, 13)}<span class="muted">${u.fmtShort(r.date)}</span></div><p>${u.esc(r.text)}</p></div></div>`).join("")}`;
  }
  function tabPhysical(b) {
    if (!b.formats.includes("physical"))
      return `<div class="alert alert-info">${icon("info", 18)}<div>Judul ini tidak memiliki koleksi fisik. Informasi lokasi rak hanya berlaku untuk buku cetak.</div></div>`;
    const cs = svc.copiesOf(b.id);
    const p = svc.policy();
    const branches = L.BRANCHES.filter((br) =>
      cs.some((x) => x.branch === br.id),
    );
    return `<div class="alert ${b.requiresApproval ? "alert-warning" : "alert-success"}">${icon(b.requiresApproval ? "alert" : "check", 18)}<div><strong>${b.physicalInfo.pickupNote}</strong>${b.physicalInfo.accessNote ? "<br>" + u.esc(b.physicalInfo.accessNote) : ""}</div></div>
      <dl class="kv" style="margin:14px 0"><dt>Kode klasifikasi</dt><dd>${u.esc(b.callNo)}</dd><dt>Batas pengambilan</dt><dd>${p.pickupDays} hari setelah reservasi dikonfirmasi <span class="label-sm">(kebijakan — dapat diubah)</span></dd><dt>Masa pinjam fisik</dt><dd>${p.physicalLoanDays} hari <span class="label-sm">(kebijakan)</span></dd></dl>
      ${branches
        .map(
          (
            br,
          ) => `<h3 style="margin-top:14px">${icon("pin", 16)} ${u.esc(br.name)}</h3><p class="small muted">${u.esc(br.address)}<br>${u.esc(br.hours)}</p>
        <div class="table-wrap"><table class="data-table" style="min-width:520px"><thead><tr><th>Ruang</th><th>Kode rak</th><th>Tingkat</th><th>Kondisi</th><th>Status</th></tr></thead><tbody>
        ${cs
          .filter((x) => x.branch === br.id)
          .map(
            (x) =>
              `<tr><td>${u.esc(x.room)}</td><td>${u.esc(x.shelf)}</td><td>${x.level}</td><td>${u.esc(x.condition)}</td><td>${ui.status(x.status)}</td></tr>`,
          )
          .join("")}</tbody></table></div>`,
        )
        .join("")}`;
  }

  L.pages.user.detail = {
    title: "Detail Buku",
    render(ctx) {
      const b = svc.book(ctx.params.id);
      const m = svc.me();
      if (!b || b.publishStatus !== "aktif")
        return `<div class="container">${c.empty({ icon: "book", title: "Buku tidak ditemukan", text: "Judul yang Anda cari tidak ada atau sedang disembunyikan dari katalog.", action: '<a class="btn" href="#/cari">Telusuri Koleksi</a>' })}</div>`;
      const a = svc.availability(b);
      const wished = svc.isWished(b.id);
      const similar = b.similar
        .map(svc.book)
        .filter((x) => x && x.publishStatus === "aktif")
        .slice(0, 6);
      const tabs = [
        ["desc", "Deskripsi"],
        ["detail", "Detail"],
        ["ulasan", "Ulasan"],
        ["fisik", "Informasi Buku Fisik"],
      ];
      return `<div class="container">
        <div class="detail-top"><button type="button" class="back-btn" data-back aria-label="Kembali ke halaman sebelumnya">${icon("arrow-left", 28)}</button></div>
        <article class="detail-frame" aria-label="Detail buku">
          <div class="detail-cover-wrap">${c.cover(b, "cover", true)}</div>
          <div class="detail-info">
            <h1>${u.esc(b.title)}</h1>
            <p style="font-size:16px;margin-bottom:8px">oleh <strong>${u.esc(b.author)}</strong></p>
            <div class="detail-meta"><span class="rating">${c.stars(b.rating)} ${b.rating.toFixed(1)} <span class="muted" style="font-weight:400">(${b.ratingCount} ulasan)</span></span><span class="sep"></span><span>${b.publishedYear}</span><span class="sep"></span><span>${b.pages} hlm</span></div>
            <div class="chip-row mb-1">${b.categories.map((k) => `<a class="chip chip-soft" href="#/cari?kat=${encodeURIComponent(k)}">${L.catIconSvg(k, 15)}${u.esc(k)}</a>`).join("")}</div>
            <div class="row wrap" style="margin:10px 0 4px"><span class="label-sm">Status:</span>${ui.badge(a.label, a.tone)} ${c.formatChips(b)}
              <button type="button" class="btn btn-secondary btn-sm" data-wish="${b.id}" aria-pressed="${wished}" style="margin-left:auto">${icon("heart", 18)} ${wished ? "Tersimpan di Wishlist" : "Simpan ke Wishlist"}</button></div>
            <section class="acquire" aria-label="Cara memperoleh">${accordion(digitalCard(b, m), "digital")}${accordion(physCard(b, m), "physical")}</section>
            <div class="tabs" role="tablist" aria-label="Informasi buku" style="margin-top:18px">${tabs.map((t, i) => `<button type="button" class="tab" role="tab" id="tab-${t[0]}" data-tab="${t[0]}" aria-selected="${i === 0}" aria-controls="panel-${t[0]}" tabindex="${i === 0 ? 0 : -1}">${t[1]}</button>`).join("")}</div>
            <div class="tab-panel" role="tabpanel" id="panel-desc" aria-labelledby="tab-desc">${tabDesc(b)}</div>
            <div class="tab-panel hidden" role="tabpanel" id="panel-detail" aria-labelledby="tab-detail">${tabDetail(b)}</div>
            <div class="tab-panel hidden" role="tabpanel" id="panel-ulasan" aria-labelledby="tab-ulasan">${tabReviews(b)}</div>
            <div class="tab-panel hidden" role="tabpanel" id="panel-fisik" aria-labelledby="tab-fisik">${tabPhysical(b)}</div>
          </div>
        </article>
        ${similar.length ? `<section class="section">${c.sectionHead("Buku Serupa")}${c.bookRail(similar, "Buku serupa")}</section>` : ""}
      </div>`;
    },
    unmount() {
      if (accOff) {
        accOff();
        accOff = null;
      }
    },
    mount(el, ctx) {
      const b = svc.book(ctx.params.id);
      if (!b || b.publishStatus !== "aktif") return;
      document.title = b.title + " · LAIBO";
      /* tab */
      const tabs = Array.from(el.querySelectorAll("[role=tab]"));
      const show = (t) => {
        tabs.forEach((x) => {
          const on = x === t;
          x.setAttribute("aria-selected", String(on));
          x.tabIndex = on ? 0 : -1;
          el.querySelector("#panel-" + x.dataset.tab).classList.toggle(
            "hidden",
            !on,
          );
        });
      };
      tabs.forEach((t, i) => {
        t.addEventListener("click", () => show(t));
        t.addEventListener("keydown", (e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            const n =
              tabs[
                (i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) %
                  tabs.length
              ];
            show(n);
            n.focus();
          }
        });
      });
      const tg = el.querySelector("#synToggle");
      if (tg)
        tg.addEventListener("click", () => {
          const s = el.querySelector("#syn");
          const open = s.classList.toggle("collapsed") === false;
          tg.textContent = open
            ? "Tampilkan lebih sedikit"
            : "Baca selengkapnya";
          tg.setAttribute("aria-expanded", String(open));
        });
      const cp = el.querySelector("#copyCite");
      if (cp)
        cp.addEventListener("click", async () => {
          const ok = await u.copyText(apa(b));
          ui.toast(
            ok
              ? "Sitasi APA 7 disalin ke papan klip."
              : "Gagal menyalin. Pilih teks sitasi dan salin manual.",
            ok ? "success" : "error",
          );
        });

      accOff = initAcc(el);
      el.querySelector("[data-back]").addEventListener("click", () =>
        L.router.back("/cari"),
      );
      el.addEventListener("click", (e) => {
        const act = e.target.closest("[data-act]");
        if (!act) return;
        ({
          "borrow-digital": () => borrowModal(b),
          reserve: () => reserveModal(b),
          "queue-digital": () => queueModal(b, "digital"),
          "queue-physical": () => queueModal(b, "physical"),
        })[act.dataset.act]();
      });
    },
  };

  function borrowModal(b) {
    const p = svc.policy();
    const due = new Date(L.u.now() + b.digital.loanDays * u.DAY).toISOString();
    const m = svc.me();
    ui.modal({
      title: "Pinjam Digital",
      size: "md",
      body: `<p><strong>${u.esc(b.title)}</strong></p>
        <dl class="kv" style="margin-bottom:12px"><dt>Jenis</dt><dd>Pinjaman digital — dibaca di reader web LAIBO (tanpa unduhan)</dd><dt>Masa pinjam</dt><dd>${b.digital.loanDays} hari</dd><dt>Tenggat akses</dt><dd>${u.fmtDate(due)}</dd><dt>Kuota Anda</dt><dd>${svc.activeDigital(m.id).length} dari ${p.maxDigital} pinjaman digital aktif <span class="label-sm">(kebijakan)</span></dd></dl>
        <ul class="small"><li>Konten tidak boleh disalin atau disebarluaskan.</li><li>Akses berakhir otomatis saat masa pinjam habis; Anda dapat mengembalikan lebih awal.</li><li>Hanya satu pengguna per lisensi pada saat yang sama.</li></ul>${ui.simBox("Pinjaman ini hanya dibuat di browser Anda, bukan transaksi server sungguhan.")}`,
      actions: [
        { label: "Batal", variant: "secondary" },
        {
          label: "Konfirmasi Pinjam Digital",
          handler: () => {
            const r = svc.borrowDigital(b.id);
            ui.result(r);
            if (r.ok) L.router.go("/rak?tab=digital");
            else L.router.refresh();
          },
        },
      ],
    });
  }
  function reserveModal(b) {
    const pi = svc.physInfo(b.id);
    const p = svc.policy();
    const offer = svc.myQueueEntry(b.id, "physical");
    const brs = L.BRANCHES.filter((br) =>
      svc.copiesOf(b.id).some((x) => x.branch === br.id),
    );
    const first =
      (offer && offer.status === "Tersedia" ? offer.branch : null) ||
      (brs.find((br) => pi.perBranch[br.id] > 0) || {}).id;
    ui.modal({
      title: "Reservasi Buku Fisik",
      size: "md",
      body: `<p><strong>${u.esc(b.title)}</strong></p>
        ${brs.length > 1 ? '<fieldset style="border:0;padding:0;margin:0 0 12px"><legend class="lbl" style="font-weight:700;margin-bottom:6px">Pilih cabang pengambilan</legend>' : '<p class="label-sm">Cabang pengambilan:</p>'}
        ${brs
          .map((br) => {
            const n = pi.perBranch[br.id];
            return `<label class="check card" style="margin-bottom:8px;padding:10px 12px;${n ? "" : "opacity:.6"}"><input type="radio" name="branch" value="${br.id}" ${br.id === first ? "checked" : ""} ${n ? "" : "disabled"}><span><strong>${u.esc(br.name)}</strong> ${n ? ui.badge(n + " tersedia", "success") : ui.badge("Semua salinan dipinjam", "neutral")}<span class="sub">${u.esc(br.address)}<br>${u.esc(br.hours)}</span></span></label>`;
          })
          .join("")}
        ${brs.length > 1 ? "</fieldset>" : ""}
        <div class="alert ${b.requiresApproval ? "alert-warning" : "alert-info"}">${icon("info", 18)}<div>${b.requiresApproval ? "<strong>Persetujuan petugas diperlukan sebelum reservasi dikonfirmasi.</strong> Status awal: Menunggu Persetujuan." : "<strong>Tidak memerlukan persetujuan khusus.</strong> Status awal: Siap Diambil."}</div></div>
        <ul class="small" style="margin-top:10px"><li>Reservasi <strong>bukan</strong> berarti buku sudah dipinjam. Peminjaman baru tercatat saat petugas menyerahkan buku.</li><li>Batas pengambilan: ${p.pickupDays} hari setelah dikonfirmasi; masa pinjam ${p.physicalLoanDays} hari <span class="label-sm">(kebijakan — dapat diubah)</span>.</li><li>Pengembalian dilakukan langsung di perpustakaan.</li></ul>`,
      actions: [
        { label: "Batal", variant: "secondary" },
        {
          label: "Konfirmasi Reservasi",
          handler: (ctrl) => {
            const sel = ctrl.el.querySelector("input[name=branch]:checked");
            if (!sel) {
              ui.toast(
                "Pilih cabang yang memiliki eksemplar tersedia.",
                "error",
              );
              return false;
            }
            const r = svc.reservePhysical(b.id, sel.value);
            if (!r.ok) {
              ui.result(r);
              L.router.refresh();
              return;
            }
            const t = r.tx;
            setTimeout(
              () =>
                ui.modal({
                  title: "Reservasi dibuat",
                  size: "sm",
                  body: `<p>Status: ${ui.status(t.status)}</p><p>${t.status === "Menunggu Persetujuan" ? "Petugas akan memeriksa reservasi Anda. Anda akan diberi notifikasi saat statusnya berubah menjadi Siap Diambil." : `Buku siap diambil di <strong>${u.esc(svc.branch(t.branch).name)}</strong> sebelum <strong>${u.fmtDate(t.pickupDeadline)}</strong>.`}</p><p class="small muted">Ingat: buku baru dianggap dipinjam setelah petugas mencatat penyerahan.</p>`,
                  actions: [
                    {
                      label: "Tutup",
                      variant: "secondary",
                      handler: () => L.router.refresh(),
                    },
                    {
                      label: "Lihat Status Reservasi",
                      handler: () => L.router.go("/rak?tab=fisik"),
                    },
                  ],
                }),
              40,
            );
          },
        },
      ],
    });
  }
  function queueModal(b, track) {
    const di = svc.digitalInfo(b.id),
      pi = svc.physInfo(b.id);
    const pos = (track === "digital" ? di.queue : pi.queue) + 1;
    const p = svc.policy();
    ui.modal({
      title: "Masuk Antrean",
      size: "sm",
      body: `<p><strong>${u.esc(b.title)}</strong> — antrean ${track === "digital" ? "akses digital" : "buku fisik"}</p><p>Posisi Anda: <strong>${pos}</strong>.</p>
        <ul class="small"><li>Anda diberi notifikasi saat ${track === "digital" ? "lisensi" : "eksemplar"} tersedia.</li><li>Konfirmasi dalam ${p.queueOfferDays} hari atau giliran diteruskan ke pengantre berikutnya <span class="label-sm">(kebijakan)</span>.</li><li>Anda dapat keluar dari antrean kapan saja dari Rak Saya.</li></ul>${ui.simBox("Antrean hanya dicatat di browser ini.")}`,
      actions: [
        { label: "Batal", variant: "secondary" },
        {
          label: "Konfirmasi Antrean",
          handler: () => {
            const r = svc.joinQueue(b.id, track, null);
            ui.result(r);
            if (r.ok) L.router.go("/rak?tab=antrean");
            else L.router.refresh();
          },
        },
      ],
    });
  }
})(window.LAIBO);
