// Keeps the app shell available offline. Bump VERSION when you change files.
const PREFIX = 'hs-live-';
const VERSION = PREFIX + 'v48';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'config.js', 'seed.js', 'version.js', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hs-') && !k.startsWith('hs-preview-') && k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Network first, so updates show up right away; fall back to cache when offline.
  // Network first. If the network fails or a file is briefly missing (e.g. mid-update), use the last good copy,
  // matching it even when the ?v= number differs, so the page never loads without its styles or script.
  // Page loads (navigations) go straight to the network, untouched, with the saved page only as an offline backup.
  // iPhones can show a blank screen if a service worker reshapes or redirects these.
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('index.html', { ignoreSearch: true }).then(m => m || caches.match('./'))));
    return;
  }
  const fallback = () => caches.match(e.request, { ignoreSearch: true }).then(m => m || caches.match(e.request));
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (!r.ok) return fallback().then(m => m || r);
    if (!r.redirected) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(fallback));
});
