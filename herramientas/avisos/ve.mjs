// node ve.mjs "vía" x0 x1 z0 z1 → muros con número de edificio y ficha que gana
import {execFileSync} from 'node:child_process';import {toca,gana} from './edif.mjs';const {FRENTES}=await import('file:///'+process.cwd().replace(/\\/g,'/')+'/src/frentes.js');
const o=execFileSync('node',[new URL('lados.mjs',import.meta.url).pathname.slice(1),...process.argv.slice(2)],{encoding:'utf8'});
for(const l of o.split('\n')){const m=l.match(/\((-?[\d.]+),(-?[\d.]+)\)/);if(!m)continue;const T=toca([+m[1],+m[2]]);console.log(l.trim(),T.map(c=>{const f=gana(c,FRENTES);return '#'+c.id+(f?JSON.stringify(f):'')}).join(' ')||'¿sin edificio?')}
