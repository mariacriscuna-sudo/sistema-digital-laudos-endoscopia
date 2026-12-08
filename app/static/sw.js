const CACHE_OFFLINE = "endoscopia-pagina-offline-v2";
const PAGINA_OFFLINE = "/static/offline.html";

self.addEventListener("install", (evento) => {
  evento.waitUntil((async () => {
    const cache = await caches.open(CACHE_OFFLINE);
    await cache.add(new Request(PAGINA_OFFLINE, { cache: "reload" }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil((async () => {
    const nomes = await caches.keys();
    await Promise.all(nomes
      .filter((nome) => nome.startsWith("endoscopia-pagina-offline-") && nome !== CACHE_OFFLINE)
      .map((nome) => caches.delete(nome)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (evento) => {
  const pedido = evento.request;
  if (pedido.mode !== "navigate" || new URL(pedido.url).origin !== self.location.origin) {
    return;
  }
  evento.respondWith((async () => {
    try {
      return await fetch(pedido, { cache: "no-store" });
    } catch {
      const cache = await caches.open(CACHE_OFFLINE);
      return (await cache.match(PAGINA_OFFLINE)) || Response.error();
    }
  })());
});
