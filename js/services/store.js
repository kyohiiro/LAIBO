/* Penyimpanan status aplikasi di localStorage (non-sensitif: tidak ada kata sandi/token). */
(function (L) {
  const KEY = "laibo.demo.v1";
  const PREF = "laibo.prefs.v1";
  const SESSION = "laibo.session.v1";
  const subs = new Set();
  let state = null;
  let saveTimer = null;

  const store = (L.store = {});

  /* Naikkan angka ini setiap kali struktur/isi data awal berubah, supaya cache lama di browser otomatis diganti. */
  const STATE_VERSION = 3;

  /* Tanda tangan data awal: bila isi books.js / reviews.js / users.js berubah, cache lama di browser otomatis diganti data baru. */
  function dataSig() {
    const str = JSON.stringify([L.BOOKS, L.REVIEWS, L.ROSTER, L.STAFF_ROSTER]);
    let h = 5381;
    for (let i = 0; i < str.length; i++)
      h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return String(h);
  }

  function seed() {
    /* Jam virtual: hari ini di aplikasi = 27 November 2026 (L.REF_DATE), pukul 14.00, lalu berjalan normal */
    L.clock.offset =
      new Date(L.u.dateAt(L.REF_DATE, 14, 0)).getTime() - Date.now();
    const { books, copies } = L.buildBooks();
    const { members, staff } = L.buildPeople();
    const S = { books, copies, members, staff };
    const t = L.seedTransactions(S);
    S.transactions = t.transactions;
    S.queue = t.queue;
    S.acquisitions = t.acquisitions;
    S.counters = t.counters;
    S.notifications = L.buildNotifications(S);
    S.tickets = L.buildTickets();
    S.activity = L.buildActivity(S);
    const ME = L.idOf["M. Satria Firjatullah"];
    /* Pengguna bawaan baru bergabung hari ini, jadi wishlist-nya hanya berisi aktivitas hari ini */
    S.wishlist = {
      [ME]: [
        { bookId: "book-007", addedAt: L.u.daysFromNow(0, 10) },
        { bookId: "book-002", addedAt: L.u.daysFromNow(0, 11) },
      ],
    };
    S.policy = L.u.clone(L.DEFAULT_POLICY);
    S.inspections = [];
    S.history = { searches: { [ME]: ["Misteri", "Pemrograman web"] } };
    S.version = STATE_VERSION;
    S.dataSig = dataSig();
    S.clockOffset = L.clock.offset;
    S.seededAt = new Date(L.u.now()).toISOString();
    return S;
  }

  store.init = function () {
    const saved = L.u.ls.get(KEY);
    const ok =
      saved &&
      saved.version === STATE_VERSION &&
      saved.dataSig === dataSig() &&
      saved.books &&
      saved.transactions;
    if (ok) L.clock.offset = Number(saved.clockOffset) || 0;
    state = ok ? saved : seed();
    if (state !== saved) persist();
    return state;
  };
  store.get = () => state;

  function persist() {
    L.u.ls.set(KEY, state);
  }
  store.save = function () {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, 120);
  };
  store.on = (fn) => {
    subs.add(fn);
    return () => subs.delete(fn);
  };
  store.emit = function (silent) {
    store.save();
    if (!silent)
      subs.forEach((fn) => {
        try {
          fn(state);
        } catch (e) {
          console.error(e);
        }
      });
  };
  /* commit: jalankan mutasi, simpan, beri tahu pendengar */
  store.commit = function (fn, silent) {
    const r = fn(state);
    store.emit(silent);
    return r;
  };
  store.reset = function () {
    L.u.ls.del(KEY);
    state = seed();
    persist();
    subs.forEach((fn) => fn(state));
  };

  store.nid = function (kind, prefix, pad = 4) {
    state.counters[kind] = (state.counters[kind] || 0) + 1;
    return prefix + L.u.pad(state.counters[kind], pad);
  };

  /* ---------- Preferensi (tema, bahasa, reader) ---------- */
  const defaultPrefs = {
    theme: "light",
    language: "id",
    notifOn: { reminder: true, queue: true, info: true, status: true },
    reader: {
      size: 18,
      font: "serif",
      lh: 1.75,
      margin: 8,
      bg: "white",
      mode: "page",
    },
  };
  store.prefs = function () {
    const p = L.u.ls.get(PREF, null) || {};
    return Object.assign({}, defaultPrefs, p, {
      reader: Object.assign({}, defaultPrefs.reader, p.reader || {}),
      notifOn: Object.assign({}, defaultPrefs.notifOn, p.notifOn || {}),
    });
  };
  store.setPrefs = function (patch) {
    const p = store.prefs();
    const next = Object.assign({}, p, patch);
    if (patch.reader) next.reader = Object.assign({}, p.reader, patch.reader);
    if (patch.notifOn)
      next.notifOn = Object.assign({}, p.notifOn, patch.notifOn);
    L.u.ls.set(PREF, next);
    subs.forEach((fn) => fn(state));
    return next;
  };

  /* ---------- Sesi (hanya peran & ID, bukan kredensial) ---------- */
  store.session = () => L.u.ls.get(SESSION, null);
  store.setSession = (s) => {
    if (s) L.u.ls.set(SESSION, s);
    else L.u.ls.del(SESSION);
  };
  store.flag = (k, v) => {
    if (v === undefined) return L.u.ls.get("laibo.flag." + k, null);
    L.u.ls.set("laibo.flag." + k, v);
    return v;
  };
})(window.LAIBO);
