/* Beranda anggota */
(function (L) {
  const u = L.u,
    icon = L.icon,
    c = L.c,
    svc = L.svc;
  const PERIODS = [
    ["day", "Hari ini"],
    ["week", "Minggu ini"],
    ["month", "Bulan ini"],
  ];

  function recommend(limit) {
    const m = svc.me();
    const pool = svc.publicBooks();
    const taste = {};
    const bump = (id, w) => {
      const b = svc.book(id);
      if (b)
        b.categories.forEach((k) => {
          taste[k] = (taste[k] || 0) + w;
        });
    };
    svc.wishlist().forEach((w) => bump(w.bookId, 2));
    svc.memberTx(m.id).forEach((t) => bump(t.bookId, 1));
    const exclude = new Set(
      svc
        .memberTx(m.id)
        .filter((t) =>
          [
            "Aktif",
            "Siap Diambil",
            "Sedang Dipinjam",
            "Terlambat",
            "Menunggu Persetujuan",
          ].includes(t.status),
        )
        .map((t) => t.bookId),
    );
    return pool
      .filter((b) => !exclude.has(b.id))
      .map((b) => ({
        b,
        s: b.categories.reduce((a, k) => a + (taste[k] || 0), 0) + b.rating,
      }))
      .sort((a, b) => b.s - a.s)
      .slice(0, limit)
      .map((x) => x.b);
  }
  const popular = (key, n) =>
    svc
      .publicBooks()
      .slice()
      .sort((a, b) => b.popularity[key] - a.popularity[key])
      .slice(0, n);

  L.pages.user.home = {
    render() {
      const pool = svc.publicBooks();
      const hero = pool
        .filter((b) => b.categories.includes("Misteri"))
        .slice(0, 3);
      const cont = svc
        .myTx("digital")
        .filter((t) => t.status === "Aktif")
        .sort((a, b) => b.progress - a.progress);
      const cats = L.CATEGORIES.map((k) => ({
        k,
        n: pool.filter((b) => b.categories.includes(k)).length,
      }));
      const newest = pool.slice().sort(c.sorters.terbaru).slice(0, 9);
      return `<div class="container">
        <section class="hero" aria-labelledby="heroT">
          <div><span class="eyebrow">Koleksi Pilihan</span>
          <h1 id="heroT" style="margin:10px 0 8px">Misteri & Petualangan Pekan Ini</h1>
          <p>Bumi Manusia, Laut Bercerita — baca versi digital atau reservasi buku fisiknya.</p>
          <div class="hero-actions" style="margin-top:14px"><a class="btn" href="#/cari?kat=Misteri">Jelajahi Koleksi</a><a class="btn btn-outline" href="#/cari?sort=terbaru">Lihat yang Terbaru</a></div></div>
          <div class="hero-covers" aria-hidden="true">${hero.map((b) => c.cover(b, "cover", true)).join("")}</div>
        </section>

        <div class="shortcut-row"><a class="shortcut" href="#/wishlist">${icon("heart", 20)} Wishlist</a><a class="shortcut" href="#/bantuan">${icon("help", 20)} Pusat Bantuan</a></div>

        ${
          cont.length
            ? `<section class="section" aria-labelledby="contT">${c.sectionHead("Lanjutkan Membaca", "#/rak?tab=digital", "Rak Digital").replace("<h2>", '<h2 id="contT">')}
          <div class="loan-list">${cont
            .slice(0, 2)
            .map((t) => {
              const b = svc.book(t.bookId);
              const tot = L.readerTotal(b.id);
              const pct = tot
                ? Math.min(
                    100,
                    Math.round((Math.max(1, t.progress) / tot) * 100),
                  )
                : 0;
              return `<article class="card continue-card">${c.cover(b)}<div class="grow"><h3 class="clamp-2" style="margin:0 0 2px">${u.esc(b.title)}</h3><p class="muted small mb-1">${u.esc(b.author)}</p>
            <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Progres baca"><span style="width:${pct}%"></span></div><p class="label-sm" style="margin:4px 0 8px">${t.progress && tot ? "Halaman " + t.progress + " dari " + tot : "Belum mulai"} · ${u.dueText(t.dueAt)}</p>
            <a class="btn btn-sm" href="#/baca/${t.id}">${t.progress ? "Lanjutkan Membaca" : "Mulai Membaca"}</a></div></article>`;
            })
            .join("")}</div></section>`
            : ""
        }

        <section class="section" aria-labelledby="recT">${c.sectionHead("Pilihan untukmu", "#/cari", "Lihat semua").replace("<h2>", '<h2 id="recT">')}${c.mosaic(recommend(9), "Pilihan untukmu")}</section>

        <section class="section" aria-labelledby="popT"><div class="panel-head sec-head"><h2 id="popT">Sedang Populer</h2>
          <div class="segmented" role="group" aria-label="Periode popularitas">${PERIODS.map((p) => `<button type="button" data-period="${p[0]}" aria-pressed="${p[0] === "week"}">${p[1]}</button>`).join("")}</div></div>
          <div id="popRail">${c.mosaic(popular("week", 9), "Sedang populer minggu ini")}</div>
        </section>

        <section class="section" aria-labelledby="catT">${c.sectionHead("Jelajahi Kategori").replace("<h2>", '<h2 id="catT">')}
          <div class="cat-grid">${cats.map((x) => `<a class="cat-tile" href="#/cari?kat=${encodeURIComponent(x.k)}"><span class="ci">${icon(L.catIcon[x.k] || "book", 20)}</span><span>${u.esc(x.k)}<small>${x.n} judul</small></span></a>`).join("")}</div></section>

        <section class="section" aria-labelledby="newT">${c.sectionHead("Koleksi Terbaru", "#/cari?sort=terbaru").replace("<h2>", '<h2 id="newT">')}${c.mosaic(newest, "Koleksi terbaru")}</section>
      </div>`;
    },
    mount(el, ctx) {
      el.addEventListener("click", (e) => {
        const b = e.target.closest("[data-period]");
        if (!b) return;
        const k = b.dataset.period;
        el.querySelectorAll("[data-period]").forEach((x) =>
          x.setAttribute("aria-pressed", String(x === b)),
        );
        const label = PERIODS.find((p) => p[0] === k)[1];
        el.querySelector("#popRail").innerHTML = c.mosaic(
          popular(k, 9),
          "Sedang populer " + label.toLowerCase(),
        );
      });
      if (
        !ctx.refresh &&
        !L.store.flag("terms-accepted") &&
        !sessionStorage.getItem("laibo.termsDismissed")
      )
        setTimeout(() => {
          if (L.router.current && L.router.current.path === "/beranda")
            L.showTerms();
        }, 350);
    },
  };
})(window.LAIBO);
