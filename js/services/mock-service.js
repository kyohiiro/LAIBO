/* Layanan tiruan (mock): seluruh logika berjalan di browser. BUKAN transaksi server sungguhan. */
(function (L) {
  const u = L.u;
  const svc = (L.svc = {});
  const S = () => L.store.get();
  const ok = (msg, extra) => Object.assign({ ok: true, msg }, extra || {});
  const fail = (msg) => ({ ok: false, msg });
  const DAY = u.DAY;

  /* ================= Selektor ================= */
  svc.session = () => L.store.session();
  svc.me = () => { const s = L.store.session(); return s && s.role === 'member' ? S().members.find((m) => m.id === s.id) || null : null; };
  /* ID akun akses cepat: anggota bawaan (demoUser) serta Administrator/Petugas aktif pertama */
  svc.demoMemberId = () => { const m = S().members.find((x) => x.demoUser) || S().members[0]; return m && m.id; };
  svc.demoStaffId = (admin) => { const st = S().staff.find((x) => x.status === 'aktif' && (admin ? x.role === 'Administrator' : x.role === 'Petugas')); return st && st.id; };
  svc.staff = () => { const s = L.store.session(); return s && s.role !== 'member' ? S().staff.find((m) => m.id === s.id) || null : null; };
  svc.isAdmin = () => { const s = L.store.session(); return !!s && s.role === 'admin'; };
  svc.book = (id) => S().books.find((b) => b.id === id);
  svc.member = (id) => S().members.find((m) => m.id === id);
  svc.copy = (id) => S().copies.find((c) => c.id === id);
  svc.copiesOf = (bookId) => S().copies.filter((c) => c.bookId === bookId);
  svc.tx = (id) => S().transactions.find((t) => t.id === id);
  svc.branch = (id) => L.BRANCHES.find((b) => b.id === id) || { id, name: id, address: '', hours: '' };
  svc.publicBooks = () => S().books.filter((b) => b.publishStatus === 'aktif');
  svc.policy = () => S().policy;
  svc.title = (id) => (svc.book(id) || { title: '(judul dihapus)' }).title;

  svc.digitalInfo = function (bookId) {
    const b = svc.book(bookId);
    if (!b || !b.digital || !b.digital.enabled) return { enabled: false, total: 0, active: 0, offers: 0, available: 0, queue: 0 };
    const active = S().transactions.filter((t) => t.kind === 'digital' && t.bookId === bookId && t.status === 'Aktif').length;
    const offers = S().queue.filter((q) => q.bookId === bookId && q.track === 'digital' && q.status === 'Tersedia').length;
    const queue = S().queue.filter((q) => q.bookId === bookId && q.track === 'digital' && q.status === 'Menunggu').length;
    return { enabled: true, total: b.digital.totalLicenses, active, offers, available: Math.max(0, b.digital.totalLicenses - active - offers), queue };
  };
  svc.physInfo = function (bookId) {
    const cs = svc.copiesOf(bookId);
    const by = (st) => cs.filter((c) => c.status === st).length;
    const perBranch = {};
    L.BRANCHES.forEach((br) => { perBranch[br.id] = cs.filter((c) => c.branch === br.id && c.status === 'Tersedia').length; });
    return {
      has: cs.length > 0, total: cs.length, available: by('Tersedia'), reserved: by('Direservasi'),
      borrowed: by('Sedang dipinjam') + by('Terlambat dikembalikan'), repair: by('Dalam perbaikan'), perBranch,
      queue: S().queue.filter((q) => q.bookId === bookId && q.track === 'physical' && q.status === 'Menunggu').length
    };
  };
  /* ketersediaan ringkas untuk kartu & filter */
  svc.availability = function (b) {
    const di = svc.digitalInfo(b.id), pi = svc.physInfo(b.id);
    const digAvail = di.enabled && di.available > 0, physAvail = pi.available > 0;
    const tags = [];
    if (digAvail || physAvail) tags.push('tersedia');
    if (pi.has && pi.available === 0 && (pi.borrowed + pi.reserved) > 0) tags.push('dipinjam');
    if (di.queue + pi.queue > 0) tags.push('antrean');
    if (!digAvail && !physAvail && (pi.repair > 0 || (!di.enabled && !pi.has) || (pi.has && pi.borrowed + pi.reserved === 0))) tags.push('tidak');
    let label, tone;
    if (digAvail || physAvail) { label = 'Tersedia'; tone = 'success'; }
    else if (di.enabled || pi.borrowed + pi.reserved > 0) { label = 'Antrean'; tone = 'warning'; }
    else { label = 'Tidak Tersedia'; tone = 'danger'; }
    return { label, tone, tags, digAvail, physAvail, di, pi };
  };
  svc.queuePosition = function (entry) {
    const same = S().queue.filter((q) => q.bookId === entry.bookId && q.track === entry.track && q.status === 'Menunggu').sort((a, b) => new Date(a.joinedAt) - new Date(b.joinedAt));
    const i = same.findIndex((q) => q.id === entry.id);
    return i < 0 ? 0 : i + 1;
  };
  svc.lateDays = (t) => (t.status === 'Terlambat' && t.dueAt ? Math.max(1, Math.ceil((L.u.now() - new Date(t.dueAt).getTime()) / DAY)) : 0);
  svc.accruedFine = (t) => svc.lateDays(t) * svc.policy().finePerDay;
  svc.memberFines = function (mid) {
    const m = svc.member(mid);
    const live = S().transactions.filter((t) => t.memberId === mid && t.kind === 'physical').reduce((a, t) => a + svc.accruedFine(t), 0);
    return (m ? m.fineDue || 0 : 0) + live;
  };
  svc.myTx = (kind) => { const m = svc.me(); return m ? S().transactions.filter((t) => t.memberId === m.id && (!kind || t.kind === kind)) : []; };
  svc.memberTx = (mid) => S().transactions.filter((t) => t.memberId === mid);
  svc.activeDigital = (mid) => S().transactions.filter((t) => t.memberId === mid && t.kind === 'digital' && t.status === 'Aktif');
  svc.activePhysical = (mid) => S().transactions.filter((t) => t.memberId === mid && t.kind === 'physical' && L.PHYS_ACTIVE.includes(t.status));
  svc.activeLoanOf = (bookId, kind) => { const m = svc.me(); return m ? S().transactions.find((t) => t.memberId === m.id && t.bookId === bookId && t.kind === kind && (kind === 'digital' ? t.status === 'Aktif' : L.PHYS_ACTIVE.includes(t.status))) : null; };
  svc.myQueue = () => { const m = svc.me(); return m ? S().queue.filter((q) => q.memberId === m.id) : []; };
  svc.myQueueEntry = (bookId, track) => svc.myQueue().find((q) => q.bookId === bookId && q.track === track && (q.status === 'Menunggu' || q.status === 'Tersedia'));
  svc.memberSummary = function (mid) {
    const tx = S().transactions.filter((t) => t.memberId === mid);
    const q = S().queue.filter((x) => x.memberId === mid && (x.status === 'Menunggu' || x.status === 'Tersedia'));
    return {
      digital: tx.filter((t) => t.kind === 'digital' && t.status === 'Aktif').length,
      reservations: tx.filter((t) => t.kind === 'physical' && ['Menunggu Persetujuan', 'Siap Diambil'].includes(t.status)).length,
      borrowed: tx.filter((t) => t.kind === 'physical' && ['Sedang Dipinjam', 'Terlambat'].includes(t.status)).length,
      queue: q.length,
      dueSoon: tx.filter((t) => ((t.kind === 'physical' && ['Sedang Dipinjam', 'Terlambat'].includes(t.status)) || (t.kind === 'digital' && t.status === 'Aktif')) && t.dueAt && u.diffDays(t.dueAt) <= 3).length,
      history: tx.filter((t) => ['Selesai', 'Dibatalkan', 'Melewati Batas Pengambilan'].includes(t.status)).length,
      fines: svc.memberFines(mid)
    };
  };

  /* ================= Wishlist ================= */
  svc.wishlist = () => { const m = svc.me(); return m ? (S().wishlist[m.id] || []) : []; };
  svc.isWished = (id) => svc.wishlist().some((w) => w.bookId === id);
  svc.toggleWish = function (id) {
    const m = svc.me(); if (!m) return fail('Masuk terlebih dahulu.');
    let added;
    L.store.commit((s) => {
      const list = (s.wishlist[m.id] = s.wishlist[m.id] || []);
      const i = list.findIndex((w) => w.bookId === id);
      if (i >= 0) { list.splice(i, 1); added = false; } else { list.push({ bookId: id, addedAt: new Date(L.u.now()).toISOString() }); added = true; }
    });
    return ok(added ? 'Ditambahkan ke Wishlist.' : 'Dihapus dari Wishlist.', { added });
  };

  /* ================= Notifikasi & log ================= */
  svc.notify = function (memberId, n) {
    const s = S();
    s.notifications.unshift(Object.assign({ id: L.store.nid('notif', 'NTF-', 3), memberId, type: 'status', read: false, resolved: null, createdAt: new Date(L.u.now()).toISOString() }, n));
  };
  svc.myNotifs = () => { const m = svc.me(); if (!m) return []; const on = L.store.prefs().notifOn; return S().notifications.filter((n) => n.memberId === m.id && (n.type === 'security' || on[n.type] !== false)).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); };
  svc.unreadCount = () => svc.myNotifs().filter((n) => !n.read).length;
  svc.markRead = (id) => L.store.commit((s) => { const n = s.notifications.find((x) => x.id === id); if (n) n.read = true; });
  svc.markAllRead = () => { const m = svc.me(); if (m) L.store.commit((s) => s.notifications.forEach((n) => { if (n.memberId === m.id) n.read = true; })); };
  svc.resolveSecurity = (id, who) => L.store.commit((s) => { const n = s.notifications.find((x) => x.id === id); if (n) { n.resolved = who; n.read = true; } });
  svc.log = function (action, target) {
    const st = svc.staff(); const s = S();
    s.activity.unshift({ id: L.store.nid('act', 'LOG-', 4), at: new Date(L.u.now()).toISOString(), actor: st ? st.name : 'Sistem', action, target });
  };
  svc.addHistorySearch = function (q) {
    const m = svc.me(); if (!m || !q) return;
    L.store.commit((s) => { const h = (s.history.searches[m.id] = s.history.searches[m.id] || []); const i = h.findIndex((x) => x.toLowerCase() === q.toLowerCase()); if (i >= 0) h.splice(i, 1); h.unshift(q); h.length = Math.min(h.length, 5); }, true);
  };
  svc.searchHistory = () => { const m = svc.me(); return m ? (S().history.searches[m.id] || []) : []; };
  svc.clearSearchHistory = () => { const m = svc.me(); if (m) L.store.commit((s) => { s.history.searches[m.id] = []; }); };

  /* ================= Antrean & sapuan waktu ================= */
  function freeCopy(c) { if (c.status === 'Direservasi' || c.status === 'Sedang dipinjam' || c.status === 'Terlambat dikembalikan') c.status = 'Tersedia'; }

  function processDigitalQueue(bookId) {
    const s = S(); const b = svc.book(bookId); if (!b) return;
    for (let guard = 0; guard < 10; guard++) {
      const di = svc.digitalInfo(bookId);
      if (di.available <= 0) break;
      const next = s.queue.filter((q) => q.bookId === bookId && q.track === 'digital' && q.status === 'Menunggu').sort((a, c) => new Date(a.joinedAt) - new Date(c.joinedAt))[0];
      if (!next) break;
      next.status = 'Tersedia'; next.offerDeadline = u.daysFromNow(s.policy.queueOfferDays, 23);
      svc.notify(next.memberId, { type: 'queue', title: 'Antrean tersedia', body: `Akses digital “${b.title}” kini tersedia untuk Anda. Konfirmasi sebelum ${u.fmtDate(next.offerDeadline)} agar tidak hangus.`, href: '#/rak?tab=antrean' });
    }
  }
  function processPhysicalQueue(bookId) {
    const s = S(); const b = svc.book(bookId); if (!b) return;
    s.copies.filter((c) => c.bookId === bookId && c.status === 'Tersedia').forEach((c) => {
      const next = s.queue.filter((q) => q.bookId === bookId && q.track === 'physical' && q.status === 'Menunggu' && (!q.branch || q.branch === 'ANY' || q.branch === c.branch)).sort((a, d) => new Date(a.joinedAt) - new Date(d.joinedAt))[0];
      if (!next) return;
      c.status = 'Direservasi'; next.status = 'Tersedia'; next.copyId = c.id; next.offerDeadline = u.daysFromNow(s.policy.queueOfferDays, 23);
      svc.notify(next.memberId, { type: 'queue', title: 'Antrean tersedia', body: `Buku “${b.title}” kini tersedia di ${svc.branch(c.branch).name}. Konfirmasi reservasi sebelum ${u.fmtDate(next.offerDeadline)}.`, href: '#/rak?tab=antrean' });
    });
  }

  /* Dijalankan saat aplikasi dibuka dan setiap pindah halaman: memperbarui status berbasis waktu. */
  svc.sweep = function () {
    const s = S(); let changed = false; const now = L.u.now();
    s.transactions.forEach((t) => {
      if (t.kind === 'physical' && t.status === 'Siap Diambil' && t.pickupDeadline && new Date(t.pickupDeadline) < now) {
        t.status = 'Melewati Batas Pengambilan'; t.note = 'Tidak diambil sampai batas waktu.';
        const c = svc.copy(t.copyId); if (c) freeCopy(c);
        svc.notify(t.memberId, { type: 'status', title: 'Reservasi melewati batas pengambilan', body: `Reservasi “${svc.title(t.bookId)}” tidak diambil sampai batas waktu dan dilepas.`, href: '#/rak?tab=riwayat' });
        processPhysicalQueue(t.bookId); changed = true;
      } else if (t.kind === 'physical' && t.status === 'Sedang Dipinjam' && t.dueAt && new Date(t.dueAt) < now) {
        t.status = 'Terlambat'; const c = svc.copy(t.copyId); if (c) c.status = 'Terlambat dikembalikan';
        svc.notify(t.memberId, { type: 'reminder', title: 'Buku terlambat dikembalikan', body: `“${svc.title(t.bookId)}” melewati tenggat. Segera kembalikan ke perpustakaan.`, href: '#/rak?tab=fisik' }); changed = true;
      } else if (t.kind === 'digital' && t.status === 'Aktif' && t.dueAt && new Date(t.dueAt) < now) {
        t.status = 'Selesai'; t.returnedAt = t.dueAt; t.note = 'Masa pinjam berakhir otomatis.';
        svc.notify(t.memberId, { type: 'status', title: 'Masa pinjam digital berakhir', body: `Akses “${svc.title(t.bookId)}” berakhir otomatis.`, href: '#/rak?tab=riwayat' });
        processDigitalQueue(t.bookId); changed = true;
      }
    });
    s.queue.forEach((q) => {
      if (q.status === 'Tersedia' && q.offerDeadline && new Date(q.offerDeadline) < now) {
        q.status = 'Kedaluwarsa';
        if (q.track === 'physical') { const c = svc.copy(q.copyId); if (c) freeCopy(c); processPhysicalQueue(q.bookId); } else processDigitalQueue(q.bookId);
        changed = true;
      }
    });
    if (changed) L.store.emit(true);
    return changed;
  };

  /* ================= Anggota: pinjam / reservasi ================= */
  function guardMember() {
    const m = svc.me(); if (!m) return { err: fail('Silakan masuk terlebih dahulu.') };
    if (m.status !== 'aktif') return { err: fail('Akun ini sedang ' + m.status + '. Peminjaman dan reservasi dinonaktifkan. Hubungi petugas melalui Pusat Bantuan.') };
    return { m };
  }
  function createDigital(memberId, bookId, by) {
    const s = S(); const b = svc.book(bookId);
    const t = { id: L.store.nid('tx', 'TRX-', 0), kind: 'digital', memberId, bookId, copyId: null, branch: null, status: 'Aktif', createdAt: new Date(L.u.now()).toISOString(), startAt: new Date(L.u.now()).toISOString(), dueAt: new Date(L.u.now() + b.digital.loanDays * DAY).toISOString(), returnedAt: null, renewals: 0, fine: 0, progress: 0, bookmarks: [], note: by ? 'Diaktifkan petugas.' : '' };
    s.transactions.push(t);
    svc.notify(memberId, { type: 'status', title: 'Pinjaman digital aktif', body: `“${b.title}” aktif di Rak Digital sampai ${u.fmtDate(t.dueAt)}.`, href: '#/rak?tab=digital' });
    return t;
  }
  svc.borrowDigital = function (bookId) {
    const g = guardMember(); if (g.err) return g.err; const m = g.m;
    const b = svc.book(bookId); const di = svc.digitalInfo(bookId); const s = S();
    if (!b || !di.enabled) return fail('Koleksi digital untuk judul ini tidak tersedia.');
    if (svc.activeLoanOf(bookId, 'digital')) return fail('Anda sudah meminjam judul ini secara digital.');
    if (svc.activeDigital(m.id).length >= s.policy.maxDigital) return fail(`Batas pinjaman digital tercapai (maksimal ${s.policy.maxDigital}).`);
    const offer = svc.myQueueEntry(bookId, 'digital');
    const usable = di.available > 0 || (offer && offer.status === 'Tersedia');
    if (!usable) return fail('Lisensi digital sedang habis. Silakan masuk antrean.');
    let t;
    L.store.commit(() => {
      if (offer) { offer.status = offer.status === 'Tersedia' ? 'Selesai' : 'Dibatalkan'; }
      t = createDigital(m.id, bookId, false);
    });
    return ok('Pinjaman digital dibuat.', { tx: t });
  };
  svc.returnDigital = function (txId) {
    const t = svc.tx(txId); if (!t || t.status !== 'Aktif') return fail('Pinjaman tidak aktif.');
    L.store.commit(() => { t.status = 'Selesai'; t.returnedAt = new Date(L.u.now()).toISOString(); t.note = 'Dikembalikan oleh anggota.'; processDigitalQueue(t.bookId); });
    return ok('Buku digital dikembalikan.');
  };
  svc.reservePhysical = function (bookId, branchId) {
    const g = guardMember(); if (g.err) return g.err; const m = g.m; const s = S();
    const b = svc.book(bookId); if (!b || !b.formats.includes('physical')) return fail('Koleksi fisik tidak tersedia.');
    if (svc.activeLoanOf(bookId, 'physical')) return fail('Anda sudah memiliki reservasi atau pinjaman fisik untuk judul ini.');
    if (svc.activePhysical(m.id).length >= s.policy.maxPhysical) return fail(`Batas reservasi/pinjaman fisik tercapai (maksimal ${s.policy.maxPhysical}).`);
    const offer = svc.myQueueEntry(bookId, 'physical');
    let c = offer && offer.status === 'Tersedia' ? svc.copy(offer.copyId) : null;
    if (!c) c = s.copies.find((x) => x.bookId === bookId && x.status === 'Tersedia' && (!branchId || x.branch === branchId));
    if (!c) return fail('Tidak ada salinan tersedia di cabang tersebut. Silakan masuk antrean.');
    let t;
    L.store.commit(() => {
      c.status = 'Direservasi'; if (offer) offer.status = offer.status === 'Tersedia' ? 'Selesai' : 'Dibatalkan';
      const needs = b.requiresApproval;
      t = { id: L.store.nid('tx', 'TRX-', 0), kind: 'physical', memberId: m.id, bookId, copyId: c.id, branch: c.branch, status: needs ? 'Menunggu Persetujuan' : 'Siap Diambil', createdAt: new Date(L.u.now()).toISOString(), startAt: null, dueAt: null, pickupDeadline: needs ? null : u.daysFromNow(s.policy.pickupDays, 16), returnedAt: null, renewals: 0, fine: 0, note: '', rejectReason: '' };
      s.transactions.push(t);
      svc.notify(m.id, needs
        ? { type: 'status', title: 'Reservasi diterima — menunggu persetujuan', body: `Reservasi “${b.title}” menunggu persetujuan petugas.`, href: '#/rak?tab=fisik' }
        : { type: 'status', title: 'Reservasi siap diambil', body: `“${b.title}” siap diambil di ${svc.branch(c.branch).name} sebelum ${u.fmtDate(t.pickupDeadline)}.`, href: '#/rak?tab=fisik' });
    });
    return ok('Reservasi dibuat.', { tx: t });
  };
  svc.cancelReservation = function (txId) {
    const t = svc.tx(txId); if (!t || !['Menunggu Persetujuan', 'Siap Diambil'].includes(t.status)) return fail('Reservasi tidak dapat dibatalkan.');
    L.store.commit(() => { t.status = 'Dibatalkan'; t.note = 'Dibatalkan oleh anggota.'; const c = svc.copy(t.copyId); if (c) freeCopy(c); processPhysicalQueue(t.bookId); });
    return ok('Reservasi dibatalkan.');
  };
  svc.joinQueue = function (bookId, track, branchId) {
    const g = guardMember(); if (g.err) return g.err; const m = g.m; const b = svc.book(bookId);
    if (svc.myQueueEntry(bookId, track)) return fail('Anda sudah berada dalam antrean untuk judul ini.');
    if (track === 'digital' && svc.digitalInfo(bookId).available > 0) return fail('Lisensi digital tersedia — Anda dapat langsung meminjam.');
    if (track === 'physical' && svc.physInfo(bookId).available > 0 && !branchId) return fail('Eksemplar tersedia — Anda dapat langsung reservasi.');
    let e;
    L.store.commit((s) => {
      e = { id: L.store.nid('queue', 'ANT-', 3), memberId: m.id, bookId, track, branch: track === 'physical' ? (branchId || 'ANY') : null, joinedAt: new Date(L.u.now()).toISOString(), status: 'Menunggu', offerDeadline: null, copyId: null };
      s.queue.push(e);
    });
    return ok(`Anda masuk antrean “${b.title}” — posisi ${svc.queuePosition(e)}.`, { entry: e });
  };
  svc.leaveQueue = function (id) {
    const e = S().queue.find((q) => q.id === id); if (!e) return fail('Antrean tidak ditemukan.');
    L.store.commit(() => {
      const hadOffer = e.status === 'Tersedia'; e.status = 'Dibatalkan';
      if (hadOffer) { if (e.track === 'physical') { const c = svc.copy(e.copyId); if (c) freeCopy(c); processPhysicalQueue(e.bookId); } else processDigitalQueue(e.bookId); }
    });
    return ok('Anda keluar dari antrean.');
  };
  svc.renew = function (txId, byStaff) {
    const t = svc.tx(txId); const p = svc.policy();
    if (!t || t.kind !== 'physical' || t.status !== 'Sedang Dipinjam') return fail('Perpanjangan hanya untuk pinjaman fisik yang sedang berjalan dan belum terlambat.');
    if (t.renewals >= p.renewalMax) return fail(`Batas perpanjangan tercapai (maksimal ${p.renewalMax} kali).`);
    if (S().queue.some((q) => q.bookId === t.bookId && q.track === 'physical' && q.status !== 'Dibatalkan' && q.status !== 'Selesai' && q.status !== 'Kedaluwarsa')) return fail('Tidak dapat diperpanjang: ada anggota lain yang mengantre judul ini.');
    L.store.commit(() => { t.dueAt = new Date(new Date(t.dueAt).getTime() + p.physicalLoanDays * DAY).toISOString(); t.renewals += 1; if (byStaff) svc.log('Memperpanjang pinjaman', t.id + ' · ' + svc.title(t.bookId)); });
    return ok('Pinjaman diperpanjang sampai ' + u.fmtDate(t.dueAt) + '.');
  };
  svc.saveProgress = function (txId, page) { const t = svc.tx(txId); if (t) L.store.commit(() => { t.progress = page; }, true); };
  svc.toggleBookmark = function (txId, page) {
    const t = svc.tx(txId); if (!t) return false; let on;
    L.store.commit(() => { t.bookmarks = t.bookmarks || []; const i = t.bookmarks.indexOf(page); if (i >= 0) { t.bookmarks.splice(i, 1); on = false; } else { t.bookmarks.push(page); t.bookmarks.sort((a, b) => a - b); on = true; } }, true);
    return on;
  };

  /* ================= Petugas / Administrator ================= */
  const needStaff = () => (svc.staff() ? null : fail('Akses pengelola diperlukan.'));
  function staffNote(action, t) { svc.log(action, t.id + ' · ' + svc.title(t.bookId)); }

  svc.approveReservation = function (txId) {
    const e = needStaff(); if (e) return e; const t = svc.tx(txId);
    if (!t || t.status !== 'Menunggu Persetujuan') return fail('Reservasi tidak menunggu persetujuan.');
    L.store.commit((s) => {
      t.status = 'Siap Diambil'; t.pickupDeadline = u.daysFromNow(s.policy.pickupDays, 16);
      svc.notify(t.memberId, { type: 'status', title: 'Reservasi disetujui — siap diambil', body: `“${svc.title(t.bookId)}” siap diambil di ${svc.branch(t.branch).name} sebelum ${u.fmtDate(t.pickupDeadline)}. Peminjaman baru tercatat setelah petugas menyerahkan buku.`, href: '#/rak?tab=fisik' });
      staffNote('Menyetujui reservasi', t);
    });
    return ok('Reservasi disetujui dan ditandai Siap Diambil.');
  };
  svc.rejectReservation = function (txId, reason) {
    const e = needStaff(); if (e) return e; const t = svc.tx(txId);
    if (!t || !['Menunggu Persetujuan', 'Siap Diambil'].includes(t.status)) return fail('Reservasi tidak dapat ditolak/dibatalkan.');
    if (!reason || reason.trim().length < 5) return fail('Alasan wajib diisi (minimal 5 karakter).');
    L.store.commit(() => {
      t.status = 'Dibatalkan'; t.rejectReason = reason.trim(); const c = svc.copy(t.copyId); if (c) freeCopy(c);
      svc.notify(t.memberId, { type: 'status', title: 'Reservasi tidak dapat dilanjutkan', body: `Reservasi “${svc.title(t.bookId)}” dibatalkan petugas. Alasan: ${reason.trim()}`, href: '#/rak?tab=riwayat' });
      staffNote('Menolak/membatalkan reservasi', t); processPhysicalQueue(t.bookId);
    });
    return ok('Reservasi ditolak/dibatalkan dan anggota diberi tahu.');
  };
  svc.handover = function (txId) {
    const e = needStaff(); if (e) return e; const t = svc.tx(txId);
    if (!t || t.status !== 'Siap Diambil') return fail('Hanya reservasi berstatus Siap Diambil yang dapat diserahkan.');
    const m = svc.member(t.memberId); if (m.status !== 'aktif') return fail('Akun anggota ' + m.status + '; penyerahan tidak dapat dicatat.');
    L.store.commit((s) => {
      t.status = 'Sedang Dipinjam'; t.startAt = new Date(L.u.now()).toISOString(); t.dueAt = u.daysFromNow(s.policy.physicalLoanDays, 16); t.pickupDeadline = null;
      const c = svc.copy(t.copyId); if (c) c.status = 'Sedang dipinjam';
      svc.notify(t.memberId, { type: 'status', title: 'Peminjaman dicatat', body: `“${svc.title(t.bookId)}” dicatat dipinjam. Jatuh tempo ${u.fmtDate(t.dueAt)}.`, href: '#/rak?tab=fisik' });
      staffNote('Mencatat penyerahan buku', t);
    });
    return ok('Penyerahan dicatat. Status: Sedang Dipinjam, jatuh tempo ' + u.fmtDate(t.dueAt) + '.');
  };
  svc.walkInLoan = function (memberId, copyId) {
    const e = needStaff(); if (e) return e; const m = svc.member(memberId), c = svc.copy(copyId), s = S();
    if (!m) return fail('Pilih anggota terlebih dahulu.'); if (!c) return fail('Kode eksemplar tidak ditemukan.');
    if (m.status !== 'aktif') return fail('Akun anggota ' + m.status + '; peminjaman tidak dapat dicatat.');
    if (c.status !== 'Tersedia') return fail('Eksemplar berstatus “' + c.status + '” — tidak dapat dipinjamkan.');
    if (svc.activePhysical(m.id).length >= s.policy.maxPhysical) return fail(`Batas pinjaman anggota tercapai (maksimal ${s.policy.maxPhysical}).`);
    let t;
    L.store.commit(() => {
      c.status = 'Sedang dipinjam';
      t = { id: L.store.nid('tx', 'TRX-', 0), kind: 'physical', memberId: m.id, bookId: c.bookId, copyId: c.id, branch: c.branch, status: 'Sedang Dipinjam', createdAt: new Date(L.u.now()).toISOString(), startAt: new Date(L.u.now()).toISOString(), dueAt: u.daysFromNow(s.policy.physicalLoanDays, 16), pickupDeadline: null, returnedAt: null, renewals: 0, fine: 0, note: 'Peminjaman langsung (tanpa reservasi).', rejectReason: '' };
      s.transactions.push(t);
      svc.notify(m.id, { type: 'status', title: 'Peminjaman dicatat', body: `“${svc.title(c.bookId)}” dicatat dipinjam. Jatuh tempo ${u.fmtDate(t.dueAt)}.`, href: '#/rak?tab=fisik' });
      staffNote('Mencatat peminjaman langsung', t);
    });
    return ok('Peminjaman langsung dicatat. Jatuh tempo ' + u.fmtDate(t.dueAt) + '.', { tx: t });
  };
  svc.returnPhysical = function (txId, condition) {
    const e = needStaff(); if (e) return e; const t = svc.tx(txId);
    if (!t || !['Sedang Dipinjam', 'Terlambat'].includes(t.status)) return fail('Pinjaman tidak sedang berjalan.');
    let fine = 0;
    L.store.commit((s) => {
      fine = svc.accruedFine(t) || (t.dueAt && new Date(t.dueAt) < L.u.now() ? Math.ceil((L.u.now() - new Date(t.dueAt)) / DAY) * s.policy.finePerDay : 0);
      t.status = 'Selesai'; t.returnedAt = new Date(L.u.now()).toISOString(); t.fine = fine; t.note = 'Dikembalikan langsung ke petugas.';
      if (fine) { const m = svc.member(t.memberId); m.fineDue = (m.fineDue || 0) + fine; }
      const c = svc.copy(t.copyId);
      if (c) {
        if (condition === 'baik') { c.status = 'Tersedia'; }
        else if (condition === 'periksa') { c.status = 'Menunggu pemeriksaan'; c.condition = 'Perlu diperiksa'; }
        else { c.status = 'Dalam perbaikan'; c.condition = 'Rusak ringan setelah dikembalikan'; }
      }
      svc.notify(t.memberId, { type: 'status', title: 'Buku telah dikembalikan', body: `Pengembalian “${svc.title(t.bookId)}” dicatat.${fine ? ' Catatan denda: ' + u.rupiah(fine) + '.' : ''}`, href: '#/rak?tab=riwayat' });
      staffNote('Mencatat pengembalian', t);
      processPhysicalQueue(t.bookId);
    });
    return ok('Pengembalian dicatat.' + (fine ? ' Denda: ' + u.rupiah(fine) + '.' : ''));
  };
  svc.activateDigitalFor = function (memberId, bookId) {
    const e = needStaff(); if (e) return e; const m = svc.member(memberId), s = S();
    if (!m) return fail('Pilih anggota terlebih dahulu.'); if (m.status !== 'aktif') return fail('Akun anggota ' + m.status + '.');
    const di = svc.digitalInfo(bookId); if (!di.enabled) return fail('Judul ini tidak memiliki koleksi digital.');
    if (S().transactions.some((t) => t.memberId === memberId && t.bookId === bookId && t.kind === 'digital' && t.status === 'Aktif')) return fail('Anggota sudah meminjam judul ini secara digital.');
    if (svc.activeDigital(memberId).length >= s.policy.maxDigital) return fail('Batas pinjaman digital anggota tercapai.');
    if (di.available <= 0) return fail('Lisensi digital sedang habis.');
    let t; L.store.commit(() => { t = createDigital(memberId, bookId, true); svc.log('Mengaktifkan akses digital', t.id + ' · ' + svc.title(bookId)); });
    return ok('Akses digital diaktifkan dan muncul di Rak Digital anggota.', { tx: t });
  };

  /* --- Eksemplar & pemeriksaan --- */
  svc.inspectCopy = function (copyId, checks, result, note) {
    const e = needStaff(); if (e) return e; const c = svc.copy(copyId);
    if (!c) return fail('Eksemplar tidak ditemukan.');
    if (['Direservasi', 'Sedang dipinjam', 'Terlambat dikembalikan'].includes(c.status)) return fail('Eksemplar sedang dalam sirkulasi; pemeriksaan dilakukan setelah dikembalikan.');
    L.store.commit((s) => {
      const map = { 'Layak dipinjam': ['Tersedia', 'Baik'], 'Layak dengan catatan': ['Tersedia', 'Baik dengan catatan'], 'Perlu perbaikan': ['Dalam perbaikan', 'Perlu perbaikan'], 'Tidak layak/tidak disirkulasikan': ['Rusak/tidak layak', 'Tidak layak'] };
      const [st, cond] = map[result]; c.status = st; c.condition = cond; c.lastInspection = new Date(L.u.now()).toISOString(); c.note = note || c.note;
      s.inspections.unshift({ id: L.store.nid('act', 'INS-', 4), copyId, bookId: c.bookId, checks, result, note, by: svc.staff().name, at: new Date(L.u.now()).toISOString() });
      svc.log('Memeriksa eksemplar', c.id + ' · ' + result);
      if (st === 'Tersedia') processPhysicalQueue(c.bookId);
    });
    return ok('Hasil pemeriksaan disimpan: ' + result + '. Status eksemplar: ' + c.status + '.');
  };
  svc.updateCopy = function (copyId, patch) {
    const e = needStaff(); if (e) return e; const c = svc.copy(copyId); if (!c) return fail('Eksemplar tidak ditemukan.');
    const inCirc = ['Direservasi', 'Sedang dipinjam', 'Terlambat dikembalikan'];
    if (patch.status && patch.status !== c.status) {
      if (inCirc.includes(c.status)) return fail('Status tidak dapat diubah manual selama eksemplar dalam sirkulasi (reservasi/pinjaman aktif).');
      if (inCirc.includes(patch.status)) return fail('Status “' + patch.status + '” hanya ditetapkan oleh proses sirkulasi.');
    }
    L.store.commit(() => { Object.assign(c, patch); svc.log('Memperbarui eksemplar', c.id + (patch.status ? ' · ' + patch.status : '')); if (patch.status === 'Tersedia') processPhysicalQueue(c.bookId); });
    return ok('Data eksemplar diperbarui.');
  };
  svc.inspectDigital = function (bookId, checks, result, note) {
    const e = needStaff(); if (e) return e; const b = svc.book(bookId); if (!b || !b.digital) return fail('Judul tidak memiliki koleksi digital.');
    L.store.commit(() => {
      b.digital.lastCheck = { at: new Date(L.u.now()).toISOString(), by: svc.staff().name, result, checks, note };
      if (result === 'Perlu tinjauan' && b.publishStatus === 'aktif') b.publishStatus = 'perlu-tinjauan';
      svc.log('Memeriksa koleksi digital', b.id + ' · ' + result);
    });
    return ok('Pemeriksaan koleksi digital disimpan: ' + result + '.');
  };
  svc.recordAcquisition = function (d) {
    const e = needStaff(); if (e) return e; const b = svc.book(d.bookId);
    if (!b) return fail('Pilih judul terlebih dahulu.'); const qty = Math.max(1, Math.min(20, parseInt(d.qty, 10) || 1));
    L.store.commit((s) => {
      const id = L.store.nid('acq', 'PRL-', 3);
      s.acquisitions.unshift({ id, bookId: d.bookId, source: d.source, date: d.date || new Date(L.u.now()).toISOString(), party: d.party || '—', qty, doc: d.doc || '—', note: d.note || '' });
      for (let i = 0; i < qty; i++) {
        const n = 124 + (s.counters.copy = (s.counters.copy || 0) + 1) + 300;
        s.copies.push({ id: 'LBO-FIS-' + u.pad(n, 6), bookId: d.bookId, branch: d.branch || 'PST', classification: b.classification, room: d.room || 'Ruang Koleksi Umum', shelf: d.shelf || 'R-01', level: 1, acquiredAt: d.date || new Date(L.u.now()).toISOString(), source: d.source, price: parseInt(d.price, 10) || 0, condition: 'Baru', status: 'Baru/Diterima', lastInspection: null, note: 'Menunggu pemeriksaan awal.' });
      }
      if (!b.formats.includes('physical')) { b.formats.push('physical'); b.physicalInfo = { pickupNote: 'Tidak memerlukan persetujuan khusus.', accessNote: '' }; }
      svc.log('Mencatat perolehan', id + ' · ' + qty + ' eksemplar');
    });
    return ok(qty + ' eksemplar baru dicatat dengan status “Baru/Diterima”. Lakukan pemeriksaan sebelum dipinjamkan.');
  };

  /* --- Katalog --- */
  svc.saveBook = function (d, id) {
    const e = needStaff(); if (e) return e;
    if (!d.title || !d.author) return fail('Judul dan penulis wajib diisi.');
    let b;
    L.store.commit((s) => {
      const fmts = []; if (d.physical) fmts.push('physical'); if (d.digital) fmts.push('digital');
      if (id) {
        b = svc.book(id);
        Object.assign(b, { title: d.title, author: d.author, publisher: d.publisher, publishedYear: d.year, isbn: d.isbn, eisbn: d.eisbn, language: d.language, categories: d.categories, field: d.field, synopsis: d.synopsis, requiresApproval: !!d.approval, publishStatus: d.publishStatus });
        b.formats = fmts.length ? fmts : b.formats;
        if (d.digital) { b.digital = b.digital || { enabled: true, totalLicenses: 1, loanDays: 7, fileSizeMB: 1, format: 'EPUB (reader web)', rights: 'Lisensi akses terbatas', lastCheck: null }; b.digital.totalLicenses = d.licenses; b.digital.loanDays = d.loanDays; b.digital.fileSizeMB = d.fileSize; b.digital.format = d.format || b.digital.format; }
        svc.log('Memperbarui data judul', b.id + ' · ' + b.title);
      } else {
        const n = s.books.length + 1;
        b = { id: 'book-' + u.pad(n + 100, 3), title: d.title, author: d.author, publisher: d.publisher || '—', publishedYear: d.year, isbn: d.isbn || '', eisbn: d.eisbn || '', language: d.language || 'Indonesia', categories: d.categories.length ? d.categories : ['Fiksi'], field: d.field || 'Sastra', pages: d.pages || 100, synopsis: d.synopsis || 'Belum ada sinopsis.', rating: 0, ratingCount: 0, formats: fmts.length ? fmts : ['physical'], hue: Math.floor(Math.random() * 360), pat: Math.floor(Math.random() * 5), classification: '000', callNo: '000 ' + d.author.slice(0, 3).toUpperCase(), requiresApproval: !!d.approval, publishStatus: d.publishStatus || 'perlu-tinjauan', similar: [], addedAt: new Date(L.u.now()).toISOString(), popularity: { day: 0, week: 0, month: 0, all: 0 }, stats: { reads: 0, loans: 0 }, digital: d.digital ? { enabled: true, totalLicenses: d.licenses || 1, loanDays: d.loanDays || 7, fileSizeMB: d.fileSize || 1, format: d.format || 'EPUB (reader web)', rights: 'Lisensi akses terbatas', lastCheck: null } : null, physicalInfo: d.physical ? { pickupNote: d.approval ? 'Persetujuan petugas diperlukan sebelum reservasi dikonfirmasi.' : 'Tidak memerlukan persetujuan khusus.', accessNote: '' } : null };
        s.books.push(b); svc.log('Menambah judul baru', b.id + ' · ' + b.title);
      }
    });
    return ok(id ? 'Data judul diperbarui.' : 'Judul baru ditambahkan. Tambahkan eksemplar melalui menu Inventaris/Eksemplar → Catat Perolehan.', { book: b });
  };
  svc.setPublishStatus = function (id, st) {
    const e = needStaff(); if (e) return e; const b = svc.book(id); if (!b) return fail('Judul tidak ditemukan.');
    L.store.commit(() => { b.publishStatus = st; svc.log('Mengubah status publikasi', b.id + ' · ' + st); });
    return ok('Status publikasi: ' + st + '.');
  };

  /* --- Anggota --- */
  svc.suspendMember = function (mid, d) {
    const st = svc.staff(); if (!st) return needStaff();
    if (st.role !== 'Administrator') return fail('Hanya Administrator yang dapat menangguhkan/menonaktifkan akun. Petugas dapat mengajukan peninjauan.');
    const m = svc.member(mid); if (!m) return fail('Anggota tidak ditemukan.');
    if (!d.reason || d.reason.trim().length < 10) return fail('Alasan wajib diisi (minimal 10 karakter).');
    L.store.commit(() => {
      const permanent = d.type === 'deactivate';
      m.status = permanent ? 'nonaktif' : 'ditangguhkan';
      m.actions.unshift({ id: L.store.nid('act', 'ACT-', 4), type: permanent ? 'deactivate' : 'suspend', reason: d.reason.trim(), startAt: new Date(L.u.now()).toISOString(), durationDays: permanent ? null : d.days, actor: st.name, followUp: permanent ? 'Selesai' : 'Peninjauan berjalan', appeal: 'Anggota dapat mengajukan keberatan melalui Pusat Bantuan.' });
      svc.notify(m.id, { type: 'info', title: permanent ? 'Akun dinonaktifkan' : 'Akun ditangguhkan sementara', body: `Alasan: ${d.reason.trim()}${permanent ? '' : ' Masa tinjau: ' + d.days + ' hari.'} Anda dapat mengajukan keberatan melalui Pusat Bantuan.`, href: '#/bantuan' });
      svc.log(permanent ? 'Menonaktifkan akun' : 'Menangguhkan akun', m.id + ' · ' + m.name);
    });
    return ok(d.type === 'deactivate' ? 'Akun dinonaktifkan.' : 'Akun ditangguhkan selama ' + d.days + ' hari.');
  };
  svc.requestReview = function (mid, note) {
    const st = svc.staff(); if (!st) return needStaff(); const m = svc.member(mid); if (!m) return fail('Anggota tidak ditemukan.');
    if (!note || note.trim().length < 10) return fail('Catatan peninjauan wajib diisi (minimal 10 karakter).');
    L.store.commit(() => {
      m.actions.unshift({ id: L.store.nid('act', 'ACT-', 4), type: 'review', reason: note.trim(), startAt: new Date(L.u.now()).toISOString(), durationDays: null, actor: st.name, followUp: 'Menunggu keputusan Administrator', appeal: '' });
      svc.log('Mengajukan peninjauan akun', m.id + ' · ' + m.name);
    });
    return ok('Pengajuan peninjauan dicatat dan menunggu keputusan Administrator.');
  };
  svc.reactivateMember = function (mid) {
    const st = svc.staff(); if (!st) return needStaff(); if (st.role !== 'Administrator') return fail('Hanya Administrator yang dapat mengaktifkan kembali akun.');
    const m = svc.member(mid); if (!m) return fail('Anggota tidak ditemukan.');
    L.store.commit(() => {
      m.status = 'aktif'; m.actions.unshift({ id: L.store.nid('act', 'ACT-', 4), type: 'reactivate', reason: 'Akun diaktifkan kembali setelah peninjauan.', startAt: new Date(L.u.now()).toISOString(), durationDays: null, actor: st.name, followUp: 'Selesai', appeal: '' });
      m.actions.forEach((a) => { if (a.followUp === 'Peninjauan berjalan' || a.followUp === 'Menunggu keputusan Administrator') a.followUp = 'Selesai'; });
      svc.notify(m.id, { type: 'info', title: 'Akun diaktifkan kembali', body: 'Akun Anda aktif kembali. Layanan peminjaman dan reservasi dapat digunakan.', href: '#/beranda' });
      svc.log('Mengaktifkan kembali akun', m.id + ' · ' + m.name);
    });
    return ok('Akun diaktifkan kembali.');
  };
  svc.settleFine = function (mid) {
    const e = needStaff(); if (e) return e; const m = svc.member(mid); if (!m || !m.fineDue) return fail('Tidak ada catatan denda tersimpan.');
    L.store.commit(() => { svc.log('Mencatat denda selesai', m.id + ' · ' + u.rupiah(m.fineDue)); m.fineDue = 0; });
    return ok('Catatan denda ditandai selesai.');
  };

  /* --- Tiket bantuan --- */
  svc.myTickets = () => { const m = svc.me(); return m ? S().tickets.filter((t) => t.memberId === m.id) : []; };
  svc.ticket = (id) => S().tickets.find((t) => t.id === id);
  svc.memberCreateTicket = function (subject, text) {
    const m = svc.me(); if (!m) return fail('Masuk terlebih dahulu.'); if (!subject.trim() || !text.trim()) return fail('Subjek dan pesan wajib diisi.');
    let t;
    L.store.commit((s) => {
      const now = new Date(L.u.now()).toISOString();
      t = { id: 'T-' + L.store.nid('ticket', '', 0), memberId: m.id, subject: subject.trim(), status: 'Baru', priority: 'Normal', createdAt: now, updatedAt: now, unreadStaff: true, unreadMember: false, messages: [{ id: L.store.nid('msg', 'MSG-', 0), from: 'member', text: text.trim(), at: now, sim: false }] };
      s.tickets.unshift(t);
    });
    return ok('Pesan disimpan di browser ini.', { ticket: t });
  };
  svc.addTicketMessage = function (ticketId, from, text, sim) {
    const t = svc.ticket(ticketId); if (!t || !text.trim()) return fail('Pesan kosong.');
    L.store.commit(() => {
      const now = new Date(L.u.now()).toISOString();
      t.messages.push({ id: L.store.nid('msg', 'MSG-', 0), from, text: text.trim(), at: now, sim: !!sim }); t.updatedAt = now;
      if (from === 'staff') { t.status = t.status === 'Selesai' ? 'Selesai' : 'Menunggu Balasan'; t.unreadMember = true; svc.log('Membalas tiket bantuan', t.id); }
      else { t.status = 'Baru'; t.unreadStaff = true; }
    });
    return ok('Pesan ditambahkan.');
  };
  svc.setTicket = function (id, patch) { const t = svc.ticket(id); if (!t) return fail('Tiket tidak ditemukan.'); L.store.commit(() => { Object.assign(t, patch); svc.log('Memperbarui tiket', t.id + (patch.status ? ' · ' + patch.status : '')); }); return ok('Tiket diperbarui.'); };
  svc.memberStatusLabel = (t) => ({ 'Baru': 'Menunggu', 'Diproses': 'Menunggu', 'Menunggu Balasan': 'Dibalas', 'Selesai': 'Selesai' }[t.status] || 'Menunggu');

  /* --- Staf & kebijakan (Administrator) --- */
  svc.addStaff = function (name, role) {
    if (!svc.isAdmin()) return fail('Hanya Administrator yang dapat mengelola akun staf.'); if (!name.trim()) return fail('Nama staf wajib diisi.');
    L.store.commit((s) => { const ymd = u.ymd(u.now()); let seq = 0, id; do { id = u.makeUserId(role === 'Administrator' ? '00' : '01', ymd, seq++); } while (s.staff.some((x) => x.id === id)); s.staff.push({ id, name: name.trim(), role, status: 'aktif', joinedAt: new Date(u.now()).toISOString(), lastActive: null }); svc.log('Menambah akun staf', id + ' · ' + name.trim()); });
    return ok('Akun staf ditambahkan.');
  };
  svc.updateStaff = function (id, patch) {
    if (!svc.isAdmin()) return fail('Hanya Administrator yang dapat mengelola akun staf.'); const st = S().staff.find((x) => x.id === id);
    if (!st) return fail('Staf tidak ditemukan.'); if (svc.staff().id === id && (patch.status === 'nonaktif' || (patch.role && patch.role !== 'Administrator'))) return fail('Anda tidak dapat menonaktifkan atau menurunkan peran akun Anda sendiri.');
    L.store.commit(() => { Object.assign(st, patch); svc.log('Memperbarui akun staf', id + ' · ' + st.name); });
    return ok('Akun staf diperbarui.');
  };
  svc.savePolicy = function (p) {
    if (!svc.isAdmin()) return fail('Hanya Administrator yang dapat mengubah kebijakan sistem.');
    const keys = ['maxDigital', 'maxPhysical', 'physicalLoanDays', 'renewalMax', 'pickupDays', 'finePerDay', 'queueOfferDays'];
    for (const k of keys) { const v = Number(p[k]); if (!Number.isFinite(v) || v < 0 || v > 365) return fail('Nilai tidak valid pada kolom ' + k + '.'); }
    L.store.commit((s) => { keys.forEach((k) => { s.policy[k] = Number(p[k]); }); svc.log('Mengubah kebijakan sistem', 'Kebijakan sirkulasi'); });
    return ok('Kebijakan diperbarui. Nilai baru berlaku untuk transaksi berikutnya.');
  };

  /* --- Registrasi --- */
  svc.register = function (name, email) {
    let m;
    L.store.commit((s) => {
      /* ID: #11 + bulan + tanggal + tahun (2 digit) + urutan 2 digit, dibuat dari tanggal virtual hari ini */
      const ymd = u.ymd(u.now()); let seq = 0, id;
      do { id = u.makeUserId('11', ymd, seq++); } while (s.members.some((x) => x.id === id));
      /* hanya nama & email tersamar yang disimpan; kata sandi tidak pernah disimpan */
      m = { id, name: name.trim(), email: u.maskEmail(email.trim()), status: 'aktif', joinedAt: new Date(u.now()).toISOString(), type: 'Anggota Umum', fineDue: 0, actions: [], notes: [], emailMasked: true };
      s.members.push(m);
      svc.notify(id, { type: 'info', title: 'Selamat datang di LAIBO', body: 'Akun Anda sudah dibuat. Mulai telusuri koleksi dan pinjam buku pertama Anda.', href: '#/beranda' });
    });
    return m;
  };
})(window.LAIBO);
