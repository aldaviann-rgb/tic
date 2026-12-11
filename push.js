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
  const tombol = el('button'), tes = el('button', T('Tes notifikasi', 'Test notification', '测试通知')), info = el('p'), baris = el('div');
  baris.className = 'foot'; baris.style.marginTop = '8px'; info.style.cssText = 'margin:8px 0 0;font-size:13px;color:var(--dim)';
  baris.append(tombol, tes); $('sound').parentElement.after(baris, info);
  const bar = el('div'), teks = el('span', T('Nyalakan notifikasi supaya tahu ada pesan dan panggilan.', 'Turn on notifications for messages and calls.', '开启通知，不错过消息和通话。'));
  const ya = el('button', T('Nyalakan', 'Turn on', '开启')), nanti = el('button', T('Nanti', 'Later', '稍后'));
  bar.className = 'line'; bar.hidden = true; bar.style.cssText = 'padding:10px 16px;background:var(--panel);border-bottom:1px solid var(--line);font-size:13px'; teks.style.cssText = 'flex:1 1 200px'; ya.className = 'main';
  bar.append(teks, nanti, ya); document.querySelector('#app header').after(bar);
  const gambar = () => {
    tombol.textContent = kini ? T('Notifikasi: nyala', 'Notifications: on', '通知：开') : T('Notifikasi: mati', 'Notifications: off', '通知：关');
    tes.hidden = kini === null; tombol.disabled = bisa === false;
    if (bisa === false) info.textContent = iphone ? T('Di iPhone, pasang TIC ke layar utama lewat Safari, lalu buka dari sana.', 'On iPhone, add TIC to the home screen in Safari and open it from there.', '在 iPhone 上，请用 Safari 将 TIC 添加到主屏幕后打开。') : T('Browser ini tidak mendukung notifikasi.', 'This browser does not support notifications.', '此浏览器不支持通知。');
  };
  const nyala = async () => {
    bar.hidden = true; info.textContent = '';
    try {
      if (await Notification.requestPermission() === 'granted') {
        const reg = await navigator.serviceWorker.ready;
        await simpan(await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: kunci() }));
        try { localStorage.removeItem('tic-push'); } catch (e) {}
      } else info.textContent = T('Izin notifikasi ditolak. Izinkan lewat pengaturan browser atau HP.', 'Notifications are blocked. Allow them in your browser or phone settings.', '通知被拒绝，请在浏览器或手机设置中允许。');
    } catch (e) { info.textContent = T('Gagal menyalakan: ', 'Could not turn on: ', '开启失败：') + (e.code || e.message); }
    gambar();
  };
  const mati = async () => { const s = kini; kini = null; gambar(); if (s) { await D.remove(await alamat(s)).catch(() => {}); await s.unsubscribe().catch(() => {}); } };
  const ingat = () => { try { localStorage.setItem('tic-push', 'nanti'); } catch (e) {} };
  ya.onclick = nyala; nanti.onclick = () => { bar.hidden = true; ingat(); };
  tombol.onclick = () => { if (kini) { ingat(); mati(); } else nyala(); };
  tes.onclick = async () => {
    info.textContent = T('Mengirim…', 'Sending…', '发送中…');
    try { const h = await server({ tes: 1 }); info.textContent = h.hasil?.some(s => s >= 200 && s < 300) ? T('Terkirim. Notifikasinya muncul sebentar lagi.', 'Sent. The notification will appear shortly.', '已发送，通知很快会出现。') : T('Gagal: ', 'Failed: ', '失败：') + JSON.stringify(h); } catch (e) { info.textContent = T('Server tidak bisa dihubungi.', 'Could not reach the server.', '无法连接服务器。'); }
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
      } catch (e) { info.textContent = T('Notifikasi belum siap: ', 'Notifications not ready: ', '通知尚未就绪：') + (e.code || e.message); }
      gambar();
    },
    kirim(id, dm) { server(dm ? { pesan: id, dm } : { pesan: id }).catch(() => {}); },
    async umum(judul, isi, g) { const res = await fetch(cfg.url, { method: 'POST', body: JSON.stringify({ umum: { judul, isi }, g, token: await user.getIdToken() }) }); return res.json(); },
    telepon(sid) { if (Date.now() - telp > 60000) { telp = Date.now(); server({ telepon: sid }).catch(() => {}); } },
    keluar: mati
  };
})();