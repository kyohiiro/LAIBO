/* Splash, login anggota, registrasi, login pengelola */
(function (L) {
  const u = L.u,
    icon = L.icon,
    c = L.c;
  L.pages = L.pages || {};
  L.pages.user = L.pages.user || {};
  L.pages.admin = L.pages.admin || {};

  /* ---------- Splash ---------- */
  L.pages.user.splash = {
    render() {
      return `<section class="splash" id="splash" role="button" tabindex="0" aria-label="LAIBO. Ketuk untuk melanjutkan ke halaman masuk">
        <div><h1 class="logo-word" style="color:#fff">LAIBO</h1><p class="tagline">Your Library, Anywhere.</p><div class="loader" aria-hidden="true"><span></span></div>
        <p class="small" style="opacity:.8;margin:18px 0 0">Ketuk untuk melanjutkan</p></div></section>`;
    },
    mount(el) {
      sessionStorage.setItem("laibo.splash", "1");
      let done = false;
      const next = () => {
        if (done) return;
        done = true;
        L.router.go("/masuk");
      };
      const t = setTimeout(next, 1300); // transisi singkat; dapat dilewati kapan saja
      el.querySelector("#splash").addEventListener("click", () => {
        clearTimeout(t);
        next();
      });
      el.querySelector("#splash").addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          clearTimeout(t);
          next();
        }
      });
      L.pages.user.splash.unmount = () => {
        clearTimeout(t);
        done = true;
      };
    },
  };

  /* ---------- Kerangka halaman autentikasi ---------- */
  function authShell(inner, staff) {
    /* lapisan dekoratif (retro geometris) — murni hiasan, tidak interaktif */
    const art = `<div class="auth-art" aria-hidden="true"><span class="sh sh-dots"></span><span class="sh sh-blob"></span><span class="sh sh-sun"></span><span class="sh sh-ring"></span><span class="sh sh-checker"></span><span class="sh sh-lines"></span><span class="sh sh-pip"></span></div>`;
    return `<div class="auth"><aside class="auth-aside" aria-hidden="true">${art}<div class="auth-aside-copy"><h2 class="logo-word" style="color:#fff">LAIBO</h2><p class="auth-tagline">Your Library, Anywhere.</p>
      <p>Satu antarmuka untuk menemukan koleksi, meminjam buku digital, dan mereservasi buku fisik di perpustakaan.</p></div></aside>
      <div class="auth-main"><div class="auth-brand" aria-hidden="true">${art}<div class="auth-brand-copy"><span class="logo-word">LAIBO</span><span class="auth-tagline">Your Library, Anywhere.</span></div></div>
      <div class="auth-card ${staff ? "staff" : ""}">${inner}</div></div></div>`;
  }
  function pwToggle(id) {
    return `<button type="button" class="suffix-btn" data-pw-toggle="${id}" aria-label="Tampilkan kata sandi" aria-pressed="false">${icon("eye", 18)}</button>`;
  }
  function wirePw(el) {
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pw-toggle]");
      if (!b) return;
      const inp = el.querySelector("#" + b.dataset.pwToggle);
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      b.innerHTML = icon(show ? "eye-off" : "eye", 18);
      L.ui.pulse(b.firstElementChild, "icon-swap");
      b.setAttribute("aria-pressed", String(show));
      b.setAttribute(
        "aria-label",
        show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi",
      );
    });
  }
  const pwField = (id, label, hint, auto) =>
    `<div class="field" data-field="${id}"><label for="${id}">${label}</label><div class="input-group"><input id="${id}" name="${id}" type="password" autocomplete="${auto || "current-password"}" required aria-required="true">${pwToggle(id)}</div>${hint ? `<span class="hint">${hint}</span>` : ""}<span class="err" role="alert"></span></div>`;

  /* ---------- Login anggota ---------- */
  L.pages.user.login = {
    render() {
      return authShell(`
        <h1 class="logo-word" style="font-size:26px;margin:0">LAIBO</h1>
        <h2 style="margin:14px 0 4px;font-size:20px">Selamat datang kembali</h2>
        <p class="muted">Masuk untuk menjelajah koleksi, meminjam, dan mereservasi buku.</p>
        <form id="loginForm" novalidate>
          ${c.field({ id: "email", label: "Email", type: "email", required: true, autocomplete: "email", placeholder: "nama@gmail.com" })}
          ${pwField("password", "Kata sandi")}
          <button class="btn btn-lg btn-block" type="submit">Masuk</button>
        </form>
        <div class="auth-divider"><span>atau</span></div>
        <button type="button" class="btn btn-secondary btn-block" id="demoMember">${icon("user", 18)} Masuk sebagai Anggota</button>
        <p class="switch-link">Belum punya akun? <a href="#/daftar">Daftar</a></p>
        <p class="switch-link" style="margin-top:6px"><a href="#/pengelola/masuk">Masuk sebagai Pengelola</a></p>
      `);
    },
    mount(el) {
      wirePw(el);
      const form = el.querySelector("#loginForm");
      const enter = () => {
        L.store.setSession({ role: "member", id: L.svc.demoMemberId() });
        L.router.go("/beranda");
      };
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const em = form.email.value.trim(),
          pw = form.password.value;
        let bad = false;
        if (!em) {
          c.setError(el, "email", "Email wajib diisi.");
          bad = true;
        } else if (!u.validEmail(em)) {
          c.setError(
            el,
            "email",
            "Format email belum benar, contoh: nama@gmail.com.",
          );
          bad = true;
        } else c.setError(el, "email", "");
        if (!pw) {
          c.setError(el, "password", "Kata sandi wajib diisi.");
          bad = true;
        } else c.setError(el, "password", "");
        if (bad) {
          const f = el.querySelector(".has-error input");
          if (f) f.focus();
          return;
        }
        form.password.value = ""; // jangan menyimpan kata sandi
        enter();
      });
      el.querySelector("#demoMember").addEventListener("click", enter);
    },
  };

  /* ---------- Registrasi ---------- */
  const RULES = [
    ["len", "Minimal 8 karakter", (p) => p.length >= 8],
    ["up", "Mengandung huruf besar", (p) => /[A-Z]/.test(p)],
    ["low", "Mengandung huruf kecil", (p) => /[a-z]/.test(p)],
    ["num", "Mengandung angka", (p) => /\d/.test(p)],
    [
      "sp",
      "Mengandung karakter khusus (mis. ! @ #)",
      (p) => /[^A-Za-z0-9]/.test(p),
    ],
  ];
  L.pages.user.register = {
    render() {
      return authShell(`
        <a href="#/masuk" class="small row" style="gap:4px;margin-bottom:10px">${icon("arrow-left", 16)} Kembali ke Masuk</a>
        <h1 class="logo-word" style="font-size:26px;margin:0">LAIBO</h1>
        <h2 style="margin:14px 0 4px;font-size:20px">Buat akun anggota</h2>
        <form id="regForm" novalidate>
          ${c.field({ id: "name", label: "Nama lengkap", required: true, autocomplete: "name" })}
          ${c.field({ id: "email", label: "Alamat email", type: "email", required: true, autocomplete: "email" })}
          ${pwField("password", "Kata sandi", "", "new-password")}
          <div class="meter" aria-hidden="true" style="margin:-6px 0 6px"><span id="meterBar"></span></div>
          <p class="small" id="meterLabel" style="margin:0 0 4px" aria-live="polite">Kekuatan: —</p>
          <ul class="rules" id="rules" aria-label="Persyaratan kata sandi">${RULES.map((r) => `<li data-rule="${r[0]}"><span class="mark" aria-hidden="true">○</span><span>${r[1]}</span><span class="sr-only status"> belum terpenuhi</span></li>`).join("")}</ul>
          <div style="height:12px"></div>
          ${pwField("confirm", "Konfirmasi kata sandi", "", "new-password")}
          <div class="field" data-field="agree"><label class="check"><input type="checkbox" id="agree" required><span>Saya menyetujui <a href="#/ketentuan" target="_blank" rel="noopener">Syarat Layanan</a> dan <a href="#/privasi" target="_blank" rel="noopener">Kebijakan Privasi</a>.</span></label><span class="err" role="alert"></span></div>
          <button class="btn btn-lg btn-block" type="submit">Buat Akun</button>
        </form>
      `);
    },
    mount(el) {
      wirePw(el);
      const form = el.querySelector("#regForm"),
        pw = form.password;
      const evalPw = () => {
        const p = pw.value;
        let ok = 0;
        RULES.forEach((r) => {
          const li = el.querySelector(`[data-rule="${r[0]}"]`);
          const pass = r[2](p);
          if (pass) ok++;
          li.classList.toggle("ok", pass);
          li.querySelector(".mark").textContent = pass ? "✓" : "○";
          li.querySelector(".status").textContent = pass
            ? " terpenuhi"
            : " belum terpenuhi";
        });
        const bar = el.querySelector("#meterBar");
        const lvl = !p ? 0 : ok <= 2 ? 1 : ok === 3 ? 2 : ok === 4 ? 3 : 4;
        bar.style.width = lvl * 25 + "%";
        bar.style.background = [
          "",
          "var(--color-danger)",
          "var(--color-warning)",
          "var(--color-primary)",
          "var(--color-success)",
        ][lvl];
        el.querySelector("#meterLabel").textContent =
          "Kekuatan: " + ["—", "Lemah", "Sedang", "Kuat", "Sangat kuat"][lvl];
        return ok === RULES.length;
      };
      pw.addEventListener("input", evalPw);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        let bad = false;
        const name = form.name.value.trim(),
          em = form.email.value.trim();
        const set = (id, m) => {
          c.setError(el, id, m);
          if (m) bad = true;
        };
        set("name", name.length < 3 ? "Nama lengkap minimal 3 karakter." : "");
        set(
          "email",
          !em
            ? "Email wajib diisi."
            : !u.validEmail(em)
              ? "Format email belum benar."
              : "",
        );
        set(
          "password",
          evalPw() ? "" : "Kata sandi belum memenuhi semua persyaratan.",
        );
        set(
          "confirm",
          form.confirm.value !== pw.value || !form.confirm.value
            ? "Konfirmasi tidak sama dengan kata sandi."
            : "",
        );
        set(
          "agree",
          form.agree.checked
            ? ""
            : "Anda perlu menyetujui syarat layanan dan kebijakan privasi.",
        );
        if (bad) {
          const f = el.querySelector(".has-error input");
          if (f) f.focus();
          return;
        }
        pw.value = "";
        form.confirm.value = "";
        const m = L.svc.register(name, em);
        L.ui.modal({
          title: "Akun berhasil dibuat",
          size: "sm",
          persistent: true,
          body: `<p>Selamat datang, <strong>${u.esc(m.name)}</strong>! ID anggota Anda: <strong>${u.esc(m.id)}</strong>.</p>`,
          actions: [
            {
              label: "Masuk ke Beranda",
              handler: () => {
                L.store.setSession({ role: "member", id: m.id });
                L.store.flag("terms-accepted", null);
                L.router.go("/beranda");
              },
            },
          ],
        });
      });
    },
  };

  /* ---------- Login pengelola (tanpa kredensial tertanam) ---------- */
  L.pages.admin.login = {
    render() {
      return authShell(
        `
        <a href="#/masuk" class="small row" style="gap:4px;margin-bottom:10px">${icon("arrow-left", 16)} Masuk sebagai anggota</a>
        <h1 class="logo-word" style="font-size:26px;margin:0">LAIBO</h1>
        <span class="badge badge-warning no-dot" style="margin:8px 0">${icon("lock", 13)} Area Pengelola</span>
        <h2 style="margin:6px 0 4px;font-size:20px">Masuk pengelola</h2>
        <p class="muted">Khusus petugas perpustakaan dan administrator.</p>
        <form id="staffForm" novalidate>
          ${c.field({ id: "email", label: "Email pengelola", type: "email", required: true, autocomplete: "username" })}
          ${pwField("password", "Kata sandi")}
          <p class="small" id="attemptInfo" aria-live="polite" style="margin:-4px 0 10px"></p>
          <button class="btn btn-lg btn-block" type="submit" id="staffSubmit">Masuk</button>
        </form>
        <div class="auth-divider"><span>akses cepat</span></div>
        <div class="stack" style="gap:8px">
          <button type="button" class="btn btn-secondary btn-block" data-demo="petugas">${icon("clipboard", 18)} Masuk sebagai Petugas</button>
          <button type="button" class="btn btn-secondary btn-block" data-demo="admin">${icon("shield", 18)} Masuk sebagai Administrator</button>
        </div>
      `,
        true,
      );
    },
    mount(el) {
      wirePw(el);
      const form = el.querySelector("#staffForm");
      let fails = Number(sessionStorage.getItem("laibo.fails") || 0);
      const info = el.querySelector("#attemptInfo");
      const lockUi = () => {
        form.querySelectorAll("input,button").forEach((x) => {
          x.disabled = true;
        });
        info.textContent = "Formulir dinonaktifkan sementara.";
      };
      const tooMany = () =>
        L.ui.modal({
          title: "Terlalu banyak percobaan masuk",
          size: "sm",
          alert: true,
          body: "<p>Kami mendeteksi beberapa percobaan login yang tidak berhasil. Untuk sementara, akses cepat ini dihentikan. Silakan periksa kembali data masuk atau hubungi administrator.</p>",
          actions: [
            { label: "Mengerti", handler: () => {} },
            {
              label: "Setel Ulang",
              variant: "secondary",
              handler: () => {
                sessionStorage.removeItem("laibo.fails");
                L.router.refresh();
              },
            },
          ],
        });
      if (fails >= 5) lockUi();
      else if (fails)
        info.textContent = `Percobaan tidak berhasil: ${fails} dari 5.`;
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const em = form.email.value.trim();
        let bad = false;
        if (!em) {
          c.setError(el, "email", "Email wajib diisi.");
          bad = true;
        } else if (!u.validEmail(em)) {
          c.setError(el, "email", "Format email belum benar.");
          bad = true;
        } else c.setError(el, "email", "");
        if (!form.password.value) {
          c.setError(el, "password", "Kata sandi wajib diisi.");
          bad = true;
        } else c.setError(el, "password", "");
        if (bad) return;
        form.password.value = "";
        fails += 1;
        sessionStorage.setItem("laibo.fails", String(fails));
        if (fails >= 5) {
          lockUi();
          tooMany();
        } else {
          info.textContent = `Data masuk tidak cocok. Percobaan tidak berhasil: ${fails} dari 5.`;
          c.setError(
            el,
            "password",
            "Data masuk tidak cocok. Periksa kembali atau gunakan tombol akses cepat.",
          );
        }
      });
      el.querySelectorAll("[data-demo]").forEach((b) =>
        b.addEventListener("click", () => {
          const admin = b.dataset.demo === "admin";
          L.store.setSession({
            role: admin ? "admin" : "petugas",
            id: L.svc.demoStaffId(admin),
          });
          L.router.go("/admin");
        }),
      );
    },
  };

  /* ---------- Modal ketentuan layanan (kunjungan pertama) ---------- */
  L.showTerms = function () {
    const p = L.svc.policy();
    const items = [
      [
        "Keanggotaan dan akun",
        "Data akun harus benar; Anda bertanggung jawab menjaga akses akun.",
      ],
      [
        "Penggunaan koleksi",
        "Koleksi digunakan sesuai hak akses; konten digital tidak boleh disalin atau disebarluaskan tanpa izin.",
      ],
      [
        "Peminjaman digital",
        "Masa akses, batas lisensi, dan antrean mengikuti informasi pada halaman koleksi.",
      ],
      [
        "Reservasi fisik",
        "Reservasi belum berarti buku di tangan Anda; pengambilan mengikuti konfirmasi, jam layanan, dan batas waktu.",
      ],
      [
        "Pengembalian dan keterlambatan",
        "Tanggal jatuh tempo, perpanjangan, dan denda ditampilkan saat transaksi.",
      ],
      [
        "Kondisi buku",
        "Jaga koleksi fisik dan laporkan kerusakan atau kehilangan kepada petugas.",
      ],
      [
        "Perilaku dan penegakan aturan",
        "Penyalahgunaan ditindaklanjuti proporsional, dengan alasan jelas dan jalur keberatan.",
      ],
      [
        "Privasi",
        "Data apa yang dikumpulkan, tujuan, akses, dan masa simpan dijelaskan di Kebijakan Privasi.",
      ],
      [
        "Gangguan layanan dan perubahan kebijakan",
        "Anda akan diberi informasi jika layanan atau ketentuan berubah.",
      ],
    ];
    const m = L.ui.modal({
      title: "Ketentuan Layanan LAIBO",
      size: "lg",
      body: `<p class="muted">Ringkasan singkat sebelum Anda mulai. Ketentuan lengkap dapat dibaca kapan saja.</p>
        <ol style="padding-left:20px">${items.map((i) => `<li style="margin-bottom:6px"><strong>${i[0]}.</strong> ${i[1]}</li>`).join("")}</ol>
        <div class="alert alert-warning">${icon("info", 18)}<div><strong>Kebijakan Peminjaman.</strong> Maks. ${p.maxPhysical} buku fisik &amp; ${p.maxDigital} buku digital aktif · pinjam fisik ${p.physicalLoanDays} hari · perpanjangan ${p.renewalMax}× · batas pengambilan ${p.pickupDays} hari · denda ${u.rupiah(p.finePerDay)}/hari. </div></div>
        <p style="margin-top:12px"><a href="#/ketentuan" data-terms-full>Baca Ketentuan Lengkap</a></p>
        <label class="check"><input type="checkbox" id="termsOk"><span>Saya telah membaca ringkasan ketentuan layanan di atas.</span></label>`,
      actions: [
        {
          label: "Tolak & Kembali",
          variant: "secondary",
          handler: () => {
            sessionStorage.setItem("laibo.termsDismissed", "1");
            L.store.setSession(null);
            L.router.go("/masuk");
            L.ui.toast(
              "Anda belum menerima ketentuan. Anda dapat masuk kembali kapan saja.",
            );
          },
        },
        {
          label: "Saya Mengerti",
          id: "termsAccept",
          disabled: true,
          handler: () => {
            L.store.flag("terms-accepted", true);
            L.ui.toast("Terima kasih. Ketentuan layanan diterima.", "success");
          },
        },
      ],
      onClose: () => sessionStorage.setItem("laibo.termsDismissed", "1"),
    });
    const cb = m.el.querySelector("#termsOk"),
      btn = m.el.querySelector("#termsAccept");
    cb.addEventListener("change", () => {
      btn.disabled = !cb.checked;
    });
    m.el
      .querySelector("[data-terms-full]")
      .addEventListener("click", () => m.close(false));
  };
})(window.LAIBO);
