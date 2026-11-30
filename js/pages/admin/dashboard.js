/* Dashboard pengelola + helper bersama area pengelola (L.adm) */
(function (L) {
  const u = L.u, icon = L.icon, c = L.c, svc = L.svc, ui = L.ui;
  L.pages = L.pages || {}; L.pages.admin = L.pages.admin || {};

  const adm = (L.adm = {});
  adm.head = (title, sub, right = '') => `<div class="page-head row between wrap" style="align-items:flex-end"><div><h1>${u.esc(title)}</h1>${sub ? `<p>${sub}</p>` : ''}</div><div class="row wrap">${right}</div></div>`;
  adm.search = (id, ph, val) => `<div class="search-box search-box-adm">${icon('search', 18)}<label class="sr-only" for="${id}">${u.esc(ph)}</label><input id="${id}" class="input" type="search" value="${u.esc(val || '')}" placeholder="${u.esc(ph)}" autocomplete="off"></div>`;
  adm.select = (id, label, opts, val) => `<label class="sr-only" for="${id}">${u.esc(label)}</label><select id="${id}" class="select" style="width:auto;min-height:42px">${opts.map((o) => { const v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o; return `<option value="${u.esc(v)}"${String(val) === String(v) ? ' selected' : ''}>${u.esc(l)}</option>`; }).join('')}</select>`;
  adm.bookCell = (b) => b ? `<div class="cell-book"><img class="mini-cover" src="${c.coverSrc(b)}" alt=""><div><strong>${u.esc(b.title)}</strong><div class="label-sm">${u.esc(b.author)}</div></div></div>` : '<em>(judul dihapus)</em>';
  adm.table = (heads, rows, empty = 'Tidak ada data yang cocok.') => `<div class="table-wrap"><table class="data-table"><thead><tr>${heads.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.length ? rows.join('') : `<tr><td colspan="${heads.length}" class="table-empty">${empty}</td></tr>`}</tbody></table></div>`;
  adm.stat = (href, label, num, sub, ic, alert) => `<a class="stat ${alert && num ? 'alert-stat' : ''}" href="${href}"><div class="s-top"><span>${label}</span>${icon(ic, 18)}</div><div class="s-num">${num}</div><div class="s-sub">${sub || ''}</div></a>`;
  adm.isAdmin = () => svc.isAdmin();
  /* kontrol cari/filter: pertahankan state antar render ulang */
  adm.mem = {};
  adm.state = (key, init) => (adm.mem[key] = adm.mem[key] || Object.assign({}, init));

  L.pages.admin.dashboard = {
    render() {
      const s = L.store.get(); const tx = s.transactions;
      const phys = tx.filter((t) => t.kind === 'physical'); const activeLoans = phys.filter((t) => ['Sedang Dipinjam', 'Terlambat'].includes(t.status)).length + tx.filter((t) => t.kind === 'digital' && t.status === 'Aktif').length;
      const pending = tx.filter((t) => t.status === 'Menunggu Persetujuan');
      const late = phys.filter((t) => t.status === 'Terlambat');
      const repair = s.copies.filter((x) => x.status === 'Dalam perbaikan');
      const need = s.copies.filter((x) => ['Dalam perbaikan', 'Menunggu pemeriksaan', 'Baru/Diterima', 'Rusak/tidak layak'].includes(x.status));
      const tk = s.tickets; const tkNew = tk.filter((t) => t.status === 'Baru').length;
      const lic = s.books.reduce((a, b) => a + (b.digital ? b.digital.totalLicenses : 0), 0);
      const st = svc.staff();
      return `<div>${adm.head('Dashboard', `Selamat bekerja, <strong>${u.esc(st.name)}</strong> (${u.esc(st.role)}). Ringkasan operasional hari ini.`, ui.demoTag('Data Demo — bukan dari database aktif'))}
        <div class="stat-grid">
          ${adm.stat('#/admin/katalog', 'Total judul koleksi', s.books.length, s.books.filter((b) => b.publishStatus === 'aktif').length + ' aktif di katalog', 'layers')}
          ${adm.stat('#/admin/inventaris', 'Total eksemplar fisik', s.copies.length, s.copies.filter((x) => x.status === 'Tersedia').length + ' tersedia', 'package')}
          ${adm.stat('#/admin/katalog', 'Koleksi digital / lisensi', s.books.filter((b) => b.digital).length + ' / ' + lic, 'judul digital / total lisensi akses', 'tablet')}
          ${adm.stat('#/admin/sirkulasi', 'Peminjaman aktif', activeLoans, 'digital + fisik', 'repeat')}
          ${adm.stat('#/admin/reservasi', 'Reservasi menunggu persetujuan', pending.length, 'perlu ditindaklanjuti', 'calendar', true)}
          ${adm.stat('#/admin/sirkulasi', 'Pengembalian terlambat', late.length, 'buku fisik', 'clock', true)}
          ${adm.stat('#/admin/inventaris', 'Buku dalam perbaikan', repair.length, 'eksemplar', 'clipboard')}
          ${adm.stat('#/admin/bantuan', 'Pesan bantuan belum ditangani', tkNew, 'tiket berstatus Baru', 'message', true)}
        </div>
        <div class="two-col">
          <section class="card"><div class="panel-head"><h2>Reservasi yang perlu diproses</h2><a class="link-more" href="#/admin/reservasi">Buka halaman</a></div>
            ${pending.length ? `<ul class="list-plain">${pending.slice(0, 5).map((t) => `<li><div class="l-main"><strong>${u.esc(svc.title(t.bookId))}</strong><div class="l-sub">${u.esc(svc.member(t.memberId).name)} · ${u.esc(svc.branch(t.branch).name)} · ${u.relTime(t.createdAt)}</div></div><a class="btn btn-sm" href="#/admin/reservasi?tab=menunggu">Proses</a></li>`).join('')}</ul>` : '<p class="muted">Tidak ada reservasi yang menunggu persetujuan.</p>'}</section>
          <section class="card"><div class="panel-head"><h2>Perlu pemeriksaan / perbaikan</h2><a class="link-more" href="#/admin/inventaris">Inventaris</a></div>
            ${need.length ? `<ul class="list-plain">${need.slice(0, 5).map((x) => `<li><div class="l-main"><strong>${u.esc(svc.title(x.bookId))}</strong><div class="l-sub">${u.esc(x.id)} · ${u.esc(svc.branch(x.branch).name)}</div></div>${ui.status(x.status)}</li>`).join('')}</ul>` : '<p class="muted">Semua eksemplar dalam kondisi siap.</p>'}</section>
          <section class="card"><div class="panel-head"><h2>Aktivitas peminjaman & pengembalian terbaru</h2><a class="link-more" href="#/admin/laporan">Semua aktivitas</a></div>
            <ul class="list-plain">${s.activity.slice(0, 6).map((a) => `<li><div class="l-main"><strong>${u.esc(a.action)}</strong><div class="l-sub">${u.esc(a.target)} · oleh ${u.esc(a.actor)}</div></div><span class="label-sm">${u.relTime(a.at)}</span></li>`).join('')}</ul></section>
          <section class="card"><div class="panel-head"><h2>Ringkasan tiket bantuan</h2><a class="link-more" href="#/admin/bantuan">Buka inbox</a></div>
            <div class="tile-grid" style="grid-template-columns:repeat(2,1fr)">${['Baru', 'Diproses', 'Menunggu Balasan', 'Selesai'].map((k) => `<div class="stat-tile"><div class="num">${tk.filter((t) => t.status === k).length}</div><div class="lbl">${k}</div></div>`).join('')}</div></section>
        </div>
      </div>`;
    }
  };
})(window.LAIBO);
