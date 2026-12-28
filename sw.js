/* pamięć plików gry: kolejne uruchomienia bez pobierania */
const O='bs-obrazy-eaa0003f',P='bs-pliki',S='bs-strona',K=["dane-a.js?v=3a987511", "dane-b.js?v=f0b0be7e", "gra.js?v=7cd731c7"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(P).then(c=>Promise.all([...K,'three.min.js'].map(async u=>{if(!(await c.match(u))){const r=await fetch(u);if(r.ok)await c.put(u,r)}}))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('bs-')&&![O,P,S].includes(k))await caches.delete(k);await self.clients.claim();
 const c=await caches.open(P);for(const q of await c.keys())if(![...K,'three.min.js'].some(u=>q.url.endsWith('/'+u)))await c.delete(q)})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/h/')||u.pathname.includes('/i/'))return;
 if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(S),old=await c.match('index.html');const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok)c.put('index.html',r.clone());return r});net.catch(()=>{});
   if(!old)return net;return Promise.race([net.catch(()=>old.clone()),new Promise(r=>setTimeout(()=>r(old),2500))])})());return}
 if(!/\.(js|webp|svg|png)$/.test(u.pathname)||u.pathname.endsWith('/sw.js'))return;
 e.respondWith((async()=>{const c=await caches.open(/\.js$/.test(u.pathname)?P:O),h=await c.match(q);if(h)return h;const r=await fetch(q,{cache:'no-cache'});if(r.ok)e.waitUntil(c.put(q,r.clone()));return r})())});
