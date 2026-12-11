// Latar "terowongan data" TIC: lorong sirkuit yang melaju ke depan
(() => {
  const fx = document.getElementById('fx');
  const cv = document.createElement('canvas');
  cv.id = 'latar'; cv.setAttribute('aria-hidden', 'true');
  (fx ? fx.before(cv) : document.body.prepend(cv));
  const x = cv.getContext('2d');
  const html = document.documentElement;
  const CYAN = [46, 230, 214], BIRU = [77, 184, 255], AMBER = [255, 190, 70];
  const JAUH = 9, LAJU = 1.1;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  let W = 0, H = 0, f = 1, cx = 0, cy = 0, X = 1.6, Y = 1, raf = 0, last = 0, hidup = false;
  let garis = [], angka = [], titik = [], cincin = [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  function aktif() { return html.dataset.latar === 'data'; }
  function diam() { return html.classList.contains('hemat') || reduce.matches; }

  function ukur() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = W / 2; cy = H * 0.46;
    X = Math.max(1.1, W / H * 1.15); Y = 1;
    f = H * 0.62;
    isi();
  }
  function garisBaru(o, awal) {
    const sisi = Math.random() * 4 | 0, t = rnd(-1, 1);
    o.x = sisi < 2 ? (sisi ? X : -X) : t * X;
    o.y = sisi < 2 ? t * Y : (sisi === 2 ? Y : -Y);
    if (Math.random() < 0.18) { o.x *= rnd(0.3, 0.95); o.y *= rnd(0.3, 0.95); }
    o.z = awal ? rnd(0.3, JAUH) : rnd(JAUH - 1, JAUH);
    o.p = rnd(0.25, 1.1); o.v = rnd(0.7, 1.5); o.w = rnd(0.6, 1.8);
    o.c = Math.random() < 0.1 ? AMBER : Math.random() < 0.3 ? BIRU : CYAN;
    return o;
  }
  function angkaBaru(o, awal) {
    o.x = rnd(-X, X) * 0.85; o.y = rnd(-Y, Y) * 0.85;
    o.z = awal ? rnd(0.6, JAUH) : rnd(JAUH - 1, JAUH);
    o.t = (rnd(1000, 9999)).toFixed(2); o.c = Math.random() < 0.35 ? AMBER : CYAN; o.v = rnd(0.5, 1);
    return o;
  }
  function titikBaru(o, awal) {
    o.x = rnd(-X, X) * 1.1; o.y = rnd(-Y, Y) * 1.1; o.z = awal ? rnd(0.4, JAUH) : rnd(JAUH - 1, JAUH);
    o.r = rnd(0.008, 0.03); o.c = Math.random() < 0.15 ? AMBER : CYAN; o.v = rnd(0.3, 0.8);
    return o;
  }
  function isi() {
    const kecil = Math.min(W, H) < 600;
    garis = Array.from({ length: kecil ? 110 : 200 }, () => garisBaru({}, true));
    angka = Array.from({ length: kecil ? 9 : 16 }, () => angkaBaru({}, true));
    titik = Array.from({ length: kecil ? 40 : 70 }, () => titikBaru({}, true));
    cincin = Array.from({ length: JAUH }, (_, i) => i + 1);
  }
  const px = (wx, z) => cx + wx * f / z, py = (wy, z) => cy + wy * f / z;
  const terang = z => Math.max(0, Math.min(1, (JAUH - z) / (JAUH * 0.6)));

  function gambar(dt) {
    x.globalCompositeOperation = 'source-over';
    x.fillStyle = '#02090d'; x.fillRect(0, 0, W, H);
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.6);
    g.addColorStop(0, 'rgba(20,150,150,0.20)'); g.addColorStop(0.45, 'rgba(10,70,90,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    // garis memanjang ke titik hilang
    x.lineWidth = 1; x.strokeStyle = rgba(CYAN, 0.06); x.beginPath();
    for (let i = -4; i <= 4; i++) {
      for (const [ax, ay] of [[i / 4 * X, -Y], [i / 4 * X, Y], [-X, i / 4 * Y], [X, i / 4 * Y]]) {
        x.moveTo(px(ax, 0.35), py(ay, 0.35)); x.lineTo(px(ax, JAUH), py(ay, JAUH));
      }
    }
    x.stroke();
    // cincin lorong
    for (let i = 0; i < cincin.length; i++) {
      let z = cincin[i] - LAJU * dt * 0.6;
      if (z < 0.35) z += JAUH;
      cincin[i] = z;
      const a = terang(z) * 0.22;
      x.strokeStyle = rgba(CYAN, a); x.lineWidth = Math.min(2, 1.4 / z + 0.4);
      x.strokeRect(px(-X, z), py(-Y, z), 2 * X * f / z, 2 * Y * f / z);
    }
    // ujung lorong yang gelap
    x.fillStyle = 'rgba(0,4,6,0.85)';
    x.fillRect(px(-X * 0.55, JAUH), py(-Y * 0.5, JAUH), X * 1.1 * f / JAUH, Y * f / JAUH);
    x.globalCompositeOperation = 'lighter';
    // titik cahaya
    for (const o of titik) {
      o.z -= o.v * LAJU * dt; if (o.z < 0.4) titikBaru(o, false);
      const r = o.r * f / o.z, a = terang(o.z) * 0.35;
      if (r < 0.3) continue;
      const gg = x.createRadialGradient(px(o.x, o.z), py(o.y, o.z), 0, px(o.x, o.z), py(o.y, o.z), r);
      gg.addColorStop(0, rgba(o.c, a)); gg.addColorStop(1, rgba(o.c, 0));
      x.fillStyle = gg; x.beginPath(); x.arc(px(o.x, o.z), py(o.y, o.z), r, 0, 7); x.fill();
    }
    // garis data
    for (const o of garis) {
      o.z -= o.v * LAJU * dt; if (o.z < 0.3) garisBaru(o, false);
      const z2 = o.z + o.p, a = terang(o.z);
      x.strokeStyle = rgba(o.c, 0.38 * a); x.lineWidth = Math.min(2, o.w / o.z);
      x.beginPath(); x.moveTo(px(o.x, o.z), py(o.y, o.z)); x.lineTo(px(o.x, z2), py(o.y, z2)); x.stroke();
    }
    // angka melayang
    x.textAlign = 'center';
    for (const o of angka) {
      o.z -= o.v * LAJU * dt; if (o.z < 0.6) angkaBaru(o, false);
      const n = Math.min(20, 30 / o.z);
      if (n < 6) continue;
      x.font = `600 ${n.toFixed(1)}px "IBM Plex Mono",ui-monospace,monospace`;
      x.fillStyle = rgba(o.c, terang(o.z) * Math.min(1, (o.z - 0.6) / 1.2) * 0.32);
      x.fillText(o.t, px(o.x, o.z), py(o.y, o.z));
    }
    x.globalCompositeOperation = 'source-over';
    x.fillStyle = 'rgba(2,9,13,0.28)'; x.fillRect(0, 0, W, H);
  }

  function putar(t) {
    raf = requestAnimationFrame(putar);
    if (document.hidden || t - last < 33) return;
    const dt = Math.min(0.1, (t - last) / 1000 || 0.033); last = t;
    gambar(dt);
  }
  function atur() {
    const mau = aktif();
    cancelAnimationFrame(raf); raf = 0;
    if (mau === false) { hidup = false; return; }
    if (hidup === false) { ukur(); hidup = true; }
    if (diam()) gambar(0); else { last = performance.now(); raf = requestAnimationFrame(putar); }
  }
  addEventListener('resize', () => { if (hidup) { ukur(); if (diam()) gambar(0); } });
  new MutationObserver(atur).observe(html, { attributes: true, attributeFilter: ['class', 'data-latar'] });
  reduce.addEventListener?.('change', atur);
  atur();
})();