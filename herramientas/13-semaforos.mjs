// Pone cada semáforo en la esquina, antes de entrar al cruce, al lado derecho del carril que controla.
// Uso: node herramientas/13-semaforos.mjs [ver]   (después de 5-postes.mjs; con "ver" solo mide)
import fs from 'node:fs';import zlib from 'node:zlib';
const J=f=>JSON.parse(zlib.gunzipSync(fs.readFileSync('datos/'+f))),ver=process.argv[2]==='ver';
const ca=J('calles.json.gz'),nd=i=>[ca.nodos[i*2]/10,ca.nodos[i*2+1]/10],{hypot,abs,min,max}=Math;
const T=ca.tramos.map(t=>{const p=t[7].map(v=>v/10);let L=0;for(let i=2;i<p.length;i+=2)L+=hypot(p[i]-p[i-2],p[i+1]-p[i-1]);return {a:t[0],b:t[1],c:t[2],o:t[4],w:t[5]/10,cruz:t[6]&4,p,L}});
const en=new Map();T.forEach(e=>{for(const n of [e.a,e.b])(en.get(n)||en.set(n,[]).get(n)).push(e)});
// punto y rumbo a la distancia D del extremo n, caminando desde el cruce hacia atrás; el rumbo apunta al cruce
// la vía viene partida en tramos: si el primero es corto, sigue por el que continúa derecho
const hacia=(e,n)=>{if(e.a===n)return e.p.slice();const p=[];for(let i=e.p.length-2;i>=0;i-=2)p.push(e.p[i],e.p[i+1]);return p};
const CAM=new Map();const camino=(e,n)=>{const k=T.indexOf(e)+'_'+n;if(CAM.has(k))return CAM.get(k);let p=hacia(e,n),L=e.L,q=e,m=e.a===n?e.b:e.a;while(L<45){const l=p.length,ux=p[l-2]-p[l-4],uz=p[l-1]-p[l-3],ul=hypot(ux,uz)||1;let b=null,bc=.8;for(const f of en.get(m)||[]){if(f===q||f.cruz||f.c>5)continue;const h=hacia(f,m),vx=h[2]-h[0],vz=h[3]-h[1],co=(ux*vx+uz*vz)/ul/(hypot(vx,vz)||1);if(co>bc){bc=co;b=[f,h]}}if(!b)break;p=p.concat(b[1].slice(2));L+=b[0].L;m=b[0].a===m?b[0].b:b[0].a;q=b[0]}const r={p,L};CAM.set(k,r);return r};
const atras=(e,n,D)=>{const p=camino(e,n).p;let s=0;for(let i=2;i<p.length;i+=2){const l=hypot(p[i]-p[i-2],p[i+1]-p[i-1])||1e-6;if(s+l>=D||i===p.length-2){const t=min(1,(D-s)/l);return {x:p[i-2]+(p[i]-p[i-2])*t,z:p[i-1]+(p[i+1]-p[i-1])*t,dx:-(p[i]-p[i-2])/l,dz:-(p[i+1]-p[i-1])/l}}s+=l}};
const dseg=(x,z,p,i)=>{const dx=p[i]-p[i-2],dz=p[i+1]-p[i-1],l=dx*dx+dz*dz||1,t=max(0,min(1,((x-p[i-2])*dx+(z-p[i-1])*dz)/l));return hypot(x-p[i-2]-dx*t,z-p[i-1]-dz*t)};
const calz=T.filter(e=>e.c<=5&&!e.cruz);
const invade=(x,z)=>{let m=-99;for(const e of calz){if(abs(e.p[0]-x)>600||abs(e.p[1]-z)>600)continue;for(let i=2;i<e.p.length;i+=2)m=max(m,e.w/2-dseg(x,z,e.p,i))}return m};
let antes=0,desp=0,sin=0,mal=0,quedan=0,cor=0,dup=0;
ca.semaforos.forEach((s,id)=>{antes+=s[3].length/3;const N=[];for(let i=0;i<ca.nodoSem.length;i++)if(ca.nodoSem[i]===id)N.push(i);const S=new Set(N),v=[];for(let i=0;i<s[3].length;i+=3)v.push([s[3][i]/10,s[3][i+1]/10,s[3][i+2]]);
  const r=[],dir=[];for(const n of N)for(const e of en.get(n)||[]){if(e.cruz||e.c>5||S.has(e.a)&&S.has(e.b))continue;if(e.o&&e.b!==n)continue;const Lc=camino(e,n).L;if(Lc<9)continue;const q=atras(e,n,min(8,Lc*.5));let D=2;for(const f of en.get(n)){if(f===e||f.cruz||f.c>5)continue;const u=atras(f,n,min(8,camino(f,n).L*.5)),si=abs(q.dx*u.dz-q.dz*u.dx);if(si>.6)D=max(D,f.w/2/si+abs(q.dx*u.dx+q.dz*u.dz)/si*e.w/2)}
    let ok=null;for(let k=0;k<44&&!ok;k++){const d=D+.9+k*.5;if(d>Lc*.8)break;const a=atras(e,n,d);for(const l of [.6,.9,1.3,1.9]){const x=a.x-a.dz*(e.w/2+l),z=a.z+a.dx*(e.w/2+l);if(invade(x,z)<=-.45){ok={x,z,dx:q.dx,dz:q.dz};break}}}
    if(!ok){sin++;continue}if(r.some(b=>hypot(b[0]-ok.x,b[1]-ok.z)<2.5)){cor++;continue}
    let bz=e.w>=8.5?1:0;for(const b of v)if(b[2]&&hypot(b[0]-ok.x,b[1]-ok.z)<14)bz=1;r.push([ok.x,ok.z,bz]);dir.push(Math.round(q.dx*100),Math.round(q.dz*100))}
  // repetido: ese mismo cruce ya lo controla otro registro del inventario
  if(!N.length){for(let i=0;i<ca.nodoSem.length;i++)if(ca.nodoSem[i]>=0&&hypot(ca.nodos[i*2]-s[1],ca.nodos[i*2+1]-s[2])<30){dup+=v.length;s[3]=[];s[4]=[];return}}
  if(!r.length){quedan+=v.length;desp+=v.length;s[4]=[];return}
  s[3]=r.flatMap(b=>[Math.round(b[0]*10),Math.round(b[1]*10),b[2]]);s[4]=dir;desp+=r.length;for(const b of r)if(invade(b[0],b[1])>-.3)mal++});
console.log('cruces',ca.semaforos.length,'· postes antes',antes,'· ahora',desp,'· sin tocar',quedan,'· accesos sin lugar',sin,'· repetidos',cor,'· duplicados',dup,'· en la calzada',mal);
if(!ver)fs.writeFileSync('datos/calles.json.gz',zlib.gzipSync(JSON.stringify(ca),{level:9}));
