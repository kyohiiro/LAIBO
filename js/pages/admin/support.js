/* Pusat Bantuan pengelola: inbox tiket (percakapan) */
(function (L) {
  const u = L.u, icon = L.icon, c = L.c, svc = L.svc, ui = L.ui, adm = L.adm;
  const STATUS = ['Baru', 'Diproses', 'Menunggu Balasan', 'Selesai']; const PRIO = ['Rendah', 'Normal', 'Tinggi'];
  const TEMPLATES = [['Minta konfirmasi', 'Terima kasih sudah menghubungi kami. Mohon konfirmasi detail yang Anda maksud agar kami dapat membantu.'], ['Perpanjangan', 'Perpanjangan dapat dilakukan dari Rak Saya selama belum terlambat dan tidak ada antrean pada judul tersebut.'], ['Diteruskan ke Administrator', 'Permintaan Anda sudah kami teruskan ke Administrator untuk ditinjau. Kami akan menghubungi Anda kembali.']];

  L.pages.admin.support = {
    render(ctx) {
      const s = adm.state('support', { q: '', st: '' }); const all = L.store.get().tickets.slice().sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      const sel = all.find((t) => t.id === ctx.query.t) || all[0];
      return `<div>${adm.head('Pusat Bantuan', 'Inbox tiket anggota dan balasan petugas.', ui.demoTag('Simulasi Prototype'))}
        <div class="inbox"><section class="card flush" aria-label="Daftar tiket"><div style="padding:12px;border-bottom:1px solid var(--color-border)" class="stack">${adm.search('tq', 'Cari subjek atau nama', s.q)}${adm.select('tst', 'Status tiket', [['', 'Semua status']].concat(STATUS), s.st)}</div><div class="ticket-list" id="tList" role="list"></div></section>
          <section class="card" id="tDetail" aria-live="polite"></section></div></div>`;
    },
    mount(el, ctx) {
      const s = adm.state('support'); let cur = ctx.query.t || null;
      const all = () => L.store.get().tickets.slice().sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      function list() {
        const q = u.norm(s.q);
        const items = all().filter((t) => (!s.st || t.status === s.st) && (!q || u.norm(t.subject + ' ' + svc.member(t.memberId).name).includes(q)));
        el.querySelector('#tList').innerHTML = items.length ? items.map((t) => `<button type="button" class="ticket-item ${t.status === 'Baru' ? 'unread' : ''}" role="listitem" data-t="${t.id}" aria-current="${cur === t.id}"><div class="t-top"><span>${u.esc(svc.member(t.memberId).name)} · ${t.memberId}</span><span>${u.relTime(t.updatedAt)}</span></div><div class="t-subj">${u.esc(t.subject)}</div><div class="row wrap">${ui.status(t.status)}${ui.badge(t.priority, t.priority === 'Tinggi' ? 'danger' : t.priority === 'Rendah' ? 'neutral' : 'info', 'no-dot')}</div></button>`).join('') : '<p class="table-empty">Tidak ada tiket yang cocok.</p>';
      }
      function detail() {
        const t = svc.ticket(cur) || all()[0]; const box = el.querySelector('#tDetail');
        if (!t) { box.innerHTML = c.empty({ icon: 'inbox', title: 'Belum ada tiket', text: 'Tiket baru dari anggota akan muncul di sini.' }); return; }
        cur = t.id; const m = svc.member(t.memberId);
        box.innerHTML = `<div class="panel-head"><div><h2 style="margin:0">${u.esc(t.subject)}</h2><p class="small muted mb-0">${t.id} · ${u.esc(m.name)} (<a href="#/admin/anggota/${encodeURIComponent(m.id)}">${m.id}</a>) · dibuat ${u.fmtShort(t.createdAt)}</p></div></div>
          <div class="row wrap mb-1"><label class="label-sm" for="tS">Status</label><select id="tS" class="select" style="width:auto">${STATUS.map((x) => `<option${x === t.status ? ' selected' : ''}>${x}</option>`).join('')}</select><label class="label-sm" for="tP">Prioritas</label><select id="tP" class="select" style="width:auto">${PRIO.map((x) => `<option${x === t.priority ? ' selected' : ''}>${x}</option>`).join('')}</select>${t.status !== 'Selesai' ? '<button type="button" class="btn btn-secondary btn-sm" id="tDone">Tandai Selesai</button>' : ''}</div>
          <div class="chat" id="tChat" tabindex="0" aria-label="Percakapan">${t.messages.map((x) => `<div class="msg ${x.from === 'member' ? 'staff' : 'me'} ${x.sim ? 'sim' : ''}">${u.esc(x.text)}<span class="m-meta">${x.from === 'member' ? u.esc(m.name) : 'Petugas'}${x.sim ? '' : ''} · ${u.fmtDateTime(x.at)}</span></div>`).join('')}</div>
          <div class="quick-replies" aria-label="Templat balasan">${TEMPLATES.map((x, i) => `<button type="button" class="chip" data-tpl="${i}">${x[0]}</button>`).join('')}</div>
          <form class="chat-input" id="tForm"><label class="sr-only" for="tMsg">Balasan</label><input id="tMsg" class="input" placeholder="Tulis balasan" ${t.status === 'Selesai' ? 'disabled' : ''}><button class="btn" type="submit" ${t.status === 'Selesai' ? 'disabled' : ''}>${icon('send', 16)} Balas</button></form>
          `;
        const chat = box.querySelector('#tChat'); chat.scrollTop = chat.scrollHeight;
        if (t.status === 'Baru' && t.unreadStaff) L.store.commit(() => { t.unreadStaff = false; }, true);
        box.querySelector('#tS').addEventListener('change', (e) => { ui.result(svc.setTicket(t.id, { status: e.target.value })); list(); detail(); });
        box.querySelector('#tP').addEventListener('change', (e) => { ui.result(svc.setTicket(t.id, { priority: e.target.value })); list(); });
        const done = box.querySelector('#tDone'); if (done) done.addEventListener('click', () => ui.confirm({ title: 'Tandai tiket selesai?', message: 'Percakapan ditutup; anggota tidak dapat membalas pada tiket ini.', confirmLabel: 'Tandai Selesai', onConfirm: () => { ui.result(svc.setTicket(t.id, { status: 'Selesai' })); list(); detail(); } }));
        box.querySelector('#tForm').addEventListener('submit', (e) => { e.preventDefault(); const v = box.querySelector('#tMsg').value.trim(); if (!v) return; svc.addTicketMessage(t.id, 'staff', v, true); ui.toast('Balasan disimpan.'); list(); detail(); });
        box.querySelectorAll('[data-tpl]').forEach((b) => b.addEventListener('click', () => { const i = box.querySelector('#tMsg'); i.value = TEMPLATES[Number(b.dataset.tpl)][1]; i.focus(); }));
      }
      list(); detail();
      el.querySelector('#tList').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return; cur = b.dataset.t; L.router.setQuery({ t: cur }); list(); detail(); });
      el.querySelector('#tq').addEventListener('input', u.debounce((e) => { s.q = e.target.value.trim(); list(); }, 150));
      el.querySelector('#tst').addEventListener('change', (e) => { s.st = e.target.value; list(); });
    }
  };
})(window.LAIBO);
