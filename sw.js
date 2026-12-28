// Lets the tracker open without a connection. Always tries the newest version first. Your record is not kept here.
const C='mandala-2',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon.ico'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mandala-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
 const old=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):undefined));
 e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]).catch(async()=>(await old())||net))});
