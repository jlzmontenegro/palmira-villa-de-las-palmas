// Expreso Pradera: el bus blanco de líneas verdes y naranjas que pasa por la carrera primera y la calle 42, de 6 a. m. a 10 p. m.
import * as T from 'three';
import {M,enLinea,INT} from './datos.js';
const {hypot,random:az,atan2}=Math;
const VIAS=['Carrera 1','Calle 42'];
export class Expreso{
  constructor(g){this.g=g;this.t=4;this.E=VIAS.map(n=>M.tramos.filter(e=>M.nombres[e.n]===n&&e.c<=4&&e.L>14&&!e.tierra))}
  activo(){const h=this.g.hora;return h>=6&&h<22}
  // Sale por una punta de la vía, fuera de la vista, y viene hacia donde está el jugador
  sale(k){const g=this.g,J=g.J,V=[];for(const e of this.E[k]){const o=enLinea(e,e.L/2,{}),D=hypot(o.x-J.x,o.z-J.z);if(D<125||D>270)continue;const ha=(J.x-o.x)*o.dx+(J.z-o.z)*o.dz;if(e.o&&ha<0)continue;V.push([e,ha>=0?1:-1])}if(!V.length)return false;const [e,sen]=V[az()*V.length|0],s=g.sim,v=s.nuevo('expreso',0,0,0,'trafico');Object.assign(v,{e,sen,s:e.L*.4,car:.8,pr:.92,para:0,vf:7,ruta:VIAS[k],col:[.80,.81,.79]});const o=s.punto(v,v.s,{});v.x=o.x;v.z=o.z;v.h=atan2(o.dx,o.dz);if(s.V.some(w=>w!==v&&hypot(w.x-v.x,w.z-v.z)<15)){s.V=s.V.filter(w=>w!==v);return false}return true}
  paso(dt){if((this.t-=dt)>0)return;this.t=3;const g=this.g,J=g.J;if(!this.activo()||g.sim.nT<1)return;if(g.sim.V.filter(v=>v.tipo==='expreso').length>1)return;let k=-1,m=230;this.E.forEach((L,i)=>{for(const e of L)for(let q=0;q<e.p.length;q+=2){const d=hypot(e.p[q]-J.x,e.p[q+1]-J.z);if(d<m){m=d;k=i}}});if(k<0)return;if(this.sale(k))this.t=38+az()*32}
}
// Nombre a los lados, adelante y atrás
export function letrasExpreso(t,n){const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';x.font='italic 700 118px "Barlow Condensed","Arial Narrow",sans-serif';x.fillStyle='#0b6a2c';x.fillText('EXPRESO',290,64,500);x.fillStyle='#e2690c';x.fillText('PRADERA',745,64,500);x.fillStyle='#15120c';x.fillRect(0,128,1024,128);x.font='700 96px "Barlow Condensed","Arial Narrow",sans-serif';x.fillStyle='#ffb52e';x.fillText('EXPRESO PRADERA',512,196,980);
  const te=new T.CanvasTexture(c);te.colorSpace=T.SRGBColorSpace;te.anisotropy=8;const P=[],U=[],N=[],pon=(A,B,C,D,n_,v0,v1)=>{for(const [q,u,v] of [[A,0,v0],[B,1,v0],[C,1,v1],[A,0,v0],[C,1,v1],[D,0,v1]]){P.push(...q);U.push(u,v);N.push(...n_)}},w=t.W/2+.030,l=t.L/2,a=1.62,y0=.60,y1=1.02;
  pon([w,y0,a],[w,y0,-a],[w,y1,-a],[w,y1,a],[1,0,0],.5,1);pon([-w,y0,-a],[-w,y0,a],[-w,y1,a],[-w,y1,-a],[-1,0,0],.5,1);const f=l+.035,b=t.W*.33;pon([-b,2.52,f],[b,2.52,f],[b,2.74,f],[-b,2.74,f],[0,0,1],0,.5);pon([b,1.12,-f],[-b,1.12,-f],[-b,1.36,-f],[b,1.36,-f],[0,0,-1],.5,1);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({map:te,transparent:true,alphaTest:.3,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2}),n);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.count=0;return m}
