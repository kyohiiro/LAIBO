/* Katalog & Koleksi: data judul (terpisah dari eksemplar) */
(function (L) {
  const u = L.u,
    icon = L.icon,
    c = L.c,
    svc = L.svc,
    ui = L.ui,
    adm = L.adm;
  const PUBS = [
    ["aktif", "Aktif"],
    ["disembunyikan", "Disembunyikan"],
    ["perlu-tinjauan", "Perlu Tinjauan"],
  ];

  function bookForm(b) {
    const v = b || {
      title: "",
      author: "",
      publisher: "",
      publishedYear: new Date(L.u.now()).getFullYear(),
      isbn: "",
      eisbn: "",
      language: "Indonesia",
      categories: [],
      field: "Sastra",
      synopsis: "",
      formats: ["physical"],
      requiresApproval: false,
      publishStatus: "perlu-tinjauan",
      pages: 100,
      digital: null,
    };
    const d = v.digital || {
      totalLicenses: 1,
      loanDays: 7,
      fileSizeMB: 1,
      format: "EPUB (reader web)",
    };
    return `<form id="bookForm" novalidate>
      <div class="form-grid cols-2">
        ${c.field({ id: "bf-title", label: "Judul", value: v.title, required: true, cls: "span-2" })}
        ${c.field({ id: "bf-author", label: "Pengarang/penulis", value: v.author, required: true })}${c.field({ id: "bf-pub", label: "Penerbit", value: v.publisher })}
        ${c.field({ id: "bf-year", label: "Tahun terbit", type: "number", value: v.publishedYear, min: 1900, max: 2100, required: true })}${c.field({ id: "bf-lang", label: "Bahasa", value: v.language })}
        ${c.field({ id: "bf-isbn", label: "ISBN (jika ada)", value: v.isbn, hint: "Isi sesuai buku; kosongkan bila tidak ada." })}${c.field({ id: "bf-eisbn", label: "e-ISBN (jika ada)", value: v.eisbn })}
        ${c.field({ id: "bf-field", label: "Bidang ilmu", type: "select", options: L.FIELDS, value: v.field })}${c.field({ id: "bf-pages", label: "Jumlah halaman", type: "number", value: v.pages, min: 1 })}
        <div class="field span-2"><span class="lbl">Kategori/genre</span><div class="filter-checks" style="grid-template-columns:repeat(2,1fr)">${L.CATEGORIES.map((k) => `<label class="check"><input type="checkbox" name="bf-cat" value="${u.esc(k)}"${v.categories.includes(k) ? " checked" : ""}>${L.catIconSvg(k, 16, 'class="cat-ico"')}<span>${u.esc(k)}</span></label>`).join("")}</div></div>
        ${c.field({ id: "bf-syn", label: "Deskripsi/sinopsis", type: "textarea", value: v.synopsis, cls: "span-2" })}
        <div class="field span-2"><span class="lbl">Jenis koleksi</span><div class="radio-row"><label class="check"><input type="checkbox" id="bf-phys" ${v.formats.includes("physical") ? "checked" : ""}><span>Fisik</span></label><label class="check"><input type="checkbox" id="bf-dig" ${v.formats.includes("digital") ? "checked" : ""}><span>Digital</span></label><label class="check"><input type="checkbox" id="bf-appr" ${v.requiresApproval ? "checked" : ""}><span>Reservasi fisik perlu persetujuan petugas</span></label></div></div>
        <fieldset id="digFields" class="span-2" style="border:var(--bw) dashed var(--color-border);border-radius:12px;padding:12px;margin:0 0 14px"><legend class="small" style="padding:0 6px;font-weight:700">Khusus koleksi digital</legend><div class="form-grid cols-2">
          ${c.field({ id: "bf-lic", label: "Jumlah lisensi akses bersamaan", type: "number", value: d.totalLicenses, min: 1, max: 99 })}${c.field({ id: "bf-days", label: "Masa pinjam digital (hari)", type: "number", value: d.loanDays, min: 1, max: 60 })}
          ${c.field({ id: "bf-fmt", label: "Format", value: d.format })}${c.field({ id: "bf-size", label: "Ukuran file (MB)", type: "number", value: d.fileSizeMB, min: 0 })}
          <p class="small muted span-2" style="margin:0">Jumlah lisensi menentukan berapa anggota yang dapat meminjam secara bersamaan.</p></div></fieldset>
        ${c.field({ id: "bf-status", label: "Status publikasi judul", type: "select", options: PUBS, value: v.publishStatus, hint: "Terpisah dari status eksemplar: judul tetap aktif meski satu eksemplar sedang diperbaiki." })}
        <div class="field"><span class="lbl">Sampul</span><p class="small muted mb-0">Sampul diambil dari assets/images/covers/ sesuai kolom cover di js/data/books.js; bila kosong, sampul bawaan dibuat otomatis.</p></div>
      </div></form>`;
  }
  function readForm(root) {
    const g = (id) => root.querySelector("#" + id);
    const cats = Array.from(root.querySelectorAll("[name=bf-cat]:checked")).map(
      (x) => x.value,
    );
    return {
      title: g("bf-title").value.trim(),
      author: g("bf-author").value.trim(),
      publisher: g("bf-pub").value.trim(),
      year: Number(g("bf-year").value),
      language: g("bf-lang").value.trim() || "Indonesia",
      isbn: g("bf-isbn").value.trim(),
      eisbn: g("bf-eisbn").value.trim(),
      field: g("bf-field").value,
      pages: Number(g("bf-pages").value) || 100,
      categories: cats,
      synopsis: g("bf-syn").value.trim(),
      physical: g("bf-phys").checked,
      digital: g("bf-dig").checked,
      approval: g("bf-appr").checked,
      licenses: Number(g("bf-lic").value) || 1,
      loanDays: Number(g("bf-days").value) || 7,
      format: g("bf-fmt").value.trim(),
      fileSize: Number(g("bf-size").value) || 1,
      publishStatus: g("bf-status").value,
    };
  }
  function openForm(book, after) {
    const m = ui.modal({
      title: book ? "Edit Judul" : "Tambah Judul",
      size: "lg",
      body: bookForm(book),
      onMount: (ctrl) => {
        const dig = ctrl.el.querySelector("#bf-dig"),
          box = ctrl.el.querySelector("#digFields");
        const sync = () => {
          box.classList.toggle("hidden", !dig.checked);
        };
        dig.addEventListener("change", sync);
        sync();
      },
      actions: [
        { label: "Batal", variant: "secondary" },
        {
          label: book ? "Simpan Perubahan" : "Tambah Judul",
          handler: (ctrl) => {
            const d = readForm(ctrl.el);
            let bad = false;
            if (!d.title) {
              c.setError(ctrl.el, "bf-title", "Judul wajib diisi.");
              bad = true;
            } else c.setError(ctrl.el, "bf-title", "");
            if (!d.author) {
              c.setError(ctrl.el, "bf-author", "Pengarang wajib diisi.");
              bad = true;
            } else c.setError(ctrl.el, "bf-author", "");
            if (!d.year || d.year < 1900) {
              c.setError(ctrl.el, "bf-year", "Tahun terbit tidak valid.");
              bad = true;
            } else c.setError(ctrl.el, "bf-year", "");
            if (!d.physical && !d.digital) {
              ui.toast(
                "Pilih minimal satu jenis koleksi: fisik atau digital.",
                "error",
              );
              bad = true;
            }
            if (bad) return false;
            const r = svc.saveBook(d, book ? book.id : null);
            ui.result(r);
            if (!r.ok) return false;
            after();
          },
        },
      ],
    });
  }
  function digitalCheck(b, after) {
    const items = [
      "File dapat dibuka",
      "Metadata sesuai",
      "Format terbaca",
      "Hak akses/lisensi telah dipastikan",
    ];
    ui.modal({
      title: "Pemeriksaan Koleksi Digital",
      size: "sm",
      body: `<p><strong>${u.esc(b.title)}</strong></p><p class="small muted">Checklist khusus e-book — bukan checklist kerusakan fisik.</p>${items.map((x, i) => `<label class="check"><input type="checkbox" name="dc" value="${i}"><span>${x}</span></label>`).join("")}
        <div class="field mt-1"><label for="dc-res">Hasil pemeriksaan</label><select id="dc-res"><option>Layak</option><option>Layak dengan catatan</option><option>Perlu tinjauan</option></select></div>${c.field({ id: "dc-note", label: "Catatan", type: "textarea", rows: 2 })}
        ${b.digital.lastCheck ? `<p class="small muted">Pemeriksaan terakhir: ${u.fmtDateTime(b.digital.lastCheck.at)} oleh ${u.esc(b.digital.lastCheck.by)} — ${u.esc(b.digital.lastCheck.result)}</p>` : ""}`,
      actions: [
        { label: "Batal", variant: "secondary" },
        {
          label: "Simpan Hasil",
          handler: (ctrl) => {
            const checks = items.map((x, i) => ({
              label: x,
              ok: !!ctrl.el.querySelector(`[name=dc][value="${i}"]:checked`),
            }));
            const res = ctrl.el.querySelector("#dc-res").value;
            if (res === "Layak" && checks.some((x) => !x.ok)) {
              ui.toast(
                "Hasil “Layak” memerlukan seluruh butir checklist terpenuhi.",
                "error",
              );
              return false;
            }
            ui.result(
              svc.inspectDigital(
                b.id,
                checks,
                res,
                ctrl.el.querySelector("#dc-note").value,
              ),
            );
            after();
          },
        },
      ],
    });
  }
  function detail(b, after) {
    const di = svc.digitalInfo(b.id),
      pi = svc.physInfo(b.id);
    const cs = svc.copiesOf(b.id);
    const d = ui.drawer({
      title: "Detail Judul",
      body: `<div class="row" style="align-items:flex-start">${c.cover(b, "cover")}<div style="flex:1;min-width:0"><h3 style="margin:0 0 4px">${u.esc(b.title)}</h3><p class="muted small">${u.esc(b.author)} · ${u.esc(b.publisher)} · ${b.publishedYear}</p>${ui.status(b.publishStatus)} ${c.formatChips(b)}</div></div>
        <h3 style="margin-top:16px">Eksemplar fisik</h3>${b.formats.includes("physical") ? `<p class="small">${pi.total} eksemplar · ${pi.available} tersedia · ${pi.borrowed} dipinjam · ${pi.reserved} direservasi · ${pi.repair} perbaikan</p><ul class="list-plain">${cs.map((x) => `<li><div class="l-main"><code>${u.esc(x.id)}</code><div class="l-sub">${u.esc(svc.branch(x.branch).name)} · ${u.esc(x.shelf)}</div></div>${ui.status(x.status)}</li>`).join("")}</ul>` : '<p class="muted small">Tidak ada koleksi fisik.</p>'}
        <h3 style="margin-top:16px">Koleksi digital</h3>${di.enabled ? `<p class="small">${di.total} lisensi · ${di.active} aktif dipinjam · ${di.offers} dicadangkan antrean · ${di.available} tersedia · antrean ${di.queue}</p><p class="small muted">${u.esc(b.digital.format)} · ${b.digital.fileSizeMB} MB · ${b.digital.loanDays} hari</p>${b.digital.lastCheck ? `<p class="small">Pemeriksaan terakhir: ${u.esc(b.digital.lastCheck.result)} (${u.fmtShort(b.digital.lastCheck.at)})</p>` : '<p class="small muted">Belum pernah diperiksa.</p>'}` : '<p class="muted small">Tidak ada koleksi digital.</p>'}
        ${b.requiresApproval ? `<div class="alert alert-warning mt-2">${icon("alert", 18)}<div>Reservasi fisik memerlukan persetujuan petugas.</div></div>` : ""}`,
      actions: [
        {
          label: "Edit",
          variant: "secondary",
          handler: () => {
            openForm(b, after);
          },
        },
      ].concat(
        b.digital
          ? [
              {
                label: "Periksa Koleksi Digital",
                variant: "secondary",
                handler: () => {
                  digitalCheck(b, after);
                },
              },
            ]
          : [],
      ),
    });
  }

  L.pages.admin.catalog = {
    render() {
      const s = adm.state("catalog", { q: "", kat: "", jenis: "", pub: "" });
      return `<div>${adm.head("Katalog & Koleksi", "Data bibliografi judul. Status tiap eksemplar dikelola di Inventaris/Eksemplar.", `${ui.demoTag()} <button type="button" class="btn" id="addBook">${icon("plus", 18)} Tambah Judul</button>`)}
        <div class="toolbar">${adm.search("cq", "Cari judul, penulis, atau ISBN", s.q)}${adm.select("ckat", "Kategori", [["", "Semua kategori"]].concat(L.CATEGORIES), s.kat)}${adm.select(
          "cjenis",
          "Jenis koleksi",
          [
            ["", "Semua jenis"],
            ["physical", "Fisik"],
            ["digital", "Digital"],
            ["both", "Keduanya"],
          ],
          s.jenis,
        )}${adm.select("cpub", "Status publikasi", [["", "Semua status"]].concat(PUBS), s.pub)}</div>
        <p class="small muted" id="cCount" aria-live="polite"></p><div id="cTable"></div></div>`;
    },
    mount(el) {
      const s = adm.state("catalog");
      const tbl = el.querySelector("#cTable");
      function paint() {
        const list = L.store
          .get()
          .books.filter(
            (b) =>
              (!s.q || c.matchScore(b, s.q) > 0) &&
              (!s.kat || b.categories.includes(s.kat)) &&
              (!s.pub || b.publishStatus === s.pub) &&
              (!s.jenis ||
                (s.jenis === "both"
                  ? b.formats.length === 2
                  : b.formats.length === 1 && b.formats[0] === s.jenis)),
          );
        el.querySelector("#cCount").textContent =
          list.length + " judul ditampilkan";
        tbl.innerHTML = adm.table(
          [
            "Sampul & judul",
            "Kategori",
            "Tahun",
            "Jenis",
            "Eksemplar / lisensi",
            "Status publikasi",
            "Tindakan",
          ],
          list.map((b) => {
            const pi = svc.physInfo(b.id);
            return `<tr><td>${adm.bookCell(b)}</td><td>${b.categories.map((k) => L.catIconSvg(k, 15, 'class="cat-ico"') + u.esc(k)).join(", ")}</td><td>${b.publishedYear}</td><td>${c.formatChips(b)}</td><td>${b.formats.includes("physical") ? pi.total + " eksemplar" : ""}${b.formats.length > 1 ? "<br>" : ""}${b.digital ? b.digital.totalLicenses + " lisensi" : ""}</td><td>${ui.status(b.publishStatus)}</td>
            <td><div class="actions"><button type="button" class="btn btn-sm btn-secondary" data-detail="${b.id}">Detail</button><button type="button" class="btn btn-sm btn-secondary" data-edit="${b.id}">Edit</button><button type="button" class="btn btn-sm btn-ghost" data-toggle="${b.id}">${b.publishStatus === "aktif" ? "Sembunyikan" : "Aktifkan"}</button></div></td></tr>`;
          }),
          "Tidak ada judul yang cocok dengan pencarian atau filter.",
        );
      }
      paint();
      const after = () => {
        L.router.refresh();
      };
      el.querySelector("#cq").addEventListener(
        "input",
        u.debounce((e) => {
          s.q = e.target.value.trim();
          paint();
        }, 150),
      );
      [
        ["ckat", "kat"],
        ["cjenis", "jenis"],
        ["cpub", "pub"],
      ].forEach(([id, k]) =>
        el.querySelector("#" + id).addEventListener("change", (e) => {
          s[k] = e.target.value;
          paint();
        }),
      );
      el.querySelector("#addBook").addEventListener("click", () =>
        openForm(null, after),
      );
      tbl.addEventListener("click", (e) => {
        const g = (a) => {
          const x = e.target.closest("[" + a + "]");
          return x ? x.getAttribute(a) : null;
        };
        let id;
        if ((id = g("data-detail"))) detail(svc.book(id), after);
        else if ((id = g("data-edit"))) openForm(svc.book(id), after);
        else if ((id = g("data-toggle"))) {
          const b = svc.book(id);
          const to = b.publishStatus === "aktif" ? "disembunyikan" : "aktif";
          ui.confirm({
            title:
              to === "aktif"
                ? "Aktifkan judul di katalog?"
                : "Sembunyikan judul dari katalog?",
            message:
              to === "aktif"
                ? `“${u.esc(b.title)}” akan tampil di katalog anggota.`
                : `“${u.esc(b.title)}” tidak akan tampil di katalog anggota. Pinjaman/reservasi yang sedang berjalan tidak terpengaruh.`,
            confirmLabel: to === "aktif" ? "Aktifkan" : "Sembunyikan",
            onConfirm: () => {
              ui.result(svc.setPublishStatus(id, to));
              paint();
            },
          });
        }
      });
    },
  };
})(window.LAIBO);
