/* Komponen berulang: kartu buku, grid, skeleton, empty state, dll. */
(function (L) {
  const u = L.u,
    icon = L.icon;
  const c = (L.c = {});
  const coverCache = {};

  /* Sampul: pakai file lokal `b.cover` (assets/images/covers/...). Jika kosong/rusak, otomatis jatuh ke sampul bawaan (SVG). */
  c.coverFallback = (b) => {
    const k = b.id + "|" + b.title + "|" + b.hue;
    return coverCache[k] || (coverCache[k] = L.cover(b));
  };
  // Hanya jalur berkas gambar yang dipakai; nilai folder ("assets/images/covers/") atau kosong → sampul bawaan.
  c.coverSrc = (b) =>
    /\.(png|jpe?g|webp|avif|svg)(\?.*)?$/i.test(b.cover || "")
      ? b.cover
      : c.coverFallback(b);
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (!img || img.tagName !== "IMG" || img.dataset.fb) return;
      const src = img.getAttribute("src") || "";
      const b =
        L.store.get() &&
        L.store.get().books.find((x) => x.cover && src === x.cover);
      if (b) {
        img.dataset.fb = "1";
        img.src = c.coverFallback(b);
      }
    },
    true,
  );
  c.cover = (b, cls = "cover", eager) =>
    `<img class="${cls}" src="${c.coverSrc(b)}" alt="Sampul buku ${u.esc(b.title)} oleh ${u.esc(b.author)}" width="300" height="450" ${eager ? "" : 'loading="lazy"'}>`;

  c.stars = function (r, size = 14) {
    const full = Math.round(r);
    return `<span class="stars" role="img" aria-label="Rating ${r.toFixed(1)} dari 5">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= full ? "" : "off"}">${icon("star", size)}</span>`).join("")}</span>`;
  };

  c.bookCard = function (b, opts = {}) {
    const a = L.svc.availability(b);
    const member = !!L.svc.me();
    const wished = member && L.svc.isWished(b.id);
    return `<article class="book-card${opts.feature ? " is-feature" : ""}">
      <a class="cover-link" href="#/buku/${b.id}" aria-label="Buka detail: ${u.esc(b.title)}">${c.cover(b)}</a>
      ${member ? `<button type="button" class="wish-btn" data-wish="${b.id}" aria-pressed="${wished}" aria-label="${wished ? "Hapus dari Wishlist" : "Tambah ke Wishlist"}: ${u.esc(b.title)}">${icon("heart", 18)}</button>` : ""}
      <div class="b-title clamp-2"><a href="#/buku/${b.id}">${u.esc(b.title)}</a></div>
      <div class="b-author clamp-1">${u.esc(b.author)}</div>
      <div class="b-avail tone-${a.tone}"><i aria-hidden="true"></i>${u.esc(a.label)}</div>
      ${opts.extra || ""}
    </article>`;
  };
  c.bookGrid = (list, opts) =>
    `<div class="book-grid">${list.map((b) => c.bookCard(b, opts)).join("")}</div>`;
  c.bookRail = (list, label) =>
    `<div class="rail" role="list" aria-label="${u.esc(label || "Daftar buku")}">${list.map((b) => `<div role="listitem" style="display:contents">${c.bookCard(b)}</div>`).join("")}</div>`;

  /* Mosaik gaya editorial: satu kartu unggulan per bagian, sampul tetap 2:3 */
  c.mosaic = (list, label) =>
    `<div class="mosaic" role="list" aria-label="${u.esc(label || "Daftar buku")}">${list.map((b, i) => `<div role="listitem" class="mo-item${i === 0 ? " mo-feature" : ""}">${c.bookCard(b, { feature: i === 0 })}</div>`).join("")}</div>`;

  c.skeletonGrid = (n = 10) =>
    `<div class="book-grid" aria-busy="true" aria-label="Memuat koleksi">${Array.from({ length: n }, () => '<div class="sk-card"><div class="skeleton sk-cover"></div><div class="skeleton sk-line"></div><div class="skeleton sk-line short"></div></div>').join("")}</div>`;

  c.empty = function (o) {
    return `<div class="empty"><div class="empty-icon">${icon(o.icon || "book", 32)}</div><h3>${u.esc(o.title)}</h3><p>${o.text || ""}</p>${o.action || ""}</div>`;
  };
  c.pageHead = (title, sub, right = "") =>
    `<div class="page-head row between wrap" style="align-items:flex-end"><div><h1>${u.esc(title)}</h1>${sub ? `<p>${sub}</p>` : ""}</div>${right}</div>`;
  c.sectionHead = (title, linkHref, linkText = "Lihat semua", extra = "") =>
    `<div class="panel-head sec-head"><h2>${u.esc(title)}${extra}</h2>${linkHref ? `<a class="link-more" href="${linkHref}">${linkText} ${icon("chevron-right", 14)}</a>` : ""}</div>`;
  c.avatar = (name, cls = "") =>
    `<span class="avatar ${cls}" aria-hidden="true">${u.esc(u.initials(name))}</span>`;

  /* chip jenis koleksi: label teks + ikon (bukan hanya warna) */
  c.formatChips = function (b) {
    return (
      (b.formats.includes("digital")
        ? `<span class="badge badge-info no-dot">${icon("tablet", 13)} Digital</span>`
        : "") +
      (b.formats.includes("physical")
        ? `<span class="badge badge-neutral no-dot">${icon("building", 13)} Fisik</span>`
        : "")
    );
  };

  /* Pencarian & pengurutan */
  c.matchScore = function (b, q) {
    if (!q) return 1;
    const terms = u.norm(q).split(/\s+/).filter(Boolean);
    let score = 0;
    const title = u.norm(b.title),
      author = u.norm(b.author),
      rest = u.norm(
        [
          b.publisher,
          b.categories.join(" "),
          b.field,
          b.isbn,
          b.eisbn,
          b.synopsis,
        ].join(" "),
      );
    for (const t of terms) {
      let s = 0;
      if (title.includes(t)) s += title.startsWith(t) ? 6 : 4;
      if (author.includes(t)) s += 3;
      if (rest.includes(t)) s += 1;
      if (!s) return 0;
      score += s;
    }
    return score;
  };
  c.sorters = {
    relevansi: null,
    terbaru: (a, b) => new Date(b.addedAt) - new Date(a.addedAt),
    terlama: (a, b) => new Date(a.addedAt) - new Date(b.addedAt),
    "judul-az": (a, b) => a.title.localeCompare(b.title, "id"),
    "judul-za": (a, b) => b.title.localeCompare(a.title, "id"),
    rating: (a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount,
    populer: (a, b) => b.popularity.all - a.popularity.all,
  };
  c.sortLabels = {
    relevansi: "Relevansi",
    terbaru: "Terbaru",
    terlama: "Terlama",
    "judul-az": "Judul A–Z",
    "judul-za": "Judul Z–A",
    rating: "Rating tertinggi",
    populer: "Terpopuler",
  };

  c.field = function (o) {
    const id = o.id;
    const req = o.required ? ' required aria-required="true"' : "";
    let ctl;
    if (o.type === "select")
      ctl = `<select id="${id}" name="${o.name || id}"${req}>${o.options
        .map((x) => {
          const v = typeof x === "object" ? x.value : x,
            l = typeof x === "object" ? x.label : x;
          return `<option value="${u.esc(v)}"${String(o.value) === String(v) ? " selected" : ""}>${u.esc(l)}</option>`;
        })
        .join("")}</select>`;
    else if (o.type === "textarea")
      ctl = `<textarea id="${id}" name="${o.name || id}" rows="${o.rows || 4}"${req}>${u.esc(o.value || "")}</textarea>`;
    else
      ctl = `<input id="${id}" name="${o.name || id}" type="${o.type || "text"}" value="${u.esc(o.value ?? "")}"${req}${o.placeholder ? ` placeholder="${u.esc(o.placeholder)}"` : ""}${o.min != null ? ` min="${o.min}"` : ""}${o.max != null ? ` max="${o.max}"` : ""}${o.autocomplete ? ` autocomplete="${o.autocomplete}"` : ""}${o.list ? ` list="${o.list}"` : ""}>`;
    return `<div class="field ${o.cls || ""}" data-field="${id}"><label for="${id}">${u.esc(o.label)}${o.required ? ' <span aria-hidden="true">*</span>' : ""}</label>${ctl}${o.hint ? `<span class="hint">${o.hint}</span>` : ""}<span class="err" role="alert" id="${id}-err"></span></div>`;
  };
  c.setError = function (root, id, msg) {
    const f = root.querySelector(`[data-field="${id}"]`);
    if (!f) return;
    f.classList.toggle("has-error", !!msg);
    const e = f.querySelector(".err");
    if (e) e.textContent = msg || "";
    const i = f.querySelector("input,select,textarea");
    if (i) {
      if (msg) i.setAttribute("aria-invalid", "true");
      else i.removeAttribute("aria-invalid");
    }
  };

  /* sinkronkan tombol hati di seluruh halaman setelah toggle */
  c.syncWish = function () {
    u.$$("[data-wish]").forEach((b) => {
      const on = L.svc.isWished(b.dataset.wish);
      const was = b.getAttribute("aria-pressed") === "true";
      b.setAttribute("aria-pressed", on);
      if (was !== on) L.ui.pulse(b, on ? "is-pop" : "is-unpop");
      const t = b.getAttribute("aria-label") || "";
      const name = t.split(": ").slice(1).join(": ");
      if (name)
        b.setAttribute(
          "aria-label",
          (on ? "Hapus dari Wishlist: " : "Tambah ke Wishlist: ") + name,
        );
      if (b.classList.contains("btn"))
        b.innerHTML =
          icon("heart", 18) +
          (on ? " Tersimpan di Wishlist" : " Simpan ke Wishlist");
    });
  };
})(window.LAIBO);
