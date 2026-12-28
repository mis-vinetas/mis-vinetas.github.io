// Guarda la app para abrirla sin conexión. ARCHIVOS y VERSION se rellenan al compilar.
// Una versión nueva espera a que la app diga «activar»: así nunca cambia mientras se lee.
const VERSION = 'lector-900b6b65b81a'
const ARCHIVOS = ["LICENCIAS.txt","app.webmanifest","assets/index-Bx9WiWp5.js","assets/index-DMLmvsG7.css","assets/worker-B9MMDuIj.js","icono-180.png","icono-192.png","icono-512.png","./"]
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))))
})
self.addEventListener('message', e => { if (e.data === 'activar') self.skipWaiting() })
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^(prueba|lector)-/.test(k) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  const buscado = e.request.mode === 'navigate' ? './' : e.request
  e.respondWith(caches.open(VERSION).then(c => c.match(buscado, { ignoreSearch: true })).then(r => r ?? fetch(e.request)))
})
