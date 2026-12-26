const V='hb-op12262500',NETS='hb-nets-1',PZS='hb-pz-1';
const SHELL=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=V&&k!=NETS&&k!=PZS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin||/\/sw\.js$/.test(new URL(r.url).pathname))return;
 const net=/\/(maia1|maia|leela|magnus|hikaru|p_\w+|core)\//.test(r.url),pz=/\/(pz\/(op\/)?|gm\/)[\w-]+-\d+\.json/.test(r.url);
 if(r.mode=='navigate'||/\/(index\.html)?$/.test(new URL(r.url).pathname)){ // the page: newest first, saved copy offline
  e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(k=>k.put('./index.html',c))}return res}).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(net?NETS:pz?PZS:V).then(k=>k.put(r,c))}return res})))});
