// Pone en index.html la huella de cada módulo, para que el navegador nunca mezcle archivos viejos con nuevos.
// Uso: node herramientas/version.mjs (antes de publicar)
import fs from 'node:fs';import {createHash} from 'node:crypto';import path from 'node:path';
const R=path.resolve(import.meta.dirname,'..'),h=b=>createHash('sha1').update(b).digest('hex').slice(0,8),L=fs.readdirSync(R+'/src').filter(f=>f.endsWith('.js')).sort();
const lee=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n'),imports={three:'./lib/three.module.js'};let t='';for(const f of L){const v=h(lee(`${R}/src/${f}`));t+=v;imports[`./src/${f}`]=`./src/${f}?v=${v}`}
// Si el navegador guardó una página vieja, la cambia por la nueva una sola vez y antes de jugar
const REV="if(!navigator.webdriver&&location.protocol==='https:')fetch(location.pathname,{cache:'reload'}).then(r=>r.ok?r.text():'').then(t=>{const v=(t.match(/VER='(\\w+)'/)||[])[1];if(v&&v!==VER&&!window.palmira?.jugado&&sessionStorage.verN!==v){sessionStorage.verN=v;location.reload()}}).catch(()=>{})";
const e=h(lee(R+'/estilo.css'));let s=fs.readFileSync(R+'/index.html','utf8');
s=s.replace(/(<script>window\.VER='.*?<\/script>\r?\n)?<script type="importmap">.*?<\/script>/s,`<script>window.VER='${h(t)}';${REV}</script>\n<script type="importmap">${JSON.stringify({imports})}</script>`).replace(/src="src\/juego\.js[^"]*"/,`src="${imports['./src/juego.js'].slice(2)}"`).replace(/href="estilo\.css[^"]*"/,`href="estilo.css?v=${e}"`);
fs.writeFileSync(R+'/index.html',s);console.log(L.length+' módulos, versión '+h(t));
