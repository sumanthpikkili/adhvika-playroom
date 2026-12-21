self.oninstall=e=>e.waitUntil(caches.open('playroom-'+self.registration.scope).then(c=>c.addAll(['./','./book.pdf','./manifest.json'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))
