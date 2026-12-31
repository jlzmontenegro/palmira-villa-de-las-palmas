// Subir y bajar a la vista: camina hasta la puerta, la abre, se sienta y la cierra; en moto o bicicleta pasa la pierna por encima.
// La lógica del juego cambia de una vez (el vehículo ya es suyo): aquí solo se demora el mando y se dibuja el recorrido.
import * as T from 'three';
import {TIPOS} from './vehiculos.js';
const {sin,cos,min,max,atan2,hypot,PI}=Math,ss=(a,b,x)=>{x=max(0,min(1,(x-a)/(b-a)));return x*x*(3-2*x)},mz=(a,b,k)=>a+(b-a)*k;
// lámina de cuatro o más puntos (x,y,z) que se reacomoda para cada carro
const lamina=()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(18),3));g.setIndex([0,1,2,0,2,3,0,3,4,0,4,5]);return g},pone=(g,P)=>{const a=g.attributes.position;for(let i=0;i<6;i++)a.setXYZ(i,...P[min(i,P.length-1)]);a.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()};
export class Hoja{
  constructor(g){// hoja de la puerta: una lámina con su vidrio que gira en la bisagra, y el hueco oscuro detrás
    const M=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r,side:T.DoubleSide});this.o=new T.Group();this.la=new T.Mesh(new T.BoxGeometry(1,1,1),M(0xffffff,.35));this.fo=new T.Mesh(new T.BoxGeometry(1,1,1),M(0x141416,.8));this.ma=new T.Mesh(new T.BoxGeometry(.03,.03,.17),M(0x0d0d0e,.4));this.vi=new T.Mesh(lamina(),new T.MeshStandardMaterial({color:0x0c0f11,roughness:.08,transparent:true,opacity:.6,side:T.DoubleSide}));this.hu=new T.Mesh(lamina(),new T.MeshBasicMaterial({color:0x050505,side:T.DoubleSide}));this.bi=new T.Group();this.bi.add(this.la,this.fo,this.vi,this.ma);this.o.add(this.bi,this.hu);for(const m of [this.la,this.fo,this.vi])m.castShadow=true;this.o.visible=false;g.esc.add(this.o);g.queda.add(this.o)}
  pon(v,p,a,d=1){const o=this.o;o.visible=a>.01;if(!o.visible)return;const x=p.x,al=p.yc-p.y0;o.position.set(v.x,v.y,v.z);o.rotation.set(v.cab||0,v.h,v.ala||0,'YXZ');o.scale.x=d;this.bi.position.set(x,0,p.z1);this.bi.rotation.y=-a*1.12;
    this.la.material.color.setRGB(...v.col);this.la.scale.set(.045,al,p.l);this.la.position.set(0,p.y0+al/2,-p.l/2);this.fo.scale.set(.03,al*.92,p.l*.94);this.fo.position.set(-.035,p.y0+al/2,-p.l/2);const u=min(0,(p.zt??p.z1)-p.z1),in_=p.in||0;this.ma.position.set(.03,p.yc-.10,-p.l+.16);pone(this.vi.geometry,[[-.01,p.yc,-.06],[-.01,p.yc,-p.l+.04],[-in_,p.yt,-p.l+.07],[-in_,p.yt,max(u,-p.l*.8)-.03]]);
    this.hu.position.set(x+.004,0,p.z1);pone(this.hu.geometry,[[0,p.y0,0],[0,p.y0,-p.l],[0,p.yc,-p.l],[-in_,p.yt,-p.l+.02],[-in_,p.yt,max(u,-p.l*.8)],[0,p.yc,0]])}
}
export const puertaDe=v=>Abordo.prototype.puerta(v);
// cuerpo entrando de espaldas a la silla (k de 0 afuera a 1 sentado); d: +1 lado del conductor, -1 copiloto
export function entra(v,p,d,k){const t=TIPOS[v.tipo],m=ss(.30,.86,k);return {x:d*mz(t.W/2+.48,t.W*.215,m),z:mz(p.z1-p.l*.62,p.az,m),h:v.h+d*PI/2*(ss(.05,.35,k)-ss(.55,.95,k)),y:mz(0,p.as,ss(.20,.70,k))}}
export class Abordo{
  constructor(g){this.g=g;this.q=null;this.ho=new Hoja(g)}
  // medidas de la puerta del conductor (lado izquierdo, +x del vehículo)
  puerta(v){const t=TIPOS[v.tipo];if(t.moto||t.carr)return null;if(t.L>5.5)return {z1:v.tipo==='camion'?2.05:t.L/2-.35,l:.95,y0:v.tipo==='camion'?.85:.45,yc:1.75,yt:2.55,x:t.W/2+.01,as:v.tipo==='camion'?1.15:.75,az:v.tipo==='camion'?1.5:t.L/2-.8};
    const z1=(t.v?.[3]??1.05)-.22,z0=t.zB??-.2;return {z1,l:max(.7,z1-z0),y0:(t.b0??.2)+.12,yc:t.B??.98,yt:(t.ht??1.48)-.13,zt:(t.v?.[2]??.25)-.02,in:.16,x:t.W/2+.012,as:.03,az:.02}}
  lado(v,x,z){return (x-v.x)*cos(v.h)-(z-v.z)*sin(v.h)>=0?1:-1}
  empieza(v,sube,x,z,h){const t=TIPOS[v.tipo];if(t.carr)return this.q=null;const mo=!!t.moto,p=this.puerta(v),d=mo?this.lado(v,x,z):1;let l0=hypot(x-v.x,z-v.z);
    const X=(x-v.x)*cos(v.h)-(z-v.z)*sin(v.h),Z=(x-v.x)*sin(v.h)+(z-v.z)*cos(v.h);const px=mo?d*(t.tri?.75:.52):t.W/2+.48,pz=mo?-.25:p.z1-p.l*.62;const D=hypot(X-px,Z-pz);
    this.q={v,sube,mo,p,d,X,Z,px,pz,h,t:0,tc:sube?min(.95,D/3.2):0,ta:mo?.72:.95,l0};this.g.son.puerta&&0;return this.q}
  corta(){this.q=null;this.ho.o.visible=false}
  get dura(){return !!this.q}
  // devuelve cómo va el cuerpo: posición en el mundo, rumbo y pose
  paso(dt){const q=this.q;if(!q)return null;const g=this.g,J=g.J,v=q.v;q.t+=dt;const fin=q.tc+q.ta;if(!J.vivo||J.cai||q.sube&&J.veh!==v||!q.sube&&J.veh||v.roto||q.t>=fin){this.corta();return null}
    const c=cos(v.h),s=sin(v.h),W=(x,z)=>[v.x+x*c+z*s,v.z-x*s+z*c],r={y:v.y,pose:'pie',v:0,ocu:0};
    let x,z,h,k;const an=q.t<q.tc&&q.tc>0;if(q.sube&&an){k=q.t/q.tc;x=mz(q.X,q.px,k);z=mz(q.Z,q.pz,k);const [a,b]=W(q.px,q.pz),[e,f]=W(q.X,q.Z);h=atan2(a-e,b-f);if(k>.75)h=h+atan2(sin(v.h-h),cos(v.h-h))*ss(.75,1,k);r.v=max(.8,min(3.2,hypot(q.px-q.X,q.pz-q.Z)/q.tc))*(1-ss(.8,1,k)*.6);r.k=0}
    else{const u=(q.t-(q.sube?q.tc:0))/q.ta;k=q.sube?u:1-u;r.k=k;h=v.h;
      if(q.mo){/* pasa la pierna y se sienta */const m=ss(.10,.80,k);x=q.px*(1-m);z=mz(q.pz,TIPOS[v.tipo].bici?-.25:-.30,m);r.pose='monta';r.lad=q.d;r.y+=mz(0,TIPOS[v.tipo].bici?-.02:-.03,m)}
      else{/* de espaldas a la silla: entra primero la cadera */const m=ss(.30,.86,k),p=q.p;x=mz(q.px,TIPOS[v.tipo].W*.215,m);z=mz(q.pz,p.az,m);h=v.h+PI/2*(ss(.05,.35,k)-ss(.55,.95,k));r.y+=mz(0,p.as,ss(.20,.70,k));r.pose='entra';r.ocu=k>.93}}
    [r.x,r.z]=W(x,z);r.h=h;if(!q.mo)this.ho.pon(v,q.p,q.sube?(an?ss(.55,1,q.t/q.tc)*.55:mz(.55,1,ss(0,.18,(q.t-q.tc)/q.ta))*(1-ss(.72,.98,(q.t-q.tc)/q.ta))):ss(0,.18,q.t/q.ta)*(1-ss(.74,1,q.t/q.ta)));return r}
}
