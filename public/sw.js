const NOM_CACHE = "brot-shell-v1";
const ARREL = self.registration.scope;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(NOM_CACHE).then(async (cache) => {
      await cache.addAll([
        ARREL,
        `${ARREL}manifest.webmanifest`,
        `${ARREL}favicon.svg`,
        `${ARREL}icon-192.png`,
        `${ARREL}icon-512.png`,
      ]);

      const respostaHtml = await fetch(ARREL);
      const html = await respostaHtml.text();
      const rutesAssets = html.match(/\/brot\/assets\/[^"'\s>]+/g) ?? [];
      if (rutesAssets.length > 0) {
        await cache.addAll([...new Set(rutesAssets)]);
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((claus) =>
        Promise.all(
          claus
            .filter((clau) => clau !== NOM_CACHE)
            .map((clau) => caches.delete(clau))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Desa els fitxers propis (HTML, JS, CSS, icones) perquè l'app obri sense connexió,
// però deixa passar les peticions externes (Spoonacular) perquè mostri l'estat d'error
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    fetch(request)
      .then((resposta) => {
        if (resposta.ok) {
          const copia = resposta.clone();
          caches.open(NOM_CACHE).then((cache) => cache.put(request, copia));
        }
        return resposta;
      })
      .catch(async () => {
        const guardat = await caches.match(request);
        if (guardat) return guardat;
        if (request.mode === "navigate") {
          return caches.match(ARREL);
        }
        throw new Error("Sense connexió");
      })
  );
});
