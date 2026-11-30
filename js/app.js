/* Titik masuk aplikasi: daftar rute, penangan global, inisialisasi */
(function (L) {
  const u = L.u;
  const R = L.router;

  /* halaman dirujuk secara malas agar urutan pemuatan skrip tidak penting */
  const page = (grp, name) => ({
    render: (ctx) => L.pages[grp][name].render(ctx),
    mount: (el, ctx) =>
      L.pages[grp][name].mount && L.pages[grp][name].mount(el, ctx),
    unmount: () => L.pages[grp][name].unmount && L.pages[grp][name].unmount(),
  });

  /* publik */
  R.add("/splash", {
    area: "public",
    page: page("user", "splash"),
    title: "",
    guest: true,
  });
  R.add("/masuk", {
    area: "public",
    page: page("user", "login"),
    title: "Masuk",
    guest: true,
  });
  R.add("/daftar", {
    area: "public",
    page: page("user", "register"),
    title: "Daftar",
    guest: true,
  });
  R.add("/pengelola/masuk", {
    area: "public",
    page: page("admin", "login"),
    title: "Masuk Pengelola",
    guest: true,
  });
  R.add("/ketentuan", {
    area: "auto",
    page: page("user", "terms"),
    title: "Ketentuan Layanan",
    nav: "akun",
  });
  R.add("/privasi", {
    area: "auto",
    page: page("user", "privacy"),
    title: "Kebijakan Privasi",
    nav: "akun",
  });

  /* anggota */
  const M = (path, name, title, nav, area = "member") =>
    R.add(path, { area, page: page("user", name), title, nav });
  M("/beranda", "home", "Beranda", "beranda");
  M("/cari", "search", "Cari", "cari");
  M("/buku/:id", "detail", "Detail Buku", "cari");
  M("/rak", "shelf", "Rak Saya", "rak");
  M("/wishlist", "wishlist", "Wishlist", "wishlist");
  M("/notifikasi", "notifications", "Notifikasi", "notifikasi");
  M("/akun", "account", "Akun", "akun");
  M("/pengaturan", "settings", "Pengaturan", "akun");
  M("/bantuan", "help", "Pusat Bantuan", "akun");
  R.add("/baca/:id", {
    area: "plainMember",
    page: page("user", "reader"),
    title: "Reader",
  });

  /* pengelola */
  const A = (path, name, title, nav, extra) =>
    R.add(
      path,
      Object.assign(
        { area: "admin", page: page("admin", name), title, nav },
        extra || {},
      ),
    );
  A("/admin", "dashboard", "Dashboard", "dashboard");
  A("/admin/katalog", "catalog", "Katalog & Koleksi", "katalog");
  A("/admin/inventaris", "inventory", "Inventaris/Eksemplar", "inventaris");
  A("/admin/sirkulasi", "circulation", "Sirkulasi", "sirkulasi");
  A("/admin/reservasi", "reservations", "Reservasi & Antrean", "reservasi");
  A("/admin/anggota", "members", "Anggota", "anggota");
  A("/admin/anggota/:id", "memberDetail", "Detail Anggota", "anggota");
  A("/admin/bantuan", "support", "Pusat Bantuan", "bantuan");
  A("/admin/laporan", "reports", "Laporan & Aktivitas", "laporan");
  A("/admin/pengaturan", "settings", "Pengaturan", "pengaturan");
  A("/admin/staf", "staff", "Manajemen Staf", "staf", { adminOnly: true });

  /* penangan klik global */
  document.addEventListener("click", (e) => {
    const w = e.target.closest("[data-wish]");
    if (w) {
      e.preventDefault();
      const r = L.svc.toggleWish(w.dataset.wish);
      L.ui.result(r);
      L.c.syncWish();
      if (R.current && R.current.path === "/wishlist") R.refresh();
      return;
    }
    if (e.target.closest("[data-logout]")) {
      const sess = L.store.session();
      const staff = sess && sess.role !== "member";
      L.ui.closeAll();
      L.store.setSession(null);
      sessionStorage.removeItem("laibo.termsDismissed");
      R.go(staff ? "/pengelola/masuk" : "/masuk");
      L.ui.toast("Anda telah keluar.");
      return;
    }
    if (e.target.closest("[data-theme-toggle]")) {
      L.theme.toggle();
      const ic = L.icon(L.theme.resolved() === "dark" ? "sun" : "moon");
      u.$$("[data-theme-toggle]").forEach((b) => {
        b.innerHTML = ic;
        L.ui.pulse(b.firstElementChild, "icon-swap");
      });
    }
  });

  /* perbarui lencana (notifikasi) saat data berubah */
  L.store.on(() => {
    const s = L.shells.member;
    if (s && document.getElementById("notifDot")) s.updateBadges();
  });

  function boot() {
    L.store.init();
    L.theme.apply();
    L.svc.sweep();
    R.render();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window.LAIBO);
