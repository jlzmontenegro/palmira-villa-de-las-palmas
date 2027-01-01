// Calle 31 al oriente: muro del Batallón entre las carreras 13 y 1, palmas reales, delineadores e hidrantes.
// Hecho a ojo mirando fotos del 23 de septiembre de 2021 (Mapillary, CC BY-SA). No se copian imágenes.
import * as T from 'three';
import {M,alt,piso,muroExtra} from './datos.js';
import {G} from './vehiculos.js';
const {hypot,max,min,round,atan2,floor}=Math;
const EJE=[[1575.9,146.4],[1647.1,154],[1722.1,164.8],[1780.3,173.5],[1804.7,177.1],[1879.1,188.2],[1977.2,204.2],[2108.5,226.3],[2165.9,235.8],[2336.9,264.6],[2463.3,284.6]];
// Punto a d metros al sur del eje (norte si es negativo)
const P=(x,d)=>{let i=1;while(i<EJE.length-1&&x>EJE[i][0])i++;const [a,b]=EJE[i-1],[c,e]=EJE[i],L=hypot(c-a,e-b),ux=(c-a)/L,uz=(e-b)/L;return [x-uz*d,b+(e-b)*(x-a)/(c-a)+ux*d,ux,uz]};
// Distancia del muro al eje: pegado al andén en las puntas, retirado en la portería
const D=x=>x<1704?8.3:x<1756?8.3+(x-1704)/52*9:x<1812?20:x<1842?20-(x-1812)/30*8.5:11.5;
const BQ=[.45,.45,.43],BQ2=[.38,.38,.365],BL=[.70,.69,.65],TE=[.42,.15,.08],OS=[.05,.055,.06],AL=[.33,.33,.34],RJ=[.60,.035,.03],AM=[.78,.50,.02],NG=[.025,.025,.03];
const FUERA=/^(Servitecaemmanuel|Parroquia El Coraz.n de Mar.a|Expresi.n Oral|El Guadualito|Asadero Restaurante Guadualito Bosque|Centro Comercial La Cometa|Fruty Helados Emmanuel)/;
export function sitioCalle31(M){
  for(let j=0;j<M.mz;j++){const z=M.box.z0+(j+.5)*M.m;if(z<140||z>340)continue;for(let i=0;i<M.mx;i++){const x=M.box.x0+(i+.5)*M.m;if(x<1580||x>2460||M.suelo[j*M.mx+i]!==1)continue;const q=P(x,0);if(z>q[1]&&z<q[1]+34)M.suelo[j*M.mx+i]=2}}
  const pon=(x,d,s)=>{const q=P(x,d);if(!M.arboles.some(a=>hypot(a.x-q[0],a.z-q[1])<6))M.arboles.push({x:q[0],z:q[1],t:1,s})};
  for(const x of [1716,1730,1743])pon(x,8.6,1);for(let x=1834,i=0;x<2452;x+=17,i++)pon(x,8.9,.92+(i*7%5)*.05);
  for(const l of M.lugares)if(l.x>1100&&l.x<2500&&l.z>90&&l.z<300&&FUERA.test(l.n))l.fu=1}
export function calle31(g){const mat=g.mun.mon.mat,malla=(o,x,y,z,so=true)=>{const m=new T.Mesh(o.geo(),mat);m.position.set(x,y,z);m.castShadow=so;m.receiveShadow=true;g.esc.add(m);return m};
  // tipo 0 bloque gris con alambre de púas · 1 muro blanco viejo con contrafuertes
  const tramo=(x0,x1,tp)=>{for(let a=x0;a<x1-.5;a+=64){const b=min(x1,a+64),o=new G(),c=P((a+b)/2,D((a+b)/2)),oy=alt(c[0],c[1]),n=max(1,round((b-a)/4)),H=tp?2.5:2.35,C=tp?BL:BQ;
    const pt=(x,y,k=0)=>{const q=P(x,D(x)+k);return [q[0]-c[0],alt(q[0],q[1])-oy+y,q[1]-c[1]]};
    for(let i=0;i<n;i++){const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n,t=.1;
      o.cuad(pt(v,-.5,-t),pt(u,-.5,-t),pt(u,H,-t),pt(v,H,-t),C,tp?0:2);o.cuad(pt(u,-.5,t),pt(v,-.5,t),pt(v,H,t),pt(u,H,t),C,2);o.cuad(pt(v,H,-t),pt(u,H,-t),pt(u,H,t),pt(v,H,t),tp?BL:BQ2,2);
      const q=P(u,D(u)),h=atan2(-q[3],q[2]),m=new G();
      if(tp){if(i%2===0)m.caja(0,.85,.28,.42,2.3,.36,BL,0)}else{m.caja(0,H/2-.2,0,.24,H+.5,.28,BQ2,2);for(let r=1;r<6;r++)m.caja(2,r*.4,.103,3.7,.018,.004,BQ2,0);m.caja(0,H+.28,0,.05,.56,.05,AL,0);for(const y of [.18,.34,.5])m.caja(2,H+y,0,4,.018,.018,AL,0)}
      // pasa la pieza recta al sitio, mirando a la vía
      const s=Math.sin(h),k=Math.cos(h),w=pt(u,0);for(let e=0;e<m.p.length;e+=3){const X=m.p[e],Z=-m.p[e+2];o.p.push(w[0]+X*k+Z*s,w[1]+m.p[e+1],w[2]-X*s+Z*k);const nx=m.n[e],nz=-m.n[e+2];o.n.push(nx*k+nz*s,m.n[e+1],-nx*s+nz*k)}
      {const d=o.p.length-m.p.length;for(let e=d;e<o.p.length;e+=9)for(const A of [o.p,o.n])for(let r=0;r<3;r++){const y=A[e+3+r];A[e+3+r]=A[e+6+r];A[e+6+r]=y}}o.c.push(...m.c);o.l.push(...m.l);if(m.x.length)o.x.push(...m.x);
      const A=P(u,D(u)),B=P(v,D(v));muroExtra(A[0],A[1],B[0],B[1],alt(A[0],A[1])+H+.4,1)}
    malla(o,c[0],oy,c[1])}};
  tramo(1586,1758,0);tramo(1812,1948,1);tramo(1988,2012,1);tramo(2012,2452,0);
  // pabellón blanco de ventanas pequeñas sobre la línea del muro
  {const L=38,q=P(1968,15),h=atan2(-q[3],q[2]),y=alt(q[0],q[1]),o=new G();o.caja(0,1.6,0,L,4.2,7,BL,0);o.cuad([-L/2-.4,3.6,-4],[-L/2-.4,5.1,0],[L/2+.4,5.1,0],[L/2+.4,3.6,-4],TE,2);o.cuad([L/2+.4,3.6,4],[L/2+.4,5.1,0],[-L/2-.4,5.1,0],[-L/2-.4,3.6,4],TE,2);for(const s of [-1,1]){const A=[s*L/2,3.65,-3.5],B=[s*L/2,5.02,0],C=[s*L/2,3.65,3.5];o.tri(A,B,C,BL,0);o.tri(C,B,A,BL,0)}for(let i=0;i<9;i++)o.caja(-16+i*4,2.5,-3.51,.9,.6,.06,OS,0);const m=malla(o,q[0],y,q[1]);m.rotation.y=h;const W=(a,b)=>P(1968+a*q[2],15+b);for(const [a,b] of [[[-19,-3.5],[19,-3.5]],[[19,-3.5],[19,3.5]],[[19,3.5],[-19,3.5]],[[-19,3.5],[-19,-3.5]]]){const A=W(...a),B=W(...b);muroExtra(A[0],A[1],B[0],B[1],y+5,1)}}
  // torrecillas de vigilancia del costado oriental
  for(const x of [2075,2240,2400]){const q=P(x,13.6),y=alt(q[0],q[1]),o=new G();o.caja(0,1.7,0,2.2,4.2,2.2,BQ,2);o.caja(0,4.3,0,2.5,1,2.5,BQ2,2);for(const [a,b,w,d] of [[0,-1.26,1.5,.04],[0,1.26,1.5,.04],[1.26,0,.04,1.5],[-1.26,0,.04,1.5]])o.caja(a,4.45,b,w,.4,d,OS,0);o.caja(0,4.9,0,3,.16,3,BL,2);malla(o,q[0],y,q[1]).rotation.y=atan2(-q[3],q[2])}
  // delineadores flexibles en las bocacalles
  {const o=new G();o.caja(0,.045,0,.5,.09,.22,AM,0);o.caja(-.12,.047,0,.1,.092,.222,NG,0);o.caja(.12,.047,0,.1,.092,.222,NG,0);o.cil([0,.08,0],[0,.82,0],.045,.04,8,RJ);for(const y of [.42,.62])o.cil([0,y,0],[0,y+.09,0],.047,.047,8,[.78,.78,.76]);const L=[];for(const x of [1637,1869,2099,2156,2448])for(let i=0;i<3;i++)L.push(P(x+i*1.5,-4.55));const m=new T.InstancedMesh(o.geo(),mat,L.length),a=new T.Object3D();L.forEach((q,i)=>{a.position.set(q[0],max(piso(q[0],q[1]),alt(q[0],q[1])),q[1]);a.rotation.y=atan2(-q[3],q[2]);a.updateMatrix();m.setMatrixAt(i,a.matrix)});m.computeBoundingSphere();m.castShadow=true;g.esc.add(m)}
  // hidrantes de las esquinas
  for(const [x,z] of [[1104.8,76.2],P(2101,-6.7)]){const o=new G();o.cil([0,0,0],[0,.52,0],.10,.09,10,RJ);o.cil([0,.52,0],[0,.66,0],.11,.03,10,RJ);o.cil([-.17,.38,0],[.17,.38,0],.05,.05,8,RJ);o.cil([0,.36,0],[0,.36,.18],.06,.06,8,RJ);o.cil([0,0,0],[0,.05,0],.15,.15,10,NG);malla(o,x,piso(x,z),z)}}
