/* Router berbasis hash (#/rute) — bekerja langsung dari file:// tanpa server */
(function (L) {
  const u = L.u;
  const router = (L.router = { routes: [], current: null });
  let activePage = null;
  let idx = 0,
    lastIdx = null; // posisi riwayat dalam aplikasi (untuk tombol kembali)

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
  };

  function homeFor(sess) {
    return !sess ? "/masuk" : sess.role === "member" ? "/beranda" : "/admin";
  }

  router.render = function (opts = {}) {
    const root = document.getElementById("app");
    const { path, query } = router.parse();
    const sess = L.store.session();
    const hs = history.state; // beri nomor pada setiap entri riwayat baru
    if (hs && typeof hs.i === "number") idx = hs.i;
    else {
      idx = lastIdx == null ? 0 : lastIdx + 1;
      history.replaceState({ i: idx }, "", location.href);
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

    const ctx = { params, query, path, route, refresh: !!opts.keepScroll };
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
      (opts.keepScroll ? "page-settle" : "page-enter") +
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
    if (opts.keepScroll) window.scrollTo(0, scrollY);
    else {
      window.scrollTo(0, 0);
      if (shell) {
        main.setAttribute("tabindex", "-1");
        main.focus({ preventScroll: true });
      }
    }
  };

  window.addEventListener("hashchange", () => router.render());
})(window.LAIBO);
