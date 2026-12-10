// Fast Attendance: keeps a copy of the app on this device so it opens without internet.
// It caches only the app's own files and its fonts. Your data is never sent anywhere.
const CACHE="fa-app-v4";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-180.png","./icon-512.png","./favicon.png","./lib/jspdf.umd.min.js","./lib/jspdf.plugin.autotable.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;const u=new URL(req.url);
  // fonts: from this device once saved (Google is not contacted again)
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(CACHE).then(async c=>(await c.match(req))||fetch(req).then(r=>{c.put(req,r.clone());return r})));return}
  if(u.origin!==location.origin)return;
  // the app: newest version when online (wait at most 4 s), the saved copy when offline
  e.respondWith((async()=>{const c=await caches.open(CACHE);
    const saved=()=>c.match(req,{ignoreSearch:true}).then(m=>m||c.match("./index.html"));
    const net=fetch(req).then(r=>{if(r.ok)c.put(req.mode==="navigate"?"./index.html":req,r.clone());return r});
    try{return await Promise.race([net,new Promise((_,no)=>setTimeout(()=>no(0),4000))])}
    catch(err){const m=await saved();if(m)return m;return net}})())});
