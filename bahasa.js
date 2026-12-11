(() => {
  let lang = 'id';
  try { lang = localStorage.getItem('tic-bahasa') || 'id'; } catch (e) {}
  const no = { id: -1, en: 0, zh: 1 }[lang] ?? -1;
  window.ticLocale = ['id-ID', 'en-GB', 'zh-CN'][no + 1];
  document.documentElement.lang = ['id', 'en', 'zh-CN'][no + 1];
  const kata = {
    'Ganti akun': ['Switch account', '切换账号'],
    'Menyambungkan…': ['Connecting…', '连接中…'],
    'menyambungkan…': ['connecting…', '连接中…'],
    'terhubung': ['connected', '已连接'],
    'Membuka grup…': ['Opening the group…', '正在打开群聊…'],
    'LOGIN': ['LOGIN', '登录'],
    'Siapa adminnya?': ['Who is the admin?', '谁是管理员？'],
    'Jadikan saya admin': ['Make me admin', '设我为管理员'],
    'Belum terdaftar': ['Not on the list yet', '尚未加入名单'],
    'Belum bisa masuk': ['Could not sign in', '暂时无法进入'],
    'Muat ulang halaman untuk mencoba lagi.': ['Reload the page to try again.', '请刷新页面重试。'],
    'Belum bisa tersambung': ['Could not connect', '暂时无法连接'],
    'Cek internet dan isi config.js, lalu muat ulang halaman.': ['Check your internet and config.js, then reload the page.', '请检查网络和 config.js，然后刷新页面。'],
    'Login dibatalkan. Coba lagi.': ['Login was cancelled. Try again.', '登录已取消，请重试。'],
    'Login belum selesai. Coba lagi.': ['Login was not finished. Try again.', '登录未完成，请重试。'],
    'Jendela login diblokir. Izinkan popup lalu coba lagi.': ['The login window was blocked. Allow popups and try again.', '登录窗口被拦截，请允许弹窗后重试。'],
    'Akses database ditolak. Cek aturan database di PANDUAN.md langkah 3.': ['Database access denied. Check the database Rules.', '数据库拒绝访问，请检查数据库 Rules。'],
    'git log --teman': ['git log --crew', 'git log --crew'],
    'Panggil grup': ['Call the group', '呼叫群组'],
    'Abaikan': ['Ignore', '忽略'],
    'Gabung': ['Join', '加入'],
    'Keluar dari panggilan': ['Leave call', '离开通话'],
    'Matikan mic': ['Mute mic', '关闭麦克风'],
    'Nyalakan mic': ['Unmute mic', '打开麦克风'],
    'Matikan kamera': ['Turn camera off', '关闭摄像头'],
    'Nyalakan kamera': ['Turn camera on', '打开摄像头'],
    'Menunggu teman bergabung…': ['Waiting for friends to join…', '等待朋友加入…'],
    'Kamu': ['You', '你'],
    'mic mati': ['muted', '已静音'],
    'menyambung…': ['connecting…', '连接中…'],
    'gagal tersambung': ['connection failed', '连接失败'],
    'Muat pesan lama': ['Load older messages', '加载更早的消息'],
    'Belum ada pesan. Tulis sapaan pertama, kirim foto, atau rekam suara.': ['No messages yet. Say hello, send a photo, or record your voice.', '还没有消息。打个招呼、发张照片或录段语音吧。'],
    'Tulis pesan': ['Message', '输入消息'],
    'Pesan': ['Message', '消息'],
    'Kirim': ['Send', '发送'],
    'Kirim kode': ['Send code', '发送代码'],
    'Kirim foto': ['Send a photo', '发送照片'],
    'Kirim suara': ['Send voice', '发送语音'],
    'Rekam suara': ['Record voice', '录制语音'],
    'Kode': ['Code', '代码'],
    'Grup baru': ['New group', '新群组'],
    'Buat': ['Create', '创建'],
    'Nama grup': ['Group name', '群组名称'],
    'Nama grup ini sudah dipakai.': ['This group name is taken.', '该群组名称已被使用。'],
    'Grup gagal dibuat. Coba lagi.': ['Could not create the group. Try again.', '群组创建失败，请重试。'],
    'Edit': ['Edit', '编辑'],
    '(diedit)': ['(edited)', '（已编辑）'],
    'Mengedit pesan': ['Editing message', '正在编辑消息'],
    'Cari pesan': ['Search messages', '搜索消息'],
    'Cari': ['Search', '搜索'],
    'Mencari…': ['Searching…', '搜索中…'],
    'Tidak ada hasil.': ['No results.', '没有结果。'],
    'Ketik minimal 2 huruf.': ['Type at least 2 letters.', '请至少输入 2 个字。'],
    'Pencarian gagal. Coba lagi.': ['Search failed. Try again.', '搜索失败，请重试。'],
    'Pesan gagal diedit. Coba lagi.': ['Message not edited. Try again.', '消息编辑失败，请重试。'],
    'Pesan ini sudah lama. Gulir ke atas untuk melihatnya.': ['This message is old. Scroll up to see it.', '这条消息较早，请向上滚动查看。'],
    'semua orang': ['everyone', '所有人'],
    'SALURAN TEKS': ['TEXT CHANNELS', '文字频道'],
    'PESAN PRIBADI': ['DIRECT MESSAGES', '私信'],
    'RUANG SUARA': ['VOICE ROOMS', '语音房间'],
    'Pesan baru': ['New message', '新消息'],
    'Kirim pesan': ['Send message', '发消息'],
    'Nongkrong': ['Hangout', '闲聊'],
    'Ngoding Bareng': ['Code together', '一起写代码'],
    'Matikan suara': ['Deafen', '关闭声音'],
    'Nyalakan suara': ['Undeafen', '打开声音'],
    'Ruang suara penuh, maksimal 6 orang.': ['The voice room is full, 6 people max.', '语音房间已满，最多 6 人。'],
    'Ruang suara belum diizinkan. Perbarui Rules di Firebase, lalu muat ulang halaman.': ['Voice rooms are not allowed yet. Update the Firebase Rules, then reload the page.', '语音房间尚未开放。请更新 Firebase 规则后刷新页面。'],
    'Saluran': ['Channels', '频道'],
    'Tambah saluran': ['Add channel', '添加频道'],
    'Hapus saluran': ['Delete channel', '删除频道'],
    'saluran-baru': ['new-channel', 'new-channel'],
    'Nama saluran: huruf kecil, angka, atau tanda -.': ['Channel name: lowercase letters, numbers or -.', '频道名称：小写字母、数字或 -。'],
    'Saluran ini sudah ada.': ['This channel already exists.', '该频道已存在。'],
    'Saluran gagal dibuat. Coba lagi.': ['Could not create the channel. Try again.', '频道创建失败，请重试。'],
    'Saluran gagal dihapus. Coba lagi.': ['Could not delete the channel. Try again.', '频道删除失败，请重试。'],
    'Pesan gagal dimuat. Coba lagi.': ['Could not load messages. Try again.', '消息加载失败，请重试。'],
    'Video': ['Video', '\u89c6\u9891'],
    'kode': ['code', '代码'],
    'Foto': ['Photo', '照片'],
    'Suara': ['Voice', '语音'],
    'Stiker': ['Sticker', '贴纸'],
    'Stiker grup': ['Group stickers', '群组贴纸'],
    'Buat stiker': ['Create sticker', '制作贴纸'],
    'Pilih foto': ['Choose photo', '选择照片'],
    'Geser foto di kotak untuk mengatur posisi.': ['Drag the photo in the box to position it.', '在方框中拖动照片调整位置。'],
    'Perbesar': ['Zoom', '缩放'],
    'Bentuk': ['Shape', '形状'],
    'Kotak': ['Square', '方形'],
    'Bulat': ['Round', '圆形'],
    'Utuh': ['Whole', '完整'],
    'Bingkai putih': ['White border', '白色边框'],
    'Ada': ['On', '有'],
    'Tanpa': ['Off', '无'],
    'Tulisan (opsional)': ['Text (optional)', '文字（可选）'],
    'Nama stiker': ['Sticker name', '贴纸名称'],
    'Simpan stiker': ['Save sticker', '保存贴纸'],
    'Menyimpan…': ['Saving…', '保存中…'],
    'Pilih foto dulu.': ['Choose a photo first.', '请先选择照片。'],
    'Stiker terlalu besar. Coba perkecil atau pilih foto lain.': ['The sticker is too large. Zoom out or choose another photo.', '贴纸太大，请缩小或换一张照片。'],
    'Stiker gagal disimpan. Coba lagi.': ['Could not save the sticker. Try again.', '贴纸保存失败，请重试。'],
    'Stiker gagal dihapus. Coba lagi.': ['Could not delete the sticker. Try again.', '贴纸删除失败，请重试。'],
    'Hapus stiker': ['Delete sticker', '删除贴纸'],
    'Stiker grup belum diizinkan. Perbarui Rules di Firebase, lalu muat ulang halaman.': ['Group stickers are not allowed yet. Update the Firebase Rules, then reload the page.', '群组贴纸尚未开放。请更新 Firebase 规则后刷新页面。'],
    'memuat': ['loading', '加载中'],
    'Pengaturan': ['Settings', '设置'],
    'Pengumuman': ['Announcement', '公告'],
    'Mengirim…': ['Sending…', '发送中…'],
    'Pengumuman TIC': ['TIC announcement', 'TIC 公告'],
    'Judul': ['Title', '标题'],
    'Isi': ['Message', '内容'],
    'Kirim ke': ['Send to', '发送给'],
    'Kirim pengumuman': ['Send announcement', '发送公告'],
    'Yakin kirim?': ['Send now?', '确定发送？'],
    'Tulis pengumuman': ['Write an announcement', '撰写公告'],
    'Kirim notifikasi langsung ke HP semua anggota. Tidak muncul di obrolan.': ['Send a notification straight to every member\u2019s phone. It does not appear in the chat.', '直接向所有成员的手机发送通知，不会出现在聊天中。'],
    'Hanya sampai ke anggota yang sudah menyalakan notifikasi push.': ['Only reaches members who turned on push notifications.', '只会发送给已开启推送通知的成员。'],
    'Notifikasi push belum disiapkan di TIC ini.': ['Push notifications are not set up for this TIC.', '此 TIC 尚未设置推送通知。'],
    'Pilih minimal satu grup.': ['Choose at least one group.', '请至少选择一个群组。'],
    'Pengumuman gagal dikirim. Coba lagi.': ['Could not send the announcement. Try again.', '公告发送失败，请重试。'],
    'Chat lewat WhatsApp': ['Chat on WhatsApp', '通过 WhatsApp 聊天'],
    'Chat lewat Telegram': ['Chat on Telegram', '通过 Telegram 聊天'],
    '‹ Pengaturan': ['‹ Settings', '‹ 设置'],
    'Tampilan': ['Appearance', '外观'],
    'Grup': ['Groups', '群组'],
    'Akun': ['Account', '账户'],
    'Suara penguin': ['Penguin sound', '企鹅提示音'],
    'Bunyi saat ada pesan masuk dan TIC sedang terbuka.': ['Plays when a message arrives while TIC is open.', 'TIC 打开时收到消息会响。'],
    'Notifikasi push': ['Push notifications', '推送通知'],
    'Pemberitahuan di HP atau laptop walaupun TIC sedang ditutup.': ['Alerts on your phone or laptop even when TIC is closed.', '即使 TIC 已关闭，手机或电脑也会收到提醒。'],
    'Animasi latar': ['Background animation', '背景动画'],
    'Gaya latar': ['Background style', '背景样式'],
    'Terowongan data': ['Data tunnel', '数据隧道'],
    'Bintang': ['Stars', '星星'],
    'Matikan supaya lebih hemat baterai.': ['Turn off to save battery.', '关闭可节省电量。'],
    'Ukuran tulisan chat': ['Chat text size', '聊天字号'],
    'Kecil': ['Small', '小'],
    'Sedang': ['Medium', '中'],
    'Besar': ['Large', '大'],
    'Stiker bergerak': ['Animated stickers', '动态贴纸'],
    'Selalu': ['Always', '始终'],
    'Saat disentuh': ['On touch', '触碰时'],
    'Nyala': ['On', '开'],
    'Mati': ['Off', '关'],
    'Pengaturan tampilan hanya berlaku di perangkat ini.': ['Appearance settings apply to this device only.', '外观设置只对此设备生效。'],
    'Pindah grup': ['Switch group', '切换群组'],
    'aktif': ['active', '当前'],
    'buka': ['open', '打开'],
    'Hanya admin yang bisa melihat bagian ini.': ['Only the admin can see this section.', '只有管理员能看到此部分。'],
    'Login sebagai': ['Logged in as', '登录账号'],
    'Foto, nama dan bio berlaku di semua grup kamu.': ['Photo, name and bio apply to all your groups.', '头像、名字和简介适用于你的所有群组。'],
    'Profil kamu': ['Your profile', '你的资料'],
    'Edit profil': ['Edit profile', '编辑资料'],
    'Profil': ['Profile', '资料'],
    'Ganti foto': ['Change photo', '更换照片'],
    'Pasang foto': ['Add photo', '添加照片'],
    'Hapus foto': ['Remove photo', '删除照片'],
    'Foto profil': ['Profile photo', '头像'],
    'Nama': ['Name', '名字'],
    'Bio': ['Bio', '简介'],
    'Ceritakan sedikit tentang kamu': ['Tell us a bit about yourself', '介绍一下你自己'],
    'Belum ada bio.': ['No bio yet.', '还没有简介。'],
    'Nama tidak boleh kosong.': ['Name cannot be empty.', '名字不能为空。'],
    'Profil gagal disimpan. Coba lagi.': ['Could not save the profile. Try again.', '资料保存失败，请重试。'],
    'Kamera': ['Camera', '相机'],
    'Lampiran': ['Attach', '附件'],
    'Keyboard': ['Keyboard', '键盘'],
    'Stiker TIC': ['TIC stickers', 'TIC 贴纸'],
    'Stiker gagal terkirim. Coba lagi.': ['Sticker not sent. Try again.', '贴纸发送失败，请重试。'],
    'Batal': ['Cancel', '取消'],
    'Buang': ['Discard', '丢弃'],
    'Salin': ['Copy', '复制'],
    'Tersalin': ['Copied', '已复制'],
    'Balas': ['Reply', '回复'],
    'Hapus': ['Delete', '删除'],
    'Yakin hapus?': ['Really delete?', '确定删除？'],
    'Memuat…': ['Loading…', '加载中…'],
    'Gagal dimuat. Ketuk untuk coba lagi.': ['Could not load. Tap to try again.', '加载失败，点击重试。'],
    'Mantan anggota': ['Former member', '前成员'],
    'Anggota': ['Members', '成员'],
    'Nama kamu': ['Your name', '你的名字'],
    'Simpan': ['Save', '保存'],
    'Notifikasi': ['Notifications', '通知'],
    'Penguin: nyala': ['Penguin: on', '企鹅声：开'],
    'Penguin: mati': ['Penguin: off', '企鹅声：关'],
    'Tes bunyi': ['Test sound', '试听'],
    'Bahasa': ['Language', '语言'],
    'Email yang boleh masuk': ['Allowed emails', '允许进入的邮箱'],
    'teman@gmail.com': ['friend@gmail.com', 'friend@gmail.com'],
    'Email teman': ['Friend email', '朋友的邮箱'],
    'Tambah': ['Add', '添加'],
    'Keluarkan': ['Remove', '移除'],
    'Yakin?': ['Sure?', '确定？'],
    'Keluar akun': ['Log out', '退出登录'],
    'Tutup': ['Close', '关闭'],
    'online': ['online', '在线'],
    'offline': ['offline', '离线'],
    'Keluar': ['Leave', '离开'],
    'Keluar dari panggilan dulu untuk ganti bahasa.': ['Leave the call before changing language.', '请先离开通话再切换语言。'],
    'Keluar dari panggilan dulu untuk merekam.': ['Leave the call before recording.', '请先离开通话再录音。'],
    'Selesaikan rekaman suara dulu.': ['Finish your recording first.', '请先完成录音。'],
    'Panggilan bisa dipakai setelah login.': ['Calls work after you log in.', '登录后才能通话。'],
    'Panggilan belum diizinkan. Perbarui Rules di Firebase, lalu muat ulang halaman.': ['Calls are not allowed yet. Update the Firebase Rules, then reload.', '通话尚未获得许可。请更新 Firebase Rules 后刷新页面。'],
    'Panggilan penuh, maksimal 6 orang.': ['The call is full (6 people max).', '通话已满，最多 6 人。'],
    'Gagal memulai panggilan. Cek internet dan Rules di Firebase.': ['Could not start the call. Check your internet and the Firebase Rules.', '无法开始通话，请检查网络和 Firebase Rules。'],
    'Panggilan terputus. Coba gabung lagi.': ['The call dropped. Try joining again.', '通话已中断，请重新加入。'],
    'Mikrofon tidak bisa dipakai. Cek izin mikrofon di browser.': ['Cannot use the microphone. Check the browser permission.', '无法使用麦克风，请检查浏览器权限。'],
    'Kamera tidak bisa dipakai. Cek izin kamera di browser.': ['Cannot use the camera. Check the browser permission.', '无法使用摄像头，请检查浏览器权限。'],
    'Browser ini tidak mendukung rekam suara.': ['This browser cannot record voice.', '此浏览器不支持录音。'],
    'Rekaman terlalu besar. Coba rekam lebih singkat.': ['The recording is too big. Try a shorter one.', '录音太大，请录短一些。'],
    'Pesan suara gagal terkirim. Coba lagi.': ['Voice message not sent. Try again.', '语音发送失败，请重试。'],
    'Pesan gagal terkirim. Coba kirim lagi.': ['Message not sent. Try again.', '消息发送失败，请重试。'],
    'Pesan gagal dihapus. Coba lagi.': ['Message not deleted. Try again.', '消息删除失败，请重试。'],
    'Pesan lama gagal dimuat. Coba lagi.': ['Could not load older messages. Try again.', '无法加载更早的消息，请重试。'],
    'Foto gagal terkirim. Coba lagi.': ['Photo not sent. Try again.', '照片发送失败，请重试。'],
    'Foto ini tidak bisa dibuka. Coba JPG atau PNG.': ['Cannot open this photo. Try a JPG or PNG.', '无法打开此照片，请使用 JPG 或 PNG。'],
    'Gagal menyalin. Blok kodenya lalu salin manual.': ['Could not copy. Select the code and copy it yourself.', '复制失败，请手动选中代码复制。'],
    'Gagal mengeluarkan. Coba lagi.': ['Could not remove. Try again.', '移除失败，请重试。'],
    'Nama gagal disimpan. Coba lagi.': ['Name not saved. Try again.', '名字保存失败，请重试。'],
    'Email ini tidak bisa dipakai.': ['This email cannot be used.', '\u6b64\u90ae\u7bb1\u65e0\u6cd5\u4f7f\u7528\u3002'],
    'Email gagal ditambahkan. Coba lagi.': ['Email not added. Try again.', '\u90ae\u7bb1\u6dfb\u52a0\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002']
  };
  const pola = [
    [/^(\d+) hasil$/, '$1 results', '$1 条结果'],
    [/^(\d+) online$/, '$1 online', '$1 \u4eba\u5728\u7ebf'],
    [/^(.+) \(kamu\)$/, '$1 (you)', '$1\uff08\u4f60\uff09'],
    [/^Terkirim ke (\d+) perangkat\.$/, 'Sent to $1 devices.', '\u5df2\u53d1\u9001\u5230 $1 \u53f0\u8bbe\u5907\u3002'],
    [/^(\d+) orang sedang mengetik\u2026$/, '$1 people are typing\u2026', '$1 \u4eba\u6b63\u5728\u8f93\u5165\u2026'],
    [/^(.+, .+) sedang mengetik\u2026$/, '$1 are typing\u2026', '$1 \u6b63\u5728\u8f93\u5165\u2026'],
    [/^(.+) sedang mengetik\u2026$/, '$1 is typing\u2026', '$1 \u6b63\u5728\u8f93\u5165\u2026'],
    [/^Merekam (\d+) dari 60 detik$/, 'Recording, $1 of 60 seconds', '\u5f55\u97f3\u4e2d $1 / 60 \u79d2'],
    [/^(\u{1F50A} .+) \u00b7 (\d+) orang$/u, '$1 \u00b7 $2 people', '$1 \u00b7 $2 \u4eba'],
    [/^(\u{1F50A} .+) \u00b7 kamu sendirian$/u, '$1 \u00b7 just you', '$1 \u00b7 \u53ea\u6709\u4f60'],
    [/^Panggilan grup, (\d+) orang$/, 'Group call, $1 people', '\u7fa4\u7ec4\u901a\u8bdd\uff0c$1 \u4eba'],
    [/^(.+) memanggil\u2026$/, '$1 calling\u2026', '$1 \u6b63\u5728\u547c\u53eb\u2026'],
    [/^(.+) sedang di panggilan$/, 'In a call: $1', '\u901a\u8bdd\u4e2d\uff1a$1'],
    [/^Membalas (.+?): ([^]*)$/, 'Replying to $1: $2', '\u56de\u590d $1\uff1a$2'],
    [/^Login gagal \((.+)\)\. Coba lagi\.$/, 'Login failed ($1). Try again.', '\u767b\u5f55\u5931\u8d25\uff08$1\uff09\uff0c\u8bf7\u91cd\u8bd5\u3002'],
    [/^Grup ini belum punya admin\..* login sebagai (.+)\.$/, 'This group has no admin yet. The admin decides who can come in. You are logged in as $1.', '\u7fa4\u7ec4\u8fd8\u6ca1\u6709\u7ba1\u7406\u5458\u3002\u7ba1\u7406\u5458\u51b3\u5b9a\u8c01\u53ef\u4ee5\u8fdb\u5165\u3002\u4f60\u5f53\u524d\u767b\u5f55\u7684\u662f $1\u3002'],
    [/^Minta admin menambahkan email ini: (.+?)\. Halaman.*$/, 'Ask the admin to add this email: $1. This page opens by itself once you are added.', '\u8bf7\u8ba9\u7ba1\u7406\u5458\u6dfb\u52a0\u6b64\u90ae\u7bb1\uff1a$1\u3002\u6dfb\u52a0\u540e\u9875\u9762\u4f1a\u81ea\u52a8\u6253\u5f00\u3002']
  ];
  const isiKutipan = { 'Video': ['Video', '\u89c6\u9891'], 'Foto': ['Photo', '\u7167\u7247'], 'Pesan suara': ['Voice message', '\u8bed\u97f3\u6d88\u606f'], 'Stiker': ['Sticker', '\u8d34\u7eb8'], '[kode]': ['[code]', '[\u4ee3\u7801]'] };
  const arti = s => {
    const k = s.trim();
    if (Object.hasOwn(kata, k)) return s.replace(k, () => kata[k][no]);
    for (const p of pola) if (p[0].test(k)) return k.replace(p[0], p[no + 1]);
    return s;
  };
  const teks = n => {
    const p = n.parentElement;
    if (p === null || p.closest('script,style,textarea,.bahasa,.chan span:first-child,.nm,#grups')) return;
    if (p.closest('.txt') && p.closest('.kode>div') === null) return;
    let baru;
    if (p.matches('.quote')) {
      const k = n.data.slice(2);
      baru = n.data.startsWith(': ') && Object.hasOwn(isiKutipan, k) ? ': ' + isiKutipan[k][no] : n.data;
    } else if (p.matches('.nick,.quote span,.tile:not(.me) b')) baru = n.data === 'Mantan anggota' ? kata[n.data][no] : n.data;
    else baru = arti(n.data);
    if (baru === n.data) return;
    n.data = baru;
  };
  const atribut = e => { for (const a of ['title', 'placeholder', 'aria-label']) if (e.hasAttribute(a)) { const v = e.getAttribute(a), b = arti(v); if (b === v) continue; e.setAttribute(a, b); } };
  const semua = n => {
    if (n.nodeType === 3) return teks(n);
    if (n.nodeType === 1) { atribut(n); n.querySelectorAll('[title],[placeholder],[aria-label]').forEach(atribut); const w = document.createTreeWalker(n, 4); while (w.nextNode()) teks(w.currentNode); }
  };
  const gaya = document.createElement('style');
  gaya.textContent = '.bahasa{display:flex;gap:8px}#gate .bahasa{justify-content:center}#gate .bahasa button,.bahasa button{width:auto;min-height:36px;padding:5px 12px;font-size:13px}.bahasa [aria-pressed=true]{border-color:var(--amber);color:var(--amber)}';
  document.head.append(gaya);
  const pilih = () => {
    const d = document.createElement('div');
    d.className = 'bahasa';
    for (const [k, n] of [['id', 'Indonesia'], ['en', 'English'], ['zh', '\u4e2d\u6587']]) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = n; b.setAttribute('aria-pressed', String(k === lang));
      b.onclick = () => {
        if (k === lang) return;
        if (document.getElementById('callCtl').hidden === false) { document.getElementById('dlgErr').textContent = 'Keluar dari panggilan dulu untuk ganti bahasa.'; return; }
        try { localStorage.setItem('tic-bahasa', k); } catch (e) {}
        location.reload();
      };
      d.append(b);
    }
    return d;
  };
  document.getElementById('gate').append(pilih());
  const bagian = document.createElement('section'), judul = document.createElement('h2');
  judul.textContent = 'Bahasa';
  bagian.append(judul, pilih());
  const sini = document.getElementById('bahasaSini'); if (sini) sini.append(bagian); else document.getElementById('admin').before(bagian);
  if (no === -1) return;
  semua(document.body);
  new MutationObserver(l => { for (const m of l) { if (m.type === 'attributes') atribut(m.target); else m.addedNodes.forEach(semua); } }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['title'] });
})();