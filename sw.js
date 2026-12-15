// Service worker Kampung Sobat WNI: bisa dibuka ulang walau sinyal lemah.
// Naikkan angka VERSI setiap kali file game diganti supaya cache diperbarui.
const VERSI="kampung-v10";
const AWAL=["./","manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSI).then(c=>c.addAll(AWAL).catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSI).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin||/\.(mp3|ogg|wav|m4a)$/i.test(u.pathname))return;
 e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(VERSI).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match("./"))))});
