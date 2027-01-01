// Puntos y rumbo cada D metros: node ruta.mjs D vía z0 z1 [vía z0 z1 …] → una línea por punto (de sur a norte)
import {execFileSync} from 'node:child_process';const [D,...a]=process.argv.slice(2);let P=[];
for(let i=0;i<a.length;i+=3){const o=execFileSync('node',[process.argv[1].replace('ruta.mjs','vias.mjs'),a[i],D,'-4000','4000',a[i+1],a[i+2]],{encoding:'utf8'}).split('\n').slice(1).map(l=>l.match(/^(-?\d+),(-?\d+) lat=([\d.]+)&lng=(-[\d.]+)/)).filter(Boolean).map(m=>({x:+m[1],z:+m[2],la:m[3],ln:m[4],v:a[i]})).sort((p,q)=>q.z-p.z);P.push(...o)}
P.forEach((p,i)=>{const q=P[i+1]||p,o=P[i+1]?p:P[i-1]||p;const h=(Math.atan2(q.x-o.x,-(q.z-o.z))*180/Math.PI+360)%360;console.log(`${p.v.replace('Carrera','K')} ${p.x},${p.z} ${p.la},${p.ln} ${h.toFixed(0)}`)})
