/* Carnet protéine : cache hors ligne.
   - la page (index.html) : réseau d'abord, cache si hors ligne
   - les fichiers versionnés (app.js?v=…, style.css?v=…) : cache d'abord, une nouvelle version = une nouvelle adresse
   - le reste (icônes, zxing) : cache d'abord, mis à jour en arrière-plan */
const V='carnet-v4';
const FILES=['./','./index.html','./zxing.min.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const page=e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
  const versioned=u.searchParams.has('v');
  e.respondWith(caches.open(V).then(async c=>{
    if(page){
      try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok)c.put(e.request,r.clone());return r}
      catch(x){return (await c.match(e.request,{ignoreSearch:true}))||(await c.match('./index.html'))||Response.error()}
    }
    if(versioned){
      const m=await c.match(e.request);if(m)return m;
      const r=await fetch(e.request,{cache:'no-cache'});
      if(r.ok){
        /* on garde seulement la dernière version de chaque fichier */
        const old=(await c.keys()).filter(k=>{const ku=new URL(k.url);return ku.pathname===u.pathname&&ku.search!==u.search});
        await Promise.all(old.map(k=>c.delete(k)));
        c.put(e.request,r.clone())}
      return r
    }
    const m=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>m||Response.error());
    return m||net
  }))
});
