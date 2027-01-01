// Dibuja en texto la planta del juego: edificios (#), calzadas (=)
import z from 'node:zlib';import fs from 'node:fs';const {B}=await import('file:///'+process.cwd().replace(/\\/g,'/')+'/herramientas/avisos/edif.mjs');const c=JSON.parse(z.gunzipSync(fs.readFileSync('datos/calles.json.gz')));
const [x0,x1,z0,z1,p]=process.argv.slice(2).map(Number),W=Math.ceil((x1-x0)/p),H=Math.ceil((z1-z0)/(p*2)),G=Array.from({length:H},()=>Array(W).fill('.'));
const ins=(P,x,y)=>{let r=false;for(let i=0,k=P.length-1;i<P.length;k=i++)if((P[i][1]>y)!==(P[k][1]>y)&&x<(P[k][0]-P[i][0])*(y-P[i][1])/(P[k][1]-P[i][1])+P[i][0])r=!r;return r};
const N=new Set();for(const t of c.tramos){const q=t[7],w=t[5]/20;for(let i=2;i<q.length;i+=2){const a=q[i-2]/10,b=q[i-1]/10,e=q[i]/10,f=q[i+1]/10,L=Math.hypot(e-a,f-b);for(let s=0;s<=L;s+=p/2){const X=a+(e-a)*s/(L||1),Y=b+(f-b)*s/(L||1),u=(X-x0)/p|0,v=(Y-z0)/(p*2)|0;if(u>=0&&u<W&&v>=0&&v<H&&X>=x0&&Y>=z0){G[v][u]='=';N.add((c.nombres[t[3]]||'sin nombre')+' tipo'+t[2]+' ancho'+t[5]/10)}}}}
for(const b of B)if(b.x1>x0&&b.x0<x1&&b.y1>z0&&b.y0<z1)for(let v=0;v<H;v++)for(let u=0;u<W;u++)if(ins(b.P,x0+(u+.5)*p,z0+(v+.5)*p*2))G[v][u]=b.pi>2?'%':'#';
console.log([...N].join(' | '));G.forEach((l,i)=>console.log(String(Math.round(z0+i*p*2)).padStart(6)+' '+l.join('')));
