const CACHE='narracao-propria-v2';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(chaves){
    return Promise.all(chaves.filter(function(c){return c!==CACHE;}).map(function(c){return caches.delete(c);}));
  }).then(function(){return clients.claim();}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  // Só guarda o próprio módulo; nunca a Sala nem outras páginas
  if(!url.pathname.endsWith('/05-narracao-propria.html')&&url.origin===self.location.origin)return;
  e.respondWith(
    fetch(e.request).then(function(resp){
      if(resp&&resp.ok){
        const copia=resp.clone();
        caches.open(CACHE).then(function(cache){cache.put(e.request,copia);});
      }
      return resp;
    }).catch(function(){return caches.match(e.request);})
  );
});
