const name='insel-v4-'+self.registration.scope;
self.onmessage=e=>{if(e.data==='activate')e.waitUntil(self.skipWaiting())};
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon.png','./icon-180.png','./icon-192.png'].map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))));
self.onactivate=e=>e.waitUntil(Promise.all(['insel-v2-','insel-v3-'].map(k=>caches.delete(k+self.registration.scope))));
self.onfetch=e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const cache=await caches.open(name);
 try{
 const response=await fetch(req);
 if(response.ok&&req.mode==='navigate'){
 await cache.put('./',response.clone()).catch(()=>{});
 }
 return response;
 }catch{return (await cache.match(req.mode==='navigate'?'./':req,{ignoreSearch:true}))||Response.error()}
 })())
};
