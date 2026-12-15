/* Manajemen anggota & detail (penangguhan hanya Administrator; Petugas mengajukan peninjauan) */
(function (L) {
  const u = L.u,
    icon = L.icon,
    c = L.c,
    svc = L.svc,
    ui = L.ui,
    adm = L.adm;
  const ACT = {
    suspend: "Penangguhan sementara",
    deactivate: "Penonaktifan",
    review: "Pengajuan peninjauan",
    reactivate: "Pengaktifan kembali",
  };

  L.pages.admin.members = {
    render() {
      const s = adm.state("members", { q: "", st: "" });
      return `<div>${adm.head("Anggota", "Email ditampilkan tersamar pada daftar. Buka detail untuk riwayat dan tindakan akun.", ui.demoTag())}
        <div class="toolbar">${adm.search("mq", "Cari nama atau ID anggota", s.q)}${adm.select(
          "mst",
          "Status akun",
          [
            ["", "Semua status"],
            ["aktif", "Aktif"],
            ["ditangguhkan", "Ditangguhkan"],
            ["nonaktif", "Nonaktif"],
          ],
          s.st,
        )}</div>
        <p class="small muted" id="mCount" aria-live="polite"></p><div id="mTable"></div></div>`;
    },
    mount(el) {
      const s = adm.state("members");
      const tbl = el.querySelector("#mTable");
      function paint() {
        const q = u.norm(s.q);
        const list = L.store
          .get()
          .members.filter(
            (m) =>
              (!s.st || m.status === s.st) &&
              (!q || u.norm(m.id + " " + m.name).includes(q)),
          );
        el.querySelector("#mCount").textContent =
          list.length + " anggota ditampilkan";
        tbl.innerHTML = adm.table(
          [
            "Nama & ID",
            "Email",
            "Bergabung",
            "Status akun",
            "Pinjaman aktif",
            "Tunggakan/denda",
            "Tindakan",
          ],
          list.map((m) => {
            const sm = svc.memberSummary(m.id);
            return `<tr><td><div class="row">${c.avatar(m.name, "sm")}<div><strong>${u.esc(m.name)}</strong><div class="label-sm">${m.id}</div></div></div></td><td>${u.esc(m.emailMasked ? m.email : u.maskEmail(m.email))}</td><td>${u.fmtShort(m.joinedAt)}</td><td>${ui.status(m.status)}</td><td class="num">${sm.digital + sm.borrowed + sm.reservations}</td><td class="num">${sm.fines ? u.rupiah(sm.fines) : "—"}</td><td><a class="btn btn-sm btn-secondary" href="#/admin/anggota/${encodeURIComponent(m.id)}">Lihat Detail</a></td></tr>`;
          }),
          "Tidak ada anggota yang cocok.",
        );
      }
      paint();
      el.querySelector("#mq").addEventListener(
        "input",
        u.debounce((e) => {
          s.q = e.target.value.trim();
          paint();
        }, 150),
      );
      el.querySelector("#mst").addEventListener("change", (e) => {
        s.st = e.target.value;
        paint();
      });
    },
  };

  function suspendModal(m, after) {
    ui.modal({
      title: "Tangguhkan / Nonaktifkan Akun",
      size: "md",
      body: `<p>Akun: <strong>${u.esc(m.name)}</strong> (${m.id})</p>
        <fieldset style="border:0;padding:0;margin:0 0 10px"><legend class="lbl" style="font-weight:700;margin-bottom:4px">Jenis tindakan</legend>
          <label class="check"><input type="radio" name="stype" value="suspend" checked><span><strong>Penangguhan sementara</strong><span class="sub">Anggota tidak dapat meminjam atau mereservasi selama masa tinjau, lalu dapat diaktifkan kembali.</span></span></label>
          <label class="check"><input type="radio" name="stype" value="deactivate"><span><strong>Penonaktifan permanen</strong><span class="sub">Akun dinonaktifkan. Hanya untuk kasus berat dan sesuai kebijakan tertulis, bukan karena keterlambatan kecil.</span></span></label></fieldset>
        <div class="field" id="dayWrap"><label for="sdays">Masa tinjau (hari)</label><select id="sdays">${[7, 14, 30, 60].map((d) => `<option value="${d}"${d === 14 ? " selected" : ""}>${d} hari</option>`).join("")}</select></div>
        ${c.field({ id: "sreason", label: "Alasan (wajib, minimal 10 karakter)", type: "textarea", rows: 3, required: true })}
        <div class="alert alert-warning">${icon("alert", 18)}<div><strong>Dampak:</strong> anggota tidak dapat meminjam/mereservasi, menerima notifikasi alasan, dan dapat mengajukan keberatan lewat Pusat Bantuan. Tindakan, alasan, durasi, dan petugas tercatat di log.</div></div>`,
      onMount: (ctrl) => {
        const w = ctrl.el.querySelector("#dayWrap");
        ctrl.el.querySelectorAll("[name=stype]").forEach((r) =>
          r.addEventListener("change", () => {
            w.classList.toggle("hidden", r.value === "deactivate" && r.checked);
          }),
        );
      },
      actions: [
        { label: "Batal", variant: "secondary" },
        {
          label: "Konfirmasi Tindakan",
          variant: "danger",
          handler: (ctrl) => {
            const type = ctrl.el.querySelector("[name=stype]:checked").value;
            const r = svc.suspendMember(m.id, {
              type,
              days: Number(ctrl.el.querySelector("#sdays").value),
              reason: ctrl.el.querySelector("#sreason").value,
            });
            if (!r.ok) {
              c.setError(ctrl.el, "sreason", r.msg);
              return false;
            }
            ui.result(r);
            after();
          },
        },
      ],
    });
  }
  function reviewModal(m, after) {
    ui.modal({
      title: "Ajukan Peninjauan Akun",
      size: "sm",
      body: `<p>Petugas tidak dapat menangguhkan akun; pengajuan akan ditinjau Administrator.</p>${c.field({ id: "rvn", label: "Catatan peninjauan (wajib)", type: "textarea", rows: 3, required: true })}`,
      actions: [
        { label: "Batal", variant: "secondary" },
        {
          label: "Ajukan Peninjauan",
          handler: (ctrl) => {
            const r = svc.requestReview(
              m.id,
              ctrl.el.querySelector("#rvn").value,
            );
            if (!r.ok) {
              c.setError(ctrl.el, "rvn", r.msg);
              return false;
            }
            ui.result(r);
            after();
          },
        },
      ],
    });
  }

  L.pages.admin.memberDetail = {
    render(ctx) {
      const m = svc.member(ctx.params.id);
      if (!m)
        return `<div>${c.empty({ icon: "users", title: "Anggota tidak ditemukan", text: "ID anggota tidak ada dalam data.", action: '<a class="btn" href="#/admin/anggota">Kembali ke Daftar</a>' })}</div>`;
      const isAdmin = svc.isAdmin();
      const sm = svc.memberSummary(m.id);
      const tx = svc
        .memberTx(m.id)
        .slice()
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      const tks = L.store.get().tickets.filter((t) => t.memberId === m.id);
      return `<div><a href="#/admin/anggota" class="small row" style="gap:4px;margin-bottom:8px">${icon("arrow-left", 16)} Daftar anggota</a>
        ${adm.head(m.name, `ID ${m.id} · ${u.esc(m.emailMasked ? m.email : u.maskEmail(m.email))} · bergabung ${u.fmtShort(m.joinedAt)}`, `${ui.status(m.status)} ${ui.demoTag()}`)}
        <div class="row wrap" style="margin-bottom:16px">
          ${m.status === "aktif" ? (isAdmin ? `<button type="button" class="btn btn-danger" id="susp">${icon("ban", 16)} Tangguhkan / Nonaktifkan</button>` : `<button type="button" class="btn btn-secondary" id="susp-disabled" aria-disabled="true" title="Hanya Administrator">${icon("ban", 16)} Tangguhkan (hanya Administrator)</button>`) : isAdmin ? `<button type="button" class="btn" id="react">Aktifkan Kembali</button>` : ""}
          <button type="button" class="btn btn-secondary" id="review">${icon("clipboard", 16)} Ajukan Peninjauan</button>
          ${m.fineDue ? `<button type="button" class="btn btn-secondary" id="settle">Tandai Denda Selesai</button>` : ""}</div>
        <div class="stat-grid"><div class="stat"><div class="s-top"><span>Digital aktif</span></div><div class="s-num">${sm.digital}</div></div><div class="stat"><div class="s-top"><span>Fisik dipinjam</span></div><div class="s-num">${sm.borrowed}</div></div><div class="stat"><div class="s-top"><span>Reservasi</span></div><div class="s-num">${sm.reservations}</div></div><div class="stat ${sm.fines ? "alert-stat" : ""}"><div class="s-top"><span>Denda</span></div><div class="s-num" style="font-size:22px">${sm.fines ? u.rupiah(sm.fines) : "—"}</div></div></div>
        <div class="two-col">
          <section class="card"><h2 class="card-title">Pinjaman aktif</h2>${(() => {
            const a = tx.filter((t) =>
              [
                "Aktif",
                "Sedang Dipinjam",
                "Terlambat",
                "Siap Diambil",
                "Menunggu Persetujuan",
              ].includes(t.status),
            );
            return a.length
              ? `<ul class="list-plain">${a.map((t) => `<li><div class="l-main"><strong>${u.esc(svc.title(t.bookId))}</strong><div class="l-sub">${t.kind === "digital" ? "Digital" : "Fisik"} · ${t.dueAt ? "tenggat " + u.fmtShort(t.dueAt) : t.pickupDeadline ? "ambil sebelum " + u.fmtShort(t.pickupDeadline) : "menunggu"}</div></div>${ui.status(t.status)}</li>`).join("")}</ul>`
              : '<p class="muted">Tidak ada pinjaman aktif.</p>';
          })()}</section>
          <section class="card"><h2 class="card-title">Jejak tindakan akun</h2>${m.actions.length ? `<div class="timeline">${m.actions.map((a) => `<div><strong>${ACT[a.type] || a.type}</strong> · ${u.fmtShort(a.startAt)}<div class="small">${u.esc(a.reason)}</div><div class="label-sm">Oleh ${u.esc(a.actor)}${a.durationDays ? " · masa tinjau " + a.durationDays + " hari" : ""} · tindak lanjut: ${u.esc(a.followUp)}${a.appeal ? "<br>" + u.esc(a.appeal) : ""}</div></div>`).join("")}</div>` : '<p class="muted">Belum ada tindakan akun.</p>'}</section>
          <section class="card"><h2 class="card-title">Riwayat transaksi</h2>${adm.table(
            ["Buku", "Jenis", "Tanggal", "Status"],
            tx
              .slice(0, 10)
              .map(
                (t) =>
                  `<tr><td>${u.esc(svc.title(t.bookId))}</td><td>${t.kind === "digital" ? "Digital" : "Fisik"}</td><td>${u.fmtShort(t.startAt || t.createdAt)}</td><td>${ui.status(t.status)}</td></tr>`,
              ),
            "Belum ada transaksi.",
          )}</section>
          <section class="card"><h2 class="card-title">Catatan bantuan</h2>${tks.length ? `<ul class="list-plain">${tks.map((t) => `<li><div class="l-main"><strong>${u.esc(t.subject)}</strong><div class="l-sub">${t.id} · ${u.relTime(t.updatedAt)}</div></div>${ui.status(t.status)}</li>`).join("")}</ul><a class="link-more" href="#/admin/bantuan">Buka Pusat Bantuan</a>` : '<p class="muted">Tidak ada tiket.</p>'}</section>
        </div><p class="small muted mt-2">Hanya data yang diperlukan untuk layanan yang ditampilkan; email disamarkan.</p></div>`;
    },
    mount(el, ctx) {
      const m = svc.member(ctx.params.id);
      if (!m) return;
      const after = () => L.router.refresh();
      const on = (id, fn) => {
        const b = el.querySelector("#" + id);
        if (b) b.addEventListener("click", fn);
      };
      on("susp", () => suspendModal(m, after));
      on("susp-disabled", () =>
        ui.toast(
          "Hanya Administrator yang dapat menangguhkan akun. Gunakan “Ajukan Peninjauan”.",
          "warning",
        ),
      );
      on("review", () => reviewModal(m, after));
      on("react", () =>
        ui.confirm({
          title: "Aktifkan kembali akun?",
          message: `Akun ${u.esc(m.name)} akan aktif kembali dan anggota diberi tahu.`,
          confirmLabel: "Aktifkan Kembali",
          onConfirm: () => {
            const r = svc.reactivateMember(m.id);
            ui.result(r);
            after();
          },
        }),
      );
      on("settle", () =>
        ui.confirm({
          title: "Tandai denda selesai?",
          message: `Catatan denda ${u.rupiah(m.fineDue)} ditandai selesai.`,
          confirmLabel: "Tandai Selesai",
          onConfirm: () => {
            ui.result(svc.settleFine(m.id));
            after();
          },
        }),
      );
    },
  };
})(window.LAIBO);
