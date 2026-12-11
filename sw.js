const VERSION='1.14.17';
const PREFIX='jcc-pwa:'+self.registration.scope+':';
const SHELL=PREFIX+'shell-'+VERSION;
const IMAGES=PREFIX+'portraits-v1';
const ROOT=new URL('./',self.registration.scope).href;
const ENTRY=new URL('index.html',ROOT).href;
const FILES=['index.html','manifest.webmanifest','icon-01-centered-192.png','icon-01-centered-512.png','icon-01-centered-maskable-512.png','s19-trait-icons.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(SHELL);
 await cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(PREFIX+'shell-')&&name!==SHELL)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET')return;
 if(req.mode==='navigate'&&(u.href.split('?')[0]===ROOT||u.href.split('?')[0]===ENTRY)){
  event.respondWith((async()=>{const c=await caches.open(SHELL);return await c.match(ENTRY)||fetch(req);})());return;
 }
 if(FILES.includes(u.href)){
  event.respondWith((async()=>{const c=await caches.open(SHELL);return await c.match(req)||fetch(req);})());return;
 }
 if((req.destination==='image'||req.destination==='')&&((u.hostname==='tft.ninja'&&u.pathname.startsWith('/img/sets/19/splash/'))||(u.hostname==='ddragon.leagueoflegends.com'&&u.pathname.includes('/img/champion/')))){
  event.respondWith((async()=>{const c=await caches.open(IMAGES);const hit=await c.match(req);
   try{const response=await fetch(req);if(response.ok||response.type==='opaque'){try{await c.put(req,response.clone());const keys=await c.keys();if(keys.length>200)await c.delete(keys[0]);}catch{}return response;}return hit||response;}catch(e){if(hit)return hit;throw e;}})());
 }
});