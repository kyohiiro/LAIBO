/* Generator sampul buku (SVG data-URI) — sampul bawaan (cadangan bila file PNG tidak ada), rasio tetap 2:3 */
(function (L) {
  const wrap = (text, max) => {
    const words = String(text).split(/\s+/); const lines = []; let cur = '';
    words.forEach((w) => {
      if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; } else { cur = (cur + ' ' + w).trim(); }
    });
    if (cur) lines.push(cur);
    return lines.slice(0, 5);
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function pattern(kind, c1, c2) {
    switch (kind % 5) {
      case 0: return `<circle cx="230" cy="70" r="86" fill="${c2}" opacity=".35"/><circle cx="40" cy="330" r="60" fill="#F4D887" opacity=".9"/>`;
      case 1: return `<g stroke="${c2}" stroke-width="10" opacity=".35"><path d="M-10 250 L190 50"/><path d="M30 290 L230 90"/><path d="M70 330 L270 130"/></g><circle cx="40" cy="60" r="16" fill="#F4D887"/>`;
      case 2: return `<path d="M0 270 Q50 230 100 270 T200 270 T300 270 V400 H0Z" fill="${c2}" opacity=".4"/><path d="M0 310 Q50 270 100 310 T200 310 T300 310 V400 H0Z" fill="${c1}" opacity=".55"/><circle cx="215" cy="70" r="26" fill="#F4D887"/>`;
      case 3: return `<rect x="150" y="-20" width="140" height="140" rx="24" transform="rotate(18 220 50)" fill="${c2}" opacity=".35"/><rect x="-30" y="300" width="120" height="120" rx="20" transform="rotate(-14 30 360)" fill="#F4D887" opacity=".85"/>`;
      default: return `<g fill="${c2}" opacity=".3">${Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, k) => `<circle cx="${40 + k * 70}" cy="${45 + r * 24}" r="5"/>`).join('')).join('')}</g><rect x="0" y="340" width="300" height="10" fill="#F4D887"/>`;
    }
  }

  L.cover = function (book) {
    const h = book.hue ?? 215;
    const c1 = `hsl(${h} 62% 34%)`, c2 = `hsl(${(h + 28) % 360} 70% 62%)`;
    const tl = wrap(book.title, 15);
    const fs = tl.length > 4 ? 22 : 26;
    const title = tl.map((l, i) => `<tspan x="24" dy="${i === 0 ? 0 : fs * 1.2}">${esc(l)}</tspan>`).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450" width="300" height="450">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="hsl(${(h + 12) % 360} 60% 20%)"/></linearGradient></defs>
<rect width="300" height="450" fill="url(#g)"/>${pattern(book.pat ?? 0, c1, c2)}
<text x="24" y="${190}" font-family="Inter,Roboto,Arial,sans-serif" font-weight="700" font-size="${fs}" fill="#fff">${title}</text>
<rect x="24" y="392" width="34" height="4" rx="2" fill="#F4D887"/>
<text x="24" y="418" font-family="Roboto,Arial,sans-serif" font-size="14" fill="#fff" opacity=".92">${esc(String(book.author).slice(0, 30))}</text>
<text x="276" y="36" text-anchor="end" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="11" letter-spacing="2" fill="#fff" opacity=".7">LAIBO</text>
</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
})(window.LAIBO);
