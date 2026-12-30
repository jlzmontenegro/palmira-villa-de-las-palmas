// Iglesia de Nuestra Señora del Carmen (Los Carmelos), calle 31 con carrera 27, y el convento de al lado.
// Modelada a mano mirando fotos de calle abiertas y de prensa; la huella sale de los datos abiertos. No se copian imágenes.
import {M,alt,muroExtra} from './datos.js';
import {Cara} from './monumentos.js';
import {G} from './vehiculos.js';
import {marco} from './colegios.js';
const {sin,cos,PI,min,max,abs,sqrt}=Math;
const PD=2,VI=4,MU=[.185,.205,.240],ZO=[.125,.140,.165],BL=[.66,.665,.64],MA=[.085,.042,.022],TI=[.62,.50,.27],VD=[.02,.024,.03],OS=[.05,.05,.055],TE=[.20,.19,.18];
// a hacia el norte (calle 31), b hacia la carrera 27
const IG=marco(230.6,-21.1,.158,-.9874),CO=marco(243.4,7.6,.185,-.983);
const caja=(F,a0,a1,b0,b1)=>[...F.W(a0,b0),...F.W(a1,b0),...F.W(a1,b1),...F.W(a0,b1)];
M.reemplazo.push(caja(IG,-11,12.5,-42,4),caja(CO,-16,17.5,-24,3));
export function jardinCarmen(M){for(const [a,b,t,s] of [[8,8,1,.92],[4,13,1,1],[-4,13,1,.96],[-8,8,1,.9],[-12.5,13,0,1.2]]){const [x,z]=IG.W(a,b);M.arboles.push({x,z,t,s})}
  // Samanes del corredor verde de la carrera 27, entre las calles 32 y 33
  for(const [x,z,s] of [[313,-193,1.15],[334,-190,1],[352,-187,1.05],[272,-196,.95]])if(!M.arboles.some(t=>Math.hypot(t.x-x,t.z-z)<5))M.arboles.push({x,z,t:3,s})}
// Caras con arcos ojivales en vez de medio punto
class Gotica extends Cara{borde(a,b,w,h,n=12){const y=b+max(.1,h-w*.866),m=n/2,P=[[a-w/2,b]];for(let i=0;i<=m;i++){const t=i/m*PI/3;P.push([a+w/2-cos(t)*w,y+sin(t)*w])}for(let i=m-1;i>=0;i--){const t=i/m*PI/3;P.push([a-w/2+cos(t)*w,y+sin(t)*w])}P.push([a+w/2,b]);return P}
  ventana(a,b,w,h){this.vano(a,b,w,h,.20,BL,VD,.16);this.bl(a-w/2-.32,a+w/2+.32,b-.20,b,0,.24,BL,PD);this.bl(a-.03,a+.03,b,b+h-.15,.02,.07,OS,0);for(let y=b+.55;y<b+h-w*.8;y+=.55)this.bl(a-w/2+.02,a+w/2-.02,y-.02,y+.02,.02,.06,OS,0)}}
const pinaculo=(g,x,y,z,k=1)=>{g.caja(x,y+.45*k,z,.46*k,.9*k,.46*k,BL,PD);g.caja(x,y+.95*k,z,.62*k,.12*k,.62*k,BL,PD);g.caja(x,y+1.65*k,z,.42*k,1.3*k,.42*k,BL,PD,.12);g.caja(x,y+2.5*k,z,.05,.55*k,.05,OS);g.caja(x,y+2.58*k,z,.30*k,.05,.05,OS)};
// Pretil calado: arquitos ojivales entre dos barandas, con remates
function pretil(g,c,a0,a1,b,k=.85){c.bl(a0,a1,b,b+.16,-.22,.12,BL,PD);c.bl(a0,a1,b+k,b+k+.13,-.2,.10,BL,PD);const n=max(2,Math.round((a1-a0)/.62)),w=(a1-a0)/n;for(let i=0;i<=n;i++){const a=a0+w*i;c.bl(a-.06,a+.06,b+.16,b+k,-.12,.02,BL,PD);if(i<n){const m=a+w/2;c.q([[a+.06,b+k,-.05],[a+.06,b+k-.30,-.05],[m,b+k-.02,-.05],[m,b+k,-.05]],BL,PD);c.q([[m,b+k,-.05],[m,b+k-.02,-.05],[a+w-.06,b+k-.30,-.05],[a+w-.06,b+k,-.05]],BL,PD);c.q([[m-.11,b+k+.13,-.05],[m+.11,b+k+.13,-.05],[m,b+k+.42,-.05],[m,b+k+.42,-.05]],BL,PD)}}}
// Friso de arquillos bajo la cornisa
const friso=(c,a0,a1,b)=>{c.bl(a0,a1,b+.42,b+.62,0,.22,BL,PD);const n=Math.round((a1-a0)/.55),w=(a1-a0)/n;for(let i=0;i<=n;i++)c.bl(a0+w*i-.07,a0+w*i+.07,b,b+.42,0,.14,BL,PD)};
function templo(){const g=new G(),L=35,A=10,N=4.3,H=6.6,V=12.4,f=1.5;
  g.caja(0,H/2,-L/2,2*A,H,L,MU,PD);g.caja(0,.35,-L/2,2*A+.24,.7,L+.24,ZO,PD);g.caja(0,V/2,(f-L)/2,2*N,V,L+f,MU,PD);g.caja(0,V+.02,(f-L)/2,2*N-.3,.12,L+f-.3,TE,PD);g.caja(0,H+.02,-L/2,2*A-.3,.1,L-.3,TE,PD);
  const fr=new Gotica(g,[0,0,f],0),na=new Gotica(g,[0,0,0],0);
  // frente: portada abocinada, rosetón, friso y pretil
  for(let i=0;i<4;i++)fr.marco(0,.3,2.5+i*.52,5.0+i*.42,.24,0,.18+i*.17,i%2?MU:BL,PD);fr.arco(0,.3,2.5,5.0,.03,TI,PD);fr.bl(-1.22,1.22,.3,3.05,0,.08,MA,0);fr.bl(-1.25,1.25,3.05,3.25,0,.14,BL,PD);for(let i=0;i<8;i++)fr.bl(-1.12+i*.32,-.94+i*.32,.5,2.85,.08,.11,MA.map(v=>v*1.6),0);fr.circ(0,4.05,.42,.09,[.70,.60,.36],PD);
  for(const i of [0,1,2])g.caja(0,.05+i*.10,f+1.9-i*.35,6.4-i*.5,.10+i*.2,1.6,[.50,.50,.48],PD);
  fr.bl(-N,N,6.55,6.78,0,.16,BL,PD);fr.circ(0,9.0,1.42,.03,VD,VI,28);fr.aro(0,9.0,1.42,.22,0,.20,BL,PD,28);fr.aro(0,9.0,1.72,.20,0,.12,MU,PD,28);fr.aro(0,9.0,.36,.09,0,.12,BL,PD,16);for(let i=0;i<12;i++){const t=i/12*2*PI,X=cos(t),Y=sin(t),w=.035,p=(r,s)=>[X*r-Y*s,9+Y*r+X*s,.10];fr.q([p(.42,-w),p(1.42,-w),p(1.42,w),p(.42,w)],BL,PD);const u=t+PI/12;fr.aro(cos(u)*1.12,9+sin(u)*1.12,.20,.05,.02,.09,BL,PD,10)}
  friso(fr,-N,N,11.35);pretil(g,fr,-N+.4,N-.4,V);
  for(const s of [-1,1]){// contrafuertes del frente y naves laterales
    g.caja(s*(N+.05),V/2-.2,f+.15,.95,V-.4,1.5,MU,PD);for(const y of [3.9,6.6,11.9])g.caja(s*(N+.05),y,f+.15,1.12,.16,1.68,BL,PD);g.caja(s*(N+.05),.4,f+.15,1.15,.8,1.75,ZO,PD);pinaculo(g,s*(N+.05),V-.4,f+.15,1.45);
    na.ventana(s*7.1,1.75,1.5,3.6);friso(new Gotica(g,[0,0,0],0),s>0?N+.6:-A,s>0?A:-N-.6,5.75);pretil(g,na,s>0?N+.7:-A,s>0?A:-N-.7,H);
    g.caja(s*A,H/2,-.05,.9,H,1.0,MU,PD);g.caja(s*A,6.5,-.05,1.06,.16,1.16,BL,PD);pinaculo(g,s*A,H,-.05,1.1);
    const l=new Gotica(g,[s*A,0,0],s*PI/2),W=(x0,x1)=>[min(-s*x0,-s*x1),max(-s*x0,-s*x1)],n=7,p=L/n;friso(l,...W(-L,0),5.75);pretil(g,l,...W(-L,0),H);l.bl(...W(-L,0),1.15,1.32,0,.14,BL,PD);
    for(let i=0;i<n;i++){const b=-p*(i+.5);l.ventana(-s*b*1,1.85,1.45,3.4);if(i){g.caja(s*(A+.16),H/2,-p*i,.5,H,.75,BL,PD);pinaculo(g,s*(A-.02),H,-p*i,.9)}}
    const u=new Gotica(g,[s*N,0,0],s*PI/2);friso(u,...W(-L,f),11.35);pretil(g,u,...W(-L,f-.5),V);for(let i=0;i<n;i++){u.ventana(s*p*(i+.5),8.0,1.15,2.6);if(i)pinaculo(g,s*(N-.05),V,-p*i,.85)}}
  // cimborrio octogonal al fondo
  g.cil([0,V,-25],[0,V+3.1,-25],3.6,3.6,8,MU,PD);g.cil([0,V+3.0,-25],[0,V+3.3,-25],3.85,3.85,8,BL,PD);g.cil([0,V+3.3,-25],[0,V+5.0,-25],3.5,.35,8,TE,PD);for(let i=0;i<8;i++){const t=(i+.5)/8*2*PI;pinaculo(g,cos(t)*3.6,V+2.9,-25+sin(t)*3.6,.75)}g.caja(0,V+6.0,-25,.09,2.0,.09,OS);g.caja(0,V+6.4,-25,.85,.09,.09,OS);
  return g}
// Convento: dos pisos con ventanas ojivales y pretil almenado
function convento(){const g=new G(),W=31,L=22,H=8.2;g.caja(0,H/2,-L/2,W,H,L,MU,PD);g.caja(0,.4,-L/2,W+.2,.8,L+.2,ZO,PD);g.caja(0,H+.02,-L/2,W-.4,.1,L-.4,TE,PD);
  for(const [o,h,l] of [[[0,0,0],0,W],[[W/2,0,-L/2],PI/2,L],[[-W/2,0,-L/2],-PI/2,L]]){const c=new Gotica(g,o,h),n=Math.round(l/3.1),p=l/n;c.bl(-l/2,l/2,4.05,4.25,0,.16,BL,PD);friso(c,-l/2,l/2,7.45);for(let i=0;i<=n;i++){const a=-l/2+p*i;c.bl(a-.20,a+.20,0,H,0,.20,BL,PD);if(i<n){const m=a+p/2;c.ventana(m,4.95,1.05,2.1);if(h===0&&i===(n>>1)){c.vano(m,.1,1.5,3.1,.24,BL,MA,.2)}else c.ventana(m,1.15,1.05,2.3)}}const q=Math.round(l/1.1);for(let i=0;i<q;i++){const a=-l/2+l*(i+.5)/q;c.bl(a-.32,a+.32,H,H+.62,-.18,.06,BL,PD)}c.bl(-l/2,l/2,H,H+.22,-.2,.08,BL,PD)}return g}
export function iglesias(g){const mon=g.mun.mon,pon=(F,q,a=0,b=0)=>{const [x,z]=F.W(a,b);mon.pon(q,x,z,F.h,alt(x,z)+.04)},mu=(F,P,h)=>P.forEach((p,i)=>{const A=F.W(...p),B=F.W(...P[(i+1)%P.length]);muroExtra(...A,...B,alt(...A)+h)});
  pon(IG,templo());mu(IG,[[-10.2,0],[-4.9,0],[-4.9,2.3],[4.9,2.3],[4.9,0],[10.2,0],[10.2,-35],[-10.2,-35]],13);
  pon(CO,convento());mu(CO,[[-15.6,0],[15.6,0],[15.6,-22],[-15.6,-22]],9);
  // murete bajo de la zona verde
  const j=new G();j.caja(0,.22,0,.28,.44,12,[.52,.52,.50],PD);for(const a of [-9,9])pon(IG,j,a,11)}
