const cacheName='asm-studio-v1'
const files=['./','cinematic-3d.js','cinematic-media.js','cinematic-raed.js',
 'cinematic-booking.js','asm-192.png','asm-512.png','studio.webmanifest','green.webp','hoodie.webp']
const urls=new Set(files.map(f=>new URL(f,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!urls.has(e.request.url))return
 e.respondWith(fetch(e.request).catch(()=>caches.open(cacheName).then(c=>c.match(e.request))))
})
