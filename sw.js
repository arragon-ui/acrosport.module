const C = "acro-carnet-v2";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.png", "videos/fs.mp4", "videos/blanc.mp4", "videos/vert.mp4", "videos/bleu.mp4", "videos/noir.mp4"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(C).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match("index.html"))));
});
