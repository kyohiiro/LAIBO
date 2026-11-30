/* Utilitas umum — namespace global LAIBO (skrip klasik agar dapat dibuka langsung dari file://) */
window.LAIBO = window.LAIBO || {};
(function (L) {
  const u = (L.u = {});

  u.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  u.$ = (sel, root = document) => root.querySelector(sel);
  u.$$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  u.uid = (prefix = 'id') => prefix + '-' + Math.random().toString(36).slice(2, 8) + u.now().toString(36).slice(-3);
  u.debounce = (fn, ms = 200) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  u.clone = (o) => JSON.parse(JSON.stringify(o));
  u.pad = (n, len = 6) => String(n).padStart(len, '0');
  u.initials = (name) => String(name || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  u.uniq = (arr) => Array.from(new Set(arr));
  u.sortBy = (arr, fn, dir = 1) => arr.slice().sort((a, b) => { const x = fn(a), y = fn(b); return x < y ? -dir : x > y ? dir : 0; });
  u.norm = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  /* ---------- Tanggal & angka ---------- */
  const DAY = 86400000;
  u.DAY = DAY;
  /* Jam aplikasi: tanggal acuan LAIBO = 27 November 2026 (L.REF_DATE). Offset dihitung saat data awal dibuat
   sehingga seluruh data awal selalu terasa "hari ini", berapa pun tanggal sistem browser. */
  L.REF_DATE = '2026-11-27';
  L.clock = { offset: 0 };
  u.now = () => Date.now() + L.clock.offset;
  u.iso = (ms) => new Date(ms).toISOString();
  u.daysFromNow = (n, hour = 9) => { const d = new Date(u.now() + n * DAY); d.setHours(hour, 0, 0, 0); return d.toISOString(); };
  /* tanggal tetap "YYYY-MM-DD" -> ISO pada jam lokal tertentu */
  u.dateAt = (ymd, h = 9, m = 0) => { const [y, mo, d] = String(ymd).split('-').map(Number); return new Date(y, mo - 1, d, h, m, 0, 0).toISOString(); };
  /* ID akun: #<PERAN 2 digit><MM><DD><YY><URUTAN 2 digit>. Contoh: akun 27 Nov 2026 -> #1111272600 */
  u.ymd = (ms) => { const d = new Date(ms); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  u.makeUserId = (roleCode, ymd, seq) => '#' + roleCode + ymd.slice(5, 7) + ymd.slice(8, 10) + ymd.slice(2, 4) + String(seq).padStart(2, '0');
  u.fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '—';
  u.fmtShort = (iso) => iso ? new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  u.fmtTime = (iso) => iso ? new Date(iso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':') : '';
  u.fmtDateTime = (iso) => iso ? u.fmtShort(iso) + ', ' + u.fmtTime(iso) : '—';
  u.startOfDay = (ms) => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); };
  u.diffDays = (iso) => Math.ceil((new Date(iso).getTime() - u.now()) / DAY);   // positif = masih ada waktu
  u.dayBucket = (iso) => {
    const d = Math.round((u.startOfDay(u.now()) - u.startOfDay(new Date(iso).getTime())) / DAY);
    return d <= 0 ? 'Hari ini' : d === 1 ? 'Kemarin' : d <= 7 ? 'Minggu ini' : 'Lebih lama';
  };
  u.relTime = (iso) => {
    const m = Math.round((u.now() - new Date(iso).getTime()) / 60000);
    if (m < 1) return 'baru saja';
    if (m < 60) return m + ' menit lalu';
    const h = Math.round(m / 60);
    if (h < 24) return h + ' jam lalu';
    const d = Math.round(h / 24);
    return d < 8 ? d + ' hari lalu' : u.fmtShort(iso);
  };
  u.dueText = (iso) => {
    const d = u.diffDays(iso);
    if (d < 0) return 'Terlambat ' + Math.abs(d) + ' hari';
    if (d === 0) return 'Jatuh tempo hari ini';
    return d + ' hari lagi';
  };
  u.rupiah = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  u.maskEmail = (e) => { const [a, b] = String(e || '').split('@'); return b ? a.slice(0, 2) + '•'.repeat(Math.max(3, a.length - 2)) + '@' + b : e; };
  u.validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e || '').trim());

  u.download = (filename, text, mime = 'text/csv;charset=utf-8') => {
    const blob = new Blob(['﻿' + text], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  u.csv = (rows) => rows.map((r) => r.map((c) => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(',')).join('\n');

  u.copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      try {
        const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok;
      } catch (e2) { return false; }
    }
  };

  /* ---------- localStorage aman ---------- */
  u.ls = {
    get(k, fallback = null) { try { const v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* abaikan */ } }
  };
})(window.LAIBO);
