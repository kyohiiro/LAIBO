/* Inventaris/Eksemplar: data eksemplar fisik, pemeriksaan kelayakan, sumber perolehan */
(function (L) {
  const u = L.u, icon = L.icon, c = L.c, svc = L.svc, ui = L.ui, adm = L.adm;
  const SOURCES = ['Pembelian', 'Hibah/Sumbangan', 'Transfer dari unit/cabang lain', 'Pengadaan program', 'Sumber lain'];
  const CHECKS = ['Sampul dan jilid dalam kondisi baik', 'Halaman lengkap', 'Tidak ada kerusakan yang mengganggu pembacaan', 'Informasi bibliografi sesuai', 'Kode inventaris dan label lokasi terbaca', 'Buku aman untuk disirkulasikan'];
  const RESULTS = ['Layak dipinjam', 'Layak dengan catatan', 'Perlu perbaikan', 'Tidak layak/tidak disirkulasikan'];

  /* barcode visual (tidak dapat dipindai) dari kode */
  function barcode(code) {
    let x = 0; const bars = [];
    for (let i = 0; i < code.length; i++) { const n = code.charCodeAt(i); for (let k = 0; k < 4; k++) { const w = ((n >> k) & 1) + 1; if (k % 2 === 0) bars.push(`<rect x="${x}" y="0" width="${w}" height="40"/>`); x += w + 1; } }
    return `<svg viewBox="0 0 ${x} 40" width="100%" height="48" preserveAspectRatio="none" role="img" aria-label="Barcode visual untuk ${u.esc(code)} (tidak dapat dipindai)" fill="currentColor">${bars.join('')}</svg>`;
  }

  function inspect(cp, after) {
    ui.modal({
      title: 'Pemeriksaan Kelayakan Eksemplar', size: 'md',
      body: `<p><strong>${u.esc(svc.title(cp.bookId))}</strong><br><code>${u.esc(cp.id)}</code> · status saat ini ${ui.status(cp.status)}</p>
        <fieldset style="border:0;padding:0;margin:0"><legend class="lbl" style="font-weight:700;margin-bottom:4px">Checklist pemeriksaan fisik</legend>${CHECKS.map((x, i) => `<label class="check"><input type="checkbox" name="ck" value="${i}"><span>${x}</span></label>`).join('')}</fieldset>
        <div class="field mt-1"><label for="ins-res">Hasil pemeriksaan</label><select id="ins-res">${RESULTS.map((r) => `<option>${r}</option>`).join('')}</select><span class="hint">“Layak dipinjam” menjadikan eksemplar Tersedia; “Perlu perbaikan” → Dalam perbaikan; “Tidak layak” → Rusak/tidak layak.</span></div>${c.field({ id: 'ins-note', label: 'Catatan', type: 'textarea', rows: 2 })}`,
      actions: [{ label: 'Batal', variant: 'secondary' }, { label: 'Simpan Hasil', handler: (ctrl) => {
        const checks = CHECKS.map((x, i) => ({ label: x, ok: !!ctrl.el.querySelector(`[name=ck][value="${i}"]:checked`) })); const res = ctrl.el.querySelector('#ins-res').value;
        if (res === 'Layak dipinjam' && checks.some((x) => !x.ok)) { ui.toast('“Layak dipinjam” memerlukan seluruh butir checklist terpenuhi. Pilih “Layak dengan catatan” atau “Perlu perbaikan”.', 'error', 6000); return false; }
        const r = svc.inspectCopy(cp.id, checks, res, ctrl.el.querySelector('#ins-note').value.trim()); ui.result(r); if (!r.ok) return false; after();
      } }]
    });
  }

  function copyDetail(cp, after) {
    const b = svc.book(cp.bookId); const hist = L.store.get().inspections.filter((i) => i.copyId === cp.id).slice(0, 3);
    const active = svc.tx ? L.store.get().transactions.find((t) => t.copyId === cp.id && ['Menunggu Persetujuan', 'Siap Diambil', 'Sedang Dipinjam', 'Terlambat'].includes(t.status)) : null;
    const inCirc = ['Direservasi', 'Sedang dipinjam', 'Terlambat dikembalikan'].includes(cp.status);
    const d = ui.drawer({
      title: 'Detail Eksemplar', body: `<div style="color:var(--color-text);padding:10px;border:var(--bw) dashed var(--color-border);border-radius:12px;margin-bottom:12px">${barcode(cp.id)}<div class="center small" style="text-align:center"><code>${u.esc(cp.id)}</code> <span class="label-sm">(barcode visual saja)</span></div></div>
        <h3 style="margin:0 0 6px">${u.esc(b.title)}</h3><p class="small muted">${u.esc(b.author)}</p>
        <dl class="kv"><dt>Status</dt><dd>${ui.status(cp.status)}</dd><dt>Kondisi terakhir</dt><dd>${u.esc(cp.condition)}</dd><dt>Kode klasifikasi</dt><dd>${u.esc(cp.classification)} <span class="label-sm">— terpisah dari kode inventaris</span></dd><dt>Lokasi</dt><dd>${u.esc(svc.branch(cp.branch).name)} · ${u.esc(cp.room)} · rak ${u.esc(cp.shelf)} · tingkat ${cp.level}</dd><dt>Perolehan</dt><dd>${u.esc(cp.source)} · ${u.fmtShort(cp.acquiredAt)}</dd><dt>Harga/perkiraan</dt><dd>${cp.price ? u.rupiah(cp.price) : '—'}</dd><dt>Pemeriksaan terakhir</dt><dd>${cp.lastInspection ? u.fmtShort(cp.lastInspection) : 'Belum pernah'}</dd><dt>Catatan</dt><dd>${u.esc(cp.note || '—')}</dd>${active ? `<dt>Transaksi aktif</dt><dd>${active.id} · ${u.esc(svc.member(active.memberId).name)}</dd>` : ''}</dl>
        <p class="small muted">Status eksemplar terpisah dari status publikasi judul (${ui.status(b.publishStatus)}).</p>
        ${hist.length ? `<h3>Riwayat pemeriksaan</h3><ul class="list-plain">${hist.map((h) => `<li><div class="l-main"><strong>${u.esc(h.result)}</strong><div class="l-sub">${u.esc(h.by)} · ${u.fmtShort(h.at)}${h.note ? ' · ' + u.esc(h.note) : ''}</div></div></li>`).join('')}</ul>` : ''}
        ${inCirc ? `<div class="alert alert-info">${icon('info', 18)}<div>Eksemplar sedang dalam sirkulasi; status dan pemeriksaan tersedia setelah dikembalikan.</div></div>` : `<div class="field mt-2"><label for="cp-status">Ubah status manual</label><select id="cp-status">${L.COPY_STATUS.filter((s) => !['Direservasi', 'Sedang dipinjam', 'Terlambat dikembalikan'].includes(s)).map((s) => `<option${s === cp.status ? ' selected' : ''}>${s}</option>`).join('')}</select></div>`}`,
      actions: inCirc ? [{ label: 'Tutup', variant: 'secondary' }] : [{ label: 'Simpan Status', variant: 'secondary', handler: (ctrl) => { const v = ctrl.el.querySelector('#cp-status').value; if (v === cp.status) return; const r = svc.updateCopy(cp.id, { status: v }); ui.result(r); if (!r.ok) return false; after(); } }, { label: 'Periksa Kelayakan', handler: () => { inspect(cp, after); } }]
    });
  }

  function acquisitionForm(after) {
    ui.modal({
      title: 'Catat Perolehan Eksemplar', size: 'md',
      body: `<div class="form-grid cols-2">${c.field({ id: 'aq-book', label: 'Judul', type: 'select', required: true, cls: 'span-2', options: L.store.get().books.map((b) => ({ value: b.id, label: b.title })) })}
        ${c.field({ id: 'aq-src', label: 'Sumber perolehan', type: 'select', options: SOURCES })}${c.field({ id: 'aq-date', label: 'Tanggal penerimaan', type: 'date', value: new Date(L.u.now()).toISOString().slice(0, 10) })}
        ${c.field({ id: 'aq-party', label: 'Pihak/sumber', placeholder: 'mis. nama toko, donatur, cabang asal' })}${c.field({ id: 'aq-qty', label: 'Jumlah eksemplar', type: 'number', value: 1, min: 1, max: 20, required: true })}
        ${c.field({ id: 'aq-branch', label: 'Cabang', type: 'select', options: L.BRANCHES.map((b) => ({ value: b.id, label: b.name })) })}${c.field({ id: 'aq-shelf', label: 'Kode rak', value: 'R-01' })}
        ${c.field({ id: 'aq-doc', label: 'Dokumen pendukung', placeholder: 'mis. nomor faktur/berita acara' })}${c.field({ id: 'aq-price', label: 'Harga/perkiraan nilai (Rp)', type: 'number', min: 0 })}
        ${c.field({ id: 'aq-note', label: 'Catatan', type: 'textarea', rows: 2, cls: 'span-2' })}</div>${ui.demoNote('Eksemplar baru berstatus “Baru/Diterima” dan perlu diperiksa sebelum dipinjamkan.')}`,
      actions: [{ label: 'Batal', variant: 'secondary' }, { label: 'Catat Perolehan', handler: (ctrl) => {
        const g = (id) => ctrl.el.querySelector('#' + id).value; const qty = Number(g('aq-qty'));
        if (!qty || qty < 1 || qty > 20) { c.setError(ctrl.el, 'aq-qty', 'Jumlah harus 1–20.'); return false; }
        const r = svc.recordAcquisition({ bookId: g('aq-book'), source: g('aq-src'), date: g('aq-date') ? new Date(g('aq-date')).toISOString() : null, party: g('aq-party'), qty, branch: g('aq-branch'), shelf: g('aq-shelf'), doc: g('aq-doc'), price: g('aq-price'), note: g('aq-note') });
        ui.result(r); if (!r.ok) return false; after();
      } }]
    });
  }

  L.pages.admin.inventory = {
    render(ctx) {
      const tab = ctx.query.tab === 'perolehan' ? 'perolehan' : 'eksemplar'; const s = adm.state('inv', { q: '', st: '', br: '' });
      return `<div>${adm.head('Inventaris/Eksemplar', 'Satu judul dapat memiliki beberapa eksemplar dengan lokasi dan kondisi berbeda.', `${ui.demoTag()}${tab === 'perolehan' ? `<button type="button" class="btn" id="addAcq">${icon('plus', 18)} Catat Perolehan</button>` : ''}`)}
        <div class="tabs" role="tablist" aria-label="Inventaris"><button type="button" class="tab" role="tab" data-tab="eksemplar" aria-selected="${tab === 'eksemplar'}">Eksemplar</button><button type="button" class="tab" role="tab" data-tab="perolehan" aria-selected="${tab === 'perolehan'}">Sumber Perolehan</button></div>
        <div class="tab-panel">${tab === 'eksemplar' ? `<div class="toolbar">${adm.search('iq', 'Cari kode eksemplar atau judul', s.q)}${adm.select('ist', 'Status eksemplar', [['', 'Semua status']].concat(L.COPY_STATUS), s.st)}${adm.select('ibr', 'Cabang', [['', 'Semua cabang']].concat(L.BRANCHES.map((b) => [b.id, b.name])), s.br)}</div><p class="small muted" id="iCount" aria-live="polite"></p><div id="iTable"></div>`
          : adm.table(['Kode', 'Judul', 'Sumber', 'Tanggal', 'Pihak/sumber', 'Jumlah', 'Dokumen', 'Catatan'], L.store.get().acquisitions.map((a) => `<tr><td>${u.esc(a.id)}</td><td>${u.esc(svc.title(a.bookId))}</td><td>${u.esc(a.source)}</td><td>${u.fmtShort(a.date)}</td><td>${u.esc(a.party)}</td><td class="num">${a.qty}</td><td>${u.esc(a.doc)}</td><td>${u.esc(a.note || '—')}</td></tr>`))}</div></div>`;
    },
    mount(el, ctx) {
      el.querySelectorAll('[data-tab]').forEach((t) => t.addEventListener('click', () => { L.router.setQuery({ tab: t.dataset.tab === 'eksemplar' ? '' : t.dataset.tab }); L.router.refresh(); }));
      const after = () => L.router.refresh();
      const add = el.querySelector('#addAcq'); if (add) add.addEventListener('click', () => acquisitionForm(after));
      const tbl = el.querySelector('#iTable'); if (!tbl) return; const s = adm.state('inv');
      function paint() {
        const q = u.norm(s.q);
        const list = L.store.get().copies.filter((x) => (!s.st || x.status === s.st) && (!s.br || x.branch === s.br) && (!q || u.norm(x.id + ' ' + svc.title(x.bookId)).includes(q)));
        el.querySelector('#iCount').textContent = list.length + ' eksemplar ditampilkan';
        tbl.innerHTML = adm.table(['Kode inventaris', 'Judul', 'Klasifikasi', 'Lokasi', 'Perolehan', 'Kondisi', 'Status', 'Tindakan'], list.map((x) => `<tr><td><code>${u.esc(x.id)}</code></td><td>${u.esc(svc.title(x.bookId))}</td><td>${u.esc(x.classification)}</td><td>${u.esc(svc.branch(x.branch).name)}<div class="label-sm">${u.esc(x.room)} · ${u.esc(x.shelf)} · tk ${x.level}</div></td><td>${u.esc(x.source)}<div class="label-sm">${u.fmtShort(x.acquiredAt)}</div></td><td>${u.esc(x.condition)}</td><td>${ui.status(x.status)}</td><td><button type="button" class="btn btn-sm btn-secondary" data-copy="${u.esc(x.id)}">Detail</button></td></tr>`), 'Tidak ada eksemplar yang cocok.');
      }
      paint();
      el.querySelector('#iq').addEventListener('input', u.debounce((e) => { s.q = e.target.value.trim(); paint(); }, 150));
      el.querySelector('#ist').addEventListener('change', (e) => { s.st = e.target.value; paint(); });
      el.querySelector('#ibr').addEventListener('change', (e) => { s.br = e.target.value; paint(); });
      tbl.addEventListener('click', (e) => { const b = e.target.closest('[data-copy]'); if (b) copyDetail(svc.copy(b.dataset.copy), after); });
    }
  };
})(window.LAIBO);
