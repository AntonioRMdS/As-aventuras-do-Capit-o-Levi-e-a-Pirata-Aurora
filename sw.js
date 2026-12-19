// Guarda os arquivos do jogo no celular para funcionar sem internet.
// Ao mudar qualquer arquivo, troque a versão abaixo para o celular baixar a nova.
const VERSAO='levi-aurora-v4';
const ARQUIVOS=['./', 'index.html', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'img/aurora-beijo.webp', 'img/aurora-curiosa.webp', 'img/aurora-determinada.webp', 'img/aurora-feliz.webp', 'img/aurora-full.webp', 'img/aurora-rindo.webp', 'img/levi-cheer.webp', 'img/levi-full.webp', 'img/levi-happy.webp', 'img/levi-laugh.webp', 'img/levi-think.webp', 'img/levi-wink.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&(new URL(e.request.url).origin===location.origin||/fonts\.(googleapis|gstatic)\.com/.test(e.request.url))){const cp=res.clone();caches.open(VERSAO).then(c=>c.put(e.request,cp))}
    return res;
  }).catch(()=>caches.match('./'))));
});
