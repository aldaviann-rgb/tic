// Stiker TIC: trio penguin animasi (gambar asli buatan TIC)
(() => {
  const W = { biru: '#4db8ff', hijau: '#a5d66f', pink: '#f29fb5' };
  const K = '#0b1a2b', B = '#1e5a9c', G = '#0d2f57', P = '#eaf5ff', O = '#ffb627';
  const o = (x, y) => `style="transform-origin:${x}px ${y}px"`;

  const mata = {
    buka: `<circle cx="68" cy="78" r="5" fill="${K}"/><circle cx="92" cy="78" r="5" fill="${K}"/><circle cx="69.6" cy="76.4" r="1.7" fill="#fff"/><circle cx="93.6" cy="76.4" r="1.7" fill="#fff"/>`,
    senang: `<path d="M62 80 Q68 72 74 80 M86 80 Q92 72 98 80" stroke="${K}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    kedip: `<circle cx="68" cy="78" r="5" fill="${K}"/><circle cx="69.6" cy="76.4" r="1.7" fill="#fff"/><path d="M86 80 Q92 72 98 80" stroke="${K}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    tutup: `<path d="M62 77 Q68 83 74 77 M86 77 Q92 83 98 77" stroke="${K}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    sedih: `<circle cx="68" cy="80" r="5" fill="${K}"/><circle cx="92" cy="80" r="5" fill="${K}"/><circle cx="69.6" cy="78.4" r="1.7" fill="#fff"/><circle cx="93.6" cy="78.4" r="1.7" fill="#fff"/><path d="M60 72 L74 68 M100 72 L86 68" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`,
    kaget: `<circle cx="68" cy="78" r="7" fill="#fff" stroke="${K}" stroke-width="2.4"/><circle cx="92" cy="78" r="7" fill="#fff" stroke="${K}" stroke-width="2.4"/><circle cx="68" cy="79" r="3.2" fill="${K}"/><circle cx="92" cy="79" r="3.2" fill="${K}"/>`,
    marah: `<circle cx="68" cy="81" r="4.6" fill="${K}"/><circle cx="92" cy="81" r="4.6" fill="${K}"/><path d="M60 70 L75 76 M100 70 L85 76" stroke="${K}" stroke-width="3.6" stroke-linecap="round"/>`,
    cinta: `<path d="M68 85 L61 78 A4 4 0 0 1 68 72 A4 4 0 0 1 75 78Z M92 85 L85 78 A4 4 0 0 1 92 72 A4 4 0 0 1 99 78Z" fill="#ff4f7b"/>`,
    atas: `<circle cx="68" cy="78" r="5" fill="${K}"/><circle cx="92" cy="78" r="5" fill="${K}"/><circle cx="70" cy="75" r="1.9" fill="#fff"/><circle cx="94" cy="75" r="1.9" fill="#fff"/>`
  };
  const paruh = {
    biasa: `<path d="M72 87 Q80 84 88 87 Q80 96 72 87Z" fill="${O}" stroke="#c97c00" stroke-width="1.2"/>`,
    buka: `<path d="M71 86 Q80 82 89 86 L80 90Z" fill="${O}" stroke="#c97c00" stroke-width="1.2"/><path d="M73 91 Q80 89 87 91 Q80 101 73 91Z" fill="#ff9a3c" stroke="#c97c00" stroke-width="1.2"/><path d="M74 90 L86 90 L80 92Z" fill="#8a1c2b"/>`,
    kecil: `<path d="M75 88 Q80 86 85 88 Q80 93 75 88Z" fill="${O}" stroke="#c97c00" stroke-width="1.2"/>`
  };
  const sirip = (sisi, sudut, anim = '', depan = '') => {
    const x = sisi === 'ki' ? 42 : 118;
    return `<g transform="rotate(${sudut} ${x} 100)"><g class="${anim}" ${o(x, 100)}><ellipse cx="${x}" cy="121" rx="9" ry="21" fill="${B}" stroke="${G}" stroke-width="2.4"/>${depan}</g></g>`;
  };
  // badan penguin; isi: {w, mata, paruh, ki, ka, pipi, belakang, depan, kepala}
  const peng = s => {
    const w = W[s.w];
    return `<g class="${s.anim || ''}" ${o(80, 150)}>
<ellipse cx="66" cy="148" rx="11" ry="5" fill="${O}"/><ellipse cx="94" cy="148" rx="11" ry="5" fill="${O}"/>
${s.belakang || ''}
<path d="M80 32 C113 32 126 62 126 99 C126 131 108 148 80 148 C52 148 34 131 34 99 C34 62 47 32 80 32Z" fill="${B}" stroke="${G}" stroke-width="3"/>
<ellipse cx="80" cy="81" rx="31" ry="27" fill="${P}"/><ellipse cx="80" cy="121" rx="29" ry="25" fill="${P}"/>
<path d="M47 97 Q80 111 113 97 L114 107 Q80 122 46 107Z" fill="${w}" stroke="${G}" stroke-width="1.6"/><path d="M96 108 L110 105 L108 129 L97 126Z" fill="${w}" stroke="${G}" stroke-width="1.6"/>
<path d="M41 80 C41 28 119 28 119 80" stroke="${w}" stroke-width="7" fill="none" stroke-linecap="round"/>
<rect x="31" y="67" width="15" height="27" rx="6" fill="${w}" stroke="${G}" stroke-width="2"/><rect x="114" y="67" width="15" height="27" rx="6" fill="${w}" stroke="${G}" stroke-width="2"/>
${s.pipi ? `<ellipse cx="61" cy="88" rx="5" ry="3" fill="#ff8fab" opacity=".75"/><ellipse cx="99" cy="88" rx="5" ry="3" fill="#ff8fab" opacity=".75"/>` : ''}
${mata[s.mata || 'buka']}${paruh[s.paruh || 'biasa']}${s.kepala || ''}
${s.ki ?? sirip('ki', 18)}${s.ka ?? sirip('ka', -18)}${s.depan || ''}</g>`;
  };
  const teks = (t, x, y, n = 24, r = -6, f = '#fff', kls = '') => `<text class="${kls}" ${o(x, y)} x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" text-anchor="middle" font-size="${n}" font-weight="900" font-family="'Arial Black',Impact,system-ui,sans-serif" fill="${f}" stroke="${K}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
  const kilau = (x, y, s, d, f = '#ffe27a') => `<path class="kilau" style="transform-origin:${x}px ${y}px;animation-delay:${d}s" d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z" fill="${f}"/>`;
  const hati = (x, y, s, d) => `<path class="naik" style="transform-origin:${x}px ${y}px;animation-delay:${d}s" transform="translate(${x} ${y}) scale(${s})" d="M0 6 L-7 -1 A4 4 0 0 1 0 -6 A4 4 0 0 1 7 -1Z" fill="#ff4f7b" stroke="${K}" stroke-width="1"/>`;
  const svg = isi => `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg"><ellipse cx="80" cy="151" rx="40" ry="6" fill="#000" opacity=".25"/>${isi}</svg>`;

  const daftar = {
    halo: ['Halo', svg(peng({ w: 'biru', mata: 'senang', pipi: 1, ka: sirip('ka', -150, 'lambai') }) + teks('HALO!', 118, 30, 24, 8))],
    gg: ['GG', svg(kilau(22, 40, 9, 0) + kilau(140, 52, 7, .5) + kilau(30, 118, 6, 1) + peng({ w: 'hijau', mata: 'senang', pipi: 1, anim: 'lompat', ki: sirip('ki', 150, 'goyang1'), ka: sirip('ka', -150, 'goyang2') }) + teks('GG', 80, 26, 30, 0, '#ffe27a', 'denyut'))],
    ngakak: ['Ngakak', svg(`<g class="getar" ${o(80, 150)}>` + peng({ w: 'pink', mata: 'senang', paruh: 'buka', pipi: 1, kepala: `<path class="tetes" style="animation-delay:.2s" d="M58 84 q-4 8 0 10 q4 -2 0 -10Z" fill="#7fd0ff"/><path class="tetes" d="M102 84 q-4 8 0 10 q4 -2 0 -10Z" fill="#7fd0ff"/>`, ki: sirip('ki', 60), ka: sirip('ka', -60) }) + '</g>' + teks('WKWK', 80, 26, 26, -5))],
    sedih: ['Sedih', svg(peng({ w: 'biru', mata: 'sedih', paruh: 'kecil', anim: 'lesu', kepala: `<path class="tetes" d="M64 86 q-4 8 0 10 q4 -2 0 -10Z" fill="#7fd0ff"/><path class="tetes" style="animation-delay:.7s" d="M96 86 q-4 8 0 10 q4 -2 0 -10Z" fill="#7fd0ff"/>`, ki: sirip('ki', 6), ka: sirip('ka', -6) }) + `<path d="M22 30 Q30 18 40 26 Q50 16 58 28 Q66 30 60 38 L24 38 Q14 36 22 30Z" fill="#8aa3bd" stroke="${K}" stroke-width="2"/><path class="hujan" d="M30 44 l-3 8 M42 44 l-3 8 M54 44 l-3 8" stroke="#7fd0ff" stroke-width="2.4" stroke-linecap="round"/>`)],
    bug: ['Ada bug', svg(peng({ w: 'hijau', mata: 'kaget', paruh: 'buka', anim: 'getar', kepala: `<path d="M110 50 q-5 9 0 12 q5 -3 0 -12Z" fill="#7fd0ff" stroke="${K}" stroke-width="1"/>`, ki: sirip('ki', 140, 'goyang1'), ka: sirip('ka', -140, 'goyang2') }) + `<g class="jalan"><g transform="translate(0 138)"><path d="M-6 -5 l-6 -4 M-6 0 l-7 0 M-6 5 l-6 4 M6 -5 l6 -4 M6 0 l7 0 M6 5 l6 4" stroke="${K}" stroke-width="2"/><ellipse cx="0" cy="0" rx="9" ry="11" fill="#ff5a5a" stroke="${K}" stroke-width="2"/><path d="M0 -11 V11" stroke="${K}" stroke-width="1.6"/><circle cx="-4" cy="-2" r="2" fill="${K}"/><circle cx="4" cy="4" r="2" fill="${K}"/><circle cx="0" cy="-13" r="4" fill="${K}"/></g></g>` + teks('BUG!', 80, 26, 28, -4, '#ff6b6b'))],
    ngopi: ['Ngopi dulu', svg(peng({ w: 'pink', mata: 'tutup', pipi: 1, ki: sirip('ki', -38), ka: sirip('ka', 38), depan: `<path class="uap" d="M74 104 q-5 -7 0 -13 q5 -6 0 -12" stroke="#cfe6ff" stroke-width="3" fill="none" stroke-linecap="round"/><path class="uap" style="animation-delay:.8s" d="M86 104 q-5 -7 0 -13 q5 -6 0 -12" stroke="#cfe6ff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M96 114 q12 0 12 9 q0 9 -12 9" stroke="${K}" stroke-width="5" fill="none"/><path d="M96 114 q12 0 12 9 q0 9 -12 9" stroke="#fff" stroke-width="2.4" fill="none"/><rect x="64" y="106" width="34" height="32" rx="5" fill="#fff" stroke="${K}" stroke-width="2.4"/><rect x="64" y="114" width="34" height="7" fill="${W.pink}"/><text x="81" y="133" text-anchor="middle" font-size="9" font-weight="900" font-family="monospace" fill="${K}">&lt;/&gt;</text>` }) + teks('ngopi dulu', 80, 24, 20, -4))],
    deploy: ['Deploy', svg(`<g class="roket"><g transform="translate(130 120) rotate(35)"><path d="M0 -24 Q9 -12 9 6 L-9 6 Q-9 -12 0 -24Z" fill="#fff" stroke="${K}" stroke-width="2"/><circle cx="0" cy="-8" r="3.4" fill="${W.biru}" stroke="${K}" stroke-width="1.4"/><path d="M-9 0 L-15 10 L-9 8Z M9 0 L15 10 L9 8Z" fill="#ff6b6b" stroke="${K}" stroke-width="1.4"/><path class="api" d="M-6 7 Q0 24 6 7Z" fill="#ffb627"/></g></g>` + peng({ w: 'biru', mata: 'kaget', paruh: 'buka', anim: 'lompat', ki: sirip('ki', 30), ka: sirip('ka', -145, 'lambai') }) + teks('DEPLOY', 70, 26, 24, -6, '#ffe27a'))],
    tidur: ['Tidur', svg(peng({ w: 'hijau', mata: 'tutup', paruh: 'kecil', anim: 'napas', ki: sirip('ki', 8), ka: sirip('ka', -8), kepala: `<circle class="gelembung" ${o(86, 96)} cx="86" cy="96" r="5" fill="#cfe6ff" opacity=".8"/>` }) + `<g font-weight="900" font-family="'Arial Black',system-ui,sans-serif" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke"><text class="naik" x="112" y="46" font-size="16">z</text><text class="naik" style="animation-delay:.8s" x="122" y="34" font-size="22">z</text><text class="naik" style="animation-delay:1.6s" x="134" y="20" font-size="28">Z</text></g>`)],
    sayang: ['Sayang', svg(hati(30, 50, 1.5, 0) + hati(132, 60, 1.2, .7) + hati(42, 28, 1, 1.4) + hati(118, 30, 1.6, 2.1) + peng({ w: 'pink', mata: 'cinta', pipi: 1, anim: 'goyang', ki: sirip('ki', -20), ka: sirip('ka', 20), depan: `<path class="denyut" ${o(80, 118)} d="M80 132 L66 118 A8 8 0 0 1 80 106 A8 8 0 0 1 94 118Z" fill="#ff4f7b" stroke="${K}" stroke-width="2"/>` }))],
    mikir: ['Mikir', svg(peng({ w: 'biru', mata: 'atas', paruh: 'kecil', ki: sirip('ki', 18), ka: sirip('ka', 128) }) + teks('?', 124, 38, 34, 10, '#ffe27a', 'pop') + teks('?', 100, 22, 22, -10, '#fff', 'pop pop2'))],
    siap: ['Siap', svg(peng({ w: 'hijau', mata: 'buka', ki: sirip('ki', 6), ka: sirip('ka', 158, 'hormat') }) + teks('SIAP!', 80, 26, 26, -4, '#a5d66f'))],
    ngoding: ['Ngoding', svg(peng({ w: 'biru', mata: 'buka', ki: sirip('ki', -30, 'ketik'), ka: sirip('ka', 30, 'ketik ketik2'), depan: `<path d="M44 140 L116 140 L124 150 L36 150Z" fill="#5a6b80" stroke="${K}" stroke-width="2"/><path d="M48 104 L112 104 L116 140 L44 140Z" fill="#26364a" stroke="${K}" stroke-width="2.4"/><text class="denyut" ${o(80, 128)} x="80" y="129" text-anchor="middle" font-size="16" font-weight="900" font-family="monospace" fill="${W.biru}">&lt;/&gt;</text>` }) + kilau(26, 112, 6, .3, W.biru) + kilau(136, 96, 5, 1, W.biru))],
    selamat: ['Selamat', svg(['#ff6b6b:22', '#ffe27a:46', '#a5d66f:110', '#4db8ff:132', '#f29fb5:66', '#c9b0ff:96', '#ffb627:140', '#7fdcb5:30'].map((c, i) => { const [f, x] = c.split(':'); return `<rect class="konfeti" style="animation-delay:${(i * .27).toFixed(2)}s;transform-origin:${x}px 10px" x="${x}" y="6" width="6" height="10" rx="1" fill="${f}"/>`; }).join('') + peng({ w: 'pink', mata: 'senang', paruh: 'buka', pipi: 1, anim: 'lompat', ki: sirip('ki', 150, 'goyang1'), ka: sirip('ka', -150, 'goyang2') }) + teks('SELAMAT!', 80, 150, 22, -4, '#ffe27a'))],
    otw: ['OTW', svg(`<g class="garis"><path d="M6 80 H30 M2 100 H24 M8 120 H30" stroke="#cfe6ff" stroke-width="4" stroke-linecap="round"/></g><g transform="rotate(10 80 150)">` + peng({ w: 'hijau', mata: 'buka', anim: 'lari', ki: sirip('ki', 60, 'ayun1'), ka: sirip('ka', -60, 'ayun2') }) + '</g>' + teks('OTW', 112, 30, 28, -8, '#ffe27a'))],
    marah: ['Marah', svg(peng({ w: 'biru', mata: 'marah', paruh: 'buka', anim: 'getar', kepala: `<ellipse cx="80" cy="66" rx="24" ry="10" fill="#ff5a5a" opacity=".3"/>`, ki: sirip('ki', 40), ka: sirip('ka', -40) }) + `<g fill="#cfe6ff" stroke="${K}" stroke-width="1.6"><circle class="naik" cx="40" cy="34" r="8"/><circle class="naik" style="animation-delay:.6s" cx="122" cy="30" r="9"/><circle class="naik" style="animation-delay:1.2s" cx="30" cy="20" r="5"/></g>` + teks('!!', 80, 26, 30, 0, '#ff6b6b', 'denyut'))],
    makasih: ['Makasih', svg(`<g class="bungkuk" ${o(80, 150)}>` + peng({ w: 'pink', mata: 'tutup', pipi: 1, ki: sirip('ki', -32), ka: sirip('ka', 32) }) + '</g>' + kilau(30, 40, 7, 0, '#ff8fab') + kilau(134, 60, 6, .6, '#ff8fab') + teks('MAKASIH', 80, 26, 22, -4))]
  };

  const gaya = document.createElement('style');
  gaya.textContent = `
.stk{display:block;width:150px;height:150px;margin:4px 0}.stk svg{width:100%;height:100%;overflow:visible}
.stk *,.stkPil *{transform-box:view-box}
.stk .lompat,.stkPil .lompat{animation:sLompat .9s ease-in-out infinite}
.stk .goyang{animation:sGoyang 1.6s ease-in-out infinite alternate}
.stk .lambai{animation:sLambai .5s ease-in-out infinite alternate}
.stk .goyang1{animation:sLambai .45s ease-in-out infinite alternate}.stk .goyang2{animation:sLambai .45s ease-in-out .22s infinite alternate}
.stk .getar{animation:sGetar .18s linear infinite}
.stk .lesu{animation:sLesu 2.4s ease-in-out infinite alternate}
.stk .tetes{animation:sTetes 1.4s ease-in infinite}
.stk .hujan{animation:sHujan .7s linear infinite}
.stk .uap{animation:sUap 1.6s ease-out infinite}
.stk .roket{animation:sRoket 1.8s ease-in infinite}.stk .api{animation:sDenyut .15s linear infinite alternate}
.stk .napas{animation:sNapas 2.6s ease-in-out infinite alternate}.stk .gelembung{animation:sGelembung 2.6s ease-in-out infinite alternate}
.stk .naik{animation:sNaik 2.4s ease-out infinite}
.stk .denyut{animation:sDenyut .6s ease-in-out infinite alternate}
.stk .kilau{animation:sKilau 1.2s ease-in-out infinite}
.stk .pop{animation:sPop 1.8s ease-out infinite}.stk .pop2{animation-delay:.4s}
.stk .hormat{animation:sHormat 1.4s ease-in-out infinite}
.stk .ketik{animation:sKetik .22s ease-in-out infinite alternate}.stk .ketik2{animation-delay:.11s}
.stk .jalan{animation:sJalan 2.6s linear infinite}
.stk .konfeti{animation:sKonfeti 1.9s linear infinite}
.stk .lari{animation:sLompat .36s ease-in-out infinite}.stk .ayun1{animation:sAyun .36s ease-in-out infinite alternate}.stk .ayun2{animation:sAyun .36s ease-in-out .18s infinite alternate}
.stk .garis{animation:sGaris .36s linear infinite}
.stk .bungkuk{animation:sBungkuk 2.2s ease-in-out infinite}
@keyframes sLompat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes sGoyang{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
@keyframes sLambai{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}
@keyframes sGetar{0%,100%{transform:translate(0,0)}25%{transform:translate(-2px,1px)}50%{transform:translate(2px,-1px)}75%{transform:translate(-1px,-1px)}}
@keyframes sLesu{from{transform:translateY(0) scaleY(1)}to{transform:translateY(3px) scaleY(.97)}}
@keyframes sTetes{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(26px);opacity:0}}
@keyframes sHujan{from{transform:translateY(0);opacity:1}to{transform:translateY(12px);opacity:0}}
@keyframes sUap{0%{transform:translateY(4px);opacity:0}30%{opacity:.9}100%{transform:translateY(-16px);opacity:0}}
@keyframes sRoket{0%{transform:translate(0,10px);opacity:0}15%{opacity:1}100%{transform:translate(34px,-120px);opacity:0}}
@keyframes sNapas{from{transform:scale(1)}to{transform:scale(1.035,1.025)}}
@keyframes sGelembung{from{transform:scale(.4)}to{transform:scale(1.5)}}
@keyframes sNaik{0%{transform:translateY(10px);opacity:0}25%{opacity:1}100%{transform:translateY(-22px);opacity:0}}
@keyframes sDenyut{from{transform:scale(1)}to{transform:scale(1.14)}}
@keyframes sKilau{0%,100%{transform:scale(.3) rotate(0);opacity:.2}50%{transform:scale(1.1) rotate(45deg);opacity:1}}
@keyframes sPop{0%{transform:scale(0);opacity:0}20%{transform:scale(1.25);opacity:1}35%,85%{transform:scale(1);opacity:1}100%{transform:scale(1);opacity:0}}
@keyframes sHormat{0%,30%,100%{transform:rotate(0)}50%,80%{transform:rotate(-10deg)}}
@keyframes sKetik{from{transform:translateY(0)}to{transform:translateY(-5px)}}
@keyframes sJalan{0%{transform:translateX(18px)}50%{transform:translateX(142px)}50.01%{transform:translateX(142px) scaleX(-1)}100%{transform:translateX(18px) scaleX(-1)}}
@keyframes sKonfeti{0%{transform:translateY(-10px) rotate(0);opacity:0}10%{opacity:1}100%{transform:translateY(130px) rotate(540deg);opacity:0}}
@keyframes sAyun{from{transform:rotate(-28deg)}to{transform:rotate(28deg)}}
@keyframes sGaris{from{transform:translateX(10px);opacity:1}to{transform:translateX(-14px);opacity:.2}}
@keyframes sBungkuk{0%,25%,100%{transform:rotate(0)}45%,75%{transform:rotate(22deg)}}
.stkPil .stk{width:100%;height:auto;aspect-ratio:1;margin:0}
.stkPil .stk *{animation-play-state:paused}
.stkPil button:hover .stk *,.stkPil button:focus-visible .stk *{animation-play-state:running}
#stkPanel{position:absolute;right:16px;bottom:calc(100% + 6px);z-index:30;width:min(380px,calc(100vw - 32px));max-height:min(420px,60dvh);overflow:auto;background:var(--panel,#0b1a2b);border:1px solid var(--line,#1f3b5c);border-radius:8px;padding:10px;box-shadow:0 10px 40px #000a}
#stkPanel h3{margin:2px 4px 8px;font-size:13px;color:var(--amber,#ffcf70);font-weight:600}
#stkPanel .stkPil{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
#stkPanel .stkPil button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px 4px;min-height:0;border-color:transparent;font-size:11px;color:var(--dim,#8aa3bd);white-space:normal}
#stkPanel .stkPil button:hover,#stkPanel .stkPil button:focus-visible{border-color:var(--amber,#ffcf70);background:#ffffff0d;color:var(--text,#e6f1ff)}
@media(prefers-reduced-motion:reduce){.stk *{animation:none!important}}`;
  document.head.append(gaya);

  const gambar = id => {
    const d = document.createElement('div');
    d.className = 'stk'; d.setAttribute('role', 'img'); d.setAttribute('aria-label', 'Stiker ' + daftar[id][0]);
    d.innerHTML = daftar[id][1];
    return d;
  };
  const cek = t => { const m = /^\[stiker:([a-z]+)\]$/.exec(t || ''); return m && Object.hasOwn(daftar, m[1]) ? m[1] : null; };

  function pasang(tombol, pilih) {
    let panel = null;
    const tutup = () => { if (panel) { panel.remove(); panel = null; document.removeEventListener('pointerdown', luar, true); document.removeEventListener('keydown', esc, true); } };
    const luar = e => { if (panel && !panel.contains(e.target) && e.target !== tombol) tutup(); };
    const esc = e => { if (e.key === 'Escape') { e.preventDefault(); tutup(); tombol.focus(); } };
    tombol.onclick = () => {
      if (panel) return tutup();
      panel = document.createElement('div'); panel.id = 'stkPanel';
      const h = document.createElement('h3'); h.textContent = 'Stiker TIC';
      const g = document.createElement('div'); g.className = 'stkPil';
      for (const id of Object.keys(daftar)) {
        const b = document.createElement('button'); b.type = 'button'; b.title = daftar[id][0];
        b.append(gambar(id), daftar[id][0]);
        b.onclick = () => { tutup(); pilih(id); };
        g.append(b);
      }
      panel.append(h, g);
      tombol.closest('footer').append(panel);
      document.addEventListener('pointerdown', luar, true); document.addEventListener('keydown', esc, true);
      g.firstChild.focus({ preventScroll: true });
    };
  }

  window.ticStiker = { daftar, gambar, cek, pasang };
})();