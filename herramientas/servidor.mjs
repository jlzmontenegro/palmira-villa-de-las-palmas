import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const raiz=path.resolve(import.meta.dirname,'..'),T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
http.createServer((q,r)=>{let p=path.join(raiz,decodeURIComponent(q.url.split('?')[0]));if(!p.startsWith(raiz)){r.writeHead(403);return r.end()}
 if(p.endsWith(path.sep))p+='index.html';fs.readFile(p,(e,b)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(p)]||'application/octet-stream','cache-control':'no-store'});r.end(e?'404':b)})}).listen(process.env.PORT||8123,'127.0.0.1',()=>console.log('http://localhost:'+(process.env.PORT||8123)));
