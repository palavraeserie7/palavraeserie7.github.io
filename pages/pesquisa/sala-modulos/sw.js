const CACHE='narracao-propria-v3';
const PAGINA='05-narracao-propria.html';
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){return c.add(PAGINA).catch(function(){});}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(chaves){
    return Promise.all(chaves.filter(function(c){return c!==CACHE;}).map(function(c){return caches.delete(c);}));
  }).then(function(){return clients.claim();}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin||!url.pathname.endsWith('/'+PAGINA))return;
  e.respondWith(
    fetch(e.request).then(function(resp){
      if(resp&&resp.ok){
        const copia=resp.clone();
        caches.open(CACHE).then(function(cache){cache.put(e.request,copia);});
      }
      return resp;
    }).catch(function(){return caches.match(e.request,{ignoreSearch:true});})
  );
});
