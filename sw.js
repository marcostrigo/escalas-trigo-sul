// Lembretes no celular
const URL_DB='https://nefmkzyslpifuticqffi.supabase.co',CHAVE='sb_publishable_5WNZ_Ih3i7u3s6ealQgSmg_XPlayNyu';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Fica na tela até a pessoa tocar e avisa ao banco que chegou
const chegou=async k=>{try{const s=await self.registration.pushManager.getSubscription();if(s&&k)await fetch(URL_DB+'/rest/v1/rpc/recebi',{method:'POST',headers:{'Content-Type':'application/json',apikey:CHAVE},body:JSON.stringify({e:s.endpoint,c:k})})}catch{}};
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.t||'Escalas Trigo Sul',{body:d.x||'Abra o aplicativo.',icon:'icone.png',tag:d.k||'escalas',data:d.k||'',renotify:true,requireInteraction:true,silent:false,vibrate:[300,150,300,150,300],timestamp:Date.now()}).then(()=>chegou(d.k)))});
// O toque abre direto o assunto do aviso
self.addEventListener('notificationclick',e=>{e.notification.close();const k=e.notification.data||'';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l.length){l[0].postMessage({ir:k});return l[0].focus()}return self.clients.openWindow('./'+(k?'#ir='+encodeURIComponent(k):''))}))});
