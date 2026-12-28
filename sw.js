const C='munabbihi-v2';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  // صفحات التنقل: من الشبكة الأول عشان التحديثات توصل، ولو مفيش نت من الكاش
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(res=>{
      const cp=res.clone(); caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{}); return res;
    }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    const cp=res.clone(); caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{}); return res;
  })));
});
