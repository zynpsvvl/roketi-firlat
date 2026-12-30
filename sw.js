/* Çevrimdışı çalışma: dosyaları önbelleğe al */
const C='roketi-firlat-v6';
const F=['./','index.html','css/style.css','css/defter.css','js/config.js','js/questions.js','js/cizim.js','js/flat2d.js','js/audio.js','js/data.js','js/game.js','fonts/Poppins-Regular.ttf','fonts/Poppins-Medium.ttf','fonts/Poppins-Bold.ttf','icon.svg','icon-192.png','manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('roketi-firlat')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.endsWith('.mp4'))return; // videolar doğrudan
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request)));});
