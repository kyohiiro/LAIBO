/* Kerangka area pengelola: sidebar (drawer di mobile) + topbar */
(function (L) {
  const u = L.u, icon = L.icon;
  L.shells = L.shells || {};

  const MENU = [
    { key: 'dashboard', href: '#/admin', label: 'Dashboard', icon: 'dashboard' },
    { key: 'katalog', href: '#/admin/katalog', label: 'Katalog & Koleksi', icon: 'layers' },
    { key: 'inventaris', href: '#/admin/inventaris', label: 'Inventaris/Eksemplar', icon: 'package' },
    { key: 'sirkulasi', href: '#/admin/sirkulasi', label: 'Sirkulasi', icon: 'repeat', },
    { key: 'reservasi', href: '#/admin/reservasi', label: 'Reservasi & Antrean', icon: 'calendar', badge: 'res' },
    { key: 'anggota', href: '#/admin/anggota', label: 'Anggota', icon: 'users' },
    { key: 'bantuan', href: '#/admin/bantuan', label: 'Pusat Bantuan', icon: 'message', badge: 'tix' },
    { key: 'laporan', href: '#/admin/laporan', label: 'Laporan & Aktivitas', icon: 'chart' },
    { key: 'pengaturan', href: '#/admin/pengaturan', label: 'Pengaturan', icon: 'settings' },
    { key: 'staf', href: '#/admin/staf', label: 'Manajemen Staf', icon: 'shield', adminOnly: true }
  ];

  function build(root) {
    root.dataset.shell = 'admin';
    root.innerHTML = `
      <a class="skip-link" href="#main" data-skip>Lewati ke konten utama</a>
      <div class="a-shell">
        <aside class="a-sidebar" id="aSide" aria-label="Menu pengelola">
          <div class="a-side-head"><div><a class="logo" href="#/admin"><span class="logo-dot" aria-hidden="true"></span>LAIBO</a><small>AREA PENGELOLA</small></div>
            <button type="button" class="icon-btn only-mobile" id="aClose" aria-label="Tutup menu" style="color:inherit">${icon('x')}</button></div>
          <nav class="a-menu" id="aMenu" aria-label="Navigasi pengelola"></nav>
          <div class="a-side-foot" id="aFoot"></div>
        </aside>
        <div class="a-scrim" id="aScrim"></div>
        <div style="min-width:0">
          <header class="a-topbar">
            <button type="button" class="icon-btn only-mobile" id="aOpen" aria-label="Buka menu navigasi" aria-controls="aSide" aria-expanded="false">${icon('menu')}</button>
            <p class="a-title" id="aTitle">Area Pengelola</p>
            <span class="only-desktop-flex" id="aRole"></span>
            <button type="button" class="icon-btn" data-theme-toggle aria-label="Ganti tema terang/gelap" title="Ganti tema">${icon('moon')}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-logout>${icon('logout', 16)} <span>Keluar</span></button>
          </header>
          <main id="main" class="a-content" tabindex="-1"></main>
        </div>
      </div>`;
    document.body.classList.remove('has-bottomnav'); document.body.classList.add('admin-mode');
    const side = u.$('#aSide', root), scrim = u.$('#aScrim', root), openBtn = u.$('#aOpen', root);
    const close = () => { side.classList.remove('open'); scrim.classList.remove('open'); openBtn.setAttribute('aria-expanded', 'false'); };
    openBtn.addEventListener('click', () => { side.classList.add('open'); scrim.classList.add('open'); openBtn.setAttribute('aria-expanded', 'true'); const f = u.$('a', side); if (f) f.focus(); });
    u.$('#aClose', root).addEventListener('click', close); scrim.addEventListener('click', close);
    side.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && side.classList.contains('open')) { close(); openBtn.focus(); } });
  }

  L.shells.admin = {
    ensure(root) { if (root.dataset.shell !== 'admin') build(root); return u.$('#main', root); },
    update(route) {
      const root = document.getElementById('app'); const st = L.svc.staff(); const isAdmin = st && st.role === 'Administrator';
      const s = L.store.get();
      const counts = { res: s.transactions.filter((t) => t.status === 'Menunggu Persetujuan').length, tix: s.tickets.filter((t) => t.status === 'Baru').length };
      u.$('#aMenu', root).innerHTML = MENU.filter((m) => !m.adminOnly || isAdmin).map((m) =>
        `<a href="${m.href}" ${route.nav === m.key ? 'aria-current="page"' : ''}>${icon(m.icon, 20)}<span>${m.label}</span>${m.badge && counts[m.badge] ? `<span class="badge-count" aria-label="${counts[m.badge]} perlu ditangani">${counts[m.badge]}</span>` : ''}</a>`).join('');
      u.$('#aRole', root).innerHTML = `${L.ui.demoTag('Data Demo')} ${L.ui.badge(st ? st.role : '', isAdmin ? 'info' : 'neutral', 'no-dot')}`;
      u.$('#aFoot', root).innerHTML = st ? `<strong style="color:inherit">${u.esc(st.name)}</strong><br>${u.esc(st.id)} · ${u.esc(st.role)}` : '';
      const tb = u.$('[data-theme-toggle]', root); if (tb) tb.innerHTML = icon(L.theme.resolved() === 'dark' ? 'sun' : 'moon');
      const t = u.$('#aTitle', root); if (t) t.textContent = route.title || 'Area Pengelola';
    },
    updateBadges() { /* dihitung ulang pada setiap render halaman */ }
  };
})(window.LAIBO);
