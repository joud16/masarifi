const C="masarifi-1",SDK="https://www.gstatic.com/firebasejs/13.5.1/";
const FILES=["./","index.html","manifest.json","icon.png",SDK+"firebase-app.js",SDK+"firebase-auth.js",SDK+"firebase-firestore.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
const save=(r,res)=>{if(res.ok||res.type==="opaque"){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
  if(u.origin===location.origin)e.respondWith(fetch(r).then(res=>save(r,res)).catch(()=>caches.match(r,{ignoreSearch:true})));
  else if(/gstatic\.com|fonts\.googleapis\.com/.test(u.host))e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>save(r,res))));
});
