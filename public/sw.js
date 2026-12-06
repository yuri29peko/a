// Network-first shell: update on the next launch, cached fallback when offline.
const VERSION = 'musou-__BUILD_ID__';
const root = new URL('./', self.location.href).href;
self.addEventListener('install', event => {
  event.waitUntil(fetch(new URL('precache.json',root),{cache:'no-store'}).then(response=>{if(!response.ok)throw new Error('Precache unavailable');return response.json();}).then(files=>caches.open(VERSION).then(cache=>cache.addAll(files.map(file=>new URL(file,root).href)))));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('musou-') && key !== VERSION).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url=new URL(event.request.url);
  if(event.request.method!=='GET' || url.origin!==self.location.origin || !url.href.startsWith(root))return;
  // Never cache dev output or cross-session React flight payloads.
  if(url.pathname.includes('/_next/webpack') || url.searchParams.has('_rsc'))return;
  event.respondWith(fetch(event.request).then(response=>{
    if(response.ok && response.type==='basic') {const copy=response.clone();event.waitUntil(caches.open(VERSION).then(cache=>cache.put(event.request,copy)).catch(()=>{}));}
    return response;
  }).catch(async()=>{const cached=await caches.match(event.request);if(cached)return cached;if(event.request.mode==='navigate')return (await caches.match(root))||Response.error();return Response.error();}));
});
