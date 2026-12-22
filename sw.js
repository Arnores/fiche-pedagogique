// VERSION est remplacée à chaque construction : un nouveau contenu crée un nouveau cache.
const C='fiches-44a3ee0b6e',FICHIERS=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('fiches-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// L'application s'ouvre depuis l'appareil, sans attendre le réseau ; la nouvelle version sert à l'ouverture suivante.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.match(e.request.mode==='navigate'?'./':e.request).then(r=>r||fetch(e.request)))});
