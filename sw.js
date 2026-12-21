/* Saves the phone map on the visitor's phone, so it opens without a signal.
   Each version is saved as one complete set. A new version is used only once all of it has arrived, so old and new files never mix.
   For every update, raise the number in BOX. */
const BOX='event-map-15', FILES=['./','settings.js?v=15','words.js?v=15','map.js?v=15','map.css?v=15','phone.css?v=15','display.woff2?v=15','cond.woff2?v=15','body.woff2?v=15','ta-body.woff2?v=15','ta-cond.woff2?v=15','ta-display.woff2?v=15','body-sc-phone.woff2?v=15','cond-sc-phone.woff2?v=15','display-sc-phone.woff2?v=15','top.jpg?v=15'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(BOX).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^event-map-\d+$/.test(x)&&x!==BOX).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/ok\.png|tv\.|-tv|signs/.test(u.pathname))return;
  e.respondWith(caches.open(BOX).then(async c=>(await c.match(e.request.mode==='navigate'?'./':e.request))||fetch(e.request).then(r=>{if(r.ok&&(e.request.mode==='navigate'||u.search))c.put(e.request.mode==='navigate'?'./':e.request,r.clone());return r}).catch(async x=>{const old=await c.match(e.request,{ignoreSearch:true});if(old)return old;throw x})))});
