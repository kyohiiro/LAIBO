/* Reader digital: isi dari js/data/reader-content.js, navigasi halaman, bookmark, daftar isi, pengaturan baca */
(function (L) {
  const u = L.u,
    icon = L.icon,
    svc = L.svc,
    ui = L.ui;
  /* Isi bacaan dibaca dari js/data/reader-content.js (L.readerBook). Halaman = elemen array `pages` per buku.
     Buku non-Indonesia punya dua versi (asli + terjemahan Indonesia); pilihan bahasa disimpan per buku di preferensi reader (`langs`). */
  const BOOK_LANG_KEY = "langs";
  const pageHtml = (rb, p) => {
    const pg = rb.pages[p - 1];
    const head = pg.first
      ? `<span class="chap-label">Bab ${pg.chapterNo}</span><h2>${u.esc(pg.chapter)}</h2>${pg.heading ? `<h3 class="chap-sub">${u.esc(pg.heading)}</h3>` : ""}`
      : `<span class="chap-label">Bab ${pg.chapterNo} · ${u.esc(pg.chapter)}</span>`;
    return (
      head +
      pg.paras.map((x) => `<p>${u.esc(x)}</p>`).join("") +
      `<div class="pg-no">— ${p} —</div>`
    );
  };
  const emptyHtml = (b) =>
    `<div class="container" style="padding-top:40px">${L.c.empty({ icon: "book", title: "Isi buku belum tersedia", text: `Isi bacaan “${b.title}” belum ditambahkan ke reader. Masa pinjam Anda tetap berjalan; silakan cek kembali nanti atau hubungi petugas melalui Pusat Bantuan.`, action: '<a class="btn" href="#/rak?tab=digital">Kembali ke Rak Digital</a>' })}</div>`;

  L.pages.user.reader = {
    title: "Reader",
    render(ctx) {
      const t = svc.tx(ctx.params.id);
      const m = svc.me();
      if (!t || t.kind !== "digital" || t.memberId !== m.id)
        return `<div class="container" style="padding-top:40px">${L.c.empty({ icon: "book", title: "Pinjaman tidak ditemukan", text: "Buku digital ini tidak ada di Rak Digital Anda.", action: '<a class="btn" href="#/rak?tab=digital">Ke Rak Digital</a>' })}</div>`;
      if (t.status !== "Aktif")
        return `<div class="container" style="padding-top:40px">${L.c.empty({ icon: "clock", title: "Masa pinjam sudah berakhir", text: "Akses ke buku ini telah berakhir atau dikembalikan. Pinjam kembali dari halaman detail jika lisensi tersedia.", action: `<a class="btn" href="#/buku/${t.bookId}">Lihat Detail Buku</a>` })}</div>`;
      const b = svc.book(t.bookId);
      const r = L.store.prefs().reader;
      if (!L.readerBook(b.id)) return emptyHtml(b);
      return `<div class="reader" id="reader" style="${L.readerStyle(r)}">
        <header class="reader-bar"><a class="icon-btn" href="#/rak?tab=digital" aria-label="Kembali ke Rak Digital">${icon("arrow-left")}</a>
          <div class="r-title"><b class="clamp-1">${u.esc(b.title)}</b><span class="clamp-1">${u.esc(b.author)}</span></div>
          <button type="button" class="icon-btn" id="rToc" aria-label="Daftar isi">${icon("list")}</button>
          <button type="button" class="icon-btn" id="rBm" aria-label="Tandai halaman" aria-pressed="false">${icon("bookmark")}</button>
          <button type="button" class="icon-btn" id="rSet" aria-label="Pengaturan baca">${icon("type")}</button>
          <button type="button" class="icon-btn" id="rInfo" aria-label="Informasi masa pinjam">${icon("info")}</button></header>
        <div class="reader-stage"><article class="reader-page" id="rPage" tabindex="0" aria-live="polite" aria-label="Halaman bacaan"></article></div>
        <footer class="reader-foot"><button type="button" class="btn btn-secondary btn-sm" id="rPrev" aria-label="Halaman sebelumnya">${icon("chevron-left", 16)} Sebelumnya</button>
          <div class="progress" role="progressbar" aria-label="Progres baca" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="rBar"><span style="width:0"></span></div><span class="pg-label" id="rLabel"></span>
          <button type="button" class="btn btn-sm" id="rNext" aria-label="Halaman berikutnya">Berikutnya ${icon("chevron-right", 16)}</button></footer></div>`;
    },
    mount(el, ctx) {
      const t = svc.tx(ctx.params.id);
      if (!t || t.status !== "Aktif" || t.kind !== "digital") return;
      const b = svc.book(t.bookId);
      const li = L.readerLangInfo(b.id, b.language);
      /* variant: 'original' (bawaan saat pertama dibuka) atau 'id'; hanya relevan untuk buku non-Indonesia yang punya terjemahan */
      const savedLang = ((L.store.prefs().reader || {})[BOOK_LANG_KEY] || {})[
        b.id
      ];
      let variant =
        li.multi && li.hasTranslation && savedLang === "id" ? "id" : "original";
      let rb = L.readerBook(b.id, variant);
      if (!rb) return;
      const N = () => rb.total;
      const root = el.querySelector("#reader");
      const pageEl = el.querySelector("#rPage");
      let page = Math.min(N(), Math.max(1, t.progress || 1));
      let prefs = L.store.prefs().reader;
      const bm = el.querySelector("#rBm"),
        bar = el.querySelector("#rBar");
      const setProgress = (p) => {
        bar.setAttribute("aria-valuenow", Math.round((p / N()) * 100));
        bar.firstElementChild.style.width = Math.round((p / N()) * 100) + "%";
        el.querySelector("#rLabel").textContent = `Halaman ${p} dari ${N()}`;
      };
      const markBm = () => {
        const on = (t.bookmarks || []).includes(page);
        bm.classList.toggle("bm-on", on);
        bm.setAttribute("aria-pressed", String(on));
        bm.setAttribute(
          "aria-label",
          on ? "Hapus tanda halaman" : "Tandai halaman",
        );
      };

      function draw() {
        prefs = L.store.prefs().reader;
        root.setAttribute("style", L.readerStyle(prefs));
        pageEl.setAttribute("lang", variant === "id" ? "id" : li.code);
        if (prefs.mode === "scroll") {
          pageEl.innerHTML = Array.from(
            { length: N() },
            (_, i) =>
              `<div class="reader-scroll-block" data-pg="${i + 1}" id="blk-${i + 1}">${pageHtml(rb, i + 1)}</div>`,
          ).join("");
          el.querySelector("#rPrev").disabled = el.querySelector(
            "#rNext",
          ).disabled = true;
          const blk = el.querySelector("#blk-" + page);
          if (blk) blk.scrollIntoView();
        } else {
          pageEl.innerHTML = pageHtml(rb, page);
          el.querySelector("#rPrev").disabled = page <= 1;
          el.querySelector("#rNext").disabled = page >= N();
        }
        setProgress(page);
        markBm();
      }
      function go(p) {
        const from = page;
        page = Math.min(N(), Math.max(1, p));
        svc.saveProgress(t.id, page);
        if (prefs.mode === "scroll") {
          const blk = el.querySelector("#blk-" + page);
          if (blk) blk.scrollIntoView({ behavior: "smooth" });
          setProgress(page);
          markBm();
        } else {
          draw();
          if (page !== from)
            ui.pulse(pageEl, page > from ? "turn-next" : "turn-prev");
          window.scrollTo(0, 0);
        }
      }
      draw();
      svc.saveProgress(t.id, page);

      /* Ganti Bahasa Bacaan tanpa meninggalkan reader: halaman/bab/bookmark tetap karena kedua versi sejajar. */
      function switchLang(next) {
        next = next === "id" && li.hasTranslation ? "id" : "original";
        if (next === variant) return;
        const nb = L.readerBook(b.id, next);
        if (!nb) return;
        let off = 0;
        const cur = el.querySelector("#blk-" + page);
        if (prefs.mode === "scroll" && cur)
          off = Math.max(0, -cur.getBoundingClientRect().top);
        variant = next;
        rb = nb;
        page = Math.min(N(), Math.max(1, page));
        const all = L.store.prefs().reader[BOOK_LANG_KEY] || {};
        L.store.setPrefs({
          reader: {
            [BOOK_LANG_KEY]: Object.assign({}, all, { [b.id]: variant }),
          },
        });
        draw();
        if (prefs.mode === "scroll") {
          const nbk = el.querySelector("#blk-" + page);
          if (nbk)
            window.scrollBy(
              0,
              nbk.getBoundingClientRect().top +
                Math.min(off, Math.max(0, nbk.offsetHeight - 80)),
            );
        }
        ui.toast(
          variant === "id"
            ? "Bahasa bacaan: Bahasa Indonesia."
            : "Bahasa bacaan: Bahasa Asli.",
        );
      }

      el.querySelector("#rPrev").addEventListener("click", () => go(page - 1));
      el.querySelector("#rNext").addEventListener("click", () => go(page + 1));
      const key = (e) => {
        if (
          ui.hasOverlay() ||
          /INPUT|SELECT|TEXTAREA/.test((e.target || {}).tagName || "")
        )
          return;
        if (prefs.mode === "page") {
          if (e.key === "ArrowRight") go(page + 1);
          if (e.key === "ArrowLeft") go(page - 1);
        }
      };
      document.addEventListener("keydown", key);
      let ticking = false;
      const onScroll = () => {
        if (prefs.mode !== "scroll" || ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const mid = window.innerHeight * 0.35;
          let cur = page;
          el.querySelectorAll(".reader-scroll-block").forEach((x) => {
            const r = x.getBoundingClientRect();
            if (r.top <= mid && r.bottom > mid) cur = Number(x.dataset.pg);
          });
          if (cur !== page) {
            page = cur;
            svc.saveProgress(t.id, page);
            setProgress(page);
            markBm();
          }
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      L.pages.user.reader.unmount = () => {
        document.removeEventListener("keydown", key);
        window.removeEventListener("scroll", onScroll);
      };

      bm.addEventListener("click", () => {
        const on = svc.toggleBookmark(t.id, page);
        markBm();
        ui.toast(
          on ? `Halaman ${page} ditandai.` : `Tanda halaman ${page} dihapus.`,
        );
      });
      el.querySelector("#rToc").addEventListener("click", () => {
        const bms = t.bookmarks || [];
        const d = ui.drawer({
          title: "Daftar Isi",
          body: `<ul class="toc-list">${rb.chapters.map((c, i) => `<li><button type="button" data-p="${c.page}" ${page >= c.page && (!rb.chapters[i + 1] || page < rb.chapters[i + 1].page) ? 'aria-current="true"' : ""}><span>Bab ${c.no}. ${u.esc(c.title)}</span><span class="muted">hlm ${c.page}</span></button></li>`).join("")}</ul>
          <h3 style="margin-top:18px">Tanda halaman</h3>${bms.length ? `<ul class="toc-list">${bms.map((p) => `<li><button type="button" data-p="${p}">${icon("bookmark", 14)} Halaman ${p}<span class="muted">${Math.round((p / N()) * 100)}%</span></button></li>`).join("")}</ul>` : '<p class="muted small">Belum ada tanda halaman.</p>'}`,
          actions: [],
        });
        d.body.addEventListener("click", (e) => {
          const x = e.target.closest("[data-p]");
          if (x) {
            d.close();
            go(Number(x.dataset.p));
          }
        });
      });
      el.querySelector("#rSet").addEventListener("click", () => {
        const langOpts = li.multi
          ? {
              lang: {
                value: variant,
                originalLabel: li.originalLabel,
                hasTranslation: li.hasTranslation,
              },
            }
          : undefined;
        const d = ui.drawer({
          title: "Pengaturan Baca",
          body:
            L.readerControlsHtml(L.store.prefs().reader, langOpts) +
            '<p class="small muted">Hanya mengubah reader, bukan seluruh aplikasi.</p>',
          actions: [{ label: "Selesai" }],
        });
        L.wireReaderControls(
          d.el,
          (r) => {
            const modeChanged = r.mode !== prefs.mode;
            if (modeChanged) draw();
            else {
              prefs = r;
              root.setAttribute("style", L.readerStyle(r));
            }
          },
          li.multi ? { onLang: switchLang } : undefined,
        );
      });
      el.querySelector("#rInfo").addEventListener("click", () => {
        ui.modal({
          title: "Masa Pinjam",
          size: "sm",
          body: `<p><strong>${u.esc(b.title)}</strong></p><dl class="kv"><dt>Mulai</dt><dd>${u.fmtDateTime(t.startAt)}</dd><dt>Berakhir</dt><dd>${u.fmtDateTime(t.dueAt)}</dd><dt>Sisa waktu</dt><dd>${u.dueText(t.dueAt)}</dd><dt>Progres</dt><dd>Halaman ${page} dari ${N()}</dd></dl>`,
          actions: [
            { label: "Tutup", variant: "secondary" },
            {
              label: "Kembalikan Buku",
              variant: "danger-outline",
              handler: () => {
                ui.confirm({
                  title: "Kembalikan buku digital?",
                  message: "Akses akan berakhir dan lisensi dilepas.",
                  confirmLabel: "Kembalikan",
                  onConfirm: () => {
                    ui.result(svc.returnDigital(t.id));
                    L.router.go("/rak?tab=riwayat");
                  },
                });
              },
            },
          ],
        });
      });
    },
  };
})(window.LAIBO);
