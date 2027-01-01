import {curva} from './curva.js';
import {FRENTES,fichas,ficha} from './frentes.js';
import {cargaGente} from './gente.js';
// Carga de datos abiertos ya procesados y consultas espaciales del mundo.
const BASE=new URL('../datos/',import.meta.url).href;
async function bin(n){const r=await fetch(BASE+n,{cache:'no-cache'});if(!r.ok)throw new Error('No se pudo cargar '+n);const b=await r.arrayBuffer(),u=new Uint8Array(b);
  if(u[0]===0x1f&&u[1]===0x8b)return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();return b}
const json=async n=>JSON.parse(new TextDecoder().decode(await bin(n)));
export const C=250;
export const M={};
// ── Interiores: mientras el jugador está dentro de un local, el piso y los muros son los del local ──
export const INT={d:null};const fuera={};
export function entraInt(d){fuera.m=mur;fuera.f=fijos;mur=new Map();fijos=new Map();INT.d=d}
export function saleInt(){if(!INT.d)return;mur=fuera.m;fijos=fuera.f;INT.d=null}
// Ejecuta algo con el mundo de afuera aunque se esté adentro
export function afuera(f){const d=INT.d;if(!d)return f();const a=mur,b=fijos;mur=fuera.m;fijos=fuera.f;INT.d=null;try{return f()}finally{mur=a;fijos=b;INT.d=d}}
const pisoInt=(x,z)=>{const d=INT.d,a=x-d.X,b=z-d.Z;let h=0;for(const q of d.pl)if(a>=q[0]&&a<=q[1]&&b>=q[2]&&b<=q[3])h=Math.max(h,q[5]===undefined?q[4]:q[4]+(q[5]-q[4])*(b-q[2])/(q[3]-q[2]));return d.y+h};
export const clave=(i,j)=>i*1000+j;
// Vías y objetos que se agregan a los datos antes de indexarlos
export const EXT={vias:null};
export async function cargar(prog){
  let k=0;const p=f=>f.then(v=>{prog(++k/7);return v});
  const [ed,re,su,ca,lu,ho]=await Promise.all([p(bin('edificios.bin.gz')),p(bin('relieve.bin.gz')),p(bin('suelo.bin.gz')),p(json('calles.json.gz')),p(json('lugares.json.gz')),p(bin('horizonte.bin.gz')),p(bin('personas.bin.gz').then(cargaGente))]);
  const {box,g,nx,nz}=ca;Object.assign(M,{box,g,nx,nz,mx:ca.mx,mz:ca.mz,m:ca.m,suelo:new Uint8Array(su),nombres:ca.nombres,pb:lu.puntosBarrio,barrios:lu.barrios.map(b=>({n:b[0],x:b[1]/10,z:b[2]/10}))});
  const h16=new Uint16Array(re);M.H=new Float32Array(h16.length);for(let i=0;i<h16.length;i++)M.H[i]=h16[i]/100-100; // 1000 msnm = 0
  // edificios por celda
  M.edif=new Map();{const d=new DataView(ed);let o=4;const n=d.getUint32(0,true);for(let c=0;c<n;c++){const i=d.getInt16(o,true),j=d.getInt16(o+2,true),m=d.getUint16(o+4,true);o+=6;const o0=o;for(let q=0;q<m;q++)o+=6+d.getUint8(o)*4;M.edif.set(clave(i,j),{i,j,n:m,buf:ed.slice(o0,o)})}}
  aplicaFrentes();
  // grafo de calles
  M.nodos=[];for(let i=0;i<ca.nodos.length;i+=2)M.nodos.push({x:ca.nodos[i]/10,z:ca.nodos[i+1]/10,sem:ca.nodoSem[i/2],e:[]});
  M.tramos=ca.tramos.map((t,id)=>{const p=[];for(let i=0;i<t[7].length;i+=2)p.push(t[7][i]/10,t[7][i+1]/10);let L=0;const s=[0];for(let i=2;i<p.length;i+=2){L+=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);s.push(L)}
    const e={id,a:t[0],b:t[1],c:t[2],n:t[3],o:t[4],w:t[5]/10,tierra:t[6]&1,puente:t[6]&2,cruz:t[6]&4,p,L,s};M.nodos[e.a].e.push(e);M.nodos[e.b].e.push(e);return e});
  const pts=a=>{const r=[];for(let i=0;i<a.length;i+=2)r.push(a[i]/10,a[i+1]/10);return r};
  M.aceras=ca.aceras.map(a=>{const p=pts(a[1]);let L=0;const s=[0];for(let i=2;i<p.length;i+=2){L+=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);s.push(L)}return {w:Math.abs(a[0])/10,s:s,lado:Math.sign(a[0]),p,L}});
  M.cebras=ca.cebras;M.pares=ca.pares;
  M.semaforos=ca.semaforos.map((s,id)=>{const ps=[];for(let i=0;i<s[3].length;i+=3)ps.push({x:s[3][i]/10,z:s[3][i+1]/10,brazo:s[3][i+2],dx:s[4]?.[i/3*2]/100,dz:s[4]?.[i/3*2+1]/100});return {id,n:s[0],x:s[1]/10,z:s[2]/10,ps,des:(id*13.7)%44}});
  M.zonas=lu.zonas.map(z=>{const p=pts(z[2]);let x=0,y=0;for(let i=0;i<p.length;i+=2){x+=p[i];y+=p[i+1]}if(z[1]==='Parque Bolívar'){const n=p.length/2;for(let i=0;i<p.length;i+=2){p[i]+=(p[i]-x/n)*.10;p[i+1]+=(p[i+1]-y/n)*(p[i+1]<y/n?.24:.08)}}return {k:z[0],n:z[1],p,dep:z[3],x:x/(p.length/2),z:y/(p.length/2)}});
  M.lugares=lu.lugares.map(l=>({n:l[0],c:l[1],x:l[2]/10,z:l[3]/10,nx:l[4]===undefined?null:l[4]/100,nz:l[5]/100,w:l[6]/10,y:(l[7]||342)/100,h:(l[8]||0)/100,sa:(l[9]||7)/100}));
  M.arboles=[];for(let i=0;i<lu.arboles.length;i+=4)M.arboles.push({x:lu.arboles[i]/10,z:lu.arboles[i+1]/10,t:lu.arboles[i+2],s:lu.arboles[i+3]/20});
  {const f=new Set('-985.5,1738.1 -956.7,1739.5 -991.8,1736.2 2048.2,2529.6 2603,2450.1 2566.2,2436.5 -1716.9,2015 -2065.7,2121.7 -1763.6,2029.3 -1774.3,2033.1 -2869.1,1520.1 -2348.6,1655.3 -2747.7,1527.2 -2099.4,1579.3 -2062.1,1568.2 -1907.1,1521.8 -2110.5,1583.3 -1901.1,1520.3'.split(' '));/* árboles que el mapa ubica sobre la calzada */M.arboles=M.arboles.filter(t=>!f.has(t.x+','+t.z))}
  M.postes=[];for(let i=0;i<lu.postes.length;i+=5)M.postes.push({x:lu.postes[i]/10,z:lu.postes[i+1]/10,a:lu.postes[i+2]/100,prev:lu.postes[i+3],av:lu.postes[i+4]});
  {const u=new Uint16Array(ho);M.hor={A:u[0],R:u[1],h:u.subarray(2)}}
  EXT.vias?.(M);
  // índices por celda
  const idx=(arr,f)=>{const m=new Map();for(const o of arr){const [x,z]=f(o),k=clave(Math.floor(x/C),Math.floor(z/C));let a=m.get(k);if(!a)m.set(k,a=[]);a.push(o)}return m};
  // luminarias del Parque Bolívar
  for(const [x,z] of [[-30,-30],[-8,-36],[16,-32],[38,-28],[-32,-4],[-5.5,10],[20,-8],[38,4],[-30,18],[8,24],[28,24]]){if(M.arboles.some(t=>Math.hypot(t.x-x,t.z-z)<2.2))continue;const h=Math.atan2(2-x,-5-z);M.postes.push({x,z,a:h,prev:-1,av:1})}
  M.arbC=idx(M.arboles,o=>[o.x,o.z]);M.posC=idx(M.postes,o=>[o.x,o.z]);M.lugC=idx(M.lugares.filter(l=>l.nx!==null),o=>[o.x,o.z]);
  M.aceC=idx(M.aceras,a=>{const k=(a.p.length>>2)*2;return [a.p[k],a.p[k+1]]});M.zonC=idx(M.zonas,z=>[z.x,z.z]);
  M.cebC=idx(M.cebras,c=>[c[0]/10,c[1]/10]);M.parC=idx(M.pares,c=>[c[0]/10,c[1]/10]);
  M.nodC=idx(M.nodos,n=>[n.x,n.z]);
  // rejilla de tramos (60 m)
  M.rejT=new Map();for(const e of M.tramos){const v=new Set();for(let i=2;i<e.p.length;i+=2){const n=Math.max(1,Math.ceil((e.s[i/2]-e.s[i/2-1])/25));for(let j=0;j<=n;j++)v.add(kt(e.p[i-2]+(e.p[i]-e.p[i-2])*j/n,e.p[i-1]+(e.p[i+1]-e.p[i-1])*j/n))}for(const k of v){let a=M.rejT.get(k);if(!a)M.rejT.set(k,a=[]);a.push(e)}}
}
const kt=(x,z)=>Math.floor(x/60)*10007+Math.floor(z/60);
// Altura del suelo: misma triangulación que la malla visible.
export function alt(x,z){if(INT.d)return pisoInt(x,z);const {box,g,nx,nz,H}=M;let u=(x-box.x0)/g,v=(z-box.z0)/g;u=u<0?0:u>nx-1.001?nx-1.001:u;v=v<0?0:v>nz-1.001?nz-1.001:v;const i=u|0,j=v|0;u-=i;v-=j;const k=j*nx+i,a=H[k],b=H[k+1],c=H[k+nx],d=H[k+nx+1];return u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v)}
// Superficie visible: asfalto, andén, zonas verdes o tierra, en una rejilla de 0,5 m por celda de 250 m.
export const PISTA={f:null}; // alto de las rampas sobre el terreno; −1 si no hay
export const BASE_T=-.06;export const altoVia=c=>.05+(9-c)*.005;const NP=1000,K=4,pis=new Map();const ALZ={parque:.02,pasto:.02,bosque:.02,cementerio:.02,plaza:.02,futbol:.045,cancha:.045,parqueadero:.045};
function hacePiso(ci,cj){const g=new Uint8Array(NP*NP),x0=ci*C,z0=cj*C;const franja=(p,w,h)=>{const v=Math.round((h-BASE_T)*400);for(let i=2;i<p.length;i+=2){const ax=p[i-2],az=p[i-1],bx=p[i],bz=p[i+1],L=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.ceil(L/6));if(Math.max(ax,bx)<x0-w||Math.min(ax,bx)>x0+C+w||Math.max(az,bz)<z0-w||Math.min(az,bz)>z0+C+w)continue;for(let k=0;k<n;k++){const px=ax+(bx-ax)*k/n,pz=az+(bz-az)*k/n,qx=ax+(bx-ax)*(k+1)/n,qz=az+(bz-az)*(k+1)/n;const i0=Math.max(0,Math.floor((Math.min(px,qx)-w-x0)*K)),i1=Math.min(NP-1,Math.ceil((Math.max(px,qx)+w-x0)*K)),j0=Math.max(0,Math.floor((Math.min(pz,qz)-w-z0)*K)),j1=Math.min(NP-1,Math.ceil((Math.max(pz,qz)+w-z0)*K));const dx=qx-px,dz=qz-pz,l=dx*dx+dz*dz||1;for(let j=j0;j<=j1;j++)for(let i_=i0;i_<=i1;i_++){const X=x0+(i_+.5)/K-px,Z=z0+(j+.5)/K-pz;let t=(X*dx+Z*dz)/l;t=t<0?0:t>1?1:t;const a=X-dx*t,b=Z-dz*t;if(a*a+b*b<=w*w){const o=j*NP+i_;if(g[o]<v)g[o]=v}}}}};
  for(let i=ci-3;i<=ci+3;i++)for(let j=cj-3;j<=cj+3;j++)for(const z of M.zonC.get(clave(i,j))||[]){const h=ALZ[z.k];if(h===undefined)continue;const v=Math.round((h-BASE_T)*400);const p=z.p;let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let q=0;q<p.length;q+=2){a=Math.min(a,p[q]);c=Math.max(c,p[q]);b=Math.min(b,p[q+1]);d=Math.max(d,p[q+1])}for(let y=Math.max(0,Math.floor((b-z0)*K));y<=Math.min(NP-1,(d-z0)*K);y++){const Z=z0+(y+.5)/K,xs=[];for(let q=0,r=p.length-2;q<p.length;r=q,q+=2)if((p[q+1]>Z)!==(p[r+1]>Z))xs.push((p[r]-p[q])*(Z-p[q+1])/(p[r+1]-p[q+1])+p[q]);xs.sort((m,n)=>m-n);for(let q=0;q+1<xs.length;q+=2)for(let x=Math.max(0,Math.round((xs[q]-x0)*K));x<Math.min(NP,(xs[q+1]-x0)*K);x++){const o=y*NP+x;if(g[o]<v)g[o]=v}}}
  const ya=new Set();for(let x=x0-60;x<=x0+C+60;x+=30)for(let z=z0-60;z<=z0+C+60;z+=30)for(const e of M.rejT.get(kt(x,z))||[]){if(ya.has(e)||e.cruz)continue;ya.add(e);franja(curva(e.p,9),e.w/2,altoVia(e.c))}
  for(let i=ci-5;i<=ci+5;i++)for(let j=cj-5;j<=cj+5;j++)for(const a of M.aceC.get(clave(i,j))||[])if(!a.inv)franja(curva(a.p,7),a.w/2,.17);return g}
export function piso(x,z){if(INT.d)return pisoInt(x,z);const rp=PISTA.f?PISTA.f(x,z):-1;if(rp>=0)return alt(x,z)+rp;const ci=Math.floor(x/C),cj=Math.floor(z/C),k=clave(ci,cj);let g=pis.get(k);if(!g){if(pis.size>20)pis.delete(pis.keys().next().value);pis.set(k,g=hacePiso(ci,cj))}const y=alt(x,z)+BASE_T+g[Math.min(NP-1,(z-cj*C)*K|0)*NP+Math.min(NP-1,(x-ci*C)*K|0)]/400;if(solT.has(km(Math.floor(x/T),Math.floor(z/T)))){const s=sol.get(ks(x*4,z*4));if(s&&s.h>y)return s.h}return y}
// Relieve de monumentos y muebles grandes: cada casilla de 25 cm sabe hasta dónde se puede pisar y qué parte estorba
const sol=new Map(),solT=new Set(),ks=(x,z)=>Math.floor(x)*100003+Math.floor(z);
export function solidifica(geo,x,y,z,h=0){const P=geo.attributes.position,I=geo.index,n=I?I.count:P.count,c=Math.cos(h),s=Math.sin(h),W=new Map(),v=[[0,0,0],[0,0,0],[0,0,0]];
  for(let t=0;t<n;t+=3){let a=1e9,b=-1e9;for(let k=0;k<3;k++){const i=I?I.getX(t+k):t+k,X=P.getX(i),Y=P.getY(i),Z=P.getZ(i);v[k]=[x+X*c+Z*s,Y,z-X*s+Z*c];a=Math.min(a,Y);b=Math.max(b,Y)}if(a>3.4||b<.03)continue;const [A,B,D]=v,e1=[0,1,2].map(k=>B[k]-A[k]),e2=[0,1,2].map(k=>D[k]-A[k]),nx=e1[1]*e2[2]-e1[2]*e2[1],ny=e1[2]*e2[0]-e1[0]*e2[2],nz=e1[0]*e2[1]-e1[1]*e2[0],l=Math.hypot(nx,ny,nz);if(l<1e-6)continue;const pl=Math.abs(ny)/l>.75,m=Math.max(1,Math.ceil(Math.hypot(...e1)/.12)),q=Math.max(1,Math.ceil(Math.hypot(...e2)/.12));
    for(let i=0;i<=m;i++)for(let j=0;j<=q*(1-i/m)+1e-6;j++){const u=i/m,w=j/q,Y=A[1]+e1[1]*u+e2[1]*w;if(Y>3.2||Y<0)continue;const k=ks((A[0]+e1[0]*u+e2[0]*w)*4,(A[2]+e1[2]*u+e2[2]*w)*4);let o=W.get(k);if(!o)W.set(k,o={b:0,t:[]});o.b|=1<<Math.min(31,Y*10);if(pl&&Y>.02&&Y<1.7&&!o.t.some(g=>Math.abs(g-Y)<.02))o.t.push(Y)}}
  const lib=(b,u,w)=>{for(let i=Math.max(0,Math.ceil(u*10));i<=Math.min(31,w*10);i++)if(b>>>i&1)return false;return true};
  for(const [k,o] of W){let H=0;for(const g of o.t)if(g>H&&lib(o.b,g+.22,g+1.7))H=g;let b0=0,b1=0;if(!H)for(let i=0;i<32;i++)if(o.b>>>i&1){if(!b1)b0=i/10;b1=(i+1)/10}const g=Math.floor(k/100003+.5),r=k-g*100003;const e=sol.get(k),N={h:H?y+H:-1e9,b0:b1?y+b0:1e9,b1:b1?y+b1:-1e9};if(e){N.h=Math.max(N.h,e.h);N.b0=Math.min(N.b0,e.b0);N.b1=Math.max(N.b1,e.b1)}sol.set(k,N);solT.add(km(Math.floor(g/4/T),Math.floor(r/4/T)))}}
// Desplaza sin saltarse muros aunque vaya rápido
// Punto libre más cercano: ni dentro de un edificio ni encima de un poste
export function libre(x,z,r=.45,R=9){prepara(x,z,30);for(let k=0;k<150;k++){const a=k*2.4,d=R*Math.sqrt(k/150),X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d;if(!adentro(X,Z)&&!choca(X,Z,r,piso(X,Z)+.6))return [X,Z]}return null}
export function avanza(x0,z0,x1,z1,r,y){const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,z1-z0)/(r*.8))),dx=(x1-x0)/n,dz=(z1-z0)/n;let x=x0,z=z0;for(let i=0;i<n;i++){const q=choca(x+dx,z+dz,r,y),X=q?q.x:x+dx,Z=q?q.z:z+dz,l=Math.hypot(X-x,Z-z);if(l>1e-4&&rayo(x,z,y,(X-x)/l,(Z-z)/l,0,l)<l-1e-4)break;x=X;z=Z}return [x,z]}
export const tramosEn=(x,z)=>M.rejT.get(kt(x,z))||[];
export function tramosCerca(x,z,R=60){const s=new Set();for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=M.rejT.get(kt(x+i*R,z+j*R));if(a)for(const e of a)s.add(e)}return s}
// ¿El punto cae sobre una calzada (o a menos de m metros de su borde)?
export function enCalzada(x,z,m=.5){for(const e of tramosCerca(x,z,18)){if(e.c>7)continue;const p=e.p,R=e.w/2+m;for(let i=2;i<p.length;i+=2){const a=p[i-2],b=p[i-1],c=p[i],d=p[i+1];if(x<(a<c?a:c)-R||x>(a>c?a:c)+R||z<(b<d?b:d)-R||z>(b>d?b:d)+R)continue;if(seg(x,z,a,b,c,d).d<R)return true}}return false}
export function calleEn(x,z,maxc=6,R=45){if(INT.d)return null;let m=R,r=null;for(const e of R>60?M.tramos:tramosCerca(x,z)){if(e.c>maxc||e.cruz||R>60&&e.L<30)continue;for(let i=2;i<e.p.length;i+=2){const q=seg(x,z,e.p[i-2],e.p[i-1],e.p[i],e.p[i+1]);if(q.d<m){m=q.d;r={e,d:q.d,s:e.s[i/2-1]+q.t*(e.s[i/2]-e.s[i/2-1]),x:q.x,z:q.z}}}}return r}
export function seg(x,z,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz;let t=l?((x-ax)*dx+(z-az)*dz)/l:0;t=t<0?0:t>1?1:t;const px=ax+dx*t,pz=az+dz*t;return {d:Math.hypot(x-px,z-pz),t,x:px,z:pz}}
// Punto y dirección a distancia s de un tramo o acera
export function enLinea(e,s,o={}){const S=e.s,p=e.p;s=s<0?0:s>e.L?e.L:s;let i=1;while(i<S.length-1&&S[i]<s)i++;const l=S[i]-S[i-1]||1,t=(s-S[i-1])/l,k=i*2;o.dx=(p[k]-p[k-2])/l;o.dz=(p[k+1]-p[k-1])/l;o.x=p[k-2]+(p[k]-p[k-2])*t;o.z=p[k-1]+(p[k+1]-p[k-1])*t;return o}
export const dentro=(p,x,z)=>{let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])c=!c;return c};
export function nombreDe(x,z){if(Math.hypot(x+704,z-108)<62)return 'Estadio Francisco Rivera Escobar';if(M.zp===undefined)M.zp=M.zonas.find(q=>q.n==='Parque Bolívar')||null;if(M.zp&&dentro(M.zp.p,x,z))return 'Parque Bolívar';const a=calleEn(x,z,6);if(!a||!a.e.n)return a?'Vía sin nombre':M.suelo&&M.suelo[((z-M.box.z0)/M.m|0)*M.mx+((x-M.box.x0)/M.m|0)]===1?'Zona de caña':'Villa de las Palmas';const n=M.nombres[a.e.n];let m=70,cr='';for(const k of [a.e.a,a.e.b]){const N=M.nodos[k],d=Math.hypot(N.x-x,N.z-z);if(d<m)for(const f of N.e)if(f.n&&f.n!==a.e.n&&f.c<=6){m=d;cr=M.nombres[f.n];break}}return cr?n+' con '+cr:n}
// Barrio por votación de los puntos conocidos más cercanos
export function barrioDe(x,z){const p=M.pb,c=[];for(let i=0;i<p.length;i+=3){const d=Math.hypot(p[i+1]-x,p[i+2]-z);if(d<420)c.push([d,p[i]])}if(!c.length)return '';c.sort((a,b)=>a[0]-b[0]);const v={};let m=0,r=c[0][1];for(const [d,b] of c.slice(0,7)){v[b]=(v[b]||0)+1/(d+25);if(v[b]>m){m=v[b];r=b}}return M.barrios[r].n}

// ── Colisiones: muros de edificios en rejilla fina, por celdas cargadas a demanda ──
let mur=new Map(),fijos=new Map();const hechas=new Set();const T=8;const km=(i,j)=>i*100003+j;
export const quitar=new Set(); // polígonos sustituidos por modelos propios: "cx,cz"
// Pisos y uso reales de las casas anotadas a mano
function aplicaFrentes(){const ya=new Set();for(const c of M.edif.values()){const L=fichas(c.i*C,c.j*C);if(!L.length)continue;const d=new DataView(c.buf);let o=0;for(let q=0;q<c.n;q++){const n=d.getUint8(o),p=[];if(d.getUint8(o+2)&64){o+=6+n*4;continue}for(let i=0;i<n;i++)p.push(d.getInt16(o+6+i*4,true)/20+c.i*C,d.getInt16(o+8+i*4,true)/20+c.j*C);const f=ficha(L,p);if(f){ya.add(f);d.setUint8(o+1,f[2]);d.setUint8(o+2,f[3])}o+=6+n*4}}M.sinFrente=FRENTES.filter(f=>!ya.has(f))}
export function leerEdif(cel,f){const d=new DataView(cel.buf);let o=0;for(let q=0;q<cel.n;q++){const n=d.getUint8(o),pisos=d.getUint8(o+1),u=d.getUint8(o+2),fr=d.getUint16(o+4,true);o+=6;if(u&64){o+=n*4;continue}const p=new Array(n*2);for(let i=0;i<n;i++){p[i*2]=d.getInt16(o,true)/20+cel.i*C;p[i*2+1]=d.getInt16(o+2,true)/20+cel.j*C;o+=4}f(p,pisos,u&127,!(u&128),fr,q)}}
export const esQuitado=p=>{let x=0,z=0;const n=p.length/2;for(let i=0;i<n;i++){x+=p[i*2]/n;z+=p[i*2+1]/n}for(const q of M.reemplazo||[])if(dentro(q,x,z))return true;return false};
export const fijo=(x,z,r,h=3)=>{const k=km(Math.floor(x/T),Math.floor(z/T));let a=fijos.get(k);if(!a)fijos.set(k,a=[]);const o={x,z,r,h};a.push(o);return o};
function meteMuro(ax,az,bx,bz,y,ve=0){const o=[ax,az,bx,bz,y,ve];const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,bz-az)/(T*.5)));let u=null;for(let i=0;i<=n;i++){const k=km(Math.floor((ax+(bx-ax)*i/n)/T),Math.floor((az+(bz-az)*i/n)/T));if(k===u)continue;u=k;let a=mur.get(k);if(!a)mur.set(k,a=[]);a.push(o)}}
export const muroExtra=meteMuro;
export function prepara(x,z,R=70){if(INT.d)return;for(let i=Math.floor((x-R)/C);i<=Math.floor((x+R)/C);i++)for(let j=Math.floor((z-R)/C);j<=Math.floor((z+R)/C);j++){const k=clave(i,j);if(hechas.has(k))continue;hechas.add(k);const c=M.edif.get(k);
  if(c)leerEdif(c,(p,pisos,u,conv,fr)=>{if(esQuitado(p))return;const a=areaP(p);if(!conv&&a>260)return;metePol(p);const y=alt(p[0],p[1])+(conv?pisos*3.2:2.6);for(let q=0,r=p.length-2;q<p.length;r=q,q+=2)meteMuro(p[r],p[r+1],p[q],p[q+1],y)});
  for(const t of M.arbC.get(k)||[])if(!t.caido){const f=fijo(t.x,t.z,t.t>2?.95*t.s:t.t===1?.22:.28*Math.max(.7,t.s),t.t>2?9:5);if(t.t<3)f.arb=t}for(const t of M.posC.get(k)||[])fijo(t.x,t.z,.18,8)}}
export const areaP=p=>{let a=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)a+=p[j]*p[i+1]-p[i]*p[j+1];return Math.abs(a/2)};
// Empuja un círculo fuera de muros y postes. Devuelve normal acumulada o null.
const res={nx:0,nz:0,x:0,z:0,p:0};
export function choca(x,z,r,y=0,ve=0){let hit=false;res.nx=res.nz=res.p=0;res.o=null;for(let it=0;it<2;it++){for(let i=Math.floor((x-r)/T);i<=Math.floor((x+r)/T);i++)for(let j=Math.floor((z-r)/T);j<=Math.floor((z+r)/T);j++){const k=km(i,j),a=mur.get(k);
  if(a)for(const m of a){if(y>m[4]||ve&&m[5])continue;const q=seg(x,z,m[0],m[1],m[2],m[3]);if(q.d<r){let nx=x-q.x,nz=z-q.z;const l=q.d||1;if(q.d<1e-4){nx=m[3]-m[1];nz=m[0]-m[2];const L=Math.hypot(nx,nz)||1;nx/=L;nz/=L}else{nx/=l;nz/=l}const e=r-q.d;x+=nx*e;z+=nz*e;res.nx+=nx;res.nz+=nz;res.p=Math.max(res.p,e);hit=true}}
  const f=fijos.get(k);if(f)for(const o of f){if(o.r<=0)continue;const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz)||.001,R=r+o.r;if(d<R){x+=dx/d*(R-d);z+=dz/d*(R-d);res.nx+=dx/d;res.nz+=dz/d;res.p=Math.max(res.p,R-d);res.o=o;hit=true}}}
  if(solT.size&&!INT.d&&(solT.has(km(Math.floor((x-r)/T),Math.floor((z-r)/T)))||solT.has(km(Math.floor((x+r)/T),Math.floor((z+r)/T)))||solT.has(km(Math.floor((x-r)/T),Math.floor((z+r)/T)))||solT.has(km(Math.floor((x+r)/T),Math.floor((z-r)/T))))){let bx=0,bz=0,m=0;const L=y-.14;for(let i=Math.floor((x-r)*4);i<=Math.floor((x+r)*4);i++)for(let j=Math.floor((z-r)*4);j<=Math.floor((z+r)*4);j++){const s=sol.get(ks(i,j));if(!s||!(s.h>L||s.b1>L&&s.b0<y+1.05))continue;let dx=x-Math.max(i/4,Math.min(i/4+.25,x)),dz=z-Math.max(j/4,Math.min(j/4+.25,z)),d=Math.hypot(dx,dz);if(d<1e-4){dx=x-i/4-.125;dz=z-j/4-.125;const q=Math.hypot(dx,dz)||1;dx/=q;dz/=q;d=0}else{dx/=d;dz/=d}const e=r-d;if(e>0){bx+=dx*e;bz+=dz*e;m=Math.max(m,e)}}
    if(m>0){const l=Math.hypot(bx,bz);if(l>1e-5){bx/=l;bz/=l;x+=bx*m;z+=bz*m;res.nx+=bx;res.nz+=bz;res.p=Math.max(res.p,m);hit=true}}}}
  res.x=x;res.z=z;if(!hit)return null;const l=Math.hypot(res.nx,res.nz)||1;res.nx/=l;res.nz/=l;return res}
// ¿El punto está dentro de un edificio? Los polígonos se guardan en casillas de 25 m
const pol=new Map();const metePol=p=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);b=Math.max(b,p[i]);c=Math.min(c,p[i+1]);d=Math.max(d,p[i+1])}for(let i=Math.floor(a/25);i<=Math.floor(b/25);i++)for(let j=Math.floor(c/25);j<=Math.floor(d/25);j++){const k=km(i,j);let l=pol.get(k);if(!l)pol.set(k,l=[]);l.push(p)}};
export function adentro(x,z){if(INT.d)return false;prepara(x,z,60);const l=pol.get(km(Math.floor(x/25),Math.floor(z/25)));if(l)for(const p of l){let d=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])d=!d;if(d)return true}return false}
// Punto de acera libre junto a una vía: prueba ambos lados y se acerca a la calzada si hay un edificio encima
export function acera(q,o,k){for(const f of [1,-1,.86,-.86,.7,-.7,.5,0]){const x=q.x-o.dz*k*f,z=q.z+o.dx*k*f;if(!adentro(x,z)&&!adentro(x-o.dz*.6*Math.sign(f),z+o.dx*.6*Math.sign(f)))return {x,z,s:Math.sign(f)||1}}return {x:q.x,z:q.z,s:1}}
// Rayo 2D con altura (cámara, disparos). Devuelve distancia libre.
export function rayo(x,z,y0,dx,dz,dy,R,ve=0){let m=R;const paso=T*.5;const vis=new Set();for(let d=0;d<=R+paso;d+=paso){const k=km(Math.floor((x+dx*Math.min(d,R))/T),Math.floor((z+dz*Math.min(d,R))/T));if(vis.has(k))continue;vis.add(k);const a=mur.get(k);if(a)for(const w of a){if(ve&&w[5])continue;const ex=w[2]-w[0],ez=w[3]-w[1],D=dx*ez-dz*ex;if(Math.abs(D)<1e-7)continue;const t=((w[0]-x)*ez-(w[1]-z)*ex)/D,u=((w[0]-x)*dz-(w[1]-z)*dx)/D;if(t>0&&t<m&&u>=0&&u<=1&&y0+dy*t<w[4])m=t}if(m<d-paso)break}return m}

// ── Ruta más corta (A*) sobre el grafo ──
export function ruta(x0,z0,x1,z1){if(INT.d)return null;const A=calleEn(x0,z0,5,200),B=calleEn(x1,z1,5,200);if(!A||!B)return null;const N=M.nodos,g=new Map(),de=new Map(),ab=[];const h=n=>Math.hypot(N[n].x-B.x,N[n].z-B.z)*.95;
  const mete=(n,c,p)=>{if(g.has(n)&&g.get(n)<=c)return;g.set(n,c);de.set(n,p);const f=c+h(n);let i=ab.length;ab.push([f,n]);while(i){const q=(i-1)>>1;if(ab[q][0]<=f)break;ab[i]=ab[q];i=q}ab[i]=[f,n]};
  const saca=()=>{const r=ab[0],u=ab.pop();if(ab.length){let i=0;for(;;){let c=i*2+1;if(c>=ab.length)break;if(c+1<ab.length&&ab[c+1][0]<ab[c][0])c++;if(ab[c][0]>=u[0])break;ab[i]=ab[c];i=c}ab[i]=u}return r[1]};
  if(A.e===B.e)return [A.x,A.z,B.x,B.z];mete(A.e.b,A.e.L-A.s,null);if(!A.e.o)mete(A.e.a,A.s,null);const cer=new Set();let fin=-1,it=0;const metas=new Map([[B.e.a,B.s]]);if(!B.e.o)metas.set(B.e.b,B.e.L-B.s);
  while(ab.length&&it++<9000){const n=saca();if(cer.has(n))continue;cer.add(n);if(metas.has(n)){fin=n;break}for(const e of N[n].e){if(e.c>5)continue;const o=e.a===n?e.b:e.a;if(e.o&&e.a!==n)continue;mete(o,g.get(n)+e.L*(1+e.c*.12),[n,e])}}
  if(fin<0)return [A.x,A.z,B.x,B.z];const pts=[[B.x,B.z]];let n=fin;pts.unshift([N[n].x,N[n].z]);while(de.get(n)){const [p,e]=de.get(n);const q=[];for(let i=0;i<e.p.length;i+=2)q.push([e.p[i],e.p[i+1]]);if(e.a===n)q.reverse();for(let i=q.length-2;i>=0;i--)pts.unshift(q[i]);n=p}pts.unshift([A.x,A.z]);return pts.flat()}
