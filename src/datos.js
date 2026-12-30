// Carga de datos abiertos ya procesados y consultas espaciales del mundo.
const BASE=new URL('../datos/',import.meta.url).href;
async function bin(n){const r=await fetch(BASE+n);if(!r.ok)throw new Error('No se pudo cargar '+n);const b=await r.arrayBuffer(),u=new Uint8Array(b);
  if(u[0]===0x1f&&u[1]===0x8b)return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();return b}
const json=async n=>JSON.parse(new TextDecoder().decode(await bin(n)));
export const C=250;
export const M={};
export const clave=(i,j)=>i*1000+j;
export async function cargar(prog){
  let k=0;const p=f=>f.then(v=>{prog(++k/6);return v});
  const [ed,re,su,ca,lu,ho]=await Promise.all([p(bin('edificios.bin.gz')),p(bin('relieve.bin.gz')),p(bin('suelo.bin.gz')),p(json('calles.json.gz')),p(json('lugares.json.gz')),p(bin('horizonte.bin.gz'))]);
  const {box,g,nx,nz}=ca;Object.assign(M,{box,g,nx,nz,mx:ca.mx,mz:ca.mz,m:ca.m,suelo:new Uint8Array(su),nombres:ca.nombres,barrios:lu.barrios.map(b=>({n:b[0],x:b[1]/10,z:b[2]/10}))});
  const h16=new Uint16Array(re);M.H=new Float32Array(h16.length);for(let i=0;i<h16.length;i++)M.H[i]=h16[i]/100-100; // 1000 msnm = 0
  // edificios por celda
  M.edif=new Map();{const d=new DataView(ed);let o=4;const n=d.getUint32(0,true);for(let c=0;c<n;c++){const i=d.getInt16(o,true),j=d.getInt16(o+2,true),m=d.getUint16(o+4,true);o+=6;const o0=o;for(let q=0;q<m;q++)o+=6+d.getUint8(o)*4;M.edif.set(clave(i,j),{i,j,n:m,buf:ed.slice(o0,o)})}}
  // grafo de calles
  M.nodos=[];for(let i=0;i<ca.nodos.length;i+=2)M.nodos.push({x:ca.nodos[i]/10,z:ca.nodos[i+1]/10,sem:ca.nodoSem[i/2],e:[]});
  M.tramos=ca.tramos.map((t,id)=>{const p=[];for(let i=0;i<t[7].length;i+=2)p.push(t[7][i]/10,t[7][i+1]/10);let L=0;const s=[0];for(let i=2;i<p.length;i+=2){L+=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);s.push(L)}
    const e={id,a:t[0],b:t[1],c:t[2],n:t[3],o:t[4],w:t[5]/10,tierra:t[6]&1,puente:t[6]&2,cruz:t[6]&4,p,L,s};M.nodos[e.a].e.push(e);M.nodos[e.b].e.push(e);return e});
  const pts=a=>{const r=[];for(let i=0;i<a.length;i+=2)r.push(a[i]/10,a[i+1]/10);return r};
  M.aceras=ca.aceras.map(a=>{const p=pts(a[1]);let L=0;const s=[0];for(let i=2;i<p.length;i+=2){L+=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);s.push(L)}return {w:Math.abs(a[0])/10,s:s,lado:Math.sign(a[0]),p,L}});
  M.cebras=ca.cebras;M.pares=ca.pares;
  M.semaforos=ca.semaforos.map((s,id)=>{const ps=[];for(let i=0;i<s[3].length;i+=3)ps.push({x:s[3][i]/10,z:s[3][i+1]/10,brazo:s[3][i+2]});return {id,n:s[0],x:s[1]/10,z:s[2]/10,ps,des:(id*13.7)%44}});
  M.zonas=lu.zonas.map(z=>{const p=pts(z[2]);let x=0,y=0;for(let i=0;i<p.length;i+=2){x+=p[i];y+=p[i+1]}return {k:z[0],n:z[1],p,dep:z[3],x:x/(p.length/2),z:y/(p.length/2)}});
  M.lugares=lu.lugares.map(l=>({n:l[0],c:l[1],x:l[2]/10,z:l[3]/10,nx:l[4]===undefined?null:l[4]/100,nz:l[5]/100,w:l[6]/10}));
  M.arboles=[];for(let i=0;i<lu.arboles.length;i+=4)M.arboles.push({x:lu.arboles[i]/10,z:lu.arboles[i+1]/10,t:lu.arboles[i+2],s:lu.arboles[i+3]/20});
  M.postes=[];for(let i=0;i<lu.postes.length;i+=5)M.postes.push({x:lu.postes[i]/10,z:lu.postes[i+1]/10,a:lu.postes[i+2]/100,prev:lu.postes[i+3],av:lu.postes[i+4]});
  {const u=new Uint16Array(ho);M.hor={A:u[0],R:u[1],h:u.subarray(2)}}
  // índices por celda
  const idx=(arr,f)=>{const m=new Map();for(const o of arr){const [x,z]=f(o),k=clave(Math.floor(x/C),Math.floor(z/C));let a=m.get(k);if(!a)m.set(k,a=[]);a.push(o)}return m};
  M.arbC=idx(M.arboles,o=>[o.x,o.z]);M.posC=idx(M.postes,o=>[o.x,o.z]);M.lugC=idx(M.lugares.filter(l=>l.nx!==null),o=>[o.x,o.z]);
  M.aceC=idx(M.aceras,a=>{const k=(a.p.length>>2)*2;return [a.p[k],a.p[k+1]]});M.zonC=idx(M.zonas,z=>[z.x,z.z]);
  M.cebC=idx(M.cebras,c=>[c[0]/10,c[1]/10]);M.parC=idx(M.pares,c=>[c[0]/10,c[1]/10]);
  M.nodC=idx(M.nodos,n=>[n.x,n.z]);
  // rejilla de tramos (60 m)
  M.rejT=new Map();for(const e of M.tramos){const v=new Set();for(let i=2;i<e.p.length;i+=2){const n=Math.max(1,Math.ceil((e.s[i/2]-e.s[i/2-1])/25));for(let j=0;j<=n;j++)v.add(kt(e.p[i-2]+(e.p[i]-e.p[i-2])*j/n,e.p[i-1]+(e.p[i+1]-e.p[i-1])*j/n))}for(const k of v){let a=M.rejT.get(k);if(!a)M.rejT.set(k,a=[]);a.push(e)}}
}
const kt=(x,z)=>Math.floor(x/60)*10007+Math.floor(z/60);
// Altura del suelo: misma triangulación que la malla visible.
export function alt(x,z){const {box,g,nx,nz,H}=M;let u=(x-box.x0)/g,v=(z-box.z0)/g;u=u<0?0:u>nx-1.001?nx-1.001:u;v=v<0?0:v>nz-1.001?nz-1.001:v;const i=u|0,j=v|0;u-=i;v-=j;const k=j*nx+i,a=H[k],b=H[k+1],c=H[k+nx],d=H[k+nx+1];return u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v)}
export function tramosCerca(x,z,R=60){const s=new Set();for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=M.rejT.get(kt(x+i*R,z+j*R));if(a)for(const e of a)s.add(e)}return s}
export function calleEn(x,z,maxc=6,R=45){let m=R,r=null;for(const e of R>60?M.tramos:tramosCerca(x,z)){if(e.c>maxc||e.cruz||R>60&&e.L<30)continue;for(let i=2;i<e.p.length;i+=2){const q=seg(x,z,e.p[i-2],e.p[i-1],e.p[i],e.p[i+1]);if(q.d<m){m=q.d;r={e,d:q.d,s:e.s[i/2-1]+q.t*(e.s[i/2]-e.s[i/2-1]),x:q.x,z:q.z}}}}return r}
export function seg(x,z,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz;let t=l?((x-ax)*dx+(z-az)*dz)/l:0;t=t<0?0:t>1?1:t;const px=ax+dx*t,pz=az+dz*t;return {d:Math.hypot(x-px,z-pz),t,x:px,z:pz}}
// Punto y dirección a distancia s de un tramo o acera
export function enLinea(e,s,o={}){const S=e.s,p=e.p;s=s<0?0:s>e.L?e.L:s;let i=1;while(i<S.length-1&&S[i]<s)i++;const l=S[i]-S[i-1]||1,t=(s-S[i-1])/l,k=i*2;o.dx=(p[k]-p[k-2])/l;o.dz=(p[k+1]-p[k-1])/l;o.x=p[k-2]+(p[k]-p[k-2])*t;o.z=p[k-1]+(p[k+1]-p[k-1])*t;return o}
export const dentro=(p,x,z)=>{let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])c=!c;return c};
export function nombreDe(x,z){const a=calleEn(x,z,6);if(!a||!a.e.n)return a?'Vía sin nombre':'Zona de caña';const n=M.nombres[a.e.n];let m=70,cr='';for(const k of [a.e.a,a.e.b]){const N=M.nodos[k],d=Math.hypot(N.x-x,N.z-z);if(d<m)for(const f of N.e)if(f.n&&f.n!==a.e.n&&f.c<=6){m=d;cr=M.nombres[f.n];break}}return cr?n+' con '+cr:n}
export function barrioDe(x,z){let m=700,r=Math.hypot(x,z)<650?'Centro':'';if(r)m=260;for(const b of M.barrios){const d=Math.hypot(b.x-x,b.z-z);if(d<m){m=d;r=b.n}}return r}

// ── Colisiones: muros de edificios en rejilla fina, por celdas cargadas a demanda ──
const mur=new Map(),hechas=new Set(),fijos=new Map();const T=8;const km=(i,j)=>i*100003+j;
export const quitar=new Set(); // polígonos sustituidos por modelos propios: "cx,cz"
export function leerEdif(cel,f){const d=new DataView(cel.buf);let o=0;for(let q=0;q<cel.n;q++){const n=d.getUint8(o),pisos=d.getUint8(o+1),u=d.getUint8(o+2),fr=d.getUint16(o+4,true);o+=6;const p=new Array(n*2);for(let i=0;i<n;i++){p[i*2]=d.getInt16(o,true)/20+cel.i*C;p[i*2+1]=d.getInt16(o+2,true)/20+cel.j*C;o+=4}f(p,pisos,u&127,!(u&128),fr,q)}}
export const esQuitado=p=>{let x=0,z=0;const n=p.length/2;for(let i=0;i<n;i++){x+=p[i*2]/n;z+=p[i*2+1]/n}for(const q of M.reemplazo||[])if(dentro(q,x,z))return true;return false};
export const fijo=(x,z,r,h=3)=>{const k=km(Math.floor(x/T),Math.floor(z/T));let a=fijos.get(k);if(!a)fijos.set(k,a=[]);const o={x,z,r,h};a.push(o);return o};
function meteMuro(ax,az,bx,bz,y){const o=[ax,az,bx,bz,y];const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,bz-az)/(T*.5)));let u=null;for(let i=0;i<=n;i++){const k=km(Math.floor((ax+(bx-ax)*i/n)/T),Math.floor((az+(bz-az)*i/n)/T));if(k===u)continue;u=k;let a=mur.get(k);if(!a)mur.set(k,a=[]);a.push(o)}}
export const muroExtra=meteMuro;
export function prepara(x,z,R=70){for(let i=Math.floor((x-R)/C);i<=Math.floor((x+R)/C);i++)for(let j=Math.floor((z-R)/C);j<=Math.floor((z+R)/C);j++){const k=clave(i,j);if(hechas.has(k))continue;hechas.add(k);const c=M.edif.get(k);
  if(c)leerEdif(c,(p,pisos,u,conv,fr)=>{if(esQuitado(p))return;const a=areaP(p);if(!conv&&a>260)return;const y=alt(p[0],p[1])+(conv?pisos*3.2:2.6);for(let q=0,r=p.length-2;q<p.length;r=q,q+=2)meteMuro(p[r],p[r+1],p[q],p[q+1],y)});
  for(const t of M.arbC.get(k)||[])fijo(t.x,t.z,t.t===1?.22:.28*Math.max(.7,t.s),5);for(const t of M.posC.get(k)||[])fijo(t.x,t.z,.18,8)}}
export const areaP=p=>{let a=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)a+=p[j]*p[i+1]-p[i]*p[j+1];return Math.abs(a/2)};
// Empuja un círculo fuera de muros y postes. Devuelve normal acumulada o null.
const res={nx:0,nz:0,x:0,z:0,p:0};
export function choca(x,z,r,y=0){let hit=false;res.nx=res.nz=res.p=0;for(let it=0;it<2;it++){for(let i=Math.floor((x-r)/T);i<=Math.floor((x+r)/T);i++)for(let j=Math.floor((z-r)/T);j<=Math.floor((z+r)/T);j++){const k=km(i,j),a=mur.get(k);
  if(a)for(const m of a){if(y>m[4])continue;const q=seg(x,z,m[0],m[1],m[2],m[3]);if(q.d<r){let nx=x-q.x,nz=z-q.z;const l=q.d||1;if(q.d<1e-4){nx=m[3]-m[1];nz=m[0]-m[2];const L=Math.hypot(nx,nz)||1;nx/=L;nz/=L}else{nx/=l;nz/=l}const e=r-q.d;x+=nx*e;z+=nz*e;res.nx+=nx;res.nz+=nz;res.p=Math.max(res.p,e);hit=true}}
  const f=fijos.get(k);if(f)for(const o of f){if(o.r<=0)continue;const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz)||.001,R=r+o.r;if(d<R){x+=dx/d*(R-d);z+=dz/d*(R-d);res.nx+=dx/d;res.nz+=dz/d;res.p=Math.max(res.p,R-d);hit=true}}}}
  res.x=x;res.z=z;if(!hit)return null;const l=Math.hypot(res.nx,res.nz)||1;res.nx/=l;res.nz/=l;return res}
// Rayo 2D con altura (cámara, disparos). Devuelve distancia libre.
export function rayo(x,z,y0,dx,dz,dy,R){let m=R;const paso=T*.5;const vis=new Set();for(let d=0;d<=R+paso;d+=paso){const k=km(Math.floor((x+dx*Math.min(d,R))/T),Math.floor((z+dz*Math.min(d,R))/T));if(vis.has(k))continue;vis.add(k);const a=mur.get(k);if(a)for(const w of a){const ex=w[2]-w[0],ez=w[3]-w[1],D=dx*ez-dz*ex;if(Math.abs(D)<1e-7)continue;const t=((w[0]-x)*ez-(w[1]-z)*ex)/D,u=((w[0]-x)*dz-(w[1]-z)*dx)/D;if(t>0&&t<m&&u>=0&&u<=1&&y0+dy*t<w[4])m=t}if(m<d-paso)break}return m}

// ── Ruta más corta (A*) sobre el grafo ──
export function ruta(x0,z0,x1,z1){const A=calleEn(x0,z0,5,200),B=calleEn(x1,z1,5,200);if(!A||!B)return null;const N=M.nodos,g=new Map(),de=new Map(),ab=[];const h=n=>Math.hypot(N[n].x-B.x,N[n].z-B.z)*.95;
  const mete=(n,c,p)=>{if(g.has(n)&&g.get(n)<=c)return;g.set(n,c);de.set(n,p);const f=c+h(n);let i=ab.length;ab.push([f,n]);while(i){const q=(i-1)>>1;if(ab[q][0]<=f)break;ab[i]=ab[q];i=q}ab[i]=[f,n]};
  const saca=()=>{const r=ab[0],u=ab.pop();if(ab.length){let i=0;for(;;){let c=i*2+1;if(c>=ab.length)break;if(c+1<ab.length&&ab[c+1][0]<ab[c][0])c++;if(ab[c][0]>=u[0])break;ab[i]=ab[c];i=c}ab[i]=u}return r[1]};
  if(A.e===B.e)return [A.x,A.z,B.x,B.z];mete(A.e.b,A.e.L-A.s,null);if(!A.e.o)mete(A.e.a,A.s,null);const cer=new Set();let fin=-1,it=0;const metas=new Map([[B.e.a,B.s]]);if(!B.e.o)metas.set(B.e.b,B.e.L-B.s);
  while(ab.length&&it++<9000){const n=saca();if(cer.has(n))continue;cer.add(n);if(metas.has(n)){fin=n;break}for(const e of N[n].e){if(e.c>5)continue;const o=e.a===n?e.b:e.a;if(e.o&&e.a!==n)continue;mete(o,g.get(n)+e.L*(1+e.c*.12),[n,e])}}
  if(fin<0)return [A.x,A.z,B.x,B.z];const pts=[[B.x,B.z]];let n=fin;pts.unshift([N[n].x,N[n].z]);while(de.get(n)){const [p,e]=de.get(n);const q=[];for(let i=0;i<e.p.length;i+=2)q.push([e.p[i],e.p[i+1]]);if(e.a===n)q.reverse();for(let i=q.length-2;i>=0;i--)pts.unshift(q[i]);n=p}pts.unshift([A.x,A.z]);return pts.flat()}
