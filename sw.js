/* ============ Proclama — service worker (funcionar sem internet) ============
   Ao mudar arquivos do site, aumente a VERSAO para os celulares baixarem a nova versão. */
const VERSAO = "proclama-v1";
const ARQUIVOS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/style.css",
  "js/calendario.js",
  "js/santos.js",
  "js/conteudo.js",
  "js/conteudo2.js",
  "js/biblia.js",
  "js/avisos.js",
  "js/lateral.js",
  "js/app.js",
  "js/paginas.js",
  "js/paginas2.js",
  "js/recursos.js",
  "reflexoes.json",
  "icons/icone-192.png",
  "icons/icone-512.png",
  "icons/favicon.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((chaves) => Promise.all(chaves.filter((k) => k !== VERSAO).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Liturgia e reflexões: tenta a rede primeiro (conteúdo novo), usa a cópia guardada se estiver sem internet
  if (url.hostname === "liturgia.up.railway.app" || url.pathname.endsWith("reflexoes.json")) {
    e.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp.ok) { const copia = resp.clone(); caches.open(VERSAO).then((c) => c.put(req, copia)); }
          return resp;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Demais arquivos (site e fontes): usa a cópia guardada e atualiza em segundo plano
  e.respondWith(
    caches.match(req, { ignoreSearch: url.origin === location.origin }).then((guardado) => {
      const rede = fetch(req)
        .then((resp) => {
          if (resp.ok || resp.type === "opaque") { const copia = resp.clone(); caches.open(VERSAO).then((c) => c.put(req, copia)); }
          return resp;
        })
        .catch(() => guardado);
      return guardado || rede;
    })
  );
});
