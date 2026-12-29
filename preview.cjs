const http=require('http'),fs=require('fs')
http.createServer((req,res)=>{
const n=req.url==='/'?'index.html':req.url.slice(1)
if(!/^[\w-]+\.\w+$/.test(n)||!fs.existsSync(n)){res.writeHead(404);return res.end()}
res.setHeader('Content-Type',({html:'text/html;charset=utf-8',css:'text/css',mjs:'text/javascript',js:'text/javascript',png:'image/png',wav:'audio/wav',ttf:'font/ttf'})[n.split('.').pop()]||'application/json')
fs.createReadStream(n).pipe(res)
}).listen(8791,'127.0.0.1')
