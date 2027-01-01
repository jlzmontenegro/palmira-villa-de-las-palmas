// Universidad Santiago de Cali, UNAD, Metro, Súper Marden, La Estrella y Parque del Azúcar, modelados a mano mirando fotos con fecha:
// Santiago de Cali 2023, 2024 y 2025; UNAD 2022 y 2026; Metro 2020 (otras caras 2017 y 2018); Súper Marden 2022; La Estrella 2024.
// Parque del Azúcar: fotos de 2017 y 2018 confirmadas con el satélite reciente. Lo que no sale en esas fotos es aproximado. Nombres en letra corriente, sin logos de marca.
import {M,alt,muroExtra,enCalzada} from './datos.js';
import {Cara} from './monumentos.js';
import {G} from './vehiculos.js';
import {prisma,ancha} from './llanogrande.js';
import {PI,hypot,round,max,min,abs,cos,sin,LA,PD,TE,VI,LU,BL,HU,CO,GR,VD,MT,lee,mueve,area,caras,losa,pone,dado} from './emblemas2.js';
const LD=[.47,.19,.09],BQ=[.56,.56,.54],BG=[.30,.30,.30],AM=[.78,.47,.05],NJ=[.74,.22,.03],AU=[.012,.065,.40],AC=[.02,.10,.42],PJ=[.36,.27,.17],PI_=[.19,.145,.11],MD=[.17,.085,.04],RJ=[.55,.03,.03];
const US=lee('124,-882 186,-872 183.5,-826.5 117,-837.5'),UC=lee('132,-929 165,-922.5 162,-899.5 128.5,-905');
const NA=lee('335.6,-1049.4 360.4,-1045.6 357.6,-1029.2 332.8,-1033.8'),NB=lee('332.8,-1033.8 357.6,-1029.2 358.8,-1025 332.1,-1030.1'),NC=lee('359.4,-1037.1 369,-1035.5 366.8,-1018.3 358.1,-1019.4');
const ME=lee('449.1,-1326.8 435.1,-1243.2 398.1,-1249 401.3,-1267.7 383.9,-1270.4 396.9,-1347.8 448.1,-1339.3 451.2,-1327.1'),MB=lee('449.6,-1348 473.5,-1344.5 469.8,-1323.8 449.1,-1326.8');
const SH=lee('-139,-1849 -87,-1847 -99,-1771 -146,-1778'),SE=lee('-95.5,-1767 -106.5,-1673 -119,-1675 -108,-1769'),SW=lee('-150,-1770 -137,-1768 -142,-1722 -154,-1724');
const ST=lee('412.7,-29.7 410.9,-15.8 398.9,-17.6 401.9,-38.1 406.1,-37.3 405.6,-34.1 409,-33.5 408.6,-30.3');
const PZ=lee('-135,-1767 -110,-1764 -120,-1676 -131,-1678'),PQ=lee('-94,-1768 -88,-1767 -99,-1672 -104,-1672'),CP=[-856,-1355],KI=[-860,-1316],TO=[-793,-1371];
const disco=(x,z,r,n=14)=>Array.from({length:n},(_,i)=>[x+cos(i/n*2*PI)*r,z+sin(i/n*2*PI)*r]);
const dentro=(P,x,z)=>{let d=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])d=!d;return d};
export function sitioEmblemas5(M){const S=[US,UC,NA,NB,NC,ME,MB,SH,SE,SW,ST];M.reemplazo.push(...S.map(P=>ancha(P,.6).flat()));
  // piscinas que el catastro tomó por edificios
  M.reemplazo.push([-846,-1339,-748,-1339,-748,-1295,-808,-1295,-846,-1302],[-800,-1356,-748,-1356,-748,-1339,-800,-1339],disco(...CP,18).flat(),disco(...KI,17).flat(),[-801,-1381,-784,-1381,-748,-1362,-748,-1344,-770,-1352,-801,-1366]);
  const Z=(k,P)=>{const p=P.flat();M.zonas.push({k,n:'',p,dep:'',x:P.reduce((a,q)=>a+q[0],0)/P.length,z:P.reduce((a,q)=>a+q[1],0)/P.length})};Z('plaza',PZ);Z('parqueadero',PQ);
  // ahí no hay caña: el supermercado y su plazoleta
  for(let j=0;j<M.mz;j++){const z=M.box.z0+(j+.5)*M.m;if(z<-1868||z>-1652)continue;for(let i=0;i<M.mx;i++){const x=M.box.x0+(i+.5)*M.m;if(x>-166&&x<-72&&M.suelo[j*M.mx+i]===1)M.suelo[j*M.mx+i]=2}}
  const Q=[...S,PZ,disco(...CP,16),disco(...KI,15)].map(P=>ancha(P,1.2));M.arboles=M.arboles.filter(t=>!Q.some(P=>dentro(P,t.x,t.z)));
  for(const [x,z,s] of [[131,-886.5,.8],[142,-884.5,.8],[165,-881,.8],[176,-879,.8],[-131,-1771,.9],[-113,-1767,.9],[382.6,-1302,.8],[380.9,-1291,.8],[-834,-1337,1],[-808,-1304,1],[-772,-1292,1],[-842,-1330,1]])M.arboles.push({x,z,t:1,s});
  for(const l of M.lugares)if(S.some(P=>dentro(ancha(P,3),l.x,l.z)))l.fu=1}
const torre=(c,a0,a1,b0,b1,c0,c1,col,k)=>{c.bl(a0,a1,b0,b1,c0,c1,col,k);c.q([[a1,b0,c0],[a0,b0,c0],[a0,b1,c0],[a1,b1,c0]],col,k)};
const doble=(g,P,col,k=0)=>{g.cuad(...P,col,k);g.cuad(...[...P].reverse(),col,k)};
const reja=(c,a0,a1,b0,b1,d,col=MT,p=.18)=>{for(let u=a0;u<=a1+.001;u+=p)c.bl(u-.013,u+.013,b0,b1,d-.013,d+.013,col,0);for(const y of [b0+.1,b1-.14])c.bl(a0,a1,y,y+.05,d-.02,d+.02,col,0)};
// Ventana corrida con marco y divisiones
const corrida=(c,a0,a1,b0,b1,n,col=MT,f=VD)=>{c.placa(a0,a1,b0,b1,.03,f,VI);for(let i=0;i<=n;i++){const u=a0+(a1-a0)*i/n;c.bl(u-.03,u+.03,b0,b1,.03,.09,col,0)}c.bl(a0-.06,a1+.06,b0-.08,b0,0,.14,CO,0);c.bl(a0,a1,b1-.03,b1+.03,.03,.1,col,0)};
// Universidad Santiago de Cali: cinco pisos de ladrillo con ventanas corridas, balcones blancos y remate de vidrio azul
function santiago(ox,oz){const g=new G(),P=mueve(US,ox,oz),PS=[4.3,7.5,10.7];prisma(g,P,-1,17,LD,LA,HU);
  caras(g,P,(c,L,i)=>{const a=L/2,n=round(L/10.5),w=L/n;c.bl(-a,a,16.7,17.25,-.1,.14,LD,LA);
    for(let j=0;j<=n;j++){const u=max(-a+.45,min(a-.45,-a+w*j));c.bl(u-.45,u+.45,-.8,17.1,0,.34,LD,LA)}
    for(let j=0;j<n;j++){const u=-a+w*(j+.5),h=w/2-.75,bal=i===3&&(j===0||j===n-1)||i===1&&j%2===1;c.placa(u-h,u+h,14.2,16.4,.05,AC,VI);for(let k=0;k<=3;k++)c.bl(u-h+2*h*k/3-.04,u-h+2*h*k/3+.04,14.2,16.4,.05,.12,HU,0);
      for(const y of PS)if(bal){c.placa(u-h,u+h,y-.1,y+2.6,.03,BL,0);c.bl(u-h,u+h,y-.35,y-.05,0,1,BL,0);c.bl(u-h,u+h,y-.05,y+.75,.82,1,LD,LA);c.q([[u+h,y-.05,.82],[u-h,y-.05,.82],[u-h,y+.75,.82],[u+h,y+.75,.82]],LD,LA);for(const s of [-1,1])corrida(c,u+s*h*.5-h*.36,u+s*h*.5+h*.36,y+.7,y+2.3,3);c.bl(u-.13,u+.13,y-.05,y+2.5,.03,.1,AC,0)}else corrida(c,u-h,u+h,y+.75,y+2.35,i===0?6:5);
      if(i===0){if(abs(j-(n-1)/2)<1.1){c.placa(u-h,u+h,0,3,.03,[.05,.045,.04],0);for(const s of [-1,0,1])c.bl(u+s*h-.22,u+s*h+.22,0,3.1,0,.3,LD,LA);reja(c,u-h,u-.3,0,2.4,.16)}else corrida(c,u-h,u+h,1.1,2.9,5)}
      else if(i===2){corrida(c,u-h,u+h,1.5,3,8);for(let q=u-h;q<u+h;q+=.35)c.bl(q-.02,q+.02,1.5,3,.12,.16,MT,0)}else corrida(c,u-h,u+h,1,2.9,5)}
    // bajante metálica de la esquina
    if(i===2)c.bl(-a-.1,-a+.35,0,17.3,-.1,.5,GR,0)});return g}
function coliseoUSC(ox,oz){const g=new G(),P=mueve(UC,ox,oz);prisma(g,P,-1,6.6,LD,LA,null);
  caras(g,P,(c,L,i)=>{const a=L/2,n=round(L/3.5);c.bl(-a,a,6.3,6.9,-.2,.18,BL,0);c.bl(-a,a,3.7,3.95,0,.12,BL,0);for(let j=0;j<=n;j++){const u=max(-a+.15,min(a-.15,-a+L*j/n));c.bl(u-.17,u+.17,-.5,6.5,0,.16,BL,0)}for(let j=0;j<n;j++){const u=-a+L*(j+.5)/n;for(let k=0;k<6;k++)for(let y=5.2;y<6.1;y+=.3)c.placa(u-1.2+k*.4,u-1+k*.4,y,y+.17,.03,[.10,.06,.04],0)}});
  // bóveda azul con frontones abiertos de cercha
  const [A,B,C,D]=ancha(P,1),m=12,q=(a,b,t,e)=>[a[0]+(b[0]-a[0])*t,6.9+e+sin(t*PI)*4.3,a[1]+(b[1]-a[1])*t];for(let k=0;k<m;k++){const t=k/m,u=(k+1)/m;doble(g,[q(A,D,t,0),q(B,C,t,0),q(B,C,u,0),q(A,D,u,0)],AC);for(const [a,b] of [[A,D],[B,C]]){const p=q(a,b,t,0),r=q(a,b,u,0),o=[p[0],9.1,p[2]],s=[r[0],9.1,r[2]];if(p[1]>9.1||r[1]>9.1)doble(g,[[p[0],min(9.1,p[1]),p[2]],[r[0],min(9.1,r[1]),r[2]],r,p],[.015,.07,.30]);else{void o;void s}g.cil([p[0],7,p[2]],r,.05,.05,4,BL,0,false)}}return g}
// UNAD: caja azul con dos balcones amarillos, ventana redonda y portal blanco
function unad(ox,oz){const g=new G(),A=mueve(NA,ox,oz),B=mueve(NB,ox,oz),C=mueve(NC,ox,oz),VT=[.035,.035,.04];prisma(g,A,-1,7.8,AU,0,HU);prisma(g,B,-1,4.1,AU,0,HU);prisma(g,C,-1,3.6,AU,0,HU);
  const v=(c,a0,a1,b0,b1,r=1)=>{c.placa(a0,a1,b0,b1,.03,VD,VI);if(r)for(let u=a0+.14;u<a1;u+=.16)c.bl(u-.012,u+.012,b0,b1,.05,.08,MT,0)};
  caras(g,A,(c,L,i)=>{const a=L/2;c.bl(-a,a,7.7,7.95,-.2,.08,AU,0);if(i!==3)return;
    for(const [a0,a1,b0,b1,w] of [[-7.2,-2.6,3.7,6.5,4.95],[-.15,4.35,3.25,6.35,5.05]]){torre(c,a0,a1,b0,b0+.35,0,.75,AM,0);torre(c,a0,a1,b1-.22,b1,0,.75,AM,0);for(const u of [a0,a1-.22])torre(c,u,u+.22,b0,b1,0,.75,AM,0);c.bl(a0+.2,a1-.2,b0+.3,w,0,.66,a0<-1?AM:[.008,.03,.20],0);corrida(c,a0+.25,a1-.25,w+.06,b1-.26,5)}
    c.circ(-1.35,5.3,.62,.04,VT,VI);c.aro(-1.35,5.3,.62,.07,0,.09,[.008,.03,.2],0);
    c.bl(-.15,4.35,0,3.25,0,.3,BL,0);c.placa(.75,3.55,0,2.15,.32,VT,0);reja(c,.75,3.55,0,2.15,.36,MT,.16);c.bl(.1,4.2,2.28,3.1,.3,.36,BL,0);c.placa(.1,1.2,2.28,2.6,.37,AM,0);c.placa(3.5,4.2,2.28,2.5,.37,AC,0);
    v(c,-7.3,-3.2,1.95,2.45);v(c,-2.3,-.9,1.05,2.45);v(c,5.15,6.05,4,5.7,0);for(const [x,y] of [[6.75,5.5],[6.8,4.15],[5.5,2.05],[5.5,.6],[7.15,.6]])v(c,x-.24,x+.24,y-.2,y+.2)});
  caras(g,B,(c,L,i)=>{if(i===3)for(const [x,y] of [[-.9,2.05],[.5,2.05],[.7,.6]])v(c,x-.24,x+.24,y-.2,y+.2)});return g}
// Metro: galpón de bloque claro con remate amarillo; al norte la plazoleta de comidas sobre la entrada del parqueadero
function metro(ox,oz){const g=new G(),P=mueve(ME,ox,oz),B=mueve(MB,ox,oz);prisma(g,P,-1,8.6,BQ,PD,GR);prisma(g,P,8.6,10.2,AM,0,GR);prisma(g,B,-1,5.4,BQ,PD,GR);
  caras(g,P,(c,L,i)=>{const a=L/2;c.bl(-a,a,8,8.6,0,.1,[.30,.30,.29],0);for(let u=-a+.2;u<a;u+=.5)c.bl(u-.05,u+.05,8,8.6,.1,.17,BL,0);c.bl(-a,a,-.6,.25,0,.07,CO,0);
    if(i===4){
      // norte: portones de malla, franja de bienvenida y vitral del segundo piso
      c.placa(-a+.3,-21,.05,3.2,.04,[.03,.03,.033],0);for(let u=-a+.3;u<-21;u+=3)reja(c,u,min(-21.1,u+2.8),0,2.7,.16,HU,.35);c.bl(-a,-20.6,3.2,4.3,0,.5,NJ,0);corrida(c,-a+.3,-21,4.4,7.9,9,HU);c.bl(-a+.3,-21,6.1,6.2,.03,.12,HU,0);for(const u of [-a+.25,-30,-20.8])c.bl(u-.25,u+.25,-.5,8,0,.4,CO,PD);
      for(const u of [-18,-13.5,-9]){c.placa(u-1.1,u+1.1,6,6.8,.04,VD,0);for(let y=6;y<6.8;y+=.16)c.bl(u-1.1,u+1.1,y,y+.06,.05,.12,BL,0)}c.bl(-19.6,-17.9,1.6,3.4,0,.08,BL,0);
      for(const u of [-6,5.1])torre(c,u,u+.9,0,4.5,0,1.1,AM,0);torre(c,-6,6,3.5,4.5,0,1.1,AM,0);c.bl(-5.1,5.1,2.7,3.5,0,1,NJ,0);corrida(c,-5,5,.05,2.7,8,GR);for(const u of [-6.8,6.8])g.cil(c.p(u,-.2,1.8),c.p(u,.5,1.8),.7,.8,12,HU,0);
      c.placa(10,25,3.6,7.8,.03,[.05,.05,.05],0);for(let y=3.7;y<7.8;y+=.68)c.bl(10,25,y,y+.2,0,.55,CO,PD);for(const u of [10,17.5,25])c.bl(u-.2,u+.2,0,8,0,.45,CO,PD);for(const u of [12,15,20])c.bl(u-.6,u+.6,1.3,3,0,.07,[.66,.20,.07],0);
      c.bl(27.2,34.8,4.3,8.3,0,.28,AM,0)}
    else if(L>30){const n=round(L/9),w=L/n;for(let j=0;j<n;j++){const u=-a+w*(j+.5);c.bl(u-w/2-.2,u-w/2+.2,-.5,8,0,.3,CO,PD);if(j<n*.6){c.placa(u-w/2+.2,u+w/2-.2,3.5,7.8,.03,BG,PD);c.placa(u-w/2+.2,u+w/2-.2,.1,3.1,.03,[.045,.045,.045],0);reja(c,u-w/2+.3,u+w/2-.3,0,2.9,.12,HU,.45)}}}});return g}
// Súper Marden: supermercado, galería de ladrillo de dos pisos, locales de un piso, cubierta de la plazoleta y pórtico de la entrada
function marden(ox,oz){const g=new G(),H=mueve(SH,ox,oz),E=mueve(SE,ox,oz),W=mueve(SW,ox,oz),r=dado(47);prisma(g,H,-1,7,LD,LA,null);prisma(g,E,-1,6.4,LD,LA,GR);prisma(g,W,-1,3.8,BL,0,GR);
  const F=ancha(H,.4),m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],v=(p,y)=>[p[0],y,p[1]],R=m(F[0],F[1]),S=m(F[2],F[3]);losa(g,[v(F[0],6.9),v(R,9.4),v(S,9.4),v(F[3],6.9)],.16,GR,0,HU);losa(g,[v(F[1],6.9),v(R,9.4),v(S,9.4),v(F[2],6.9)],.16,HU,0,HU);for(const [a,b,c] of [[H[0],H[1],R],[H[2],H[3],S]]){const T=[v(a,6.9),v(b,6.9),v(c,9.3)];g.tri(...T,BL,0);g.tri(T[0],T[2],T[1],BL,0)}
  // paneles solares sobre el agua occidental
  {const p=(s,t)=>{const a=[F[0][0]+(F[3][0]-F[0][0])*s,F[0][1]+(F[3][1]-F[0][1])*s],b=[R[0]+(S[0]-R[0])*s,R[1]+(S[1]-R[1])*s];return [a[0]+(b[0]-a[0])*t,7.02+2.5*t,a[1]+(b[1]-a[1])*t]};for(let k=0;k<6;k++)doble(g,[p(.14+k*.14,.12),p(.265+k*.14,.12),p(.265+k*.14,.8),p(.14+k*.14,.8)],[.012,.02,.06],VI)}
  caras(g,H,(c,L,i)=>{const a=L/2;if(i===2){c.bl(-15,11,-.5,7.6,0,.5,BL,0);c.q([[-15,7.6,.5],[11,7.6,.5],[-2,9.9,.5],[-2,9.9,.5]],BL,0);c.bl(-13,9.5,6.1,8,.5,.72,[.05,.07,.30],0);c.placa(-2,9.5,6.1,8,.74,RJ,0);corrida(new Cara(g,c.p(0,0,.5),Math.atan2(c.nx,c.nz)),-6.5,5,4,5.7,7,HU,[.16,.22,.26]);c.placa(-9,7,0,3,.54,[.06,.055,.05],0);c.bl(-10,8,3,3.3,.4,2.4,CO,0);for(const u of [-11.5,8.2])for(let y=4;y<5.7;y+=.2)c.bl(u-1.3,u+1.3,y,y+.08,.5,.58,MT,0)}else for(let u=-a+3;u<a-2;u+=6)c.bl(u-.25,u+.25,-.5,6.8,0,.25,LD,LA)});
  caras(g,E,(c,L,i)=>{const a=L/2;c.bl(-a-.1,a+.1,5.8,6.5,-.2,.5,BG,PD);if(L<20)return;const n=round(L/5.9),w=L/n;for(let j=0;j<n;j++){const u=-a+w*(j+.5),h=w/2-.5,k=r();c.bl(u-w/2-.3,u-w/2+.3,-.6,5.8,0,.3,LD,LA);
      if(k<.28){c.bl(u-h,u+h,-.5,5.7,0,.14,BL,0);corrida(c,u-h+.4,u+h-.4,4.1,5.5,3)}else{corrida(c,u-h,u+h,3.7,5.5,3);c.bl(u-h,u+h,2.75,3.55,0,.12,k<.5?RJ:k<.66?[.60,.40,.03]:k<.83?LD:BL,0)}
      if(r()<.55){c.placa(u-h,u+h,.1,2.6,.04,VD,VI);for(const q of [-h,0,h])c.bl(u+q-.03,u+q+.03,.1,2.6,.04,.1,HU,0)}else{c.placa(u-h,u+h,.05,2.6,.04,HU,0);for(let y=.2;y<2.6;y+=.2)c.bl(u-h,u+h,y,y+.04,.04,.07,GR,0)}
      if(k>.28&&k<.5)losa(g,[c.p(u-h,3.9,1.2),c.p(u+h,3.9,1.2),c.p(u+h,4.3,.05),c.p(u-h,4.3,.05)],.06,RJ,0)}});
  caras(g,W,(c,L)=>{const a=L/2,n=round(L/5),w=L/n;c.bl(-a-.3,a+.3,3.6,3.95,-.2,.7,GR,0);for(let j=0;j<n;j++){const u=-a+w*(j+.5);c.placa(u-w/2+.5,u+w/2-.5,.05,2.6,.04,VD,VI);c.bl(u-w/2+.3,u+w/2-.3,2.7,3.4,0,.1,[[.05,.20,.34],BL,RJ][j%3],0)}});
  // cubierta metálica de la plazoleta sobre postes altos
  const X=-123-ox,Z=-1716-oz;for(const s of [-1,1])for(const t of [-1,0,1])g.cil([X+s*5,-.3,Z+t*9],[X+s*5,7,Z+t*9],.16,.16,8,BL,0);losa(g,[[X-7.5,7.6,Z-12],[X+7.5,6.9,Z-12],[X+7.5,6.9,Z+12],[X-7.5,7.6,Z+12]],.14,HU,0,GR);for(let t=-12;t<=12;t+=4){g.cil([X-7,7.3,Z+t],[X+7,6.7,Z+t],.06,.06,5,BL,0,false);for(let u=-6;u<6;u+=2)g.cil([X+u,7.25,Z+t],[X+u+1,6.6,Z+t],.03,.03,4,BL,0,false)}
  for(let i=0;i<10;i++){const x=X-3.4+(i%2)*6.4,z=Z-8+(i>>1)*4;g.cil([x,0,z],[x,.72,z],.05,.05,6,MT,0);g.cil([x,.72,z],[x,.76,z],.5,.5,12,HU,0);for(let k=0;k<4;k++)g.caja(x+cos(k*PI/2)*.85,.24,z+sin(k*PI/2)*.85,.4,.48,.4,[.45,.05,.04],0)}return g}
// Pórtico de la entrada: dos machones de ladrillo y faja naranja, amarilla y azul
function portico(){const g=new G(),c=new Cara(g,[0,0,0],0);for(const u of [-4.6,4.6])for(const d of [-.6,-9])torre(c,u-.55,u+.55,-.6,5,d-.55,d+.55,LD,LA);
  for(const [y0,y1,col] of [[4.9,5.35,AC],[5.35,5.95,[.74,.50,.05]],[5.95,7.5,NJ]])for(const [a0,a1,d0,d1] of [[-7,7,.1,.4],[-7,7,-10.4,-10.1],[-7,-6.7,-10.4,.4],[6.7,7,-10.4,.4]])torre(c,a0,a1,y0,y1,d0,d1,col,0);losa(g,[[-7,6.1,-10.4],[7,6.1,-10.4],[7,6.1,.4],[-7,6.1,.4]],.1,HU,0,GR);
  for(let d=-9.5;d<0;d+=1.9){c.bl(-6.7,6.7,5,5.08,d-.04,d+.04,BL,0);for(let u=-6.4;u<6;u+=1.2)g.cil([u,5.05,d],[u+.6,5.9,d],.025,.025,4,BL,0,false)}return g}
// La Estrella: machones de piedra, aviso blanco perforado con estrella y dos pisos de vidrio
function estrella(ox,oz){const g=new G(),P=mueve(ST,ox,oz),PE=[.42,.33,.25],r=dado(25);prisma(g,P,-1,6.6,[.30,.27,.25],0,HU);
  caras(g,P,(c,L,i)=>{if(i!==1)return;const V=[.05,.10,.14],pie=(a0,a1,b0,b1,d)=>{c.bl(a0,a1,b0,b1,0,d,PI_,PD);for(let y=b0;y<b1-.1;y+=.45)for(let u=a0;u<a1-.05;u+=.42){const k=.75+r()*.7;c.placa(u,min(a1,u+.41),y,min(b1,y+.44),d+.012,[PE[0]*k*.5,PE[1]*k*.5,PE[2]*k*.5],0)}};
    pie(-6.05,6.05,3,3.5,.3);pie(-6.05,6.05,6,6.65,.3);for(const [a,b] of [[-6.05,-5.45],[-2.9,-2.05],[.55,1.35],[5.45,6.05]])pie(a,b,-.4,6.6,.36);for(const [a,b] of [[-5.45,-2.9],[1.35,5.45]])for(let y=5.55;y<6;y+=.14)c.bl(a,b,y,y+.07,0,.16,MT,0);
    corrida(c,-5.45,-2.9,3.55,5.5,3,HU,V);c.bl(-5.45,-2.9,2.45,3,0,.25,GR,0);corrida(c,-5.45,-2.9,.05,2.4,3,HU);c.placa(-2.05,.55,.02,3,.02,[.10,.095,.085],0);for(const u of [-1.9,-.9,.1])c.bl(u,u+.35,.05,2.3,.03,.06,[.30,.28,.25],0);c.placa(-1.2,-.3,2.55,2.65,.05,[1,.95,.85],LU);
    // aviso del centro
    torre(c,-2.75,1.55,3.25,4.6,.3,1.15,[.015,.05,.38],0);torre(c,-2.75,1.55,4.6,7.3,.3,1.15,BL,0);for(const [a0,a1,y0,y1] of [[-2.75,1.55,3.25,3.33],[-2.75,1.55,7.22,7.3],[-2.75,-2.67,3.25,7.3],[1.47,1.55,3.25,7.3]])c.bl(a0,a1,y0,y1,1.15,1.2,BL,0);
    for(let y=4.75;y<7.15;y+=.17)for(let u=-2.6;u<1.4;u+=.17){const d=hypot(u+.6,y-5.95);if(d>1.15&&r()<.75-.18*(d-1.15))c.placa(u,u+.06,y,y+.06,1.16,[.12,.12,.13],0)}
    for(let k=0;k<5;k++){const t=PI/2+k*2*PI/5,o=[-1.3,5.95],p=(a,q)=>[o[0]+cos(a)*q,o[1]+sin(a)*q,1.19];for(const s of [-1,1]){const A=p(t,.95),B=p(t+s*PI/5,.36),C=[...o,1.19],col=k%2||s>0?[.03,.10,.45]:RJ;g.tri(...[C,A,B].map(q=>c.p(...q)),col,0);g.tri(...[C,B,A].map(q=>c.p(...q)),col,0)}}
    // local de la derecha y pendón
    c.bl(1.35,5.45,2.5,3.05,0,.3,[.50,.49,.47],0);c.bl(1.35,5.45,-.4,.55,0,.22,PE,PD);corrida(c,1.35,5.45,.6,2.45,4,HU,[.16,.15,.14]);for(let y=.75;y<2.3;y+=.36)for(let u=1.5;u<3.3;u+=.14)c.placa(u,u+.1,y,y+.22,.06,[[.55,.53,.50],[.10,.20,.40],[.50,.12,.18],[.15,.15,.16]][r()*4|0],0);c.placa(3.5,5.3,.7,2.3,.07,[.62,.28,.36],0);
    c.bl(1.4,5.4,3.75,5.45,0,.3,[.22,.55,.70],0);c.placa(1.5,2.5,3.85,5.35,.31,[.55,.72,.78],0);c.placa(4.3,5.3,3.85,5.35,.31,[.55,.72,.78],0);
    for(const [a,b] of [[-5.6,-3.5],[1.7,4.2]]){torre(c,a,b,0,.55,1.25,1.75,GR,0);for(let u=a+.2;u<b-.1;u+=.28)g.caja(...c.p(u,.68,1.5),.34,.34,.42,[.05,.16+r()*.07,.03],0)}});return g}
// Parque del Azúcar: carpa blanca, quiosco de teja, torre con rodaderos, casetas de paja y asoleadoras
function azucar(y0,f){const g=new G(),r=dado(73),[ox,oz]=CP,A=(x,z)=>[x-ox,f(x,z)-y0,z-oz];
  {const n=16,y=A(...CP)[1];for(let i=0;i<n;i++){const t=i/n*2*PI,u=(i+.5)/n*2*PI,w=(i+1)/n*2*PI,p=(a,R,h)=>[cos(a)*R,y+h,sin(a)*R];for(const q of [[p(t,15.5,2.5),p(u,13,3.1)],[p(u,13,3.1),p(w,15.5,2.5)]]){const [a,b]=q,m=[a,b].map(v=>[v[0]*.42,y+5.4,v[2]*.42]),e=[a,b].map(v=>[v[0]*.05,y+10.5,v[2]*.05]);doble(g,[a,b,m[1],m[0]],[.80,.80,.77]);doble(g,[m[0],m[1],e[1],e[0]],[.80,.80,.77])}g.cil(p(t,15.5,-.4),p(t,15.5,2.6),.08,.08,6,GR,0)}g.cil([0,y-.4,0],[0,y+11,0],.2,.14,8,GR,0)}
  {const [x,y,z]=A(...KI),n=12;for(let i=0;i<n;i++){const t=i/n*2*PI,w=(i+1)/n*2*PI,p=(a,R,h)=>[x+cos(a)*R,y+h,z+sin(a)*R],c=.85+r()*.3;doble(g,[p(t,13.4,3),p(w,13.4,3),p(w,4,5.6),p(t,4,5.6)],[.30*c,.15*c,.09*c],TE);doble(g,[p(t,4.6,6.1),p(w,4.6,6.1),p(w,.1,7.6),p(t,.1,7.6)],[.30*c,.15*c,.09*c],TE);g.cil(p(t,12.4,-.4),p(t,12.4,3.1),.16,.16,7,MD,0);g.cil(p(t,4,-.4),p(t,4,6),.16,.16,7,MD,0)}g.cil([x,y,z],[x,y+1.05,z],3,3,16,[.45,.30,.18],0);g.cil([x,y+1.05,z],[x,y+1.12,z],3.3,3.3,16,HU,0)}
  {const T=A(...TO),y=T[1],R=(P,col,w=.55)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=hypot(b[0]-a[0],b[2]-a[2])||1,nx=-(b[2]-a[2])/l*w,nz=(b[0]-a[0])/l*w;doble(g,[[a[0]-nx,a[1],a[2]-nz],[b[0]-nx,b[1],b[2]-nz],[b[0]+nx,b[1],b[2]+nz],[a[0]+nx,a[1],a[2]+nz]],col);for(const s of [-1,1])doble(g,[[a[0]+s*nx,a[1],a[2]+s*nz],[b[0]+s*nx,b[1],b[2]+s*nz],[b[0]+s*nx*1.15,b[1]+.5,b[2]+s*nz*1.15],[a[0]+s*nx*1.15,a[1]+.5,a[2]+s*nz*1.15]],col);if(i%3===1&&a[1]-y>1)g.cil([a[0],y-.5,a[2]],[a[0],a[1],a[2]],.09,.09,6,GR,0)}};
    for(const s of [-1,1])for(const t of [-1,1])g.cil([T[0]+s*2,y-.5,T[2]+t*2],[T[0]+s*2,y+11,T[2]+t*2],.14,.14,7,AC,0);for(const h of [3,6,8.5])g.caja(T[0],y+h,T[2],4.4,.16,4.4,HU,0);losa(g,[[T[0]-2.8,y+11.2,T[2]-2.8],[T[0]+2.8,y+11.2,T[2]-2.8],[T[0]+2.8,y+11.6,T[2]+2.8],[T[0]-2.8,y+11.6,T[2]+2.8]],.1,AC,0);for(let k=0;k<4;k++)for(let j=0;j<12;j++)g.caja(T[0]-2.8,y+(k*12+j)*.178+.1,T[2]+(k%2?1.8-j*.33:-1.8+j*.33),1.1,.06,.3,GR,0);
    const Q=A(-759,-1354.5),c=(t,d,h)=>{const e=t*t*(3-2*t);return [T[0]+2+(Q[0]-T[0]-2)*t-(Q[2]-T[2])/35*d,Q[1]+.5+(h)*(1-e)+(y-Q[1])*(1-e),T[2]+(Q[2]-T[2])*t+(Q[0]-T[0])/35*d]};
    R(Array.from({length:19},(_,i)=>c(i/18,1.3,8)),[.76,.52,.04]);R(Array.from({length:25},(_,i)=>c(i/24,-1.6+sin(i/24*2*PI)*-2.6,8)),AC,.6)}
  for(const [x,z] of [[-748,-1342],[-750,-1332],[-800,-1346],[-806,-1338],[-745,-1322],[-826,-1337]]){if(M.zonas.some(q=>q.k==='piscina'&&dentro(Array.from({length:q.p.length/2},(_,i)=>[q.p[i*2],q.p[i*2+1]]),x,z)))continue;const p=A(x,z);g.cil([p[0],p[1]-.3,p[2]],[p[0],p[1]+2.6,p[2]],.08,.08,6,MD,0);for(let i=0;i<10;i++){const t=i*PI/5,w=t+PI/5,k=.75+r()*.5;doble(g,[[p[0]+cos(t)*2.1,p[1]+2.1,p[2]+sin(t)*2.1],[p[0]+cos(w)*2.1,p[1]+2.1,p[2]+sin(w)*2.1],[p[0]+cos(w)*.05,p[1]+3.5,p[2]+sin(w)*.05],[p[0]+cos(t)*.05,p[1]+3.5,p[2]+sin(t)*.05]],[PJ[0]*k,PJ[1]*k,PJ[2]*k])}for(const s of [-1,1]){g.caja(p[0]+s*1.1,p[1]+.3,p[2]+.3,.6,.1,1.7,BL,0);g.caja(p[0]+s*1.1,p[1]+.12,p[2]+.3,.5,.28,1.4,HU,0)}}
  return g}
export function emblemas5(g){const mon=g.mun.mon,muro=(P,h)=>P.forEach((p,i)=>muroExtra(...p,...P[(i+1)%P.length],alt(...p)+h));
  const po=(P,i)=>{const p=P[i],q=P[(i+1)%P.length],l=hypot(q[0]-p[0],q[1]-p[1]),s=area(P)>0?1:-1,n=[(q[1]-p[1])*s/l,-(q[0]-p[0])*s/l],u=[n[1],-n[0]],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];return {n,l,at:(a,d)=>[m[0]+u[0]*a+n[0]*d,m[1]+u[1]*a+n[1]*d]}};
  const t=(f,a,d,y,...r)=>{const p=f.at(a,d);pone(g,...r,p[0],y,p[1],...f.n)};
  // cerca por tramos, abierta donde haya calzada
  const cerca=(a,b,{base=.8,alto=2,cb=LD,k=LA,col=MT}={})=>{const L=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,round(L/2.5)),h=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),y0=alt(...a),q=new G();let hay=0;for(let j=0;j<n;j++){const f=t=>[a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n],p=f(j),m=f(j+.5),r=f(j+1);if(enCalzada(...p)||enCalzada(...m)||enCalzada(...r))continue;hay=1;const c=new Cara(q,[m[0]-a[0],alt(...m)-y0,m[1]-a[1]],h),w=L/n/2;torre(c,-w,w,-.5,base,-.12,.12,cb,k);reja(c,-w,w-.18,base,alto,0,col);torre(c,w-.2,w+.2,-.5,alto+.15,-.2,.2,cb,k);muroExtra(...p,...r,alt(...m)+alto)}if(hay)mon.pon(q,a[0],a[1],0,y0)};
  {const ox=152,oz=-855,y=alt(150,-831);mon.pon(santiago(ox,oz),ox,oz,0,y+.05);muro(US,17);const f=po(US,0);t(f,0,.38,y+10.25,'UNIVERSIDAD SANTIAGO DE CALI',10,.75,'#eceae4');const w=po(US,3);cerca(w.at(-w.l/2,2.2),w.at(w.l/2,2.2));
    const a=148,b=-914,z=alt(128.5,-917);mon.pon(coliseoUSC(a,b),a,b,0,z+.05);muro(UC,7)}
  {const ox=346,oz=-1035,y=alt(333,-1040);mon.pon(unad(ox,oz),ox,oz,0,y+.05);muro(NA,8);muro(NB,4);muro(NC,4);const f=po(NA,3);t(f,1,.68,y+4.33,'UNAD',1.5,.62,'#f2f0e8');t(f,3,.68,y+4.33,['CEAD PALMIRA','ZONA CENTRO SUR'],1.9,.46,'#f2f0e8');t(f,2.15,.38,y+2.72,['MATRICULATÓN','CEAD PALMIRA'],2.5,.55,'#22346a')}
  {const ox=417,oz=-1297,y=alt(389,-1309);mon.pon(metro(ox,oz),ox,oz,0,y+.05);muro(ME,10);muro(MB,5);const f=po(ME,4);t(f,31,.3,y+6.35,'Metro',6,2,'#c5201c');t(f,-29.5,.52,y+3.8,'Bienvenidos a Metro Palmira',9,.7,'#f6f2ea');t(f,0,1.02,y+3.15,'Metro',2.4,.62,'#f6f2ea')}
  {const ox=-118,oz=-1740,y=alt(-118,-1716);mon.pon(marden(ox,oz),ox,oz,0,y+.05);muro(SH,9);muro(SE,6);muro(SW,4);for(const s of [-1,1])for(const k of [-1,0,1])muro([[-123+s*5-.2,-1716+k*9-.2],[-123+s*5+.2,-1716+k*9-.2],[-123+s*5+.2,-1716+k*9+.2],[-123+s*5-.2,-1716+k*9+.2]],6);const f=po(SH,2);t(f,-1.8,.76,y+7.1,'OLÍMPICA',9,1.3,'#f6f2ea');
    const h=.1,px=-125.5,pz=-1665.5,yp=alt(px,pz);mon.pon(portico(),px,pz,h,yp+.03);const n=[sin(h),cos(h)],q=[px+n[0]*.46,pz+n[1]*.46];pone(g,['Súper Marden','CENTRO COMERCIAL'],6.4,1.5,'#f6f2ea',q[0],yp+6.55,q[1],...n);for(const u of [-4.6,4.6])for(const d of [-.6,-9]){const X=px+cos(h)*u+sin(h)*d,Z=pz-sin(h)*u+cos(h)*d;muro([[X-.5,Z-.5],[X+.5,Z-.5],[X+.5,Z+.5],[X-.5,Z+.5]],5)}
    cerca([-117.5,-1666.5],[-101,-1668]);cerca([-151,-1663],[-132,-1664.8])}
  {const ox=406,oz=-26,y=alt(405,-15);mon.pon(estrella(ox,oz),ox,oz,0,y+.05);muro(ST,7);const f=po(ST,1);t(f,-.6,1.17,y+4.15,'CENTRO COMERCIAL',3.9,.6,'#f6f4ee');t(f,-.6,1.17,y+3.6,'25-40',1.1,.3,'#f6f4ee');t(f,.45,1.2,y+5.95,'LA ESTRELLA',1.9,.36,'#1a1a1e');t(f,3.4,.32,y+2.78,'GALERY GLAMOUR',3.4,.4,'#2a2624')}
  {const y=alt(...CP);mon.pon(azucar(y,alt),...CP,0,y+.03);muro(disco(...KI,3.2,8),1);for(const s of [-2,2])for(const k of [-2,2])muro([[TO[0]+s-.2,TO[1]+k-.2],[TO[0]+s+.2,TO[1]+k-.2],[TO[0]+s+.2,TO[1]+k+.2],[TO[0]+s-.2,TO[1]+k+.2]],10)}}
