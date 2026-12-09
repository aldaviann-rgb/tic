<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,interactive-widget=resizes-content">
<meta name="theme-color" content="#020812">
<link rel="manifest" href="manifest.json"><link rel="apple-touch-icon" href="ikon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="TIC"><meta name="robots" content="noindex">
<title>TIC - The Inner Circle</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23020812'/%3E%3Cpath d='M8 9l7 7-7 7M17 23h8' stroke='%234db8ff' stroke-width='3' fill='none'/%3E%3C/svg%3E">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&display=swap">
<style>
:root{--bg:#020812;--panel:#071729;--line:#1b4468;--text:#e6f1fb;--dim:#8fadc6;--amber:#4db8ff;--red:#ff8b70;--green:#a5d66f;color-scheme:dark} html .main,html #banner{color:#00131f}
footer #form{flex-wrap:nowrap} footer #tulis{flex:1 1 0;min-width:0;position:relative;display:flex} footer #input{flex:1 1 0;padding-right:46px} footer #form button{flex:none;width:44px;height:42px;padding:0;margin:0;font-size:0;display:grid;place-content:center} footer #form button::before{content:"";width:22px;height:22px;background:currentColor;-webkit-mask:var(--i) center/contain no-repeat;mask:var(--i) center/contain no-repeat}
footer #photo{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M3 7h4l2-3h6l2 3h4v13H3z'/%3E%3Ccircle cx='12' cy='13' r='4'/%3E%3C/svg%3E")}
footer #form #stiker{position:absolute;right:1px;bottom:0;width:42px;border:0;background:none;color:var(--dim)} footer #form #stiker:hover{color:var(--amber)}
footer #stiker{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M20 12V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h7z'/%3E%3Cpath d='M20 12h-5a3 3 0 0 0-3 3v5'/%3E%3Cpath d='M8.5 9.5h.01M15.5 9.5h.01M8.5 14c1 1 2.5 1 3.5 1'/%3E%3C/svg%3E")}
footer #mic{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Crect x='9' y='2' width='6' height='12' rx='3'/%3E%3Cpath d='M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8'/%3E%3C/svg%3E")}
footer #send,footer #recBar:not([hidden])~#form #mic{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M2 3l20 9-20 9 3-8 9-1-9-1z'/%3E%3C/svg%3E")}
footer #recBar:not([hidden])~#form #mic{background:var(--red);border-color:var(--red);color:#00131f} footer #recBar:not([hidden])~#form #send{display:none}
*{box-sizing:border-box}
#fx{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
body::before,body::after{content:"";position:fixed;z-index:-2;width:110vmax;height:80vmax;pointer-events:none;will-change:transform}
body::before{left:-60vmax;top:-30vmax;background:radial-gradient(closest-side,#0d4a8ccc,transparent);animation:asap1 16s ease-in-out infinite alternate}
body::after{right:-60vmax;bottom:-40vmax;background:radial-gradient(closest-side,#0b58b0cc,transparent);animation:asap2 21s ease-in-out infinite alternate}
@keyframes asap1{to{transform:translate(45vw,40vh) scale(1.15)}}
@keyframes asap2{to{transform:translate(-45vw,-35vh) scale(.85)}}
@keyframes napas{from{opacity:1}to{opacity:.78}}
@media(prefers-reduced-motion:reduce){body::before,body::after,#gate::before,.new{animation:none!important}}
[hidden]{display:none!important}
html,body{height:100%;margin:0}
body{background:var(--bg);color:var(--text);font:15px/1.55 "IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace;height:100dvh;display:flex;flex-direction:column;overflow:hidden}
button,input,textarea{font:inherit;color:inherit}
button{background:none;border:1px solid var(--line);border-radius:4px;padding:8px 14px;min-height:42px;cursor:pointer;white-space:nowrap}
button:hover{border-color:var(--amber)}
button:disabled{opacity:.5;cursor:default}
.main{background:var(--amber);border-color:var(--amber);font-weight:600}
:focus-visible{outline:2px solid var(--amber);outline-offset:2px}
.plain{border:0;padding:4px 8px;min-height:32px;color:var(--dim)}
.plain:hover{color:var(--amber)}
a{color:var(--amber)}
#banner{background:var(--amber);padding:8px 16px;font-size:13px}
#gate{flex:1;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%;padding:65dvh 24px 20px;overflow:auto;text-align:center}
#gate::before{content:"";position:fixed;inset:0;max-width:none;z-index:-1;background-color:#000;background-image:linear-gradient(#000,#000),url(login.png),url(login.jpg),url(login.jpeg),url(login.webp);background-repeat:no-repeat;background-position:center 72%,center,center,center,center;background-size:24px 12%,auto 100%,auto 100%,auto 100%,auto 100%;animation:napas 5s ease-in-out infinite alternate}
#gate>*,#gate::after{position:relative;z-index:1}
#gate>*{flex-shrink:0;max-width:440px}
#gate h1{font-size:25px;line-height:1.15;margin:0;color:var(--amber);overflow-wrap:anywhere}
#gate p{margin:0;overflow-wrap:anywhere}
#gate p:empty{display:none}
#gate button{width:100%;max-width:260px}
#gate::after{content:"TIC. Copyright © 2026 alif-utama";color:#93acc1;font-size:13px}
#gateErr,.err{color:var(--red)}
#app{position:relative;z-index:1;flex:1;min-height:0;display:flex}
#main{flex:1;min-width:0;display:flex;flex-direction:column}
#chans{width:220px;flex:none;display:flex;flex-direction:column;background:#06121fcc;border-right:1px solid var(--line);overflow:auto;padding-bottom:12px}
#chans h2{font-size:16px;color:var(--amber);padding:14px 16px;margin:0;border-bottom:1px solid var(--line);white-space:nowrap}
#grups{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px 0}
#grups button{min-height:34px;padding:4px 10px;font-size:13px;border-radius:17px}
#grups button.on{background:var(--amber);border-color:var(--amber);color:#00131f;font-weight:600}
#chans .lbl{display:block;font-size:11px;letter-spacing:.08em;color:var(--dim);padding:16px 16px 6px}
.chan{display:flex;align-items:center;gap:8px;width:calc(100% - 16px);margin:1px 8px;padding:6px 10px;min-height:36px;border:0;border-radius:4px;text-align:left;color:var(--dim)}
.chan::before{content:"#";opacity:.7}
.chan span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}
.chan:hover{color:var(--text);background:#0b223b}
.chan.on{background:#0d2f52;color:var(--text)}
.chan .n{background:var(--red);color:#00131f;border-radius:9px;font-size:11px;padding:0 6px}
.chan .del{display:none;font-size:12px;color:var(--dim);padding:0 4px}
.chan:hover .del,.chan.on .del{display:inline}
.chan .del:hover{color:var(--red)}
#chAdd{display:flex;gap:6px;margin:8px}
#chAdd input{flex:1;min-width:0;background:var(--bg);border:1px solid var(--line);border-radius:4px;padding:6px 8px;font-size:14px}
#chAdd button{min-height:34px;padding:0 10px}
#chErr{margin:0 16px;font-size:12px;color:var(--red)}
#chBtn{display:none;width:44px;padding:0;font-size:18px}
#shade{display:none}
@media(max-width:800px){
 #chBtn{display:grid;place-content:center}
 #chans{position:fixed;left:0;top:0;bottom:0;z-index:20;width:260px;background:#06121f;transform:translateX(-105%);transition:transform .2s}
 #app.laci #chans{transform:none}
 #app.laci #shade{display:block;position:fixed;inset:0;z-index:15;background:#000a}
 .chan .del{display:inline}
}
header{display:flex;align-items:center;gap:12px;padding:10px max(16px,env(safe-area-inset-left));border-bottom:1px solid var(--line)}
header strong{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--amber);font-size:18px}
header small{color:var(--dim);font-size:13px;font-weight:400;margin-left:6px;white-space:nowrap}
#judul{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start}#judul strong{max-width:100%}
#peopleBtn{border:0;padding:2px 0 0;min-height:0;background:none;font-size:13px;color:var(--dim);display:flex;align-items:center;gap:6px}#peopleBtn::before{content:"";width:9px;height:9px;border-radius:50%;background:#3ba55d}#peopleBtn:hover{color:var(--text)}
#callBtn,#findBtn{border:0;background:none;color:var(--dim);border-radius:50%}#callBtn:hover,#findBtn:hover{color:var(--text);background:#ffffff10}#callBtn::before{width:24px;height:24px}#findBtn::before{width:24px;height:24px}
#callBtn{width:44px;padding:0;font-size:0;display:grid;place-content:center}
#callBtn::before{content:"";width:22px;height:22px;background:currentColor;--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z'/%3E%3C/svg%3E");-webkit-mask:var(--i) center/contain no-repeat;mask:var(--i) center/contain no-repeat}
#findBtn{width:44px;padding:0;font-size:0;display:grid;place-content:center}
#findBtn::before{content:"";width:20px;height:20px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cpath d='M15.5 15.5L21 21'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cpath d='M15.5 15.5L21 21'/%3E%3C/svg%3E") center/contain no-repeat}
.ment{color:#ffcf70;background:#ffcf7022;border-radius:3px;padding:0 3px}
.row.tag{background:#ffcf700d;box-shadow:inset 3px 0 #ffcf70}
.edited{color:var(--dim);font-size:11px}
footer{position:relative}
#mentBox{position:absolute;bottom:100%;left:16px;width:min(340px,calc(100% - 32px));margin-bottom:6px;background:var(--panel);border:1px solid var(--line);border-radius:6px;padding:4px;z-index:5;box-shadow:0 8px 24px #000a}
#mentBox button{display:flex;gap:10px;align-items:center;width:100%;border:0;min-height:36px;text-align:left}
#mentBox button.on{background:#0d2f52}
#mentBox small{color:var(--dim);font-size:12px;margin-left:auto}
#find{width:min(560px,calc(100vw - 32px))}
#findInfo{margin:10px 0 6px;font-size:13px;color:var(--dim)}
#hasil{list-style:none;margin:0 0 12px;padding:0;max-height:55dvh;overflow:auto}
#hasil li{display:block;min-height:0}
#hasil button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);border-radius:0;padding:8px 4px;white-space:normal;overflow-wrap:anywhere}
#hasil button:hover{background:#0b223b}
#hasil small{display:block;color:var(--dim);font-size:12px;margin-bottom:2px}
#hasil mark{background:#4db8ff44;color:inherit;border-radius:2px}
.kedip{animation:kedip 2.4s ease-out}
@keyframes kedip{0%,50%{background:#4db8ff33}}
#callBar{background:var(--panel);border-bottom:1px solid var(--line);padding:10px 16px;max-height:50dvh;overflow:auto}
.line{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
#callText{flex:1;min-width:120px}
#tiles{display:flex;flex-wrap:wrap;gap:8px}
#tiles:not(:empty){margin:10px 0}
.tile{flex:1 1 100px;max-width:220px;min-height:56px;background:var(--bg);border:1px solid var(--line);border-radius:4px;padding:8px;display:flex;flex-direction:column;justify-content:center;overflow-wrap:anywhere}
.tile video{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:3px;margin-bottom:6px;background:#000}
.tile.me video{transform:scaleX(-1)}
.tile small{color:var(--dim)}
#callCtl{justify-content:center;gap:16px}
#callCtl button{width:52px;height:52px;padding:0;border-radius:50%;font-size:0;display:grid;place-content:center}
#callCtl button::before{content:"";width:24px;height:24px;background:currentColor;-webkit-mask:var(--i) center/contain no-repeat;mask:var(--i) center/contain no-repeat}
#callCtl .mati{color:var(--red);border-color:var(--red)}
#callMic{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v4M8 22h8'/%3E%3C/svg%3E")}
#callMic.mati{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v4M8 22h8M3 2l18 20'/%3E%3C/svg%3E")}
#callCam{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 6h13v12H2zM15 11l7-4v10l-7-4'/%3E%3C/svg%3E")}
#callCam.mati{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 6h13v12H2zM15 11l7-4v10l-7-4M3 2l18 20'/%3E%3C/svg%3E")}
#callCtl #callEnd{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M1 14c0-9 22-9 22 0v2l-6 1-1-4q-4-1.5-8 0l-1 4-6-1z'/%3E%3C/svg%3E");background:var(--red);border-color:var(--red);color:#00131f}
#log{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:12px 0}
#empty{padding:24px 16px;max-width:60ch;margin:auto;color:var(--dim)}
#older{display:block;margin:0 auto 12px}
.row{position:relative;padding:8px 16px 3px 58px;margin-top:8px;line-height:1.45}
.row.lanjut{padding-top:2px;margin-top:0}
.row:hover,.row.sel{background:#ffffff08}
.row[data-day]{margin-top:0}
.row[data-day]::before{content:attr(data-day);display:block;margin:10px -16px 14px -58px;text-align:center;color:var(--dim);font-size:12px;font-weight:600;background:linear-gradient(to right,var(--line) calc(50% - 110px),transparent calc(50% - 110px),transparent calc(50% + 110px),var(--line) calc(50% + 110px)) center/100% 1px no-repeat}
.pp{position:absolute;left:16px;margin-top:1px;cursor:pointer}.pp .ava{width:30px;height:30px;font-size:13px}
.row.lanjut .pp,.row.lanjut .meta{display:none}
.jam{display:none;position:absolute;left:8px;width:44px;text-align:center;color:var(--dim);font-size:10px;line-height:22px}
.row.lanjut:hover .jam,.row.lanjut.sel .jam{display:block}
.meta{display:flex;align-items:baseline;gap:8px;min-width:0}
.new{animation:masuk .3s ease-out}
@keyframes masuk{from{opacity:0;transform:translateY(8px)}}
.nick{font-weight:600;font-size:15px;line-height:20px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nick:hover{text-decoration:underline}
.time{color:var(--dim);font-size:11px;white-space:nowrap}
.body{overflow-wrap:anywhere;min-width:0}
.txt{white-space:pre-wrap}
.txt kbd{font:inherit;background:#0d2f52;color:#8fd0e8;border-radius:3px;padding:0 5px}
.kode{border:1px solid var(--line);border-radius:5px;background:var(--bg);margin:4px 0;max-width:640px;font-size:13px;white-space:normal}
.kode>div{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--line);padding:0 4px 0 12px;color:var(--dim)}
.kode .plain{color:var(--amber)}
.kode pre{margin:0;padding:8px 12px;overflow:auto;max-height:420px;font:inherit;line-height:1.6;white-space:pre;overflow-wrap:normal;tab-size:2}
.kw{color:#c9b0ff}.fn{color:#4db8ff}.st{color:#a5d66f}.nu{color:#ffcf70}.co{color:#7f9db6}
.quote{color:var(--dim);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.body img{display:block;max-width:min(100%,360px);max-height:340px;border-radius:4px;margin:6px 0;cursor:zoom-in}
.body audio{display:block;width:min(100%,300px);height:40px;margin:6px 0}
.wait{color:var(--dim)}
.acts{position:absolute;right:16px;top:0;background:var(--panel);display:none;font-size:13px}
.row:focus-within .acts,.row.sel .acts{display:flex}
@media(hover:hover){.row:hover .acts{display:flex}}
#bar{display:flex;gap:18px;padding:3px 16px max(3px,env(safe-area-inset-bottom));font-size:12px;background:#0b3a6e;white-space:nowrap}
#typing{flex:1;min-width:0;text-align:right;overflow:hidden;text-overflow:ellipsis}
#net.putus{color:#ffc2b3;font-weight:600}
footer{border-top:1px solid var(--line);padding:10px 16px;background:var(--panel)}
#replyBar,#recBar{display:flex;align-items:center;gap:10px;padding-bottom:8px;font-size:13px}
#replyBar span,#recBar span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#recBar span{color:var(--red)}
#form{display:flex;gap:8px;align-items:flex-end}
#input{min-width:0;resize:none;height:42px;max-height:140px;background:var(--bg);border:1px solid var(--line);border-radius:4px;padding:8px 12px;font-size:16px;line-height:24px;caret-color:var(--amber);caret-shape:block}
dialog{background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:6px;padding:20px;width:min(440px,calc(100vw - 32px));max-height:85dvh}
dialog::backdrop{background:#000a}
dialog h2{font-size:17px;margin:0 0 8px;color:var(--amber)}
dialog section{margin-bottom:22px}
dialog form{display:flex;gap:8px}
dialog input{flex:1;min-width:0;background:var(--bg);border:1px solid var(--line);border-radius:4px;padding:8px 12px;font-size:16px}
dialog ul{list-style:none;margin:0 0 10px;padding:0}
dialog li{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:36px}
dialog li span:first-child{min-width:0;overflow-wrap:anywhere}
.on{color:var(--green)}.off{color:var(--dim)}
.foot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}
#zoom{width:auto;max-width:96vw;max-height:94dvh;padding:0;border:0;background:none}
#zoom img{display:block;max-width:96vw;max-height:92dvh}
@media(max-width:480px){header small{display:none}}

footer #form{align-items:flex-end;gap:8px}
footer #form>button{width:42px;height:42px;border-radius:50%;background:var(--bg)}
footer #form #plus{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 4v16M4 12h16'/%3E%3C/svg%3E");transition:transform .2s}
footer #form #plus[aria-expanded=true]{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='2' y='5' width='20' height='14' rx='3'/%3E%3Cpath d='M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 16h8'/%3E%3C/svg%3E")}
footer #input{border-radius:21px;padding-left:16px}
footer #form #photo{--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 7h4l2-3h6l2 3h4v13H3z'/%3E%3Ccircle cx='12' cy='13' r='4'/%3E%3C/svg%3E")}
footer #form #mic,footer #form #send{background:var(--amber);border-color:var(--amber);color:#00131f}
footer #form #send,footer #form #video{display:none}
footer #form.isi #send{display:grid} footer #form.isi #mic,footer #form.isi #photo{display:none}
#lampiran{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 6px;padding:18px 4px 8px}
#lampiran[hidden]{display:none}
#lampiran button{display:flex;flex-direction:column;align-items:center;gap:8px;border:0;padding:0;min-height:0;font-size:13px;color:var(--text);background:none;white-space:normal}
#lampiran i{width:60px;height:60px;border-radius:50%;background:#ffffff12;display:grid;place-content:center;transition:background .15s}
#lampiran button:hover i,#lampiran button:focus-visible i{background:#ffffff22}
#lampiran i::before{content:"";width:28px;height:28px;background:var(--c);-webkit-mask:var(--i) center/contain no-repeat;mask:var(--i) center/contain no-repeat}
#lpFoto{--c:#4db8ff;--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='5' width='18' height='15' rx='2'/%3E%3Ccircle cx='9' cy='10' r='1.6'/%3E%3Cpath d='M21 16l-5-5-9 9'/%3E%3C/svg%3E")}
#lpKamera{--c:#e6f1fb;--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 7h4l2-3h6l2 3h4v13H3z'/%3E%3Ccircle cx='12' cy='13' r='4'/%3E%3C/svg%3E")}
#lpVideo{--c:#f29fb5;--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='2' y='5' width='14' height='14' rx='2'/%3E%3Cpath d='M16 10l6-3v10l-6-3z'/%3E%3C/svg%3E")}
#code{--c:#ffcf70;--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 6l-5 6 5 6M17 6l5 6-5 6M14 4l-4 16'/%3E%3C/svg%3E")}
#lpStiker{--c:#a5d66f;--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 12V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h7z'/%3E%3Cpath d='M20 12h-5a3 3 0 0 0-3 3v5'/%3E%3C/svg%3E")}

.ava{flex:none;width:32px;height:32px;border-radius:50%;display:inline-grid;place-content:center;overflow:hidden;font-weight:700;font-size:14px;color:#00131f;background:var(--dim)}
.ava img{width:100%;height:100%;object-fit:cover;display:block}
.ava.besar{width:96px;height:96px;font-size:40px}
#editProfil{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:10px 12px;white-space:normal}
#editProfil .ava{width:48px;height:48px;font-size:20px}
.pfTeks{flex:1;min-width:0;display:flex;flex-direction:column}.pfTeks b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pfTeks small{color:var(--dim);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pfEdit{color:var(--amber);font-size:13px}
.orang{display:flex;align-items:center;gap:10px;border:0;background:none;padding:4px 0;min-height:0;min-width:0;text-align:left;white-space:normal}
.orang span{min-width:0;overflow-wrap:anywhere}
.pfFoto{display:flex;align-items:center;gap:18px;margin:6px 0 16px}.pfAksi{display:flex;flex-direction:column;align-items:flex-start;gap:6px}
#pfForm{flex-direction:column;gap:6px}#pfForm label{font-size:13px;color:var(--dim);margin-top:6px}
#pfBio{resize:none;background:var(--bg);border:1px solid var(--line);border-radius:4px;padding:8px 12px;font-size:16px;line-height:22px}
#pfSisa{align-self:flex-end;color:var(--dim);font-size:12px}#pfForm .foot{margin-top:10px;justify-content:flex-end}
#lihat{text-align:center;width:min(360px,calc(100vw - 32px))}.lhAtas{display:flex;justify-content:center;margin:4px 0 12px}
#lihat h2{color:var(--text);font-size:20px;margin:0 0 4px;overflow-wrap:anywhere}#lhStatus{margin:0 0 12px;font-size:13px}#lhBio{margin:0 0 18px;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--text)}#lhBio.kosong{color:var(--dim)}
#lihat .foot{justify-content:center}
.nick{cursor:pointer}

#chans{padding-bottom:0}
#saya{margin-top:auto;position:sticky;bottom:0;display:flex;align-items:center;gap:4px;padding:8px 8px max(8px,env(safe-area-inset-bottom));background:#041020;border-top:1px solid var(--line)}
#sayaBtn{flex:1;min-width:0;display:flex;align-items:center;gap:8px;border:0;padding:4px 6px;text-align:left;background:none;white-space:nowrap}
#sayaBtn:hover,#gear:hover{background:#ffffff10}
#sayaBtn .ava{width:32px;height:32px}#sayaBtn small{font-size:11px}
#gear{flex:none;width:40px;height:40px;min-height:0;padding:0;border:0;font-size:0;display:grid;place-content:center;color:var(--dim);border-radius:50%}
#gear::before{content:"";width:22px;height:22px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3Cpath d='M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3Cpath d='M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'/%3E%3C/svg%3E") center/contain no-repeat}
#setelan{width:min(880px,96vw);height:min(640px,92dvh);max-height:none;padding:0;overflow:hidden}
#setelan[open]{display:flex}
.stMenu{flex:none;width:210px;display:flex;flex-direction:column;gap:2px;padding:18px 10px;background:#041020;border-right:1px solid var(--line);overflow:auto}
.stMenu h2{padding:0 10px;margin-bottom:12px}
.stMenu button{border:0;text-align:left;padding:8px 12px;min-height:38px;color:var(--dim)}
.stMenu button:hover{background:#ffffff0d;color:var(--text)}
.stMenu button.on{background:#4db8ff22;color:var(--text);font-weight:600}
.stMenu .stX{margin-top:auto;border:1px solid var(--line);text-align:center}
.stIsi{flex:1;min-width:0;overflow:auto;padding:22px 26px}
.stIsi [data-panel]{display:none;max-width:520px}.stIsi [data-panel].on{display:block}
.stIsi h2{font-size:20px;margin-bottom:14px}
.stIsi h3{font-size:14px;margin:22px 0 4px;color:var(--text)}
.stIsi section{margin:0}.stIsi section h2{font-size:14px;margin:22px 0 8px;color:var(--text)}
.stKet{margin:0 0 8px;font-size:13px;color:var(--dim)}
#stBalik{display:none;margin:-8px 0 8px -8px}
.stKartu{display:flex;align-items:center;gap:16px;padding:16px;border:1px solid var(--line);border-radius:8px;background:#041020;margin-bottom:12px}
.stKartu .ava{width:72px;height:72px;font-size:30px}.stKartu .pfTeks b{font-size:17px}.stKartu .pfTeks small{white-space:normal}
#editProfil{margin-bottom:8px}
.pilih{display:flex;flex-wrap:wrap;gap:6px}.pilih button{min-height:36px;padding:4px 14px;border-radius:18px;font-size:13px}
.pilih button.on{background:var(--amber);border-color:var(--amber);color:#00131f;font-weight:600}
#grupList{display:flex;flex-direction:column;gap:6px}#grupList button{text-align:left;display:flex;justify-content:space-between}
#grupList button.on{border-color:var(--amber);color:var(--amber);font-weight:600}
.stEmail{margin:0 0 18px;overflow-wrap:anywhere}
.bahaya{border-color:var(--red);color:var(--red)}.bahaya:hover{background:var(--red);color:#00131f;border-color:var(--red)}
#bahasaSini section{margin:0}#bahasaSini h2{font-size:14px;margin:0 0 8px;color:var(--text)}
@media(max-width:700px){
 #setelan{width:100vw;height:100dvh;max-width:none;border:0;border-radius:0;margin:0}
 .stMenu{width:100%;border:0;padding:max(18px,env(safe-area-inset-top)) 12px 18px}
 .stMenu button{min-height:48px;font-size:16px;border-bottom:1px solid var(--line);border-radius:0}
 .stMenu button.on{background:none;font-weight:400;color:var(--dim)}
 .stMenu .stX{border-radius:4px}
 .stIsi{display:none;padding:max(16px,env(safe-area-inset-top)) 18px 24px}
 #setelan.masuk .stMenu{display:none}#setelan.masuk .stIsi{display:block}#stBalik{display:inline-block}
}
html[data-teks=kecil] #log{font-size:13px}html[data-teks=kecil] .nick{font-size:13px}
html[data-teks=besar] #log{font-size:18px}html[data-teks=besar] .nick{font-size:17px}
html.hemat #fx{display:none}html.hemat body::before,html.hemat body::after{animation:none}
html.stkDiam .stk *{animation-play-state:paused}html.stkDiam .stk:hover *,html.stkDiam .row.sel .stk *{animation-play-state:running}

#muat{position:fixed;inset:0;z-index:999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:radial-gradient(circle at 25% 50%,#06264a,#020812 70%);transition:opacity .5s}
#muat.pergi{opacity:0;pointer-events:none}
#muat svg{height:min(84dvh,145vw);width:auto;max-width:100vw}
#muat .garis path{fill:none;stroke:#1d4f7a;stroke-width:1.6}
#muat .arus{fill:none;stroke:#aee8ff;stroke-width:2.8;stroke-linecap:round;stroke-dasharray:22 calc(var(--L) * 1px);stroke-dashoffset:22;opacity:0;animation:mAlir var(--d) linear var(--t) infinite}
@keyframes mAlir{0%{stroke-dashoffset:22;opacity:1}88%{opacity:1}100%{stroke-dashoffset:calc(var(--L) * -1px);opacity:0}}
#muat .daun{opacity:.4;animation:mDaun var(--d) linear var(--t) infinite}
#muat .daun text{font-family:"IBM Plex Mono",ui-monospace,monospace;font-weight:700}
@keyframes mDaun{0%,84%{opacity:.4}92%{opacity:1;filter:drop-shadow(0 0 6px #9fe3ff)}100%{opacity:.85}}
#muat .nama{fill:#9fc3e0;font:9.5px "IBM Plex Mono",ui-monospace,monospace}
#muat .hub rect{fill:#071d33;stroke:#4db8ff;stroke-width:1.6}
#muat .hub text{fill:#aee8ff;font:700 12px "IBM Plex Mono",ui-monospace,monospace}
#muat .hub{animation:mHub 1.4s ease-in-out var(--t) infinite alternate}
@keyframes mHub{from{opacity:.75}to{opacity:1;filter:drop-shadow(0 0 5px #4db8ff)}}
#muat .lbg{fill:#03152b}
#muat .lbl{fill:#cfe6ff;font:12px "IBM Plex Mono",ui-monospace,monospace}
#muat .akar rect{fill:#071d33;stroke:#4db8ff;stroke-width:2;animation:mAkar 1.1s ease-in-out infinite alternate}
@keyframes mAkar{from{filter:drop-shadow(0 0 2px #4db8ff)}to{filter:drop-shadow(0 0 14px #4db8ff)}}
#muat .judul{fill:#4db8ff;font:700 16px "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.25em}
#muat .mTeks{margin:0;color:#8fadc6;font:13px "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.2em}
#muat .mTeks span{animation:mKedip 1s steps(1) infinite}@keyframes mKedip{50%{opacity:0}}
@media(prefers-reduced-motion:reduce){#muat *{animation:none!important}#muat .arus{display:none}}

.stKontak{margin-top:auto;display:flex;justify-content:center;gap:14px;padding:16px 0 6px}
.stKontak a{width:42px;height:42px;border-radius:50%;display:grid;place-content:center;transition:transform .15s,filter .15s}
.stKontak a[hidden]{display:none}
.stKontak a:hover{transform:translateY(-2px);filter:brightness(1.15)}
.stKontak a::before{content:"";width:22px;height:22px;background:#fff;-webkit-mask:var(--i) center/contain no-repeat;mask:var(--i) center/contain no-repeat}
#kWa{background:#25d366;--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 20l1.3-3.9A8.5 8.5 0 1 1 8 19z'/%3E%3Cpath d='M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z' fill='black' stroke-width='1'/%3E%3C/svg%3E")}
#kTg{background:#2aabee;--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 4L3 11l6 2 2 6 3-4 4 3z'/%3E%3Cpath d='M9 13l9-6'/%3E%3C/svg%3E")}
#kGh{background:#24292f;border:1px solid var(--line);--i:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='6' cy='5' r='2'/%3E%3Ccircle cx='6' cy='19' r='2'/%3E%3Ccircle cx='18' cy='7' r='2'/%3E%3Cpath d='M6 7v10M18 9a6 6 0 0 1-6 6H8'/%3E%3C/svg%3E")}
.stCopy{margin:0 0 10px;text-align:center;font-size:12px;color:var(--dim)}
.stMenu .stX{margin-top:0}
#umForm{flex-direction:column;gap:6px;margin-bottom:14px}#umForm label{font-size:13px;color:var(--dim);margin-top:6px}#umForm h3{margin:14px 0 2px}
#umIsi{resize:vertical;background:var(--bg);border:1px solid var(--line);border-radius:4px;padding:8px 12px;font-size:16px;line-height:22px}
#umSisa{align-self:flex-end;color:var(--dim);font-size:12px}#umKirim{align-self:flex-start;margin-top:4px}
#umGrup{display:flex;flex-wrap:wrap;gap:8px 18px}.umG{display:flex;align-items:center;gap:6px;font-size:14px;color:var(--text);margin:0}.umG input{flex:none;width:18px;height:18px;accent-color:var(--amber)}
</style>
</head>
<body>
<div id="muat"></div><script src="muat.js"></script>
<canvas id="fx" aria-hidden="true"></canvas>
<div id="banner" hidden>Mode demo: pesan hanya ada di layar ini. Isi config.js supaya bisa dipakai bersama.</div>
<main id="gate">
  <h1 id="gateTitle">TIC: The Inner Circle</h1>
  <p id="gateText">Menyambungkan…</p>
  <p id="gateErr" role="alert" hidden></p>
  <button id="gateBtn" class="main" hidden></button>
  <button id="gateOut" hidden>Ganti akun</button>
</main>
<div id="app" hidden>
  <nav id="chans"><h2 id="grupNama">TIC</h2><div id="grups" hidden></div><span class="lbl">SALURAN TEKS</span><div id="chList"></div><form id="chAdd" hidden><input id="chNew" maxlength="20" placeholder="saluran-baru" aria-label="Tambah saluran"><button title="Tambah saluran">+</button></form><p id="chErr"></p><div id="saya"><button type="button" id="sayaBtn" title="Profil kamu"><span id="sayaAva"></span><span class="pfTeks"><b id="sayaNama"></b><small class="on">online</small></span></button><button type="button" id="gear" title="Pengaturan">Pengaturan</button></div></nav>
  <div id="shade"></div>
  <div id="main">
  <header><button id="chBtn" title="Saluran">☰</button><div id="judul"><strong><span id="chName"># umum</span> <small>git log --teman</small></strong><button id="peopleBtn" title="Anggota">0 online</button></div><button id="callBtn" title="Panggil grup">Panggil grup</button><button id="findBtn" title="Cari pesan">Cari pesan</button></header>
  <div id="callBar" hidden>
    <div class="line"><span id="callText" role="status"></span><button id="callNo" hidden>Abaikan</button><button id="callJoin" class="main">Gabung</button></div>
    <div id="tiles"></div>
    <div id="callCtl" class="line" hidden><button id="callMic"></button><button id="callCam"></button><button id="callEnd" title="Keluar dari panggilan">Keluar</button></div>
  </div>
  <div id="log" aria-live="polite">
    <button id="older" hidden>Muat pesan lama</button>
    <p id="empty">Belum ada pesan. Tulis sapaan pertama, kirim foto, atau rekam suara.</p>
  </div>
  <footer>
    <div id="err" class="err" role="alert"></div>
    <div id="replyBar" hidden><span></span><button class="plain" id="replyX">Batal</button></div>
    <div id="recBar" hidden><span></span><button class="plain" id="recX">Buang</button></div>
    <form id="form">
      <button type="button" id="plus" title="Lampiran" aria-expanded="false" aria-controls="lampiran">Lampiran</button>
      <div id="tulis"><textarea id="input" maxlength="4000" aria-label="Pesan" placeholder="Tulis pesan"></textarea><button type="button" id="stiker" title="Stiker">Stiker</button></div>
      <button type="button" id="photo" title="Kamera">Kamera</button>
      <button type="button" id="mic" title="Rekam suara">Suara</button>
      <button id="send" class="main">Kirim</button>
      <input type="file" id="file" accept="image/*" hidden>
      <input type="file" id="kam" accept="image/*" capture="environment" hidden>
    </form>
    <div id="lampiran" hidden>
      <button type="button" id="lpFoto"><i></i>Foto</button>
      <button type="button" id="lpKamera"><i></i>Kamera</button>
      <button type="button" id="lpVideo"><i></i>Video</button>
      <button type="button" id="code"><i></i>Kode</button>
      <button type="button" id="lpStiker"><i></i>Stiker</button>
    </div>
  </footer>
  <div id="bar"><span>main</span><span id="on">0 online</span><span id="net" role="status">terhubung</span><span id="typing"></span></div>
  </div>
</div>
<dialog id="people" aria-label="Anggota">
  <section><h2>Anggota</h2><ul id="list"></ul></section>
  <div class="foot"><span></span><button id="close">Tutup</button></div>
</dialog>
<dialog id="setelan" aria-label="Pengaturan">
  <div class="stMenu"><h2>Pengaturan</h2>
    <button type="button" data-tab="profil">Profil</button><button type="button" data-tab="notif">Notifikasi</button><button type="button" data-tab="umum" id="tabUmum" hidden>Pengumuman</button><button type="button" data-tab="tampil">Tampilan</button><button type="button" data-tab="grup">Grup</button><button type="button" data-tab="akun">Akun</button>
    <div class="stKontak"><a id="kWa" href="https://wa.me/601133354672" target="_blank" rel="noopener" title="WhatsApp" aria-label="Chat lewat WhatsApp"></a><a id="kTg" href="https://t.me/alifutama01" target="_blank" rel="noopener" title="Telegram" aria-label="Chat lewat Telegram"></a><a id="kGh" target="_blank" rel="noopener" title="GitHub" aria-label="GitHub" hidden></a></div>
    <p class="stCopy">&copy; 2026 HCR-Tech by alif utama</p>
    <button type="button" id="stTutup" class="stX">Tutup</button></div>
  <div class="stIsi">
    <button type="button" id="stBalik" class="plain">‹ Pengaturan</button>
    <div data-panel="profil"><h2>Profil</h2>
      <div class="stKartu"><span id="avaSaya"></span><div class="pfTeks"><b id="namaSaya"></b><small id="bioSaya"></small></div></div>
      <button type="button" id="editProfil" class="main">Edit profil</button>
      <p class="stKet">Foto, nama dan bio berlaku di semua grup kamu.</p></div>
    <div data-panel="notif"><h2>Notifikasi</h2>
      <h3>Suara penguin</h3><p class="stKet">Bunyi saat ada pesan masuk dan TIC sedang terbuka.</p>
      <div class="foot"><button id="sound"></button><button id="tes">Tes bunyi</button></div>
      <h3>Notifikasi push</h3><p class="stKet">Pemberitahuan di HP atau laptop walaupun TIC sedang ditutup.</p><div id="pushSini"></div></div>
    <div data-panel="umum"><h2>Pengumuman</h2><p class="stKet">Kirim notifikasi langsung ke HP semua anggota. Tidak muncul di obrolan.</p>
      <form id="umForm"><label for="umJudul">Judul</label><input id="umJudul" maxlength="60" placeholder="Pengumuman TIC">
        <label for="umIsi">Isi</label><textarea id="umIsi" maxlength="300" rows="4" required placeholder="Tulis pengumuman"></textarea><small id="umSisa">0/300</small>
        <h3>Kirim ke</h3><div id="umGrup"></div>
        <p id="umInfo" class="stKet" role="status"></p>
        <button class="main" id="umKirim">Kirim pengumuman</button></form>
      <p class="stKet">Hanya sampai ke anggota yang sudah menyalakan notifikasi push.</p></div>
    <div data-panel="tampil"><h2>Tampilan</h2>
      <div id="bahasaSini"></div>
      <h3>Animasi latar</h3><p class="stKet">Matikan supaya lebih hemat baterai.</p><div class="pilih" data-set="anim"><button type="button" data-v="1">Nyala</button><button type="button" data-v="0">Mati</button></div>
      <h3>Ukuran tulisan chat</h3><div class="pilih" data-set="teks"><button type="button" data-v="kecil">Kecil</button><button type="button" data-v="sedang">Sedang</button><button type="button" data-v="besar">Besar</button></div>
      <h3>Stiker bergerak</h3><div class="pilih" data-set="stk"><button type="button" data-v="selalu">Selalu</button><button type="button" data-v="sentuh">Saat disentuh</button></div>
      <p class="stKet">Pengaturan tampilan hanya berlaku di perangkat ini.</p></div>
    <div data-panel="grup"><h2>Grup</h2>
      <h3>Pindah grup</h3><div id="grupList"></div>
      <section id="grupBaru" hidden><h3>Grup baru</h3><form id="grupForm"><input id="grupIn" maxlength="24" required placeholder="Family" aria-label="Nama grup"><button>Buat</button></form></section>
      <section id="admin" hidden><h3>Email yang boleh masuk</h3><p class="stKet">Hanya admin yang bisa melihat bagian ini.</p><ul id="mails"></ul>
        <form id="addForm"><input id="mail" type="email" required placeholder="teman@gmail.com" aria-label="Email teman"><button>Tambah</button></form></section>
      <p id="dlgErr" class="err" role="alert"></p></div>
    <div data-panel="akun"><h2>Akun</h2>
      <h3>Login sebagai</h3><p id="stEmail" class="stEmail"></p>
      <button id="out" class="bahaya">Keluar akun</button></div>
  </div>
</dialog>
<dialog id="find" aria-label="Cari pesan"><form id="findForm"><input id="findIn" type="search" maxlength="60" placeholder="Cari pesan" aria-label="Cari pesan" autocomplete="off"><button>Cari</button></form><p id="findInfo"></p><ul id="hasil"></ul><div class="foot"><span></span><button id="findClose">Tutup</button></div></dialog>
<dialog id="profil" aria-label="Edit profil"><h2>Edit profil</h2>
  <div class="pfFoto"><span id="pfAva" class="ava besar"></span><div class="pfAksi"><button type="button" id="pfGanti">Ganti foto</button><button type="button" class="plain" id="pfHapus">Hapus foto</button></div></div>
  <input type="file" id="pfFile" accept="image/*" hidden>
  <form id="pfForm"><label for="pfNama">Nama</label><input id="pfNama" maxlength="24" required autocomplete="nickname">
    <label for="pfBio">Bio</label><textarea id="pfBio" maxlength="120" rows="3" placeholder="Ceritakan sedikit tentang kamu"></textarea><small id="pfSisa"></small>
    <p id="pfErr" class="err" role="alert"></p>
    <div class="foot"><button type="button" id="pfBatal">Batal</button><button class="main" id="pfSimpan">Simpan</button></div></form></dialog>
<dialog id="lihat" aria-label="Profil"><div class="lhAtas"><span id="lhAva" class="ava besar"></span></div><h2 id="lhNama"></h2><p id="lhStatus"></p><p id="lhBio"></p><div class="foot"><span></span><button id="lhEdit" hidden>Edit profil</button><button id="lhTutup">Tutup</button></div></dialog>
<dialog id="zoom" aria-label="Foto"><img alt="Foto ukuran penuh"></dialog>
<script src="config.js"></script><script src="login.js"></script><script src="bahasa.js"></script><script src="push.js"></script><script src="video.js"></script><script src="stiker.js"></script>
<script type="module">
const $=id=>document.getElementById(id), cfg=window.FIREBASE_CONFIG||{}, PAGE=50;
const S={edit:null,ch:null,chans:{},me:null,owner:false,profiles:{},presence:{},typing:{},msgs:new Map(),reply:null,unread:0};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const mailKey=m=>m.trim().toLowerCase().replaceAll('.',',');
const nameOf=u=>S.profiles[u]?.name||'Mantan anggota';
const LANE=['#4db8ff','#a5d66f','#f29fb5','#ffcf70','#c9b0ff','#7fdcb5'];
const laneOf=u=>Object.keys(S.profiles).sort().indexOf(u)%6;
const colorOf=u=>LANE[laneOf(u)]||'#8fadc6';
const hashOf=id=>{let h=2166136261;for(const c of id)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;return(h>>>0).toString(16).padStart(8,'0').slice(-6)};
function gate(title,text,btn,fn,out){
  $('app').hidden=true;$('gate').hidden=false;$('gateErr').hidden=true;
  $('gateTitle').textContent=title;$('gateText').textContent=text;
  $('gateBtn').hidden=!btn;$('gateBtn').textContent=btn||'';
  $('gateBtn').onclick=async()=>{$('gateBtn').disabled=true;$('gateErr').hidden=true;try{await fn()}catch(e){gateErr(e)}$('gateBtn').disabled=false};
  $('gateOut').hidden=!out;
}
function gateErr(e){
  const t={'auth/popup-blocked':'Jendela login diblokir. Izinkan popup lalu coba lagi.','auth/popup-closed-by-user':'Login belum selesai. Coba lagi.','auth/cancelled-popup-request':'Login belum selesai. Coba lagi.','auth/unauthorized-domain':'Alamat web ini belum didaftarkan di Firebase. Lihat PANDUAN.md langkah 6.','auth/operation-not-allowed':'Login Google belum diaktifkan di Firebase. Lihat PANDUAN.md langkah 2.','auth/configuration-not-found':'Login Google belum diaktifkan di Firebase. Lihat PANDUAN.md langkah 2.'}[e.code];
  $('gateErr').textContent=t||(/permission/i.test(e.code+' '+e.message)?'Akses database ditolak. Cek aturan database di PANDUAN.md langkah 3.':'Gagal: '+(e.message||e));
  $('gateErr').hidden=false;
}

/* ---------- Firebase ---------- */
async function firebaseBackend(){
  const base='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
  const [A,U,D]=await Promise.all([import(base+'app.js'),import(base+'auth.js'),import(base+'database.js')]);
  const app=A.initializeApp(cfg),auth=U.getAuth(app),db=D.getDatabase(app),akar=p=>D.ref(db,p),r=p=>D.ref(db,p.startsWith('.info')?p:(pref+p).replace(/\/+$/,'')||'/');
  let pref='',gid='';
  let conn,entered=false,key;
  const val=(p,fn)=>D.onValue(r(p),s=>fn(s.val()||{}),()=>{});
  const row=s=>({id:s.key,...s.val()});
  const be={
    login(){if(window.ticLogin)return ticLogin.mulai();const p=new U.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return U.signInWithPopup(auth,p)},
    async logout(){try{if(entered&&S.net){await leaveCall();await window.ticPush?.keluar();await Promise.all([conn&&D.remove(conn),D.remove(r('typing/'+S.me))])}}catch{}await U.signOut(auth)},
    send(m,media){
      const id=D.push(r('messages')).key,u={['messages/'+id]:{...m,uid:S.me,at:D.serverTimestamp()}};
      if(Array.isArray(media))media.forEach((p,i)=>{u['videos/'+id+'/'+i]=p});else if(media)u['media/'+id]=media;
      return D.update(r('/'),u).then(()=>{window.ticPush?.kirim(id)});
    },
    async media(id,v){return(await D.get(r((v?'videos/':'media/')+id))).val()},
    del(id){return D.update(r('/'),{['media/'+id]:null,['videos/'+id]:null,['messages/'+id]:null})},
    typing(v){return v?D.set(r('typing/'+S.me),true):D.remove(r('typing/'+S.me))},
    rename(n){return D.set(r('profiles/'+S.me),{name:n})},
    async simpanProfil(isi){await D.set(r('profiles/'+S.me),isi);for(const[g]of S.grup||[]){const p=g?'g/'+g+'/':'';if(p!==pref)D.set(akar(p+'profiles/'+S.me),isi).catch(()=>{})}},
    add(m){const k=mailKey(m),u={[pref+'members/'+k+'/addedAt']:D.serverTimestamp()};if(gid)u['akses/'+k+'/'+gid]=S.grupNama;return D.update(akar('/'),u)},
    kick(k,uid){const u={['members/'+k]:null};if(gid)D.remove(akar('akses/'+k+'/'+gid)).catch(()=>{});if(uid)for(const p of['profiles','presence','typing'])u[p+'/'+uid]=null;return D.update(r('/'),u)},
    callId(){return D.push(r('call/peers')).key},
    async callJoin(sid,st,on){
      const p=r('call/peers/'+sid),q=r('call/signals/'+sid);
      await D.set(p,{uid:S.me,...st});if(Object.keys(peers).length<2)window.ticPush?.telepon(sid);await D.onDisconnect(q).remove();await D.onDisconnect(p).remove();
      return D.onChildAdded(q,s=>{const m=s.val();D.remove(s.ref).catch(()=>{});try{on(m.from,JSON.parse(m.data))}catch{}},()=>{});
    },
    callUpdate(sid,st){D.update(r('call/peers/'+sid),st).catch(()=>{})},
    callLeave(sid){return Promise.all([D.remove(r('call/signals/'+sid)),D.remove(r('call/peers/'+sid))]).catch(()=>{})},
    callSend(to,from,d){D.set(D.push(r('call/signals/'+to)),{from,data:JSON.stringify(d)}).catch(()=>{})},
    async load(ch){const s=await D.get(D.query(r('messages'),D.orderByChild('ch'),D.equalTo(ch),D.limitToLast(PAGE)));const a=[];s.forEach(c=>{a.push(row(c))});return a},
    live(ch,first,add,rem,chg){const q=first?D.query(r('messages'),D.orderByChild('ch'),D.startAt(ch,first),D.endAt(ch)):D.query(r('messages'),D.orderByChild('ch'),D.equalTo(ch));const a=D.onChildAdded(q,s=>add(row(s)),()=>{}),b=D.onChildRemoved(q,s=>rem(s.key),()=>{}),c=D.onChildChanged(q,s=>chg(row(s)),()=>{});return()=>{a();b();c()}},
    edit(id,text){return D.update(r('messages/'+id),{text,ed:D.serverTimestamp()})},
    async search(){const s=await D.get(D.query(r('messages'),D.orderByKey(),D.limitToLast(1000))),a=[];s.forEach(c=>{a.push(row(c))});return a},
    async buatGrup(nama){
      const id=nama.toLowerCase().trim().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'').slice(0,20);
      if(id===''||(await D.get(akar('g/'+id+'/owner'))).exists())throw new Error('ada');
      await D.update(akar('/'),{['g/'+id+'/owner']:S.me,['g/'+id+'/name']:nama.trim().slice(0,24),['akses/'+key+'/'+id]:nama.trim().slice(0,24)});
      return id;
    },
    async older(ch,first){const s=await D.get(D.query(r('messages'),D.orderByChild('ch'),D.startAt(ch),D.endBefore(ch,first),D.limitToLast(PAGE)));const a=[];s.forEach(c=>{a.push(row(c))});return a},
    async recent(add,rem){const q=D.query(r('messages'),D.orderByKey(),D.limitToLast(40)),s=await D.get(q),known=new Set();s.forEach(c=>{known.add(c.key);add(row(c),false)});D.onChildAdded(q,c=>add(row(c),known.has(c.key)===false),()=>{});D.onChildRemoved(q,c=>rem(c.key),()=>{})},
    chans(cb){val('channels',cb)},
    addCh(id,o){return D.set(r('channels/'+id),{name:id,order:o})},
    async delCh(id){const s=await D.get(D.query(r('messages'),D.orderByChild('ch'),D.equalTo(id))),u={['channels/'+id]:null};s.forEach(c=>{for(const p of['messages/','media/','videos/'])u[p+c.key]=null});return D.update(r('/'),u)}
  };
  async function enter(user,owner){
    if(entered)return;entered=true;S.me=user.uid;S.owner=owner;S.email=user.email;
    if(!owner)await D.set(r('members/'+key+'/uid'),user.uid);
    if(!(await D.get(r('profiles/'+user.uid))).exists())await be.rename((user.displayName||user.email.split('@')[0]).slice(0,24));
    openApp();
    window.ticPush?.siap(D,r,user);val('profiles',v=>{S.profiles=v;people();names()});
    val('presence',v=>{S.presence=v;people()});
    val('typing',v=>{S.typing=v;typingLine()});
    if(owner)val('members',mails);
    D.onValue(r('call/peers'),s=>onPeers(s.val()||{}),()=>{S.callOff=true});
    await startChans();
    D.onValue(r('.info/connected'),async s=>{
      net(s.val());if(!s.val())return;
      conn=D.push(r('presence/'+S.me));
      try{await D.onDisconnect(conn).remove();await D.onDisconnect(r('typing/'+S.me)).remove();await D.set(conn,true)}catch{}
      rejoinCall();
    });
  }
  async function check(user){
    key=mailKey(user.email||'');
    const o=(await D.get(akar('owner'))).val(),grup=[];
    if(o&&(o===user.uid||(await D.get(akar('members/'+key))).exists()))grup.push(['','TIC']);
    const ak=(await D.get(akar('akses/'+key)).catch(()=>null))?.val()||{};
    for(const[g,n]of Object.entries(ak))grup.push([g,String(n)]);
    let mau='';try{mau=localStorage.getItem('tic-grup')||''}catch{}
    const pilih=grup.find(x=>x[0]===mau)||grup[0];
    S.grup=grup;
    if(pilih&&pilih[0]){
      gid=pilih[0];pref='g/'+gid+'/';S.grupNama=pilih[1];window.ticGrup=gid;
      const go=(await D.get(r('owner'))).val();
      if(go===user.uid)return enter(user,true);
      return D.onValue(r('members/'+key),s=>{
        if(s.exists())enter(user,false).catch(e=>{entered=false;gate('Belum bisa masuk','Muat ulang halaman untuk mencoba lagi.',null,null,true);gateErr(e)});
        else{try{localStorage.removeItem('tic-grup')}catch{}location.reload()}
      },gateErr);
    }
    if(grup.length===0&&o)D.onValue(akar('akses/'+key),s=>{if(s.exists())location.reload()},()=>{});
    if(!o)return gate('Siapa adminnya?','Grup ini belum punya admin. Admin menentukan siapa saja yang boleh masuk. Kamu login sebagai '+user.email+'.','Jadikan saya admin',async()=>{await D.set(r('owner'),user.uid);await check(user)},true);
    if(o===user.uid)return enter(user,true);
    D.onValue(r('members/'+key),s=>{
      if(s.exists())enter(user,false).catch(e=>{entered=false;gate('Belum bisa masuk','Muat ulang halaman untuk mencoba lagi.',null,null,true);gateErr(e)});
      else if(entered)location.reload();
      else gate('Belum terdaftar','Minta admin menambahkan email ini: '+user.email+'. Halaman ini terbuka sendiri setelah kamu ditambahkan.',null,null,true);
    },gateErr);
  }
  if(window.ticLogin)await ticLogin.selesai(U,auth);U.onAuthStateChanged(auth,user=>{
    if(!user){if(entered)location.reload();else gate('TIC: The Inner Circle',window.ticLogin?.error||'','LOGIN',be.login);return}
    gate('TIC: The Inner Circle','Membuka grup…');
    check(user).catch(e=>{entered=false;gate('Belum bisa masuk','Muat ulang halaman untuk mencoba lagi.',null,null,true);gateErr(e)});
  });
  return be;
}

/* ---------- Demo ---------- */
function demoBackend(){
  let n=0;const store={},id=()=>'m'+String(++n).padStart(6,'0'),mem={'contoh@gmail,com':{addedAt:1}};
  $('banner').hidden=false;S.me='me';S.owner=true;S.net=true;S.email='demo@tic.local';
  S.profiles={me:{name:'Kamu'},a:{name:'Teman A'},b:{name:'Teman B'},c:{name:'Teman C'}};S.presence={me:{x:true},a:{x:true},b:{x:true}};
  const all=[],subs=new Set(),rec=new Set(),chans={kode:{name:'kode',order:1},random:{name:'random',order:2}};let chcb;
  const tell=(m,gone)=>{for(const f of subs)f(m,gone);if(gone!=='ubah')for(const f of rec)f(m,gone)};
  setTimeout(()=>{openApp();people();names();mails(mem);const t=Date.now()-36e5;
    all.push(...[{uid:'a',text:'Sabtu jadi futsal nggak?'},{uid:'b',text:'Jadi. Lapangan jam 7 malam ya'},{uid:'b',text:'```futsal.js\nconst tim = ["A", "B", "C"];\nif (tim.length < 5) cariPemain();\n```'},{uid:'me',text:'Gas, aku ikut',reply:{uid:'b',text:'Jadi. Lapangan jam 7 malam ya'}}].map((m,i)=>({id:id(),type:'text',at:t+i*6e4,...m})),{id:id(),type:'text',uid:'a',ch:'kode',at:t+3e5,text:'Ada yang tau cara pakai `git rebase`?'});
    S.typing={a:true};typingLine();startChans()},0);
  return{async logout(){location.reload()},async send(m,media){const i=id(),x={...m,id:i,uid:'me',at:Date.now()};store[i]=media;all.push(x);tell(x)},
    async media(i){return store[i]},async del(i){const k=all.findIndex(m=>m.id===i);if(k>=0)tell(all.splice(k,1)[0],1)},
    async load(ch){return all.filter(m=>(m.ch||null)===ch).slice(-PAGE)},
    live(ch,first,add,rem,chg){const f=(m,gone)=>{if((m.ch||null)===ch)gone==='ubah'?chg(m):gone?rem(m.id):add(m)};subs.add(f);return()=>subs.delete(f)},
    async edit(i,text){const m=all.find(x=>x.id===i);if(m){m.text=text;m.ed=Date.now();tell({...m},'ubah')}},
    async search(){return all.slice()},
    async recent(add,rem){for(const m of all.slice(-40))add(m,false);rec.add((m,gone)=>gone?rem(m.id):add(m,true))},
    chans(cb){chcb=cb;cb({...chans})},
    async addCh(i,o){chans[i]={name:i,order:o};chcb({...chans})},
    async delCh(i){delete chans[i];for(const m of all.filter(m=>m.ch===i))this.del(m.id);chcb({...chans})},async typing(){},async rename(v){S.profiles.me.name=v;people();names()},async simpanProfil(isi){S.profiles.me=isi;people();names()},
    async add(m){mem[mailKey(m)]={addedAt:1};mails(mem)},async kick(k){delete mem[k];mails(mem)},async older(){return[]}};
}

/* ---------- Tampilan ---------- */
const log=$('log'),fine=matchMedia('(pointer:fine)').matches;
const bottom=()=>log.scrollHeight-log.scrollTop-log.clientHeight<120;
const down=()=>{log.scrollTop=log.scrollHeight};
function openApp(){$('gate').hidden=true;$('app').hidden=false}
function net(ok){S.net=ok;$('net').textContent=ok?'terhubung':'menyambungkan…';$('net').className=ok?'':'putus'}
const tagName=i=>i==='semua'?'semua':nameOf(i);
const untag=t=>String(t||'').replace(/<@([A-Za-z0-9_-]{1,128})>/g,(x,i)=>'@'+tagName(i));
const esc=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function tag(t){
  const daftar=[['semua','semua'],...Object.entries(S.profiles).map(([u,p])=>[u,p.name||''])].filter(x=>x[1]).sort((a,b)=>b[1].length-a[1].length);
  for(const[u,n]of daftar)t=t.replace(new RegExp('@'+esc(n)+'(?![\\p{L}\\p{N}_])','gu'),'<@'+u+'>');
  return t;
}
const sebutSaya=m=>m.uid!==S.me&&typeof m.text==='string'&&(m.text.includes('<@'+S.me+'>')||m.text.includes('<@semua>'));
function links(box,text){
  let i=0;
  for(const m of text.matchAll(/https?:\/\/[^\s<>"]+|<@([A-Za-z0-9_-]{1,128})>/g)){box.append(text.slice(i,m.index));if(m[1]){const t=el('span','ment','@'+tagName(m[1]));t.dataset.at=m[1];box.append(t);i=m.index+m[0].length;continue}const a=el('a','',m[0]);a.href=m[0];a.target='_blank';a.rel='noopener noreferrer';box.append(a);i=m.index+m[0].length}
  box.append(text.slice(i));
}
const TOKEN=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|<!--[\s\S]*?-->)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\b(async|await|break|case|catch|class|const|continue|def|default|del|do|echo|elif|else|enum|except|export|extends|false|False|final|finally|fn|for|from|func|function|if|implements|import|in|interface|is|lambda|let|match|new|None|not|null|or|and|package|pass|private|protected|public|raise|return|self|static|struct|super|switch|this|throw|true|True|try|type|typeof|undefined|use|var|void|while|with|yield|int|float|double|char|bool|boolean|string|SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|JOIN|ON|AND|OR|ORDER|BY|GROUP|LIMIT)\b|\b(\d[\w.]*)\b|([A-Za-z_$][\w$]*)(?=\()/g;
function codeBox(name,src){
  const box=el('div','kode'),top=el('div'),b=el('button','plain','Salin'),pre=el('pre');let i=0;
  b.onclick=()=>navigator.clipboard.writeText(src).then(()=>{b.textContent='Tersalin';setTimeout(()=>b.textContent='Salin',1500)},()=>err('Gagal menyalin. Blok kodenya lalu salin manual.'));
  for(const m of src.matchAll(TOKEN)){pre.append(src.slice(i,m.index),el('span',['co','st','kw','nu','fn'][m.slice(1).findIndex(x=>x!=null)],m[0]));i=m.index+m[0].length}
  pre.append(src.slice(i));top.append(el('span','',name||'kode'),b);box.append(top,pre);return box;
}
function rich(text){
  const box=el('div','txt');
  text.split(/```([^\n`]*)\n([\s\S]*?)```/).forEach((t,i,all)=>{
    if(i%3===1)return;
    if(i%3===2)return box.append(codeBox(all[i-1].trim(),t.replace(/\s+$/,'')));
    if(all.length>1)t=t.replace(/^\n|\n$/g,'');
    t.split(/`([^`\n]+)`/).forEach((x,j)=>j%2?box.append(el('kbd','',x)):links(box,x));
  });
  return box;
}
const preview=m=>m.type==='image'?'Foto':m.type==='audio'?'Pesan suara':m.type==='video'?'Video':window.ticStiker?.cek(m.text)?'Stiker':untag(m.text).replace(/```[\s\S]*?```/g,'[kode]').replace(/`/g,'').replace(/\s+/g,' ').slice(0,120);
function toBlobUrl(d){const[h,b]=d.split(','),s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:h.slice(5).replace(';base64','')}))}
async function loadMedia(m,slot){
  slot.textContent='Memuat…';slot.onclick=null;
  try{
    const d=await be.media(m.id,m.type==='video');if(!d)throw 0;
    const stick=bottom(),url=toBlobUrl(window.ticGabung?ticGabung(d):d);
    if(m.type==='image'){const i=el('img');i.alt='Foto dari '+nameOf(m.uid);i.onload=()=>{if(stick)down()};i.src=url;i.onclick=e=>{e.stopPropagation();$('zoom').firstChild.src=url;$('zoom').showModal()};slot.replaceWith(i)}
    else{const a=el(m.type==='video'?'video':'audio');a.controls=true;a.playsInline=true;a.autoplay=m.type==='video';a.src=url;slot.replaceWith(a);if(stick)down()}
  }catch{slot.textContent='Gagal dimuat. Ketuk untuk coba lagi.';slot.onclick=()=>loadMedia(m,slot)}
}
const seen=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){seen.unobserve(e.target);loadMedia(S.msgs.get(e.target.dataset.m)||{},e.target)}},{root:log,rootMargin:'300px'});
function build(m){
  const row=el('article','row');row.id='r'+m.id;
  const meta=el('div','meta'),pp=el('span','pp'),nick=el('span','nick',nameOf(m.uid)),jam=new Date(m.at).toLocaleTimeString(window.ticLocale,{hour:'2-digit',minute:'2-digit'});nick.dataset.uid=pp.dataset.ava=m.uid;nick.onclick=pp.onclick=e=>{e.stopPropagation();lihat(m.uid)};pp.append(ava(m.uid));
  const body=el('div','body');
  if(m.reply){const q=el('div','quote'),b=el('span','',nameOf(m.reply.uid));b.dataset.uid=m.reply.uid;q.append('↳ ',b,': '+m.reply.text);body.append(q)}
  if(m.type!=='text'){const s=el('div','wait','Memuat…');s.dataset.m=m.id;body.append(s);if(m.type==='video'){s.textContent='Video';s.className='wait vid';s.onclick=()=>loadMedia(m,s)}else seen.observe(s)}
  const stk=window.ticStiker?.cek(m.text);
  if(stk)body.append(ticStiker.gambar(stk));else if(m.text)body.append(rich(m.text));
  const acts=el('div','acts'),rep=el('button','plain','Balas');
  rep.onclick=()=>{S.reply={uid:m.uid,text:preview(m)};$('replyBar').hidden=false;$('replyBar').firstElementChild.textContent='Membalas '+nameOf(m.uid)+': '+S.reply.text;$('input').focus()};
  acts.append(rep);
  if(m.uid===S.me&&m.type==='text'&&!stk){const ed=el('button','plain','Edit');ed.onclick=e=>{e.stopPropagation();mulaiEdit(m)};acts.append(ed)}
  if(sebutSaya(m))row.classList.add('tag');
  if(m.uid===S.me||S.owner){const x=el('button','plain','Hapus');x.onclick=e=>{e.stopPropagation();if(x.dataset.ok)be.del(m.id).catch(()=>err('Pesan gagal dihapus. Coba lagi.'));else{x.dataset.ok=1;x.textContent='Yakin hapus?';setTimeout(()=>{delete x.dataset.ok;x.textContent='Hapus'},3000)}};acts.append(x)}
  meta.append(nick,el('time','time',jam));
  if(m.ed)meta.append(el('span','edited','(diedit)'));
  row.append(pp,el('time','jam',jam),meta,body,acts);paint(row);
  row.onclick=e=>{if(e.target.closest('a,button,audio,img'))return;const on=row.classList.contains('sel');log.querySelector('.sel')?.classList.remove('sel');if(!on&&!fine)row.classList.add('sel')};
  return row;
}
function paint(root){
  for(const x of root.querySelectorAll('[data-uid]')){x.textContent=nameOf(x.dataset.uid);x.style.color=colorOf(x.dataset.uid)}
  for(const x of root.querySelectorAll('[data-at]'))x.textContent='@'+tagName(x.dataset.at);
  for(const x of root.querySelectorAll('[data-ava]'))x.replaceChildren(ava(x.dataset.ava));
}
function regroup(){
  let p=null;
  for(const row of log.querySelectorAll('.row')){
    const m=S.msgs.get(row.id.slice(1)),day=new Date(m.at).toDateString(),nd=!p||new Date(p.at).toDateString()!==day;
    if(nd)row.dataset.day=new Date(m.at).toLocaleDateString(window.ticLocale,{weekday:'long',day:'numeric',month:'long',year:'numeric'});else delete row.dataset.day;
    row.classList.toggle('lanjut',!nd&&p.uid===m.uid&&!m.reply&&m.at-p.at<7*60e3);
    p=m;
  }
  $('empty').hidden=S.msgs.size>0;
}
function addMany(list,live){
  const stick=!live||bottom();let mine=false,added=false,other=false;
  for(const m of list){
    if(S.msgs.has(m.id))continue;
    const row=build(m);if(live)row.classList.add('new');S.msgs.set(m.id,m);log.append(row);added=true;
    if(live&&m.uid===S.me)mine=true;
    else if(live){other=true;if(document.hidden){S.unread++;document.title='('+S.unread+') TIC - The Inner Circle'}}
  }
  if(!added)return;
  regroup();if(stick||mine)down();if(other&&!call)honk();markSeen();
}
function drop(id){if(S.msgs.delete(id)){$('r'+id)?.remove();regroup()}}
function names(){paint(log);typingLine();drawCall()}
function people(){
  const ids=Object.keys(S.profiles),on=u=>!!S.presence[u];
  $('peopleBtn').textContent=$('on').textContent=ids.filter(on).length+' online';
  $('list').replaceChildren(...ids.sort((a,b)=>on(b)-on(a)||nameOf(a).localeCompare(nameOf(b))).map(u=>{const li=el('li'),b=el('button','orang'),n=el('span','',nameOf(u)+(u===S.me?' (kamu)':''));b.type='button';n.style.color=colorOf(u);b.append(ava(u),n);b.onclick=()=>lihat(u);li.append(b,el('span',on(u)?'on':'off',on(u)?'online':'offline'));return li}));
  const p=S.profiles[S.me]||{};$('avaSaya').replaceWith(Object.assign(ava(S.me),{id:'avaSaya'}));$('namaSaya').textContent=p.name||'';$('bioSaya').textContent=p.bio||'Belum ada bio.';$('sayaAva').replaceWith(Object.assign(ava(S.me),{id:'sayaAva'}));$('sayaNama').textContent=p.name||'';
}
function mails(v){
  $('admin').hidden=false;
  $('mails').replaceChildren(...Object.entries(v).map(([k,m])=>{const li=el('li'),x=el('button','plain','Keluarkan');x.onclick=()=>{if(x.dataset.ok)be.kick(k,m.uid).catch(()=>$('dlgErr').textContent='Gagal mengeluarkan. Coba lagi.');else{x.dataset.ok=1;x.textContent='Yakin?';setTimeout(()=>{delete x.dataset.ok;x.textContent='Keluarkan'},3000)}};li.append(el('span','',k.replaceAll(',','.')),x);return li}));
}
function typingLine(){
  const a=Object.keys(S.typing).filter(u=>u!==S.me&&S.profiles[u]).map(nameOf);
  $('typing').textContent=!a.length?'':a.length>3?a.length+' orang sedang mengetik…':a.join(', ')+' sedang mengetik…';
}
let errT;function err(t){$('err').textContent=t;clearTimeout(errT);errT=setTimeout(()=>$('err').textContent='',6000)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){S.unread=0;document.title='TIC - The Inner Circle'}});

/* ---------- Menulis ---------- */
const input=$('input');let isTyping=false,tt;
function setTyping(v){clearTimeout(tt);if(v)tt=setTimeout(()=>setTyping(false),4000);if(v!==isTyping){isTyping=v;be.typing(v).catch(()=>{})}}
function size(){input.style.height='42px';input.style.height=Math.min(input.scrollHeight+2,140)+'px';$('form').classList.toggle('isi',input.value.trim()!=='')}
window.ticPost=(m,x)=>post(m,x);window.ticErr=t=>err(t);function clearReply(){S.reply=null;S.edit=null;$('replyBar').hidden=true}
function post(m,media){if(S.reply)m.reply=S.reply;if(S.ch)m.ch=S.ch;clearReply();return be.send(m,media)}
function mulaiEdit(m){
  S.reply=null;S.edit=m.id;$('replyBar').hidden=false;$('replyBar').firstElementChild.textContent='Mengedit pesan';
  input.value=untag(m.text);size();input.focus();input.setSelectionRange(input.value.length,input.value.length);
}
const mentBox=el('div');mentBox.id='mentBox';mentBox.hidden=true;$('form').before(mentBox);
let pilihan=[],aktif=0;
function gambarMent(){mentBox.replaceChildren(...pilihan.map(([u,n],i)=>{const b=el('button',i===aktif?'on':'');b.type='button';const nm=el('b','nm','@'+n);nm.style.color=u==='semua'?'#ffcf70':colorOf(u);b.append(nm);if(u==='semua')b.append(el('small','','semua orang'));b.onpointerdown=e=>{e.preventDefault();pasang(i)};return b}))}
function cekMent(){
  const m=input.value.slice(0,input.selectionStart).match(/(^|\s)@([^\s@]{0,20})$/);
  if(m===null){mentBox.hidden=true;return}
  const q=m[2].toLowerCase();
  pilihan=[['semua','semua'],...Object.entries(S.profiles).filter(([u])=>u!==S.me).map(([u,p])=>[u,p.name||''])].filter(([u,n])=>n&&n.toLowerCase().includes(q)).slice(0,6);
  aktif=0;mentBox.hidden=pilihan.length===0;gambarMent();
}
function pasang(i){const p=input.selectionStart,a=input.value.slice(0,p).lastIndexOf('@');input.setRangeText('@'+pilihan[i][1]+' ',a,p,'end');mentBox.hidden=true;size();input.focus()}
input.oninput=()=>{size();setTyping(!!input.value.trim());cekMent()};
input.onblur=()=>setTimeout(()=>{mentBox.hidden=true},150);
input.onkeydown=e=>{
  if(mentBox.hidden===false){
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();aktif=(aktif+(e.key==='ArrowDown'?1:pilihan.length-1))%pilihan.length;gambarMent();return}
    if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();pasang(aktif);return}
    if(e.key==='Escape'){mentBox.hidden=true;return}
  }
  if(e.key==='Escape'&&$('replyBar').hidden===false){clearReply();if(S.edit===null)input.value='';size();return}
  if(e.key==='ArrowUp'&&input.value===''){const m=[...S.msgs.values()].reverse().find(x=>x.uid===S.me&&x.type==='text'&&!window.ticStiker?.cek(x.text));if(m){e.preventDefault();mulaiEdit(m)}return}
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&fine&&input.value.slice(0,input.selectionStart).split('```').length%2){e.preventDefault();$('form').requestSubmit()}
};
$('form').onsubmit=e=>{
  e.preventDefault();const text=input.value.trim();if(!text)return;
  input.value='';size();setTyping(false);input.focus();mentBox.hidden=true;
  if(S.edit){const id=S.edit,lama=S.msgs.get(id);clearReply();if(lama&&untag(lama.text)===text)return;be.edit(id,tag(text)).catch(()=>{if(!input.value){input.value=text;size()}err('Pesan gagal diedit. Coba lagi.')});return}
  post({type:'text',text:tag(text)}).catch(()=>{if(!input.value){input.value=text;size()}err('Pesan gagal terkirim. Coba kirim lagi.')});
};
$('replyX').onclick=clearReply;
$('photo').onclick=()=>$('kam').click();
const lampiran=$('lampiran'),plus=$('plus');
function lp(buka){lampiran.hidden=!buka;plus.setAttribute('aria-expanded',buka);plus.title=buka?'Keyboard':'Lampiran'}
plus.onclick=()=>{const b=lampiran.hidden;lp(b);if(b)input.blur();else input.focus()};
input.addEventListener('focus',()=>lp(false));
$('lpFoto').onclick=()=>{lp(false);$('file').click()};
$('lpKamera').onclick=()=>{lp(false);$('kam').click()};
$('lpVideo').onclick=()=>{lp(false);$('video')?.click()};
$('lpStiker').onclick=e=>{e.stopPropagation();lp(false);$('stiker').click()};
$('kam').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)sendPhoto(f)};
if(window.ticStiker)ticStiker.pasang($('stiker'),id=>post({type:'text',text:'[stiker:'+id+']'}).catch(()=>err('Stiker gagal terkirim. Coba lagi.')));
async function shrink(f){
  const url=URL.createObjectURL(f),i=new Image();
  try{i.src=url;await i.decode();
    for(let max=1280;;max*=.75){const k=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight)),c=el('canvas');c.width=Math.max(1,Math.round(i.naturalWidth*k));c.height=Math.max(1,Math.round(i.naturalHeight*k));
      const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',.72);if(d.length<5e5||max<300)return d}
  }finally{URL.revokeObjectURL(url)}
}
async function sendPhoto(f){
  let d;try{d=await shrink(f)}catch{return err('Foto ini tidak bisa dibuka. Coba JPG atau PNG.')}
  post({type:'image'},d).catch(()=>err('Foto gagal terkirim. Coba lagi.'));
}
$('file').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)sendPhoto(f)};
function insertCode(src){
  const open=input.value.slice(0,input.selectionStart).split('```').length%2===0;
  if(open)return input.setRangeText(src,input.selectionStart,input.selectionEnd,'end');
  const nl=input.selectionStart&&input.value[input.selectionStart-1]!=='\n'?'\n':'',at=input.selectionStart+nl.length+4+src.length;
  input.setRangeText(nl+'```\n'+src+'\n```',input.selectionStart,input.selectionEnd,'end');
  if(!src)input.setSelectionRange(at,at);
}
$('code').onclick=()=>{lp(false);insertCode(input.value.slice(input.selectionStart,input.selectionEnd));input.focus();size()};
input.onpaste=e=>{
  const f=[...e.clipboardData.files].find(f=>f.type.startsWith('image/')),t=e.clipboardData.getData('text').replace(/\r/g,'');
  if(t.includes('\n')&&!t.includes('```')&&/[{};]\s*$|^\s*(def|import|from|class|function|const|let|var|if|for|while|#include|<\w+)\b.*[:;({=>]/m.test(t)&&t.length<3900){e.preventDefault();insertCode(t.replace(/\s+$/,''));size();setTyping(true)}
  else if(f&&!t){e.preventDefault();sendPhoto(f)}
};
let rec=null;
function stopRec(keep){if(rec){rec.keep=keep;if(rec.r.state!=='inactive')rec.r.stop()}}
$('recX').onclick=()=>stopRec(false);
$('mic').onclick=async()=>{
  if(rec)return stopRec(true);
  if(call||joining)return err('Keluar dari panggilan dulu untuk merekam.');
  if(!navigator.mediaDevices||!window.MediaRecorder)return err('Browser ini tidak mendukung rekam suara.');
  $('mic').disabled=true;let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch{err('Mikrofon tidak bisa dipakai. Cek izin mikrofon di browser.')}
  $('mic').disabled=false;if(!stream)return;
  const type=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  const r=new MediaRecorder(stream,{...(type&&{mimeType:type}),audioBitsPerSecond:32000}),parts=[],t0=Date.now();
  rec={r,keep:true};$('recBar').hidden=false;$('mic').textContent='Kirim suara';
  const tick=()=>{const s=Math.floor((Date.now()-t0)/1000);$('recBar').firstElementChild.textContent='Merekam '+s+' dari 60 detik';if(s>=60)stopRec(true)};tick();
  const iv=setInterval(tick,250);
  r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
  r.onstop=()=>{
    clearInterval(iv);stream.getTracks().forEach(t=>t.stop());const keep=rec.keep;rec=null;$('recBar').hidden=true;$('mic').textContent='Suara';
    if(!keep||!parts.length)return;
    const f=new FileReader();f.onload=()=>{if(f.result.length>=1.5e6)return err('Rekaman terlalu besar. Coba rekam lebih singkat.');post({type:'audio'},f.result).catch(()=>err('Pesan suara gagal terkirim. Coba lagi.'))};
    f.readAsDataURL(new Blob(parts,{type:r.mimeType||type||'audio/webm'}));
  };
  r.start();
};
$('older').onclick=async()=>{
  const b=$('older'),first=S.msgs.keys().next().value;if(!first)return b.hidden=true;
  b.disabled=true;
  try{const a=await be.older(S.ch,first),h=log.scrollHeight,t=log.scrollTop;
    S.msgs=new Map([...a.map(m=>[m.id,m]),...S.msgs]);$('empty').after(...a.map(build));regroup();
    b.hidden=a.length<PAGE;log.scrollTop=t+log.scrollHeight-h;
  }catch{err('Pesan lama gagal dimuat. Coba lagi.')}
  b.disabled=false;
};
$('peopleBtn').onclick=()=>{people();$('people').showModal()};
/* ---------- Pengaturan ---------- */
const stDlg=$('setelan');
function stTab(t,masuk){for(const b of stDlg.querySelectorAll('[data-tab]'))b.classList.toggle('on',b.dataset.tab===t);for(const d of stDlg.querySelectorAll('[data-panel]'))d.classList.toggle('on',d.dataset.panel===t);stDlg.classList.toggle('masuk',!!masuk);stDlg.querySelector('.stIsi').scrollTop=0}
function bukaSetelan(t){$('dlgErr').textContent='';gambarUmum();$('stEmail').textContent=S.email||'';people();gambarGrup();gambarPilih();stTab(t||'profil',!!t);$('app').classList.remove('laci');stDlg.showModal()}
for(const b of stDlg.querySelectorAll('[data-tab]'))b.onclick=()=>stTab(b.dataset.tab,true);
$('stBalik').onclick=()=>stDlg.classList.remove('masuk');
$('stTutup').onclick=()=>stDlg.close();
function gambarUmum(){$('tabUmum').hidden=!S.owner;$('umInfo').textContent='';$('umGrup').replaceChildren(...((S.grup&&S.grup.length)?S.grup:[['',S.grupNama||'TIC']]).map(([id,n])=>{const l=el('label','umG'),c=el('input');c.type='checkbox';c.checked=true;c.value=id;l.append(c,n);return l}))}
$('umIsi').oninput=()=>{$('umSisa').textContent=$('umIsi').value.length+'/300'};
$('umForm').onsubmit=async e=>{
  e.preventDefault();const b=$('umKirim'),isi=$('umIsi').value.trim(),judul=$('umJudul').value.trim();
  if(!isi)return;
  if(!window.ticPush?.umum){$('umInfo').textContent='Notifikasi push belum disiapkan di TIC ini.';return}
  const gs=[...$('umGrup').querySelectorAll('input:checked')].map(c=>c.value);
  if(!gs.length){$('umInfo').textContent='Pilih minimal satu grup.';return}
  if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Yakin kirim?';setTimeout(()=>{delete b.dataset.ok;b.textContent='Kirim pengumuman'},4000);return}
  delete b.dataset.ok;b.disabled=true;b.textContent='Mengirim…';$('umInfo').textContent='';let n=0,ok=0;
  for(const g of gs){try{const h=await ticPush.umum(judul,isi,g);if(Array.isArray(h.hasil)){ok++;n+=h.hasil.filter(s=>s>=200&&s<300).length}}catch{}}
  b.disabled=false;b.textContent='Kirim pengumuman';
  $('umInfo').textContent=ok?'Terkirim ke '+n+' perangkat.':'Pengumuman gagal dikirim. Coba lagi.';
  if(ok){$('umIsi').value='';$('umJudul').value='';$('umSisa').textContent='0/300'}
};
{const m=/^([a-z0-9-]+)\.github\.io$/i.exec(location.hostname);if(m){$('kGh').href='https://github.com/'+m[1];$('kGh').hidden=false}}
$('gear').onclick=()=>bukaSetelan();
$('sayaBtn').onclick=()=>S.me&&lihat(S.me);
const SET={anim:['tic-anim','1'],teks:['tic-teks','sedang'],stk:['tic-stiker','selalu']};
const ambil=k=>{try{return localStorage.getItem(SET[k][0])||SET[k][1]}catch{return SET[k][1]}};
function terapkan(){const h=document.documentElement;h.classList.toggle('hemat',ambil('anim')==='0');h.dataset.teks=ambil('teks');h.classList.toggle('stkDiam',ambil('stk')==='sentuh')}
function gambarPilih(){for(const g of document.querySelectorAll('.pilih[data-set]'))for(const b of g.children)b.classList.toggle('on',b.dataset.v===ambil(g.dataset.set))}
for(const g of document.querySelectorAll('.pilih[data-set]'))for(const b of g.children)b.onclick=()=>{try{localStorage.setItem(SET[g.dataset.set][0],b.dataset.v)}catch{}terapkan();gambarPilih()};
terapkan();
$('close').onclick=()=>$('people').close();
$('zoom').onclick=()=>$('zoom').close();
/* ---------- Profil ---------- */
function fotoOk(f){return typeof f==='string'&&f.startsWith('data:image/jpeg;base64,')}
function ava(u,besar){const s=el('span','ava'+(besar?' besar':'')),p=S.profiles[u];if(fotoOk(p?.foto)){const i=el('img');i.alt='';i.src=p.foto;s.append(i)}else{s.textContent=([...nameOf(u).trim()][0]||'?').toUpperCase();s.style.background=colorOf(u)}return s}
function lihat(u){
  const p=S.profiles[u]||{},on=!!S.presence[u];
  $('lhAva').replaceWith(Object.assign(ava(u,1),{id:'lhAva'}));
  $('lhNama').textContent=nameOf(u);$('lhNama').style.color=colorOf(u);
  $('lhStatus').textContent=on?'online':'offline';$('lhStatus').className=on?'on':'off';
  $('lhBio').textContent=p.bio||'Belum ada bio.';$('lhBio').classList.toggle('kosong',!p.bio);
  $('lhEdit').hidden=u!==S.me;$('lihat').showModal();
}
$('lhTutup').onclick=()=>$('lihat').close();
$('lhEdit').onclick=()=>{$('lihat').close();bukaProfil()};
let pfFoto=null;
function gambarPf(){
  const a=$('pfAva');a.replaceChildren();a.style.background='';
  if(pfFoto){const i=el('img');i.alt='Foto profil';i.src=pfFoto;a.append(i)}else{a.textContent=([...$('pfNama').value.trim()][0]||'?').toUpperCase();a.style.background=colorOf(S.me)}
  $('pfHapus').hidden=!pfFoto;$('pfGanti').textContent=pfFoto?'Ganti foto':'Pasang foto';
  $('pfSisa').textContent=$('pfBio').value.length+'/120';
}
function bukaProfil(){
  const p=S.profiles[S.me]||{};pfFoto=fotoOk(p.foto)?p.foto:null;
  $('pfNama').value=p.name||'';$('pfBio').value=p.bio||'';$('pfErr').textContent='';$('pfSimpan').disabled=false;
  gambarPf();$('profil').showModal();
}
$('editProfil').onclick=bukaProfil;
$('pfBatal').onclick=()=>$('profil').close();
$('pfNama').oninput=$('pfBio').oninput=gambarPf;
$('pfGanti').onclick=()=>$('pfFile').click();
$('pfHapus').onclick=()=>{pfFoto=null;gambarPf()};
function kecilkan(f){return new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);const c=el('canvas'),n=192,w=i.naturalWidth,h=i.naturalHeight,k=Math.min(w,h);if(k<1)return no();c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,n,n);x.drawImage(i,(w-k)/2,(h-k)/2,k,k,0,0,n,n);let q=.85,d=c.toDataURL('image/jpeg',q);while(d.length>45000&&q>.35){q-=.1;d=c.toDataURL('image/jpeg',q)}d.length>45000?no():ok(d)};i.onerror=()=>{URL.revokeObjectURL(u);no()};i.src=u})}
$('pfFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('pfErr').textContent='';try{pfFoto=await kecilkan(f);gambarPf()}catch{$('pfErr').textContent='Foto ini tidak bisa dibuka. Coba JPG atau PNG.'}};
$('pfForm').onsubmit=async e=>{
  e.preventDefault();const name=$('pfNama').value.trim().slice(0,24),bio=$('pfBio').value.trim().slice(0,120);
  if(!name){$('pfErr').textContent='Nama tidak boleh kosong.';return}
  const isi={name};if(bio)isi.bio=bio;if(pfFoto)isi.foto=pfFoto;
  $('pfSimpan').disabled=true;$('pfErr').textContent='';
  try{await be.simpanProfil(isi);$('profil').close()}catch{$('pfErr').textContent='Profil gagal disimpan. Coba lagi.'}
  $('pfSimpan').disabled=false;
};
$('addForm').onsubmit=e=>{e.preventDefault();const m=$('mail').value;if(/[#$\[\]\/,]/.test(m))return $('dlgErr').textContent='Email ini tidak bisa dipakai.';be.add(m).then(()=>{$('mail').value='';$('dlgErr').textContent=''},()=>$('dlgErr').textContent='Email gagal ditambahkan. Coba lagi.')};
$('out').onclick=$('gateOut').onclick=()=>be.logout();

/* ---------- Saluran ---------- */
let chOff=null,chGen=0,seenAt={},firstSeen='';const recent=new Map();
try{seenAt=JSON.parse(localStorage.getItem('tic-seen'))||{}}catch{}
const chKey=c=>c||'';
function markSeen(){const k=[...S.msgs.keys()].pop();if(k&&k>(seenAt[chKey(S.ch)]||'')){seenAt[chKey(S.ch)]=k;try{localStorage.setItem('tic-seen',JSON.stringify(seenAt))}catch{}}drawChans()}
function unread(c){const s=seenAt[chKey(c)]||firstSeen;let n=0;for(const[k,m]of recent)if((m.ch||null)===c&&m.uid!==S.me&&k>s)n++;return n}
function drawChans(){
  const list=[[null,'umum'],...Object.entries(S.chans).sort((a,b)=>a[1].order-b[1].order).map(([k,v])=>[k,v.name])];
  $('chName').textContent='# '+(S.ch||'umum');
  $('chAdd').hidden=S.owner===false;
  $('chList').replaceChildren(...list.map(([k,n])=>{
    const b=el('button','chan'+(k===S.ch?' on':''));b.type='button';b.append(el('span','',n));
    const u=k===S.ch?0:unread(k);if(u)b.append(el('b','n',u>9?'9+':String(u)));
    b.onclick=()=>openCh(k);
    if(S.owner&&k){const x=el('span','del','×');x.title='Hapus saluran';x.onclick=e=>{e.stopPropagation();if(x.dataset.ok){$('chErr').textContent='';be.delCh(k).catch(()=>{$('chErr').textContent='Saluran gagal dihapus. Coba lagi.'})}else{x.dataset.ok=1;x.textContent='Yakin?';setTimeout(()=>{delete x.dataset.ok;x.textContent='×'},3000)}};b.append(x)}
    return b}));
}
async function openCh(c){
  const g=++chGen;S.ch=c||null;clearReply();$('app').classList.remove('laci');
  if(chOff){chOff();chOff=null}
  for(const x of log.querySelectorAll('.row'))x.remove();S.msgs=new Map();regroup();$('older').hidden=true;
  try{localStorage.setItem('tic-ch',chKey(S.ch))}catch{}
  drawChans();
  try{const init=await be.load(S.ch);if(g!==chGen)return;addMany(init);$('older').hidden=init.length<PAGE;chOff=be.live(S.ch,init[0]?.id,m=>addMany([m],true),drop,ubah);markSeen()}
  catch{if(g===chGen)err('Pesan gagal dimuat. Coba lagi.')}
}
function gambarGrup(){
  const g=S.grup||[];$('grupNama').textContent=S.grupNama||'TIC';
  $('grups').hidden=g.length<2;
  $('bar').firstElementChild.textContent=window.ticGrup||'main';
  $('grups').replaceChildren(...g.map(([id,n])=>{const b=el('button',id===(window.ticGrup||'')?'on':'',n);b.type='button';b.onclick=()=>{if(id===(window.ticGrup||''))return;try{localStorage.setItem('tic-grup',id)}catch{}location.reload()};return b}));
  $('grupBaru').hidden=(S.owner&&(window.ticGrup||'')==='')===false||be.buatGrup===undefined;
  $('grupList').replaceChildren(...(g.length?g:[['',S.grupNama||'TIC']]).map(([id,n])=>{const on=id===(window.ticGrup||''),b=el('button',on?'on':'');b.type='button';b.append(el('span','',n),el('span','',on?'aktif':'buka'));b.onclick=()=>{if(on)return;try{localStorage.setItem('tic-grup',id)}catch{}location.reload()};return b}));
}
$('grupForm').onsubmit=e=>{e.preventDefault();const n=$('grupIn').value.trim();if(n==='')return;$('dlgErr').textContent='';
  be.buatGrup(n).then(id=>{try{localStorage.setItem('tic-grup',id)}catch{}location.reload()},x=>{$('dlgErr').textContent=x.message==='ada'?'Nama grup ini sudah dipakai.':'Grup gagal dibuat. Coba lagi.'})};
async function startChans(){
  gambarGrup();
  let saved=null;try{saved=localStorage.getItem('tic-ch')||null}catch{}
  let first=true,siap;const ada=new Promise(ok=>{siap=ok});
  be.chans(v=>{S.chans=v||{};siap();
    if(first&&S.owner&&Object.keys(S.chans).length===0){let done=null;try{done=localStorage.getItem('tic-seed')}catch{}if(done===null){try{localStorage.setItem('tic-seed','1')}catch{}be.addCh('kode',1).catch(()=>{});be.addCh('random',2).catch(()=>{})}}
    first=false;
    if(S.ch&&S.chans[S.ch]===undefined)openCh(null);else drawChans()});
  await be.recent((m,baru)=>{recent.set(m.id,m);if(baru===false&&m.id>firstSeen)firstSeen=m.id;
    if(baru&&m.uid!==S.me&&(m.ch||null)!==S.ch){if(call===null)honk();if(document.hidden){S.unread++;document.title='('+S.unread+') TIC - The Inner Circle'}}
    while(recent.size>60)recent.delete(recent.keys().next().value);drawChans()},k=>{recent.delete(k);drawChans()});
  await Promise.race([ada,new Promise(ok=>setTimeout(ok,4000))]);
  await openCh(saved&&(saved in S.chans)?saved:null);
}
$('chBtn').onclick=()=>$('app').classList.toggle('laci');
$('shade').onclick=()=>$('app').classList.remove('laci');
$('chAdd').onsubmit=e=>{
  e.preventDefault();const v=$('chNew').value.trim().toLowerCase().replace(/\s+/g,'-');$('chErr').textContent='';
  if(/^[a-z0-9-]{1,20}$/.test(v)===false||v==='umum')return $('chErr').textContent='Nama saluran: huruf kecil, angka, atau tanda -.';
  if(v in S.chans)return $('chErr').textContent='Saluran ini sudah ada.';
  be.addCh(v,Date.now()).then(()=>{$('chNew').value='';openCh(v)},()=>{$('chErr').textContent='Saluran gagal dibuat. Coba lagi.'});
};

function ubah(m){
  if(S.msgs.has(m.id)===false)return;S.msgs.set(m.id,m);
  const lama=$('r'+m.id);if(lama){const baru=build(m);if(lama.classList.contains('sel'))baru.classList.add('sel');lama.replaceWith(baru);regroup()}
}

/* ---------- Cari pesan ---------- */
function bukaCari(){$('findInfo').textContent='';$('find').showModal();$('findIn').focus();$('findIn').select()}
$('findBtn').onclick=bukaCari;
$('findClose').onclick=()=>$('find').close();
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&$('app').hidden===false){e.preventDefault();bukaCari()}});
$('findForm').onsubmit=async e=>{
  e.preventDefault();const q=$('findIn').value.trim().toLowerCase();$('hasil').replaceChildren();
  if(q.length<2)return $('findInfo').textContent='Ketik minimal 2 huruf.';
  $('findInfo').textContent='Mencari…';
  let semua;try{semua=await be.search()}catch{return $('findInfo').textContent='Pencarian gagal. Coba lagi.'}
  const hits=semua.filter(m=>m.type==='text'&&!window.ticStiker?.cek(m.text)&&(m.ch==null||m.ch in S.chans)&&untag(m.text).toLowerCase().includes(q)).reverse().slice(0,50);
  $('findInfo').textContent=hits.length?hits.length+' hasil':'Tidak ada hasil.';
  $('hasil').replaceChildren(...hits.map(m=>{
    const li=el('li'),b=el('button'),t=untag(m.text).replace(/\s+/g,' '),i=t.toLowerCase().indexOf(q),a=Math.max(0,i-40);b.type='button';
    const info=el('small','nm','#'+(m.ch||'umum')+' · '+nameOf(m.uid)+' · '+new Date(m.at).toLocaleString(window.ticLocale,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}));
    const isi=el('span','nm');isi.append((a?'…':'')+t.slice(a,i),el('mark','',t.slice(i,i+q.length)),t.slice(i+q.length,i+q.length+80)+(t.length>i+q.length+80?'…':''));
    b.append(info,isi);b.onclick=()=>{$('find').close();lompat(m)};li.append(b);return li}));
};
async function lompat(m){
  if((m.ch||null)!==S.ch||S.msgs.has(m.id)===false)await openCh(m.ch||null);
  for(let n=0;n<15&&$('r'+m.id)===null&&$('older').hidden===false;n++)await $('older').onclick();
  const row=$('r'+m.id);
  if(row===null)return err('Pesan ini sudah lama. Gulir ke atas untuk melihatnya.');
  row.scrollIntoView({block:'center'});row.classList.remove('kedip');void row.offsetWidth;row.classList.add('kedip');
}

/* ---------- Bunyi penguin ---------- */
let ac,lastHonk=0,sound=true;try{sound=localStorage.getItem('tic-suara')!=='mati'}catch{}
function penguin(c,t0){
  const out=c.createGain(),comp=c.createDynamicsCompressor();out.gain.value=.55;out.connect(comp).connect(c.destination);
  for(const[at,len,f1,f2,f3]of[[0,.13,300,390,330],[.19,.13,310,410,340],[.4,.6,320,500,290]]){
    const t=t0+at,env=c.createGain(),rasp=c.createGain(),lfo=c.createOscillator(),depth=c.createGain();
    env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(1,t+.03);env.gain.setValueAtTime(1,t+len*.7);env.gain.linearRampToValueAtTime(0,t+len);
    rasp.gain.value=.65;lfo.frequency.value=42;depth.gain.value=.35;lfo.connect(depth).connect(rasp.gain);lfo.start(t);lfo.stop(t+len);
    for(const[f,q,g]of[[750,3,1],[1500,5,.7],[2700,6,.3]]){const b=c.createBiquadFilter(),v=c.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;v.gain.value=g;rasp.connect(b).connect(v).connect(env)}
    for(const d of[0,14]){const o=c.createOscillator();o.type='sawtooth';o.detune.value=d;o.frequency.setValueAtTime(f1,t);o.frequency.linearRampToValueAtTime(f2,t+len*.35);o.frequency.linearRampToValueAtTime(f3,t+len);o.connect(rasp);o.start(t);o.stop(t+len)}
    env.connect(out);
  }
}
function wake(){try{ac||=new AudioContext();if(ac.state!=='running')ac.resume().catch(()=>{})}catch{}}
for(const e of['pointerup','keydown'])addEventListener(e,wake);
function honk(){
  if(!sound||!ac||Date.now()-lastHonk<1500)return;lastHonk=Date.now();
  if(ac.state==='running')penguin(ac,ac.currentTime+.03);else ac.resume().then(()=>{if(Date.now()-lastHonk<3000)penguin(ac,ac.currentTime+.03)},()=>{});
}
function soundLabel(){$('sound').textContent=sound?'Penguin: nyala':'Penguin: mati'}
$('sound').onclick=()=>{sound=!sound;try{localStorage.setItem('tic-suara',sound?'nyala':'mati')}catch{}soundLabel();if(sound){wake();lastHonk=0;honk()}};
$('tes').onclick=()=>{wake();const s=sound;sound=true;lastHonk=0;honk();sound=s};
soundLabel();

/* ---------- Panggilan grup ---------- */
let call=null,peers={},ringT=null,firstPeers=true,joining=false,lastCall=0;
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']},...(window.TIC_TURN||[])];
function stopRing(){clearInterval(ringT);ringT=null;drawCall()}
function ring(){clearInterval(ringT);let n=0;const go=()=>{if(n++>=10)return stopRing();lastHonk=0;honk()};ringT=setInterval(go,3000);go()}
function onPeers(v){
  const was=Object.keys(peers).length,ids=Object.keys(v);
  if(was)lastCall=Date.now();
  peers=v;
  if(!firstPeers&&!was&&ids.some(k=>v[k].uid!==S.me)&&!call&&!joining&&Date.now()-lastCall>8000)ring();
  if(!ids.length||call)clearInterval(ringT),ringT=null;
  firstPeers=false;
  if(call&&v[call.sid]){
    for(const k of[...call.pcs.keys()])if(!v[k])closePeer(k);
    for(const k of ids)if(k<call.sid&&!call.pcs.has(k)){const p=makePeer(k);p.pc.addTransceiver(call.mic,{direction:'sendrecv'});p.cam=p.pc.addTransceiver('video',{direction:'sendrecv'}).sender;p.cam.replaceTrack(call.cam);offer(k,p)}
  }
  drawCall();
}
function tile(name){const t=el('div','tile');t.v=el('video');t.v.autoplay=t.v.playsInline=t.v.muted=true;t.v.hidden=true;t.n=el('b','',name);t.s=el('small');t.append(t.v,t.n,t.s);$('tiles').append(t);return t}
function makePeer(k){
  const pc=new RTCPeerConnection({iceServers:ICE}),p={pc,q:Promise.resolve(),tries:0,t:tile('')},a=el('audio'),sid=call.sid;
  a.autoplay=true;p.t.append(a);call.pcs.set(k,p);
  pc.ontrack=e=>{const m=e.track.kind==='audio'?a:p.t.v;m.srcObject=new MediaStream([e.track]);m.play().catch(()=>{})};
  pc.onicecandidate=e=>{if(e.candidate)be.callSend(k,sid,{ice:e.candidate.toJSON()})};
  pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'&&sid>k&&p.tries++<3)offer(k,p,true);drawCall()};
  return p;
}
function closePeer(k){const p=call.pcs.get(k);call.pcs.delete(k);p.pc.close();p.t.remove()}
function offer(k,p,again){const sid=call?.sid;p.q=p.q.then(async()=>{await p.pc.setLocalDescription(await p.pc.createOffer({iceRestart:!!again}));be.callSend(k,sid,{sdp:p.pc.localDescription.toJSON()})}).catch(()=>{})}
function onSignal(k,d){
  if(!call)return;const sid=call.sid,p=call.pcs.get(k)||(d.sdp?.type==='offer'&&peers[k]?makePeer(k):null);if(!p)return;
  p.q=p.q.then(async()=>{
    if(d.ice)return p.pc.addIceCandidate(d.ice);
    await p.pc.setRemoteDescription(d.sdp);
    if(d.sdp.type!=='offer')return;
    const[a,v]=p.pc.getTransceivers();a.direction=v.direction='sendrecv';p.cam=v.sender;
    await a.sender.replaceTrack(call.mic);await v.sender.replaceTrack(call.cam);
    await p.pc.setLocalDescription(await p.pc.createAnswer());be.callSend(k,sid,{sdp:p.pc.localDescription.toJSON()});
  }).catch(()=>{});
}
const callState=()=>({mic:call.mic.enabled,cam:!!call.cam});
async function connectCall(){const c=call;c.sid=be.callId();const off=await be.callJoin(c.sid,callState(),onSignal);if(call!==c){off();be.callLeave(c.sid)}else{c.off=off;onPeers(peers)}}
async function joinCall(){
  if(call||joining)return;
  if(!be.callJoin)return err('Panggilan bisa dipakai setelah login.');
  if(S.callOff)return err('Panggilan belum diizinkan. Perbarui Rules di Firebase, lalu muat ulang halaman.');
  if(rec)return err('Selesaikan rekaman suara dulu.');
  if(Object.keys(peers).length>=6)return err('Panggilan penuh, maksimal 6 orang.');
  joining=true;stopRing();let s;
  try{s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch{err('Mikrofon tidak bisa dipakai. Cek izin mikrofon di browser.')}
  if(s){
    call={mic:s.getAudioTracks()[0],cam:null,pcs:new Map()};call.me=tile('Kamu');call.me.classList.add('me');
    try{await connectCall();navigator.wakeLock?.request('screen').then(w=>{if(call)call.lock=w;else w.release()},()=>{})}catch{leaveCall();err('Gagal memulai panggilan. Cek internet dan Rules di Firebase.')}
  }
  joining=false;drawCall();
}
function leaveCall(){
  if(!call)return;const c=call;for(const k of[...c.pcs.keys()])closePeer(k);
  call=null;c.off?.();c.mic.stop();c.cam?.stop();c.me.remove();c.lock?.release().catch(()=>{});lastCall=Date.now();drawCall();
  return be.callLeave(c.sid);
}
function rejoinCall(){if(!call?.off)return;for(const k of[...call.pcs.keys()])closePeer(k);call.off();call.off=null;be.callLeave(call.sid);connectCall().catch(()=>{leaveCall();err('Panggilan terputus. Coba gabung lagi.')})}
async function toggleCam(){
  const c=call;if(!c)return;$('callCam').disabled=true;
  if(c.cam){c.cam.stop();c.cam=null}
  else try{const t=(await navigator.mediaDevices.getUserMedia({video:{width:{ideal:480},height:{ideal:360},frameRate:{ideal:20,max:24},facingMode:'user'}})).getVideoTracks()[0];if(call!==c)t.stop();else{c.cam=t;t.onended=()=>{if(call===c&&c.cam===t)toggleCam()}}}catch{err('Kamera tidak bisa dipakai. Cek izin kamera di browser.')}
  $('callCam').disabled=false;if(call!==c)return;
  for(const p of c.pcs.values())p.cam?.replaceTrack(c.cam).catch(()=>{});
  c.me.v.srcObject=c.cam?new MediaStream([c.cam]):null;be.callUpdate(c.sid,callState());drawCall();
}
function drawCall(){
  const ids=Object.keys(peers),who=[...new Set(ids.map(k=>peers[k].uid))].map(nameOf).join(', ');
  $('callBtn').hidden=!!call||ids.length>0;$('callBtn').disabled=$('callJoin').disabled=joining;
  $('callBar').hidden=!call&&!ids.length;$('callJoin').hidden=!!call;$('callNo').hidden=!ringT;$('callCtl').hidden=!call;
  $('callText').textContent=call?(ids.length<2?'Menunggu teman bergabung…':'Panggilan grup, '+ids.length+' orang'):who+(ringT?' memanggil…':' sedang di panggilan');
  if(!call)return;
  for(const[b,on,n]of[['callMic',call.mic.enabled,'mic'],['callCam',call.cam,'kamera']]){$(b).textContent=$(b).title=(on?'Matikan ':'Nyalakan ')+n;$(b).classList.toggle('mati',!on)}
  call.me.v.hidden=!call.cam;call.me.s.textContent=call.mic.enabled?'':'mic mati';
  for(const[k,p]of call.pcs){const i=peers[k]||{},st=p.pc.connectionState;p.t.n.textContent=nameOf(i.uid);p.t.v.hidden=!i.cam;p.t.s.textContent=st==='connected'?(i.mic?'':'mic mati'):st==='failed'?'gagal tersambung':'menyambung…'}
}
$('callBtn').onclick=$('callJoin').onclick=joinCall;$('callNo').onclick=stopRing;$('callEnd').onclick=leaveCall;$('callCam').onclick=toggleCam;
$('callMic').onclick=()=>{call.mic.enabled=!call.mic.enabled;be.callUpdate(call.sid,callState());drawCall()};

/* ---------- Animasi percikan cahaya ---------- */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const c=$('fx'),x=c.getContext('2d');let w,h,last=0,dots=[];
  const dot=any=>({x:Math.random()*w,y:any?Math.random()*h:h+10,r:.7+Math.random()*1.6,v:12+Math.random()*26,p:Math.random()*6.3});
  const fit=()=>{const k=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*k;c.height=h*k;x.setTransform(k,0,0,k,0,0);dots=Array.from({length:Math.min(70,Math.round(w*h/13000)+12)},()=>dot(true))};
  const draw=t=>{
    requestAnimationFrame(draw);if(t-last<32||document.documentElement.classList.contains('hemat'))return;
    const dt=Math.min(.1,(t-last)/1000);last=t;x.clearRect(0,0,w,h);
    dots.forEach((d,i)=>{
      d.y-=d.v*dt;d.x+=Math.sin(t/1400+d.p)*10*dt;if(d.y<-10)d=dots[i]=dot(false);
      const a=.3+.3*Math.sin(t/700+d.p);
      x.fillStyle='rgba(60,150,255,'+a*.25+')';x.beginPath();x.arc(d.x,d.y,d.r*4,0,7);x.fill();
      x.fillStyle='rgba(150,215,255,'+a+')';x.beginPath();x.arc(d.x,d.y,d.r,0,7);x.fill();
    });
  };
  let fw=0;addEventListener('resize',()=>{if(innerWidth!==fw||innerHeight>h){fw=innerWidth;fit()}});
  fw=innerWidth;fit();requestAnimationFrame(draw);
}

let be;
if(!cfg.apiKey)be=demoBackend();
else if(!cfg.databaseURL)gate('Config belum lengkap','Baris databaseURL belum ada di config.js. Lihat PANDUAN.md langkah 4.');
else try{be=await firebaseBackend()}catch(e){gate('Belum bisa tersambung','Cek internet dan isi config.js, lalu muat ulang halaman.');gateErr(e)}
</script>
</body>
</html>