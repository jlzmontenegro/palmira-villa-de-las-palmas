// Parque La Factoría según fotos con fecha: letras (2022 a 2026), plazoleta de losas con cubos (2026), quioscos de colores (2020 y 2021),
// obelisco (2022), pedestal negro (2024) y tableros pintados (2021 a 2024, aquí con dibujos propios). El trazado sale de la vista aérea;
// el recorrido de calle más nuevo es de 2019 y solo sirvió para los bordes. El punto exacto del obelisco, el pedestal y los tableros es aproximado.
import * as T from 'three';
import {M,alt,muroExtra,fijo,dentro,rellena} from './datos.js';
import {G} from './vehiculos.js';
import {Cara} from './monumentos.js';
import {letra} from './colegios.js';
import {ropa} from './gente.js';
import {hz,mata,siembraMatas,muro,letras} from './parque.js';
import {ANDEN,RUTAS} from './factoria-trazo.js';
const {hypot,sin,cos,PI,abs,max,min,round}=Math,PD=2,LU=5,VI=4;
const NE=[.022,.022,.024],CO=[.43,.42,.40],BL=[.74,.74,.72],RJ=[.52,.035,.03],OC=[.50,.325,.16],OO=[.39,.245,.115],VE=[[.055,.13,.022],[.09,.17,.03],[.19,.25,.035],[.07,.15,.045]];
const seg=([a,b,c,d,r],x,z)=>{const e=c-a,f=d-b,k=max(0,min(1,((x-a)*e+(z-b)*f)/(e*e+f*f||1)));return hypot(a+e*k-x,b+f*k-z)-r};
const camino=(x,z)=>min(...RUTAS.map(q=>seg(q,x,z)),...ANDEN.map(q=>seg(q,x,z)));
// Quioscos: [x,z,giro,puestos]
const QU=[[232.5,-248.6,PI,4],[240,-271.6,0,3],[222.6,-264.5,PI/2,2],[254,-245.8,PI,2]],OB=[259.5,-263.5],LE=[213.8,-281,-1.716],PL=[241,-260];
const BORDE=[212,-298,292,-284,284,-236,279,-191,200,-201,204.5,-238];
export function sitioFactoria(M){const Z=M.zonas.find(z=>z.n==='Parque la factoria');if(!Z)return;
  // el parque llega hasta el sardinel de sus vías y baja hasta la 32A; el Parque Lineal queda partido a lado y lado
  Z.p=[303.5,-291,300.5,-280,294,-240,289,-213,284,-186,186,-203,188,-214,193,-241.5,207,-306.5];
  const L=M.zonas.find(z=>z.n==='Parque lineal');if(L){const p=L.p,ix=(x,z)=>{for(let i=0;i<p.length;i+=2)if(hypot(p[i]-x,p[i+1]-z)<1)return i;return -1},a=ix(192,-241.5),b=ix(292.7,-217.8),c=ix(286.3,-185.6),d=ix(186.4,-203.1);if(min(a,b,c,d)>=0){const E=p.slice(b,c+2);L.p=[...p.slice(0,a+2),...p.slice(d)];let x=0,z=0;for(let i=0;i<E.length;i+=2){x+=E[i]/E.length*2;z+=E[i+1]/E.length*2}M.zonas.push({...L,n:'Parque lineal',p:E,x,z})}}
  M.reemplazo.push([220,-276,262,-276,262,-243,220,-243]);
  const q=Z.p;M.arboles=M.arboles.filter(a=>!(a.x>184&&a.x<305&&a.z>-310&&a.z<-184&&dentro(q,a.x,a.z)));
  // arboleda cerrada: copas grandes, palmas en racimos y árboles medianos; se dejan libres los senderos, el claro y los puntos de misión
  const libre=[[...OB,7.5],[213.8,-281,7.5],[250,-208,4.5],[277,-219,7.5],[248,-270,5],[251,-277,7],...QU.map(k=>[k[0],k[1],k[3]*1.6+3.2])],A=[],pon=(x,z,t,s)=>{if(!dentro(BORDE,x,z)||libre.some(l=>hypot(l[0]-x,l[1]-z)<l[2])||camino(x,z)<(t===1?.5:.9)||A.some(b=>hypot(b.x-x,b.z-z)<(t>2&&b.t>2?9.4:3.4)))return;A.push({x,z,t,s})};
  pon(...PL,3,.9);A.push({x:PL[0],z:PL[1],t:3,s:.92});
  for(let i=0;i<16;i++)for(let j=0;j<15;j++){const k=i*17+j*5,x=202+i*5.8+(hz(k)-.5)*4,z=-298+j*7+(hz(k+1)-.5)*4;pon(x,z,hz(k+2)<.72?3:4,.62+hz(k+3)*.3)}
  for(let i=0;i<22;i++)for(let j=0;j<22;j++){const k=i*31+j*7+900,x=200+i*4.3+(hz(k)-.5)*3,z=-300+j*5.1+(hz(k+1)-.5)*3;if(hz(k+4)<.42)pon(x,z,hz(k+2)<.34?1:hz(k+2)<.8?0:2,.85+hz(k+3)*.5)}
  // los del borde: matarratones y palmas en el separador del andén
  for(const [x,z,t,s] of [[211.6,-292.4,2,1],[207.4,-262,1,1],[201.8,-226,2,1.2],[231,-294.8,0,1],[247,-292,2,1],[259.5,-289.8,0,1.1],[281,-285.8,2,1.1],[290.2,-278,3,.55],[288.6,-264,0,1.3],[286.6,-254.5,3,.55],[285,-240,0,1.2]])A.push({x,z,t,s});
  M.arboles.push(...A);
  M.postes=M.postes.filter(o=>!dentro(q,o.x,o.z)||camino(o.x,o.z)<-.3&&0);
  for(const [x,z,a] of [[207,-291,-1.7],[201.4,-262,-1.7],[197.2,-232,-1.7],[195,-206,-1.7],[226,-280,.9],[228,-253.5,0],[245.6,-265.6,2.4],[255.6,-250,0],[270.6,-246,1.6],[256.5,-230,-1.4],[245,-224.8,0],[241.6,-211,1.6],[224.6,-199,-1.3],[277,-229,0],[289,-259.6,1.5],[282.4,-220.4,1.4],[259,-280,.8],[236,-301.6,3.1],[284,-291.4,3.1]])M.postes.push({x,z,a,prev:-1,bl:2});
  for(const [a,b,c,d,r] of RUTAS.slice(5,-2))if(r<5&&hypot(c-a,d-b)>7){const l=hypot(c-a,d-b);M.aceras.push({w:1.2,s:[0,l/2,l],lado:1,p:[a,b,(a+c)/2,(b+d)/2,c,d],L:l,inv:1})}}
// Quiosco de lámina: techo oscuro con alero ancho, mostrador blanco y frentes pintados de colores
const PAL=[[.03,.36,.38],[.62,.10,.28],[.06,.22,.50],[.66,.42,.03],[.10,.34,.10],[.58,.16,.05],[.30,.10,.38]];
function mural(c,a0,a1,b0,b1,d,k){const A=a1-a0,B=b1-b0;for(let i=0;i<5;i++){const t=i/5,co=PAL[(k+i*2)%7];c.q([[a0+A*t,b0,d],[a0+A*(t+.2),b0,d],[a0+A*min(1,t+.34),b1,d],[a0+A*min(1,t+.14),b1,d]],co,0)}for(let i=0;i<4;i++){const u=a0+A*(.16+hz(k*7+i)*.68),v=b0+B*(.25+hz(k*5+i+2)*.5),r=min(A,B)*(.10+hz(k+i*3)*.10);c.circ(u,v,r,d+.006+i*.002,PAL[(k+i+3)%7],0,14);c.circ(u,v,r*.55,d+.008+i*.002,i%2?BL:PAL[(k+i*3+1)%7],0,12)}}
function kiosco(n,s){const g=new G(),w=3.1,D=3.5,W=n*w;g.caja(0,-.15,.5,W+.6,.5,D+2,[.36,.35,.33],PD);
  for(let i=0;i<n;i++){const x=-W/2+w*(i+.5),c=PAL[(i*2+s)%7],e=PAL[(i*3+s+2)%7],F=new Cara(g,[x,0,D/2],0);g.caja(x,1.42,-D/2+.06,w,2.64,.12,[.55,.53,.49],0);g.caja(x,.58,D/2-.06,w-.12,.96,.12,c,0);mural(F,-w/2+.12,w/2-.12,.14,1.03,.01,i+s);g.caja(x,1.09,D/2+.05,w-.06,.07,.55,BL,0);
    F.bl(-w/2+.06,w/2-.06,2.28,2.78,-.1,.03,e,0);F.placa(-w*.34,w*.34,2.38,2.68,.04,BL,0);F.placa(-w*.30,w*.30,2.44,2.62,.045,c,0);
    g.caja(x+.85,.62,-.95,.95,.9,.7,BL,0);g.caja(x+.85,1.1,-.95,.97,.06,.72,[.10,.24,.44],0);for(let r=0;r<2;r++){g.caja(x-.35,1.45+r*.48,-D/2+.3,1.9,.04,.3,[.20,.13,.07],0);for(let b=0;b<9;b++)g.caja(x-1.18+b*.21,1.58+r*.48,-D/2+.3,.11,.22,.11,PAL[(b*3+r+i)%7],0)}g.caja(x,2.72,-.2,1.2,.05,.12,BL,LU)}
  for(let i=0;i<=n;i++){const x=-W/2+w*i;g.caja(x,1.42,0,.1,2.64,D,[.48,.47,.44],0)}for(const s2 of [-1,1]){const c=new Cara(g,[s2*(W/2+.05),0,0],s2*PI/2);mural(c,-D/2+.1,D/2-.1,.15,2.7,.01,s+(s2>0?4:1))}{const c=new Cara(g,[0,0,-D/2],PI);for(let i=0;i<n;i++)mural(c,-W/2+w*i+.06,-W/2+w*(i+1)-.06,.15,2.7,.01,s+i*2+5)}
  g.caja(0,2.92,.75,W+1.5,.14,D+2.9,[.055,.055,.06],0);for(let u=-W/2-.7;u<=W/2+.7;u+=.32)g.caja(u,3.01,.75,.09,.05,D+2.9,[.075,.075,.08],0);for(const z of [-D/2-.72,D/2+2.2])g.caja(0,2.9,z,W+1.54,.24,.05,NE,0);
  for(let i=0;i<=n;i++)g.cil([-W/2+w*i,0,D/2+1.9],[-W/2+w*i,2.88,D/2+1.9],.05,.05,7,NE,0,false);return g}
// Mesa de acero con dos bancas y sombrilla roja
function mesa(){const g=new G(),A=[.50,.51,.53];g.caja(0,.74,0,1.5,.05,.75,A,0);for(const s of [-1,1]){g.caja(0,.44,s*.72,1.5,.05,.30,A,0);for(const x of [-.6,.6]){g.cil([x,0,s*.72],[x,.72,s*.2],.025,.025,5,A,0,false);g.cil([x,.42,s*.72],[x,.42,0],.022,.022,5,A,0,false)}}g.cil([0,0,0],[0,2.62,0],.026,.022,7,BL,0,false);const n=8,R=1.42;for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,p=[cos(a)*R,2.2,sin(a)*R],q=[cos(b)*R,2.2,sin(b)*R],c=RJ.map(v=>v*(i%2?1:.86));g.tri([0,2.68,0],q,p,c,0);g.tri([0,2.66,0],p,q,c.map(v=>v*.55),0);g.cuad(p,q,[q[0],2.04,q[2]],[p[0],2.04,p[2]],c,0)}return g}
function banca(){const g=new G();for(const s of [-1,1]){g.caja(s*.72,.21,0,.14,.42,.46,CO,PD);g.caja(s*.72,.62,-.24,.12,.46,.10,CO,PD)}for(let i=0;i<4;i++)g.caja(0,.45,-.17+i*.115,1.8,.045,.085,RJ,0);for(let i=0;i<3;i++)g.caja(0,.60+i*.13,-.18,1.8,.09,.035,RJ,0);return g}
// Tablero pintado sobre postes, con su placa blanca
function tablero(k){const g=new G();for(const s of [-1,1])g.cil([s*2.1,-.3,0],[s*2.1,2.95,0],.055,.055,7,k%2?[.03,.15,.07]:NE,0);g.caja(0,1.95,0,4.3,1.9,.07,NE,0);for(const [a,K] of [[0,k],[PI,k+2]]){const c=new Cara(g,[0,0,0],a),F=[[.42,.03,.035],[.03,.03,.04],[.03,.20,.30],[.50,.16,.30]][K%4];c.placa(-2.1,2.1,1.04,2.86,.04,F,0);
    for(let i=0;i<13;i++){const u=-1.75+hz(K*9+i)*3.5,v=1.35+hz(K*5+i*2)*1.15,t=hz(i+K)*6.28,l=.26+hz(i*3+K)*.34,w=l*.30,co=[[.72,.50,.05],[.70,.68,.62],[.05,.34,.44],[.62,.10,.22],[.12,.34,.10]][(i+K)%5],R=(x,y)=>[max(-2.05,min(2.05,u+x*cos(t)-y*sin(t))),max(1.08,min(2.82,v+x*sin(t)+y*cos(t))),.045+i*.0012];c.q([R(-l,0),R(0,-w),R(l,0),R(0,w)],co,0);c.q([R(-l*.6,0),R(0,-w*.3),R(l*.6,0),R(0,w*.3)].map(p=>[p[0],p[1],p[2]+.0006]),co.map(q=>q*.45),0)}}
  g.caja(2.55,.45,.1,.5,.34,.03,BL,0);g.cil([2.55,-.2,.08],[2.55,.45,.08],.02,.02,5,NE,0);return g}
// Obelisco ocre: cuerpo bajo con contrafuerte curvo, fuste con retranqueos, rejillas, ojos de buey y linterna de columnas
function obelisco(){const g=new G(),cj=(y0,y1,w,d,c=OC)=>g.caja(0,(y0+y1)/2,0,w,y1-y0,d,c,PD),co=(y,w,d)=>{g.caja(0,y,0,w+.34,.20,d+.34,OO,0);g.caja(0,y+.19,0,w+.18,.18,d+.18,OC,0)};
  g.caja(0,.0,0,9.6,.5,9.6,[.40,.38,.35],PD);g.caja(0,.34,0,8.4,.22,8.4,[.46,.44,.40],PD);for(let i=0;i<3;i++)g.caja(0,.30-i*.15,4.9+i*.34,3,.15,.4,[.44,.42,.39],PD);
  cj(.4,4.2,3.5,3.2);co(4.2,3.5,3.2);cj(4.5,12.4,1.94,1.94);co(12.4,1.94,1.94);cj(12.7,16.2,1.72,1.72);co(16.2,1.72,1.72);cj(16.5,22.4,1.48,1.48);co(22.4,1.48,1.48);
  // contrafuertes que bajan en curva
  for(const s of [-1,1]){const P=[];for(let i=0;i<=10;i++){const t=i/10;P.push([.95+2.5*(1-t)**2.8,.45+t*9.2])}for(let i=0;i<10;i++){const [a,y]=P[i],[b,z]=P[i+1],q=.62;g.cuad([s*a,y,q],[s*a,y,-q],[s*b,z,-q],[s*b,z,q],OC,PD);for(const k of [-1,1])g.cuad([s*.8,y,k*q],[s*a,y,k*q],[s*b,z,k*q],[s*.8,z,k*q],OO,PD)}}
  for(let k=0;k<4;k++){const c=new Cara(g,[0,0,0],k*PI/2);if(k%2===0){c.placa(-.5,.5,.45,2.5,1.61,NE,0);c.marco(0,.45,1,2.2,.16,1.58,1.7,OO,0);c.placa(-.28,.28,5.9,11.2,.98,[.05,.045,.04],0);for(let y=6;y<11.2;y+=.34)c.bl(-.3,.3,y,y+.1,.97,1.03,OO,0)}c.placa(-.2,.2,17.2,21,.75,[.05,.045,.04],0);for(let y=17.3;y<21;y+=.34)c.bl(-.22,.22,y,y+.1,.74,.8,OO,0);for(const [y,d] of [[14.5,.87],[21.7,.75]]){c.circ(0,y,.34,d,[.05,.045,.04],0,16);c.aro(0,y,.34,.09,d-.01,d+.06,OO,0,16)}}
  for(let i=0;i<8;i++){const a=i*PI/4+.39;g.cil([cos(a)*.64,22.8,sin(a)*.64],[cos(a)*.64,24.5,sin(a)*.64],.085,.075,7,OC,0)}g.cil([0,22.7,0],[0,24.5,0],.42,.42,10,[.30,.52,.60],LU);g.cil([0,24.5,0],[0,24.75,0],.9,.9,14,OO,0);g.cil([0,24.75,0],[0,25.7,0],.72,.1,14,OC,0);g.cil([0,25.6,0],[0,26.5,0],.05,.015,5,NE,0);
  // urnas sobre pedestales de franjas
  for(const [x,z] of [[-3.5,3.5],[3.5,3.5],[-3.5,-3.5],[3.5,-3.5]]){g.caja(x,.95,z,.8,1.1,.8,BL,0);for(const s of [-.24,0,.24]){g.caja(x+s,.95,z,.1,.9,.84,OO,0);g.caja(x,.95,z+s,.84,.9,.1,OO,0)}g.caja(x,1.55,z,.95,.12,.95,OC,0);g.cil([x,1.6,z],[x,1.95,z],.16,.52,12,OC,0);g.cil([x,1.95,z],[x,2.08,z],.58,.58,12,OO,0)}return g}
// Pedestal de granito negro con busto
function busto(){const g=new G(),N=[.028,.028,.032],B=[.10,.075,.045];g.caja(0,.1,0,2.2,.5,2.2,N,0);g.caja(0,.45,0,1.6,.3,1.6,N,0);g.caja(0,1.55,0,.95,1.95,.95,N,0,.72);g.caja(0,1.7,.44,.46,.4,.03,[.34,.31,.24],0);g.loft([[-.16,.24,2.5,2.92,.8,0],[0,.36,2.5,3.02,.7,0],[.16,.24,2.5,2.92,.8,0]],B);g.cil([0,2.95,0],[0,3.15,.01],.10,.09,9,B,0);g.cil([0,3.12,.01],[0,3.32,.02],.10,.155,11,B,0);g.cil([0,3.32,.02],[0,3.52,.02],.155,.06,11,B,0);return g}
const this_={ma:null};
export function factoria(g){const mat=g.mun.mon.mat,malla=(o,x,z,h=0,y=alt(x,z))=>{const m=new T.Mesh(o.geo(),mat);m.position.set(x,y,z);m.rotation.y=h;m.castShadow=m.receiveShadow=true;g.esc.add(m);o.me=m;return m},
  marco=(x,z,h)=>{const c=cos(h),s=sin(h);return (a,b)=>[x+a*c+b*s,z-a*s+b*c]},cerca=(W,P,h,v=0)=>P.forEach((p,i)=>{const a=W(...p),b=W(...P[(i+1)%P.length]);muroExtra(...a,...b,alt(...a)+h,v)}),
  varios=(o,L,f)=>{const im=new T.InstancedMesh(o.geo(),mat,L.length),a=new T.Object3D();L.forEach(([x,z,h=0,s=1],i)=>{a.position.set(x,alt(x,z)+.02,z);a.rotation.y=h;a.scale.setScalar(s);a.updateMatrix();im.setMatrixAt(i,a.matrix);f?.(x,z,h,s)});im.computeBoundingSphere();im.castShadow=im.receiveShadow=true;g.esc.add(im);return im};
  // quioscos; atienden dos, que son los dos puntos de comida del parque
  const AT=[['cholado','Cholados El Obelisco','mujer'],['fruta','Ensaladas doña Lucero','senora']];
  QU.forEach(([x,z,h,n],i)=>{const W=marco(x,z,h),w=n*3.1/2,y=max(alt(...W(-w,1.7)),alt(...W(w,1.7)),alt(...W(0,-1.7)))+.03;malla(kiosco(n,i*2+1),x,z,h,y);cerca(W,[[-w,-1.75],[w,-1.75],[w,1.95],[-w,1.95]],3.1);rellena([...W(-w,-1.75),...W(w,-1.75),...W(w,1.95),...W(-w,1.95)]);for(let k=0;k<=n;k++)fijo(...W(-w+k*3.1,3.65),.1,3);
    if(!AT[i])return;const u=-w+1.55+(i%n)*3.1,v=W(u,.55),c=W(u,2.75),[t,nm,tp]=AT[i];g.bar.pu.push({t,n:nm,m:{visible:true},x:c[0],z:c[1],per:{...ropa(tp),x:v[0],z:v[1],y:y+.1,h,h0:h,f:0,v:0,vr:0,cab:0,pose:7}})});
  // tarima redonda de piedra partida con el samán, bancas rojas alrededor
  {const o=new G(),R=3.5,n=22,y=.55,TI=[[.33,.27,.20],[.27,.235,.19],[.38,.32,.25]];for(let r=0;r<3;r++)for(let i=0;i<n*2;i++){const a=(i+(r%2)*.5)/n/2*2*PI,b=(i+1+(r%2)*.5)/n/2*2*PI,q=R+(hz(i+r*50)-.5)*.07,e=TI[(i*7+r*3)%3].map(v=>v*(.8+hz(i*3+r)*.4)),P=(t,y)=>[cos(t)*q,y,sin(t)*q];o.cuad(P(b,-.3+r*.28),P(a,-.3+r*.28),P(a,-.02+r*.28),P(b,-.02+r*.28),e,PD)}for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,P=(t,r,y)=>[cos(t)*r,y,sin(t)*r];o.cuad(P(a,R+.06,y),P(a,R-.35,y),P(b,R-.35,y),P(b,R+.06,y),CO,PD);o.cuad(P(a,R+.06,y-.1),P(a,R+.06,y),P(b,R+.06,y),P(b,R+.06,y-.1),CO,PD);o.tri([0,y-.08,0],P(b,R-.35,y-.08),P(a,R-.35,y-.08),[.12,.085,.05],0)}for(let i=0;i<9;i++)mata(o,cos(i*.7)*2.3,y-.1,sin(i*.7)*2.3,.5,.45,VE[i%3],i+40);malla(o,...PL);const C=Array.from({length:14},(_,i)=>[cos(i/14*2*PI)*R,sin(i/14*2*PI)*R]);cerca(marco(...PL,0),C,.6)}
  // obelisco, pedestal y letras
  {const [x,z]=OB,h=.35,W=marco(x,z,h);malla(obelisco(),x,z,h,alt(x,z)+.02);cerca(W,[[-1.75,-1.6],[1.75,-1.6],[1.75,1.6],[-1.75,1.6]],25);cerca(W,[[-3.5,-.72],[3.5,-.72],[3.5,.72],[-3.5,.72]],3);cerca(W,[[-4.8,-4.8],[4.8,-4.8],[4.8,4.8],[-4.8,4.8]],.3,1);rellena([[-4.8,-4.8],[4.8,-4.8],[4.8,4.8],[-4.8,4.8]].flatMap(p=>W(...p)));for(const s of [-1,1])for(const t of [-1,1])fijo(...W(s*3.5,t*3.5),.5,2);}
  malla(busto(),251.8,-262.4,-1.2);fijo(251.8,-262.4,1.1,3.4);
  {const P=[['P',[.03,.14,.42],[.10,.38,.10],1.34],['A',[.70,.46,.03],[.10,.30,.45],1.52],['L',[.55,.03,.03],[.70,.60,.45],1.22],['M',[.45,.52,.05],[.06,.28,.10],1.58],['I',[.04,.22,.46],[.70,.68,.60],.72],['R',[.72,.48,.03],[.55,.06,.04],1.36],['A',[.03,.18,.44],[.70,.50,.05],1.45]],[x,z,h]=LE,m=malla(letras(P,[.06,.26,.08]),0,0,h),W=marco(x,z,h),o=W(-5.15,0);m.position.set(o[0],alt(x,z)+.02,o[1]);cerca(W,[[-6.2,-.4],[6.2,-.4],[6.2,.4],[-6.2,.4]],1.9);for(const s of [1,-1]){const t=letra('YO',.78,.5,'#f4f4f0'),p=W(-5.28,s*.20);t.position.set(p[0],alt(x,z)+1.06,p[1]);t.rotation.y=h+(s<0?PI:0);g.esc.add(t)}}
  // tableros pintados
  [[207.6,-268,-1.716],[203.4,-233,-1.716],[219,-201,.17],[275,-194,.17],[280.5,-262,1.7]].forEach(([x,z,h],i)=>{malla(tablero(i),x,z,h);const W=marco(x,z,h);muroExtra(...W(-2.15,0),...W(2.15,0),alt(x,z)+2.9)});
  // mesas, bancas, cubos de concreto y bicicleteros
  varios(mesa(),[[234,-256.5,.2],[229.6,-258.8,1.2],[235,-266.4,.7],[246.8,-264.6,.3],[246,-252.4,1],[231.6,-262.6,.1]],(x,z)=>fijo(x,z,.85,1));
  varios(banca(),[[237.4,-263.6,-2.36],[245,-256.2,.8],[226.5,-252.6,2.9],[255,-256.7,0],[269,-241,-1.3],[256.8,-236,1],[241.9,-218.6,-1.57],[232.3,-218,1.57],[226.3,-204.2,1.2],[255.2,-214.2,-1.3],[275,-249.6,0],[264.6,-284,-2.2],[219.8,-284,1],[211,-246.5,.43],[215.4,-258,-2.7],[203.9,-252,-1.7]],(x,z)=>fijo(x,z,.8,1));
  {const o=new G();o.caja(0,.22,0,.52,.5,.52,[.50,.49,.46],PD);varios(o,[[233.6,-214.6,.1],[239.4,-215.4,.4],[231.8,-212.6,.2],[238.2,-209.6,.6],[229.4,-207.4,0],[233.2,-202.6,.3],[227.4,-201,.5],[204.4,-243.4,0],[203.6,-250.6,.2],[209.6,-246.6,.3],[219.4,-271.6,.2],[222.2,-274.8,.6]],(x,z)=>fijo(x,z,.34,.5))}
  {const o=new G();for(const s of [-.3,.3]){const A=[[s-.0,0,-.4],[s,.75,-.4],[s,.75,.4],[s,0,.4]];for(let i=1;i<4;i++)o.cil(A[i-1],A[i],.024,.024,5,[.45,.46,.47],0,false)}varios(o,[0,1,2,3].map(i=>[238+i*1.3,-294.2+i*.24,.18]),(x,z)=>fijo(x,z,.4,.8))}
  // setos amarillos de las entradas, matas bajo los árboles y la araucaria de la esquina
  {const o=new G();o.cil([0,-.3,0],[0,15.5,0],.24,.05,8,[.16,.12,.09],PD);const X=220.4,Z=-294.8;malla(o,X,Z);fijo(X,Z,.4,12);for(let t=0;t<11;t++){const y=3.2+t*1.15,R=2.5*(1-t/12.5);for(let i=0;i<6;i++){const a=i*PI/3+t*.5;mata(o,cos(a)*R*.55,y-.2,sin(a)*R*.55,R*.52,.55,[.035,.085,.03],t*9+i+200)}}mata(o,0,15.2,0,.35,1,[.04,.09,.03],299);
    const s=new G(),si=(x,z,r,h,c,k)=>mata(s,x,alt(x,z)-.06,z,r,h,c,k);s.caja(0,-9,0,.01,.01,.01,NE,0);malla(s,0,0,0,0);const fila=(a,b,c,d)=>{const l=hypot(c-a,d-b);for(let i=0;i<=l/.8;i++){const t=i*.8/l,x=a+(c-a)*t,z=b+(d-b)*t;if(camino(x,z)<.25)continue;si(x,z,.58,.62,VE[2],round(x*3+z))}};
    fila(212.4,-297,211.1,-288.5);fila(209.2,-273.5,206.8,-256);fila(206.6,-255.4,218.6,-260.8);fila(206.8,-243.2,223,-250.6);fila(203.2,-237,198.6,-208);fila(218,-298.2,262,-290.2);
    for(let i=0;i<20;i++){const a=i/20*2*PI,x=OB[0]+cos(a)*6.3,z=OB[1]+sin(a)*6.3;if(hypot(x-259.5,z+257)>2.6)si(x,z,.6,.7,VE[i%3],i+90)}
    for(let i=0;i<190;i++){const x=202+hz(i*3+7)*86,z=-298+hz(i*5+3)*106;if(!dentro(BORDE,x,z)||camino(x,z)<.7||hypot(x-LE[0],z-LE[1])<7.5||hypot(x-OB[0],z-OB[1])<6||QU.some(q=>hypot(x-q[0],z-q[1])<q[3]*1.6+2.2)||hypot(x-277,z+219)<6)continue;si(x,z,.45+hz(i)*.5,.4+hz(i+1)*.6,VE[i%4],i+500)}}
  this_.ma=siembraMatas(g.esc)}
export function pasoFactoria(cam){if(this_.ma)this_.ma.visible=hypot(cam.x-247,cam.z+250)<330}
