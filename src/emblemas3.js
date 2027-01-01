// Alcaldía, antigua Alcaldía, Teatro Materón, Éxito de la calle 29, Palacio de Justicia y Coliseo cubierto, modelados a mano
// mirando fotos con fecha: Alcaldía 2020, 2021 y 2022; antigua Alcaldía 2021 y 2022; teatro 2022; Éxito 2022; Palacio 2021;
// Coliseo 2025. Lo que esas fotos no dejan ver es aproximado. Los nombres van en letra corriente. No se copian imágenes.
import {M,alt,muroExtra,enCalzada} from './datos.js';
import {Cara} from './monumentos.js';
import {G} from './vehiculos.js';
import {prisma,ancha} from './llanogrande.js';
import {PI,hypot,round,max,min,abs,cos,sin,LA,PD,TE,VI,LU,BL,HU,CO,GR,VD,VV,MT,BQ,AZ,lee,mueve,caras,losa,pone,dado} from './emblemas2.js';
const CA=[.68,.56,.41],CM=[.75,.63,.46],PI_=[.36,.27,.18],LI=[.72,.62,.44],LD=[.47,.20,.095],MO=[.30,.085,.07],AC=[.74,.60,.33],RJ=[.30,.075,.04];
const AA=lee('-96.4,17.9 -95.8,13.9 -92.9,14.4 -88.6,-14.8 -74,-12.3 -74.3,-9.7 -55.4,-7.8 -60.3,22.7');
const TM=lee('61.9,3.8 64.7,-17.1 74.8,-15.8 101,-12.4 98.6,7.8'),EX=lee('346.7,202.1 364.1,204.4 360.1,221.7 355.6,240.8 340.9,238.9'),PJ=lee('-58.6,714.5 -63.3,749.4 -69.3,785.2 -73.2,788.1 -95.8,785.1 -82.4,710.1');
// Marcos girados: Alcaldía y Coliseo
const marco=(x,z,h)=>{const c=cos(h),s=sin(h);return Object.assign((a,b)=>[x+a*c+b*s,z-a*s+b*c],{x,z,h,n:(a,b)=>[a*c+b*s,-a*s+b*c]})};
const AL=marco(14.5,66,-.165),CL=marco(-902,209.5,-.247);
const ALC=lee('-6.7,45.5 17.4,49.8 18.2,55.2 32.5,58.1 31.7,63.5 39.2,64.8 31.1,105 20.9,103.1 20,109.2 3.3,106.2 4.3,99 -22.9,94 -20.2,78.3 -21.2,76 -21,68 -17.5,61.2 -17.1,60.1 -10.3,61.4');
const CO_=[[-31,-29],[-12,-29],[-14,-38],[10,-38],[8,-29],[27,-29],[27,12],[19,12],[19,36],[-23,36],[-23,12],[-31,12]].map(p=>CL(...p));
export function sitioEmblemas3(M){const pl=P=>P.flat();M.reemplazo.push(pl(ALC),pl(ancha(AA,.5)),pl(ancha(TM,.5)),pl(ancha(EX,.6)),pl(ancha(PJ,.6)),pl(ancha(CO_,1)));
  const q=(P,x,z)=>{let d=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])d=!d;return d},S=[ALC,AA,TM,EX,PJ,ancha(CO_,3)];
  M.arboles=M.arboles.filter(t=>!S.some(P=>q(P,t.x,t.z))&&hypot(t.x-357.6,t.z-200)>2);
  for(const l of M.lugares)if(/^(CAMP|Chaman Malagan|Alcaldía de Palmira|Concejo de Palmira|DGMA Palmira|ÉXITO PALMIRA|Mueblería La América|Palacio municipal de justicia|Palacio De Justicia Palmira|Coliseo Ramón)/.test(l.n)&&S.some(P=>q(ancha(P,4),l.x,l.z)))l.fu=1}
function alcaldia(){const g=new G(),W=25,D=15,y0=5.2,f=3.3,n=9,T=y0+8*f,H=T+5;
  g.caja(0,(y0+H)/2+.3,0,W-.1,H-y0-.6,D-2.6,CA,0);for(const s of [-1,1])g.caja(s*(W/2-.5),(y0+H)/2,0,1,H-y0,D,CA,0);g.caja(0,H-2.4,0,W,4.8,D,CA,0);g.caja(0,y0+.45,0,W,.9,D,CM,0);g.caja(0,y0-.02,0,W,.06,D,[.45,.38,.28],0);
  for(const s of [-1,1]){const c=new Cara(g,[0,0,s*D/2],s>0?0:PI),m=1.9,w=(W-2*m)/n;c.bl(-W/2,-W/2+m,y0,H,-1.2,0,CA,0);c.bl(W/2-m,W/2,y0,H,-1.2,0,CA,0);
    for(let k=0;k<8;k++){const y=y0+k*f;c.bl(-W/2+m,W/2-m,y+.1,y+1.35,-1.2,-.02,k?CA:CM,0);c.q([[-W/2+m,y+1.35,-.02],[W/2-m,y+1.35,-.02],[W/2-m,y+1.62,-1.15],[-W/2+m,y+1.62,-1.15]],CM,0);
      for(let j=0;j<n;j++){const a=-W/2+m+w*j;c.placa(a+.3,a+w-.3,y+1.55,y+f,-1.12,VD,VI);c.bl(a+w/2-.035,a+w/2+.035,y+1.55,y+f,-1.12,-1.05,GR,0);c.bl(a+.3,a+w-.3,y+2.55,y+2.6,-1.12,-1.06,GR,0)}}
    for(let j=0;j<=n;j++){const a=-W/2+m+w*j;c.bl(a-.24,a+.24,y0,T+.3,-1.2,.0,CA,0)}}
  for(const s of [-1,1]){const c=new Cara(g,[s*W/2,0,0],s*PI/2),a=s*3.6;c.placa(a-.8,a+.8,y0+1,T-1,.02,[.10,.09,.08],0);for(let y=y0+1.3;y<T-1;y+=.62)c.bl(a-.8,a+.8,y,y+.2,.02,.1,CM,0);for(let u=-.8;u<=.81;u+=.4)c.bl(a+u-.05,a+u+.05,y0+1,T-1,.02,.12,CM,0)}
  // vestíbulo abierto: macizos de piedra, vidrio al fondo y puerta
  g.caja(-9.3,y0/2-.4,.6,5.4,y0+.8,D-2.6,PI_,PD);g.caja(9.6,y0/2-.4,.6,4.8,y0+.8,D-2.6,PI_,PD);const c=new Cara(g,[0,0,0],PI);c.placa(-7.2,6.6,0,y0,1.6,VV,VI);for(let i=0;i<=9;i++)c.bl(-7.2+i*1.53-.05,-7.2+i*1.53+.05,0,y0,1.6,1.7,MT,0);c.bl(-7.2,6.6,2.5,2.62,1.6,1.72,MT,0);for(let i=0;i<4;i++)g.caja(-5+i*3.4,y0-.1,-4.8,1.5,.06,.18,[1,.95,.85],LU);
  for(const s of [-1,1]){g.caja(s*(W/2+1.2),.55,-D/2-1.6,s>0?7:6,1.5,.4,PI_,PD);g.caja(s*(W/2+1.2),1.34,-D/2-1.6,s>0?7.1:6.1,.1,.5,LI,0)}
  g.caja(0,H+.15,0,W-1,.35,D-1,[.5,.47,.42],0);g.caja(3,H+1.5,1,8,2.6,6,CA,0);g.cil([5,H+2.6,1],[5,H+10,1],.07,.03,5,GR,0);
  // espejo de agua azul y astas con banderas al frente
  g.caja(-3,.25,-D/2-6.5,10,.9,3.4,[.055,.17,.36],0);g.caja(-3,.72,-D/2-6.5,9.4,.04,2.8,[.10,.28,.36],VI);
  for(const [i,B] of [[[.06,.30,.10],[.74,.73,.70],[.70,.56,.05]],[[.72,.52,.02],[.03,.08,.34],[.50,.03,.04]],[[.15,.38,.58],[.74,.73,.70],[.15,.38,.58]]].entries()){const x=-6+i*3,z=-D/2-4.2;g.cil([x,0,z],[x,9.5,z],.06,.04,7,BL,0);for(let k=0;k<3;k++)for(const s of [0,1]){const a=[x+.07+k*.34,9.2-k*.28,z+.12*(k%2)],b=[x+.41+k*.34,8.92-k*.28,z+.12*((k+1)%2)],u=[a[0],a[1]-2.7,a[2]],v=[b[0],b[1]-2.6,b[2]];s?g.cuad(u,v,b,a,B[k],0):g.cuad(v,u,a,b,B[k],0)}}
  // Concejo: cuerpo bajo sobre la carrera 29, con alero corrido y relieve hacia la plazoleta
  g.caja(16.4,4.5,21.9,12.8,10,26.4,CM,0);g.caja(16.4,9.6,21.9,13.2,.3,26.8,[.55,.47,.36],0);for(let i=0;i<9;i++)g.caja(16.4,9.95,11+i*2.8,8,.5,.9,HU,0);g.caja(18.2,2.1,2.1,11.2,6.4,13.9,PI_,PD);g.caja(18.2,5.4,2.1,11.5,.3,14.2,CM,0);
  {const c=new Cara(g,[10,0,21.9],-PI/2);c.placa(-12.6,12.6,.1,2.7,.03,VV,VI);c.placa(-12.6,12.6,3.9,5.1,.03,VD,VI);c.bl(-13.2,13.2,2.75,3.95,0,1.9,CM,0);for(let i=0;i<=12;i++)c.bl(-12.6+i*2.1-.06,-12.6+i*2.1+.06,.1,2.7,.03,.12,MT,0);for(const u of [-8.4,0,8.4])c.bl(u-.2,u+.2,-.3,2.75,1.3,1.7,CM,0);
    const r=dado(41);c.bl(-6.5,7,5.9,8.9,0,.05,[.66,.57,.45],0);for(let i=0;i<46;i++){const a=-6+r()*12,b=6.1+r()*2.1,w=.25+r()*.9,h=.15+r()*.6;c.bl(a,a+w,b,b+h,.05,.1+r()*.05,r()<.5?[.58,.49,.38]:[.72,.64,.53],0)}
    const e=new Cara(g,[22.8,0,21.9],PI/2);e.bl(-13.2,13.2,2.75,3.6,0,.5,CM,0);for(let i=0;i<10;i++){const a=-12.4+i*2.55;e.placa(a,a+1.9,.5,2.5,.03,VD,VI);e.placa(a,a+1.9,4.6,6.1,.03,VD,VI);e.bl(a-.1,a+2,4.45,4.6,0,.16,BL,0)}}
  // plazoleta de ladrillo con pileta, busto y materas
  {const r=dado(17);for(let x=-30;x<10;x+=2)for(let z=8;z<36;z+=2){const [X,Z]=AL(x+1,z+1);let d=false;for(let i=0,j=ALC.length-1;i<ALC.length;j=i++)if((ALC[i][1]>Z)!==(ALC[j][1]>Z)&&X<(ALC[j][0]-ALC[i][0])*(Z-ALC[i][1])/(ALC[j][1]-ALC[i][1])+ALC[i][0])d=!d;if(!d)continue;const k=.88+r()*.2;g.cuad([x,.05,z],[x,.05,z+2],[x+2,.05,z+2],[x+2,.05,z],[.37*k,.135*k,.07*k],LA)}}
  for(let x=-16;x<16;x+=2)for(let z=-16;z<-4;z+=2)g.cuad([x,.04,z],[x,.04,z+2],[x+2,.04,z+2],[x+2,.04,z],((x+z)/2)%3?[.40,.37,.33]:[.34,.17,.12],0);
  g.caja(-14,.2,24,7,.7,5,[.055,.19,.40],0);g.caja(-14,.56,24,6.4,.04,4.4,[.08,.30,.40],VI);g.caja(1,.3,18,2.2,.7,2.2,[.37,.14,.07],LA);g.caja(1,1.3,18,.55,1.5,.55,BL,0);g.cil([1,2.05,18],[1,2.5,18],.2,.14,8,[.72,.70,.64],0);
  for(const [x,z] of [[-18,12],[-8,12],[-18,31],[-8,31]]){g.cil([x,0,z],[x,.7,z],.35,.5,9,[.42,.17,.09],0);for(let i=0;i<9;i++){const t=i*.7,X=x+cos(t)*.9,Z=z+sin(t)*.9;g.tri([x,.7,z],[X,1.7+(i%3)*.25,Z],[x+cos(t+.35)*.5,1.2,z+sin(t+.35)*.5],[.05,.15,.04],0);g.tri([x,.7,z],[x+cos(t+.35)*.5,1.2,z+sin(t+.35)*.5],[X,1.7+(i%3)*.25,Z],[.06,.18,.05],0)}}
  return g}
// Antigua Alcaldía: tres pisos republicanos, blanco sobre amarillo, con balcones de balaustre
function antigua(ox,oz){const g=new G(),P=mueve(AA,ox,oz),Y=[0,5.3,10.1,14.5],Z=[.33,.36,.40],SH=[.30,.33,.34];prisma(g,P,-1,14.9,AC,0,[.42,.40,.37]);
  const reja=(c,a,w,y)=>{c.bl(a-w/2,a+w/2,y-.16,y,0,.62,BL,0);c.bl(a-w/2,a+w/2,y+.95,y+1,.56,.61,MT,0);for(let u=-w/2;u<=w/2+.01;u+=.16)c.bl(a+u-.012,a+u+.012,y,y+.95,.57,.6,MT,0)};
  const piedra=(c,a,w,y)=>{c.bl(a-w/2,a+w/2,y-.3,y,0,1,BL,0);c.baranda(a-w/2,a+w/2,y,.86,1,BL);for(const s of [-1,1])c.q([[a+s*(w/2-.3)-.2,y-1.3,.05],[a+s*(w/2-.3)+.2,y-1.3,.05],[a+s*(w/2-.3)+.2,y-.3,.9],[a+s*(w/2-.3)-.2,y-.3,.9]],BL,0)};
  caras(g,P,(c,L,i)=>{if(i!==6&&i!==7){c.bl(-L/2,L/2,14.5,15.2,0,.12,BL,0);return}const n=round(L/2.81),w=L/n,ce=(n-1)/2;
    c.bl(-L/2,L/2,-.6,1,0,.22,Z,0);c.bl(-L/2-.2,L/2+.2,4.75,5.15,0,.42,BL,0);c.bl(-L/2-.1,L/2+.1,4.5,4.75,0,.24,BL,0);c.bl(-L/2-.2,L/2+.2,9.6,9.95,0,.4,BL,0);c.bl(-L/2-.35,L/2+.35,14.15,14.65,0,.62,BL,0);c.bl(-L/2-.15,L/2+.15,13.85,14.15,0,.3,BL,0);for(let u=-L/2;u<L/2;u+=.45)c.bl(u,u+.2,13.9,14.15,.3,.52,BL,0);
    c.bl(-L/2,L/2,14.65,15.05,-.3,.1,BL,0);c.bl(-L/2,L/2,15.75,15.95,-.3,.14,BL,0);for(let u=-L/2+.2;u<L/2;u+=.36)c.bl(u-.07,u+.07,15.05,15.75,-.16,-.02,BL,0);
    for(let j=0;j<=n;j++){const a=max(-L/2+.3,min(L/2-.3,-L/2+w*j));for(let k=0;k<3;k++){c.bl(a-.3,a+.3,Y[k]+(k?0:1),Y[k+1]-.7,0,.2,BL,0);c.bl(a-.38,a+.38,Y[k+1]-1.05,Y[k+1]-.7,0,.3,BL,0);if(k===0)c.bl(a-.36,a+.36,1,1.5,0,.3,BL,0)}c.bl(a-.28,a+.28,14.65,16.25,-.34,.18,BL,0)}
    for(let j=0;j<n;j++){const a=-L/2+w*(j+.5),pu=j===ce||j===1||j===n-3;
      if(pu){c.arco(a,.05,1.5,3.9,.03,[.17,.19,.20],0);c.marco(a,.05,1.5,3.9,.26,0,.2,BL,0);c.bl(a-.03,a+.03,.1,3.1,.03,.09,MT,0);c.bl(a-.72,a+.72,2.7,2.8,.03,.1,Z,0)}else{c.arco(a,1.25,1.35,2.75,.03,SH,0);c.marco(a,1.25,1.35,2.75,.24,0,.18,BL,0);for(let y=1.5;y<3.3;y+=.22)c.bl(a-.62,a+.62,y,y+.1,.03,.07,[.22,.24,.25],0);c.bl(a-.03,a+.03,1.3,3.9,.03,.1,BL,0);c.bl(a-.9,a+.9,1.08,1.25,0,.24,BL,0)}
      c.arco(a,5.9,1.25,2.75,.03,SH,0);c.marco(a,5.9,1.25,2.75,.22,0,.18,BL,0);for(let y=6.1;y<7.9;y+=.22)c.bl(a-.57,a+.57,y,y+.1,.03,.07,[.22,.24,.25],0);c.bl(a-.03,a+.03,5.9,8.5,.03,.1,BL,0);c.bl(a-.6,a+.6,5.3,5.72,0,.12,BL,0);c.bl(a-.18,a+.18,8.6,8.95,0,.28,BL,0);
      c.placa(a-.58,a+.58,10.35,12.95,.03,SH,0);for(const s of [-1,1])c.bl(a+s*.7-.12,a+s*.7+.12,10.2,13.05,0,.18,BL,0);c.bl(a-.95,a+.95,13.05,13.3,0,.3,BL,0);c.bl(a-.03,a+.03,10.35,12.95,.03,.09,BL,0);for(let y=10.6;y<12.8;y+=.24)c.bl(a-.55,a+.55,y,y+.1,.03,.07,[.22,.24,.25],0);
      if(j===1||j===n-2||j===ce)reja(c,a,1.9,10.2)}
    const t=w*2-.3;piedra(c,-L/2+w,t,5.55);piedra(c,L/2-w,t,5.55);if(n%2)piedra(c,0,w-.3,5.55)});
  for(const [x,z] of [[-70,2],[-80,-4],[-84,10]])g.caja(x-ox,15.3,z-oz,3,1.4,2.4,[.55,.52,.46],0);return g}
// Teatro Materón: frente blanco déco con ventanal de persianas rojizas y marquesina curva
function teatro(ox,oz){const g=new G(),P=mueve(TM,ox,oz);prisma(g,P,-1,13,[.62,.60,.56],0,[.16,.22,.36]);
  caras(g,P,(c,L,i)=>{if(i!==0)return;const a=L/2;c.bl(-a,a,4.4,16.2,-4,.3,BL,0);c.bl(-a+1.2,a-1.2,16.2,16.6,-4,.3,BL,0);c.q([[a,-1,-4],[-a,-1,-4],[-a,16.2,-4],[a,16.2,-4]],BL,0);
    // ventanal
    c.placa(-3.55,3.55,7.2,14.2,.33,[.62,.61,.58],0);for(let j=0;j<3;j++)for(let k=0;k<3;k++){const u=-3.3+j*2.24,y=[7.3,9.85,12.4][k],h=k===2?1.6:2.35;c.placa(u,u+2.1,y,y+h,.36,RJ,0);for(let v=y+.1;v<y+h-.08;v+=.17)c.bl(u+.06,u+2.04,v,v+.07,.36,.41,[.40,.115,.06],0);for(const q of [.68,1.38])c.bl(u+q,u+q+.06,y,y+h,.36,.43,[.24,.055,.03],0)}
    for(const u of [-3.55,-1.14,1.1,3.4])c.bl(u,u+.15,7.2,14.15,.3,.52,BL,0);for(const y of [9.65,12.2,14])c.bl(-3.55,3.55,y,y+.2,.3,.52,BL,0);
    c.bl(-4.3,4.3,6.75,6.95,.3,1.15,GR,0);c.bl(-4.2,4.2,7.75,7.81,1.05,1.1,MT,0);for(let u=-4.2;u<=4.21;u+=.2)c.bl(u-.012,u+.012,6.95,7.75,1.06,1.09,MT,0);
    // ranuras a los lados
    for(const s of [-1,1])for(let k=0;k<8;k++){const u=s*(a-2.1);c.placa(u-.85,u+.85,7+k*1.02,7.5+k*1.02,.32,[.055,.055,.06],0);c.bl(u-.9,u+.9,6.92+k*1.02,7+k*1.02,.3,.4,HU,0)}
    // marquesina curva
    const n=14,y=u=>4.55+.5*(1-(u/(a-1.6))**2);for(let j=0;j<n;j++){const u=-(a-1.6)+(2*a-3.2)*j/n,v=u+(2*a-3.2)/n;c.q([[u,y(u),2.9],[v,y(v),2.9],[v,y(v)+.3,2.9],[u,y(u)+.3,2.9]],GR,0);c.q([[u,y(u)+.3,2.9],[v,y(v)+.3,2.9],[v,y(v)+.3,.2],[u,y(u)+.3,.2]],GR,0);c.q([[u,y(u),.2],[v,y(v),.2],[v,y(v),2.9],[u,y(u),2.9]],HU,0)}
    // planta baja
    c.placa(-a,a,-.4,4.6,0,[.2,.2,.2],0);for(const s of [-1,1]){c.bl(min(s*5,s*(a-2.4)),max(s*5,s*(a-2.4)),0,4.5,0,.3,[.40,.15,.08],LA);c.placa(min(s*(a-2.2),s*(a-.3)),max(s*(a-2.2),s*(a-.3)),.3,4.3,.1,VV,VI);c.bl(s*(a-.15)-.15,s*(a-.15)+.15,-.4,4.5,0,.3,BL,0)}
    for(let j=0;j<4;j++){const u=-4.8+j*3.2;c.bl(u-.28,u+.28,-.3,4.7,0,.95,GR,0);if(j<3){c.placa(u+.4,u+2.8,.05,3.3,.05,VD,VI);c.bl(u+1.57,u+1.63,.05,3.3,.05,.14,HU,0);c.bl(u+.4,u+2.8,3.3,3.45,.05,.16,MT,0);c.placa(u+.4,u+2.8,3.45,4.5,.05,VV,VI);c.bl(u+1.2,u+2,4.42,4.5,.6,1.2,[1,.94,.8],LU)}}
    c.bl(-a+1.4,a-1.4,-.5,.08,.3,2,HU,0);c.bl(-a+1.4,a-1.4,-.5,-.06,2,2.6,HU,0);c.placa(-7.1,-6.1,1.5,3.4,.33,[.55,.62,.64],0)});return g}
function exito(ox,oz){const g=new G(),P=mueve(EX,ox,oz);prisma(g,P,-1,8.2,[.60,.58,.54],0,[.50,.50,.49]);caras(g,P,(c,L,i)=>{if(i!==0)return;const a=L/2;c.bl(-a,a,4.2,9.5,-1.4,.14,BL,0);c.q([[a,8,-1.4],[-a,8,-1.4],[-a,9.5,-1.4],[a,9.5,-1.4]],HU,0);c.bl(-a+1.6,a-1.2,5.65,8.75,.14,.26,[.90,.66,.03],0);c.bl(-a,a,3.95,4.2,0,1.5,CO,PD);c.bl(-a,a,4.15,4.24,0,1.56,[.30,.28,.25],0);
    c.placa(-a,a,-.4,3.95,.02,BL,0);const n=4,w=L/n;for(let j=0;j<=n;j++){const u=max(-a+.25,min(a-.25,-a+w*j));c.bl(u-.25,u+.25,-.4,3.95,0,.22,BL,0);c.bl(u-.27,u+.27,-.4,1.2,0,.25,[.14,.14,.14],0)}
    for(let j=0;j<n;j++){const u=-a+w*j+.4,v=u+w-.8;if(j===1){c.placa(u,v,0,3.2,.04,[.07,.06,.055],0);c.bl(u+.3,v-.3,3.05,3.12,.05,.3,[1,.95,.85],LU);for(const q of [u,v])c.bl(q-.05,q+.05,0,3.2,.04,.14,GR,0)}else{c.placa(u,v,.75,3.2,.04,VD,VI);c.bl(u,v,-.3,.75,0,.1,[.20,.19,.18],0);for(let k=0;k<=3;k++)c.bl(u+(v-u)*k/3-.03,u+(v-u)*k/3+.03,.75,3.2,.04,.12,GR,0);const r=dado(j*91+7);for(let k=0;k<3;k++){const q=u+.3+k*1.1+r()*.3;c.placa(q,q+.5,1.9,2.6,.08,[.76,.58,.04],0)}}c.bl(u,v,3.2,3.3,0,.14,GR,0);c.bl(u,v,3.3,3.9,0,.06,HU,0)}});
  for(const [x,z] of [[352,214],[349,226],[354,232]])g.caja(x-ox,8.8,z-oz,2.6,1.2,2,GR,0);return g}
// Palacio de Justicia: ladrillo con franjas de piedra amarilla y portal de piedra sobre la carrera 29
function palacio(ox,oz){const g=new G(),P=mueve(PJ,ox,oz);prisma(g,P,-1,11.6,LD,LA,[.48,.46,.42]);
  const vent=(c,a,y,w=1.35,h=1.75)=>{c.placa(a-w/2,a+w/2,y,y+h,y>9?.075:.03,VD,VI);c.bl(a-w/2-.08,a+w/2+.08,y-.12,y,0,.12,LI,0);c.bl(a-.03,a+.03,y,y+h,.03,.12,MT,0);c.bl(a-w/2,a+w/2,y+h*.62,y+h*.62+.05,.03,.12,MT,0);for(const s of [-1,1])c.bl(a+s*w/2-.04,a+s*w/2+.04,y,y+h,.03,.1,MT,0)};
  const verja=(c,a0,a1,d)=>{c.bl(a0,a1,-.5,.45,d-.12,d+.12,LI,PD);for(let u=a0;u<=a1;u+=.17)c.bl(u-.012,u+.012,.45,2,d-.012,d+.012,MT,0);for(const y of [.6,1.85])c.bl(a0,a1,y,y+.05,d-.02,d+.02,MT,0);const r=dado(a1*10+9|0);for(let u=a0+.7;u<a1-.5;u+=1.5+r()*2.2){const h=.9+r()*1.6,w=.7+r()*.7;for(let k=0;k<4;k++)c.bl(u-w*(.5+r()*.4),u+w*(.5+r()*.4),.1+k*h*.25,.1+(k+1.2)*h*.25,d-.95+r()*.2,d-.25-r()*.15,[.025+r()*.02,.075+r()*.04,.015],0)}};
  caras(g,P,(c,L,i)=>{const a=L/2;c.bl(-a,a,8.7,11.6,0,.06,LI,PD);c.bl(-a-.05,a+.05,11.5,11.9,-.3,.14,LI,0);if(i===3||i===2)return;
    const portal=i===0,cochera=i===5,x0=cochera?-a:-a,x1=a;const n=round(L/2.9),w=L/n;
    for(let j=0;j<n;j++){const u=-a+w*(j+.5);if(portal&&abs(u-(a-17))<6.2)continue;vent(c,u,9.1,1.25,1.5);vent(c,u,5.15,1.35,1.9);if(!(cochera&&u>a-7))vent(c,u,1.5,1.3,1.6)}
    if(!cochera)c.bl(-a,a,4.5,5.02,0,.05,LI,PD);else c.bl(-a,a,5.5,6.1,0,.02,LI,PD);
    if(cochera){ // rampa al parqueadero, en la punta occidental
      c.placa(a-6.2,a-1.2,-.3,3.1,.04,[.035,.033,.03],0);c.bl(a-6.5,a-6.2,-.3,3.3,0,.35,LD,LA);c.bl(a-1.2,a-.9,-.3,3.3,0,.35,LD,LA);c.bl(a-6.5,a-.9,3.1,3.5,0,.35,LI,0);verja(c,-a+3,a-7,1.5)}
    if(portal){const m=a-17;c.bl(m-5.6,m+5.6,-.5,12.9,0,1.5,LI,PD);const r=dado(23);for(let y=.2;y<12.6;y+=.62)for(let u=m-5.5;u<m+5.3;){const q=.7+r()*1.1,v=min(m+5.5,u+q);if(!(y<3.9&&v>m-2.4&&u<m+3.1)){const k=.86+r()*.26;c.placa(u+.02,v-.02,y+.02,y+.6,1.52,[LI[0]*k,LI[1]*k*.98,LI[2]*k*(.86+r()*.2)],0)}u=v}
      c.placa(m-2.3,m+3,.1,3.8,1.54,[.04,.04,.045],0);c.placa(m-1.9,m+2.6,.1,3,1.57,VD,VI);for(let k=0;k<=4;k++)c.bl(m-1.9+k*1.12-.04,m-1.9+k*1.12+.04,.1,3,1.56,1.64,MT,0);c.bl(m-2.3,m+3,3.8,4.1,1.5,1.9,LI,0);
      c.bl(m-5.6,m+5.6,-.5,.06,1.5,2.6,LI,PD);c.bl(m+6.2,a-.6,-.4,1,1.6,2,LI,PD);verja(c,-a+1,m-6.2,1.5);verja(c,m+6.3,a-.7,1.2)}});
  for(const [x,z] of [[-72,725],[-78,745],[-80,765]])g.caja(x-ox,12.3,z-oz,3.6,1.6,4,[.50,.46,.38],0);return g}
// Coliseo cubierto: cubierta curva metálica, ladrillo morado, puertas blancas y graderías a la vista en los costados
function coliseo(){const g=new G(),W=[.66,.67,.65],T=[.25,.26,.27],r=(a,c,h,t)=>h-t*((a-c)/29)**2;
  const techo=(a0,a1,b0,b1,h,t)=>{const c=(a0+a1)/2,n=14;for(let i=0;i<n;i++){const u=a0+(a1-a0)*i/n,v=a0+(a1-a0)*(i+1)/n,y=r(u,c,h,t),z=r(v,c,h,t);losa(g,[[u,y,b0],[v,z,b0],[v,z,b1],[u,y,b1]],.16,i%2?[.72,.72,.69]:[.76,.76,.73],0,[.34,.35,.36])}
    for(let b=b0+.3;b<=b1;b+=(b1-b0-.6)/7)for(let i=0;i<n;i++){const u=a0+(a1-a0)*i/n,v=a0+(a1-a0)*(i+1)/n,y=r(u,c,h,t),z=r(v,c,h,t);g.cil([u,y-1.5,b],[v,z-1.5,b],.07,.07,5,T,0,false);g.cil([u,y-.2,b],[v,z-1.5,b],.045,.045,4,T,0,false)}};
  techo(-31.5,27.5,-38.5,13,15.4,4.2);techo(-23.5,19.5,13.2,37,13.4,2.2);
  // cuerpos: ladrillo abajo, faja de concreto y lámina blanca arriba
  for(const [a0,a1,b0,b1,h] of [[-22,18,-29,12,13.2],[-22,18,12,36,11.4]]){const cx=(a0+a1)/2,cz=(b0+b1)/2;g.caja(cx,2.1,cz,a1-a0,5.2,b1-b0,MO,LA);g.caja(cx,5.2,cz,a1-a0+.3,1.1,b1-b0+.3,CO,PD);g.caja(cx,(5.7+h)/2,cz,a1-a0-.2,h-5.7,b1-b0-.2,W,0)}
  for(const [s,x] of [[1,18],[-1,-22]]){const c=new Cara(g,[x,0,3.5],s*PI/2);for(let u=-32;u<32;u+=.9)c.bl(u,u+.1,5.8,10.9,0,.06,[.56,.57,.56],0);for(let j=0;j<7;j++){const u=-27+j*9;c.placa(u-1.2,u+1.2,1.4,3.6,.03,VD,VI);for(let k=-1.2;k<1.21;k+=.24)c.bl(u+k-.015,u+k+.015,1.4,3.6,.05,.08,MT,0)}
    // graderías voladas con diagonales blancas
    for(let j=0;j<6;j++){const b=-27+j*7.4,X=x,o=s*8.6;g.cil([X+s*.3,4.6,b],[X+o,9.9,b],.24,.24,6,CO,0);g.cil([X+o,9.9,b],[X+o,-.4,b],.2,.2,6,BL,0);g.cil([X+s*.3,.2,b],[X+o,5,b],.1,.1,5,BL,0);g.cil([X+s*.3,5,b],[X+o,.2,b],.1,.1,5,BL,0);if(j<5){g.cil([X+o,.2,b],[X+o,5,b+7.4],.1,.1,5,BL,0);g.cil([X+o,5,b],[X+o,.2,b+7.4],.1,.1,5,BL,0);g.cil([X+o,5,b],[X+o,5,b+7.4],.12,.12,5,BL,0)}}
    losa(g,[[x+s*.2,4.7,-29],[x+s*8.8,10.1,-29],[x+s*8.8,10.1,11],[x+s*.2,4.7,11]],.3,CO);for(let k=0;k<7;k++)g.caja(x+s*(1+k*1.2),5.4+k*.75,-9,1.1,.35,40,[.30,.31,.32],0)}
  // pórtico norte
  {const c=new Cara(g,[-2,0,-38],PI);g.caja(-2,2.6,-33.5,24,6,9,MO,LA);g.caja(-2,5.9,-33.5,24.8,1.5,9.8,CO,PD);c.bl(-7.4,7.4,-.3,4.9,0,.06,CO,0);for(let j=0;j<3;j++){const u=-7.1+j*4.85,v=u+4.5;c.placa(u,v,.05,3.3,.1,j===1?[.05,.05,.055]:BL,0);if(j!==1)for(let k=u;k<v;k+=.3)c.bl(k,k+.05,.05,3.3,.1,.14,HU,0);c.placa(u,v,3.3,4.8,.08,[.06,.06,.065],0);for(let k=u;k<=v;k+=.22)c.bl(k-.03,k+.03,3.3,4.8,.08,.14,BL,0)}
    {const u=-2.25;c.q([[u,.05,.1],[u-.3,.05,2.1],[u-.3,3.3,2.1],[u,3.3,.1]],BL,0);c.q([[u-.3,.05,2.1],[u,.05,.1],[u,3.3,.1],[u-.3,3.3,2.1]],BL,0)}
    for(const u of [-9.8,9.8]){c.placa(u-.8,u+.8,1.3,3.8,.04,[.07,.07,.075],0);for(let k=-.8;k<.81;k+=.2)c.bl(u+k-.015,u+k+.015,1.3,3.8,.05,.1,MT,0)}c.bl(-7,7.2,4.95,7,.4,.55,[.80,.80,.76],0);
    for(const u of [-26,-13.5,13.5,26]){const y=r(-2-u,-2,15.4,4.2);c.bl(u-.35,u+.35,-.5,y-.3,-.3,.4,CO,PD)}for(let k=0;k<5;k++)c.bl(-15-k*.45,15+k*.45,-.6,-.02-k*.02,2+k*.42,2.42+k*.42,CO,0);c.bl(-15,15,-.5,.05,0,2,CO,PD)}
  return g}
export function emblemas3(g){const mon=g.mun.mon,muro=(P,y)=>P.forEach((p,i)=>muroExtra(...p,...P[(i+1)%P.length],y)),c=(P,h)=>P.forEach((p,i)=>muroExtra(...p,...P[(i+1)%P.length],alt(...p)+h)),caja=(F,a0,a1,b0,b1,y)=>muro([F(a0,b0),F(a1,b0),F(a1,b1),F(a0,b1)],y);
  const po=(P,i,ox,oz)=>{const p=P[i],q=P[(i+1)%P.length],l=hypot(q[0]-p[0],q[1]-p[1]),s=P.reduce((a,p,i)=>{const q=P[(i+1)%P.length];return a+p[0]*q[1]-q[0]*p[1]},0)>0?1:-1,n=[(q[1]-p[1])*s/l,-(q[0]-p[0])*s/l],u=[n[1],-n[0]],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];return {n,at:(a,d)=>[m[0]+u[0]*a+n[0]*d,m[1]+u[1]*a+n[1]*d]}};
  {const y=alt(12,62)+.05;mon.pon(alcaldia(),AL.x,AL.z,AL.h,y);for(const q of [[-12,-6.6,-5.9,6.9],[7.2,12,-5.9,6.9],[-6.6,7.2,-1.6,6.9],[10,22.8,8.7,35.1],[12.5,23.8,-4.9,8.7],[-8,2,-15.7,-12.3],[-17.5,-10.5,21.5,26.5]])caja(AL,...q,y+(q[2]<-10||q[3]===26.5?1:9));for(const s of [-1,1])muroExtra(...AL(s*13.7-3,-9.1),...AL(s*13.7+3,-9.1),y+1.3)}
  {const ox=-76,oz=4,y=alt(-56,8);mon.pon(antigua(ox,oz),ox,oz,0,y+.03);c(AA,14)}
  {const ox=80,oz=-5,y=alt(61,-6);mon.pon(teatro(ox,oz),ox,oz,0,y+.05);c(TM,14);const f=po(TM,0);let p=f.at(0,.36);pone(g,'TEATRO MATERÓN',8.2,1.15,'#2b2b2e',p[0],y+6.05,p[1],...f.n);p=f.at(6.6,.36);pone(g,['GUILLERMO BARNEY MATERÓN','CENTRO CULTURAL'],2.9,.6,'#2b2b2e',p[0],y+1.1,p[1],...f.n)}
  {const ox=352,oz=220,y=alt(355,201);mon.pon(exito(ox,oz),ox,oz,0,y+.03);c(EX,8);const f=po(EX,0);let p=f.at(.2,.3);pone(g,'éxito',7.4,2.2,'#26262a',p[0],y+7.45,p[1],...f.n);p=f.at(1.6,.3);pone(g,'vecino',3.4,1,'#c2332c',p[0],y+6.25,p[1],...f.n)}
  {const ox=-76,oz=748,y=alt(-60,730);mon.pon(palacio(ox,oz),ox,oz,0,y+.04);c(PJ,11)}
  {const y=alt(-906,172);mon.pon(coliseo(),CL.x,CL.z,CL.h,y+.05);for(const q of [[-22,18,-29,36],[-14,10,-38,-29]])caja(CL,...q,y+10);for(const a of [-30.6,26.6])for(let j=0;j<6;j++){const [x,z]=CL(a,-27+j*7.4);muroExtra(x-.25,z,x+.25,z,y+5)}for(const a of [-28,24])for(const b of [-38]){const [x,z]=CL(a,b);muroExtra(x-.4,z,x+.4,z,y+8)}
    const p=CL(-2,-38.58),n=CL.n(0,-1);pone(g,['COLISEO CUBIERTO','RAMÓN ELÍAS LÓPEZ'],14,2,'#1f6a3c',p[0],y+6.02,p[1],...n)}}
