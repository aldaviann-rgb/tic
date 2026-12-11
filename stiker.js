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

  const gaya2 = document.createElement('style');
  gaya2.textContent = `
.stk img{width:100%;height:100%;object-fit:contain;display:block;-webkit-user-drag:none}
.stk.kosong{display:grid;place-content:center;color:var(--dim,#8aa3bd);font-size:12px;border:1px dashed var(--line,#1f3b5c);border-radius:8px}
#stkPanel h3+.stkPil{margin-bottom:12px}
#stkPanel .stkBuat .plus{width:100%;aspect-ratio:1;display:grid;place-content:center;font-size:30px;color:var(--amber,#ffcf70);border:1px dashed var(--amber,#ffcf70);border-radius:8px}
#stkPanel .stkPil button{position:relative}
#stkPanel .stkHapus{position:absolute;top:0;right:0;width:22px;height:22px;min-height:0;padding:0;border-radius:50%;font-size:13px;line-height:1;display:none;background:#0b1a2b;border:1px solid var(--line,#1f3b5c);color:var(--dim,#8aa3bd)}
#stkPanel .stkPil button:hover .stkHapus,#stkPanel .stkPil button:focus-within .stkHapus,#stkPanel.ubah .stkHapus{display:block}
#stkPanel .stkAtas{display:flex;align-items:center;justify-content:space-between;margin:2px 4px 8px}
#stkPanel .stkAtas h3{margin:0}#stkPanel .stkAtas button{min-height:0;padding:2px 8px;font-size:12px}
#stkBuat{width:min(420px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}
#stkBuat .kanvas{display:flex;justify-content:center;margin:6px 0 12px}
#stkBuat canvas{width:220px;height:220px;border-radius:10px;touch-action:none;cursor:grab;background:repeating-conic-gradient(#1a2a3d 0 25%,#0e1b2b 0 50%) 0 0/20px 20px}
#stkBuat .baris{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}
#stkBuat label{font-size:13px;color:var(--dim,#8aa3bd);display:block;margin-top:8px}
#stkBuat input[type=text]{width:100%;margin-top:4px}
#stkBuat input[type=range]{flex:1;accent-color:var(--amber,#ffcf70)}
#stkBuat .pilih2 button{min-height:34px;padding:2px 12px;border-radius:17px;font-size:13px}
#stkBuat .pilih2 button.on{background:var(--amber,#ffcf70);border-color:var(--amber,#ffcf70);color:#00131f;font-weight:600}
#stkBuat .ket{font-size:12px;color:var(--dim,#8aa3bd);margin:4px 0 0}
#stkBuat .err{color:var(--red,#ff7b72);font-size:13px;min-height:1em;margin:8px 0 0}
#stkBuat .foot{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}`;
  document.head.append(gaya2);

  let grup = {};
  const ID = /^[-_A-Za-z0-9]{1,40}$/;
  const isiGrup = (d, id) => {
    const s = grup[id];
    d.replaceChildren(); d.classList.toggle('kosong', !s);
    if (s && typeof s.data === 'string' && /^data:image\/(webp|png);base64,/.test(s.data)) {
      const i = document.createElement('img'); i.alt = ''; i.src = s.data; i.draggable = false; d.append(i);
      d.setAttribute('aria-label', 'Stiker ' + (s.nama || ''));
    } else d.textContent = 'Stiker';
  };
  const gambar = id => {
    const d = document.createElement('div');
    d.className = 'stk'; d.setAttribute('role', 'img');
    if (id.startsWith('c:')) { d.dataset.c = id.slice(2); isiGrup(d, id.slice(2)); return d; }
    d.setAttribute('aria-label', 'Stiker ' + daftar[id][0]);
    d.innerHTML = daftar[id][1];
    return d;
  };
  const cek = t => {
    const m = /^\[stiker:(c:)?([-_A-Za-z0-9]{1,40})\]$/.exec(t || '');
    if (!m) return null;
    if (m[1]) return 'c:' + m[2];
    return Object.hasOwn(daftar, m[2]) ? m[2] : null;
  };
  function setGrup(v) {
    grup = v && typeof v === 'object' ? v : {};
    for (const d of document.querySelectorAll('.stk[data-c]')) isiGrup(d, d.dataset.c);
    segar?.();
  }
  let segar = null;

  /* ---------- pembuat stiker ---------- */
  function buatDialog(simpan) {
    const dl = document.createElement('dialog'); dl.id = 'stkBuat'; dl.setAttribute('aria-label', 'Buat stiker');
    dl.innerHTML = `<h2>Buat stiker</h2>
<div class="kanvas"><canvas width="256" height="256" aria-label="Pratinjau stiker"></canvas></div>
<div class="baris"><button type="button" class="main pilihFoto">Pilih foto</button><span class="ket">Geser foto di kotak untuk mengatur posisi.</span></div>
<input type="file" accept="image/*" hidden>
<label>Perbesar</label><div class="baris"><input type="range" class="zoom" min="1" max="3" step="0.01" value="1" aria-label="Perbesar"></div>
<label>Bentuk</label><div class="baris pilih2 bentuk"><button type="button" data-v="kotak">Kotak</button><button type="button" data-v="bulat">Bulat</button><button type="button" data-v="penuh">Utuh</button></div>
<label>Bingkai putih</label><div class="baris pilih2 bingkai"><button type="button" data-v="1">Ada</button><button type="button" data-v="0">Tanpa</button></div>
<label>Tulisan (opsional)<input type="text" class="teks" maxlength="24" placeholder="contoh: GAS!"></label>
<label>Nama stiker<input type="text" class="nama" maxlength="20" placeholder="contoh: Deni kaget"></label>
<p class="err" role="alert"></p>
<div class="foot"><button type="button" class="batal">Batal</button><button type="button" class="main simpan">Simpan stiker</button></div>`;
    document.body.append(dl);
    const q = s => dl.querySelector(s), cv = q('canvas'), x = cv.getContext('2d'), N = 256;
    let img = null, zoom = 1, px = 0, py = 0, bentuk = 'kotak', bingkai = '1';
    const pilihan = (sel, nilai, set) => { for (const b of q(sel).children) { b.classList.toggle('on', b.dataset.v === nilai); b.onclick = () => { set(b.dataset.v); pilihan(sel, b.dataset.v, set); lukis(); }; } };
    pilihan('.bentuk', bentuk, v => bentuk = v); pilihan('.bingkai', bingkai, v => bingkai = v);
    function jalur(c, pad) {
      c.beginPath();
      if (bentuk === 'bulat') c.arc(N / 2, N / 2, N / 2 - pad, 0, Math.PI * 2);
      else if (c.roundRect) c.roundRect(pad, pad, N - pad * 2, N - pad * 2, 28); else c.rect(pad, pad, N - pad * 2, N - pad * 2);
    }
    function lukis() {
      x.clearRect(0, 0, N, N);
      if (!img) { x.fillStyle = '#8aa3bd'; x.font = '600 16px system-ui,sans-serif'; x.textAlign = 'center'; x.fillText('Pilih foto dulu', N / 2, N / 2); return; }
      const pad = bingkai === '1' && bentuk !== 'penuh' ? 8 : 2;
      const w = img.naturalWidth, h = img.naturalHeight;
      const dasar = bentuk === 'penuh' ? Math.min((N - 4) / w, (N - 4) / h) : Math.max(N / w, N / h);
      const k = dasar * zoom, dw = w * k, dh = h * k;
      const ox = (N - dw) / 2 + px, oy = (N - dh) / 2 + py;
      x.save();
      if (bentuk !== 'penuh') {
        if (bingkai === '1') { jalur(x, 2); x.fillStyle = '#fff'; x.fill(); }
        jalur(x, pad); x.clip();
      }
      x.drawImage(img, ox, oy, dw, dh);
      x.restore();
      const t = q('.teks').value.trim();
      if (t) {
        let n = 38; x.font = `900 ${n}px "Arial Black",Impact,system-ui,sans-serif`;
        while (x.measureText(t).width > N - 24 && n > 14) { n -= 2; x.font = `900 ${n}px "Arial Black",Impact,system-ui,sans-serif`; }
        x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
        x.lineWidth = Math.max(4, n / 5); x.strokeStyle = '#000'; x.strokeText(t, N / 2, N - 20);
        x.fillStyle = '#fff'; x.fillText(t, N / 2, N - 20);
      }
    }
    // geser foto
    let tarik = null;
    cv.onpointerdown = e => { if (!img) return; cv.setPointerCapture(e.pointerId); tarik = { x: e.clientX, y: e.clientY, px, py }; cv.style.cursor = 'grabbing'; };
    cv.onpointermove = e => { if (!tarik) return; const k = N / cv.clientWidth; px = tarik.px + (e.clientX - tarik.x) * k; py = tarik.py + (e.clientY - tarik.y) * k; lukis(); };
    cv.onpointerup = cv.onpointercancel = () => { tarik = null; cv.style.cursor = ''; };
    q('.zoom').oninput = e => { zoom = +e.target.value; lukis(); };
    q('.teks').oninput = lukis;
    const file = q('input[type=file]');
    q('.pilihFoto').onclick = () => file.click();
    file.onchange = () => {
      const f = file.files[0]; file.value = ''; if (!f) return;
      const u = URL.createObjectURL(f), i = new Image();
      i.onload = () => { URL.revokeObjectURL(u); img = i; zoom = 1; px = py = 0; q('.zoom').value = 1; q('.err').textContent = ''; q('.pilihFoto').textContent = 'Ganti foto'; lukis(); };
      i.onerror = () => { URL.revokeObjectURL(u); q('.err').textContent = 'Foto ini tidak bisa dibuka. Coba JPG atau PNG.'; };
      i.src = u;
    };
    function ekspor() {
      for (const [mime, qs] of [['image/webp', [0.9, 0.8, 0.65, 0.5]], ['image/png', [1]]]) {
        for (const kualitas of qs) {
          const d = cv.toDataURL(mime, kualitas);
          if (d.startsWith('data:' + mime) && d.length <= 140000) return d;
          if (d.startsWith('data:' + mime) === false) break;
        }
      }
      const kecil = document.createElement('canvas'); kecil.width = kecil.height = 160;
      kecil.getContext('2d').drawImage(cv, 0, 0, 160, 160);
      const d = kecil.toDataURL('image/png');
      return d.length <= 140000 ? d : null;
    }
    q('.batal').onclick = () => dl.close();
    dl.addEventListener('close', () => dl.remove());
    q('.simpan').onclick = async () => {
      const e = q('.err'), nama = q('.nama').value.trim() || q('.teks').value.trim() || 'Stiker';
      if (!img) { e.textContent = 'Pilih foto dulu.'; return; }
      const data = ekspor();
      if (!data) { e.textContent = 'Stiker terlalu besar. Coba perkecil atau pilih foto lain.'; return; }
      const b = q('.simpan'); b.disabled = true; b.textContent = 'Menyimpan…'; e.textContent = '';
      try { await simpan({ nama: nama.slice(0, 20), data }); dl.close(); }
      catch { e.textContent = 'Stiker gagal disimpan. Coba lagi.'; b.disabled = false; b.textContent = 'Simpan stiker'; }
    };
    lukis();
    dl.showModal();
  }

  function pasang(tombol, pilih, opsi = {}) {
    let panel = null;
    const tutup = () => { if (panel) { panel.remove(); panel = null; segar = null; document.removeEventListener('pointerdown', luar, true); document.removeEventListener('keydown', esc, true); } };
    const luar = e => { if (panel && !panel.contains(e.target) && e.target !== tombol && !e.target.closest?.('#stkBuat')) tutup(); };
    const esc = e => { if (e.key === 'Escape' && !document.getElementById('stkBuat')) { e.preventDefault(); tutup(); tombol.focus(); } };
    const ubin = (isi, label, klik) => { const b = document.createElement('button'); b.type = 'button'; b.title = label; b.append(isi, label); b.onclick = klik; return b; };
    function bangun() {
      const atas = document.createElement('div'); atas.className = 'stkAtas';
      const h1 = document.createElement('h3'); h1.textContent = 'Stiker grup'; atas.append(h1);
      const g1 = document.createElement('div'); g1.className = 'stkPil';
      if (opsi.simpan) {
        const plus = document.createElement('div'); plus.className = 'plus'; plus.textContent = '+';
        const b = ubin(plus, 'Buat stiker', () => buatDialog(opsi.simpan)); b.classList.add('stkBuat'); g1.append(b);
      }
      const daftarGrup = Object.entries(grup).filter(([id, v]) => ID.test(id) && v && typeof v.data === 'string').sort((a, b) => (b[1].at || 0) - (a[1].at || 0));
      for (const [id, v] of daftarGrup) {
        const b = ubin(gambar('c:' + id), String(v.nama || 'Stiker'), () => { tutup(); pilih('c:' + id); });
        if (opsi.bolehHapus?.(v)) {
          const x = document.createElement('span'); x.className = 'stkHapus'; x.textContent = '×'; x.title = 'Hapus stiker'; x.setAttribute('role', 'button');
          x.onclick = ev => { ev.stopPropagation(); if (x.dataset.ok) { opsi.hapus?.(id); } else { x.dataset.ok = 1; x.textContent = '?'; setTimeout(() => { delete x.dataset.ok; x.textContent = '×'; }, 3000); } };
          b.append(x);
        }
        g1.append(b);
      }
      const h2 = document.createElement('h3'); h2.textContent = 'Stiker TIC';
      const g2 = document.createElement('div'); g2.className = 'stkPil';
      for (const id of Object.keys(daftar)) g2.append(ubin(gambar(id), daftar[id][0], () => { tutup(); pilih(id); }));
      panel.replaceChildren(atas, g1, h2, g2);
    }
    tombol.onclick = () => {
      if (panel) return tutup();
      panel = document.createElement('div'); panel.id = 'stkPanel';
      bangun(); segar = () => { if (panel) bangun(); };
      tombol.closest('footer').append(panel);
      document.addEventListener('pointerdown', luar, true); document.addEventListener('keydown', esc, true);
      panel.querySelector('button')?.focus({ preventScroll: true });
    };
  }

  window.ticStiker = { daftar, gambar, cek, pasang, setGrup };
})();