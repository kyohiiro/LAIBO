/* Sirkulasi: pusat kerja petugas — penyerahan, pengembalian, perpanjangan, riwayat */
(function (L) {
  const u = L.u, icon = L.icon, c = L.c, svc = L.svc, ui = L.ui, adm = L.adm;
  const sel = { member: null };   // anggota terpilih bertahan antar render ulang

  function returnModal(t, after) {
    const late = svc.lateDays(t) || (t.dueAt && new Date(t.dueAt) < L.u.now() ? Math.ceil((L.u.now() - new Date(t.dueAt)) / u.DAY) : 0);
    const fine = late * svc.policy().finePerDay;
    ui.modal({
      title: 'Catat Pengembalian', size: 'sm',
      body: `<p><strong>${u.esc(svc.title(t.bookId))}</strong><br>${u.esc(svc.member(t.memberId).name)} · <code>${u.esc(t.copyId)}</code></p>
        <dl class="kv"><dt>Tanggal pinjam</dt><dd>${u.fmtDate(t.startAt)}</dd><dt>Tenggat</dt><dd>${u.fmtDate(t.dueAt)}</dd><dt>Keterlambatan</dt><dd>${late ? `<strong style="color:var(--color-danger)">${late} hari</strong> — denda ${u.rupiah(fine)}` : 'Tepat waktu'}</dd></dl>
        <div class="field"><label for="rt-cond">Kondisi buku saat dikembalikan</label><select id="rt-cond"><option value="baik">Baik — langsung tersedia</option><option value="periksa">Perlu diperiksa — Menunggu pemeriksaan</option><option value="rusak">Rusak — Dalam perbaikan</option></select></div>`,
      actions: [{ label: 'Batal', variant: 'secondary' }, { label: 'Catat Pengembalian', handler: (ctrl) => { const r = svc.returnPhysical(t.id, ctrl.el.querySelector('#rt-cond').value); ui.result(r); if (!r.ok) return false; after(); } }]
    });
  }

  L.pages.admin.circulation = {
    render(ctx) {
      const tab = ['siap', 'dipinjam', 'riwayat'].includes(ctx.query.tab) ? ctx.query.tab : 'siap';
      const m = sel.member ? svc.member(sel.member) : null;
      return `<div>${adm.head('Sirkulasi', 'Penyerahan, pengembalian, dan perpanjangan buku. Reservasi baru menjadi “Sedang Dipinjam” setelah penyerahan dicatat di sini.', ui.demoTag())}
        <div class="circ-grid">
          <div class="stack">
            <section class="card" aria-labelledby="cm"><h2 id="cm" class="card-title">1. Cari anggota</h2>
              <div class="search-box">${icon('search', 18)}<label class="sr-only" for="mq">Cari anggota berdasarkan ID atau nama</label><input id="mq" class="input" type="search" placeholder="ID atau nama anggota" autocomplete="off"></div>
              <div class="pick-list" id="mPick" aria-live="polite"></div>
              <div id="mSel">${m ? memberCard(m) : '<p class="muted small mt-1">Belum ada anggota dipilih. Daftar di bawah akan menampilkan semua transaksi.</p>'}</div></section>
            <section class="card" aria-labelledby="cc"><h2 id="cc" class="card-title">2. Cari judul / kode eksemplar</h2>
              <div class="search-box">${icon('search', 18)}<label class="sr-only" for="cq2">Cari judul atau kode eksemplar</label><input id="cq2" class="input" type="search" placeholder="mis. LBO-FIS-000124 atau judul" autocomplete="off"></div>
              <div class="pick-list" id="cPick" aria-live="polite"></div></section>
          </div>
          <section class="card" style="min-width:0"><div class="tabs" role="tablist" aria-label="Sirkulasi">
            ${[['siap', 'Siap Diserahkan'], ['dipinjam', 'Sedang Dipinjam'], ['riwayat', 'Riwayat Transaksi']].map((t) => `<button type="button" class="tab" role="tab" data-tab="${t[0]}" aria-selected="${tab === t[0]}">${t[1]}</button>`).join('')}</div>
            <div class="tab-panel" id="cList"></div></section>
        </div></div>`;
    },
    mount(el, ctx) {
      const tab = ['siap', 'dipinjam', 'riwayat'].includes(ctx.query.tab) ? ctx.query.tab : 'siap';
      const after = () => L.router.refresh();
      el.querySelectorAll('[data-tab]').forEach((t) => t.addEventListener('click', () => { L.router.setQuery({ tab: t.dataset.tab }); L.router.refresh(); }));

      function listPaint() {
        const all = L.store.get().transactions.filter((t) => !sel.member || t.memberId === sel.member);
        let rows, heads;
        if (tab === 'siap') {
          heads = ['Anggota', 'Buku', 'Cabang', 'Batas ambil', 'Tindakan']; rows = all.filter((t) => t.status === 'Siap Diambil').map((t) => `<tr><td>${u.esc(svc.member(t.memberId).name)}<div class="label-sm">${t.memberId}</div></td><td>${adm.bookCell(svc.book(t.bookId))}</td><td>${u.esc(svc.branch(t.branch).name)}</td><td>${u.fmtShort(t.pickupDeadline)}<div class="label-sm">${u.dueText(t.pickupDeadline)}</div></td><td><button type="button" class="btn btn-sm" data-hand="${t.id}">Catat Penyerahan</button></td></tr>`);
        } else if (tab === 'dipinjam') {
          heads = ['Anggota', 'Buku / eksemplar', 'Pinjam', 'Tenggat', 'Status', 'Tindakan']; rows = all.filter((t) => ['Sedang Dipinjam', 'Terlambat'].includes(t.status)).sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt)).map((t) => `<tr><td>${u.esc(svc.member(t.memberId).name)}<div class="label-sm">${t.memberId}</div></td><td>${adm.bookCell(svc.book(t.bookId))}<div class="label-sm"><code>${u.esc(t.copyId)}</code></div></td><td>${u.fmtShort(t.startAt)}</td><td>${u.fmtShort(t.dueAt)}<div class="label-sm">${u.dueText(t.dueAt)}</div></td><td>${ui.status(t.status)}${t.status === 'Terlambat' ? `<div class="label-sm">Denda ${u.rupiah(svc.accruedFine(t))}</div>` : ''}</td><td><div class="actions"><button type="button" class="btn btn-sm" data-ret="${t.id}">Pengembalian</button><button type="button" class="btn btn-sm btn-secondary" data-renew="${t.id}">Perpanjang</button></div></td></tr>`);
        } else {
          heads = ['ID', 'Anggota', 'Buku', 'Jenis', 'Tanggal', 'Status']; rows = all.slice().sort((a, b) => new Date(b.returnedAt || b.startAt || b.createdAt) - new Date(a.returnedAt || a.startAt || a.createdAt)).slice(0, 40).map((t) => `<tr><td>${t.id}</td><td>${u.esc(svc.member(t.memberId).name)}</td><td>${u.esc(svc.title(t.bookId))}</td><td>${t.kind === 'digital' ? 'Digital' : 'Fisik'}</td><td>${u.fmtShort(t.returnedAt || t.startAt || t.createdAt)}</td><td>${ui.status(t.status)}</td></tr>`);
        }
        el.querySelector('#cList').innerHTML = (sel.member ? `<p class="small muted">Menampilkan transaksi untuk <strong>${u.esc(svc.member(sel.member).name)}</strong>.</p>` : '') + adm.table(heads, rows, tab === 'siap' ? 'Tidak ada reservasi yang siap diserahkan.' : 'Tidak ada data.');
      }
      listPaint();

      /* pilih anggota */
      const mq = el.querySelector('#mq'), mPick = el.querySelector('#mPick');
      mq.addEventListener('input', u.debounce(() => {
        const q = u.norm(mq.value.trim()); if (!q) { mPick.innerHTML = ''; return; }
        const hits = L.store.get().members.filter((m) => u.norm(m.id + ' ' + m.name).includes(q)).slice(0, 6);
        mPick.innerHTML = hits.length ? hits.map((m) => `<button type="button" class="member-pick" data-pick-m="${m.id}">${c.avatar(m.name, 'sm')}<span class="grow"><strong>${u.esc(m.name)}</strong><br><span class="label-sm">${m.id}</span></span>${ui.status(m.status)}</button>`).join('') : '<p class="small muted">Anggota tidak ditemukan.</p>';
      }, 120));
      el.addEventListener('click', (e) => {
        const g = (a) => { const x = e.target.closest('[' + a + ']'); return x ? x.getAttribute(a) : null; }; let id;
        if ((id = g('data-pick-m'))) { sel.member = id; after(); return; }
        if (e.target.closest('[data-clear-m]')) { sel.member = null; after(); return; }
        if ((id = g('data-hand'))) {
          const t = svc.tx(id); return ui.confirm({ title: 'Catat penyerahan buku?', message: `Serahkan “${u.esc(svc.title(t.bookId))}” kepada <strong>${u.esc(svc.member(t.memberId).name)}</strong>. Status berubah menjadi Sedang Dipinjam dan tenggat dihitung ${svc.policy().physicalLoanDays} hari.`, confirmLabel: 'Catat Penyerahan', onConfirm: () => { ui.result(svc.handover(id)); after(); } });
        }
        if ((id = g('data-ret'))) return returnModal(svc.tx(id), after);
        if ((id = g('data-renew'))) { const t = svc.tx(id); return ui.confirm({ title: 'Perpanjang pinjaman?', message: `Perpanjang “${u.esc(svc.title(t.bookId))}” untuk ${u.esc(svc.member(t.memberId).name)}. Hanya diperbolehkan bila belum terlambat, belum melewati batas perpanjangan, dan tidak ada antrean.`, confirmLabel: 'Perpanjang', onConfirm: () => { ui.result(svc.renew(id, true)); after(); } }); }
        if ((id = g('data-lend'))) {
          const cp = svc.copy(id); if (!sel.member) { ui.toast('Pilih anggota terlebih dahulu (langkah 1).', 'error'); return; }
          const m = svc.member(sel.member);
          return ui.confirm({ title: 'Catat peminjaman langsung?', message: `Pinjamkan <code>${u.esc(cp.id)}</code> (“${u.esc(svc.title(cp.bookId))}”) kepada <strong>${u.esc(m.name)}</strong> tanpa reservasi.`, confirmLabel: 'Catat Peminjaman', onConfirm: () => { ui.result(svc.walkInLoan(sel.member, id)); after(); } });
        }
        if ((id = g('data-dig'))) {
          if (!sel.member) { ui.toast('Pilih anggota terlebih dahulu (langkah 1).', 'error'); return; }
          return ui.confirm({ title: 'Aktifkan akses digital?', message: `Aktifkan akses “${u.esc(svc.title(id))}” untuk ${u.esc(svc.member(sel.member).name)}. Buku akan muncul di Rak Digital anggota dengan masa pinjam yang tampak pada detail pinjaman.`, confirmLabel: 'Aktifkan Akses', onConfirm: () => { ui.result(svc.activateDigitalFor(sel.member, id)); after(); } });
        }
      });

      /* cari judul/eksemplar */
      const cq = el.querySelector('#cq2'), cPick = el.querySelector('#cPick');
      cq.addEventListener('input', u.debounce(() => {
        const q = u.norm(cq.value.trim()); if (!q) { cPick.innerHTML = ''; return; }
        const copies = L.store.get().copies.filter((x) => u.norm(x.id + ' ' + svc.title(x.bookId)).includes(q)).slice(0, 5);
        const digs = L.store.get().books.filter((b) => b.digital && u.norm(b.title).includes(q)).slice(0, 3);
        cPick.innerHTML = (copies.length ? '<h3 class="label-sm" style="margin:6px 0 0">Eksemplar fisik</h3>' + copies.map((x) => `<div class="member-pick"><span class="grow"><strong>${u.esc(svc.title(x.bookId))}</strong><br><code class="label-sm">${u.esc(x.id)}</code> · ${u.esc(svc.branch(x.branch).name)}</span>${ui.status(x.status)}<button type="button" class="btn btn-sm" data-lend="${u.esc(x.id)}" ${x.status === 'Tersedia' ? '' : 'disabled aria-disabled="true"'}>Pinjamkan</button></div>`).join('') : '')
          + (digs.length ? '<h3 class="label-sm" style="margin:10px 0 0">Koleksi digital</h3>' + digs.map((b) => { const di = svc.digitalInfo(b.id); return `<div class="member-pick"><span class="grow"><strong>${u.esc(b.title)}</strong><br><span class="label-sm">${di.available} dari ${di.total} lisensi tersedia</span></span><button type="button" class="btn btn-sm btn-secondary" data-dig="${b.id}" ${di.available ? '' : 'disabled aria-disabled="true"'}>Aktifkan Akses</button></div>`; }).join('') : '')
          || '<p class="small muted">Tidak ada judul atau eksemplar yang cocok.</p>';
      }, 120));
    }
  };

  function memberCard(m) {
    const s = svc.memberSummary(m.id);
    return `<div class="card mt-1" style="background:var(--color-bg)"><div class="row">${c.avatar(m.name)}<div class="grow"><strong>${u.esc(m.name)}</strong><div class="label-sm">${m.id}</div></div>${ui.status(m.status)}</div>
      <dl class="kv mt-1"><dt>Pinjaman fisik aktif</dt><dd>${s.borrowed} · reservasi ${s.reservations}</dd><dt>Pinjaman digital aktif</dt><dd>${s.digital}</dd><dt>Denda/catatan</dt><dd>${s.fines ? u.rupiah(s.fines) : '—'}</dd></dl>
      ${m.status !== 'aktif' ? `<div class="alert alert-warning mt-1">${icon('alert', 16)}<div>Akun ${m.status}: peminjaman tidak dapat dicatat.</div></div>` : ''}
      <div class="row mt-1"><a class="btn btn-sm btn-secondary" href="#/admin/anggota/${encodeURIComponent(m.id)}">Detail Anggota</a><button type="button" class="btn btn-sm btn-ghost" data-clear-m>Ganti Anggota</button></div></div>`;
  }
})(window.LAIBO);
