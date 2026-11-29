const C='mo-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','admin.html','manifest-loja.webmanifest','manifest.webmanifest','logo.png','config.js','icon-192.png','icon-512.png'])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&!x.startsWith('mo-ent-')&&!x.startsWith('mo-parc-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!='GET'||!(u.origin==location.origin||u.hostname=='cdn.jsdelivr.net'))return;
  const nav=r.mode=='navigate'||/\.html$|\/$/.test(u.pathname);   // páginas sempre da internet (sem cache do navegador); arquivos guardados só para usar sem internet
  e.respondWith(fetch(nav?new Request(r,{cache:'no-store'}):r).then(res=>{if(res.ok&&res.status!=206){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r)));
});
