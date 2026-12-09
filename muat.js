// Layar memuat TIC: pohon sirkuit dengan cahaya mengalir
(() => {
  const box = document.getElementById('muat');
  if (!box) return;
  const ns = 'http://www.w3.org/2000/svg';
  const RX = 56, RY = 320, T1 = 92, HX = 132, T2 = 250, LX = 352;
  const cabang = [
    ['</>', 'web', [['HTML', 'HT', '#e44d26'], ['CSS', 'CS', '#2965f1'], ['JavaScript', 'JS', '#f7df1e', '#1a1a1a'], ['TypeScript', 'TS', '#3178c6']]],
    ['⇄', 'server', [['PHP', 'php', '#777bb4'], ['Node.js', 'N', '#5fa04e'], ['Python', 'Py', '#3776ab'], ['Ruby', 'Rb', '#cc342d']]],
    ['{}', 'data', [['JSON', '{}', '#f5a623', '#1a1a1a'], ['SQL', 'SQL', '#00758f'], ['YAML', 'YM', '#cb171e'], ['XML', 'XML', '#0060ac']]],
    ['01', 'system', [['C', 'C', '#a8b9cc', '#1a1a1a'], ['C++', 'C++', '#00599c'], ['Rust', 'Rs', '#dea584', '#1a1a1a'], ['Go', 'Go', '#00add8']]],
    ['▯', 'mobile', [['Kotlin', 'Kt', '#7f52ff'], ['Swift', 'Sw', '#f05138'], ['Dart', 'Dt', '#0175c2'], ['Java', 'Jv', '#ea2d2e']]],
    ['$_', 'tools', [['Git', 'Git', '#f05032'], ['Bash', '$_', '#4eaa25'], ['Docker', 'Dk', '#2496ed'], ['Firebase', 'Fb', '#ffca28', '#1a1a1a']]]
  ];
  const hy = cabang.map((_, i) => 86 + i * 94);
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let garis = '', nyala = '', simpul = '', daun = '', label = '';
  const acak = (a, b) => a + Math.random() * (b - a);
  cabang.forEach(([ikon, teks, anak], i) => {
    const y = hy[i];
    garis += `<path d="M${RX + 26} ${RY} H${T1} V${y} H${HX - 16}"/><path d="M${HX + 16} ${y} H${T2}"/>`;
    const daunY = [-33, -11, 11, 33].map(d => y + d);
    garis += `<path d="M${T2} ${daunY[0]} V${daunY[3]}"/>`;
    anak.forEach(([nama, kode, warna, tinta], k) => {
      const ly = daunY[k];
      garis += `<path d="M${T2} ${ly} H${LX - 11}"/>`;
      const p = `M${RX + 26} ${RY} H${T1} V${y} H${T2} V${ly} H${LX - 11}`;
      const tunda = (acak(0, 1.6) + (i % 2) * .2).toFixed(2), lama = acak(1.5, 2.1).toFixed(2);
      nyala += `<path class="arus" d="${p}" style="--t:${tunda}s;--d:${lama}s"/>`;
      label += `<rect class="lbg" x="${T2 + 6}" y="${ly - 7}" width="${nama.length * 6.4 + 6}" height="14"/><text class="nama" x="${T2 + 9}" y="${ly + 3.5}">${esc(nama)}</text>`;
      const kecil = kode.length > 2 ? 7.2 : 9;
      daun += `<g class="daun" style="--t:${tunda}s;--d:${lama}s"><rect x="${LX - 11}" y="${ly - 9}" width="22" height="18" rx="4" fill="${warna}"/><text x="${LX}" y="${ly + kecil / 2 - .5}" text-anchor="middle" font-size="${kecil}" fill="${tinta || '#fff'}">${esc(kode)}</text></g>`;
    });
    simpul += `<g class="hub" style="--t:${(i * .12).toFixed(2)}s"><rect x="${HX - 16}" y="${y - 16}" width="32" height="32" rx="8"/><text x="${HX}" y="${y + 4.5}" text-anchor="middle">${esc(ikon)}</text></g>`;
    label += `<rect class="lbg" x="${HX + 22}" y="${y - 9}" width="${teks.length * 7.6 + 8}" height="18"/><text class="lbl" x="${HX + 26}" y="${y + 4}">${teks}</text>`;
  });
  const svg = `<svg viewBox="0 0 400 640" xmlns="${ns}" aria-hidden="true">
<defs><filter id="mPendar" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><clipPath id="mKotak"><rect x="${RX - 23}" y="${RY - 23}" width="46" height="46" rx="12"/></clipPath></defs>
<g class="garis">${garis}</g>
<g class="arusG" filter="url(#mPendar)">${nyala}</g>
${label}${daun}${simpul}
<g class="akar"><rect x="${RX - 26}" y="${RY - 26}" width="52" height="52" rx="14"/><image href="ikon-penguin.png" x="${RX - 23}" y="${RY - 23}" width="46" height="46" clip-path="url(#mKotak)"/></g>
<text class="judul" x="${RX}" y="${RY + 46}" text-anchor="middle">TIC</text>
</svg><p class="mTeks">memuat<span>_</span></p>`;
  box.innerHTML = svg;
  for (const p of box.querySelectorAll('.arus')) p.style.setProperty('--L', Math.ceil(p.getTotalLength()));

  const mulai = Date.now(), MIN = 2200, MAX = 15000;
  const $ = id => document.getElementById(id);
  let selesai = false;
  const tutup = () => {
    if (selesai) return; selesai = true;
    box.classList.add('pergi');
    setTimeout(() => box.remove(), 600);
  };
  const siap = () => {
    const app = $('app'), btn = $('gateBtn'), errG = $('gateErr'), out = $('gateOut');
    return (app && app.hidden === false) || (btn && btn.hidden === false) || (errG && errG.hidden === false) || (out && out.hidden === false);
  };
  const cek = () => { if (selesai === false && siap()) setTimeout(tutup, Math.max(0, MIN - (Date.now() - mulai))); };
  const mulaiAmati = () => {
    new MutationObserver(cek).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    cek();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulaiAmati); else mulaiAmati();
  setTimeout(tutup, MAX);
})();