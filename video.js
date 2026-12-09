(() => {
  const $ = id => document.getElementById(id);
  const lang = { en: 1, 'zh-CN': 2 }[document.documentElement.lang] || 0;
  const T = (...a) => a[lang];
  const PART = 900000, DETIK = 60, BATAS = 6000000;
  const jenis = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp8,opus', 'video/webm'].find(t => typeof MediaRecorder === 'function' && MediaRecorder.isTypeSupported(t));
  const gaya = document.createElement('style');
  gaya.textContent = `footer #video{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linejoin='round'%3E%3Crect x='2' y='4' width='20' height='16' rx='3'/%3E%3Cpath d='M10 9l5 3-5 3z'/%3E%3C/svg%3E")}
.body video{display:block;width:min(100%,360px);max-height:420px;border-radius:4px;margin:6px 0;background:#000}
.wait.vid{display:inline-flex;align-items:center;gap:10px;margin:6px 0;padding:10px 16px;border:1px solid var(--line);border-radius:4px;background:var(--bg);color:var(--amber);cursor:pointer}
.wait.vid::before{content:"";border-left:12px solid currentColor;border-top:7px solid transparent;border-bottom:7px solid transparent}
#vidBar{display:flex;align-items:center;gap:10px;padding-bottom:8px;font-size:13px}
#vidBar span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--amber)}`;
  document.head.append(gaya);
  const buat = (t, x) => { const e = document.createElement(t); if (x) e.textContent = x; return e; };
  const tombol = buat('button', 'Video'), pilih = buat('input'), bar = buat('div'), teks = buat('span'), batal = buat('button', T('Batal', 'Cancel', '\u53d6\u6d88'));
  tombol.type = batal.type = 'button'; tombol.id = 'video'; tombol.title = T('Kirim video', 'Send a video', '\u53d1\u9001\u89c6\u9891');
  pilih.type = 'file'; pilih.accept = 'video/*'; pilih.hidden = true;
  bar.id = 'vidBar'; bar.hidden = true; batal.className = 'plain';
  bar.append(teks, batal); $('mic').before(tombol); $('form').append(pilih); $('form').before(bar);
  window.ticGabung = d => d === null || typeof d === 'string' ? d : Object.keys(d).sort((a, b) => a - b).map(k => d[k]).join('');
  let kerja = null, ac = null;
  const lapor = t => { teks.textContent = t; };
  const selesai = () => { kerja = null; bar.hidden = true; tombol.disabled = false; };
  const baca = b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => no(new Error('buka')); f.readAsDataURL(b); });
  async function ulang(v, saya) {
    const k = Math.min(1, 640 / Math.max(v.videoWidth, v.videoHeight, 1)), c = buat('canvas');
    c.width = Math.max(2, Math.round(v.videoWidth * k / 2) * 2); c.height = Math.max(2, Math.round(v.videoHeight * k / 2) * 2);
    const x = c.getContext('2d'), s = c.captureStream(24);
    let suara = null;
    try { suara = ac.createMediaElementSource(v); const t = ac.createMediaStreamDestination(); suara.connect(t); t.stream.getAudioTracks().forEach(a => s.addTrack(a)); } catch (e) { suara = null; v.muted = true; }
    const lama = Number.isFinite(v.duration) && v.duration > 0 ? Math.min(v.duration, DETIK) : DETIK;
    const rec = new MediaRecorder(s, { mimeType: jenis, videoBitsPerSecond: Math.max(250000, Math.min(1200000, Math.floor(BATAS * 0.85 * 8 / lama) - 64000)), audioBitsPerSecond: 64000 });
    const bagian = [], henti = new Promise(ok => { rec.onstop = ok; });
    rec.ondataavailable = e => { if (e.data.size) bagian.push(e.data); };
    let jalan = true;
    const stop = () => { if (jalan) { jalan = false; v.pause(); if (rec.state === 'recording') rec.stop(); } };
    saya.stop = stop;
    v.onended = stop;
    v.onpause = () => { if (jalan && v.ended === false) { saya.putus = true; stop(); } };
    const gambar = () => {
      if (jalan === false) return;
      x.drawImage(v, 0, 0, c.width, c.height);
      lapor(T('Mengecilkan video ', 'Compressing video ', '\u6b63\u5728\u538b\u7f29\u89c6\u9891 ') + Math.min(99, Math.floor(v.currentTime / lama * 100)) + '%');
      if (v.currentTime >= DETIK) stop();
      else if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(gambar); else requestAnimationFrame(gambar);
    };
    rec.start(1000);
    try { await v.play(); } catch (e) { try { v.muted = true; await v.play(); } catch (e2) { stop(); } }
    gambar();
    await henti;
    s.getTracks().forEach(t => t.stop());
    try { if (suara) suara.disconnect(); } catch (e) {}
    if (saya.batal) throw new Error('batal');
    if (saya.putus) throw new Error('putus');
    if (bagian.length === 0) throw new Error('dukung');
    return new Blob(bagian, { type: (rec.mimeType || jenis).split(';')[0] });
  }
  async function siapkan(f, saya) {
    const url = URL.createObjectURL(f), v = buat('video');
    v.playsInline = true; v.preload = 'auto'; v.src = url;
    try {
      await new Promise((ok, no) => { v.onloadedmetadata = ok; v.onerror = () => no(new Error('buka')); });
      if (Number.isFinite(v.duration) && v.duration > DETIK + 1) throw new Error('panjang');
      if (f.type === 'video/mp4' && f.size <= BATAS) return await baca(f);
      if (jenis === undefined || (typeof HTMLCanvasElement.prototype.captureStream === 'function') === false) { if (f.size <= BATAS) return await baca(f); throw new Error('dukung'); }
      const b = await ulang(v, saya);
      if (b.size > BATAS) throw new Error('besar');
      return await baca(b);
    } finally { v.removeAttribute('src'); v.load(); URL.revokeObjectURL(url); }
  }
  const gagal = e => ({
    panjang: T('Video terlalu panjang. Maksimal 60 detik.', 'The video is too long (60 seconds max).', '\u89c6\u9891\u592a\u957f\uff0c\u6700\u591a 60 \u79d2\u3002'),
    besar: T('Video terlalu besar. Coba yang lebih pendek.', 'The video is too big. Try a shorter one.', '\u89c6\u9891\u592a\u5927\uff0c\u8bf7\u6362\u77ed\u4e00\u70b9\u7684\u3002'),
    buka: T('Video ini tidak bisa dibuka.', 'This video cannot be opened.', '\u65e0\u6cd5\u6253\u5f00\u6b64\u89c6\u9891\u3002'),
    dukung: T('Browser ini tidak bisa mengecilkan video. Coba video di bawah 6 MB.', 'This browser cannot compress videos. Try one under 6 MB.', '\u6b64\u6d4f\u89c8\u5668\u65e0\u6cd5\u538b\u7f29\u89c6\u9891\uff0c\u8bf7\u9009\u62e9 6 MB \u4ee5\u4e0b\u7684\u89c6\u9891\u3002'),
    putus: T('Terhenti karena TIC ditinggal. Coba lagi dan biarkan layar tetap di TIC.', 'Stopped because you left TIC. Try again and stay on TIC.', '\u79bb\u5f00 TIC \u5bfc\u81f4\u4e2d\u65ad\uff0c\u8bf7\u91cd\u8bd5\u5e76\u505c\u7559\u5728 TIC\u3002')
  })[e.message] || T('Video gagal terkirim. Coba lagi.', 'Video not sent. Try again.', '\u89c6\u9891\u53d1\u9001\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002');
  tombol.onclick = () => {
    if (kerja) return;
    try { ac = ac || new AudioContext(); ac.resume().catch(() => {}); } catch (e) { ac = null; }
    pilih.click();
  };
  pilih.onchange = async () => {
    const f = pilih.files[0]; pilih.value = '';
    if (f === undefined || kerja) return;
    const saya = kerja = { batal: false };
    tombol.disabled = true; batal.hidden = false; bar.hidden = false;
    lapor(T('Menyiapkan video\u2026', 'Preparing video\u2026', '\u6b63\u5728\u51c6\u5907\u89c6\u9891\u2026'));
    try {
      const data = await siapkan(f, saya);
      if (saya.batal) return;
      batal.hidden = true; lapor(T('Mengirim video\u2026', 'Sending video\u2026', '\u6b63\u5728\u53d1\u9001\u89c6\u9891\u2026'));
      const potong = [];
      for (let i = 0; i < data.length; i += PART) potong.push(data.slice(i, i + PART));
      if (potong.length > 9) throw new Error('besar');
      await window.ticPost({ type: 'video' }, potong);
    } catch (e) {
      if (saya.batal === false && window.ticErr) window.ticErr(gagal(e));
    } finally { if (kerja === saya) selesai(); }
  };
  batal.onclick = () => { if (kerja) { kerja.batal = true; if (kerja.stop) kerja.stop(); selesai(); } };
})();
