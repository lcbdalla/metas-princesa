// Busca sempre a versão mais nova; sem internet, usa a última guardada.
const CACHE = "princesa-1";
const ARQUIVOS = ["./", "estilo.css", "app.js", "logica.js", "princesa.js", "manifest.webmanifest", "icon-192.png"];
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS))); });
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const u = e.request.url;
  if (e.request.method !== "GET" || !(u.startsWith(self.registration.scope) || /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u))) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try { const r = await fetch(e.request, { cache: "no-cache" }); if (r.ok) await c.put(e.request, r.clone()); return r; }
    catch (erro) { const g = await c.match(e.request, { ignoreSearch: u.startsWith(self.registration.scope) }); if (g) return g; throw erro; }
  })());
});
