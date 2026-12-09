(() => {
  const cfg = window.TIC_PUSH || {}, $ = id => document.getElementById(id);
  if (Boolean(cfg.url) === false || location.protocol === 'http:') return;
  const lang = { en: 1, 'zh-CN': 2 }[document.documentElement.lang] || 0;
  const T = (...a) => a[lang];
  const bisa = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const iphone = /iPhone|iPad/.test(navigator.userAgent);
  const el = (t, x) => { const e = document.createElement(t); e.textContent = x || ''; return e; };
  let D, r, user, kini = null, telp = 0;
  const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
  const kunci = () => Uint8Array.from(atob(cfg.kunci.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const alamat = async s => r('push/' + user.uid + '/' + b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s.endpoint))).slice(0, 20));
  const simpan = async s => { await D.set(await alamat(s), { endpoint: s.endpoint, p256dh: b64(s.getKey('p256dh')), auth: b64(s.getKey('auth')), lang: T('id', 'en', 'zh') }); kini = s; };
  const server = async isi => (await fetch(cfg.url, { method: 'POST', keepalive: true, body: JSON.stringify({ ...isi, g: window.ticGrup || '', token: await user.getIdToken() }) })).json();
  const tombol = el('button'), tes = el('button', T('Tes notifikasi', 'Test notification', '\u6d4b\u8bd5\u901a\u77e5')), info = el('p'), baris = el('div');
  baris.className = 'foot'; baris.style.marginTop = '8px'; info.style.cssText = 'margin:8px 0 0;font-size:13px;color:var(--dim)';
  baris.append(tombol, tes); $('sound').parentElement.after(baris, info);
  const bar = el('div'), teks = el('span', T('Nyalakan notifikasi supaya tahu ada pesan dan panggilan.', 'Turn on notifications for messages and calls.', '\u5f00\u542f\u901a\u77e5\uff0c\u4e0d\u9519\u8fc7\u6d88\u606f\u548c\u901a\u8bdd\u3002'));
  const ya = el('button', T('Nyalakan', 'Turn on', '\u5f00\u542f')), nanti = el('button', T('Nanti', 'Later', '\u7a0d\u540e'));
  bar.className = 'line'; bar.hidden = true; bar.style.cssText = 'padding:10px 16px;background:var(--panel);border-bottom:1px solid var(--line);font-size:13px'; teks.style.cssText = 'flex:1 1 260px'; ya.className = 'main';
  bar.append(teks, nanti, ya); document.querySelector('#app header').after(bar);
  const gambar = () => {
    tombol.textContent = kini ? T('Notifikasi: nyala', 'Notifications: on', '\u901a\u77e5\uff1a\u5f00') : T('Notifikasi: mati', 'Notifications: off', '\u901a\u77e5\uff1a\u5173');
    tes.hidden = kini === null; tombol.disabled = bisa === false;
    if (bisa === false) info.textContent = iphone ? T('Di iPhone, pasang TIC ke layar utama lewat Safari, lalu buka dari sana.', 'On iPhone, add TIC to the home screen in Safari and open it from there.', '\u5728 iPhone \u4e0a\uff0c\u8bf7\u7528 Safari \u5c06 TIC \u6dfb\u52a0\u5230\u4e3b\u5c4f\u5e55\u540e\u6253\u5f00\u3002') : T('Browser ini tidak mendukung notifikasi.', 'This browser does not support notifications.', '\u6b64\u6d4f\u89c8\u5668\u4e0d\u652f\u6301\u901a\u77e5\u3002');
  };
  const nyala = async () => {
    bar.hidden = true; info.textContent = '';
    try {
      if (await Notification.requestPermission() === 'granted') {
        const reg = await navigator.serviceWorker.ready;
        await simpan(await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: kunci() }));
        try { localStorage.removeItem('tic-push'); } catch (e) {}
      } else info.textContent = T('Izin notifikasi ditolak. Izinkan lewat pengaturan browser atau HP.', 'Notifications are blocked. Allow them in your browser or phone settings.', '\u901a\u77e5\u88ab\u62d2\u7edd\uff0c\u8bf7\u5728\u6d4f\u89c8\u5668\u6216\u624b\u673a\u8bbe\u7f6e\u4e2d\u5141\u8bb8\u3002');
    } catch (e) { info.textContent = T('Gagal menyalakan: ', 'Could not turn on: ', '\u5f00\u542f\u5931\u8d25\uff1a') + (e.code || e.message); }
    gambar();
  };
  const mati = async () => { const s = kini; kini = null; gambar(); if (s) { await D.remove(await alamat(s)).catch(() => {}); await s.unsubscribe().catch(() => {}); } };
  const ingat = () => { try { localStorage.setItem('tic-push', 'nanti'); } catch (e) {} };
  ya.onclick = nyala; nanti.onclick = () => { bar.hidden = true; ingat(); };
  tombol.onclick = () => { if (kini) { ingat(); mati(); } else nyala(); };
  tes.onclick = async () => {
    info.textContent = T('Mengirim\u2026', 'Sending\u2026', '\u53d1\u9001\u4e2d\u2026');
    try { const h = await server({ tes: 1 }); info.textContent = h.hasil?.some(s => s >= 200 && s < 300) ? T('Terkirim. Notifikasinya muncul sebentar lagi.', 'Sent. The notification will appear shortly.', '\u5df2\u53d1\u9001\uff0c\u901a\u77e5\u5f88\u5feb\u4f1a\u51fa\u73b0\u3002') : T('Gagal: ', 'Failed: ', '\u5931\u8d25\uff1a') + JSON.stringify(h); } catch (e) { info.textContent = T('Server tidak bisa dihubungi.', 'Could not reach the server.', '\u65e0\u6cd5\u8fde\u63a5\u670d\u52a1\u5668\u3002'); }
  };
  gambar();
  window.ticPush = {
    async siap(d, ref, u) {
      D = d; r = ref; user = u; if (bisa === false) return;
      try {
        const reg = await navigator.serviceWorker.register('sw.js');
        const s = await reg.pushManager.getSubscription();
        if (s) await simpan(s);
        else { let n = null; try { n = localStorage.getItem('tic-push'); } catch (e) {} bar.hidden = Boolean(n) || Notification.permission === 'denied'; }
      } catch (e) { info.textContent = T('Notifikasi belum siap: ', 'Notifications not ready: ', '\u901a\u77e5\u5c1a\u672a\u5c31\u7eea\uff1a') + (e.code || e.message); }
      gambar();
    },
    kirim(id) { server({ pesan: id }).catch(() => {}); },
    telepon(sid) { if (Date.now() - telp > 60000) { telp = Date.now(); server({ telepon: sid }).catch(() => {}); } },
    keluar: mati
  };
})();
