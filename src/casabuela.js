// Fachada de la casa de la abuela, sobre la calle 31: casa de un piso con alero de teja, ventanas de barrotes, portón de madera, matas y banca.
import {M,alt,muroExtra} from './datos.js';
import {Cara} from './monumentos.js';
import {G} from './vehiculos.js';
import {marco} from './colegios.js';
const {sin,cos,PI,min,max}=Math;
const PD=2,TE=3,VI=4,LU=5,W=10.9,H=3.15,L=11,IN=.36;
const CAL=[.84,.80,.70],ZO=[.27,.065,.045],VE=[.045,.155,.095],VC=[.07,.21,.13],MA=[.17,.075,.035],MC=[.25,.115,.055],BA=[.42,.19,.11],TJ=[.47,.20,.12],HI=[.04,.04,.045],VD=[.05,.055,.06],CO=[.78,.75,.68],BR=[.50,.34,.10];
// a hacia el oriente, b hacia la calle 31
const F=marco(467.78,206.62,.987,.1615),caja=(a0,a1,b0,b1)=>[...F.W(a0,b0),...F.W(a1,b0),...F.W(a1,b1),...F.W(a0,b1)];
M.reemplazo.push(caja(-5.6,3.4,-24,1));
export function jardinAbuela(M){const [x,z]=F.W(2,-16.5);M.arboles=M.arboles.filter(t=>{const d=Math.hypot(t.x-F.x,t.z-F.z);return d>7});M.arboles.push({x,z,t:0,s:.95})}
let sem=29;const r=()=>(sem=(sem*16807)%2147483647)/2147483647;
const PU=-.57,VA=[[PU,0,1.3,2.52,1],[-3.35,.78,1.25,1.8,0],[1.85,.78,1.15,1.8,0],[4.05,.78,1.15,1.8,0]];
// Hojas y flores sueltas
function hojas(g,x,y,z,R,n,fl,cae=0){for(let i=0;i<n;i++){const t=r()*6.283,u=r()*PI*.62,d=R*(.45+.55*r()),X=x+cos(t)*sin(u)*d,Z=z+sin(t)*sin(u)*d,Y=y+cos(u)*d*.95-cae*r()*sin(u)*1.3,q=(.045+.05*r())*(R>.3?1.45:R>.2?1.15:.8),a=r()*6.3,f=fl&&r()<.34,k=1+r()*1.1,c=f?fl.map(v=>min(1,v*(1.1+r()*.5))):[.085*k,.19*k,.045*k],s=f?q*.8:q,dx=cos(a)*s,dz=sin(a)*s,w=(r()-.3)*s;g.cuad([X-dx,Y,Z-dz],[X+dz*.5,Y+w,Z-dx*.5],[X+dx,Y+s*.4,Z+dz],[X-dz*.5,Y+w,Z+dx*.5],c,0)}}
function mata(g,x,z,R,h,y,fl,n=150){g.cil([x,y,z],[x,y+h,z],R*.68,R,12,BA,PD);g.cil([x,y+h-.05,z],[x,y+h+.01,z],R*1.12,R*1.12,12,BA,PD);hojas(g,x,y+h,z,R*1.75,n,fl)}
function ventana(g,c,[u,b,w,h]){const a0=u-w/2,a1=u+w/2;
  // vidrio, velo por dentro y postigos abiertos contra el muro
  c.placa(a0,a1,b,b+h,-.25,VD,VI);for(const s of [0,1]){const x0=s?u+.05:a0,x1=s?a1:u-.05;for(let i=0;i<7;i++){const p=x0+(x1-x0)*i/7,q=x0+(x1-x0)*(i+1)/7;c.q([[p,b+.1,-.235+(i%2)*.02],[q,b+.1,-.215-(i%2)*.02],[q,b+h-.04,-.215-(i%2)*.02],[p,b+h-.04,-.235+(i%2)*.02]],CO,0)}}
  c.bl(u-.035,u+.035,b,b+h,-.25,-.17,VE,0);c.bl(a0,a1,b+h*.68,b+h*.68+.06,-.25,-.17,VE,0);
  // marco ancho, repisa y guardapolvo
  for(const [p,q] of [[a0-.13,a0],[a1,a1+.13]])c.bl(p,q,b-.02,b+h+.13,-.02,.05,VE,0);c.bl(a0-.13,a1+.13,b+h,b+h+.13,-.02,.05,VE,0);
  c.bl(a0-.24,a1+.24,b-.13,b,-.28,.27,CAL,0);c.bl(a0-.17,a1+.17,b-.21,b-.13,0,.18,CAL,0);c.bl(a0-.24,a1+.24,b+h+.13,b+h+.20,0,.26,CAL,0);c.bl(a0-.17,a1+.17,b+h+.20,b+h+.26,0,.15,CAL,0);
  // reja de barrotes torneados de madera
  const z=.19,n=Math.round(w/.145);for(const y of [b+.03,b+h*.36,b+h*.70,b+h-.04])c.bl(a0-.06,a1+.06,y-.025,y+.025,z-.025,z+.025,VE,0);for(const s of [a0-.05,a1+.05])for(const y of [b+.03,b+h-.04])c.bl(s-.025,s+.025,y-.025,y+.025,0,z,VE,0);
  for(let i=0;i<=n;i++){const x=a0-.04+(w+.08)*i/n;g.cil([x,b,z],[x,b+h-.02,z],.014,.014,6,VE,0,false);for(const y of [b+h*.18,b+h*.53,b+h*.85]){g.cil([x,y-.07,z],[x,y,z],.014,.028,6,VC,0,false);g.cil([x,y,z],[x,y+.07,z],.028,.014,6,VC,0,false)}}}
function porton(g,c,[u,,w,h]){const a0=u-w/2,a1=u+w/2;c.placa(a0,a1,0,h,-.2,MA,0);
  for(const s of [-1,1]){const x0=s<0?a0+.02:u+.012,x1=s<0?u-.012:a1-.02;c.bl(x0,x1,.03,h-.03,-.2,-.13,MC,0);for(const [y0,y1] of [[.14,.72],[.84,1.42]]){c.bl(x0+.08,x1-.08,y0,y1,-.13,-.105,MA,0);c.bl(x0+.15,x1-.15,y0+.07,y1-.07,-.105,-.07,MC,0)}
    // postigo con rejita
    c.bl(x0+.08,x1-.08,1.54,h-.14,-.13,-.115,MA,0);c.placa(x0+.13,x1-.13,1.60,h-.20,-.112,VD,VI);for(let i=1;i<4;i++){const x=x0+.13+(x1-x0-.26)*i/4;g.cil([x,1.6,-.09],[x,h-.2,-.09],.01,.01,5,HI,0,false)}c.bl(x0+.1,x1-.1,1.98,2.0,-.1,-.08,HI,0);
    g.cil([u+s*.07,1.06,-.10],[u+s*.07,1.06,-.04],.022,.028,8,BR,0)}
  c.aro(u-.3,1.47,.045,.014,-.13,-.09,BR,0,12);
  for(const [p,q] of [[a0-.17,a0],[a1,a1+.17]]){c.bl(p,q,0,h+.17,-.05,.07,VE,0);c.bl(p-.02,q+.02,0,.24,-.05,.10,VC,0)}c.bl(a0-.17,a1+.17,h,h+.17,-.05,.07,VE,0);c.bl(a0-.26,a1+.26,h+.17,h+.25,-.05,.17,VE,0);
  c.bl(a0-.2,a1+.2,-.3,.10,-.25,.34,[.50,.47,.42],PD)}
function casa(){const g=new G(),c=new Cara(g,[0,0,0],0),h=W/2;
  // muro con vanos hondos: el espesor del muro queda a la vista
  g.caja(0,H/2-.3,-L/2-.14,W,H+.6,L-.28,CAL,0);const V=[...VA].sort((a,b)=>a[0]-b[0]);let x=-h;const pa=(a0,a1,b0,b1)=>c.bl(a0,a1,b0,b1,-.29,0,CAL,0);
  for(const [u,b,w,al] of V){pa(x,u-w/2,-.6,H);pa(u-w/2,u+w/2,b+al,H);if(b)pa(u-w/2,u+w/2,-.6,b);x=u+w/2}pa(x,h,-.6,H);
  // zócalo pintado con su filete
  const P=[PU-VA[0][2]/2-.17,PU+VA[0][2]/2+.17];for(const [a0,a1] of [[-h-.03,P[0]],[P[1],h+.03]]){c.bl(a0,a1,-.6,.52,-.05,.045,ZO,PD);c.bl(a0,a1,.52,.56,-.05,.06,[.19,.045,.03],PD)}
  VA.forEach(v=>v[4]?porton(g,c,v):ventana(g,c,v));
  // techo de teja a dos aguas: alero con canes, tablado y canales de teja
  const zc=-L/2,yc=z=>H+.10+(z>zc?-z:z+L)*IN,a=h+.16,al=.82,yA=yc(al),yB=yc(zc);
  for(const s of [-1,1])g.tri([s*h,H,0],[s*h,H,-L],[s*h,yc(zc)-.02,zc],CAL,0);
  g.cuad([-a,yA,al],[a,yA,al],[a,yB,zc],[-a,yB,zc],TJ,TE);g.cuad([a,yA,-L-al],[-a,yA,-L-al],[-a,yB,zc],[a,yB,zc],TJ,TE);
  g.cuad([-a,yA-.07,al],[a,yA-.07,al],[a,yc(0)-.07,0],[-a,yc(0)-.07,0],MC,0);c.bl(-a,a,yA-.09,yA,al-.03,al,MA,0);for(const s of [-1,1])g.cuad([s*a,yA-.09,al],[s*a,yA,al],[s*a,yB,zc],[s*a,yB-.09,zc],MA,0);
  for(let i=0;i<=17;i++){const u=-h+.12+(W-.24)*i/17;c.q([[u-.05,yA-.07,al-.06],[u+.05,yA-.07,al-.06],[u+.05,yA-.16,al-.06],[u-.05,yA-.16,al-.06]],MA,0);for(const s of [-.05,.05])c.q([[u+s,yA-.07,al-.06],[u+s,yc(0)-.07,0],[u+s,yc(0)-.19,0],[u+s,yA-.16,al-.06]],MA,0);c.q([[u-.05,yA-.16,al-.06],[u+.05,yA-.16,al-.06],[u+.05,yc(0)-.19,0],[u-.05,yc(0)-.19,0]],MA,0)}
  const n=46;for(let i=0;i<=n;i++){const u=-a+.05+(2*a-.1)*i/n,k=.8+r()*.4,co=[TJ[0]*k,TJ[1]*k,TJ[2]*k];g.cil([u,yA+.015,al+.05],[u,yB+.015,zc],.075,.062,7,co,TE,false);g.cil([u,yA+.015,al+.045],[u,yA+.015,al+.05],.055,.055,7,[.16,.07,.045],0)}
  for(let i=0;i<24;i++){const u=-a+2*a*i/24;g.cil([u,yB+.03,zc],[u+2*a/24+.03,yB+.03,zc],.11,.125,8,TJ,TE,false)}
  // farol, azulejo de flores y banca bajo la ventana
  c.bl(.42,.50,2.02,2.24,0,.03,HI,0);g.cil([.46,2.20,.03],[.46,2.24,.25],.011,.011,6,HI,0);g.caja(.46,2.03,.25,.15,.24,.15,[.95,.72,.36],LU,1.25);for(const s of [-1,1])for(const t of [-1,1])g.cil([.46+s*.075,1.91,.25+t*.075],[.46+s*.095,2.15,.25+t*.095],.008,.008,4,HI);g.caja(.46,2.18,.25,.25,.05,.25,HI,0,.5);g.caja(.46,1.90,.25,.17,.03,.17,HI);
  c.bl(.28,.64,1.34,1.70,0,.02,[.06,.16,.36],0);c.bl(.305,.615,1.365,1.675,0,.026,[.80,.79,.74],0);for(let i=0;i<6;i++){const t=i/6*6.283;c.circ(.46+cos(t)*.065,1.53+sin(t)*.065,.038,.029,[.10,.25,.50],0,9)}c.circ(.46,1.53,.032,.031,[.80,.50,.08],0,9);c.bl(.452,.468,1.385,1.465,.02,.028,[.10,.30,.14],0);
  {const u=-3.35,z=.36;for(let i=0;i<4;i++)g.caja(u,.43,z-.15+i*.098,1.55,.035,.082,MC);for(const s of [-1,1]){for(const t of [-.14,.14])g.caja(u+s*.66,.2,z+t,.06,.44,.06,MA);g.caja(u+s*.66,.37,z,.05,.06,.34,MA)}g.caja(u,.16,z,1.28,.04,.04,MA)}
  // matas: geranios, novios y helechos colgados del alero
  const RO=[.62,.03,.05],FU=[.60,.05,.26],AM=[.75,.45,.04];mata(g,-4.62,.30,.19,.36,0,RO);mata(g,-2.16,.28,.17,.32,0,FU);mata(g,.58,.28,.20,.40,0,AM);mata(g,2.95,.26,.18,.34,0,RO);
  for(const [u,f] of [[1.5,RO],[2.18,FU],[3.72,AM],[4.38,RO],[-3.7,FU],[-3.0,RO]])mata(g,u,.10,.075,.13,.78,f,60);
  for(const u of [-1.92,2.95]){const y=2.0;for(let i=0;i<3;i++){const t=i*2.09;g.cil([u+cos(t)*.15,y+.1,.5+sin(t)*.15],[u,2.86,.5],.005,.005,3,HI,0,false)}g.cil([u,y-.04,.5],[u,y+.12,.5],.10,.16,10,BA,PD);hojas(g,u,y+.10,.5,.34,210,null,.5)}
  // buganvil que sube por la esquina hasta el alero
  g.cil([5.22,0,.16],[5.16,1.5,.10],.045,.03,7,[.16,.11,.07],0);g.cil([5.16,1.5,.10],[4.98,2.75,.14],.03,.018,6,[.16,.11,.07],0);for(const [x_,y_,q,m] of [[5.14,1.75,.34,150],[5.08,2.25,.42,240],[4.85,2.68,.46,280],[5.28,2.62,.34,160]])hojas(g,x_,y_-.1,.16,q,m,[.56,.03,.24]);
  // patio de atrás: tapias con su remate de teja
  const T0=-L,T1=-20.6;for(const [x_,z_,w_,l_] of [[-h+.1,(T0+T1)/2,.2,T0-T1],[h-.1,(T0+T1)/2,.2,T0-T1],[0,T1,W,.2]]){g.caja(x_,.9,z_,w_,2.8,l_,CAL,0);g.caja(x_,2.34,z_,w_+.16,.09,l_+.16,TJ,TE,.9)}
  return g}
export function casabuela(g){const [x,z]=F.W(0,0),h=W/2;g.mun.mon.pon(casa(),x,z,F.h,alt(x,z)+.05);const P=[[-h,0],[h,0],[h,-20.7],[-h,-20.7]];P.forEach((p,i)=>{const A=F.W(...p),B=F.W(...P[(i+1)%4]);muroExtra(...A,...B,alt(...A)+4)})}
