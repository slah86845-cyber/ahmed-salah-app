const http=require('node:http')
const fs=require('node:fs')
const types={png:'image/png',html:'text/html; charset=utf-8',js:'text/javascript',webp:'image/webp',mp4:'video/mp4',svg:'image/svg+xml',webmanifest:'application/manifest+json'}
http.createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1).replace(/^studio\//,'')||'cinematic-preview.html'
 if(name==="studio-sw.js"&&!req.url.startsWith("/studio/")){res.writeHead(404).end();return}
 if(!/^(studio-sw\.js|studio\.webmanifest|asm-(192|512)\.png|cinematic-(preview|standalone)\.html|cinematic-(booking|3d|media|raed)\.js|(green|hoodie)\.(mp4|webp)|index\.html|icon\.svg|manifest\.webmanifest)$/.test(name)){
  res.writeHead(404).end();return
 }
 const size=fs.statSync(name).size
 const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
 const start=Number(range?.[1]||0),end=Math.min(size-1,Number(range?.[2]||size-1))
 if(start>end){res.writeHead(416).end();return}
 res.setHeader('Content-Type',types[name.split('.').pop()])
 res.setHeader('Content-Length',end-start+1)
 res.setHeader('Accept-Ranges','bytes')
 if(range)res.setHeader('Content-Range',`bytes ${start}-${end}/${size}`)
 res.writeHead(range?206:200)
 if(req.method==='HEAD')res.end()
 else fs.createReadStream(name,{start,end}).pipe(res)
}).listen(3000,'0.0.0.0')
