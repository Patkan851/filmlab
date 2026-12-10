// Online: the page comes from the network, so a new version shows on the next open.
// Offline: everything comes from the cache. Bump VERSION on every change.
const VERSION = "filmlab-5";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request, {cache: "no-store"}).then(r => {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put("./", copy)); return r;
    }).catch(() => caches.match("./")));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
