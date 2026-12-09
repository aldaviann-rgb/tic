addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('push', e => e.waitUntil((async () => {
  const d = e.data.json(), apple = /iPhone|iPad|Macintosh.*Safari/.test(navigator.userAgent) && /Chrome|Edg/.test(navigator.userAgent) === false;
  const buka = (await clients.matchAll({ type: 'window' })).some(c => c.visibilityState === 'visible');
  if (buka && apple === false && d.tes === undefined && d.umum === undefined) return;
  await registration.showNotification(d.judul, {
    body: d.isi, icon: 'ikon-penguin.png', tag: d.telepon ? 'tic-telepon' : d.umum ? 'tic-umum' : 'tic-pesan', renotify: true,
    requireInteraction: Boolean(d.telepon), vibrate: d.telepon ? [500, 250, 500, 250, 500, 250, 500] : [150, 80, 150]
  });
})()));
addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const c = (await clients.matchAll({ type: 'window' }))[0];
    return c ? c.focus() : clients.openWindow('./');
  })());
});