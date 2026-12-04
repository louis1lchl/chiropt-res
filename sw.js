const SHELL='chirosono-shell-v5',MEDIA='chirosono-media',FONTS='chirosono-polices';
const FILES=['./','index.html','data.js','frmap.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('chirosono-shell-')&&x!==SHELL).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin&&/\/(sons\/\d+\.mp3|photos\/[^/]+\.webp)$/.test(u.pathname)){e.respondWith(caches.open(MEDIA).then(async c=>{const h=await c.match(u.pathname);if(h)return h;const res=await fetch(r);if(res.ok&&res.status===200)c.put(u.pathname,res.clone());return res}));return}
 if(u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com'){e.respondWith(caches.open(FONTS).then(async c=>{const h=await c.match(r);if(h)return h;try{const res=await fetch(r);c.put(r,res.clone());return res}catch(x){return new Response('',{status:504})}}));return}
 if(u.origin===location.origin)e.respondWith(fetch(r).then(res=>{if(res.ok&&res.status===200)caches.open(SHELL).then(c=>c.put(r,res.clone()));return res}).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?caches.match(new URL('index.html',self.registration.scope).href):new Response('',{status:504}))));
});
