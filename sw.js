/* ¿Cuál es? · funcionamiento sin internet. Versión del paquete: a6d7289891 (cambia sola cada vez que se arma una versión nueva) */
const CACHE='cuales-a6d7289891';
const ARCHIVOS=['./','./index.html','./manifest.webmanifest','./iconos/icono-192.png','./iconos/icono-512.png','./iconos/icono-maskable-512.png','./iconos/apple-touch-icon.png'];
self.addEventListener('install', e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS.map(u=>new Request(u,{cache:'reload'}))))); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('cuales-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('message', e=>{ if(e.data==='saltar') self.skipWaiting(); });
self.addEventListener('fetch', e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.origin!==location.origin) return;
  if(r.mode==='navigate'){ e.respondWith(caches.match('./index.html').then(c=>c||fetch(r))); return; }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r)));
});
