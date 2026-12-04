/* Router berbasis hash (#/rute) — bekerja langsung dari file:// tanpa server */
(function (L) {
  const u = L.u;
  const router = (L.router = { routes: [], current: null });
  let activePage = null;
  let idx = 0,
    lastIdx = null; // posisi riwayat dalam aplikasi (untuk tombol kembali)

  /* ---------- Pemulihan posisi gulir per entri riwayat ----------
     Browser tidak bisa memulihkan gulir sendiri karena halaman dirender ulang
     lewat JS (dan sebagian kontennya muncul belakangan), jadi pemulihan diatur
     di sini: setiap entri riwayat (history.state.i) menyimpan posisi gulirnya
     sendiri, lalu dipulihkan segera setelah halaman terpasang. */
  try {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  } catch (e) {
    /* abaikan */
  }
  const SKEY = "laibo.scroll.v1";
  let saved = {};
  try {
    saved = JSON.parse(sessionStorage.getItem(SKEY) || "{}") || {};
  } catch (e) {
    saved = {};
  }
  let curKey = null, // entri yang sedang tampil (null selama transisi render)
    curHash = null,
    stopRestore = null;

  function persist() {
    try {
      const ks = Object.keys(saved)
        .map(Number)
        .sort((a, b) => a - b);
      while (ks.length > 80) delete saved[ks.shift()];
      sessionStorage.setItem(SKEY, JSON.stringify(saved));
    } catch (e) {
      /* abaikan */
    }
  }
  /* gulir tanpa animasi (html memakai scroll-behavior: smooth) */
  function jump(y) {
    const el = document.documentElement,
      prev = el.style.scrollBehavior;
    el.style.scrollBehavior = "auto";
    /* header yang mengecil memengaruhi tinggi halaman: sesuaikan dulu, baru gulir */
    window.dispatchEvent(new CustomEvent("laibo:prescroll", { detail: { y } }));
    window.scrollTo(0, y);
    el.style.scrollBehavior = prev;
  }
  function snapshot() {
    if (curKey == null) return;
    const e = saved[curKey] || (saved[curKey] = {});
    e.h = curHash;
    e.y = Math.round(window.scrollY);
    const rails = document.querySelectorAll("#app .page .rail");
    e.x = rails.length
      ? Array.from(rails, (r) => Math.round(r.scrollLeft))
      : [];
  }
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking || curKey == null || stopRestore) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (curKey == null || stopRestore) return;
        const e = saved[curKey] || (saved[curKey] = {});
        e.h = curHash;
        e.y = Math.round(window.scrollY);
      });
    },
    { passive: true },
  );
  window.addEventListener("pagehide", () => {
    snapshot();
    persist();
  });

  /* Pulihkan gulir ke entri `e`. Dipasang sinkron sebelum paint pertama; jika
     tinggi halaman belum cukup (gambar/font/konten susulan), diulang setiap kali
     ukuran halaman berubah, dan berhenti begitu pengguna menggulir sendiri. */
  function applyRestore(e, page) {
    const INPUTS = ["wheel", "touchstart", "keydown", "pointerdown"];
    let ro = null,
      cap = null,
      done = false;
    const apply = () => {
      if (e.x && e.x.length)
        page.querySelectorAll(".rail").forEach((r, i) => {
          if (e.x[i]) r.scrollLeft = e.x[i];
        });
      jump(e.y);
    };
    const stop = () => {
      if (done) return;
      done = true;
      if (ro) ro.disconnect();
      clearTimeout(cap);
      INPUTS.forEach((t) => window.removeEventListener(t, stop, true));
      if (stopRestore === stop) stopRestore = null;
    };
    apply();
    if (typeof ResizeObserver === "undefined") return;
    stopRestore = stop;
    INPUTS.forEach((t) =>
      window.addEventListener(t, stop, { capture: true, passive: true }),
    );
    ro = new ResizeObserver(() => {
      if (!done && page.isConnected) apply();
    });
    ro.observe(page);
    cap = setTimeout(stop, 2500); // batas pengaman, bukan penundaan
  }

  router.add = function (path, def) {
    const keys = [];
    const re = new RegExp(
      "^" +
        path.replace(/:([a-zA-Z]+)/g, (_, k) => {
          keys.push(k);
          return "([^/]+)";
        }) +
        "/?$",
    );
    router.routes.push(Object.assign({ path, re, keys }, def));
  };
  router.parse = function () {
    const h = location.hash.replace(/^#/, "") || "/";
    const i = h.indexOf("?");
    const path = (i < 0 ? h : h.slice(0, i)) || "/";
    const query = Object.fromEntries(
      new URLSearchParams(i < 0 ? "" : h.slice(i + 1)),
    );
    return { path, query };
  };
  router.go = (path) => {
    if (location.hash === "#" + path) router.render();
    else location.hash = path;
  };
  router.replace = (path) => {
    history.replaceState({ i: idx }, "", "#" + path);
    router.render();
  };
  router.canBack = () => idx > 0;
  router.back = (fallback) => {
    if (idx > 0) history.back();
    else router.go(fallback || "/beranda");
  };
  router.refresh = () => router.render({ keepScroll: true });
  router.setQuery = function (patch) {
    // perbarui query tanpa menambah riwayat
    const { path, query } = router.parse();
    const q = Object.assign({}, query, patch);
    Object.keys(q).forEach((k) => {
      if (q[k] === "" || q[k] == null) delete q[k];
    });
    const qs = new URLSearchParams(q).toString();
    history.replaceState({ i: idx }, "", "#" + path + (qs ? "?" + qs : ""));
    curHash = location.hash;
    if (saved[idx]) saved[idx].h = curHash;
  };

  function homeFor(sess) {
    return !sess ? "/masuk" : sess.role === "member" ? "/beranda" : "/admin";
  }

  router.render = function (opts = {}) {
    const root = document.getElementById("app");
    const { path, query } = router.parse();
    const sess = L.store.session();
    snapshot(); // simpan gulir entri yang akan ditinggalkan
    curKey = null;
    if (stopRestore) stopRestore();
    const hs = history.state; // beri nomor pada setiap entri riwayat baru
    let traversal = false; // true = kembali/maju/muat ulang ke entri yang sudah ada
    if (hs && typeof hs.i === "number") {
      traversal = lastIdx == null || hs.i !== lastIdx;
      idx = hs.i;
    } else {
      idx = lastIdx == null ? 0 : lastIdx + 1;
      history.replaceState({ i: idx }, "", location.href);
      /* navigasi baru memangkas cabang "maju": buang gulir entri yang sudah tak ada */
      Object.keys(saved).forEach((k) => {
        if (Number(k) >= idx) delete saved[k];
      });
    }
    lastIdx = idx;

    /* rute dasar */
    if (path === "/") {
      return router.replace(
        sess
          ? homeFor(sess)
          : sessionStorage.getItem("laibo.splash")
            ? "/masuk"
            : "/splash",
      );
    }

    let route = null,
      params = {};
    for (const r of router.routes) {
      const m = path.match(r.re);
      if (m) {
        route = r;
        r.keys.forEach((k, i) => {
          params[k] = decodeURIComponent(m[i + 1]);
        });
        break;
      }
    }
    if (!route)
      route = {
        area: path.startsWith("/admin")
          ? "admin"
          : sess && sess.role === "member"
            ? "member"
            : "public",
        page: L.pages.notFound,
        title: "Halaman tidak ditemukan",
      };

    let area =
      route.area === "auto"
        ? sess && sess.role === "member"
          ? "member"
          : "public"
        : route.area;
    const plain = area === "plainMember";
    if (plain) area = "member";
    /* penjaga akses */
    if (area === "member" && !(sess && sess.role === "member"))
      return router.replace("/masuk");
    if (area === "admin" && !(sess && sess.role !== "member"))
      return router.replace("/pengelola/masuk");
    if (route.guest && sess) return router.replace(homeFor(sess));
    if (area === "member" && L.svc.me() == null) {
      L.store.setSession(null);
      return router.replace("/masuk");
    }

    L.svc.sweep();

    const entry = traversal && !opts.keepScroll ? saved[idx] : null;
    const restore =
      !!entry && entry.h === location.hash && typeof entry.y === "number";
    const ctx = {
      params,
      query,
      path,
      route,
      refresh: !!opts.keepScroll,
      restore, // true: halaman sedang dikembalikan lewat Kembali/Maju (lewati skeleton/animasi masuk)
    };
    if (route.adminOnly && sess.role !== "admin") ctx.denied = true;

    const scrollY = window.scrollY;
    if (activePage && activePage.unmount) {
      try {
        activePage.unmount();
      } catch (e) {
        /* abaikan */
      }
    }
    L.ui.closeAll && !opts.keepScroll && L.ui.closeAll();

    const shell = plain ? null : L.shells[area];
    if (!shell) document.body.classList.remove("has-bottomnav", "admin-mode");
    const main = shell
      ? shell.ensure(root)
      : root.dataset.shell === "plain"
        ? root
        : ((root.innerHTML = ""), (root.dataset.shell = "plain"), root);
    if (shell) shell.update(route, ctx);

    let html,
      page = ctx.denied ? L.pages.denied : route.page;
    try {
      html = page.render(ctx);
    } catch (err) {
      console.error(err);
      html = `<div class="container" style="padding:40px 16px"><div class="alert alert-danger" role="alert">${L.icon("alert")}<div><strong>Terjadi kesalahan saat menampilkan halaman.</strong><br>${u.esc(err.message)}<br><a href="#/">Kembali ke awal</a></div></div></div>`;
      page = {};
    }
    /* masuk halus: transisi penuh untuk navigasi, "mengendap" ringan untuk render ulang di halaman yang sama */
    main.innerHTML =
      '<div class="page ' +
      (opts.keepScroll || restore ? "page-settle" : "page-enter") +
      '" data-route="' +
      u.esc(route.path) +
      '">' +
      html +
      "</div>";
    activePage = page;
    router.current = Object.assign({}, route, { params, query });
    try {
      page.mount && page.mount(main.firstElementChild, ctx);
    } catch (err) {
      console.error(err);
    }

    document.title = (route.title ? route.title + " · " : "") + "LAIBO";
    curHash = location.hash;
    if (opts.keepScroll) jump(scrollY);
    else {
      if (restore) applyRestore(entry, main.firstElementChild);
      else jump(0);
      if (shell) {
        main.setAttribute("tabindex", "-1");
        main.focus({ preventScroll: true });
      }
    }
    curKey = idx;
  };

  window.addEventListener("hashchange", () => router.render());
})(window.LAIBO);
