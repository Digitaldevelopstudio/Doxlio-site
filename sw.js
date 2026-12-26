// Doxlio service worker: network-first, so updates show immediately.
// The cache is only an offline fallback for the site's own files (never user documents).
const V='dx-v5';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>k!==V).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.headers.has('range'))return;
  e.respondWith(
    fetch(r).then(res=>{
      if(res.ok&&res.status===200){
        const copy=res.clone();
        caches.open(V).then(c=>c.put(r,copy)).catch(()=>{});
      }
      return res;
    }).catch(async()=>{
      const hit=await caches.match(r);
      if(hit)return hit;
      if(r.mode==='navigate'){
        const home=await caches.match('/');
        if(home)return home;
      }
      return new Response('You are offline. Reconnect and try again.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    })
  );
});
