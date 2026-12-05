// Kunhã service worker: funciona sem internet depois do primeiro acesso.
const V='kunha-v6';
const FONTES='https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800&family=Instrument+Sans:wght@400;500;600;700&family=Atkinson+Hyperlegible:wght@400;700&display=swap';
const CORE=['./','index.html','landing.html','img/tela-inicio.webp','img/tela-agir.webp','img/tela-caso.webp','css/app.css','js/config.js','js/data.js','js/app.js','js/a11y.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE))
  // fontes da identidade Clareira: tenta guardar já na instalação, sem impedir a instalação se estiver sem internet
  .then(()=>caches.open(V+'-fontes').then(c=>c.add(FONTES)).catch(()=>{}))
  .then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V&&n!==V+'-fontes').map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  // fontes do Google: guardar para uso offline
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(V+'-fontes').then(async c=>{const r=await c.match(e.request);if(r)return r;const n=await fetch(e.request);c.put(e.request,n.clone());return n}).catch(()=>caches.match(e.request)));return}
  if(u.origin!==location.origin)return; // APIs e CDNs: sempre pela rede
  // app: rede primeiro (pega atualização), cache se estiver sem internet
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return self.clients.openWindow('./#/encontro')}))});
