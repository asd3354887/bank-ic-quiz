/* quiz PWA: HTML 一律網路優先且不進 cache，方便「網站有更新」橫幅 */
const CACHE = 'quiz-shell-bankic_v3';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const isHtml = /\.html?$/i.test(u.pathname) || u.pathname.endsWith('/');
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && u.origin === location.origin && !isHtml && /\.(png|js|json)$/i.test(u.pathname)) {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return r;
  }).catch(() => caches.match(e.request)));
});
