// Predios sin ficha alrededor de un sitio, con la cara que da a la vía más cercana: node herramientas/avisos/faltan.mjs x z [radio]
import {B,gana} from './edif.mjs';const {FRENTES}=await import('file:///'+process.cwd().replace(/\\/g,'/')+'/src/frentes.js');
const [x,z,R=85]=process.argv.slice(2).map(Number);for(const c of B){const a=(c.x0+c.x1)/2,b=(c.y0+c.y1)/2;if(Math.hypot(a-x,b-z)>R||(c.x1-c.x0)*(c.y1-c.y0)<18||gana(c,FRENTES))continue;console.log('#'+c.id,[c.x0,c.x1].map(v=>v.toFixed(0)).join('..'),[c.y0,c.y1].map(v=>v.toFixed(0)).join('..'),'p'+(c.pi??'?'))}
