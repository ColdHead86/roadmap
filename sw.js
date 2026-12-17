/* Permite abrir la aplicación sin internet o con una red lenta.
   Intenta la versión publicada; si no responde en 3 segundos, abre la última copia guardada y la actualiza para la próxima vez. */
const CACHE = "roadmap-v2";
const ARCHIVOS = ["./", "manifest.webmanifest", "figtree.woff2", "icono-192.png", "icono-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => Promise.all(ARCHIVOS.map(a => c.add(a).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("roadmap-") && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const clave = e.request.mode === "navigate" ? self.registration.scope : e.request;
  // Se espera el archivo completo: una red que entrega la página a medias no deja la pantalla en blanco.
  const red = fetch(e.request, {cache: "no-cache"}).then(async r => {
    const cuerpo = await r.arrayBuffer(), copia = () => new Response(cuerpo.slice(0), {status: r.status, headers: {"Content-Type": r.headers.get("Content-Type") || ""}});
    if (r.ok && !r.redirected) await caches.open(CACHE).then(c => c.put(clave, copia())).catch(() => {});
    return copia();
  });
  const guardada = () => caches.match(clave);
  const espera = new Promise(s => setTimeout(s, 3000)).then(guardada).then(r => r || red);
  e.waitUntil(red.catch(() => {}));
  e.respondWith(Promise.race([red, espera]).catch(() => guardada().then(r => r || Response.error())));
});
