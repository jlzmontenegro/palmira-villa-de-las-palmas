// Parque Bolívar: jardineras altas con seto y reja, fuente elevada, tarima con escalones, palmas, samanes y letras de PALMIRA.
// Hecho a ojo mirando fotos: lo fijo, en imágenes de diciembre de 2026 (sin los adornos de temporada); el trazado, en la vista
// aérea, el mapa abierto y el recorrido de calle de 2019. No se copian imágenes.
import * as T from 'three';
import {M,alt,piso,muroExtra,fijo,dentro,enCalzada,solidifica,rellena} from './datos.js';
import {G} from './vehiculos.js';
import {MAT} from './materiales.js';
const {hypot,sin,cos,PI,abs,max,min,round,floor}=Math,X0=2.7,Z0=-9.6,A=.157,c_=cos(A),s_=sin(A);
// Del plano del parque (u hacia la carrera 29, v hacia la calle 30) al mundo
export const W=(u,v)=>[X0+u*c_-v*s_,Z0+u*s_+v*c_];
const hz=n=>{const s=sin(n*127.1+11.7)*43758.5453;return s-floor(s)};
const AZ=[.20,.27,.34],TP=[.44,.47,.49],CO=[.43,.42,.40],CR=[.60,.56,.47],FU=[.05,.27,.46],NE=[.022,.022,.024],BL=[.74,.74,.72],BZ=[.045,.040,.034];
// Jardineras, con el sentido del reloj visto desde arriba
export const JARD=[
 [[-34,-38],[-10,-38],[-5,-33],[-5,-12],[-11,-6],[-34,-6]],
 [[5,-33],[10,-38],[35,-38],[35,-17],[5,-17]],
 [[6,-14.5],[18,-14.5],[18,-6.5],[10,-6.5],[6,-10]],
 [[-34,9.7],[-8.5,9.7],[-6,12.5],[-6,32.5],[-10,36],[-34,36]],
 [[19,-1.5],[35,-1.5],[35,36],[22.5,36],[22.5,12],[17,7],[17,1]],
 [[2.4,8.4],[4.6,6.2],[11,6.2],[13.2,8.4],[13.2,14.4],[11,16.6],[4.6,16.6],[2.4,14.4]]];
// Cajas sueltas para palmas: [u,v,lado]
const CAJA=[[3.6,-1.5,2.4],[10.5,3,2.4],[22.2,-14.8,2.2],[22.2,-7.4,2.2],[33.9,-14.8,2.2],[33.9,-6.4,2.2],[-21,2.6,2.2],[-14,6.2,2.2],[-27,1.2,2.2],[-39.5,-33,2.2],[-39.5,-24,2.2],[-39.5,-13,2.2],[-39.5,13,2.2],[-39.5,21,2.2],[-39.5,29,2.2],[-1,35.3,2.4],[3.6,37.6,2.4],[7.4,34.9,2.4],[12,37.4,2.4],[16.2,35,2.4],[20,38.6,2.4]];
const CUNA=[-38,-26,-14,-2,10,22,34];
const LAMP=[[-37.6,-34,1.57],[-37.6,-8,1.57],[-37.6,12,1.57],[-37.6,31,1.57],[37.6,-32,-1.57],[37.6,-15,-1.57],[37.6,4,-1.57],[37.6,24,-1.57],[-3.9,-24,1.57],[4,-9,-1.57],[-4.6,15.4,1.57],[15.6,-5.4,0],[-20,-41,0],[18,-41,0],[-7,39.6,3.14],[28,39.6,3.14]];
export function sitioParque(M){const Z=M.zonas.find(z=>z.n==='Parque Bolívar');if(!Z)return;
  // el piso llega hasta el sardinel por los cuatro costados
  Z.p=[-36,-60.2,-30.2,-66.5,-11.9,-63.5,9.5,-60.8,30.6,-57.5,48.7,-55.2,60,-53.5,59.9,-42.8,57.7,-32.6,54.4,-16.5,51.6,-3.1,49.2,9.8,46.9,24.6,43.2,43.2,32.3,41.3,8.9,37.3,-15.4,33.7,-38,30.7,-47.8,29,-51,21.6,-47.9,4.1,-44.2,-15.8,-40.6,-34.9];
  M.zonas=M.zonas.filter(z=>!(z.k==='agua'&&/Fuente de Agua/.test(z.n)&&hypot(z.x,z.z)<40));
  M.arboles=M.arboles.filter(a=>!(abs(a.x)<60&&abs(a.z)<72&&dentro(Z.p,a.x,a.z)));
  const pon=(u,v,t,s)=>{const [x,z]=W(u,v);M.arboles.push({x,z,t,s})};
  // techo de samanes en la mitad norte, el árbol grande junto a la fuente y los del costado oriental
  for(const q of [[-27,-30,3,.74],[-14,-31,4,.66],[-20,-20,3,.84],[-29,-13,3,.72],[-10.5,-14,3,.74],[-31,-21.5,4,.62],[-8.5,-24,3,.70],[18.5,-32,4,.62],[8.5,-22,3,.66],[31,-33.5,3,.66],[22,-21,3,.70],[14.6,-11,3,.52],[12,-31,3,.78],[24,-31,3,.84],[30,-22,4,.64],[14,-21.5,3,.70],[7.8,11.4,3,.86],[29.5,10,3,.66],[30,28,3,.62],[-28,28,3,.52]])pon(...q);
  const PA=[[-31,-36,1.15],[-24,-35.6,1.05],[-18,-36,1.25],[-12,-35.5,1.1],[-7.3,-31,1.1],[-32,-21,1.2],[-25,-23.5,1.3],[-7.2,-22.5,1.2],[-18,-8.4,1.15],[-23.5,-8.6,1.0],[-7.4,-11,1.2],[8,-34,1.2],[15,-35.8,1.05],[20,-36,1.2],[27,-36,1.1],[33,-36,1.2],[33,-27,1.05],[19.5,-25.5,1.3],[7.4,-26,1.15],[8,-19,1.1],[22,-19,1.2],[27.5,-19,1.05],[9,-12,1.15],[16.4,-8.4,1.1],[-32,12,1.1],[-32.4,20,1.0],[-25.5,26.5,1.15],[-21.6,29.6,1.0],[-18,26.4,1.2],[-14,29.8,1.1],[-10,26.6,1.0],[-8,31,1.2],[-17.5,33.6,1.15],[-24,33.8,1.05],[-12,33.8,.95],[20,1,1.1],[25.2,.4,.95],[33,.6,1.2],[24.3,6.4,1.1],[24.5,15,1.15],[24.3,20,1.0],[28,18,1.2],[33,19,1.1],[24.5,25.5,1.1],[24.5,33,1.2],[30,34,1.0]];
  for(const q of PA)pon(q[0],q[1],1,q[2]);
  for(const q of [[-21,-14,1.3],[-33,-28,1.2],[-8.5,-26,1.15],[7.5,-30,1.1],[20,-30,1.2],[33,-32,1.15],[15,-10.5,1.15],[-29.5,16,1.35],[-25,20.5,1.1],[-30,33,1.2],[21,5,1.15],[28,5,1.35],[33,8,1.25],[33.4,24,1.3],[27,33,1.15],[-36.8,3,1.35],[-34,-45,1.5],[-27,-44.6,1.6],[-20,-45,1.55],[3.5,-45,1.5],[9,-44.4,1.4],[22.5,-45,1.6],[28.5,-44.6,1.45],[34.5,-44.5,1.55]])pon(q[0],q[1],0,q[2]);
  for(const q of [[-25,13.2,1],[-31,25,1],[30,16,1],[12,-26,.95],[-29,-34,1],[-15,-27,1],[26,-26,1],[4.4,12,.8],[11.4,8.6,.8]])pon(q[0],q[1],2,q[2]);
  CAJA.forEach(([u,v],i)=>pon(u,v,i%4===1?2:1,i%4===1?1.15:1+hz(i)*.2));CUNA.forEach((v,i)=>pon(41,v,2,.85+hz(i+50)*.15));
  for(const [u,v,a] of LAMP){const [x,z]=W(u,v);M.postes.push({x,z,a:a-A,prev:-1,bl:1})}}
// Luminaria blanca de brazo curvo; el bombillo cae donde lo espera la luz de la calle
export function luminaria(){const g=new G(),W_=[.66,.66,.64],tira=(P,a)=>{for(let i=1;i<P.length;i++)g.cil(P[i-1],P[i],a-i*.008,a-.008-i*.008,8,W_,0,false)};g.cil([0,-.1,0],[0,.1,0],.24,.22,12,W_,0);g.cil([0,.1,0],[0,2.6,0],.115,.10,10,W_,0,false);tira([[0,2.5,0],[0,4.4,.34],[0,6.2,.80],[0,7.3,1.18],[0,7.84,1.52]],.092);tira([[0,2.5,0],[0,4.2,-.26],[0,5.7,-.62],[0,6.5,-.98],[0,6.72,-1.25]],.084);for(const [y,z] of [[7.76,1.76],[6.66,-1.56]])g.caja(0,y,z,.30,.12,.66,[.075,.08,.085]);return g.geo()}
// Las matas se anotan y al final se siembran todas juntas con hojas recortadas
const LM=[];const mata=(g,x,y,z,r,h,c,k)=>LM.push({g,x,y,z,r,h,c,k});
function follaje(){const p=[],n=[],c=[],uv=[],ix=[],N=17,v=new T.Vector3(),e=new T.Vector3(),U_=new T.Vector3(),V_=new T.Vector3();for(let i=0;i<N;i++){const y=(i+.5)/N,a=i*2.39996,q=Math.sqrt(1-y*y*.9),k=.66+hz(i+3)*.2,P=[cos(a)*q*k,.16+y*.66,sin(a)*q*k],S=.40+hz(i+40)*.14;v.set(P[0]+(hz(i+9)-.5)*.9,.35+y+(hz(i+19)-.5)*.5,P[2]+(hz(i+29)-.5)*.9).normalize();e.set(hz(i+60)-.5,hz(i+70)-.5,hz(i+80)-.5).normalize();U_.crossVectors(e,v).normalize();V_.crossVectors(v,U_);const so=.42+.62*y+hz(i+90)*.14,b0=p.length/3,m=hypot(P[0]*.8,1,P[2]*.8);
    for(const [u,w,s,t] of [[-1,-1,.01,.01],[1,-1,.49,.01],[1,1,.49,.99],[-1,1,.01,.99]]){p.push(P[0]+(U_.x*u+V_.x*w)*S,max(.02,P[1]+(U_.y*u+V_.y*w)*S),P[2]+(U_.z*u+V_.z*w)*S);n.push(P[0]*.8/m,1/m,P[2]*.8/m);c.push(so,so,so);uv.push(s,t)}ix.push(b0,b0+1,b0+2,b0,b0+2,b0+3)}
  const g=new T.BufferGeometry();for(const [k,d,l] of [['position',p,3],['normal',n,3],['color',c,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(d,l));g.setIndex(ix);return g}
function siembraMatas(esc){const im=new T.InstancedMesh(follaje(),MAT.hoja,LM.length),a=new T.Object3D(),v=new T.Vector3(),C=new T.Color();LM.forEach((o,i)=>{const m=o.g.me;v.set(o.x,o.y,o.z).applyAxisAngle(a.up,m.rotation.y).add(m.position);a.position.copy(v);a.rotation.y=hz(o.k)*6.28;a.scale.set(o.r*1.12,o.h*1.05,o.r*1.12);a.updateMatrix();im.setMatrixAt(i,a.matrix);const s=1.9*(.85+hz(o.k+5)*.3);im.setColorAt(i,C.setRGB(o.c[0]*s,o.c[1]*s,o.c[2]*s))});LM.length=0;im.computeBoundingSphere();im.receiveShadow=true;esc.add(im);return im}
const VE=[[.055,.13,.022],[.09,.17,.03],[.15,.20,.035],[.20,.20,.03],[.20,.05,.03],[.07,.15,.045]];
// Muro con grueso hacia adentro: a→b con la cara exterior a la izquierda del jardín
function muro(g,a,b,w,y0,y1,c,t){const L=hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/L,nz=-(b[0]-a[0])/L,i=q=>[q[0]-nx*w,q[1]-nz*w],p=(q,y)=>[q[0],y,q[1]],A_=i(a),B=i(b);
  const m=max(1,round(L/1.5)),en=(k,y)=>[a[0]+(b[0]-a[0])*k/m,y,a[1]+(b[1]-a[1])*k/m];for(let k=0;k<m;k++){const s=.92+hz(k+L*3)*.14;g.cuad(en(k+1,y0),en(k,y0),en(k,y1),en(k+1,y1),c.map(v=>v*s),2)}
  g.cuad(p(A_,y0),p(B,y0),p(B,y1),p(A_,y1),c,2);g.cuad(p(a,y1),p(A_,y1),p(B,y1),p(b,y1),t||c,2);g.cuad(p(a,y0),p(A_,y0),p(A_,y1),p(a,y1),c,2);g.cuad(p(B,y0),p(b,y0),p(b,y1),p(B,y1),c,2)}
function bolivar(){const b=new G(),BR=BZ,y=-1.72,P=(x,Y,z)=>[x,Y+y,z],c=v=>v+y;
  const Q=(w,h)=>[[-w,h,w],[w,h,w],[w,h,-w],[-w,h,-w]],lo=Q(.95,.12),hi=Q(.58,2.72);b.caja(0,0,0,2.5,.3,2.5,CO,2);for(let i=0;i<4;i++){const j=(i+1)%4;b.cuad(lo[i],lo[j],hi[j],hi[i],BL,0)}b.caja(0,2.77,0,1.24,.14,1.24,BL,0);
  for(const [Y,h] of [[1.95,.42],[1.38,.46]]){const d=.95-(Y-.12)*.1423+.03;b.caja(0,Y,d,.62,h,.05,[.03,.027,.022],0)}
  b.cil(P(-.16,4.6,0),P(-.13,5.7,0),.13,.15,8,BR);b.cil(P(.16,4.6,.1),P(.13,5.7,0),.13,.15,8,BR);b.loft([[-.2,.26,c(5.6),c(6.6),.85,0],[0,.32,c(5.55),c(6.7),.85,0],[.2,.24,c(5.6),c(6.6),.85,0]],BR);b.cil(P(0,6.65,0),P(0,7.1,.02),.15,.14,10,BR);b.cil(P(.3,6.45,0),P(.62,6.0,.35),.09,.07,6,BR);b.cil(P(-.3,6.45,0),P(-.45,5.8,.1),.09,.07,6,BR);b.loft([[-.42,.34,c(4.75),c(6.5),.7,0],[-.24,.36,c(4.7),c(6.6),.7,0]],BR);b.cil(P(.62,6,.35),P(.62,5.1,.5),.02,.02,4,BR);return b}
// PALMIRA en letras gruesas de colores, con un corazón al comienzo
function letras(){const g=new G(),f=(p,h)=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));if(h)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));return s},arco=(cx,cy,rx,ry,a,b,n=8)=>Array.from({length:n+1},(_,i)=>[cx+cos(a+(b-a)*i/n)*rx,cy+sin(a+(b-a)*i/n)*ry]);
  const L={P:()=>f([[0,0],[.38,0],[.38,.55],[.62,.55],...arco(.62,1.12,.58,.57,-PI/2,PI/2).slice(1),[0,1.69]],[[.38,.90],[.38,1.34],...arco(.60,1.12,.24,.22,PI/2,-PI/2)]),
    A:()=>f([[0,0],[.40,0],[.50,.36],[.92,.36],[1.02,0],[1.42,0],[.94,1.69],[.48,1.69]],[[.59,.68],[.71,1.16],[.83,.68]]),L:()=>f([[0,0],[1.08,0],[1.08,.38],[.40,.38],[.40,1.69],[0,1.69]]),
    M:()=>f([[0,0],[.36,0],[.36,.98],[.72,.42],[1.08,.98],[1.08,0],[1.44,0],[1.44,1.69],[1.08,1.69],[.72,1.06],[.36,1.69],[0,1.69]]),I:()=>f([[0,0],[.56,0],[.56,1.69],[0,1.69]]),
    R:()=>f([[0,0],[.38,0],[.38,.55],[.50,.55],[.80,0],[1.24,0],[.90,.62],...arco(.62,1.13,.58,.56,-PI/3,PI/2).slice(1),[0,1.69]],[[.38,.92],[.38,1.34],...arco(.60,1.13,.23,.21,PI/2,-PI/2)])};
  const mete=(s,x,c,c2)=>{const e=new T.ExtrudeGeometry(s,{depth:.34,bevelEnabled:false,curveSegments:4}),p=e.attributes.position;for(let i=0;i<p.count;i+=3){const q=[0,1,2].map(k=>[x+p.getX(i+k),.22+p.getY(i+k),p.getZ(i+k)-.17]),pl=abs(q[0][2]-q[1][2])<1e-4&&abs(q[0][2]-q[2][2])<1e-4;g.tri(...q,pl?c:c.map(v=>v*.62),0)}
    const F=s.getPoints(4),H=(s.holes[0]?.getPoints(4)||[]),en=(X,Y)=>{const I=P=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i].y>Y)!==(P[j].y>Y)&&X<(P[j].x-P[i].x)*(Y-P[i].y)/(P[j].y-P[i].y)+P[i].x)r=!r;return r};return I(F)&&!I(H)};
    // grecas y rombos pintados, solo donde hay letra
    for(let Y=.09;Y<1.68;Y+=.17)for(let X=.08;X<1.42;X+=.17){const r=Y<.2||Y>1.5?.062:.042;if([[0,0],[r,0],[-r,0],[0,r],[0,-r]].every(d=>en(X+d[0]*1.15,Y+d[1]*1.15)))for(const S of [1,-1]){const z=S*.178,a=[x+X-r,.22+Y,z],b=[x+X,.22+Y-r,z],d=[x+X+r,.22+Y,z],e_=[x+X,.22+Y+r,z];S>0?g.cuad(a,b,d,e_,c2,0):g.cuad(d,b,a,e_,c2,0)}}};
  g.caja(5.15,.08,0,12.3,.22,.8,NE,0);let x=.35;const co=Array.from({length:24},(_,i)=>{const t=i/24*6.283;return [.62+.040*16*sin(t)**3,.80+.046*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))]});mete(f(co),-.75,[.55,.02,.03],[.72,.60,.55]);x=.95;
  for(const [l,c,d,w] of [['P',[.40,.52,.03],[.50,.05,.03],1.34],['A',[.62,.12,.02],[.70,.46,.03],1.52],['L',[.02,.24,.52],[.10,.46,.62],1.22],['M',[.50,.56,.04],[.50,.05,.03],1.58],['I',[.04,.30,.07],[.60,.58,.04],.72],['R',[.66,.17,.02],[.70,.50,.03],1.36],['A',[.02,.06,.28],[.10,.42,.62],1.45]]){mete(L[l](),x,c,d);x+=w}return g}
export function parque(g){const mat=g.mun.mon.mat,g3=[],malla=(o,u,v,y,so=1,h=0)=>{const [x,z]=W(u,v),m=new T.Mesh(o.geo(),mat);m.position.set(x,y??alt(x,z),z);m.rotation.y=h-A;m.castShadow=!!so;m.receiveShadow=true;g.esc.add(m);o.me=m;return m},tope=(P,h,ve=0)=>P.forEach((p,i)=>{const a=W(...p),b=W(...P[(i+1)%P.length]);muroExtra(...a,...b,alt(...a)+h,ve)});
  // jardineras: muro azul grisáceo, césped, seto y matas
  const REJ=[],BAR=[],cp=[],cn=[],cm=[],ci=[];JARD.forEach((P,J)=>{const cu=P.reduce((s,p)=>s+p[0],0)/P.length,cv=P.reduce((s,p)=>s+p[1],0)/P.length,o=new G(),q=P.map(p=>[p[0]-cu,p[1]-cv]),y=alt(...W(cu,cv)),n=P.length,baja=J===3;
    const H=baja?.34:.56;for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n],L=hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,nx=uz,nz=-ux;muro(o,a,b,.3,-.4,H,baja?CO:AZ,TP);
      for(let d=.75;d<L-.4;d+=1.02){(baja?REJ:BAR).push([P[i][0]+ux*d-nx*.4,P[i][1]+uz*d-nz*.4,y+H-.08,Math.atan2(-uz,ux)]);if(baja&&hz(d*3+i)<.45)continue;const k=J*900+i*100+round(d*9),r=hz(k)<.16;if(hz(k+3)<.93)mata(o,a[0]+ux*d-nx*(.95+hz(k)*.2),H-.1,a[1]+uz*d-nz*(.95+hz(k)*.2),.56+hz(k+1)*.14,r?.95:.5+hz(k+2)*.2,r?VE[3+(k%2)]:VE[k%3],k)}}
    // matas regadas por dentro
    for(let k=0;k<(n>5?26:16);k++){const u=min(...P.map(p=>p[0]))+2+hz(k*3+J*71)*(max(...P.map(p=>p[0]))-min(...P.map(p=>p[0]))-4),v=min(...P.map(p=>p[1]))+2+hz(k*5+J*37)*(max(...P.map(p=>p[1]))-min(...P.map(p=>p[1]))-4);if(!dentro(P.flat(),u,v)||baja&&u>-21&&u<-7&&v>10.4&&v<24.6)continue;mata(o,u-cu,H-.14,v-cv,.5+hz(k+J)*.5,.45+hz(k+9+J)*.7,VE[(k*5+J)%6],k+J*50)}
    malla(o,cu,cv,y);tope(P,H+1.5);rellena(P.flatMap(p=>W(...p)));
    const ba=cp.length/3,V=P.map(p=>new T.Vector2(...p));for(const p of P){const [x,z]=W(...p);cp.push(x,y+H-.12,z);cn.push(0,1,0);cm.push(p[0]+40,p[1]+40,80,80);ci.push(2,0,0,0)}for(const t of T.ShapeUtils.triangulateShape(V,[])){const [a,b,d]=t,k=(V[b].x-V[a].x)*(V[d].y-V[a].y)-(V[b].y-V[a].y)*(V[d].x-V[a].x);g3.push(...(k>0?[a,d,b]:[a,b,d]).map(i=>i+ba))}});
  {const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(cp,3));b.setAttribute('normal',new T.Float32BufferAttribute(cn,3));b.setAttribute('aM',new T.Float32BufferAttribute(cm,4));b.setAttribute('aI',new T.Float32BufferAttribute(ci,4));b.setIndex(g3);const m=new T.Mesh(b,MAT.zona);m.receiveShadow=true;g.esc.add(m)}
  // reja baja de arcos en la fuente y de barrotes en las demás jardineras
  this_.rej=[];{const ar=new G(),ba=new G();for(const x of [-.255,.255]){const P=[[x-.17,0],[x-.17,.50],[x-.10,.63],[x+.10,.63],[x+.17,.50],[x+.17,0]];for(let i=1;i<P.length;i++)ar.cil([...P[i-1],0],[...P[i],0],.011,.011,3,NE,0,false)}ar.caja(0,.12,0,1.02,.02,.014,NE,0);
    for(let i=0;i<7;i++)ba.cil([-.437+i*.1457,0,0],[-.437+i*.1457,.86,0],.010,.010,3,NE,0,false);for(const y of [.14,.80])ba.caja(0,y,0,1.03,.035,.022,NE,0);ba.caja(-.51,.46,0,.045,.94,.045,NE,0);
    for(const [o,Q] of [[ar,REJ],[ba,BAR]]){const im=new T.InstancedMesh(o.geo(),mat,Q.length),a=new T.Object3D();Q.forEach(([u,v,y,h],i)=>{const [x,z]=W(u,v);a.position.set(x,y,z);a.rotation.y=h-A;a.updateMatrix();im.setMatrixAt(i,a.matrix)});im.computeBoundingSphere();im.receiveShadow=true;g.esc.add(im);this_.rej.push(im)}}
  // caseta de policía: muros crema, techo de teja a cuatro aguas y pendón verde
  {const o=new G(),TJ=[.30,.105,.055],TO=[.235,.08,.045],MU=[.60,.50,.35];o.caja(0,1.3,0,4.4,2.9,3.4,MU,2);o.caja(0,.18,0,4.5,.5,3.5,[.33,.26,.19],2);o.caja(.9,1.15,1.71,.95,2.1,.04,[.10,.085,.07],0);for(const [x,z,w,d] of [[-.9,1.71,1.2,.04],[2.21,0,.04,1.3],[-2.21,0,.04,1.3]])o.caja(x,1.65,z,w,.85,d,[.05,.07,.085],4);
    const R=[[-2.9,2.72,2.35],[2.9,2.72,2.35],[2.9,2.72,-2.35],[-2.9,2.72,-2.35]],C1=[-.75,3.95,0],C2=[.75,3.95,0],F=[[R[0],R[1],C2,C1],[R[1],R[2],C2,C2],[R[2],R[3],C1,C2],[R[3],R[0],C1,C1]];for(const [a,b,c,d] of F)for(let i=0;i<9;i++){const L=(p,q,k)=>p.map((n,m)=>n+(q[m]-n)*k),k0=i/9,k1=(i+1)/9,y=.05*(i%2);const a0=L(a,d,k0),b0=L(b,c,k0),b1=L(b,c,k1),a1=L(a,d,k1);a0[1]+=.05;b0[1]+=.05;o.cuad(a0,b0,b1,a1,i%2?TJ:TO,2)}o.cuad(R[3],R[2],R[1],R[0],[.20,.13,.08],0);
    o.caja(-3.6,.85,2.3,2.3,.95,.05,[.03,.17,.08],0);o.caja(-3.6,1.12,2.33,1.9,.12,.02,[.66,.66,.63],0);o.caja(-3.6,.86,2.33,1.5,.09,.02,[.66,.66,.63],0);for(const x of [-4.7,-2.5])o.caja(x,.5,2.3,.05,1.05,.05,NE,0);
    malla(o,28.2,-10.6,undefined,1,0);tope([[26,-12.3],[30.4,-12.3],[30.4,-8.9],[26,-8.9]],4);rellena([...W(26,-12.3),...W(30.4,-12.3),...W(30.4,-8.9),...W(26,-8.9)])}
  // fuente elevada de dos niveles
  {const u=-14,v=17.4,o=new G(),caja=(w,d,e,y0,y1,c,t)=>{for(const [a,b] of [[[-w,-d],[w,-d]],[[w,-d],[w,d]],[[w,d],[-w,d]],[[-w,d],[-w,-d]]])muro(o,a,b,e,y0,y1,c,t)};caja(5.5,5.6,.35,-.2,1.25,CR,FU);caja(5.52,5.62,.05,1.04,1.27,FU,FU);o.caja(0,1.0,0,10.4,.04,10.6,[.07,.26,.36],4);caja(2.9,3,.3,.9,1.72,FU,[.10,.36,.56]);o.caja(0,1.52,0,5.3,.04,5.5,[.08,.30,.40],4);o.caja(0,1.6,0,1.1,1.0,1.1,FU,0);malla(o,u,v);tope([[-19.5,11.8],[-8.5,11.8],[-8.5,23],[-19.5,23]],2,0);this_.fu=[...W(u,v)]}
  // tarima: piso alto entre las jardineras, con escalones a la plaza y hacia el centro del parque
  {const o=new G(),u0=-5.6,u1=22.1,v0=18.6,v1=30,H=.45,cu=(u0+u1)/2,cv=24,q=(a,b,c,d,y,k)=>o.cuad([a-cu,y,d-cv],[c-cu,y,d-cv],[c-cu,y,b-cv],[a-cu,y,b-cv],k,2);
    for(let a=u0;a<u1-.1;a+=1.385)for(let b=v0;b<v1-.1;b+=1.425){const k=(floor((a-u0)/1.385+.01)+floor((b-v0)/1.425+.01))%4,s=.9+hz(a*3+b*7)*.2;q(a,b,a+1.385,b+1.425,H,(k?[.215,.215,.21]:[.33,.13,.09]).map(t=>t*s))}
    for(const s of [-1,1])for(let i=0;i<3;i++){const y=H-.15*(i+1),a=s>0?v1+i*.42:v0-i*.42,b=a+s*.42;const E=s>0?[[u0,u1]]:[[u0,u1]];for(const [x0,x1] of E){if(i<2)q(x0,min(a,b),x1,max(a,b),y,[.47,.46,.43]);const p=[x0-cu,y-(i>1?.2:0),a-cv],r=[x1-cu,y-(i>1?.2:0),a-cv],t=[x1-cu,y+.15,a-cv],w=[x0-cu,y+.15,a-cv];s>0?o.cuad(p,r,t,w,[.36,.35,.33],2):o.cuad(r,p,w,t,[.36,.35,.33],2)}}
    // jardinera con astas sobre la tarima
    const C=[[2,24.6],[10.5,24.6],[10.5,28.9],[2,28.9]].map(p=>[p[0]-cu,p[1]-cv]);C.forEach((a,i)=>muro(o,a,C[(i+1)%4],.42,H,H+.52,AZ,TP));q(2.4,25,10.1,28.5,H+.42,[.07,.14,.03]);for(let i=0;i<16;i++)mata(o,2.9+i*.45-cu,H+.4,25.5+(i%3)*1.25-cv,.42,.35+hz(i)*.25,VE[i%4],i+700);
    const BA=[[[.72,.52,.02],[.03,.08,.34],[.50,.03,.04]],[[.15,.38,.58],[.74,.73,.70],[.15,.38,.58]],[[.06,.30,.10],[.74,.73,.70],[.70,.56,.05]]];for(let i=0;i<3;i++){const x=3.9+i*2.3-cu,z=26.7-cv;o.cil([x,H,z],[x,10.2,z],.055,.035,7,BL,0);for(let k=0;k<3;k++)for(const s of [0,1]){const a=[x+.05+k*.3,9.9-k*.34,z+.1*(k%2)],b=[x+.35+k*.3,9.56-k*.34,z+.1*((k+1)%2)];for(let f=0;f<3;f++){const h=[0,1.05,1.58,2.1],P=(p,j)=>[p[0]-j*.06,p[1]-j,p[2]],e=[P(a,h[f+1]),P(b,h[f+1]),P(b,h[f]),P(a,h[f])];s?o.cuad(...e,BA[i][f],0):o.cuad(e[1],e[0],e[3],e[2],BA[i][f],0)}}}
    const m=malla(o,cu,cv);solidifica(m.geometry,m.position.x,m.position.y,m.position.z,-A);
    const e=malla(bolivar(),14.6,21.4,m.position.y+H);solidifica(e.geometry,e.position.x,e.position.y,e.position.z,-A);fijo(e.position.x,e.position.z,1,4)}
  // materas bajas de las palmas, cuñas de la carrera 29, bancas de concreto, bolardos y alcorque con banca redonda
  {const o=new G(),b=(u,v,y,w,h,l,c,t=2)=>{const [x,z]=W(u,v);o.caja(u,alt(x,z)+y,v,w,h,l,c,t)};
    for(const [u,v,w] of CAJA){b(u,v,.07,w,.3,w,CO);b(u,v,.235,w-.5,.04,w-.5,[.075,.13,.03],0);const [x,z]=W(u,v);tope([[u-w/2,v-w/2],[u+w/2,v-w/2],[u+w/2,v+w/2],[u-w/2,v+w/2]],.3)}
    for(const v of CUNA){const [x,z]=W(41,v),y=alt(x,z);for(const s of [-1,1]){const t=[[s*.85,0,-1.35],[s*.85,0,1.35],[s*.85,.62,0]],r=t.map(p=>[p[0]+s*.22,p[1],p[2]]),q=p=>[41+p[0],y+p[1],v+p[2]];for(const [i,j,k] of [[0,1,2],[2,1,0]]){o.tri(q(t[i]),q(t[j]),q(t[k]),CO,2);o.tri(q(r[i]),q(r[j]),q(r[k]),CO,2)}for(const [i,j] of [[0,2],[2,1]]){o.cuad(q(t[i]),q(r[i]),q(r[j]),q(t[j]),[.5,.49,.46],2);o.cuad(q(t[j]),q(r[j]),q(r[i]),q(t[i]),[.5,.49,.46],2)}}b(41,v,.06,1.7,.16,2.3,[.07,.12,.03],0);for(let i=0;i<5;i++)mata(o,41+(hz(i+v)-.5)*1.2,y+.1,v+(i-2)*.45,.3,.35,VE[i%3],i+v*3);fijo(x,z,1.05,1)}
    const ban=(u,v,w,l)=>{b(u,v,.2,w,.5,l,CO);const [x,z]=W(u,v);tope([[u-w/2,v-l/2],[u+w/2,v-l/2],[u+w/2,v+l/2],[u-w/2,v+l/2]],.5)};
    for(const v of [-35,-30,-24,-18,-12])ban(-35.6,v,.55,v%4?1.7:.55);for(const v of [12,17,22,27,32])ban(-35.2,v,.55,1.7);for(const v of [-34,-29,-22,3,9,16,22,28])ban(36.5,v,.55,v%2?1.7:1.1);for(const u of [-28,-21,-14,10,17,24,31])ban(u,-39.6,1.7,.55);for(const [u,v] of [[-16,-4.4],[-24,-4.4],[25,-5.4]])ban(u,v,1.7,.55);
    for(let i=0;i<9;i++){const t=i/9*6.283,u=-36.8+cos(t)*1.75,v=3+sin(t)*1.75,[x,z]=W(u,v);o.cil([u,alt(x,z)-.1,v],[u,alt(x,z)+.44,v],.5,.5,7,CO,2)}{const [x,z]=W(-36.8,3);fijo(x,z,2.15,.5)}
    for(let v=-46;v<40;v+=3)for(const u of [-45.3,43.2]){const [x,z]=W(u,v);if(enCalzada(x,z,.15)||!enCalzada(x,z,3))continue;o.cil([u,alt(x,z),v],[u,alt(x,z)+.42,v],.10,.085,7,NE,0)}
    // canecas
    for(const [u,v] of [[-4,-16],[4.2,14],[37,-10],[-34.6,-3.4],[20.2,-4]]){const [x,z]=W(u,v),y=alt(x,z);o.cil([u,y+.15,v],[u,y+.95,v],.2,.24,9,[.30,.31,.31],2);fijo(x,z,.25,1)}
    const m=malla(o,0,0,0);m.position.set(X0,0,Z0)}
  // letras, de cara al parque
  {const m=malla(letras(),-24,38.2,undefined,1,PI),[x,z]=W(-29.1,38.2);tope([[-35.4,37.8],[-22.8,37.8],[-22.8,38.6],[-35.4,38.6]],1.9)}
  this_.ma=siembraMatas(g.esc);
  // chorros: gotas que suben y caen
  {const N=11*22,im=new T.InstancedMesh(new T.OctahedronGeometry(.032,0),new T.MeshStandardMaterial({color:0xe8f2f6,roughness:.3,transparent:true,opacity:.75}),N),a=new T.Object3D(),[x0,z0]=this_.fu,y0=alt(x0,z0);im.frustumCulled=false;im.visible=false;g.esc.add(im);let t=0;
    const C=Array.from({length:11},(_,i)=>i===0?[0,0,3.4]:i<5?[(i%2?1:-1)*1.7,(i<3?1:-1)*1.8,2.2]:[cos(i*1.047)*4.3,sin(i*1.047)*4.4,1.7]);
    this_.agua=(dt,J)=>{im.visible=hypot(J.x-x0,J.z-z0)<95;if(!im.visible||!dt)return;t+=dt;for(let i=0;i<11;i++){const [u,v,H]=C[i],V=Math.sqrt(2*9.8*H),D=2*V/9.8;for(let k=0;k<22;k++){const q=(t+k/22*D+i*.13)%D,b=k*2.4+i,r=q*.16,X=u+cos(b)*r,Z=v+sin(b)*r;a.position.set(x0+X*c_-Z*s_,y0+(i<5?1.55:1.05)+V*q-4.9*q*q,z0+X*s_+Z*c_);const e=1+q*.5;a.scale.set(e,e*(1+abs(V-9.8*q)*.75),e);a.updateMatrix();im.setMatrixAt(i*22+k,a.matrix)}}im.instanceMatrix.needsUpdate=true}}}
const this_={rej:[],ma:null,fu:null,agua:null};
export function pasoParque(dt,J,cam){if(!this_.agua)return;this_.agua(dt,J);{const c=hypot(cam.x-X0,cam.z-Z0)<165;for(const m of this_.rej)m.visible=c}this_.ma.visible=hypot(cam.x-X0,cam.z-Z0)<420}
