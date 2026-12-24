addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('push',e=>e.waitUntil(self.registration.showNotification('pnq: conferma richiesta',{body:'Tocca per vedere la modifica e confermare con l\u2019impronta.',tag:'pnq',renotify:true,requireInteraction:true,data:e.data.json().r})));
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.openWindow('./#r='+e.notification.data))});
