/* Komponen antarmuka bersama: modal, drawer, konfirmasi, toast, badge status */
(function (L) {
  const u = L.u,
    icon = L.icon;
  const ui = (L.ui = {});

  /* ---------- Badge ---------- */
  const TONE = {
    /* transaksi / reservasi */
    Aktif: "success",
    "Menunggu Persetujuan": "warning",
    "Siap Diambil": "info",
    "Sedang Dipinjam": "info",
    Terlambat: "danger",
    Selesai: "neutral",
    Dibatalkan: "neutral",
    "Melewati Batas Pengambilan": "danger",
    /* antrean */
    Menunggu: "warning",
    Tersedia: "success",
    Kedaluwarsa: "neutral",
    /* eksemplar */
    "Baru/Diterima": "info",
    "Menunggu pemeriksaan": "warning",
    Direservasi: "info",
    "Sedang dipinjam": "info",
    "Terlambat dikembalikan": "danger",
    "Dalam perbaikan": "warning",
    "Rusak/tidak layak": "danger",
    Hilang: "danger",
    "Tidak untuk dipinjamkan": "neutral",
    /* publikasi */
    aktif: "success",
    disembunyikan: "neutral",
    "perlu-tinjauan": "warning",
    /* anggota */
    ditangguhkan: "warning",
    nonaktif: "neutral",
    /* tiket */
    Baru: "info",
    Diproses: "warning",
    "Menunggu Balasan": "neutral",
    Dibalas: "success",
  };
  const LABEL = {
    aktif: "Aktif",
    disembunyikan: "Disembunyikan",
    "perlu-tinjauan": "Perlu Tinjauan",
    ditangguhkan: "Ditangguhkan",
    nonaktif: "Nonaktif",
  };
  ui.badge = (text, tone = "neutral", cls = "") =>
    `<span class="badge badge-${tone} ${cls}">${u.esc(text)}</span>`;
  ui.status = (s, extra = "") =>
    `<span class="badge badge-${TONE[s] || "neutral"} ${extra}">${u.esc(LABEL[s] || s)}</span>`;
  ui.demoTag = () =>
    ""; /* label "Data Demo" dihapus dari antarmuka; keterangan simulasi hanya muncul di konteks yang relevan */
  ui.demoNote = (text) =>
    `<p class="demo-note">${icon("info", 14)}<span>${text}</span></p>`;

  /* ---------- Gerak: utilitas kecil ---------- */
  /* Putar animasi sekali lewat kelas (mis. 'icon-swap', 'is-pop'); kelas dilepas saat selesai agar bisa diputar ulang. */
  ui.pulse = function (el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    const end = () => {
      el.classList.remove(cls);
      el.removeEventListener("animationend", end);
    };
    el.addEventListener("animationend", end);
  };
  /* Keluar halus: beri kelas `is-leaving`, lalu hapus (atau sembunyikan) setelah animasi. Tidak menghalangi klik saat keluar. */
  ui.leave = function (el, opts) {
    if (!el || el.dataset.leaving) return;
    opts = opts || {};
    el.dataset.leaving = "1";
    el.classList.add("is-leaving");
    setTimeout(() => {
      delete el.dataset.leaving;
      if (!el.classList.contains("is-leaving")) return; // dibuka kembali saat keluar
      el.classList.remove("is-leaving");
      if (opts.hide) el.classList.add("hidden");
      else el.remove();
    }, opts.ms || 160);
  };
  ui.enter = function (el) {
    if (!el) return;
    delete el.dataset.leaving;
    el.classList.remove("is-leaving", "hidden");
  };

  /* ---------- Toast ---------- */
  ui.toast = function (msg, type = "info", ms = 4200) {
    let reg = document.querySelector(".toast-region");
    if (!reg) {
      reg = document.createElement("div");
      reg.className = "toast-region";
      reg.setAttribute("role", "status");
      reg.setAttribute("aria-live", "polite");
      document.body.appendChild(reg);
    }
    const t = document.createElement("div");
    t.className = "toast " + (type === "info" ? "" : type);
    t.innerHTML =
      icon(
        type === "error"
          ? "alert"
          : type === "success"
            ? "check"
            : type === "warning"
              ? "alert"
              : "info",
        18,
      ) +
      "<span>" +
      u.esc(msg) +
      "</span>";
    reg.appendChild(t);
    setTimeout(() => ui.leave(t, { ms: 220 }), ms);
  };
  ui.result = (r) =>
    ui.toast(r.msg, r.ok ? "success" : "error", r.ok ? 4200 : 6000);

  /* ---------- Overlay (modal & drawer) ---------- */
  const stack = [];
  const FOCUSABLE =
    'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  const lockScroll = () => {
    document.body.style.overflow = stack.length ? "hidden" : "";
  };
  document.addEventListener("keydown", (e) => {
    if (!stack.length) return;
    const top = stack[stack.length - 1];
    if (e.key === "Escape" && !top.persistent) {
      e.stopPropagation();
      top.close();
    }
    if (e.key === "Tab") {
      const f = u
        .$$(FOCUSABLE, top.panel)
        .filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0],
        last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!top.panel.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  function buildOverlay(kind, opts) {
    const prev = document.activeElement;
    const id = u.uid("ov");
    const back = document.createElement("div");
    back.className = kind === "drawer" ? "drawer-backdrop" : "modal-backdrop";
    const panel = document.createElement("div");
    panel.className =
      kind === "drawer" ? "drawer" : "modal " + (opts.size || "");
    panel.setAttribute("role", opts.alert ? "alertdialog" : "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", id + "-t");
    const head = kind === "drawer" ? "drawer-head" : "modal-head",
      bodyC = kind === "drawer" ? "drawer-body" : "modal-body",
      foot = kind === "drawer" ? "drawer-foot" : "modal-foot";
    panel.innerHTML = `<div class="${head}"><h2 id="${id}-t">${u.esc(opts.title)}</h2>${opts.persistent ? "" : `<button type="button" class="icon-btn" data-ov-close aria-label="Tutup">${icon("x")}</button>`}</div><div class="${bodyC}"></div><div class="${foot}"></div>`;
    const bodyEl = panel.querySelector("." + bodyC),
      footEl = panel.querySelector("." + foot);
    if (typeof opts.body === "string") bodyEl.innerHTML = opts.body;
    else if (opts.body) bodyEl.appendChild(opts.body);

    const ctrl = {
      el: panel,
      body: bodyEl,
      foot: footEl,
      panel,
      persistent: !!opts.persistent,
      closed: false,
    };
    ctrl.close = function (restore = true, instant = false) {
      if (ctrl.closed) return;
      ctrl.closed = true;
      const i = stack.indexOf(ctrl);
      if (i >= 0) stack.splice(i, 1);
      /* logika selesai seketika; hanya pelepasan elemen yang menunggu animasi keluar */
      if (instant) {
        back.remove();
        if (kind === "drawer") panel.remove();
      } else {
        back.classList.add("is-closing");
        panel.classList.add("is-closing");
        setTimeout(
          () => {
            back.remove();
            if (kind === "drawer") panel.remove();
          },
          kind === "drawer" ? 260 : 200,
        );
      }
      lockScroll();
      if (opts.onClose) opts.onClose();
      if (restore && prev && document.contains(prev)) {
        try {
          prev.focus();
        } catch (e) {
          /* abaikan */
        }
      }
    };
    ctrl.setActions = function (actions) {
      footEl.innerHTML = "";
      (actions || []).forEach((a) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className =
          "btn " +
          ({
            primary: "",
            secondary: "btn-secondary",
            danger: "btn-danger",
            ghost: "btn-ghost",
            "danger-outline": "btn-danger-outline",
          }[a.variant || "primary"] || "");
        b.innerHTML = a.label;
        if (a.id) b.id = a.id;
        if (a.disabled) b.disabled = true;
        b.addEventListener("click", () => {
          const r = a.handler ? a.handler(ctrl, b) : undefined;
          if (r !== false && !a.keepOpen) ctrl.close();
        });
        footEl.appendChild(b);
      });
    };
    ctrl.setActions(opts.actions);
    panel.addEventListener("click", (e) => {
      if (e.target.closest("[data-ov-close]")) ctrl.close();
    });
    if (kind === "modal") {
      back.appendChild(panel);
      back.addEventListener("mousedown", (e) => {
        if (e.target === back && !opts.persistent) ctrl.close();
      });
      document.body.appendChild(back);
    } else {
      back.addEventListener("mousedown", () => {
        if (!opts.persistent) ctrl.close();
      });
      document.body.appendChild(back);
      document.body.appendChild(panel);
    }
    stack.push(ctrl);
    lockScroll();
    if (opts.onMount) opts.onMount(ctrl);
    const target =
      panel.querySelector("[data-autofocus]") || panel.querySelector(FOCUSABLE);
    setTimeout(() => {
      if (target) target.focus();
    }, 30);
    return ctrl;
  }
  ui.modal = (opts) => buildOverlay("modal", opts);
  ui.drawer = (opts) => buildOverlay("drawer", opts);
  ui.closeAll = () => {
    while (stack.length) stack[stack.length - 1].close(false, true);
  };
  ui.hasOverlay = () => stack.length > 0;

  /* Konfirmasi: modal dengan Batal & Lanjut */
  ui.confirm = function (o) {
    return ui.modal({
      title: o.title,
      size: o.size || "sm",
      alert: true,
      body: `<p>${o.message || ""}</p>${o.note ? `<p class="small muted">${o.note}</p>` : ""}${o.fields || ""}`,
      onMount: o.onMount,
      actions: [
        {
          label: o.cancelLabel || "Batal",
          variant: "secondary",
          handler: o.onCancel,
        },
        {
          label: o.confirmLabel || "Lanjutkan",
          variant: o.danger ? "danger" : "primary",
          handler: (c, b) => o.onConfirm && o.onConfirm(c, b),
        },
      ],
    });
  };

  /* Panel info kecil */
  ui.simBox = (text) =>
    `<div class="alert alert-info" role="note">${icon("info", 18)}<div>${text}</div></div>`;
})(window.LAIBO);
