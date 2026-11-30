/* Pengaturan pengelola (kebijakan) & Manajemen Staf (khusus Administrator) */
(function (L) {
  const u = L.u,
    icon = L.icon,
    c = L.c,
    svc = L.svc,
    ui = L.ui,
    adm = L.adm;

  L.pages.admin.settings = {
    render() {
      const p = svc.policy();
      const isAdmin = svc.isAdmin();
      const th = L.store.prefs().theme;
      const num = (id, label, val, hint) =>
        c
          .field({
            id,
            label,
            type: "number",
            value: val,
            min: 0,
            max: 365,
            hint,
            cls: "",
          })
          .replace("<input", isAdmin ? "<input" : "<input disabled");
      return `<div>${adm.head("Pengaturan", "Kebijakan sirkulasi, tampilan, dan data.", ui.demoTag())}
        <section class="card" style="margin-bottom:16px"><div class="panel-head"><h2>Kebijakan Sirkulasi</h2><span class="badge badge-warning no-dot">Kebijakan Peminjaman</span></div>
          ${isAdmin ? "" : `<div class="alert alert-info readonly-banner">${icon("lock", 18)}<div>Hanya Administrator yang dapat mengubah kebijakan sistem. Anda melihat nilai saat ini dalam mode baca.</div></div>`}
          <p class="small muted">Nilai ini menjadi acuan untuk peminjaman, perpanjangan, dan denda.</p>
          <form id="polForm" novalidate><div class="form-grid cols-2">${num("p-maxDigital", "Maks. pinjaman digital aktif per anggota", p.maxDigital)}${num("p-maxPhysical", "Maks. reservasi + pinjaman fisik aktif", p.maxPhysical)}${num("p-physicalLoanDays", "Masa pinjam buku fisik (hari)", p.physicalLoanDays)}${num("p-renewalMax", "Maks. perpanjangan (kali)", p.renewalMax)}${num("p-pickupDays", "Batas pengambilan reservasi (hari)", p.pickupDays)}${num("p-queueOfferDays", "Batas konfirmasi giliran antrean (hari)", p.queueOfferDays)}${num("p-finePerDay", "Denda per hari (Rp)", p.finePerDay, "Pembayaran denda dilakukan langsung di perpustakaan.")}</div>
          ${isAdmin ? '<button type="submit" class="btn">Simpan Kebijakan</button>' : ""}</form></section>
        <section class="card" style="margin-bottom:16px"><h2>Tampilan</h2><div class="segmented" role="group" aria-label="Tema">${[
          ["light", "Terang"],
          ["dark", "Gelap"],
          ["system", "Ikuti Sistem"],
        ]
          .map(
            (t) =>
              `<button type="button" data-theme="${t[0]}" aria-pressed="${th === t[0]}">${t[1]}</button>`,
          )
          .join("")}</div></section>
        <section class="card"><h2>Data Aplikasi</h2><p class="small muted">Data tersimpan di browser ini. Setel ulang mengembalikan ke data awal (anggota, koleksi, transaksi, tiket).</p><button type="button" class="btn btn-danger-outline" id="reset">${icon("refresh", 16)} Setel Ulang Data</button></section></div>`;
    },
    mount(el) {
      el.querySelectorAll("[data-theme]").forEach((b) =>
        b.addEventListener("click", () => {
          L.theme.set(b.dataset.theme);
          el.querySelectorAll("[data-theme]").forEach((x) =>
            x.setAttribute("aria-pressed", String(x === b)),
          );
          document.querySelectorAll("[data-theme-toggle]").forEach((t) => {
            t.innerHTML = icon(L.theme.resolved() === "dark" ? "sun" : "moon");
          });
        }),
      );
      const f = el.querySelector("#polForm");
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const p = {};
        [
          "maxDigital",
          "maxPhysical",
          "physicalLoanDays",
          "renewalMax",
          "pickupDays",
          "queueOfferDays",
          "finePerDay",
        ].forEach((k) => {
          p[k] = f.querySelector("#p-" + k).value;
        });
        ui.confirm({
          title: "Simpan perubahan kebijakan?",
          message:
            "Nilai baru berlaku untuk transaksi berikutnya (bukan transaksi yang sudah berjalan).",
          confirmLabel: "Simpan",
          onConfirm: () => {
            ui.result(svc.savePolicy(p));
          },
        });
      });
      el.querySelector("#reset").addEventListener("click", () =>
        ui.confirm({
          title: "Setel ulang data?",
          message:
            "Semua perubahan akan hilang dan data kembali ke kondisi awal.",
          confirmLabel: "Setel Ulang",
          danger: true,
          onConfirm: () => {
            L.store.reset();
            ui.toast("Data disetel ulang.", "success");
            L.router.refresh();
          },
        }),
      );
    },
  };

  /* ---------- Manajemen Staf ---------- */
  const PERM = [
    ["Melihat katalog dan inventaris", "Ya", "Ya"],
    ["Mengubah data koleksi", "Ya, sesuai kewenangan", "Ya"],
    ["Memproses sirkulasi", "Ya", "Ya"],
    ["Menangani tiket bantuan", "Ya", "Ya"],
    ["Mengajukan peninjauan akun", "Ya", "Ya"],
    ["Menangguhkan akun", "Tidak/terbatas", "Ya"],
    ["Mengelola akun staf", "Tidak", "Ya"],
    ["Mengubah kebijakan sistem", "Tidak", "Ya"],
  ];
  const permCls = (v) =>
    v === "Ya" ? "perm-yes" : v === "Tidak" ? "perm-no" : "perm-part";
  L.pages.admin.staff = {
    render() {
      const s = L.store.get();
      const me = svc.staff();
      return `<div>${adm.head("Manajemen Staf", "Akun staf dan hak akses. Hanya terlihat oleh Administrator.", `${ui.demoTag()}<button type="button" class="btn" id="addStaff">${icon("plus", 18)} Tambah Staf</button>`)}
        <div class="stat-grid" style="grid-template-columns:repeat(3,1fr)"><div class="stat"><div class="s-top"><span>Total staf</span></div><div class="s-num">${s.staff.length}</div></div><div class="stat"><div class="s-top"><span>Administrator</span></div><div class="s-num">${s.staff.filter((x) => x.role === "Administrator").length}</div></div><div class="stat"><div class="s-top"><span>Petugas aktif</span></div><div class="s-num">${s.staff.filter((x) => x.role === "Petugas" && x.status === "aktif").length}</div></div></div>
        ${adm.table(
          [
            "Nama",
            "ID staf",
            "Peran",
            "Status akun",
            "Terakhir aktif",
            "Tindakan",
          ],
          s.staff.map(
            (x) =>
              `<tr><td><div class="row">${c.avatar(x.name, "sm")}<strong>${u.esc(x.name)}</strong>${x.id === me.id ? " " + ui.badge("Anda", "info", "no-dot") : ""}</div></td><td>${x.id}</td><td>${ui.badge(x.role, x.role === "Administrator" ? "info" : "neutral", "no-dot")}</td><td>${ui.status(x.status)}</td><td>${x.lastActive ? u.relTime(x.lastActive) : "—"}</td><td><div class="actions"><button type="button" class="btn btn-sm btn-secondary" data-role="${x.id}" ${x.id === me.id ? "disabled" : ""}>Ubah Peran</button><button type="button" class="btn btn-sm ${x.status === "aktif" ? "btn-danger-outline" : ""}" data-tog="${x.id}" ${x.id === me.id ? "disabled" : ""}>${x.status === "aktif" ? "Nonaktifkan" : "Aktifkan"}</button></div></td></tr>`,
          ),
        )}
        <h2 class="mt-3">Hak Akses</h2><div class="table-wrap"><table class="data-table perm-table" style="min-width:520px"><thead><tr><th scope="col">Aksi</th><th scope="col">Petugas</th><th scope="col">Administrator</th></tr></thead><tbody>${PERM.map((r) => `<tr><td>${r[0]}</td><td class="${permCls(r[1])}">${r[1]}</td><td class="${permCls(r[2])}">${r[2]}</td></tr>`).join("")}</tbody></table></div>
        </div>`;
    },
    mount(el) {
      const after = () => L.router.refresh();
      el.querySelector("#addStaff").addEventListener("click", () =>
        ui.modal({
          title: "Tambah Staf",
          size: "sm",
          body: `${c.field({ id: "sn", label: "Nama staf", required: true })}${c.field({ id: "sr", label: "Peran", type: "select", options: ["Petugas", "Administrator"] })}${ui.simBox("Tidak ada kata sandi atau undangan yang dibuat; hanya baris data.")}`,
          actions: [
            { label: "Batal", variant: "secondary" },
            {
              label: "Tambah",
              handler: (ctrl) => {
                const r = svc.addStaff(
                  ctrl.el.querySelector("#sn").value,
                  ctrl.el.querySelector("#sr").value,
                );
                if (!r.ok) {
                  c.setError(ctrl.el, "sn", r.msg);
                  return false;
                }
                ui.result(r);
                after();
              },
            },
          ],
        }),
      );
      el.addEventListener("click", (e) => {
        const rl = e.target.closest("[data-role]"),
          tg = e.target.closest("[data-tog]");
        if (rl) {
          const x = L.store.get().staff.find((y) => y.id === rl.dataset.role);
          const to = x.role === "Petugas" ? "Administrator" : "Petugas";
          ui.confirm({
            title: "Ubah peran?",
            message: `${u.esc(x.name)} akan menjadi <strong>${to}</strong>${to === "Administrator" ? " dan dapat menangguhkan akun, mengelola staf, serta mengubah kebijakan." : " dan kehilangan izin administratif."}`,
            confirmLabel: "Ubah Peran",
            onConfirm: () => {
              ui.result(svc.updateStaff(x.id, { role: to }));
              after();
            },
          });
        }
        if (tg) {
          const x = L.store.get().staff.find((y) => y.id === tg.dataset.tog);
          const to = x.status === "aktif" ? "nonaktif" : "aktif";
          ui.confirm({
            title:
              to === "nonaktif"
                ? "Nonaktifkan akun staf?"
                : "Aktifkan akun staf?",
            message: `${u.esc(x.name)} (${x.id}) akan ${to === "nonaktif" ? "kehilangan akses ke area pengelola" : "dapat mengakses area pengelola kembali"}.`,
            confirmLabel: to === "nonaktif" ? "Nonaktifkan" : "Aktifkan",
            danger: to === "nonaktif",
            onConfirm: () => {
              ui.result(svc.updateStaff(x.id, { status: to }));
              after();
            },
          });
        }
      });
    },
  };
})(window.LAIBO);
