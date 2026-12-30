// Iglesia de la Santísima Trinidad (carrera 24 con calle 30) y Casa de la Cultura Ricardo Nieto, a su lado.
// Modeladas a mano mirando la calle como referencia; las huellas salen de los datos abiertos. No se copian imágenes.
import {M,alt,muroExtra} from './datos.js';
import {Cara} from './monumentos.js';
import {G} from './vehiculos.js';
import {marco} from './colegios.js';
const {sin,cos,PI,min,max}=Math;
const LA=1,PD=2,TE=3,VI=4,CR=[.60,.535,.42],CL=[.68,.63,.53],LD=[.43,.262,.158],LO=[.29,.150,.088],LB=[.23,.095,.062],PI_=[.40,.38,.34],MA=[.040,.034,.030],VD=[.02,.024,.03],TJ=[.36,.145,.075],BC=[.68,.665,.62],OS=[.035,.03,.028];
// a hacia el occidente (la torre), b hacia la plaza
const TR=marco(542.3,142.4,-.9973,-.0735),CC=marco(574.5,127.4,-.9903,-.1395);
const caja=(F,a0,a1,b0,b1)=>[...F.W(a0,b0),...F.W(a1,b0),...F.W(a1,b1),...F.W(a0,b1)];
M.reemplazo.push(caja(TR,-14.5,17,-59,5),caja(CC,-32.5,8.5,-49,1.5));
class Ojiva extends Cara{borde(a,b,w,h,n=12){const y=b+max(.1,h-w*.866),m=n/2,P=[[a-w/2,b]];for(let i=0;i<=m;i++){const t=i/m*PI/3;P.push([a+w/2-cos(t)*w,y+sin(t)*w])}for(let i=m-1;i>=0;i--){const t=i/m*PI/3;P.push([a-w/2+cos(t)*w,y+sin(t)*w])}P.push([a+w/2,b]);return P}
  puerta(a,b,w,h){for(let i=2;i>=0;i--)this.marco(a,b,w+i*.44,h+i*.2,.22,0,.12+i*.14,i%2?LO:LD,LA);this.arco(a,b,w,h,.04,CL,PD);const y=b+h*.56;this.bl(a-w/2,a+w/2,b,y,.04,.12,MA,0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)this.bl(a-w/2+w*(i+.18)/4,a-w/2+w*(i+.82)/4,b+(y-b)*(j+.14)/4,b+(y-b)*(j+.86)/4,.12,.15,MA.map(v=>v*1.6),0);this.circ(a,b+h*.72,.30,.07,VD,VI,14);this.aro(a,b+h*.72,.30,.10,.04,.13,LD,LA,14)}}
// Cornisa de ladrillo con dentellones que sigue una pendiente
function dientes(c,a0,b0,a1,b1,k=.42){const n=max(2,Math.round(Math.hypot(a1-a0,b1-b0)/k));for(let i=0;i<n;i++){const t=(i+.5)/n,a=a0+(a1-a0)*t,b=b0+(b1-b0)*t;c.bl(a-k*.27,a+k*.27,b-.34,b,0,.20,LD,LA)}const d=.17;c.q([[a0,b0,.30],[a1,b1,.30],[a1,b1+d,.30],[a0,b0+d,.30]],LD,LA);c.q([[a0,b0+d,.30],[a1,b1+d,.30],[a1,b1+d,-.2],[a0,b0+d,-.2]],TJ,TE);c.q([[a0,b0,0],[a1,b1,0],[a1,b1,.30],[a0,b0,.30]],LO,LA)}
const bis=(c,a0,b0,a1,b1,k)=>a0<a1?dientes(c,a0,b0,a1,b1,k):dientes(c,a1,b1,a0,b0,k);
function templo(){const g=new G(),A=9.2,N=5.3,H=11.6,V=16.4,X=21.4,L=56;
  g.caja(0,H/2,-L/2,2*A,H,L,LD,LA);g.caja(0,V/2,-L/2,2*N,V,L-.1,LD,LA);
  for(const s of [-1,1]){const p=[[s*N,V,-.1],[s*N,V,-L],[0,X-.6,-L],[0,X-.6,-.1]];g.cuad(...(s>0?p:[p[1],p[0],p[3],p[2]]),TJ,TE);const q=[[s*A,H,-.2],[s*A,H,-L],[s*N,H+1.9,-L],[s*N,H+1.9,-.2]];g.cuad(...(s>0?q:[q[1],q[0],q[3],q[2]]),TJ,TE)}
  g.cuad([N,V,-L],[-N,V,-L],[0,X-.6,-L],[0,X-.6,-L],LD,LA);
  // frente crema con hastial de ladrillo
  const f=new Ojiva(g,[0,0,.6],0),n=new Ojiva(g,[0,0,.12],0);g.caja(0,V/2,-.2,2*N,V,1.6,CR,PD);f.q([[-N,V,0],[N,V,0],[0,X,0],[0,X,0]],CR,PD);n.placa(-A,A,0,H,0,CR,PD);
  for(const s of [-1,1]){bis(f,s*N,V,0,X,.5);f.bl(s*N-.45*(s>0)-.0,s*N+.45*(s<0),0,V,0,.16,CL,PD);
    for(let i=0;i<5;i++){const a=s*(.55+i*.95),y=X-1.55-(a*s)*(X-V)/N;f.bl(a-.17,a+.17,y-1.5,y,0,.24,CL,PD);f.bl(a-.30,a+.30,y-.1,y+.12,0,.34,LD,LA);f.arco(a+s*.47,y-1.2,.52,1.1,.03,LO,LA)}
    n.puerta(s*7.25,.75,1.7,5.6);n.q(s>0?[[N,H,0],[A,H,0],[A,H+.1,0],[N,H+1.7,0]]:[[-A,H,0],[-N,H,0],[-N,H+1.7,0],[-A,H+.1,0]],CR,PD);bis(n,s*A,H+.1,s*N,H+1.7,.42);n.bl(s*A-.4*(s>0),s*A+.4*(s<0),0,H,0,.16,CL,PD)}
  f.bl(-N,N,11.0,11.2,0,.12,CL,PD);f.circ(0,13.0,1.45,.04,VD,VI,26);f.aro(0,13.0,1.45,.20,0,.18,CL,PD,26);f.aro(0,13.0,1.75,.34,0,.24,LD,LA,26);for(let i=0;i<8;i++){const t=i*PI/4,p=(r,q)=>[cos(t)*r-sin(t)*q,13+sin(t)*r+cos(t)*q,.09];f.q([p(.35,-.04),p(1.45,-.04),p(1.45,.04),p(.35,.04)],OS,0)}f.aro(0,13.0,.70,.07,.02,.10,OS,0,16);f.aro(0,13.0,.30,.07,.02,.10,OS,0,12);
  // pórtico con columnas pareadas y su propio hastial
  const po=new Cara(g,[0,0,2.5],0);for(const s of [-1,1]){g.caja(s*2.55,4.0,1.4,1.7,6.4,2.2,CR,PD);for(const a of [1.95,2.45,3.0]){g.cil([s*a,1.75,2.75],[s*a,5.9,2.75],.19,.17,10,PI_,PD);g.caja(s*a,6.05,2.75,.46,.36,.46,CL,PD);g.caja(s*a,1.25,2.75,.5,1.0,.5,PI_,PD)}
    po.q(s>0?[[1.7,6.2,.25],[3.5,6.2,.25],[3.5,8.3,.25],[1.2,8.6,.25]]:[[-3.5,6.2,.25],[-1.7,6.2,.25],[-1.2,8.6,.25],[-3.5,8.3,.25]],CR,PD);bis(new Cara(g,[0,0,2.75],0),s*3.55,8.3,0,10.3,.36);const p=[[s*3.6,8.4,3],[s*3.6,8.4,.6],[0,10.4,.6],[0,10.4,3]];g.cuad(...(s>0?p:[p[1],p[0],p[3],p[2]]),TJ,TE);g.caja(s*3.0,7.3,1.6,1.0,2.0,2.1,CR,PD)}
  po.marco(0,1.0,3.3,6.9,.28,-.1,.36,LD,LA);{const B=po.borde(0,1.0,3.3,6.9);for(let i=2;i<B.length-1;i++){const a=B[i-1],b=B[i];po.q([[a[0],a[1],.25],[b[0],b[1],.25],[b[0],max(b[1],10.2-Math.abs(b[0])*.56),.25],[a[0],max(a[1],10.2-Math.abs(a[0])*.56),.25]],CR,PD)}}
  f.puerta(0,.75,2.4,6.0);
  for(let i=0;i<5;i++)g.caja(0,.075+i*.075,3.6-i*.42+(i<4?.4:-.2),19.5-i*.8,.15+i*.15,3.4-i*.2,[.36,.34,.31],PD);
  // costados y crucero de ladrillo
  for(const s of [-1,1]){const c=new Ojiva(g,[s*A,0,0],s*PI/2);for(const b of [-10,-15.5,-21,-42,-48,-53]){c.vano(-s*b,3.6,1.1,4.2,.22,LO,VD,.12);c.bl(-s*b-2.95,-s*b-2.45,0,H-.5,0,.45,LD,LA)}dientes(c,min(0,s*L),H-.1,max(0,s*L),H-.1,.6);
    const D=13.2,T=6.2,z=-31;g.caja(s*D/2,7,z,D,14,2*T,LD,LA);const t=new Ojiva(g,[s*D,0,z],s*PI/2);t.q([[-T,14,0],[T,14,0],[0,18.2,0],[0,18.2,0]],LD,LA);bis(t,-T,14,0,18.2,.5);bis(t,T,14,0,18.2,.5);for(const k of [-1,1]){const p=[[0,14,z+k*T],[s*D,14,z+k*T],[s*D,18.2,z],[0,18.2,z]];g.cuad(...(k*s>0?p:[p[1],p[0],p[3],p[2]]),TJ,TE);t.bl(k*T-.4,k*T+.4,0,14,0,.4,LD,LA);t.vano(k*3.6,7.4,.7,2.6,.16,LO,VD,.1)}t.circ(0,11.4,1.35,.04,VD,VI,24);t.aro(0,11.4,1.35,.30,0,.22,LO,LA,24);t.aro(0,11.4,1.65,.20,0,.12,CL,PD,24);t.puerta(0,.2,1.8,5.0)}
  // torre de ladrillo: cinco cuerpos que se angostan, relojes y cupulín
  const tx=12.75,tz=-3.4,E=[[0,11.2,3.55],[11.2,17,3.2],[17,23.2,2.9],[23.2,28.4,2.6],[28.4,35.2,2.3]];g.caja(tx,2.3,tz,7.3,4.6,7.3,PI_,PD);
  E.forEach(([a,b,r],i)=>{g.caja(tx,(a+b)/2,tz,2*r,b-a,2*r,LD,LA);g.caja(tx,b-.22,tz,2*r+.7,.30,2*r+.7,LO,LA);g.caja(tx,b+.06,tz,2*r+.95,.26,2*r+.95,LD,LA);
    for(let q=0;q<4;q++){const t=q*PI/2,c=new Ojiva(g,[tx+sin(t)*r,0,tz+cos(t)*r],t);if(i===0){c.vano(0,6.2,1.0,3.1,.24,LO,VD,.12);c.bl(-.09,.09,1.6,4.2,.12,.22,PI_,PD);c.bl(-.6,.6,3.3,3.5,.12,.22,PI_,PD)}else if(i===4){c.circ(0,a+4.4,1.12,.10,[.75,.73,.68],PD,24);c.aro(0,a+4.4,1.12,.20,0,.16,LO,LA,24);for(let m=0;m<12;m++){const u=m*PI/6;c.bl(cos(u)*.92-.04,cos(u)*.92+.04,a+4.4+sin(u)*.92-.07,a+4.4+sin(u)*.92+.07,.10,.125,OS,0)}c.bl(-.035,.035,a+4.4,a+5.2,.11,.14,OS,0);c.bl(0,.55,a+4.36,a+4.44,.11,.14,OS,0);for(const k of [-1,1])c.vano(k*.75,a+.6,.62,1.9,.14,LO,VD,.1)}else for(const k of i===3?[-1,0,1]:[-1,1])c.vano(k*(i===3?1.3:1.15),a+1.3,i===3?.7:.85,(b-a)*.52,.17,LO,VD,.1);
      for(const k of [-1,1])c.bl(k*r-.32*(k>0)-.0,k*r+.32*(k<0),a,b-.35,0,.16,LO,LA);for(let y=a+.8;y<b-1;y+=1.35)for(const k of [-1,1])c.bl(k*r*.72-.07,k*r*.72+.07,y,y+.14,0,.03,OS,LA)}});
  g.caja(tx,36.5,tz,3.0,2.4,3.0,LD,LA);for(let q=0;q<4;q++){const t=q*PI/2;new Ojiva(g,[tx+sin(t)*1.5,0,tz+cos(t)*1.5],t).vano(0,35.7,.8,1.6,.16,LO,VD,.1)}g.caja(tx,37.8,tz,3.6,.25,3.6,LO,LA);for(let i=0;i<5;i++){const u=i/5*PI/2,v=(i+1)/5*PI/2;g.cil([tx,37.9+sin(u)*1.5,tz],[tx,37.9+sin(v)*1.5,tz],cos(u)*1.35,max(.05,cos(v)*1.35),12,CL,PD,false)}g.caja(tx,40.1,tz,.10,1.5,.10,OS);g.caja(tx,40.35,tz,.7,.10,.10,OS);
  // cuerpo del oriente con balcón
  g.caja(-11.6,4.6,-7,4.8,9.2,11,CR,PD);const o=new Cara(g,[-11.6,0,-1.5],0);o.bl(-2.4,2.4,4.7,4.95,0,1.0,CL,PD);o.baranda(-2.3,2.3,4.95,.9,.9,CL);for(const a of [-1.2,1.2]){o.vano(a,5.0,.95,2.6,.16,LD,VD,.1);o.bl(a-.5,a+.5,.4,2.8,0,.08,MA,0)}dientes(o,-2.4,9.1,2.4,9.1,.4);
  return g}
function reja(){const g=new G(),C=[.17,.045,.030];// reja de la carrera 24, sobre murete
  g.caja(0,.32,0,.32,.64,34,[.22,.10,.075],PD);for(let i=0;i<=100;i++)g.caja(0,1.45,-17+i*.34,.035,1.7,.035,C);for(const y of [.85,2.05])g.caja(0,y,0,.05,.06,34,C);for(let i=0;i<=8;i++)g.caja(0,1.4,-17+i*4.25,.10,2.1,.10,C);return g}
function cultura(){const g=new G(),W=7.5,D=14.6;
  // esquina: arcos de ladrillo abajo y volumen blanco en voladizo arriba
  g.caja(0,1.75,-D/2-1.7,2*W-.4,3.5,D-3.4,BC,PD);g.caja(0,.06,-D/2,2*W,.12,D,[.30,.16,.11],PD);
  const ar=(o,h,l,n)=>{const c=new Cara(g,o,h),w=l/n,r=w*.38;for(let i=0;i<n;i++){const m=-l/2+w*(i+.5),y=3.25-r;for(const s of [-1,1])c.bl(m+s*(r+w/2)/2-(w/2-r)/2,m+s*(r+w/2)/2+(w/2-r)/2,.1,y,-.55,0,LB,LA);for(let k=0;k<10;k++){const t=k/10*PI,u=(k+1)/10*PI,a=m+cos(t)*r,b=m+cos(u)*r,p=y+sin(t)*r,q=y+sin(u)*r;for(const z of [0,-.55])c.q(z?[[a,p,z],[a,3.6,z],[b,3.6,z],[b,q,z]]:[[b,q,z],[a,p,z],[a,3.6,z],[b,3.6,z]],LB,LA);c.q([[a,p,0],[b,q,0],[b,q,-.55],[a,p,-.55]],LD,LA)}for(const s of [-1,1]){const a=s>0?m+r:m-w/2,b=s>0?m+w/2:m-r;c.placa(a,b,y,3.6,0,LB,LA);c.q([[b,y,-.55],[a,y,-.55],[a,3.6,-.55],[b,3.6,-.55]],LB,LA)}for(let k=0;k<12;k++){const t=k/12*PI,u=(k+1)/12*PI,R=r+.24,p=(q,e)=>[m+cos(q)*e,y+sin(q)*e,.04];c.q([p(t,r),p(t,R),p(u,R),p(u,r)],LO,LA)}}};
  ar([0,0,-.9],0,2*W,5);ar([W-.05,0,-D/2-.3],PI/2,D-1.2,4);
  g.caja(0,3.62,-D/2+.1,2*W+1.6,.16,D+1.6,[.27,.05,.035],PD);g.caja(-.2,6.3,-D/2+.1,2*W+1.0,5.2,D+1.0,BC,PD);g.caja(-.2,8.95,-D/2+.1,2*W+.7,.12,D+.7,TJ,TE);
  const n=new Cara(g,[-.2,0,.6],0),p=new Cara(g,[W+.3,0,-D/2+.1],PI/2);n.bl(4.0,W+.5,5.4,8.3,0,.05,LB,LA);n.bl(4.5,W+.1,5.7,8.0,.05,.09,VD,VI);p.bl(D/2-3.0,D/2+.5,5.4,8.3,0,.05,LB,LA);p.bl(D/2-2.6,D/2+.1,5.7,8.0,.05,.09,VD,VI);for(const a of [5.6,6.7])n.bl(a-.04,a+.04,5.7,8.0,.09,.14,OS,0);
  g.cuad([4.1,8.2,1.5],[W+1.2,8.2,1.5],[W+.3,9.2,.4],[4.1,9.2,.4],TJ,TE);g.cuad([W+1.2,8.2,1.5],[W+1.2,8.2,-3.4],[W+.3,9.2,-3.4],[W+.3,9.2,.4],TJ,TE);
  for(const a of [2.4,.6]){n.circ(a,7.0,.30,.03,VD,VI,16);n.aro(a,7.0,.30,.08,0,.05,PI_,PD,16)}n.bl(-3.6,-1.7,5.0,7.4,0,.10,[.05,.17,.20],PD);for(let i=0;i<5;i++)n.bl(-7.2+i*.6,-6.95+i*.6,5.0,6.6,0,.02,VD,VI);
  // patio: tres alas de dos pisos con banda de ladrillo y techo de teja
  const ala=(a0,a1,b0,b1)=>{const x=(a0+a1)/2,z=(b0+b1)/2,w=a1-a0,l=b1-b0,H=7.0;g.caja(x,H/2,z,w,H,l,BC,PD);g.caja(x,.35,z,w+.12,.7,l+.12,[.50,.48,.44],PD);g.caja(x,3.75,z,w+.5,1.0,l+.5,LB,LA);g.caja(x,3.22,z,w+.62,.10,l+.62,[.27,.05,.035],PD);g.caja(x,H+.02,z,w+.7,.16,l+.7,LB,LA);const e=.9,h=1.9,lx=w>l,A0=a0-e,A1=a1+e,B0=b0-e,B1=b1+e,y=H+.1;if(lx){g.cuad([A0,y,B1],[A1,y,B1],[A1,y+h,z],[A0,y+h,z],TJ,TE);g.cuad([A1,y,B0],[A0,y,B0],[A0,y+h,z],[A1,y+h,z],TJ,TE);for(const [X,s] of [[a0,-1],[a1,1]])g.tri(...(s>0?[[X,H,b1],[X,H,b0],[X,y+h-.2,z]]:[[X,H,b0],[X,H,b1],[X,y+h-.2,z]]),BC,PD)}else{g.cuad([A1,y,B1],[A1,y,B0],[x,y+h,B0],[x,y+h,B1],TJ,TE);g.cuad([A0,y,B0],[A0,y,B1],[x,y+h,B1],[x,y+h,B0],TJ,TE);for(const [Z,s] of [[b0,-1],[b1,1]])g.tri(...(s>0?[[a0,H,Z],[a1,H,Z],[x,y+h-.2,Z]]:[[a1,H,Z],[a0,H,Z],[x,y+h-.2,Z]]),BC,PD)}
    for(const [o,t,L] of [[[x,0,b1],0,w],[[x,0,b0],PI,w],[[a1,0,z],PI/2,l],[[a0,0,z],-PI/2,l]]){const c=new Cara(g,o,t),k=max(1,Math.round(L/2.05)),q=L/k;for(let i=0;i<k;i++){const m=-L/2+q*(i+.5);for(const y of [1.5,4.65]){c.bl(m-.48,m+.48,y,y+1.5,0,.03,OS,0);for(let j=1;j<7;j++)c.bl(m-.44,m+.44,y+j*.215-.03,y+j*.215+.03,.03,.055,[.10,.075,.055],0);c.bl(m-.56,m+.56,y-.14,y,0,.12,LB,LA)}}}};
  ala(-31.2,-7.4,-14.2,-3.4);ala(-31.2,-24.8,-47,-14.3);ala(-24.7,-4,-47,-41.8);
  return g}
export function trinidad(g){const mon=g.mun.mon,pon=(F,q,a=0,b=0)=>{const [x,z]=F.W(a,b);mon.pon(q,x,z,F.h,alt(x,z)+.04)},mu=(F,P,h)=>P.forEach((p,i)=>{const A=F.W(...p),B=F.W(...P[(i+1)%P.length]);muroExtra(...A,...B,alt(...A)+h)});
  pon(TR,templo());mu(TR,[[-14,-1.5],[-9.3,-1.5],[-9.3,.7],[-3.5,.7],[-3.5,2.9],[3.5,2.9],[3.5,.7],[9,.7],[9,.3],[16.4,.3],[16.4,-7.1],[9.4,-7.1],[9.4,-24.6],[13.4,-24.6],[13.4,-37.4],[9.4,-37.4],[9.4,-56],[-9.4,-56],[-9.4,-37.4],[-13.4,-37.4],[-13.4,-24.6],[-9.4,-24.6],[-9.4,-12.5],[-14,-12.5]],18);
  pon(TR,reja(),17,-27);mu(TR,[[16.8,-10],[17.2,-10],[17.2,-44],[16.8,-44]],2.4);
  pon(CC,cultura());mu(CC,[[-7.3,-3.4],[7.3,-3.4],[7.3,-14.6],[-7.3,-14.6]],8);mu(CC,[[-31.3,-3.3],[-7.3,-3.3],[-7.3,-14.3],[-24.7,-14.3],[-24.7,-41.7],[-4,-41.7],[-4,-47.1],[-31.3,-47.1]],8)}
