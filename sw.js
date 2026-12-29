const version='wen-gua-v11'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll('./ index.html sanxiang.html incense11.mjs incense11.css ritual.css ritual.mjs altar.png engine.mjs deep.mjs v5.html mobile5.css mobile5.mjs light5.mjs silver.wav local4.mjs plain.mjs focus.mjs random.mjs rules.mjs lunar.js store2.mjs book2.mjs manifest.webmanifest quiet.wav m.ttf room.png shell.png 192.png 512.png'.split(' '))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{if(e.request.method!=="GET")return; e.respondWith(caches.open(version).then(async c=>{
 if(e.request.mode==='navigate'){try{let fresh=await fetch(e.request,{cache:'no-cache'});if(fresh.ok)return fresh}catch{}return (await c.match(e.request,{ignoreSearch:true}))||c.match('./')}
 let r=await c.match(e.request)
 if(!r)return fetch(e.request)
 let range=e.request.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/)
 if(!range)return r
 let b=await r.arrayBuffer(),s=+range[1],end=Math.min(b.byteLength-1,range[2]?+range[2]:Infinity)
 return new Response(b.slice(s,end+1),{status:206,headers:{'Content-Range':'bytes '+s+'-'+end+'/'+b.byteLength,'Content-Type':r.headers.get('Content-Type'),'Content-Length':end-s+1,'Accept-Ranges':'bytes'}})
}))

}

