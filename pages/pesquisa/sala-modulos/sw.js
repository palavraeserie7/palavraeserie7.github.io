const CACHE='narracao-propria-v2';

self.addEventListener('install',function(e){
  self.skipWaiting();
});

self.addEventListener('activate',function(e){
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;

  e.respondWith(
    caches.open(CACHE).then(function(cache){
      return cache.match(e.request).then(function(cached){
        const rede=fetch(e.request).then(function(resp){
          if(resp&&resp.ok)cache.put(e.request,resp.clone());
          return resp;
        }).catch(function(){
          return cached;
        });

        return cached||rede;
      });
    })
  );
});
