// Utilidades compartidas por los procesadores de datos.
import proj4 from 'proj4';
import fs from 'node:fs';
import zlib from 'node:zlib';
proj4.defs('EPSG:9377','+proj=tmerc +lat_0=4 +lon_0=-73 +k=0.9992 +x_0=5000000 +y_0=2000000 +ellps=GRS80 +units=m +no_defs');
// Origen del mundo: Parque Bolívar. x = este, z = sur (norte es -z).
export const E0=4633400, N0=1948450;
export const BOX={x0:-3000,z0:-4200,x1:3900,z1:3500};
const P=proj4('EPSG:4326','EPSG:9377');
export const ll=(lon,lat)=>{const [e,n]=P.forward([lon,lat]);return [e-E0,N0-n]};
export const en=(e,n)=>[e-E0,N0-n];
export const RAW=process.env.PALMIRA_RAW||'raw';
export const leer=f=>JSON.parse(fs.readFileSync(RAW+'/'+f,'utf8'));
export const gz=(f,buf)=>{const b=zlib.gzipSync(buf,{level:9});fs.writeFileSync(f,b);console.log(f,(b.length/1024).toFixed(0)+' KB')};
export const area=p=>{let a=0;for(let i=0,j=p.length-1;i<p.length;j=i++)a+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return a/2};
export const dentro=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
export const distSeg=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz;let t=l?((x-a[0])*dx+(z-a[1])*dz)/l:0;t=t<0?0:t>1?1:t;const px=a[0]+dx*t,pz=a[1]+dz*t;return [Math.hypot(x-px,z-pz),t,px,pz]};
export const simplifica=(p,tol)=>{ // Douglas-Peucker abierto
  if(p.length<3)return p;let m=0,k=0;const a=p[0],b=p[p.length-1];
  for(let i=1;i<p.length-1;i++){const d=distSeg(p[i][0],p[i][1],a,b)[0];if(d>m){m=d;k=i}}
  if(m<=tol)return [a,b];return [...simplifica(p.slice(0,k+1),tol).slice(0,-1),...simplifica(p.slice(k),tol)]};
export const simplificaAnillo=(p,tol)=>{ // anillo cerrado sin repetir el último
  if(p.length<5)return p;let k=0,m=0;for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[0][0],p[i][1]-p[0][1]);if(d>m){m=d;k=i}}
  const r=[...simplifica(p.slice(0,k+1),tol).slice(0,-1),...simplifica([...p.slice(k),p[0]],tol).slice(0,-1)];return r.length>=3?r:p};
export class Rejilla{ // índice espacial por celdas
  constructor(t){this.t=t;this.m=new Map()}
  k(i,j){return i*100003+j}
  mete(x0,z0,x1,z1,o){const t=this.t;for(let i=Math.floor(x0/t);i<=Math.floor(x1/t);i++)for(let j=Math.floor(z0/t);j<=Math.floor(z1/t);j++){const k=this.k(i,j);let a=this.m.get(k);if(!a)this.m.set(k,a=[]);a.push(o)}}
  busca(x0,z0,x1,z1){const t=this.t,s=new Set();for(let i=Math.floor(x0/t);i<=Math.floor(x1/t);i++)for(let j=Math.floor(z0/t);j<=Math.floor(z1/t);j++){const a=this.m.get(this.k(i,j));if(a)for(const o of a)s.add(o)}return s}
}
