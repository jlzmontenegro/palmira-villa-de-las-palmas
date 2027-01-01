// Revisión automática: después de cada edición comprueba la sintaxis de los archivos del juego que cambiaron desde la última vez.
// La llama el hook PostToolUse de .claude/settings.json. Sale con 2 y dice qué archivo quedó mal.
import fs from 'node:fs';import path from 'node:path';import {execFile} from 'node:child_process';
const R=path.resolve(import.meta.dirname,'..'),M=path.join(R,'.claude','.revisado'),t0=Date.now(),de=fs.existsSync(M)?+fs.readFileSync(M,'utf8')||0:t0-6e5;
const L=['src','herramientas','herramientas/avisos'].flatMap(d=>fs.readdirSync(path.join(R,d)).filter(f=>/\.m?js$/.test(f)).map(f=>path.join(R,d,f))).filter(f=>fs.statSync(f).mtimeMs>de);
const mal=[];for(let i=0;i<L.length;i+=6)await Promise.all(L.slice(i,i+6).map(f=>new Promise(s=>execFile(process.execPath,['--check',f],(e,_,er)=>{if(e)mal.push(path.relative(R,f)+'\n'+er.split('\n').slice(0,5).join('\n').slice(0,600));s()}))));
if(mal.length){console.error('Archivo del juego con error de sintaxis:\n'+mal.join('\n'));process.exit(2)}
fs.writeFileSync(M,String(t0));
