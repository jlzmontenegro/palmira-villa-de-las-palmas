// Lo que se dobla o se cae cuando lo golpea un vehículo: placas de las esquinas y árboles.
import * as T from 'three';
import {C,clave,alt} from './datos.js';
import {TIPOS} from './vehiculos.js';
const {hypot,sin,cos,sqrt,min,max,PI,random:az}=Math;
const q1=new T.Quaternion(),eje=new T.Vector3();
// Giro desde la base hacia la dirección del golpe
export const inclina=(o,q)=>o.inc?q.premultiply(q1.setFromAxisAngle(eje.set(o.iz,0,-o.ix),o.inc)):q;
export class Golpeables{
  constructor(g){this.g=g;this.an=[]}
  // im: velocidad del choque en m/s. Devuelve cuánto se frena el vehículo, o null si aguanta como un muro
  golpe(o,im,v,vx,vz){const m=o.arb||o.pla;if(!m||m.caido)return null;const g=this.g;/* un mismo golpe cuenta una sola vez */if(g.sim.t-(m.tG??-9)<.45)return null;m.tG=g.sim.t;const l=hypot(vx,vz)||1,E=im*sqrt(TIPOS[v.tipo].masa??1),dx=vx/l,dz=vz/l,x=o.x,z=o.z,y=alt(x,z),J=g.J,D=hypot(x-J.x,z-J.z),S=max(0,1-D/60);
    if(o.pla){if(E<1.6)return null;const cae=E>7||(m.inc||0)>.9;this.mueve(o,m,dx,dz,cae?1.50:min(1.05,(m.inc||0)+.22+E*.085),cae?.42:.20,cae);g.par.emite(0,cae?16:7,x,y+.7,z,{v:[dx*3,1.6,dz*3],d:2.4,c:[1,.7,.3],s:.10,vida:.4});if(S)g.son.en({x,z},q=>q.lata(cae?1:.6),{ref:12,max:80,dur:1.4});return cae?.93:.82}
    const f=.75+.5*min(1.6,m.s||1),hojas=n=>{for(let i=0;i<4;i++)g.par.emite(2,n,x+az()*2-1,y+(m.t===1?9:4)+az()*1.5,z+az()*2-1,{v:[dx,-.6,dz],d:1.6,c:i%2?[.16,.30,.07]:[.30,.38,.10],s:.16,vida:2.4})};
    if(E<4*f){this.mueve(o,m,dx,dz,m.inc||0,.5,false,.03+E*.007);hojas(1);return null}
    if(E<12*f&&(m.inc||0)<.34){this.mueve(o,m,dx,dz,min(.40,(m.inc||0)+.05+(E-4*f)*.028),.35,false,.05);hojas(3);if(S)g.son.en({x,z},q=>q.madera(.6),{ref:12,max:80,dur:1.8});return null}
    this.mueve(o,m,dx,dz,m.t===1?1.46:1.38,1.35,true);hojas(6);if(S)g.son.en({x,z},q=>q.madera(1),{ref:14,max:90,dur:2});return .52}
  mueve(o,m,dx,dz,a,t,cae,te=0){const i0=m.inc||0;if(i0<.02||cae){m.ix=dx;m.iz=dz}if(cae){m.caido=1;o.r=0}this.an=this.an.filter(q=>q.m!==m);this.an.push({o,m,i0,a,t,k:0,cae,te,on:0})}
  pinta(q){const {m,o}=q,g=this.g;if(o.pla){g.mun.letreros.placa(m);return}const c=g.mun.cel.get(clave(Math.floor(m.x/C),Math.floor(m.z/C)));if(!c?.g)return;for(const e of c.g.children){const L=e.userData.arb;if(!L)continue;const i=L.indexOf(m);if(i<0)continue;const A=this.A||(this.A=new T.Matrix4());g.mun.ponArbol(m,A);e.setMatrixAt(i,A);e.instanceMatrix.needsUpdate=true;return}}
  paso(dt){if(!this.an.length)return;const g=this.g;this.an=this.an.filter(q=>{q.k+=dt;const m=q.m,u=min(1,q.k/q.t);if(q.cae){m.inc=q.i0+(q.a-q.i0)*u*u*(q.o.arb?u:1);if(u>=1){const r=q.k-q.t;m.inc=q.a-Math.abs(sin(r*13))*.05*Math.exp(-r*5);if(!q.on){q.on=1;const L=q.o.arb?m.t===1?11:4.2:1.8;for(let i=1;i<4;i++){const x=m.x+m.ix*L*i/3,z=m.z+m.iz*L*i/3;g.par.emite(2,q.o.arb?7:2,x,alt(x,z)+.2,z,{v:[0,.8,0],d:1.6,c:[.50,.44,.34],s:q.o.arb?.9:.3,vida:1.3})}if(q.o.arb)g.son.en(m,s=>{s.golpe();s.ruido(.5,1900,.35,.5)},{ref:14,max:70})}}}
      else m.inc=q.i0+(q.a-q.i0)*sin(u*PI/2)+q.te*sin(q.k*17)*Math.exp(-q.k*3.2);const fin=q.k>q.t+1.4;if(fin&&!q.cae)m.inc=q.a;if(!m.ix&&!m.iz)m.ix=1;this.pinta(q);return !fin})}
}
