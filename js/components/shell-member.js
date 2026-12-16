/* Kerangka area anggota: header (desktop & mobile), panel pencarian, bottom navigation */
(function (L) {
  const u = L.u,
    icon = L.icon,
    duo = L.iconDuo;
  L.shells = L.shells || {};
  const TRENDING = ["Novel", "Mie Ayam", "Prabowo"]; //Karena blom ada database, jadi manual isi trending sama bukunya

  function build(root) {
    root.dataset.shell = "member";
    root.innerHTML = `
      <a class="skip-link" href="#main" data-skip>Lewati ke konten utama</a>
      <header class="m-header" id="mHeader">
        <div class="container m-header-inner">
          <a class="logo" href="#/beranda" aria-label="LAIBO — ke Beranda"><span class="logo-dot" aria-hidden="true"></span><span class="logo-text">LAIBO</span><img class="logo-img" src="assets/icons/LAIBO.png" alt="" width="36" height="36" decoding="async" draggable="false"></a>
          <nav class="m-nav" aria-label="Navigasi utama">
            <a href="#/beranda" data-nav="beranda">Beranda</a><a href="#/cari" data-nav="cari">Cari</a><a href="#/rak" data-nav="rak">Rak Saya</a>
          </nav>
          <form class="m-search" id="hdrSearch" role="search" autocomplete="off">
            ${icon("search", 18)}
            <label class="sr-only" for="hdrQ">Cari koleksi</label>
            <input id="hdrQ" type="search" placeholder="Cari" aria-expanded="false" aria-controls="searchPanel" enterkeyhint="search">
            <div class="search-panel hidden" id="searchPanel" role="region" aria-label="Saran pencarian"></div>
          </form>
          <div class="m-actions">
            <button type="button" class="icon-btn" data-theme-toggle aria-label="Ganti tema terang/gelap" title="Ganti tema">${icon("moon")}</button>
            <a class="icon-btn only-desktop" href="#/wishlist" data-nav="wishlist" aria-label="Wishlist" title="Wishlist">${duo("heart")}</a>
            <a class="icon-btn" href="#/notifikasi" data-nav="notifikasi" aria-label="Notifikasi" title="Notifikasi">${duo("bell")}<span class="dot hidden" id="notifDot" aria-hidden="true">0</span></a>
            <div class="menu-wrap only-desktop">
              <button type="button" class="icon-btn" id="acctBtn" aria-haspopup="menu" aria-expanded="false" aria-label="Menu akun" title="Akun">${icon("user")}</button>
              <div class="menu hidden" id="acctMenu" role="menu"></div>
            </div>
          </div>
        </div>
      </header>
      <div id="suspendBanner"></div>
      <main id="main" class="m-main" tabindex="-1"></main>
      <nav class="bottom-nav" aria-label="Navigasi bawah">
        <a href="#/beranda" data-nav="beranda">${duo("home", 22)}<span>Beranda</span></a>
        <a href="#/cari" data-nav="cari">${duo("search", 22)}<span>Cari</span></a>
        <a href="#/rak" data-nav="rak">${duo("shelf", 22)}<span>Rak Saya</span></a>
        <a href="#/akun" data-nav="akun">${duo("user", 22)}<span>Akun</span></a>
      </nav>`;
    document.body.classList.add("has-bottomnav");
    wire(root);
  }

  function wire(root) {
    const header = u.$("#mHeader", root),
      form = u.$("#hdrSearch", root),
      input = u.$("#hdrQ", root),
      panel = u.$("#searchPanel", root);
    /* header mengecil saat digulir, dengan histeresis agar tidak berkedip */
    let compact = false;
    const syncCompact = (y, instant) => {
      const want = compact ? !(y < 24) : y > 90;
      if (want === compact) return;
      compact = want;
      if (instant) {
        /* lompatan gulir (kembali/maju): terapkan tanpa transisi agar tinggi header
           sudah final sebelum posisi gulir dipulihkan */
        header.classList.add("is-snap");
        header.classList.toggle("is-compact", compact);
        header.getBoundingClientRect();
        requestAnimationFrame(() => header.classList.remove("is-snap"));
      } else header.classList.toggle("is-compact", compact);
    };
    window.addEventListener("scroll", () => syncCompact(window.scrollY), {
      passive: true,
    });
    window.addEventListener("laibo:prescroll", (e) =>
      syncCompact(e.detail.y, true),
    );

    /* Mobile (≤759px): selama pencarian aktif, logo & ikon aksi disembunyikan agar kolom pencarian dan
       panelnya memakai seluruh lebar header. Gerak diatur CSS (layout.css) lewat kelas `is-searching`;
       di sini hanya mengukur lebar asli kedua elemen (--hdr-w) agar transisi width berjalan dari/ke
       ukuran sebenarnya, lalu membersihkannya setelah selesai supaya layout kembali sepenuhnya fluid. */
    const phone = window.matchMedia("(max-width: 759px)"),
      collapsing = [u.$(".logo", header), u.$(".m-actions", header)];
    let restoreTimer = 0;
    const setSearching = (on) => {
      clearTimeout(restoreTimer);
      if (on) {
        if (!phone.matches) return;
        collapsing.forEach((el) => {
          if (!el.style.getPropertyValue("--hdr-w"))
            el.style.setProperty(
              "--hdr-w",
              el.getBoundingClientRect().width + "px",
            );
        });
        header.getBoundingClientRect(); // terapkan lebar terukur dulu, baru mulai transisi
        header.classList.add("is-searching");
      } else {
        header.classList.remove("is-searching");
        restoreTimer = setTimeout(
          () => collapsing.forEach((el) => el.style.removeProperty("--hdr-w")),
          420,
        );
      }
    };

    let backdrop = null;
    const close = () => {
      if (!panel.classList.contains("hidden"))
        L.ui.leave(panel, { hide: true, ms: 130 });
      input.setAttribute("aria-expanded", "false");
      setSearching(false);
      if (backdrop) {
        L.ui.leave(backdrop, { ms: 160 });
        backdrop = null;
      }
    };
    const open = () => {
      renderPanel();
      L.ui.enter(panel);
      input.setAttribute("aria-expanded", "true");
      setSearching(true);
      if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.className = "search-backdrop";
        backdrop.addEventListener("mousedown", close);
        document.body.appendChild(backdrop);
      }
    };
    function renderPanel() {
      const q = input.value.trim();
      let html = "";
      if (q) {
        const hits = L.svc
          .publicBooks()
          .map((b) => ({ b, s: L.c.matchScore(b, q) }))
          .filter((x) => x.s > 0)
          .sort((a, b) => b.s - a.s)
          .slice(0, 4);
        html +=
          `<h4>Saran judul</h4>` +
          (hits.length
            ? hits
                .map(
                  (h) =>
                    `<button type="button" data-go-book="${h.b.id}">${icon("book", 16)}<span class="grow clamp-1">${u.esc(h.b.title)}</span></button>`,
                )
                .join("")
            : `<p class="small muted" style="margin:6px">Tidak ada saran judul. Tekan Enter untuk mencari “${u.esc(q)}”.</p>`);
        html += `<button type="button" data-q="${u.esc(q)}">${icon("search", 16)}<span>Cari “${u.esc(q)}”</span></button>`;
      } else {
        html +=
          `<h4>Sedang Trending</h4>` +
          TRENDING.map(
            (t) =>
              `<button type="button" data-q="${u.esc(t)}">${icon("trend", 16)}<span>${u.esc(t)}</span></button>`,
          ).join("");
        const hist = L.svc.searchHistory();
        if (hist.length)
          html +=
            `<h4>Pencarian terakhir</h4>` +
            hist
              .slice(0, 3)
              .map(
                (t) =>
                  `<button type="button" data-q="${u.esc(t)}">${icon("clock", 16)}<span>${u.esc(t)}</span></button>`,
              )
              .join("") +
            `<button type="button" data-clear-hist class="muted">${icon("trash", 16)}<span>Hapus riwayat pencarian</span></button>`;
      }
      panel.innerHTML = html;
    }
    const search = (q) => {
      close();
      input.blur();
      L.svc.addHistorySearch(q);
      L.router.go("/cari?q=" + encodeURIComponent(q));
    };
    input.addEventListener("focus", open);
    input.addEventListener("click", () => {
      if (panel.classList.contains("hidden")) open();
    });
    input.addEventListener("input", renderPanel);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (q) search(q);
      else {
        close();
        L.router.go("/cari");
      }
    });
    panel.addEventListener("mousedown", (e) => e.preventDefault()); // jaga fokus input
    panel.addEventListener("click", (e) => {
      const q = e.target.closest("[data-q]"),
        b = e.target.closest("[data-go-book]"),
        cl = e.target.closest("[data-clear-hist]");
      if (q) {
        input.value = q.dataset.q;
        search(q.dataset.q);
      } else if (b) {
        close();
        input.blur();
        L.router.go("/buku/" + b.dataset.goBook);
      } else if (cl) {
        L.svc.clearSearchHistory();
        renderPanel();
        L.ui.toast(
          "Riwayat pencarian dihapus. Riwayat transaksi peminjaman tidak terpengaruh.",
        );
      }
    });
    document.addEventListener("keydown", (e) => {
      if (
        e.key === "Escape" &&
        !panel.classList.contains("hidden") &&
        !L.ui.hasOverlay()
      ) {
        close();
        input.blur();
      }
    });
    window.addEventListener("hashchange", close);
    shell.closeSearch = close;

    /* menu akun */
    const btn = u.$("#acctBtn", root),
      menu = u.$("#acctMenu", root);
    const closeMenu = () => {
      if (!menu.classList.contains("hidden"))
        L.ui.leave(menu, { hide: true, ms: 130 });
      btn.setAttribute("aria-expanded", "false");
    };
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const m = L.svc.me();
      menu.innerHTML = `<div class="menu-head"><div class="row">${L.c.avatar(m.name, "sm")}<div><strong>${u.esc(m.name)}</strong><div class="label-sm">${u.esc(m.id)}</div></div></div></div>
        <a role="menuitem" href="#/akun">${icon("user", 18)} Akun saya</a><a role="menuitem" href="#/wishlist">${icon("heart", 18)} Wishlist</a>
        <a role="menuitem" href="#/pengaturan">${icon("settings", 18)} Pengaturan</a><a role="menuitem" href="#/bantuan">${icon("help", 18)} Pusat Bantuan</a>
        <button type="button" role="menuitem" data-logout>${icon("logout", 18)} Keluar</button>`;
      const willOpen =
        menu.classList.contains("hidden") ||
        menu.classList.contains("is-leaving");
      if (willOpen) L.ui.enter(menu);
      else L.ui.leave(menu, { hide: true, ms: 130 });
      btn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) {
        const first = u.$("[role=menuitem]", menu);
        if (first) first.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && e.target !== btn) closeMenu();
    });
    menu.addEventListener("click", closeMenu);
    menu.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMenu();
        btn.focus();
      }
    });
  }

  const shell = (L.shells.member = {
    ensure(root) {
      if (root.dataset.shell !== "member") {
        document.body.classList.remove("admin-mode");
        build(root);
      }
      return u.$("#main", root);
    },
    update(route) {
      const root = document.getElementById("app");
      const key = route.nav || "";
      u.$$("[data-nav]", root).forEach((a) => {
        if (a.dataset.nav === key) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
      shell.updateBadges();
      if (shell.closeSearch) shell.closeSearch();
      const m = L.svc.me();
      const sb = u.$("#suspendBanner", root);
      if (m && m.status !== "aktif")
        sb.innerHTML = `<div class="suspend-banner" role="alert"><div class="container row wrap">${icon("alert", 18)}<span class="grow"><strong>Akun Anda ${m.status === "ditangguhkan" ? "ditangguhkan sementara" : "dinonaktifkan"}.</strong> Peminjaman dan reservasi dinonaktifkan. Anda dapat mengajukan keberatan melalui Pusat Bantuan.</span><a class="btn btn-sm btn-secondary" href="#/bantuan">Ajukan Keberatan</a></div></div>`;
      else sb.innerHTML = "";
      const tb = u.$("[data-theme-toggle]", root);
      if (tb)
        tb.innerHTML = icon(L.theme.resolved() === "dark" ? "sun" : "moon");
    },
    updateBadges() {
      const dot = u.$("#notifDot");
      if (!dot) return;
      const n = L.svc.me() ? L.svc.unreadCount() : 0;
      const prevN = dot.dataset.n;
      dot.dataset.n = String(n);
      dot.textContent = n > 9 ? "9+" : n;
      dot.classList.toggle("hidden", n === 0);
      if (prevN !== undefined && prevN !== String(n) && n > 0)
        L.ui.pulse(dot, "is-pulse");
      const bell = dot.closest("a");
      if (bell)
        bell.setAttribute(
          "aria-label",
          n ? `Notifikasi (${n} belum dibaca)` : "Notifikasi",
        );
    },
  });
})(window.LAIBO);
