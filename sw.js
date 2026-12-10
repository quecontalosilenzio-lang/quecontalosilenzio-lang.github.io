// Guarda la web en el móvil la primera vez que se abre, para que el recorrido funcione sin cobertura.
// Generado por herramientas/publicar.py; no editar a mano.
const VERSION = "lsqc-84c1e36c6c";
const ARCHIVOS = [
  "./",
  "index.html",
  "datos.js",
  "plano.js",
  "fotos/a01.jpg",
  "fotos/a02.jpg",
  "fotos/a03.jpg",
  "fotos/a04.jpg",
  "fotos/a05.jpg",
  "fotos/a06.jpg",
  "fotos/a07.jpg",
  "fotos/a08.jpg",
  "fotos/a09.jpg",
  "fotos/a10.jpg",
  "fotos/a11.jpg",
  "fotos/a12.jpg",
  "fotos/a13.jpg",
  "fotos/a14.jpg",
  "fotos/a15.jpg",
  "fotos/aereo-1997.jpg",
  "fotos/aereo.jpg",
  "fotos/h-macedonio-1919.jpg",
  "fotos/h-madoz.jpg",
  "fotos/h-planimetria-1927.jpg",
  "fotos/h-plano-1927.jpg",
  "fotos/plano-1927.jpg",
  "fotos/portada.jpg",
  "01/",
  "02/",
  "03/",
  "04/",
  "05/",
  "06/",
  "07/",
  "08/",
  "09/",
  "10/",
  "11/",
  "12/",
  "13/",
  "14/",
  "15/"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(claves => Promise.all(claves.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const pet = e.request;
  if (pet.method !== "GET") return;
  const dir = new URL(pet.url);
  const propia = dir.origin === location.origin;
  const letras = /fonts\.(googleapis|gstatic)\.com$/.test(dir.hostname);
  if (!propia && !letras) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const guardada = await cache.match(pet, { ignoreSearch: true });
    const red = fetch(pet).then(r => { if (r.ok || r.type === "opaque") cache.put(pet, r.clone()); return r; });
    if (guardada) { e.waitUntil(red.catch(() => {})); return guardada; }
    try { return await red; }
    catch (err) { return (pet.mode === "navigate" && await cache.match("./")) || Response.error(); }
  }));
});
