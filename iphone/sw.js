const version='wengua-ios-1'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll('./ 192.png 512.png altar.png copy.mjs incense11.css incense11.mjs index.html LICENSE-lunar.txt light5.mjs lunar.js m.ttf manifest.webmanifest mobile5.css motion.mjs OFL.txt.txt quiet.wav random.mjs ritual.mjs room.png rules.mjs shell.png silver.wav store2.mjs'.split(' '))).then(()=>self.skipWaiting()))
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

