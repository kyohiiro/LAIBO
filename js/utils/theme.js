/* Tema Terang / Gelap / Ikuti Sistem — disimpan di localStorage (preferensi non-sensitif) */
(function (L) {
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const theme = (L.theme = {});
  theme.resolved = () => { const p = L.store ? L.store.prefs().theme : 'system'; return p === 'system' ? (mq && mq.matches ? 'dark' : 'light') : p; };
  theme.apply = function () {
    const r = theme.resolved();
    document.documentElement.setAttribute('data-theme', r);
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', r === 'dark' ? '#181827' : '#F5F4F8');
  };
  theme.set = (v) => { L.store.setPrefs({ theme: v }); theme.apply(); };
  theme.toggle = () => theme.set(theme.resolved() === 'dark' ? 'light' : 'dark');
  if (mq && mq.addEventListener) mq.addEventListener('change', () => { if (L.store.prefs().theme === 'system') theme.apply(); });
})(window.LAIBO);
