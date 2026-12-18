const V='carnet-v3';const FILES=['./','./index.html','./zxing.min.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const page=e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
e.respondWith(caches.open(V).then(c=>{
  /* page : réseau d'abord (dernière version tout de suite), cache si hors ligne */
  if(page)return fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request,{ignoreSearch:true}).then(m=>m||c.match('./index.html')));
  /* le reste : cache d'abord, mis à jour en arrière-plan */
  return c.match(e.request,{ignoreSearch:true}).then(m=>{const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>m);return m||net})}))});
