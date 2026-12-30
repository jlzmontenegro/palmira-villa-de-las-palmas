// Iglesia de Nuestra Señora del Carmen (Los Carmelos), calle 31 con carrera 27, y el convento de al lado.
// Modelada a mano mirando fotos de calle abiertas y de prensa; la huella sale de los datos abiertos. No se copian imágenes.
import {M,alt,muroExtra} from './datos.js';
import {Cara} from './monumentos.js';
import {G} from './vehiculos.js';
import {marco} from './colegios.js';
const {sin,cos,PI,min,max,abs,sqrt}=Math;
const PD=2,VI=4,MU=[.165,.198,.250],ZO=[.110,.132,.170],BL=[.66,.665,.64],MA=[.085,.042,.022],TI=[.62,.50,.27],VD=[.02,.024,.03],OS=[.05,.05,.055],TE=[.20,.19,.18];
// a hacia el norte (calle 31), b hacia la carrera 27
const I0=marco(230.6,-21.1,.158,-.9874),C0=marco(243.4,7.6,.185,-.983);
// Paralelas a la calle 31 y con su andén libre: algo más angostas y corridas hacia el sur
const ang=(x,z,ux,uz,k)=>{const m=marco(x,z,ux,uz);return {...m,k,W:(a,b)=>m.W(a*k,b)}},IG=ang(230.3,-19.22,.1369,-.9906,.92),CO=ang(243.25,8.39,.185,-.983,.948);
const caja=(F,a0,a1,b0,b1)=>[...F.W(a0,b0),...F.W(a1,b0),...F.W(a1,b1),...F.W(a0,b1)];
M.reemplazo.push(caja(I0,-11,12.5,-42,4),caja(C0,-16,17.5,-24,3));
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
// Piezas octogonales: cada cara es un plano con su propio marco
const PO=PI/8,oct=(g,x,z,R,fn)=>{const ap=R*cos(PO),h=R*sin(PO);for(let i=0;i<8;i++){const t=i*PI/4;fn(new Gotica(g,[x+sin(t)*ap,0,z+cos(t)*ap],t),h,i)}};
const tronco=(g,x,z,y0,y1,R0,R1,col,k)=>{oct(g,x,z,R0,(c,h)=>{const h1=R1*sin(PO),d=(R1-R0)*cos(PO);c.q([[-h,y0,0],[h,y0,0],[h1,y1,d],[-h1,y1,d]],col,k)});oct(g,x,z,R1,(c,h)=>c.g.tri(c.p(-h,y1,0),c.p(h,y1,0),[x,y1,z],col,k))};
const barra=(c,A,B,w,col)=>{const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,x=-dy/l*w/2,y=dx/l*w/2;c.q([[A[0]-x,A[1]-y,A[2]],[B[0]-x,B[1]-y,B[2]],[B[0]+x,B[1]+y,B[2]],[A[0]+x,A[1]+y,A[2]]],col,PD)};
// Portada abocinada con tímpano y puerta de madera
function portada(c,a,w,h,n=4,m=.30){for(let i=n-1;i>=0;i--)c.marco(a,.3,w+i*m*2,h+i*m*.9,m,0,.14+i*.15,i%2?MU:BL,PD);c.arco(a,.3,w,h,.05,TI,PD);const y=h*.60;c.bl(a-w/2,a+w/2,.3,y,.05,.12,MA,0);c.bl(a-w/2-.04,a+w/2+.04,y,y+.2,0,.18,BL,PD);const k=Math.round(w/.34);for(let i=0;i<k;i++){const q=a-w/2+w*(i+.5)/k;for(const [u,v] of [[.5,y*.48],[y*.54,y-.2]])c.bl(q-.10,q+.10,u,v,.12,.15,MA.map(z=>z*1.5),0)}c.bl(a-.02,a+.02,.35,y-.05,.12,.16,OS,0)}
function roseton(c,y,r){c.circ(0,y,r,.03,VD,VI,28);c.aro(0,y,r,.22,0,.22,BL,PD,28);c.aro(0,y,r+.30,.18,0,.12,MU,PD,28);c.aro(0,y,r+.50,.14,0,.16,BL,PD,28);c.aro(0,y,r*.26,.09,0,.12,BL,PD,16);for(let i=0;i<12;i++){const t=i/12*2*PI,X=cos(t),Y=sin(t),p=(q,s)=>[X*q-Y*s,y+Y*q+X*s,.10];c.q([p(r*.3,-.035),p(r,-.035),p(r,.035),p(r*.3,.035)],BL,PD);const u=t+PI/12;c.aro(cos(u)*r*.79,y+sin(u)*r*.79,r*.14,.05,.02,.09,BL,PD,8)}}
// Torrecilla de esquina: dos cuerpos octogonales y aguja
function torrecilla(g,x,z){tronco(g,x,z,0,1.1,1.72,1.72,ZO,PD);tronco(g,x,z,1.1,12.4,1.45,1.45,MU,PD);tronco(g,x,z,12.4,13.0,1.75,1.75,BL,PD);tronco(g,x,z,13.0,19.4,1.18,1.18,MU,PD);tronco(g,x,z,19.4,19.9,1.42,1.42,BL,PD);tronco(g,x,z,19.9,27.6,1.0,.10,ZO,PD);
  oct(g,x,z,1.45,(c,h)=>{for(const a of [-h+.09,h-.09])c.bl(a-.05,a+.05,1.6,11.9,0,.05,BL,PD);for(const y of [1.6,6.9,11.8])c.bl(-h+.05,h-.05,y,y+.1,0,.05,BL,PD)});oct(g,x,z,1.18,(c,h)=>{c.marco(0,13.5,.46,4.9,.12,0,.07,BL,PD);c.bl(-h-.02,-h+.09,13,19.4,0,.06,BL,PD);c.q([[-h,19.9,.12],[h,19.9,.12],[0,21.3,.02],[0,21.3,.02]],BL,PD)});oct(g,x,z,1.0,(c,h)=>{for(const u of [-h,h])barra(c,[u,19.9,.03],[u*.1,27.6,-.80],.07,BL)});
  g.caja(x,27.9,z,.30,.30,.30,BL,PD);g.caja(x,28.5,z,.09,1.2,.09,BL,PD);g.caja(x,28.5,z,.5,.09,.09,BL,PD)}
// Torre: cuerpo octogonal de ventanales calados, aguja de encaje y la Virgen arriba
function torre(g,x,z,y0){const R=4.0,y1=y0+20.5,y2=y1+11,V2=[.05,.055,.065];tronco(g,x,z,y0-3,y1,R,R,MU,PD);tronco(g,x,z,y0,y0+.5,R+.5,R+.5,BL,PD);tronco(g,x,z,y1-.55,y1,R+.45,R+.45,BL,PD);
  oct(g,x,z,R,(c,h)=>{const b=y0+1.3,H=17.6,m=b+7.2;c.bl(-h-.04,-h+.22,y0,y1,0,.22,BL,PD);c.bl(h-.22,h+.04,y0,y1,0,.22,BL,PD);c.vano(0,b,1.95,H,.20,BL,V2,.20);c.bl(-.06,.06,b,b+H-1.2,.03,.13,BL,PD);c.bl(-.97,.97,m,m+.22,.03,.16,BL,PD);
    for(let i=0;i<8;i++)for(const s of [-1,1]){const u=b+i*.9,p=[s*.06,u,.07],q=[s*.95,u+.9,.07];barra(c,p,q,.075,BL);barra(c,[s*.95,u,.07],[s*.06,u+.9,.07],.075,BL)}
    for(const s of [-1,1]){c.marco(s*.50,m+.3,.62,6.6,.09,.02,.11,BL,PD);c.bl(s*.50-.025,s*.50+.025,m+.3,m+6.3,.03,.08,BL,PD);for(let y=m+1.4;y<m+6;y+=1.2)c.bl(s*.50-.31,s*.50+.31,y,y+.06,.03,.08,BL,PD)}c.aro(0,b+H-2.1,.36,.08,.02,.11,BL,PD,12);
    c.q([[-h,y1-.55,.30],[h,y1-.55,.30],[0,y1+1.5,.30],[0,y1+1.5,.30]],BL,PD);c.q([[-h*.55,y1-.2,.32],[h*.55,y1-.2,.32],[0,y1+.9,.32],[0,y1+.9,.32]],V2,PD);pretil(g,c,-h+.05,h-.05,y1,.75);pretil(g,c,-h,h,y0+.5,.7)});
  for(let i=0;i<8;i++){const t=(i+.5)*PI/4;pinaculo(g,x+sin(t)*(R+.2),y1-.1,z+cos(t)*(R+.2),1.05)}
  // aguja: alma oscura y malla blanca
  const R0=3.05,R1=.28;tronco(g,x,z,y1,y2,R0-.14,R1-.1,V2,PD);oct(g,x,z,R0,(c,h)=>{const P=(u,k)=>[u*h*(1-k*(1-R1/R0)),y1+k*11,-k*(R0-R1)*cos(PO)+.02],n=9;barra(c,P(-1,0),P(-1,1),.17,BL);barra(c,P(1,0),P(1,1),.17,BL);for(let i=0;i<n;i++){const a=1-Math.pow(1-i/n,1.25),b=1-Math.pow(1-(i+1)/n,1.25);barra(c,P(-1,a),P(1,a),.13,BL);if(i<n-1){barra(c,P(-1,a),P(1,b),.10,BL);barra(c,P(1,a),P(-1,b),.10,BL)}}});
  tronco(g,x,z,y2,y2+.35,.55,.55,BL,PD);g.cil([x,y2+.35,z],[x,y2+1.75,z],.34,.17,8,BL,PD);g.cil([x,y2+1.70,z],[x,y2+2.05,z],.14,.12,8,BL,PD);for(const s of [-1,1])g.cil([x+s*.14,y2+1.55,z],[x+s*.44,y2+1.15,z+.22],.07,.05,6,BL,PD)}
function templo(){const g=new G(),L=35,A=10,N=4.7,H=9.6,V=16.4,Q=5.5,f=1.6,Y=19,cb=-23;
  g.caja(0,H/2,-L/2,2*A,H,L,MU,PD);g.caja(0,.45,-L/2,2*A+.3,.9,L+.3,ZO,PD);g.caja(0,V/2,-L/2,2*N,V,L-.2,MU,PD);g.caja(0,V+.02,-L/2,2*N-.3,.12,L-.5,TE,PD);g.caja(0,H+.02,-L/2,2*A-.3,.1,L-.3,TE,PD);
  // cuerpo de la torre
  g.caja(0,Y/2,f-3.6,2*Q,Y,7.2,MU,PD);g.caja(0,.45,f-3.6,2*Q+.3,.9,7.5,ZO,PD);const fr=new Gotica(g,[0,0,f],0),na=new Gotica(g,[0,0,0],0);
  portada(fr,0,2.6,6.6);for(const i of [0,1,2])g.caja(0,.05+i*.10,f+1.9-i*.35,19-i*.5,.10+i*.2,1.6,[.50,.50,.48],PD);
  roseton(fr,12.6,2.0);friso(fr,-Q,Q,17.7);fr.bl(-Q,Q,8.6,8.8,0,.14,BL,PD);
  for(const s of [-1,1]){fr.ventana(s*4.15,6.9,1.15,5.0);fr.bl(s*2.95-.13,s*2.95+.13,.9,17.7,0,.16,BL,PD);
    const l=new Gotica(g,[s*Q,0,f-3.6],s*PI/2);friso(l,-3.6,3.6,17.7);pretil(g,l,-3.5,3.5,Y,1.0);l.ventana(0,12.0,1.2,4.2);
    g.caja(s*Q,9.2,f+.02,.9,18.4,.9,MU,PD);g.caja(s*Q,.5,f+.02,1.2,1.0,1.2,ZO,PD);for(const y of [6.2,12.4,18.3])g.caja(s*Q,y,f+.02,1.1,.22,1.1,BL,PD);pinaculo(g,s*Q,18.4,f,1.7);pinaculo(g,s*Q,Y,f-7.1,1.4);
    // portada lateral, galería de arquillos y muro retranqueado
    portada(na,s*7.35,1.75,5.3,3,.24);const a0=s>0?Q:-A,a1=s>0?A:-Q;na.bl(a0,a1,7.9,8.1,0,.2,BL,PD);const n=8,w=(a1-a0)/n;for(let i=0;i<=n;i++)na.bl(a0+w*i-.07,a0+w*i+.07,8.1,9.3,0,.13,BL,PD);na.bl(a0,a1,9.3,9.65,0,.24,BL,PD);
    g.caja(s*7.4,12.4,-2.6,4.4,5.6,3.6,MU,PD);const re=new Gotica(g,[s*7.4,0,-.8],0);re.ventana(0,10.3,1.0,3.7);friso(re,-2.2,2.2,14.5);pretil(g,re,-2.2,2.2,15.2,.8);torrecilla(g,s*(A-.35),.1);
    // costado: ventanas, contrafuertes, friso y pretil
    const c=new Gotica(g,[s*A,0,0],s*PI/2),W=(x0,x1)=>[min(-s*x0,-s*x1),max(-s*x0,-s*x1)];friso(c,...W(-L,-1.6),8.85);pretil(g,c,...W(-L,-1.6),H,1.05);c.bl(...W(-L,-1),1.9,2.1,0,.14,BL,PD);
    for(const b of [-3.9,-8.2,-12.5,-16.6,-30,-33.2])c.ventana(-s*b,3.0,1.75,4.3);for(const b of [-6.05,-10.35,-14.6,-31.6,-34.9]){g.caja(s*(A+.16),H/2,b,.55,H,.8,BL,PD);pinaculo(g,s*(A-.02),H,b,1.15)}
    const u=new Gotica(g,[s*N,0,0],s*PI/2);friso(u,...W(-L,-5.6),15.4);pretil(g,u,...W(-L,-5.6),V,.95);for(const b of [-8.2,-12.5,-16.4,-30,-33])u.ventana(-s*b,11.1,1.2,3.3);for(const b of [-10.35,-14.6,-28.2,-31.6,-34.8])pinaculo(g,s*(N-.05),V,b,1.0);
    // crucero: portada, rosetón y hastial escalonado
    const D=s>0?A+1.4:A+.05,T_=4.6,t=new Gotica(g,[s*D,0,cb],s*PI/2);g.caja(s*D/2,6.8,cb,D,13.6,2*T_,MU,PD);g.caja(s*D/2,.5,cb,D+.3,1.0,2*T_+.3,ZO,PD);t.q([[-T_,13.6,0],[T_,13.6,0],[0,17.6,0],[0,17.6,0]],MU,PD);for(const z of [-1,1]){const p=[[0,13.6,cb+z*T_],[s*D,13.6,cb+z*T_],[s*D,17.6,cb],[0,17.6,cb]];g.cuad(...(z*s>0?p:[p[1],p[0],p[3],p[2]]),TE,PD);
      for(let i=0;i<6;i++){const q=(i+.5)/6,a=z*T_*(1-q);t.bl(a-.42,a+.42,13.6+q*4-.55,13.6+q*4+.75,-.25,.16,BL,PD)}g.caja(s*(D-.1),6.9,cb+z*T_,1.0,13.8,1.0,MU,PD);g.caja(s*(D-.1),9.0,cb+z*T_,1.2,.24,1.2,BL,PD);g.caja(s*(D-.1),13.8,cb+z*T_,1.25,.3,1.25,BL,PD);pinaculo(g,s*(D-.1),13.9,cb+z*T_,1.6);t.bl(z*3.75-.12,z*3.75+.12,1.2,13.2,0,.14,BL,PD)}
    pinaculo(g,s*(D-.15),17.9,cb,1.3);t.bl(-T_,T_,8.0,8.22,0,.16,BL,PD);roseton(t,11.0,1.5);if(s>0)portada(t,0,2.0,5.5)}
  // cimborrio octogonal sobre el crucero
  tronco(g,0,cb,13,22.6,3.9,3.9,MU,PD);tronco(g,0,cb,22.4,22.9,4.2,4.2,BL,PD);oct(g,0,cb,3.9,(c,h)=>{c.ventana(0,17.9,1.15,3.4);c.bl(-h-.03,-h+.16,17,22.4,0,.16,BL,PD);c.bl(h-.16,h+.03,17,22.4,0,.16,BL,PD);pretil(g,c,-h,h,22.9,.8)});for(let i=0;i<8;i++){const t=(i+.5)*PI/4;pinaculo(g,sin(t)*4,22.8,cb+cos(t)*4,1.0)}
  torre(g,0,f-3.9,Y);
  // cipreses del costado de la calle 31
  for(const b of [-4.9,-6.4,-9.2,-11.4,-15.2]){g.cil([A+1.15,.1,b],[A+1.15,1.4,b],.34,.52,8,[.030,.062,.024],0);g.cil([A+1.15,1.4,b],[A+1.15,5.6+sin(b*7)*.5,b],.52,.05,8,[.034,.070,.027],0)}
  return g}
// Convento: dos pisos con ventanas ojivales y pretil almenado
function convento(){const g=new G(),W=31,L=22,H=8.2;g.caja(0,H/2,-L/2,W,H,L,MU,PD);g.caja(0,.4,-L/2,W+.2,.8,L+.2,ZO,PD);g.caja(0,H+.02,-L/2,W-.4,.1,L-.4,TE,PD);
  for(const [o,h,l] of [[[0,0,0],0,W],[[W/2,0,-L/2],PI/2,L],[[-W/2,0,-L/2],-PI/2,L]]){const c=new Gotica(g,o,h),n=Math.round(l/3.1),p=l/n;c.bl(-l/2,l/2,4.05,4.25,0,.16,BL,PD);friso(c,-l/2,l/2,7.45);for(let i=0;i<=n;i++){const a=-l/2+p*i;c.bl(a-.20,a+.20,0,H,0,.20,BL,PD);if(i<n){const m=a+p/2;c.ventana(m,4.95,1.05,2.1);if(h===0&&i===(n>>1)){c.vano(m,.1,1.5,3.1,.24,BL,MA,.2)}else c.ventana(m,1.15,1.05,2.3)}}const q=Math.round(l/1.1);for(let i=0;i<q;i++){const a=-l/2+l*(i+.5)/q;c.bl(a-.32,a+.32,H,H+.62,-.18,.06,BL,PD)}c.bl(-l/2,l/2,H,H+.22,-.2,.08,BL,PD)}return g}
export function iglesias(g){const mon=g.mun.mon,pon=(F,q,a=0,b=0)=>{const [x,z]=F.W(a,b);if(a===0)for(let i=0;i<q.p.length;i+=3)q.p[i]*=F.k;mon.pon(q,x,z,F.h,alt(x,z)+.04)},mu=(F,P,h)=>P.forEach((p,i)=>{const A=F.W(...p),B=F.W(...P[(i+1)%P.length]);muroExtra(...A,...B,alt(...A)+h)});
  pon(IG,templo());mu(IG,[[-11.3,1.6],[-5.9,1.6],[-5.9,2.2],[5.9,2.2],[5.9,1.6],[11.3,1.6],[11.3,-1.4],[10.3,-1.4],[10.3,-18.2],[11.7,-18.2],[11.7,-27.8],[10.3,-27.8],[10.3,-35],[-10.2,-35],[-10.2,-1.4],[-11.3,-1.4]],17);
  pon(CO,convento());mu(CO,[[-15.6,0],[15.6,0],[15.6,-22],[-15.6,-22]],9);
  // murete bajo de la zona verde
  const j=new G();j.caja(0,.22,0,.28,.44,12,[.52,.52,.50],PD);for(const a of [-9,9])pon(IG,j,a,11)}
