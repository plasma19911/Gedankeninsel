const name='insel-v1-'+self.registration.scope;
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon.png','./icon-180.png','./icon-192.png'])));
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.open(name).then(c=>c.match(e.request,{ignoreSearch:true}))))}
