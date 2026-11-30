/* Laporan & Aktivitas: ringkasan visual dari data (grafik CSS, tanpa pustaka) */
(function (L) {
  const u = L.u, icon = L.icon, svc = L.svc, ui = L.ui, adm = L.adm;
  const PERIODS = { 30: '30 hari terakhir', 90: '90 hari terakhir' };

  L.pages.admin.reports = {
    render(ctx) {
      const days = ctx.query.p === '90' ? 90 : 30; const s = L.store.get(); const since = L.u.now() - days * u.DAY;
      const inP = s.transactions.filter((t) => new Date(t.startAt || t.createdAt).getTime() >= since);
      const byBook = {}; inP.forEach((t) => { byBook[t.bookId] = (byBook[t.bookId] || 0) + 1; });
      const top = Object.entries(byBook).sort((a, b) => b[1] - a[1]).slice(0, 6); const max = (top[0] || [0, 1])[1];
      /* peminjaman per minggu (6 minggu) */
      const weeks = Array.from({ length: 6 }, (_, i) => { const end = L.u.now() - (5 - i) * 7 * u.DAY, st = end - 7 * u.DAY; return { label: 'M-' + (5 - i), n: s.transactions.filter((t) => { const d = new Date(t.startAt || t.createdAt).getTime(); return d > st && d <= end; }).length }; });
      const wmax = Math.max(1, ...weeks.map((w) => w.n));
      const cs = s.copies; const cnt = (f) => cs.filter(f).length;
      const parts = [['Tersedia', cnt((x) => x.status === 'Tersedia'), 'var(--color-success)'], ['Dipinjam/direservasi', cnt((x) => ['Sedang dipinjam', 'Direservasi', 'Terlambat dikembalikan'].includes(x.status)), 'var(--color-primary)'], ['Dalam perbaikan', cnt((x) => x.status === 'Dalam perbaikan'), 'var(--color-warning)'], ['Lainnya', cnt((x) => !['Tersedia', 'Sedang dipinjam', 'Direservasi', 'Terlambat dikembalikan', 'Dalam perbaikan'].includes(x.status)), 'var(--color-text-muted)']];
      const late = s.transactions.filter((t) => t.status === 'Terlambat');
      const phys = s.transactions.filter((t) => t.kind === 'physical');
      const proc = { 'Disetujui/Siap Diambil': phys.filter((t) => t.status === 'Siap Diambil').length, 'Sedang Dipinjam': phys.filter((t) => t.status === 'Sedang Dipinjam').length, 'Dibatalkan/ditolak': phys.filter((t) => t.status === 'Dibatalkan').length, 'Melewati batas': phys.filter((t) => t.status === 'Melewati Batas Pengambilan').length };
      return `<div>${adm.head('Laporan & Aktivitas', 'Ringkasan visual dari data aplikasi.', `${ui.demoTag('Data Demo')}<button type="button" class="btn btn-secondary" id="exp">${icon('download', 16)} Ekspor CSV</button>`)}
        <div class="toolbar"><span class="label-sm">Periode:</span><div class="segmented" role="group" aria-label="Periode laporan">${Object.entries(PERIODS).map(([k, v]) => `<button type="button" data-p="${k}" aria-pressed="${Number(k) === days}">${v}</button>`).join('')}</div></div>
        <div class="two-col">
          <section class="card"><h2 class="card-title">Koleksi paling sering dipinjam <span class="label-sm">(${PERIODS[days]})</span></h2><div class="bar-chart" role="list">${top.length ? top.map(([id, n]) => `<div class="bar-row" role="listitem"><span class="b-label" title="${u.esc(svc.title(id))}">${u.esc(svc.title(id))}</span><div class="bar-track"><span style="width:${Math.round((n / max) * 100)}%"></span></div><span class="b-val">${n}</span></div>`).join('') : '<p class="muted">Belum ada transaksi pada periode ini.</p>'}</div></section>
          <section class="card"><h2 class="card-title">Jumlah peminjaman per minggu <span class="label-sm">(6 minggu)</span></h2><div class="col-chart" role="img" aria-label="Grafik batang peminjaman per minggu: ${weeks.map((w) => w.label + ' ' + w.n).join(', ')}">${weeks.map((w) => `<div class="col"><b>${w.n}</b><span style="height:${Math.max(4, Math.round((w.n / wmax) * 110))}px"></span>${w.label}</div>`).join('')}</div><p class="label-sm mb-0">M-0 = minggu berjalan.</p></section>
          <section class="card"><h2 class="card-title">Eksemplar: tersedia / dipinjam / dalam perbaikan</h2><div class="stack-bar" role="img" aria-label="${parts.map((p) => p[0] + ' ' + p[1]).join(', ')}">${parts.map((p) => `<span style="width:${(p[1] / Math.max(1, cs.length)) * 100}%;background:${p[2]}"></span>`).join('')}</div><div class="legend">${parts.map((p) => `<span><i style="background:${p[2]}"></i>${p[0]}: <strong>${p[1]}</strong></span>`).join('')}</div></section>
          <section class="card"><h2 class="card-title">Reservasi fisik yang diproses</h2><div class="bar-chart">${Object.entries(proc).map(([k, n]) => `<div class="bar-row"><span class="b-label">${k}</span><div class="bar-track"><span class="alt" style="width:${Math.round((n / Math.max(1, ...Object.values(proc))) * 100)}%"></span></div><span class="b-val">${n}</span></div>`).join('')}</div></section>
          <section class="card"><h2 class="card-title">Pengembalian terlambat</h2>${late.length ? `<ul class="list-plain">${late.map((t) => `<li><div class="l-main"><strong>${u.esc(svc.title(t.bookId))}</strong><div class="l-sub">${u.esc(svc.member(t.memberId).name)} · terlambat ${svc.lateDays(t)} hari</div></div><span class="label-sm">${u.rupiah(svc.accruedFine(t))}</span></li>`).join('')}</ul>` : '<p class="muted">Tidak ada keterlambatan.</p>'}</section>
          <section class="card"><h2 class="card-title">Aktivitas pengelola terbaru</h2><ul class="list-plain">${s.activity.slice(0, 8).map((a) => `<li><div class="l-main"><strong>${u.esc(a.action)}</strong><div class="l-sub">${u.esc(a.target)} · ${u.esc(a.actor)}</div></div><span class="label-sm">${u.relTime(a.at)}</span></li>`).join('')}</ul></section>
        </div></div>`;
    },
    mount(el) {
      el.querySelectorAll('[data-p]').forEach((b) => b.addEventListener('click', () => { L.router.setQuery({ p: b.dataset.p }); L.router.refresh(); }));
      el.querySelector('#exp').addEventListener('click', () => {
        const s = L.store.get();
        const rows = [['ID', 'Anggota', 'Judul', 'Jenis', 'Status', 'Tanggal']].concat(s.transactions.map((t) => [t.id, t.memberId, svc.title(t.bookId), t.kind, t.status, t.startAt || t.createdAt]));
        u.download('laibo-laporan.csv', u.csv(rows)); ui.toast('Laporan CSV diunduh.', 'success');
      });
    }
  };
})(window.LAIBO);
