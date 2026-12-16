/* Cari: katalog lengkap, urutan, filter lanjutan, muat lainnya */
(function (L) {
  const u = L.u,
    icon = L.icon,
    c = L.c,
    svc = L.svc;
  const PAGE = 10;
  const POP = {
    day: "Hari ini",
    week: "Minggu ini",
    month: "Bulan ini",
    all: "Sepanjang waktu",
  };
  const AVAIL = {
    tersedia: "Tersedia",
    dipinjam: "Dipinjam",
    antrean: "Antrean",
    tidak: "Dalam perbaikan/tidak tersedia",
  };
  const csv = (s) => (s ? String(s).split(",").filter(Boolean) : []);
  const FILTER_KEYS = [
    "kat",
    "jenis",
    "ada",
    "thn1",
    "thn2",
    "bahasa",
    "penulis",
    "penerbit",
    "bidang",
    "pop",
    "isbn",
  ];

  function activeFilterCount(q) {
    let n = 0;
    if (csv(q.kat).length) n++;
    if (csv(q.jenis).length) n++;
    if (csv(q.ada).length) n++;
    if (q.thn1 || q.thn2) n++;
    ["bahasa", "penulis", "penerbit", "bidang", "pop", "isbn"].forEach((k) => {
      if (q[k]) n++;
    });
    return n;
  }

  function compute(q) {
    let list = svc
      .publicBooks()
      .map((b) => ({ b, s: c.matchScore(b, q.q || "") }))
      .filter((x) => x.s > 0);
    const kat = csv(q.kat),
      jenis = csv(q.jenis),
      ada = csv(q.ada);
    list = list.filter(({ b }) => {
      if (kat.length && !kat.some((k) => b.categories.includes(k)))
        return false;
      if (
        jenis.length &&
        !jenis.some((j) =>
          b.formats.includes(j === "digital" ? "digital" : "physical"),
        )
      )
        return false;
      if (q.thn1 && b.publishedYear && b.publishedYear < Number(q.thn1))
        return false;
      if (q.thn2 && b.publishedYear && b.publishedYear > Number(q.thn2))
        return false;
      if (q.bahasa && b.language !== q.bahasa) return false;
      if (q.penulis && b.author !== q.penulis) return false;
      if (q.penerbit && b.publisher !== q.penerbit) return false;
      if (q.bidang && b.field !== q.bidang) return false;
      if (q.isbn && !u.norm(b.isbn + " " + b.eisbn).includes(u.norm(q.isbn)))
        return false;
      if (ada.length) {
        const tags = svc.availability(b).tags;
        if (!ada.some((a) => tags.includes(a))) return false;
      }
      return true;
    });
    const popKey = q.pop || "all";
    if (q.pop) {
      const top = new Set(
        svc
          .publicBooks()
          .slice()
          .sort((a, b) => b.popularity[popKey] - a.popularity[popKey])
          .slice(0, 12)
          .map((b) => b.id),
      );
      list = list.filter((x) => top.has(x.b.id));
    }
    const sort = q.sort || "relevansi";
    if (sort === "relevansi")
      list.sort((a, b) => b.s - a.s || b.b.rating - a.b.rating);
    else if (sort === "populer")
      list.sort((a, b) => b.b.popularity[popKey] - a.b.popularity[popKey]);
    else list.sort((a, b) => c.sorters[sort](a.b, b.b));
    return list.map((x) => x.b);
  }

  function chips(q) {
    const out = [];
    const add = (key, label, val, lead = "") =>
      out.push(
        `<button type="button" class="chip chip-soft" data-rm="${key}" data-rmv="${u.esc(val || "")}" aria-label="Hapus filter ${u.esc(label)}">${lead}${u.esc(label)} ${icon("x", 14)}</button>`,
      );
    csv(q.kat).forEach((k) => add("kat", k, k, L.catIconSvg(k, 15)));
    csv(q.jenis).forEach((k) =>
      add("jenis", k === "digital" ? "Digital" : "Fisik", k),
    );
    csv(q.ada).forEach((k) => add("ada", AVAIL[k], k));
    if (q.thn1 || q.thn2) add("thn", `Tahun ${q.thn1 || "…"}–${q.thn2 || "…"}`);
    if (q.bahasa) add("bahasa", "Bahasa: " + q.bahasa);
    if (q.penulis) add("penulis", "Penulis: " + q.penulis);
    if (q.penerbit) add("penerbit", "Penerbit: " + q.penerbit);
    if (q.bidang) add("bidang", "Bidang: " + q.bidang);
    if (q.pop) add("pop", "Populer: " + POP[q.pop]);
    if (q.isbn) add("isbn", "ISBN: " + q.isbn);
    return out.join("");
  }

  /* Urutkan: daftar opsi <select> bawaan di mobile ditentukan OS/browser dan tidak bisa diberi gaya via CSS,
     jadi tampilannya diganti dropdown kustom (pola listbox). <select id="sortSel"> tetap ada (tersembunyi) sebagai
     sumber nilai: dropdown mengisi nilainya lalu memicu event `change`, sehingga logika urutan di bawah tidak berubah. */
  function sortDropdown(cur) {
    const keys = Object.keys(c.sortLabels);
    const key = c.sortLabels[cur] ? cur : keys[0];
    const longest = keys
      .map((k) => c.sortLabels[k])
      .reduce((a, b) => (b.length > a.length ? b : a));
    return `<div class="sort-dd" id="sortDd">
      <select id="sortSel" hidden tabindex="-1" aria-hidden="true">${keys.map((k) => `<option value="${k}"${k === key ? " selected" : ""}>Urutkan: ${c.sortLabels[k]}</option>`).join("")}</select>
      <button type="button" class="select sort-btn" id="sortBtn" aria-haspopup="listbox" aria-expanded="false" aria-controls="sortList"><span class="sort-btn-text"><span class="sort-cur">Urutkan: ${c.sortLabels[key]}</span><span class="sort-sizer" aria-hidden="true">Urutkan: ${longest}</span></span>${icon("chevron-down", 16)}</button>
      <ul class="sort-menu hidden" id="sortList" role="listbox" aria-label="Urutkan" tabindex="-1">${keys.map((k) => `<li class="sort-opt" role="option" id="sortOpt-${k}" data-v="${k}" aria-selected="${k === key}"><span>${c.sortLabels[k]}</span>${icon("check", 16)}</li>`).join("")}</ul>
    </div>`;
  }
  function initSort(el) {
    const dd = el.querySelector("#sortDd");
    if (!dd) return null;
    const native = dd.querySelector("#sortSel"),
      btn = dd.querySelector("#sortBtn"),
      list = dd.querySelector("#sortList"),
      opts = Array.from(list.querySelectorAll("[role=option]"));
    let active = 0,
      isOpen = false,
      typed = "",
      typedTimer = 0;
    const selectedIdx = () =>
      Math.max(
        opts.findIndex((o) => o.getAttribute("aria-selected") === "true"),
        0,
      );
    const setActive = (i) => {
      active = Math.min(Math.max(i, 0), opts.length - 1);
      opts.forEach((o, n) => o.classList.toggle("is-active", n === active));
      const o = opts[active];
      list.setAttribute("aria-activedescendant", o.id);
      if (o.offsetTop < list.scrollTop) list.scrollTop = o.offsetTop;
      else if (
        o.offsetTop + o.offsetHeight >
        list.scrollTop + list.clientHeight
      )
        list.scrollTop = o.offsetTop + o.offsetHeight - list.clientHeight;
    };
    /* tetap di dalam viewport: rata kanan bila meluap ke kanan, buka ke atas bila tidak muat di bawah */
    const place = () => {
      list.classList.remove("is-right", "is-up");
      const r = list.getBoundingClientRect(),
        b = btn.getBoundingClientRect();
      if (r.right > document.documentElement.clientWidth - 8)
        list.classList.add("is-right");
      if (r.bottom > window.innerHeight - 8 && b.top > r.height + 16)
        list.classList.add("is-up");
    };
    const onOutside = (e) => {
      if (!dd.contains(e.target)) close(false);
    };
    const onResize = () => close(false);
    function open() {
      if (isOpen) return;
      isOpen = true;
      L.ui.enter(list);
      btn.setAttribute("aria-expanded", "true");
      place();
      setActive(selectedIdx());
      list.focus({ preventScroll: true });
      document.addEventListener("pointerdown", onOutside, true);
      window.addEventListener("resize", onResize);
    }
    function close(refocus) {
      if (!isOpen) return;
      isOpen = false;
      L.ui.leave(list, { hide: true, ms: 130 });
      btn.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", onOutside, true);
      window.removeEventListener("resize", onResize);
      if (refocus) btn.focus({ preventScroll: true });
    }
    const choose = (i) => {
      const o = opts[i];
      if (!o) return;
      close(true);
      if (o.dataset.v !== native.value) {
        native.value = o.dataset.v;
        native.dispatchEvent(new Event("change", { bubbles: true }));
      }
    };
    const typeahead = (ch) => {
      clearTimeout(typedTimer);
      typed += ch.toLowerCase();
      typedTimer = setTimeout(() => (typed = ""), 600);
      const from = typed.length === 1 ? active + 1 : active;
      const hit = opts
        .slice(from)
        .concat(opts.slice(0, from))
        .find((o) => o.textContent.trim().toLowerCase().startsWith(typed));
      if (hit) setActive(opts.indexOf(hit));
    };
    btn.addEventListener("click", () => (isOpen ? close(true) : open()));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        open();
      }
    });
    list.addEventListener("keydown", (e) => {
      const k = e.key;
      if (k === "ArrowDown") setActive(active + 1);
      else if (k === "ArrowUp") setActive(active - 1);
      else if (k === "Home" || k === "PageUp") setActive(0);
      else if (k === "End" || k === "PageDown") setActive(opts.length - 1);
      else if (k === "Enter" || k === " ") {
        if (!e.repeat) choose(active);
      } else if (k === "Escape") {
        e.stopPropagation();
        close(true);
      } else if (k === "Tab") {
        close(false);
        return;
      } else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        typeahead(k);
        return;
      } else return;
      e.preventDefault();
    });
    list.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const o = e.target.closest("[role=option]");
      if (o) setActive(opts.indexOf(o));
    });
    list.addEventListener("click", (e) => {
      const o = e.target.closest("[role=option]");
      if (o) choose(opts.indexOf(o));
    });
    return () => close(false);
  }
  let sortTeardown = null;

  L.pages.user.search = {
    render(ctx) {
      const q = ctx.query;
      const n = activeFilterCount(q);
      return `<div class="container">
        <div class="page-head"><h1>Cari Koleksi</h1><p>Telusuri seluruh koleksi digital dan fisik LAIBO.</p></div>
        <form class="search-bar-page" id="pageSearch" role="search"><div class="search-box">${icon("search", 18)}<label class="sr-only" for="pq">Kata kunci</label><input id="pq" class="input" type="search" value="${u.esc(q.q || "")}" placeholder="Judul, penulis, penerbit, kategori, atau ISBN" autocomplete="off"></div><button class="btn" type="submit">Cari</button></form>
        <div class="result-bar"><p id="resultCount" class="mb-0" aria-live="polite"></p>
          <div class="controls"><button type="button" class="btn btn-secondary" id="openFilter">${icon("sliders", 18)} Filter ${n ? `<span class="filter-badge" aria-label="${n} filter aktif">${n}</span>` : ""}</button>
          ${sortDropdown(q.sort || "relevansi")}</div></div>
        <div class="active-filters" id="activeFilters"></div>
        <div id="results" aria-live="polite"></div>
      </div>`;
    },
    mount(el, ctx) {
      const q = Object.assign({}, ctx.query);
      const results = el.querySelector("#results"),
        count = el.querySelector("#resultCount");
      let shown = Number(q.n) || PAGE;
      const nav = (patch) => {
        L.router.setQuery(Object.assign({ n: "" }, patch));
        L.router.refresh();
      };
      let first = !ctx.refresh && !ctx.restore; // saat dikembalikan lewat Kembali, tampilkan hasil langsung agar gulir bisa dipulihkan

      function paint() {
        const list = compute(q);
        const nF = activeFilterCount(q);
        el.querySelector("#activeFilters").innerHTML =
          chips(q) +
          (nF
            ? '<button type="button" class="chip" data-reset>Reset filter</button>'
            : "");
        count.innerHTML = list.length
          ? `<strong>${list.length}</strong> koleksi ditemukan${q.q ? ` untuk “${u.esc(q.q)}”` : ""}`
          : "";
        if (!list.length) {
          results.innerHTML = c.empty({
            icon: "search-off",
            title: "Koleksi tidak ditemukan",
            text: q.q
              ? `Tidak ada hasil untuk “${u.esc(q.q)}”${nF ? " dengan filter yang dipilih" : ""}. Periksa ejaan, gunakan kata kunci yang lebih umum, atau kurangi filter.`
              : "Tidak ada koleksi yang cocok dengan filter yang dipilih. Coba kurangi atau reset filter.",
            action: `<div class="row wrap" style="justify-content:center">${nF ? '<button type="button" class="btn btn-secondary" data-reset>Reset Filter</button>' : ""}${q.q ? '<button type="button" class="btn btn-secondary" data-clear-q>Hapus Kata Kunci</button>' : ""}<a class="btn" href="#/beranda">Ke Beranda</a></div>`,
          });
          return;
        }
        const note =
          !q.q && !nF
            ? `<p class="muted small">Ketik kata kunci atau gunakan Filter untuk mempersempit.</p>`
            : "";
        results.innerHTML =
          note +
          c.bookGrid(list.slice(0, shown)) +
          (list.length > shown
            ? `<div class="pager"><button type="button" class="btn btn-secondary" data-more>Muat lainnya (${list.length - shown} lagi)</button><span class="label-sm">Menampilkan ${shown} dari ${list.length}</span></div>`
            : `<p class="pager label-sm">Menampilkan semua ${list.length} koleksi</p>`);
      }
      if (first) {
        results.innerHTML = c.skeletonGrid(10);
        count.textContent = "Memuat koleksi…";
        setTimeout(() => {
          if (el.isConnected) paint();
        }, 280);
      } else paint();

      el.querySelector("#pageSearch").addEventListener("submit", (e) => {
        e.preventDefault();
        const v = el.querySelector("#pq").value.trim();
        svc.addHistorySearch(v);
        nav({ q: v });
      });
      el.querySelector("#sortSel").addEventListener("change", (e) =>
        nav({ sort: e.target.value === "relevansi" ? "" : e.target.value }),
      );
      sortTeardown = initSort(el);
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-more]")) {
          shown += PAGE;
          L.router.setQuery({ n: String(shown) });
          paint();
          return;
        }
        if (e.target.closest("[data-reset]")) {
          const p = {};
          FILTER_KEYS.forEach((k) => {
            p[k] = "";
          });
          nav(p);
          return;
        }
        if (e.target.closest("[data-clear-q]")) {
          nav({ q: "" });
          return;
        }
        const rm = e.target.closest("[data-rm]");
        if (rm) {
          const k = rm.dataset.rm,
            v = rm.dataset.rmv;
          if (["kat", "jenis", "ada"].includes(k))
            nav({
              [k]: csv(q[k])
                .filter((x) => x !== v)
                .join(","),
            });
          else if (k === "thn") nav({ thn1: "", thn2: "" });
          else nav({ [k]: "" });
        }
      });
      el.querySelector("#openFilter").addEventListener("click", () =>
        openFilters(q, nav),
      );
    },
    unmount() {
      if (sortTeardown) {
        sortTeardown();
        sortTeardown = null;
      }
    },
  };

  function openFilters(q, nav) {
    const pool = svc.publicBooks();
    const opts = (arr) => [
      "",
      ...u.uniq(arr).sort((a, b) => a.localeCompare(b, "id")),
    ];
    const sel = (id, label, arr, val) =>
      `<div class="field"><label for="${id}">${label}</label><select id="${id}">${opts(
        arr,
      )
        .map(
          (o) =>
            `<option value="${u.esc(o)}"${o === (val || "") ? " selected" : ""}>${o || "Semua"}</option>`,
        )
        .join("")}</select></div>`;
    const cbs = (name, items, picked, lead) =>
      `<div class="filter-checks">${items.map(([v, l]) => `<label class="check"><input type="checkbox" name="${name}" value="${u.esc(v)}"${picked.includes(v) ? " checked" : ""}>${lead ? lead(v) : ""}<span>${u.esc(l)}</span></label>`).join("")}</div>`;
    const years = pool.map((b) => b.publishedYear).filter(Boolean);
    const body = `<form id="filterForm">
      <div class="filter-group"><h4>Genre/kategori</h4>${cbs(
        "kat",
        L.CATEGORIES.map((k) => [k, k]),
        csv(q.kat),
        (k) => L.catIconSvg(k, 16, 'class="cat-ico"'),
      )}</div>
      <div class="filter-group"><h4>Jenis koleksi</h4>${cbs(
        "jenis",
        [
          ["digital", "Digital"],
          ["fisik", "Fisik"],
        ],
        csv(q.jenis),
      )}</div>
      <div class="filter-group"><h4>Ketersediaan</h4>${cbs("ada", Object.entries(AVAIL), csv(q.ada))}</div>
      <div class="filter-group"><h4>Tahun terbit</h4><div class="row"><div class="field grow" style="margin:0"><label for="f-thn1">Dari</label><input id="f-thn1" type="number" min="${Math.min(...years)}" max="${Math.max(...years)}" value="${u.esc(q.thn1 || "")}" placeholder="${Math.min(...years)}"></div><div class="field grow" style="margin:0"><label for="f-thn2">Sampai</label><input id="f-thn2" type="number" min="${Math.min(...years)}" max="${Math.max(...years)}" value="${u.esc(q.thn2 || "")}" placeholder="${Math.max(...years)}"></div></div></div>
      ${sel(
        "f-penulis",
        "Penulis",
        pool.map((b) => b.author),
        q.penulis,
      )}${sel(
        "f-penerbit",
        "Penerbit",
        pool.map((b) => b.publisher),
        q.penerbit,
      )}
      ${sel(
        "f-bahasa",
        "Bahasa",
        pool.map((b) => b.language),
        q.bahasa,
      )}${sel(
        "f-bidang",
        "Bidang ilmu",
        pool.map((b) => b.field),
        q.bidang,
      )}
      <div class="field"><label for="f-pop">Popularitas</label><select id="f-pop"><option value="">Semua</option>${Object.entries(
        POP,
      )
        .map(
          ([k, v]) =>
            `<option value="${k}"${q.pop === k ? " selected" : ""}>Terpopuler — ${v}</option>`,
        )
        .join(
          "",
        )}</select><span class="hint">Menampilkan 12 judul teratas pada periode terpilih.</span></div>
      <div class="field"><label for="f-isbn">ISBN/e-ISBN</label><input id="f-isbn" value="${u.esc(q.isbn || "")}" placeholder="mis. nomor ISBN"></div>
    </form>`;
    const d = L.ui.drawer({
      title: "Filter Lanjutan",
      body,
      actions: [
        {
          label: "Reset",
          variant: "secondary",
          handler: () => {
            const p = {};
            FILTER_KEYS.forEach((k) => {
              p[k] = "";
            });
            nav(p);
          },
        },
        {
          label: "Terapkan Filter",
          handler: (ctrl) => {
            const f = ctrl.el.querySelector("#filterForm");
            const get = (n) =>
              Array.from(f.querySelectorAll(`[name="${n}"]:checked`))
                .map((x) => x.value)
                .join(",");
            const t1 = f.querySelector("#f-thn1").value,
              t2 = f.querySelector("#f-thn2").value;
            if (t1 && t2 && Number(t1) > Number(t2)) {
              L.ui.toast(
                "Rentang tahun tidak valid: “Dari” lebih besar dari “Sampai”.",
                "error",
              );
              return false;
            }
            nav({
              kat: get("kat"),
              jenis: get("jenis"),
              ada: get("ada"),
              thn1: t1,
              thn2: t2,
              penulis: f.querySelector("#f-penulis").value,
              penerbit: f.querySelector("#f-penerbit").value,
              bahasa: f.querySelector("#f-bahasa").value,
              bidang: f.querySelector("#f-bidang").value,
              pop: f.querySelector("#f-pop").value,
              isbn: f.querySelector("#f-isbn").value.trim(),
            });
          },
        },
      ],
    });
    return d;
  }
})(window.LAIBO);
