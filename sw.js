const CACHE='quickdl-studio-v1';
const APP=['/','/manifest.json','/static/icon-192.png','/static/icon-512.png','/static/studio.css','/static/studio.js'];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(APP)).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('quickdl-')&&key!==CACHE)
    .map(key=>caches.delete(key)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==location.origin||!APP.includes(url.pathname))return;
  event.respondWith(fetch(request,{cache:'no-store'}).catch(()=>caches.match(url.pathname)));
});
