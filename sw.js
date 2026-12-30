// Keeps the whole game on the device so it works offline. The version changes with every build, which fetches the new files.
const CACHE = 'goldidoku-9b493bc957';
const FILES = ["./", "art.js", "art2.js", "baloo2.woff2", "boards.js", "game.js", "icons/apple-touch-icon.png", "icons/favicon-48.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "levels.js", "looks.js", "manifest.webmanifest", "sound.js"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))) });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('goldidoku-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(key, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
