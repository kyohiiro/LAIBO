/* Reservasi & Antrean: setujui/tolak dengan alasan, ubah status, lihat antrean */
(function (L) {
  const u = L.u, icon = L.icon, c = L.c, svc = L.svc, ui = L.ui, adm = L.adm;
  const TABS = [['baru', 'Reservasi Baru'], ['menunggu', 'Menunggu Persetujuan'], ['siap', 'Siap Diambil'], ['lewat', 'Melewati Batas'], ['batal', 'Dibatalkan'], ['antrean', 'Antrean']];

  function rows() {
    const tx = L.store.get().transactions.filter((t) => t.kind === 'physical');
    const dayAgo = L.u.now() - u.DAY;
    return {
      baru: tx.filter((t) => ['Menunggu Persetujuan', 'Siap Diambil'].includes(t.status) && new Date(t.createdAt).getTime() > dayAgo),
      menunggu: tx.filter((t) => t.status === 'Menunggu Persetujuan'),
      siap: tx.filter((t) => t.status === 'Siap Diambil'),
      lewat: tx.filter((t) => t.status === 'Melewati Batas Pengambilan'),
      batal: tx.filter((t) => t.status === 'Dibatalkan'),
      antrean: L.store.get().queue.filter((q) => ['Menunggu', 'Tersedia'].includes(q.status))
    };
  }

  function detail(t, after) {
    const m = svc.member(t.memberId), b = svc.book(t.bookId), cp = svc.copy(t.copyId);
    ui.modal({ title: 'Detail Reservasi', size: 'md', body: `<div class="row" style="align-items:flex-start">${c.cover(b, 'cover')}<div style="min-width:0;flex:1"><h3 style="margin:0 0 4px">${u.esc(b.title)}</h3><p class="muted small">${u.esc(b.author)}</p>${ui.status(t.status)} ${b.requiresApproval ? ui.badge('Perlu persetujuan', 'warning') : ''}</div></div>
      <h3 style="margin-top:14px">Pemohon</h3><dl class="kv"><dt>Nama</dt><dd>${u.esc(m.name)} (${m.id})</dd><dt>Status akun</dt><dd>${ui.status(m.status)}</dd><dt>Pinjaman fisik aktif</dt><dd>${svc.activePhysical(m.id).length} dari ${svc.policy().maxPhysical}</dd><dt>Denda/catatan</dt><dd>${svc.memberFines(m.id) ? u.rupiah(svc.memberFines(m.id)) : '—'}</dd></dl>
      <h3>Reservasi</h3><dl class="kv"><dt>ID</dt><dd>${t.id}</dd><dt>Dibuat</dt><dd>${u.fmtDateTime(t.createdAt)}</dd><dt>Cabang</dt><dd>${u.esc(svc.branch(t.branch).name)}</dd><dt>Eksemplar</dt><dd>${cp ? `<code>${u.esc(cp.id)}</code> · ${u.esc(cp.room)} · ${u.esc(cp.shelf)}` : '—'}</dd>${t.pickupDeadline ? `<dt>Batas pengambilan</dt><dd>${u.fmtDate(t.pickupDeadline)}</dd>` : ''}${t.rejectReason ? `<dt>Alasan</dt><dd>${u.esc(t.rejectReason)}</dd>` : ''}${t.note ? `<dt>Catatan</dt><dd>${u.esc(t.note)}</dd>` : ''}</dl>`,
      actions: actionsFor(t, after, true) });
  }
  function rejectModal(t, after) {
    ui.modal({ title: t.status === 'Siap Diambil' ? 'Batalkan Reservasi' : 'Tolak Reservasi', size: 'sm',
      body: `<p>“${u.esc(svc.title(t.bookId))}” — ${u.esc(svc.member(t.memberId).name)}</p>${c.field({ id: 'rj', label: 'Alasan (wajib, dikirim ke anggota sebagai notifikasi)', type: 'textarea', rows: 3, required: true })}<p class="small muted">Eksemplar akan dilepas dan anggota diberi tahu. Aksi ini tercatat di log aktivitas.</p>`,
      actions: [{ label: 'Kembali', variant: 'secondary' }, { label: t.status === 'Siap Diambil' ? 'Batalkan Reservasi' : 'Tolak Reservasi', variant: 'danger', handler: (ctrl) => { const r = svc.rejectReservation(t.id, ctrl.el.querySelector('#rj').value); if (!r.ok) { c.setError(ctrl.el, 'rj', r.msg); return false; } ui.result(r); after(); } }] });
  }
  function actionsFor(t, after, inModal) {
    const a = [];
    if (t.status === 'Menunggu Persetujuan') {
      a.push({ label: 'Tolak', variant: 'danger-outline', handler: () => { rejectModal(t, after); } });
      a.push({ label: 'Setujui & Siap Diambil', handler: () => { ui.confirm({ title: 'Setujui reservasi?', message: `Reservasi “${u.esc(svc.title(t.bookId))}” disetujui dan status menjadi <strong>Siap Diambil</strong>. Batas pengambilan ${svc.policy().pickupDays} hari. Anggota diberi notifikasi.`, confirmLabel: 'Setujui', onConfirm: () => { ui.result(svc.approveReservation(t.id)); after(); } }); } });
    } else if (t.status === 'Siap Diambil') {
      a.push({ label: 'Batalkan', variant: 'danger-outline', handler: () => { rejectModal(t, after); } });
      a.push({ label: 'Catat Penyerahan', handler: () => { ui.confirm({ title: 'Catat penyerahan buku?', message: `Buku diserahkan kepada ${u.esc(svc.member(t.memberId).name)}; status menjadi <strong>Sedang Dipinjam</strong>.`, confirmLabel: 'Catat Penyerahan', onConfirm: () => { ui.result(svc.handover(t.id)); after(); } }); } });
    }
    return inModal ? [{ label: 'Tutup', variant: 'secondary' }].concat(a) : a;
  }

  L.pages.admin.reservations = {
    render(ctx) {
      const tab = TABS.some((t) => t[0] === ctx.query.tab) ? ctx.query.tab : 'menunggu'; const r = rows();
      return `<div>${adm.head('Reservasi & Antrean', 'Petugas menyetujui atau menolak (dengan alasan) dan mengubah status menjadi Siap Diambil. Setiap perubahan meminta konfirmasi.', ui.demoTag())}
        <div class="tabs" role="tablist" aria-label="Status reservasi">${TABS.map((t) => `<button type="button" class="tab" role="tab" data-tab="${t[0]}" aria-selected="${tab === t[0]}">${t[1]}<span class="count">${r[t[0]].length}</span></button>`).join('')}</div>
        <div class="tab-panel" id="rBody">${tab === 'antrean'
          ? adm.table(['Anggota', 'Judul', 'Jalur', 'Posisi', 'Status', 'Bergabung'], r.antrean.map((q) => `<tr><td>${u.esc(svc.member(q.memberId).name)}<div class="label-sm">${q.memberId}</div></td><td>${u.esc(svc.title(q.bookId))}</td><td>${q.track === 'digital' ? 'Digital (lisensi)' : 'Fisik · ' + u.esc(q.branch === 'ANY' ? 'cabang mana pun' : svc.branch(q.branch).name)}</td><td class="num">${svc.queuePosition(q) || '—'}</td><td>${ui.status(q.status)}${q.offerDeadline ? `<div class="label-sm">konfirmasi sebelum ${u.fmtShort(q.offerDeadline)}</div>` : ''}</td><td>${u.fmtShort(q.joinedAt)}</td></tr>`), 'Tidak ada antrean aktif.')
          : adm.table(['ID', 'Pemohon', 'Judul', 'Cabang', 'Dibuat', tab === 'siap' ? 'Batas ambil' : 'Status', 'Tindakan'], r[tab].map((t) => `<tr><td>${t.id}</td><td>${u.esc(svc.member(t.memberId).name)}<div class="label-sm">${t.memberId}</div></td><td>${adm.bookCell(svc.book(t.bookId))}</td><td>${u.esc(svc.branch(t.branch).name)}</td><td>${u.fmtShort(t.createdAt)}<div class="label-sm">${u.relTime(t.createdAt)}</div></td><td>${tab === 'siap' ? u.fmtShort(t.pickupDeadline) : ui.status(t.status)}${t.rejectReason ? `<div class="label-sm">${u.esc(t.rejectReason)}</div>` : ''}</td><td><div class="actions"><button type="button" class="btn btn-sm btn-secondary" data-d="${t.id}">Detail</button>${t.status === 'Menunggu Persetujuan' ? `<button type="button" class="btn btn-sm" data-ap="${t.id}">Setujui</button><button type="button" class="btn btn-sm btn-danger-outline" data-rj="${t.id}">Tolak</button>` : ''}${t.status === 'Siap Diambil' ? `<button type="button" class="btn btn-sm" data-hd="${t.id}">Penyerahan</button><button type="button" class="btn btn-sm btn-danger-outline" data-rj="${t.id}">Batalkan</button>` : ''}</div></td></tr>`), 'Tidak ada reservasi pada kategori ini.')}</div></div>`;
    },
    mount(el) {
      const after = () => L.router.refresh();
      el.querySelectorAll('[data-tab]').forEach((t) => t.addEventListener('click', () => { L.router.setQuery({ tab: t.dataset.tab }); L.router.refresh(); }));
      el.querySelector('#rBody').addEventListener('click', (e) => {
        const g = (a) => { const x = e.target.closest('[' + a + ']'); return x ? x.getAttribute(a) : null; }; let id;
        if ((id = g('data-d'))) detail(svc.tx(id), after);
        else if ((id = g('data-ap'))) { const t = svc.tx(id); actionsFor(t, after)[1].handler(); }
        else if ((id = g('data-hd'))) { const t = svc.tx(id); actionsFor(t, after)[1].handler(); }
        else if ((id = g('data-rj'))) rejectModal(svc.tx(id), after);
      });
    }
  };
})(window.LAIBO);
