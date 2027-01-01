// Unicentro (carrera 39) y Hospital Raúl Orejuela Bueno, modelados a mano mirando fotos con fecha: Unicentro 2020, 2021 y 2026; hospital octubre de 2021.
// La huella sale de los datos abiertos. Los nombres van en letra corriente, sin logotipos. No se copian imágenes.
import {M,alt,muroExtra,enCalzada} from './datos.js';
import {Cara} from './monumentos.js';
import {G} from './vehiculos.js';
import {letra} from './colegios.js';
import {prisma,ancha} from './llanogrande.js';
const {PI,hypot,round,max,atan2}=Math,LA=1,PD=2,VI=4,LU=5;
const BL=[.80,.79,.76],HU=[.70,.69,.66],GR=[.50,.51,.52],NA=[.74,.27,.05],VD=[.03,.036,.045],MT=[.10,.10,.105],LAD=[.43,.185,.115],LA2=[.37,.155,.10],CO=[.58,.56,.52],NG=[.05,.05,.055];
const lee=s=>s.split(' ').map(p=>p.split(',').map(Number));
const U1=lee('-1108.3,-1457.3 -1105.8,-1445 -1112.8,-1444.7 -1114.5,-1452.8 -1156.1,-1446.8 -1162.2,-1442.3 -1165.3,-1435.5 -1166.5,-1409 -1164.4,-1389 -1161,-1370.3 -1155.8,-1357.3 -1147.7,-1348.2 -1141.2,-1345.1 -1140.7,-1335.1 -1163.7,-1334 -1231.7,-1330.5 -1235,-1397 -1247,-1396.4 -1250.2,-1460.3 -1210.6,-1462.3 -1208.7,-1424.3 -1193.3,-1425.2 -1195.3,-1464.6 -1181.5,-1477.3 -1114.2,-1487.1');
const U2=lee('-1147.2,-1372.6 -1151.8,-1379.7 -1153.9,-1393.2 -1155.2,-1409.2 -1155.1,-1425.2 -1154.5,-1433.2 -1121.7,-1433.7 -1119.2,-1417.8 -1117.9,-1401.8 -1118,-1385.8 -1119,-1379.9 -1123.8,-1372.5 -1131.5,-1368.5 -1140,-1368.7');
const H1=lee('213.2,-1028.5 200.6,-960.9 192.9,-952.7 180.2,-955.9 168.9,-948.8 175.8,-940 180.9,-941.5 196.4,-939 192.8,-919.3 182.8,-920.9 181.1,-911 171.2,-912.6 142.9,-954.5 143.9,-964.4 156.3,-962.4 163.3,-961.5 174.7,-973 159.7,-975.5 162.7,-994 155.3,-965 140.6,-967.5 148.4,-1014.9 167.2,-1009.8 175.8,-1010.4 179.8,-1034');
const H2=lee('193.7,-1080.5 190.6,-1064.5 198.5,-1063.2 201.5,-1079.3 213.7,-1077.3 312.4,-1060 306.6,-1022.9 299.3,-981 219.4,-995.3 225.2,-1027.5 214.8,-1029.4 219.3,-1055.2 209,-1059.9 199.6,-1058.4 190.3,-1063 154.3,-1066.3 155.3,-1072.2 169.7,-1069.7 171.8,-1080.5');
const area=P=>P.reduce((a,p,i)=>{const q=P[(i+1)%P.length];return a+p[0]*q[1]-q[0]*p[1]},0);
// Recorre las paredes de una huella: cara local con la normal hacia la calle y su largo
function caras(g,P,f){const s=area(P)>0?1:-1;P.forEach((p,i)=>{const q=P[(i+1)%P.length],X=q[0]-p[0],Z=q[1]-p[1],L=hypot(X,Z);f(new Cara(g,[(p[0]+q[0])/2,0,(p[1]+q[1])/2],atan2(Z*s,-X*s)),L,i,(p[0]+q[0])/2,(p[1]+q[1])/2)})}
const pone=(g,t,w,h,c,x,y,z,nx,nz)=>{const m=letra(t,w,h,c);m.position.set(x,y,z);m.rotation.y=atan2(nx,nz);g.esc.add(m)};
export function sitioEmblemas(M){M.reemplazo.push([-1252,-1490,-1104,-1490,-1078,-1372,-1078,-1328,-1252,-1328],[150,-992,198,-992,198,-940,150,-940],[215,-1052,250,-1060,250,-1030,215,-1030]);
  for(const l of M.lugares)if(l.x>-1252&&l.x<-1078&&l.z>-1490&&l.z<-1328||l.x>140&&l.x<216&&l.z>-1035&&l.z<-910)l.fu=1;
  const q=(P,x,z)=>{let d=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])d=!d;return d};M.arboles=M.arboles.filter(t=>![U1,U2,U3,H1,H2].some(P=>q(P,t.x,t.z)))}
const U3=lee('-1090.7,-1371 -1087.3,-1363.3 -1080.5,-1335.1 -1120.5,-1333.1 -1121,-1345 -1106,-1362 -1103,-1384 -1110.6,-1433.8 -1102.6,-1434.3 -1092.3,-1384.2');
const mueve=(P,ox,oz)=>P.map(([x,z])=>[x-ox,z-oz]);
function unicentro(ox,oz){const g=new G(),A=mueve(U1,ox,oz),B=mueve(U2,ox,oz),C=mueve(U3,ox,oz);
  // muros altos y ciegos de panel claro, con remate y zócalo
  for(const [P,h,c] of [[A,10.4,BL],[C,8.6,BL]]){prisma(g,P,-1,h,c,PD,HU);prisma(g,ancha(P,.12),h-.55,h+.25,GR,0,null);prisma(g,ancha(P,.07),-1,.55,CO,PD,null);
    caras(g,P,(c,L)=>{const n=round(L/6);for(let i=1;i<n;i++)c.bl(-L/2+L*i/n-.04,-L/2+L*i/n+.04,.6,h-.6,0,.05,HU,0)})}
  // nave central con lucernario
  prisma(g,B,-1,12.2,HU,PD,GR);prisma(g,ancha(B,.1),9.2,11.4,VD,VI,null);prisma(g,ancha(B,.5),11.9,12.5,BL,0,BL);for(let i=0;i<7;i++)g.caja(-1137-ox,12.9,-1426+i*8-oz,22,.9,2.6,VD,VI);
  for(let i=0;i<14;i++)g.caja(-1240+(i%5)*17-ox,11.1,-1388+((i/5)|0)*17-oz,3.6,1.6,2.4,GR,0);
  // bloque alto del cine, con persiana vertical gris
  g.caja(-1118-ox,6.3,-1471-oz,19,14.6,25,HU,PD);{const c=new Cara(g,[-1108.5-ox,0,-1471-oz],PI/2);c.bl(-3.2,.6,1,13,0,.12,GR,0);for(let i=0;i<30;i++)c.bl(-3.1,.5,1.2+i*.39,1.36+i*.39,.12,.24,[.36,.37,.38],0);c.bl(-12.6,12.6,13.2,13.8,-.1,.16,BL,0)}
  // muro naranja con el nombre
  {const c=new Cara(g,[-1102.6-ox,0,-1434.3-oz],0);void c;const a=[-1102.6,-1434.3],b=[-1097.9,-1411.5],L=hypot(b[0]-a[0],b[1]-a[1]),k=new Cara(g,[(a[0]+b[0])/2-ox,0,(a[1]+b[1])/2-oz],atan2(.979,-.202));k.bl(-L/2,L/2,-.5,9.6,-.2,.32,NA,PD);k.bl(-L/2,L/2,9.5,9.75,-.25,.4,BL,0)}
  // portal blanco de la entrada y puertas de vidrio al fondo
  {const c=new Cara(g,[-1107-ox,0,-1439.6-oz],atan2(.985,-.17));c.bl(-6.4,6.4,5.1,6.5,-9,5.2,BL,0);c.bl(-6.3,6.3,5.02,5.1,-8.9,5.1,[.93,.90,.82],LU);for(const s of [-1,1])c.bl(s*5.9-.5,s*5.9+.5,-.5,5.1,3.9,5,BL,0);c.placa(-6.2,6.2,0,5.1,-7.5,VD,VI);for(let i=0;i<=8;i++)c.bl(-6.2+i*1.55-.05,-6.2+i*1.55+.05,0,5.1,-7.5,-7.38,MT,0);c.bl(-6.2,6.2,2.5,2.62,-7.5,-7.36,MT,0);c.bl(-6.4,6.4,-.5,.07,-7.6,6,[.50,.49,.46],PD);for(const s of [-.5,.5])c.bl(s*5-.9,s*5+.9,-.3,.5,5.6,6.5,CO,PD)}
  // jardinera de la fachada
  {let r=5;const q=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<260;i++){const t=q(),x=-1096.6+t*10.2-ox+q()*.9,z=-1409+t*49-oz,a=q()*6.28,l=.35+q()*.5,k=.7+q()*.7,co=[.05*k,.13*k,.035*k];g.cuad([x,0,z],[x+Math.cos(a+.4)*l*.5,l,z+Math.sin(a+.4)*l*.5],[x+Math.cos(a)*l,l*.9,z+Math.sin(a)*l],[x+Math.cos(a-.4)*l*.5,l,z+Math.sin(a-.4)*l*.5],co,0)}}
  return g}
function hospital(ox,oz){const g=new G(),e=3.5;
  const cuerpo=(P0,N,T)=>{const P=mueve(P0,ox,oz),H=N*e+.7;prisma(g,P,-1,H,LAD,LA,CO);prisma(g,ancha(P,.12),H-.1,H+.55,LA2,LA,null);prisma(g,ancha(P,.2),H+.5,H+.68,CO,0,null);prisma(g,ancha(P,.08),-1,.6,CO,PD,null);
    caras(g,P,(c,L,i)=>{for(let k=0;k<N;k++){const y=k*e;if(k)c.bl(-L/2,L/2,y-.06,y+.12,0,.07,CO,0);if(L<3.4)continue;const n=max(1,round(L/3.7)),w=L/n;for(let j=0;j<n;j++){const m=-L/2+w*(j+.5),b=Math.min(1.15,w*.34);if((i*7+j*3+k*5)%T===0)continue;c.placa(m-b,m+b,y+1.05,y+2.65,.02,VD,VI);c.bl(m-b-.08,m+b+.08,y+2.65,y+2.8,0,.16,CO,0);c.bl(m-b-.12,m+b+.12,y+.92,y+1.05,0,.2,CO,0);for(const u of [-b,0,b])c.bl(m+u-.035,m+u+.035,y+1.05,y+2.65,0,.08,[.72,.72,.70],0)}for(let j=0;j<=n;j+=2)c.bl(-L/2+w*j-.22,-L/2+w*j+.22,0,H,0,.2,LA2,LA)}})};
  cuerpo(H1,4,97);cuerpo(H2,1,11);
  // torre de la escalera y cubiertas inclinadas que se ven por encima
  g.caja(187-ox,9,-985-oz,9,18,11,LAD,LA);g.caja(187-ox,18.1,-985-oz,9.6,.4,11.6,CO,0);for(const [x,z,w,l] of [[183,-1005,18,22],[186,-970,14,13]]){const X=x-ox,Z=z-oz;g.cuad([X-w/2,14.9,Z+l/2],[X+w/2,14.9,Z+l/2],[X+w/2,17.3,Z-l/2],[X-w/2,17.3,Z-l/2],[.42,.17,.10],3);g.tri([X+w/2,14.9,Z+l/2],[X+w/2,14.9,Z-l/2],[X+w/2,17.3,Z-l/2],LAD,LA);g.tri([X-w/2,14.9,Z-l/2],[X-w/2,14.9,Z+l/2],[X-w/2,17.3,Z-l/2],LAD,LA);g.caja(X,16.1,Z-l/2,w,2.4,.2,LAD,LA)}
  return g}
// Reja negra sobre muro bajo con postes de ladrillo; se abre en la entrada y nunca pisa la vía
function reja(ox,oz){const g=new G(),L=[[217.4,-1027],[205.2,-959],[201.5,-938.5],[197.4,-916]],V=[];for(let i=0;i<3;i++){const a=L[i],b=L[i+1],l=hypot(b[0]-a[0],b[1]-a[1]),n=round(l/3);for(let k=0;k<n;k++){const P=t=>[a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n],p=P(k),q=P(k+1),m=[(p[0]+q[0])/2,(p[1]+q[1])/2];if([p,m,q].some(o=>enCalzada(o[0],o[1],.5))||m[1]>-957&&m[1]<-946)continue;const y=alt(...m)-alt(ox,oz),c=new Cara(g,[m[0]-ox,y,m[1]-oz],atan2(-(q[1]-p[1]),q[0]-p[0])+PI),w=hypot(q[0]-p[0],q[1]-p[1]);c.bl(-w/2,w/2,-.4,.5,-.1,.1,LAD,LA);c.bl(-w/2-.2,-w/2+.2,-.4,2.5,-.2,.2,LA2,LA);c.bl(-w/2-.25,-w/2+.25,2.5,2.62,-.25,.25,CO,0);for(const u of [.75,2.1])c.bl(-w/2,w/2,u,u+.05,-.03,.03,NG,0);for(let j=1;j<16;j++)c.bl(-w/2+w*j/16-.014,-w/2+w*j/16+.014,.5,2.3,-.014,.014,NG,0);V.push([p,q])}}return [g,V]}
export function emblemas(g){const mon=g.mun.mon,cerco=(P,h)=>P.forEach((p,i)=>{const q=P[(i+1)%P.length];muroExtra(...p,...q,alt(...p)+h)});
  {const ox=-1150,oz=-1410,y=alt(-1106,-1440);mon.pon(unicentro(ox,oz),ox,oz,0,y+.04);cerco(U1,10);cerco(U2,12);cerco(U3,8);muroExtra(-1113.6,-1433,-1115.6,-1446,y+6);
    pone(g,'Unicentro',13,2.5,'#2f7d3a',-1099.75,y+7.1,-1422.9,.979,-.202);pone(g,'Cinemark',9.5,1.9,'#b3202a',-1108.1,y+10.6,-1477.2,1,0);pone(g,'Entrada 1',3.6,.62,'#3c4247',-1101.7,y+5.8,-1440.5,.985,-.17)}
  {const ox=185,oz=-970,y=alt(204,-950);mon.pon(hospital(ox,oz),ox,oz,0,y+.04);cerco(H1,15);cerco(H2,5);const [r,V]=reja(ox,oz);mon.pon(r,ox,oz,0,alt(ox,oz));V.forEach(([p,q])=>muroExtra(...p,...q,alt(...p)+2.4));
    const a=[200.6,-960.9],b=[213.2,-1028.5],l=hypot(b[0]-a[0],b[1]-a[1]),n=[.983,.183];pone(g,'Hospital Raúl Orejuela Bueno',17,1.25,'#f2efe6',(a[0]*.72+b[0]*.28)+n[0]*.26,y+13.2,(a[1]*.72+b[1]*.28)+n[1]*.26,...n);
    const m=letra('Consulta externa',6.4,1.15,'#ffffff','#d9861a');m.position.set(a[0]*.9+b[0]*.1+n[0]*.3,y+3.55,a[1]*.9+b[1]*.1+n[1]*.3);m.rotation.y=atan2(...n);g.esc.add(m)}}
