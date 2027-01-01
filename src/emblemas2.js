// Clínica Palma Real, La Cometa, galería central y Expreso Palmira, modelados a mano mirando fotos con fecha:
// clínica 2020, 2022 y 2026; La Cometa 2021, 2023 y 2024; galería 2022 y 2024; Expreso Palmira 2021 y 2022.
// La huella sale de los datos abiertos. Los nombres van en letra corriente, sin logotipos. No se copian imágenes.
import {M,alt,muroExtra,enCalzada} from './datos.js';
import {Cara} from './monumentos.js';
import {G} from './vehiculos.js';
import {letra} from './colegios.js';
import {prisma,ancha} from './llanogrande.js';
export const {PI,hypot,round,max,min,abs,atan2,cos,sin}=Math,LA=1,PD=2,TE=3,VI=4,LU=5;
export const BL=[.80,.79,.76],HU=[.66,.66,.64],CO=[.56,.55,.52],GR=[.46,.47,.48],VD=[.03,.036,.045],VV=[.025,.075,.055],MT=[.10,.10,.105],BQ=[.34,.335,.325],RO=[.55,.055,.05],AM=[.72,.47,.13],NA=[.55,.19,.055],VT=[.20,.035,.035],AZ=[.03,.07,.26],CR=[.74,.66,.47],OC=[.60,.36,.10];
export const lee=s=>s.split(' ').map(p=>p.split(',').map(Number)),mueve=(P,x,z)=>P.map(p=>[p[0]-x,p[1]-z]);
export const area=P=>P.reduce((a,p,i)=>{const q=P[(i+1)%P.length];return a+p[0]*q[1]-q[0]*p[1]},0);
export function caras(g,P,f){const s=area(P)>0?1:-1;P.forEach((p,i)=>{const q=P[(i+1)%P.length],X=q[0]-p[0],Z=q[1]-p[1];f(new Cara(g,[(p[0]+q[0])/2,0,(p[1]+q[1])/2],atan2(Z*s,-X*s)),hypot(X,Z),i)})}
// Losa de cuatro puntas con espesor; sirve para cubiertas inclinadas
export function losa(g,P,e,col,k=0,bajo=col){if((P[1][2]-P[0][2])*(P[2][0]-P[0][0])-(P[1][0]-P[0][0])*(P[2][2]-P[0][2])<0)P=[...P].reverse();const B=P.map(p=>[p[0],p[1]-e,p[2]]);g.cuad(...P,col,k);g.cuad(B[3],B[2],B[1],B[0],bajo,0);P.forEach((p,i)=>{const j=(i+1)%4;g.cuad(B[i],B[j],P[j],p,col,0)})}
// Galpón de cubierta blanca a dos aguas con el caballete a lo largo de x
function nave(g,x0,x1,z0,z1,h,f,mu,cu){const m=(z0+z1)/2;g.caja((x0+x1)/2,h/2-.5,m,x1-x0,h+1,z1-z0,mu,0);losa(g,[[x0-.5,h-.1,z0-.7],[x1+.5,h-.1,z0-.7],[x1+.5,h+f,m],[x0-.5,h+f,m]],.16,cu);losa(g,[[x0-.5,h-.1,z1+.7],[x1+.5,h-.1,z1+.7],[x1+.5,h+f,m],[x0-.5,h+f,m]],.16,cu);g.tri([x1,h,z1],[x1,h,z0],[x1,h+f-.1,m],mu,0);g.tri([x0,h,z0],[x0,h,z1],[x0,h+f-.1,m],mu,0)}
export const pone=(g,t,w,h,c,x,y,z,nx,nz,alza)=>{const m=letra(t,w,h,c);m.position.set(x,y,z);m.rotation.set(0,atan2(nx,nz),alza?PI/2:0,'YXZ');g.esc.add(m);return m};
export const dado=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const TC=lee('266.7,-1437.5 275.6,-1498.5 303,-1494 294.5,-1432.8'),BC=lee('352.2,-1485.4 331.9,-1362.1 300.5,-1367.2 311.3,-1432 294.5,-1432.8 303,-1494');
const SU=lee('1079.6,-1167 1079.3,-1175.6 1080.2,-1179.7 1082.8,-1182.8 1085,-1184 1107.3,-1188.2 1107.2,-1171.5 1119.2,-1171.2 1118.5,-1119.2 1084,-1118.5'),FI=lee('1084,-1118.5 1118.5,-1119.2 1117,-1105.5 1101.5,-1092.3 1096,-1096 1091,-1102 1087,-1109.5'),DE=lee('1111.4,-1082.4 1127.5,-1096.6 1123.3,-1101.4 1107.2,-1087.2');
const GA=lee('290.9,360.9 302.5,286.6 381.6,298.5 370.2,372.6'),EX=lee('-418.4,6.5 -402.9,7.5 -406.1,43.5 -413,42.9 -411.5,27.9 -420.5,27.1');
const SITIOS=[TC,BC,SU,FI,DE,GA,EX];
export function sitioEmblemas2(M){
  M.reemplazo.push([264,-1491.5,352,-1491.5,352,-1360,285,-1360,264,-1430],[1078,-1190,1178,-1190,1178,-1116,1078,-1116],[288,284,384,296,374,374,286,362],[-421.5,5,-402,5,-402,45,-421.5,45]);
  const q=(P,x,z)=>{let d=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])d=!d;return d};
  M.arboles=M.arboles.filter(t=>!SITIOS.some(P=>q(P,t.x,t.z))&&!(t.x>1119&&t.x<1183&&t.z>-1188&&t.z<-1083)&&!(t.x>1090&&t.x<1114&&t.z>-1095&&t.z<-1060)&&!(t.x>-421&&t.x<-401&&t.z>-4&&t.z<45));
  const pal=(x,z,s=1,t=1)=>{if(!M.arboles.some(a=>hypot(a.x-x,a.z-z)<3.5))M.arboles.push({x,z,t,s})};
  for(let i=0;i<13;i++)pal(338.5+i*1.62,-1368-i*9.8,.95+(i*7%4)*.08);for(let i=0;i<4;i++)pal(283-i*3,-1420+i*7,.9);
  for(const [x,z] of [[1094.5,-1091.5],[1090.5,-1097]])pal(x,z,.62);
  pal(-406.5,52.5,1.15,3);
  // los avisos reales de la galería quedan sobre su pared; los demás nombres van en los letreros modelados
  for(const l of M.lugares){if(l.nx===null||l.nx===undefined)continue;if(l.x>311&&l.x<386&&l.z>284&&l.z<374&&/Discampo|Maracan|Humbert/.test(l.n)){l.fu=false;l.x+=l.nx*.34;l.z+=l.nz*.34}else if(l.x>1078&&l.x<1130&&l.z>-1190&&l.z<-1085||l.x>365&&l.x<376&&l.z>290&&l.z<300&&/Plazas/.test(l.n)||/^Expreso Palmira/.test(l.n)&&l.z>0&&l.z<20)l.fu=1}}
function clinica(ox,oz){const g=new G(),T=mueve(TC,ox,oz),B=mueve(BC,ox,oz),V=[.36,.42,.33];
  // torre blanca de siete pisos con franjas de ventanas
  prisma(g,T,-1,28,BL,0,null);prisma(g,ancha(T,.14),27.2,28.9,BL,0,V);for(const [x,z,w,h,l] of [[280,-1478,12,3.2,14],[288,-1455,9,2.4,11],[277,-1448,6,1.8,7],[291,-1482,4,2.2,5]])g.caja(x-ox,28.9+h/2,z-oz,w,h,l,HU,0);for(let i=0;i<5;i++)g.caja(283-ox,31,-1470+i*4-oz,2.6,4.2,2.2,GR,0);
  caras(g,T,(c,L,i)=>{if(i===1){for(let k=0;k<7;k++){const y=k*3.95;if(k)c.bl(-L/2,L/2,y-.15,y+.1,0,2.3,HU,0);c.placa(-L/2+1,L/2-1,y+.4,y+2.9,.03,VV,VI);if(k){for(const u of [.55,1])c.bl(-L/2,L/2,y+u,y+u+.06,2.18,2.26,GR,0);for(let j=0;j<=9;j++)c.bl(-L/2+L*j/9-.05,-L/2+L*j/9+.05,y,y+3.8,2.14,2.26,GR,0)}}return}
    const E=i===2?12.5:2.4;if(i===3){for(let k=0;k<7;k++)c.placa(-5,5,k*3.95+1.5,k*3.95+2.7,.03,VD,VI);return}
    for(let k=0;k<7;k++){const y=k*3.95,a=-L/2+2.4,b=L/2-E,n=10,w=(b-a)/n;c.placa(a,b,y+1.5,y+2.75,.03,k?VD:VV,VI);c.bl(a-.4,b+.4,y+.95,y+1.28,0,.62,BL,0);c.bl(a-.4,b+.4,y+2.75,y+2.95,0,.22,BL,0);for(let j=0;j<=n;j++)c.bl(a+w*j-.42,a+w*j+.42,y+1.28,y+2.75,0,.16,BL,0);for(let j=0;j<n;j++)c.bl(a+w*(j+.5)-.04,a+w*(j+.5)+.04,y+1.5,y+2.75,.03,.09,GR,0)}
    if(i===2){c.bl(L/2-12,L/2-6.4,-.5,30.4,-.2,1,BL,0);c.placa(L/2-6.3,L/2-.5,.4,27,.06,VV,VI);for(let k=0;k<8;k++)c.bl(L/2-6.3,L/2-.4,k*3.9-.12,k*3.9+.14,0,.3,BL,0);for(const u of [4.4,2.4])c.bl(L/2-u-.04,L/2-u+.04,.4,27,.06,.14,GR,0)}});
  // bloque largo de cuatro pisos: concreto claro, franjas de vidrio y cubierta que sobresale
  const C=ancha(B,-3.1);prisma(g,C,-1,14.9,CO,PD,null);prisma(g,ancha(B,.3),14.8,15.55,BL,0,[.62,.62,.60]);prisma(g,ancha(B,-.1),14.5,14.8,GR,0,null);
  g.caja(322-ox,16,-1400-oz,8,1.1,26,GR,0);g.caja(329-ox,16.2,-1450-oz,9,1.6,20,HU,0);g.caja(316-ox,16.4,-1382-oz,7,1.8,6,HU,0);for(let i=0;i<6;i++)g.caja(326-ox,16.1,-1428+i*4-oz,2.4,1.2,2.2,GR,0);
  caras(g,C,(c,L)=>{if(L<9)return;const n=round(L/2.4),w=(L-1.2)/n;c.placa(-L/2+.6,L/2-.6,.25,3,.03,VV,VI);for(let j=0;j<=n;j++)c.bl(-L/2+.6+w*j-.05,-L/2+.6+w*j+.05,.1,3,0,.12,GR,0);c.bl(-L/2,min(L/2,8),3,3.55,0,.16,AZ,0);c.bl(min(L/2,8),L/2,3,3.55,0,.16,VV,0);for(let k=1;k<4;k++){const y=k*3.7;c.placa(-L/2+.8,L/2-.8,y+1.25,y+2.5,.03,VD,VI);c.bl(-L/2,L/2,y-.05,y+.08,0,.07,HU,0);for(let j=0;j<=n;j+=2)c.bl(-L/2+.6+w*j-.06,-L/2+.6+w*j+.06,y+1.25,y+2.5,0,.1,GR,0)}});
  // celosía metálica: columnas quebradas que suben desde el piso y paños de lámina perforada
  const r=dado(77);caras(g,B,(c,L,i)=>{if(i!==0&&i!==1&&i!==2)return;const n=round(L/8.4),w=L/n,t=(a,b,d,e)=>g.cil(c.p(a,b,-.5),c.p(d,e,-.25),.13,.13,6,BL,0,false);
    for(let j=0;j<n;j++){const m=-L/2+w*(j+.5),s=r()<.5?1:-1;for(const u of [-.5,.5]){t(m+u,-.3,m+u+u*1.2,5.2);t(m+u+u*1.2,5.2,m+u*6.6,11);t(m+u*6.6,11,m+u*5.6,14.8)}t(m+s*.2,-.3,m+s*.2,14.8);
      const f=[[5.4+r()*1.4,8.7,-.46,s*.06],[9.2,14.3,-.48,.48],[8.9,11.5,s>0?.1:-.46,s>0?.46:-.1]];for(const [y0,y1,a0,a1] of f){const A=min(a0,a1)*w,Z=max(a0,a1)*w,q=s*(y1-y0)*.16;for(let y=y0;y<y1;y+=.36){const o=q*(y-y0)/(y1-y0);c.bl(A+o,Z+o*.4,y,y+.21,-.3,-.24,[.70,.70,.68],0)}}}
    if(i===1)for(let y=4.4;y<14.3;y+=.36)if(y%3.7>.9)c.bl(-L/2+1,L/2-1,y,y+.2,-.24,-.18,[.70,.70,.68],0)});
  // entrada por la carrera 28: muro de concreto, alero y andén
  {const a=BC[0],b=BC[1],t=.47,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,c=new Cara(g,[x-ox,0,z-oz],atan2(.987,.162));c.bl(-10,10,3.9,4.5,-3,3.4,BL,0);for(const u of [-9.4,9.4])c.bl(u-.2,u+.2,-.4,3.9,2.7,3.1,BL,0);c.bl(-9.6,-3.2,-.4,3.8,-3,-1.6,CO,PD);c.placa(-3,9,.1,3.7,-2.4,VV,VI);for(let i=0;i<=8;i++)c.bl(-3+i*1.5-.05,-3+i*1.5+.05,.1,3.7,-2.4,-2.28,MT,0)}
  // parqueadero con cubiertas azules al lado del prado
  for(let i=0;i<3;i++){const z=-1393+i*9.6,x0=266+i*.6,x1=291;losa(g,[[x0-ox,3.5,z-2.7-oz],[x1-ox,3.5,z-2.7-oz],[x1-ox,2.9,z+2.7-oz],[x0-ox,2.9,z+2.7-oz]],.14,[.16,.24,.40],0,GR);for(let k=0;k<5;k++)g.caja(x0+1+k*(x1-x0-2)/4-ox,1.4,z-oz,.16,3.4,.16,BL,0)}
  return g}
function cometa(ox,oz){const g=new G(),S=mueve(SU,ox,oz),F=mueve(FI,ox,oz),D=mueve(DE,ox,oz),X=x=>x-ox,Z=z=>z-oz,W=[.78,.77,.74];
  // supermercado de bloque gris a la vista con cubierta blanca
  prisma(g,S,-1,8.6,BQ,LA,null);prisma(g,ancha(S,.1),8.3,9,CO,0,W);for(let i=0;i<6;i++)g.caja(X(1099),9.15,Z(-1126-i*8.6),36,.35,.5,HU,0);
  caras(g,S,(c,L,i)=>{if(i===7){ // hacia el corredor: banda blanca, raya roja y alero curvo sobre columnas rojas
      c.bl(-L/2,L/2-13,5.1,9.6,0,.22,BL,0);c.bl(-L/2,L/2-13,4.4,5.1,0,.26,RO,0);c.placa(-L/2+1,L/2-14,.1,3.9,.05,VD,VI);const n=9,w=(L-14)/n;for(let j=0;j<=n;j++){const a=-L/2+.8+w*j;c.bl(a-.17,a+.17,-.2,4.4,2.7,3.05,RO,0);c.bl(a-.05,a+.05,.1,3.9,.05,.14,GR,0)}
      for(let k=0;k<6;k++){const t=k/6*1.25,u=(k+1)/6*1.25;c.q([[-L/2+.4,4.35-sin(u)*0+.55*(1-sin(u)),.2+3.2*sin(u)],[L/2-13,4.35+.55*(1-sin(u)),.2+3.2*sin(u)],[L/2-13,4.35+.55*(1-sin(t)),.2+3.2*sin(t)],[-L/2+.4,4.35+.55*(1-sin(t)),.2+3.2*sin(t)]],RO,0)}
      c.bl(L/2-12.4,L/2+.2,-1,6.6,0,2.4,BQ,LA);c.bl(L/2-11.6,L/2-1,3.6,5.8,2.4,2.5,[.60,.64,.72],0)}
    if(i===9){ // carrera 19: raya roja y ventanales entre columnas
      const n=5,w=L/n;c.bl(-L/2,L/2,3.5,4.2,0,.06,[.42,.13,.13],0);for(let j=0;j<n-1;j++){const a=-L/2+1.5+w*j;c.placa(a,a+w-1.4,.5,5.4,.04,GR,0);c.placa(a+.2,a+w-1.6,.6,3.8,.06,VV,VI);for(let y=3.9;y<5.3;y+=.22)c.bl(a+.1,a+w-1.5,y,y+.12,.04,.12,HU,0);c.bl(a+w-1.35,a+w-.85,-.2,5.6,0,.5,RO,0)}}});
  // gimnasio de dos pisos con frente curvo y franjas de vidrio
  prisma(g,F,-1,9,BQ,LA,null);prisma(g,ancha(F,.16),8.7,9.3,CO,0,W);
  caras(g,F,(c,L,i)=>{if(i<1||i===1)return;c.bl(-L/2,L/2,4,4.7,0,.2,CO,0);c.bl(-L/2,L/2,7.3,7.8,0,.22,CO,0);for(const [a,b] of [[.7,3.9],[4.75,7.25]]){c.placa(-L/2+.1,L/2-.1,a,b,.05,VV,VI);const n=max(2,round(L/1.5));for(let j=0;j<=n;j++){const u=-L/2+L*j/n;c.bl(max(-L/2,u-.05),min(L/2,u+.05),a,b,.04,.16,MT,0)}}});
  prisma(g,D,-1,8.4,BQ,LA,null);prisma(g,ancha(D,.14),8.1,8.7,CO,0,W);caras(g,D,(c,L)=>{c.bl(-L/2,L/2,4,4.6,0,.18,CO,0);if(L>10)for(const [a,b] of [[.8,3.6],[5,7.4]]){c.placa(-L/2+1,L/2-1,a,b,.05,VV,VI);for(let j=0;j<=10;j++)c.bl(-L/2+1+(L-2)*j/10-.05,-L/2+1+(L-2)*j/10+.05,a,b,.04,.14,MT,0)}});
  // pasaje cubierto entre los dos cuerpos y corredor central blanco
  losa(g,[[X(1100.8),9.8,Z(-1092)],[X(1117),9.8,Z(-1106)],[X(1128.2),9.3,Z(-1096.6)],[X(1111.4),9.3,Z(-1081.8)]],.22,W,0,BL);
  losa(g,[[X(1119.6),6.9,Z(-1186)],[X(1128.4),6.3,Z(-1186)],[X(1128.4),6.3,Z(-1106)],[X(1119.6),6.9,Z(-1106)]],.18,W,0,BL);for(let i=0;i<11;i++)for(const x of [1122.9,1128])g.caja(X(x),3.1,Z(-1184+i*7.7),.24,6.4,.24,BL,0);
  // marquesina de entrada: paños gris, rojo y amarillo sobre columnas blancas inclinadas
  {const P=[[1092.7,-1080.5],[1105.6,-1090],[1112.6,-1083],[1104.6,-1069.4],[1094,-1070.6]],m=[1102,-1080],co=[GR,GR,[.56,.06,.07],[.78,.60,.05],[.78,.60,.05]],y=i=>[5.6,7.6,7.2,5.5,5.3][i];P.forEach((p,i)=>{const j=(i+1)%5,q=P[j];for(const [d,c,s] of [[0,co[i],1],[.16,co[i].map(v=>v*.9),-1]]){const a=[X(p[0]),y(i)-d,Z(p[1])],b=[X(q[0]),y(j)-d,Z(q[1])],e=[X(m[0]),7.1-d,Z(m[1])];(s>0?g.tri(a,e,b,c,0):g.tri(a,b,e,c,0));if((b[0]-a[0])*(e[2]-a[2])-(b[2]-a[2])*(e[0]-a[0])>0)(s>0?g.tri(a,b,e,c,0):g.tri(a,e,b,c,0))}
      g.cil([X(p[0]),y(i)-.1,Z(p[1])],[X(q[0]),y(j)-.1,Z(q[1])],.12,.12,6,BL);g.cil([X(p[0]),y(i)-.15,Z(p[1])],[X(m[0]),6.95,Z(m[1])],.1,.1,6,BL)});
    for(const [x,z,u,v,h] of [[1099,-1073.5,1094,-1070.8,5.2],[1099,-1073.5,1104,-1069.8,5.3],[1095.5,-1078.5,1092.9,-1080.3,5.4],[1106.5,-1077,1109.5,-1078,6],[1108.5,-1083,1112,-1083,7],[1102.5,-1087,1105.4,-1089.6,7.4]]){g.cil([X(x),-.4,Z(z)],[X(u),h,Z(v)],.17,.14,8,BL);g.cil([X(x),-.4,Z(z)],[X(x),6,Z(z)],.17,.17,8,BL)}
    g.cil([X(1116.5),-.5,Z(-1076)],[X(1116.5),11,Z(-1076)],.34,.3,12,HU);g.caja(X(1116.5),13,Z(-1076),8.4,3.8,.5,[.05,.055,.11],0);g.caja(X(1116.5),11,Z(-1076),9,.14,1.8,GR,0);
    for(let i=0;i<5;i++)g.caja(X(1100+i*1.9),6.1,Z(-1078.5-i*2.2),1.3,.08,.2,[1,.95,.85],LU)}
  // naves de locales con cubierta blanca, una tras otra hacia el oriente
  for(const [x0,x1,z0,z1,h,f] of [[1131,1179,-1160.4,-1141,5,1.5],[1153,1179,-1138,-1130.3,4.3,.9],[1153,1179,-1130,-1122.2,4.3,.9],[1131.5,1179,-1119,-1109.6,4.4,1.1],[1133.5,1178,-1100.2,-1092.6,4.2,.7],[1133.5,1178,-1092.4,-1085,4.2,.7]]){nave(g,X(x0),X(x1),Z(z0),Z(z1),h,f,W,[.80,.80,.78]);const r=dado((x0*7+z0*-3)|0);
    for(const s of [-1,1]){const c=new Cara(g,[X((x0+x1)/2),0,Z(s>0?z1:z0)],s>0?0:PI),L=x1-x0,n=round(L/5),w=L/n;for(let j=0;j<n;j++){const a=-L/2+w*j+.3,b=a+w-.6,k=[[.06,.06,.065],[.10,.12,.30],[.40,.07,.06],[.62,.40,.07],[.08,.25,.22],BL][r()*6|0];c.placa(a,b,.1,2.9,.03,VD,VI);c.bl(a,b,2.95,3.65,0,.14,k,0);c.bl((a+b)/2-.05,(a+b)/2+.05,.1,2.9,.03,.1,GR,0);c.bl(a-.3,a-.05,-.2,h-.2,0,.16,GR,0)}}}
  g.caja(X(1160),2.9,Z(-1180.5),30,7.8,11,BQ,LA);losa(g,[[X(1144.6),7.3,Z(-1186.4)],[X(1175.4),6.9,Z(-1187)],[X(1175.4),6.9,Z(-1174.6)],[X(1144.6),7.3,Z(-1174.6)]],.25,W);g.caja(X(1158.5),2,Z(-1168),46,6,10.4,CO,PD);
  // módulos de comida en los patios, mesas y sillas de colores
  for(const [x,z] of [[1133.6,-1143],[1144.4,-1143],[1175,-1143],[1138,-1134.5],[1147.6,-1134.5],[1138.5,-1105],[1146,-1104.8],[1171,-1104.5]]){g.caja(X(x),1.2,Z(z),3.2,2.8,3,[.42,.30,.18],0);g.caja(X(x),2.75,Z(z),4.1,.3,3.9,BL,0);g.caja(X(x),3.05,Z(z),2,.35,2,BL,0);g.caja(X(x),1.1,Z(z+1.55),2.9,.1,.5,CO,0)}
  {const r=dado(31),q=[[.62,.07,.05],[.72,.45,.04],[.20,.42,.06],[.05,.28,.40]];for(let i=0;i<22;i++){const x=1131.5+r()*20,z=i%2?-1139+r()*9:-1107.5+r()*5;g.caja(X(x),.74,Z(z),.8,.05,.8,[.48,.33,.18],0);g.caja(X(x),.36,Z(z),.07,.72,.07,MT,0);for(const s of [-1,1]){const k=q[r()*4|0];g.caja(X(x+s*.72),.44,Z(z),.42,.05,.42,k,0);g.caja(X(x+s*.91),.72,Z(z),.05,.55,.42,k,0);g.caja(X(x+s*.72),.2,Z(z),.34,.42,.34,k,0,.8)}}}
  return g}
// Piso de la plazoleta: tablones claros por dentro y parqueadero de asfalto con sus rayas al sur
function pisoCometa(g0){const ox=1140,oz=-1130,g=new G(),y0=alt(ox,oz),T=(x0,x1,z0,z1,p,col,k)=>{for(let x=x0;x<x1-.01;x+=p)for(let z=z0;z<z1-.01;z+=p){const X=min(x1,x+p),Z=min(z1,z+p);if([[x,z],[X,z],[x,Z],[X,Z]].some(q=>enCalzada(q[0],q[1],.6)))continue;const P=[[x,z],[x,Z],[X,Z],[X,z]].map(q=>[q[0]-ox,alt(q[0],q[1])-y0+.05,q[1]-oz]);g.cuad(...P,col,k)}};
  T(1119.4,1180,-1188,-1101,4,[.47,.45,.41],0);T(1094,1132,-1101,-1068,2.5,[.50,.48,.43],0);T(1132,1181,-1101,-1083.5,3.5,[.47,.45,.41],0);T(1133,1181,-1083.5,-1071,2.5,[.13,.13,.135],0);
  for(let i=0;i<18;i++){const x=1134+i*2.6;if(enCalzada(x,-1079,1))continue;const y=alt(x,-1080.5)-y0+.075;g.cuad([x-ox,y,-1083-oz],[x-ox,y,-1078-oz],[x+.12-ox,y,-1078-oz],[x+.12-ox,y,-1083-oz],BL,0)}g0.mun.mon.pon(g,ox,oz,0,y0)}
// Galería central: dos frentes con persiana gris en arco y dos costados de muro crema con locales
const GC=[336.3,329.6],GU=[.9889,.1488];
const gp=(a,b)=>[GC[0]+a*GU[0]-b*GU[1],GC[1]+a*GU[1]+b*GU[0]];
function galeria(){const g=new G(),A=40,B=37.6,r=dado(913),H=a=>9.2+6.4*max(0,1-abs(a)/38)**.9;
  g.caja(0,2.6,0,2*A-1,7.2,2*B-1,CR,0);
  // cubierta blanca escalonada, caballete de norte a sur
  for(let i=0;i<10;i++){const a=-A+.4+i*(2*A-.8)/10,b=a+(2*A-.8)/10;losa(g,[[a,H(a)-.3,-B+.9],[b,H(b)-.3,-B+.9],[b,H(b)-.3,B-.9],[a,H(a)-.3,B-.9]],.2,i%2?[.72,.72,.70]:[.78,.78,.76])}
  for(const s of [-1,1]){const c=new Cara(g,[0,0,s*B],s>0?0:PI),n=16,w=2*A/n;
    c.placa(-A,A,-1,6.1,0,CR,0);c.bl(-A,A,3.15,3.55,0,.55,NA,0);c.bl(-A,A,5.75,6.15,0,.4,NA,0);
    for(let j=0;j<=n;j++){const u=-A+w*j,a=max(-A,u-.28),b=min(A,u+.28);c.bl(a,b,-1,5.8,0,.34,NA,0);c.bl(a-.03,b+.03,-1,.85,0,.38,VT,0)}
    for(let j=0;j<n;j++){const a=-A+w*j+.5,b=a+w-1;c.placa(a-.2,b+.2,3.55,5.75,.05,AM,0);for(let k=1;k<4;k++)c.bl(a+(b-a)*k/4-.07,a+(b-a)*k/4+.07,3.55,5.75,.05,.2,NA,0);
      if(j%5===2){c.placa(a,b,-.2,3.15,.05,AM,0);c.bl((a+b)/2-.55,(a+b)/2+.55,0,2.2,.05,.1,MT,0);continue}const ab=r()<.5;c.placa(a,b,0,3.1,.03,ab?[.045,.04,.036]:[.22,.20,.17],0);if(ab){for(let k=0;k<5;k++){const x=a+.5+r()*(b-a-1),h=.5+r()*1.1;c.bl(x-.34,x+.34,0,h,.03,.3,[[.5,.1,.06],[.55,.38,.06],[.12,.28,.10],[.5,.47,.42],[.10,.16,.36]][r()*5|0],0)}c.bl(a,b,2.7,3.1,.03,.24,GR,0);c.bl((a+b)/2-.7,(a+b)/2+.7,2.58,2.64,.05,.2,[1,.95,.82],LU)}else for(let y=.12;y<3;y+=.24)c.bl(a,b,y,y+.05,.03,.07,[.30,.28,.24],0)}
    // persiana: láminas largas, algunas caídas, sobre estructura oscura
    for(let j=0;j<20;j++){const a=-A+.4+j*(2*A-.8)/20,b=a+(2*A-.8)/20;c.q([[a,6.1,-.35],[b,6.1,-.35],[b,H(b)-.1,-.35],[a,H(a)-.1,-.35]],[.10,.105,.11],0);c.q([[b,6.1,-.4],[a,6.1,-.4],[a,H(a)-.1,-.4],[b,H(b)-.1,-.4]],[.2,.2,.2],0);c.bl(a-.06,a+.06,6.1,H(a),-.3,-.1,GR,0)}
    for(let y=6.3;y<15.4;y+=.44){let x=y<9.2?A-.4:38*(1-((y-9.2)/6.4)**(1/.9));if(x<1)break;for(let a=-x;a<x-.3;){const b=min(x,a+5+r()*3);if(r()>.055){const k=.34+r()*.12;c.q([[a,y,.16],[b,y,.16],[b,y+.36,-.08],[a,y+.36,-.08]],[k,k*1.01,k*1.02],0)}a=b}}
    for(let j=0;j<20;j++){const a=-A+.4+j*(2*A-.8)/20,b=a+(2*A-.8)/20,p=c.p(a,H(a),-.2),q=c.p(b,H(b),-.2);g.cil(p,q,.16,.16,5,BL,0,false)}}
  for(const s of [-1,1]){const c=new Cara(g,[s*A,0,0],s*PI/2),n=14,w=2*B/n;c.placa(-B,B,-1,9,0,CR,0);c.bl(-B,B,3.2,3.45,0,.3,OC,0);c.bl(-B,B,5.5,5.75,0,.3,OC,0);c.bl(-B,B,8.6,9.05,0,.34,OC,0);c.bl(-B,B,-1,1,0,.1,VT,0);c.q([[B,-1,-.5],[-B,-1,-.5],[-B,9,-.5],[B,9,-.5]],CR,0);
    for(let j=0;j<n;j++){const a=-B+w*j,m=a+w/2;if(j%2===0)c.bl(max(-B,a-.22),a+.22,-1,8.6,0,.24,OC,0);if(j%4!==3){const ab=r()<.55;c.placa(m-1.7,m+1.7,0,2.75,.11,ab?[.045,.04,.036]:[.36,.34,.28],0);if(ab)for(let k=0;k<4;k++){const x=m-1.3+r()*2.6,h=.5+r()*.9;c.bl(x-.3,x+.3,0,h,.11,.36,[[.5,.1,.06],[.55,.38,.06],[.12,.28,.10],[.5,.47,.42]][r()*4|0],0)}else for(let y=.15;y<2.7;y+=.24)c.bl(m-1.7,m+1.7,y,y+.05,.11,.15,[.28,.26,.21],0);if(r()<.5){c.q([[m-2,2.75,1.3],[m+2,2.75,1.3],[m+2,3.15,.1],[m-2,3.15,.1]],[.42,.42,.42],0);c.q([[m+2,2.72,1.3],[m-2,2.72,1.3],[m-2,3.12,.1],[m+2,3.12,.1]],[.3,.3,.3],0)}}
      for(let k=0;k<9;k++)for(const y of [4.35,4.75])c.placa(m-1.8+k*.4,m-1.52+k*.4,y,y+.26,.02,[.05,.045,.04],0)}}
  return g}
// Sombrillas y carretas de fruta en el andén de las esquinas de la galería
function toldos(){const g=new G(),y0=alt(...GC),r=dado(5),c=[[.55,.07,.05],[.70,.45,.04],[.06,.28,.12],[.05,.18,.42],[.62,.60,.56]];for(const [a,b] of [[-36,40.4],[-31,40.5],[30,40.4],[35,40.5],[-33,-40.4],[24,-40.4],[43,-30],[43,-22]]){const [x,z]=gp(a,b);if(enCalzada(x,z,1.1))continue;const y=alt(x,z)-y0,X=x-GC[0],Z=z-GC[1],h=y+2.5;g.cil([X,y,Z],[X,h+.1,Z],.03,.03,6,GR);for(let i=0;i<8;i++){const t=i*PI/4,u=t+PI/4,A=[X+cos(t)*1.35,h-.45,Z+sin(t)*1.35],B=[X+cos(u)*1.35,h-.45,Z+sin(u)*1.35],k=c[(a*3+i%2*2+300)%5];g.tri(A,[X,h,Z],B,k,0);g.tri(A,B,[X,h-.03,Z],k.map(v=>v*.7),0)}g.caja(X,y+.62,Z+.1,1.5,.12,.9,[.36,.24,.13],0);for(const s of [-.6,.6])g.caja(X+s,y+.3,Z+.1,.08,.6,.7,[.3,.2,.11],0);for(let i=0;i<16;i++)g.caja(X-.62+i%8*.18,y+.76,Z-.15+(i>7?.42:0),.15,.16,.3,[[.60,.12,.04],[.68,.48,.05],[.20,.36,.05],[.62,.30,.03]][(i/2|0)%4],0,.75)}return g}
// Expreso Palmira: portal blanco de la calle 30 con rejas abiertas, taquillas y patio de buses
function expreso(ox,oz){const g=new G(),c=new Cara(g,[-410.6-ox,0,7-oz],PI+.0645),L=15.4,a=L/2;
  c.bl(-a,a,4.1,5.9,-1.4,.1,BL,0);c.bl(-a-.1,a+.1,5.9,6.2,-1.6,.3,GR,0);c.bl(-a,a,3.95,4.12,-1.4,.2,GR,0);
  for(const u of [-a+.3,-2.4,3,a-.3]){c.bl(u-.32,u+.32,-.6,4.1,-.7,.06,BL,0);c.bl(u-.34,u+.34,-.6,1.15,-.72,.09,MT,0)}
  // taquillas bajo techo a la izquierda del portón
  c.placa(-a+.6,-2.7,1,4.1,-5,[.62,.62,.60],0);c.placa(-a+.6,-2.7,-.3,1,-4.98,MT,0);for(const u of [-6,-4.2]){c.placa(u-.65,u+.65,1.15,2.3,-4.94,VD,VI);c.bl(u-.75,u+.75,1,1.12,-4.9,-4.5,CO,0)}c.bl(-6.9,-3.2,2.55,3,-4.95,-4.85,AZ,0);c.bl(-5.9,-4.2,2.62,2.93,-4.85,-4.8,[.75,.58,.02],0);
  // rejas negras abiertas
  for(const [u,s] of [[-2.1,1],[2.7,-1]])for(let k=0;k<14;k++){const d=-.7-k*.18;c.bl(u-.02,u+.02,.1,3.7,d-.02,d+.02,MT,0)}for(const u of [-2.1,2.7])for(const y of [.1,1.4,2.6,3.65])c.bl(u-.03,u+.03,y,y+.08,-3.1,-.7,MT,0);
  // bahía cubierta a la derecha
  c.q([[3.3,4.1,-9],[a-.5,4.1,-9],[a-.5,4.1,0],[3.3,4.1,0]],HU,0);c.q([[-a+.3,4.1,0],[-2.4,4.1,0],[-2.4,4.1,-9],[-a+.3,4.1,-9]],HU,0);c.q([[-a+.3,4.15,-9],[a-.3,4.15,-9],[a-.3,4.5,-1],[-a+.3,4.5,-1]],GR,0);c.q([[a-.3,4.14,-9],[-a+.3,4.14,-9],[-a+.3,4.1,-1],[a-.3,4.1,-1]].reverse(),HU,0);
  // muros del patio, piso de concreto y buses amarillos estacionados
  for(const [u,v] of [[a,20],[-a,35.5]])c.bl(u-.12,u+.12,-1,4,-v,-.4,[.60,.60,.57],0);c.bl(-a,a,-1,3.6,-35.7,-35.45,[.58,.58,.55],0);c.bl(-a,a,-.4,.05,-35.5,1.6,[.30,.30,.295],0);
  for(const [u,d] of [[5.2,-3.4],[.3,-22],[4.1,-23.5]]){const A=[.74,.52,.015];c.bl(u-1.15,u+1.15,.5,3,d-8,d,A,0);c.bl(u-1.17,u+1.17,1.65,2.6,d-7.6,d-.6,VD,VI);c.placa(u-1,u+1,1.3,2.65,d+.02,VD,VI);c.bl(u-1.16,u+1.16,.42,.7,d-8.02,d+.05,MT,0);c.bl(u-1.05,u+1.05,2.72,2.95,d,d+.04,AZ,0);for(const s of [-.8,.8]){c.bl(u+s-.17,u+s+.17,.82,1,d,d+.05,[1,.96,.85],0);for(const q of [d-1.7,d-6.2]){const p=c.p(u+s*1.25,.5,q),e=c.p(u+s*1.5,.5,q);g.cil(p,e,.46,.46,12,[.02,.02,.022])}}}
  // tablero con los nombres
  c.bl(-a+.5,a-2.2,4.45,5.75,.1,.2,BL,0);c.bl(-.6,2.6,4.45,5.75,.2,.23,[.035,.05,.10],0);c.bl(2.6,a-2.2,4.45,5.75,.2,.23,[.76,.60,.03],0);
  return [g,c]}
// Letras de colores de la plazoleta de la estación
function palabra(g){const x=-409.5,z=66,y=alt(x,z);const s='PALMIRA',K=['#e9c21d','#57a818','#1f9fd0','#2f6fc0','#c9302b','#e06a1b','#d6451e'];const b=new G();b.caja(0,.14,0,.9,.32,12.4,MT,0);g.mun.mon.pon(b,x,z,0,y);muroExtra(x,z-6,x,z+6,y+1.9);
  for(const lado of [1,-1])[...s].forEach((t,i)=>{const m=letra(t,1.75,2.5,K[i]);for(let k=0;k<5;k++){const q=k?m.clone():m;q.position.set(x+lado*(.05+k*.05),y+1.42,z+(lado>0?1:-1)*(5-i*1.62)*1);q.rotation.y=lado*PI/2;g.esc.add(q)}})}
// Andén ancho de losetas claras entre la clínica y la vía
function pisoClinica(g0){const ox=340,oz=-1425,g=new G(),y0=alt(ox,oz),a=BC[0],b=BC[1],L=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[u[1],-u[0]],P=(s,d)=>[a[0]+u[0]*s+n[0]*d,a[1]+u[1]*s+n[1]*d];for(let s=-2;s<L;s+=3)for(let d=-3;d<14.9;d+=1.5){const Q=[P(s,d),P(s+3,d),P(s+3,d+1.5),P(s,d+1.5)];if(Q.some(q=>enCalzada(q[0],q[1],.5)))break;if(s>8&&d>5&&(s/3|0)%5<2&&d<9)continue;const V=Q.map(q=>[q[0]-ox,alt(...q)-y0+.05,q[1]-oz]),k=((s/3+d/1.5)|0)%2?.47:.44;if((V[1][2]-V[0][2])*(V[2][0]-V[0][0])-(V[1][0]-V[0][0])*(V[2][2]-V[0][2])<0)V.reverse();g.cuad(...V,[k,k*.97,k*.9],0)}g0.mun.mon.pon(g,ox,oz,0,y0)}
export function emblemas2(g){pisoClinica(g);const mon=g.mun.mon,cerco=(P,h)=>P.forEach((p,i)=>{const q=P[(i+1)%P.length];muroExtra(...p,...q,alt(...p)+h)});
  {const ox=310,oz=-1430,y=alt(338,-1430);mon.pon(clinica(ox,oz),ox,oz,0,y+.03);cerco(TC,28);cerco(ancha(BC,-3.1),14);const a=BC[0],b=BC[1],n=[.987,.162],u=[-.162,.987],p=(t,d)=>[a[0]+(b[0]-a[0])*t+n[0]*d,a[1]+(b[1]-a[1])*t+n[1]*d];
    let q=p(.47,-1.5);pone(g,['CHRISTUS SINERGIA','Clínica Palma Real'],6,1.7,'#3d2d52',q[0]-u[0]*-6.4*1,y+2.3,q[1]-u[1]*-6.4*1,...n);q=p(.2,-2.95);pone(g,'URGENCIAS',7.5,1.2,'#b3202a',q[0],y+4,q[1],...n);
    const e=TC[2],f=TC[3],l=hypot(f[0]-e[0],f[1]-e[1]),k=9.2/l,N=[.9904,.1376];pone(g,'Clínica Palma Real',16,2.5,'#24479c',e[0]+(f[0]-e[0])*k+N[0]*1.06,y+20,e[1]+(f[1]-e[1])*k+N[1]*1.06,...N,1)}
  {const ox=1120,oz=-1125,y=alt(1119,-1115);mon.pon(cometa(ox,oz),ox,oz,0,y+.06);pisoCometa(g);cerco(SU,8);cerco(FI,8);cerco(DE,8);pone(g,'FITNESS24SEVEN',7.6,1.3,'#e08a1e',1116.5,y+13.6,-1075.7,0,1);muroExtra(1116,-1076,1117,-1076,y+6);for(const [a,b,c,d] of [[1131,1179,-1160.4,-1141],[1153,1179,-1138,-1122.2],[1131.5,1179,-1119,-1109.6],[1133.5,1178,-1100.2,-1085],[1135.5,1181.5,-1173.2,-1162.8],[1145,1175,-1186,-1175]])cerco([[a,c],[b,c],[b,d],[a,d]],4.5);
    pone(g,'Super Inter',8.4,2.3,'#c8202a',1119.2,y+7.4,-1137,1,0);pone(g,'Super Inter',7,1.9,'#c8202a',1079.2,y+6.9,-1150,-1,0);
    const a=FI[4],b=FI[3],n=[-.5581,.8298];pone(g,'FITNESS24SEVEN',6.2,.8,'#e08a1e',(a[0]+b[0])/2+n[0]*.3,y+8.25,(a[1]+b[1])/2+n[1]*.3,...n)}
  {const y=alt(...GC);mon.pon(galeria(),...GC,-.1494,y+.03);mon.pon(toldos(),...GC,0,y);cerco(GA,9);}
  {const ox=-410,oz=7,y=alt(-410,5),[m,c]=expreso(ox,oz);mon.pon(m,ox,oz,0,y+.03);const P=(a,d)=>{const p=c.p(a,0,d);return [p[0]+ox,p[2]+oz]},w=(a,b,h=4)=>muroExtra(...a,...b,y+h);w(P(7.7,-.3),P(7.7,-20));w(P(-7.7,-.3),P(-7.7,-35.5));w(P(-7.7,-35.5),P(7.7,-35.5));w(P(-7.4,-4.9),P(-2.7,-4.9));w(P(7.7,-20),P(7.7,-35.5));for(const [u,d] of [[5.2,-3.4],[.3,-22],[4.1,-23.5]]){w(P(u-1.1,d),P(u+1.1,d),3);w(P(u-1.1,d),P(u-1.1,d-8),3);w(P(u+1.1,d),P(u+1.1,d-8),3)}
    const n=[c.nx,c.nz],t=(s,W,h,k,a,o)=>{const p=c.p(a,5.1,.25);pone(g,s,W,h,k,p[0]+ox,y+.03+5.1+(o||0),p[2]+oz,...n)};t('expreso palmira',5.4,1.05,'#1d3b2c',-4);t('S26',2.2,1.15,'#e6c31a',1);t('mettro',2.5,.95,'#20304e',4.05)}
  palabra(g)}
