// Centro comercial Llanogrande: brazos de locales con techo rojo y lucernario, plazoleta con samán y quioscos, Éxito, Clínica Santa Bárbara,
// Plaza Felicidad y Cinemark. Modelado a mano mirando fotos con fecha de 2021 a 2026 y la foto aérea; la huella sale de los datos abiertos. No se copian imágenes.
import * as T from 'three';
import {M,alt,muroExtra,fijo,enCalzada} from './datos.js';
import {Cara} from './monumentos.js';
import {G} from './vehiculos.js';
import {marco,letra} from './colegios.js';
const {sin,cos,PI,min,max,abs,hypot,round}=Math;
const LA=1,PD=2,VI=4,LU=5;
const NA=[.66,.25,.07],OC=[.60,.40,.19],CF=[.045,.032,.026],RO=[.40,.085,.055],R2=[.35,.072,.048],BL=[.80,.80,.78],CR=[.74,.68,.56],VD=[.03,.036,.045],MT=[.10,.10,.105],GR=[.46,.47,.48],LAD=[.50,.23,.15],BL2=[.72,.73,.73];
const rad=a=>a*PI/180;
// Brazos: centro x,z, ángulo del lado largo, largo y ancho
const BR=[[-1868.3,-109.7,168,112.1,10.3],[-1838.6,-142.3,168,88.1,10.3],[-1887.3,-61.4,30,88.1,10.1],[-1799,-67.3,120,60.2,10.1],[-1872.4,-22.7,30,56.1,10],[-1750.4,-101.1,30,44.1,10.3],[-1909.3,-127,168,40.6,10.2],[-1868.3,-62.1,30,40.1,6,1],[-1862.2,-100.8,168,40.1,6.1],[-1920.9,-50.9,30,40.1,10],[-1740.6,-129.2,31,32.1,16.4],[-1945.4,-122.3,168,32.1,16.2],[-1811.6,-95.6,119,32,8.6],[-1829.1,-15.1,120,28.1,10.2],[-1780.5,-168.8,77,18.8,13],[-1722.4,-112.8,31,16,6.2],[-1788.5,-151.9,168,14,12.7],[-1767.6,-195.4,166,13.2,5],[-1782.1,-147.8,78,12.7,10.4],[-1847.7,-78.7,119,12.6,12.4],[-1768.1,-96.1,119,11.8,7.2],[-1959.9,-132.4,78,10,8],[-1969.9,-79.3,120,10,9.4],[-1846.2,-36.5,120,8,8],[-1772.5,-114.8,120,8.1,8]].filter(b=>!b[5]);
const QU=[[-1758.6,-149.7],[-1780.9,-131],[-1787.8,-119.7],[-1797.6,-119.5],[-1828.8,-57],[-1836.4,-64.6],[-1806.3,-131.7],[-1830.9,-73.6],[-1768.6,-155.6],[-1794.4,-138.3],[-1821.8,-60],[-1934.7,-92.2],[-1951.4,-87],[-1934.6,-104.8],[-1939.1,-79.7],[-1949,-102]];
const EX=marco(-1831.2,-.8,.499,-.8665),EP=[[0,0],[95.6,0],[95.6,44.6],[100.7,44.6],[100.7,84.6],[95.9,84.8],[95.9,89.5],[86.3,89.6],[86.3,94.6],[61.4,94.7],[61.4,89.6],[14.4,89.5],[14.4,72.1],[-1.7,72.1],[-6.8,0]];
const PF=[[-1770.8,-176.3],[-1769.1,-170.6],[-1744.2,-155.3],[-1746.3,-151.8],[-1727.5,-140.4],[-1694.3,-194.6]],CI=[[-2001,-118],[-1996,-117],[-1995,-127],[-1975,-125],[-1975,-116],[-1970,-117],[-1967,-101],[-1966,-92],[-1968,-93],[-1976,-78],[-1980,-79],[-1983,-74],[-2004,-76],[-2002,-88],[-2006,-88]],LO=[[-1964,-78],[-1958,-78],[-1936,-65],[-1944,-51],[-1971,-68]];
const SB=marco(-1758,-85.7,.499,-.8665);
// Todo el conjunto se reemplaza; los bordes siguen las vías que lo rodean
M.reemplazo.push([-2010,-130,-1960,-142,-1925,-137,-1800,-163,-1775,-202,-1690,-199,-1703,-165,-1712,-95,-1712,-45,-1765,45,-1838,8,-1900,-30,-1978,-66,-2010,-72]);
const ejes=([x,z,a])=>{const u=[cos(rad(a)),sin(rad(a))];return {x,z,ux:u[0],uz:u[1],h:-rad(a),W:(s,w)=>[x+u[0]*s-u[1]*w,z+u[1]*s+u[0]*w]}};
let sem=77;const r=()=>(sem=(sem*16807)%2147483647)/2147483647;
const FUERA=/La 14|Centro Comercial|^Llano|Cl[ií]nica|^CAC|Mundo Llantas|Corporaci|Automotores|Servientrega Uni|Cinemark|Almacenes Si|Unicentro|Presto|imdese|^YOI|Farallones/;
// Los negocios que ya traía el mapa se cuelgan en el frente nuevo que les queda más cerca, sin encimarse
export function llanoPlano(M){const E=BR.map(b=>({b,f:ejes(b),oc:[[],[]]}));
  for(const l of M.lugares){if(l.x<-2010||l.x>-1690||l.z<-205||l.z>45)continue;l.fu=1;if(l.nx===null||FUERA.test(l.n))continue;let m=null;
    for(const e of E){const [x,z,,L,W]=e.b,dx=l.x-x,dz=l.z-z,s=dx*e.f.ux+dz*e.f.uz,w=-dx*e.f.uz+dz*e.f.ux,k=w>0?1:0;const n=round(L/5)||1,bw=L/n;for(let i=0;i<n;i++){const a=-L/2+bw*(i+.5);if(e.oc[k].includes(i))continue;const [px,pz]=e.f.W(a,(k?1:-1)*(W/2));if(E.some(q=>{if(q===e)return false;const X=px-q.b[0]+(k?-1:1)*e.f.uz*1.2,Z=pz-q.b[1]+(k?1:-1)*e.f.ux*1.2;return abs(X*q.f.ux+Z*q.f.uz)<q.b[3]/2+.3&&abs(-X*q.f.uz+Z*q.f.ux)<q.b[4]/2+.3}))continue;const d=hypot(px-l.x,pz-l.z);if(!m||d<m.d)m={d,e,k,i,px,pz,bw}}}
    if(!m||m.d>26)continue;m.e.oc[m.k].push(m.i);const s=m.k?1:-1;Object.assign(l,{x:m.px,z:m.pz,nx:-m.e.f.uz*s,nz:m.e.f.ux*s,w:m.bw-.9,y:3.12,h:.58,sa:.16,osc:1,fu:0})}
  M.arboles=M.arboles.filter(t=>!E.some(({b,f})=>{const X=t.x-b[0],Z=t.z-b[1];return abs(X*f.ux+Z*f.uz)<b[3]/2+1&&abs(-X*f.uz+Z*f.ux)<b[4]/2+1}));M.arboles=M.arboles.filter(t=>hypot(t.x+1829,t.z+65)>6);M.arboles.push({x:-1829,z:-65.2,t:3,s:.80})}
const MER=[[.62,.16,.12],[.12,.30,.46],[.70,.55,.16],[.16,.36,.22],[.66,.64,.60],[.35,.18,.38],[.10,.10,.11]];
function brazo(L,W){const g=new G(),h=W/2,re=min(1.5,W*.17),n=max(1,round(L/5)),bw=L/n,H=3.45;
  g.caja(0,1.6,0,L-.2,4.0,W-2*re,CR,0);
  for(const s of [-1,1]){const c=new Cara(g,[0,0,s*h],s>0?0:PI);
    for(let i=0;i<=n;i++){const u=-L/2+bw*i,a=max(-L/2,u-.24),b=min(L/2,u+.24);c.bl(a,b,-.5,H,-re-.05,.07,NA,PD)}
    for(let i=0;i<n;i++){const a=-L/2+bw*i+.24,b=a+bw-.48,co=MER[r()*7|0],m=(a+b)/2;c.placa(a,b,.05,2.75,-re+.02,r()<.5?CR:BL,0);c.q([[a,2.75,-re],[b,2.75,-re],[b,2.75,0],[a,2.75,0]],[.55,.55,.53],0);c.q([[a,.07,0],[b,.07,0],[b,.07,-re],[a,.07,-re]],[.52,.50,.46],0);c.bl(m-.9,m+.9,2.66,2.72,-re*.7,-re*.5,[1,.93,.78],LU);
      // mercancía, mostrador y vidriera
      for(const q of [.2,.5,.8])if(r()<.8){const x=a+(b-a)*q,y=.9+r()*1.1;c.bl(x-.42,x+.42,.1,y,-re+.02,-re+.35,MER[r()*7|0],0)}if(r()<.5)c.bl(m-.9,m+.5,.07,1.0,-re*.75,-re*.45,co,0);
      for(const [p,q] of [[a,a+.05],[b-.05,b],[m-.5,m-.45],[m+.45,m+.5]])c.bl(p,q,.05,2.75,-.06,0,MT,0);for(const y of [.05,2.15])c.bl(a,b,y,y+.06,-.06,0,MT,0)}
    c.bl(-L/2,L/2,2.75,H,-re,.10,CF,0);c.bl(-L/2,L/2,H,H+.14,-re,.13,NA,PD)}
  // culatas
  const cl=W>8.5,al=1.35,y0=H+.16,p=.20,b1=cl?1.55:0,yt=b=>y0+(h+al-b)*p;
  for(const s of [-1,1]){g.caja(s*(L/2-.08),1.4,0,.16,4.3,W-.1,OC,LA);const P=[[h,y0-.3],[h,yt(h)],[b1,yt(b1)],[-b1,yt(b1)],[-h,yt(h)],[-h,y0-.3]];for(let i=1;i<P.length-1;i++)g.tri([s*L/2,P[0][1],P[0][0]],[s*L/2,P[i][1],P[i][0]],[s*L/2,P[i+1][1],P[i+1][0]],OC,LA)}
  // cubierta roja de lámina con sus ondas, alero y lucernario corrido
  const A=L/2+.5,N=max(2,round(2*A/1.1));for(const s of [-1,1]){for(let i=0;i<N;i++){const a=-A+2*A*i/N,b=-A+2*A*(i+1)/N,c=i%2?RO:R2;g.cuad([a,y0,s*(h+al)],[b,y0,s*(h+al)],[b,yt(b1),s*b1],[a,yt(b1),s*b1],c,0)}g.caja(0,y0-.06,s*(h+al),2*A,.16,.06,NA,0);g.cuad([-A,y0-.05,s*(h+al)],[A,y0-.05,s*(h+al)],[A,y0+.05,s*h],[-A,y0+.05,s*h],[.50,.47,.42],0)}
  if(cl){const y=yt(b1);for(const s of [-1,1]){const c=new Cara(g,[0,0,s*b1],s>0?0:PI);c.placa(-A+.6,A-.6,y-.1,y+.75,0,VD,VI);c.bl(-A+.6,A-.6,y-.1,y+.12,0,.05,BL,0);const k=round(L/2.4);for(let i=0;i<=k;i++){const u=-A+.65+(2*A-1.3)*i/k;c.bl(u-.05,u+.05,y,y+.75,0,.05,BL,0)}g.cuad([-A+.3,y+.72,s*(b1+.5)],[A-.3,y+.72,s*(b1+.5)],[A-.3,y+1.02,0],[-A+.3,y+1.02,0],RO,0)}for(const s of [-1,1])g.tri([s*(A-.6),y-.1,-b1],[s*(A-.6),y-.1,b1],[s*(A-.6),y+1,0],BL,0),g.caja(s*(A-.62),y+.3,0,.06,.85,2*b1,BL,0)}
  return g}
function quiosco(k){const g=new G();g.caja(0,.55,0,3,1.1,3,k%3?[.30,.12,.28]:[.12,.28,.20],0);g.caja(0,1.13,0,3.2,.08,3.2,GR,0);g.caja(0,2.0,0,2.5,1.7,2.5,[.16,.14,.13],0);g.caja(0,2.55,0,2.7,.08,2.7,[1,.92,.76],LU);for(const a of [-1,1])for(const b of [-1,1])g.cil([a*1.42,0,b*1.42],[a*1.42,2.9,b*1.42],.05,.05,6,MT,0,false);g.cil([0,2.85,0],[0,3.02,0],2.75,2.85,20,GR,0);g.cil([0,3.02,0],[0,3.45,0],2.85,.25,20,BL2,0);return g}
// Prisma recto sobre un contorno del mapa
const suma=P=>{let a=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]});return a};
export function prisma(g,P,y0,y1,col,k=0,tapa=col,kt=0){if(suma(P)>0)P=[...P].reverse();P.forEach((p,i)=>{const q=P[(i+1)%P.length];g.cuad([p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]],col,k)});if(tapa)for(const t of T.ShapeUtils.triangulateShape(P.map(p=>new T.Vector2(p[0],p[1])),[]))for(const y of [y1])g.tri(...[t[0],t[1],t[2]].map(i=>[P[i][0],y,P[i][1]]),tapa,kt)}
export function ancha(P,d){const s=suma(P)>0?1:-1,n=P.length;return P.map((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],N=(u,v)=>{const X=v[0]-u[0],Z=v[1]-u[1],l=hypot(X,Z)||1;return [Z/l*s,-X/l*s]},m=N(a,p),q=N(p,b),x=m[0]+q[0],z=m[1]+q[1],k=max(.4,(1+m[0]*q[0]+m[1]*q[1]));return [p[0]+x*d/k,p[1]+z*d/k]})}
function exito(){const g=new G(),q=([a,b])=>[a,b];
  // zócalo de ladrillo y muro alto de lámina blanca; cubiertas blancas en tres escalones
  prisma(g,EP,-1,3.3,LAD,LA,null);prisma(g,ancha(EP,.06),3.3,7.9,BL2,0,BL2);prisma(g,ancha(EP,.14),3.2,3.42,BL,0,null);prisma(g,ancha(EP,.16),7.7,8.0,BL,0,null);
  const P=ancha(EP,.05);P.forEach((p,i)=>{const s=P[(i+1)%P.length],L=hypot(s[0]-p[0],s[1]-p[1]),n=round(L/4);for(let k=1;k<n;k++){const t=k/n,x=p[0]+(s[0]-p[0])*t,z=p[1]+(s[1]-p[1])*t;g.caja(x,5.55,z,.14,4.4,.14,BL,0)}});
  for(const [a0,a1,b0,b1,y] of [[-5.5,95,.8,29,8.9],[-4,95,29.3,57.5,10.1],[-1,95,57.8,71.8,11.2],[15,95,71.8,89,11.2]]){g.caja((a0+a1)/2,(7.9+y)/2,(b0+b1)/2,a1-a0,y-7.9,b1-b0,BL2,0);g.cuad([a0,y+.02,b0],[a1,y+.02,b0],[a1,y+.7,(b0+b1)/2],[a0,y+.7,(b0+b1)/2],BL,0);g.cuad([a0,y+.02,b1],[a1,y+.02,b1],[a1,y+.7,(b0+b1)/2],[a0,y+.7,(b0+b1)/2],BL,0);for(let i=1;i<9;i++)g.caja(a0+(a1-a0)*i/9,y+.45,(b0+b1)/2,1.6,.35,b1-b0-3,GR,0)}
  // volumen vinotinto de la esquina nororiental
  g.caja(93,5.6,66,16,6.4,30,[.30,.055,.06],0);
  // entrada hacia la plazoleta: portal amarillo bajo una cubierta a dos aguas
  const c=new Cara(g,[0,0,0],PI),u=-35.5;c.bl(u-7.5,u+7.5,-.5,.06,0,5,[.50,.48,.44],PD);c.placa(u-5,u+5,.1,3.9,.10,VD,VI);for(let i=0;i<=6;i++)c.bl(u-5+i*10/6-.05,u-5+i*10/6+.05,.1,3.9,.08,.18,MT,0);c.bl(u-7.2,u+7.2,3.9,6.3,0,.5,[.86,.66,.02],0);for(const s of [-1,1]){c.bl(u+s*6.4-.8,u+s*6.4+.8,-.5,6.3,0,.5,[.86,.66,.02],0);c.bl(u+s*7.4-.3,u+s*7.4+.3,-.5,6.6,0,4.6,NA,PD);c.q([[u+s*9,6.5,5.2],[u,10.4,5.2],[u,10.4,-3],[u+s*9,6.5,-3]],RO,0)}c.q([[u-8.6,6.6,4.9],[u+8.6,6.6,4.9],[u,10.3,4.9],[u,10.3,4.9]],VD,VI);for(let i=-3;i<=3;i++)c.bl(u+i*2-.06,u+i*2+.06,6.6,10.3-abs(i)*2*.43,4.88,4.98,BL,0);c.bl(u-8.8,u+8.8,6.4,6.65,4.7,5.1,BL,0);
  return g}
function clinica(){const g=new G(),w=20.6,l=16,N=8,e=3.55,H=N*e+.9;g.caja(0,H/2-.5,0,w-.5,H+1,l-.5,BL,0);
  for(const [c,L,d] of [[new Cara(g,[0,0,l/2],0),w,0],[new Cara(g,[0,0,-l/2],PI),w,1],[new Cara(g,[w/2,0,0],PI/2),l,2],[new Cara(g,[-w/2,0,0],-PI/2),l,3]]){for(let k=0;k<N;k++){const y=k*e+.5;c.bl(-L/2,L/2,y+2.25,y+e+.12,-.3,0,BL,0);c.placa(-L/2+.3,L/2-.3,y,y+2.25,-.24,VD,VI);const n=round(L/1.7);for(let i=0;i<=n;i++)c.bl(-L/2+.3+(L-.6)*i/n-.05,-L/2+.3+(L-.6)*i/n+.05,y,y+2.25,-.24,-.12,GR,0);if(k)c.bl(-L/2,L/2,y-.12,y+.75,-.3,0,BL,0)}c.bl(-L/2,L/2,H-.5,H+1.1,-.3,.06,BL,0);for(const s of [-1,1])c.bl(s*(L/2-.5)-.5,s*(L/2-.5)+.5,-.5,H+.5,-.3,.04,BL2,0)}
  g.caja(2,H+1.1,0,7,2.4,6,BL2,0);for(const s of [-1,1])for(let i=0;i<4;i++)g.cuad([s*6-2,H+.7,-5+i*2.6],[s*6+2,H+.7,-5+i*2.6],[s*6+2,H+1.2,-3+i*2.6],[s*6-2,H+1.2,-3+i*2.6],[.03,.04,.08],VI);
  g.caja(0,3.35,l/2+1.6,9,.25,3.4,BL,0);for(const s of [-1,1])g.cil([s*4,-.5,l/2+3],[s*4,3.3,l/2+3],.14,.14,8,GR,0);return g}
function felicidad(ox,oz){const g=new G(),P=PF.map(([x,z])=>[x-ox,z-oz]),D=ancha(P,-.9);for(let k=0;k<3;k++){const y=k*4.3;prisma(g,D,y-(k?0:1),y+3.35,VD,VI,null);prisma(g,ancha(P,.5),y+3.3,y+4.35,BL,0,BL,0);prisma(g,ancha(P,.5),y+3.29,y+3.3,BL2,0,BL2);D.forEach((p,i)=>{const q=D[(i+1)%D.length],L=hypot(q[0]-p[0],q[1]-p[1]),n=round(L/2.4);for(let j=0;j<=n;j++)g.caja(p[0]+(q[0]-p[0])*j/n,y+1.6,p[1]+(q[1]-p[1])*j/n,.10,3.4,.10,j%4?GR:BL,0)})}
  prisma(g,ancha(P,.3),12.9,13.7,BL,0,null);for(const [a,b] of [[.3,.35],[.55,.5],[.5,.3]])g.caja(P[0][0]+(P[5][0]-P[0][0])*a+10,13.6,P[0][1]+(P[4][1]-P[0][1])*b,6,1.6,4,GR,0);return g}
function cine(ox,oz){const g=new G(),P=CI.map(([x,z])=>[x-ox,z-oz]),TA=[.56,.37,.22];prisma(g,P,-1,8.6,TA,PD,BL);prisma(g,ancha(P,.12),0,1.1,[.38,.22,.13],PD,null);prisma(g,ancha(P,.14),8.1,8.9,CR,PD,null);prisma(g,ancha(P,.07),4.2,4.45,CR,PD,null);for(const [x,z] of [[-8,-8],[4,-3],[-5,9],[6,10]])g.caja(x,9.1,z,3.2,1.3,2.4,GR,0);return g}
function bajo(ox,oz){const g=new G(),P=LO.map(([x,z])=>[x-ox,z-oz]);prisma(g,P,-1,3.5,NA,PD,null);prisma(g,ancha(P,.03),.5,2.6,VD,VI,null);prisma(g,ancha(P,.9),3.5,3.75,CF,0,RO);P.forEach((p,i)=>{const q=P[(i+1)%P.length],L=hypot(q[0]-p[0],q[1]-p[1]),n=max(1,round(L/4));for(let j=0;j<n;j++)g.caja(p[0]+(q[0]-p[0])*j/n,1.4,p[1]+(q[1]-p[1])*j/n,.5,4.2,.5,NA,PD)});return g}
// Piso de baldosa que sigue el terreno entre los brazos; respeta la plazoleta verde, las fuentes, los parqueaderos y las vías
function piso(){const g=new G(),X=-1850,Z=-85,E=BR.map(ejes),q=2.2,c=cos(rad(30)),s=sin(rad(30)),zo=M.zonas.filter(z=>z.p.length>5&&abs(z.x+1850)<190&&abs(z.z+85)<140);
  const en=(P,x,z)=>{let d=false;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2)if((P[i+1]>z)!==(P[j+1]>z)&&x<(P[j]-P[i])*(z-P[i+1])/(P[j+1]-P[i+1])+P[i])d=!d;return d};
  const pv=(i,j)=>{const x=X+(i*c-j*s)*q,z=Z+(i*s+j*c)*q;return [x,z]},al=new Map(),v=(i,j)=>{const k=i*1000+j;let o=al.get(k);if(!o){const [x,z]=pv(i,j);al.set(k,o=[x-X,alt(x,z)+.06,z-Z])}return o};
  for(let i=-80;i<80;i++)for(let j=-62;j<62;j++){const [x,z]=pv(i+.5,j+.5);if(!E.some((f,k)=>{const b=BR[k],dx=x-b[0],dz=z-b[1];return hypot(max(0,abs(dx*f.ux+dz*f.uz)-b[3]/2),max(0,abs(-dx*f.uz+dz*f.ux)-b[4]/2))<8})&&!QU.some(o=>hypot(o[0]-x,o[1]-z)<5))continue;if(enCalzada(x,z,1.2)||zo.some(o=>en(o.p,x,z)))continue;g.cuad(v(i,j+1),v(i+1,j+1),v(i+1,j),v(i,j),(i+j)%2?[.40,.28,.21]:(i%4?[.37,.26,.195]:[.34,.33,.31]),PD)}return [g,X,Z]}
export function llanogrande(g){const mon=g.mun.mon,cerco=(P,h)=>P.forEach((p,i)=>{const q=P[(i+1)%P.length];muroExtra(...p,...q,alt(...p)+h)});
  for(const b of BR){const f=ejes(b),[x,z,,L,W]=b;mon.pon(brazo(L,W),x,z,f.h,alt(x,z)+.06);cerco([[-L/2,-W/2],[L/2,-W/2],[L/2,W/2],[-L/2,W/2]].map(p=>f.W(...p)),4.5)}
  const [pi,px,pz]=piso();{const m=mon.pon(pi,px,pz,0,0);m.castShadow=false}
  QU.forEach(([x,z],k)=>{mon.pon(quiosco(k),x,z,rad(-30),alt(x,z)+.05);fijo(x,z,1.7,3)});
  // tarima redonda del samán
  {const q=new G();q.cil([0,-.3,0],[0,.42,0],3.3,3.3,28,[.26,.15,.09],0);q.cil([0,.42,0],[0,.9,0],1.9,2.1,24,[.34,.13,.08],PD,false);q.cil([0,.80,0],[0,.84,0],2.0,2.0,24,[.10,.07,.045],0);for(let i=0;i<220;i++){const t=r()*6.283,d=.6+r()*1.3,a=r()*6.283,l=.3+r()*.45,k=.7+r()*.7,co=[.05*k,.125*k,.035*k],x=cos(t)*d,z=sin(t)*d;q.cuad([x,.82,z],[x+cos(a+.4)*l*.5,.95+l*.6,z+sin(a+.4)*l*.5],[x+cos(a)*l,.9+l*.5,z+sin(a)*l],[x+cos(a-.4)*l*.5,.95+l*.6,z+sin(a-.4)*l*.5],co,0)}mon.pon(q,-1829,-65.2,0);fijo(-1829,-65.2,3.2,1)}
  {const [x,z]=EX.W(0,0);mon.pon(exito(),x,z,EX.h,alt(-1770,-20));cerco(EP.map(p=>EX.W(...p)),9);const c=letra('éxito',4.6,1.7,'#151515');const [a,b]=EX.W(35.5,-.56);c.position.set(a,alt(-1770,-20)+5.1,b);c.rotation.y=EX.h+PI;g.esc.add(c)}
  {const [x,z]=SB.W(0,0);mon.pon(clinica(),x,z,SB.h,alt(x,z));cerco([[-10.3,-8],[10.3,-8],[10.3,8],[-10.3,8]].map(p=>SB.W(...p)),30);for(const [a,b,h] of [[0,-8.14,PI],[-10.44,0,-PI/2],[0,8.14,0]]){const c=letra('Clínica Santa Bárbara',12,1.25,'#1d4f8c'),[X,Z]=SB.W(a,b);c.position.set(X,alt(x,z)+29.6,Z);c.rotation.y=SB.h+h;g.esc.add(c)}}
  {const ox=-1740,oz=-165,y=alt(ox,oz);mon.pon(felicidad(ox,oz),ox,oz,0,y);cerco(PF,13);const a=PF[0],b=PF[5],u=[b[0]-a[0],b[1]-a[1]],l=hypot(...u),c=letra('Plaza Felicidad',9,.9,'#3a3f45');c.position.set((a[0]+b[0])/2+u[1]/l*.56,y+8.1,(a[1]+b[1])/2-u[0]/l*.56);c.rotation.y=Math.atan2(u[1],-u[0]);g.esc.add(c)}
  {const ox=-1985,oz=-98,y=alt(ox,oz);mon.pon(cine(ox,oz),ox,oz,0,y);cerco(CI,9);const a=CI[13],b=CI[14],u=[b[0]-a[0],b[1]-a[1]];void u;const c=letra('Cinemark',8,1.3,'#8d1420');c.position.set(-1966.2,y+6.2,-97);c.rotation.y=PI/2;const p=CI[6],q=CI[7],d=[q[0]-p[0],q[1]-p[1]],l=hypot(...d);c.position.set((p[0]+q[0])/2+d[1]/l*.1,y+6.2,(p[1]+q[1])/2-d[0]/l*.1);c.rotation.y=Math.atan2(d[1],-d[0]);g.esc.add(c)}
  {const ox=-1954,oz=-66;mon.pon(bajo(ox,oz),ox,oz,0,alt(ox,oz)+.05);cerco(LO,4)}}
