const C = "mdi-hd-202612031039";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  if (/\/(fotos|data)\//.test(u.pathname)) e.respondWith(caches.open(C).then(c => c.match(r).then(hit => hit || fetch(r).then(n => { if (n.ok) c.put(r, n.clone()); return n; }))));
  else if (r.mode === "navigate") e.respondWith(fetch(r).then(n => { const k = n.clone(); caches.open(C).then(c => c.put(r, k)); return n; }).catch(() => caches.match(r)));
});