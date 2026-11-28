const C="umra-v14",F=["./","./index.html","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.pathname.endsWith("version.json"))return;
 if(r.mode==="navigate"||u.pathname.endsWith(".html")||u.pathname.endsWith("/")){
  e.respondWith(fetch(r,{cache:"no-store"}).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put("./index.html",c));return n}).catch(()=>caches.match("./index.html")));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(r,c));return n})))});
