// Reparto: los personajes que acompañan a Andrés en las misiones. Caminan con él, abren la puerta, se suben,
// viajan (en la cabina o en el platón) y se bajan. También el operativo de la policía y la tarima del cantante.
import * as T from 'three';
import {alt,piso,ruta,calleEn,adentro,choca,enLinea} from './datos.js';
import {ropa,ropaPoli} from './gente.js';
import {TIPOS} from './vehiculos.js';
import {Hoja,puertaDe,entra} from './abordo.js';
const {sin,cos,min,max,atan2,hypot,PI,random:az}=Math,ss=(a,b,x)=>{x=max(0,min(1,(x-a)/(b-a)));return x*x*(3-2*x)},mz=(a,b,k)=>a+(b-a)*k,gir=(a,b)=>atan2(sin(b-a),cos(b-a));
export class Reparto{
  constructor(g){this.g=g;this.L=[];this.V=[];this.H=[]}
  pon(n,x,z,o={}){const C=this.g.mis.cara[n]||{},q=choca(x,z,.35,alt(x,z)+.5);if(q){x=q.x;z=q.z}const p={...(o.poli?ropaPoli():ropa(o.tp||C.tp)),...C,x,z,h:o.h||0,f:az(),v:0,pose:0,nom:n,id:C.id??az(),est:5,clie:2,...o.p};p.y=piso(x,z);const A={n,m:'quieto',mira:1,...o,p};this.L.push(A);return A}
  sigue(A,k=0){A.m='sigue';A.k=k;return A}
  va(A,x,z,al,v=1.5){A.m='va';A.d=[x,z];A.al=al;A.vm=v;return A}
  sube(A,v,l){A.m='sube';A.v=v;A.l=l;A.t=0;A.fa=0;return A}
  baja(A,al){if(A.m!=='dentro'){A.m='quieto';al?.();return A}A.m='baja';A.t=0;A.al=al;return A}
  quita(A){const i=this.L.indexOf(A);if(i>=0)this.L.splice(i,1);this.suelta(A)}
  limpia(){for(const A of this.L)this.suelta(A);this.L=[];for(const v of this.V){v.ia=null;v.fijo=0;if(v.est==='mision')v.est='aparcado';v.sir=0;v.ru=null}this.V=[];if(this.tar){this.g.esc.remove(this.tar);this.tar.traverse(m=>m.geometry?.dispose());this.tar=null}}
  // hoja de puerta libre para esa persona
  hoja(A){return A.hj||(A.hj=this.H.find(h=>!h.uso)||(this.H.push(new Hoja(this.g)),this.H.at(-1)),A.hj.uso=1,A.hj)}
  suelta(A){if(A.hj){A.hj.o.visible=false;A.hj.uso=0;A.hj=null}}
  // de pie al borde de la vía, mirando hacia ella
  orilla(x,z,s=0){const b=calleEn(x,z,4,900),e=enLinea(b.e,max(0,min(b.e.L,b.s+s)),{}),w=b.e.w/2+1.3;let X=e.x-e.dz*w,Z=e.z+e.dx*w;if(adentro(X,Z)){X=e.x+e.dz*w;Z=e.z-e.dx*w}return [X,Z,{h:atan2(e.x-X,e.z-Z)}]}
  // al terminar, los que quedaron a pie siguen su camino como cualquier vecino
  despide(){const g=this.g;for(const A of this.L)if(A.m!=='dentro'&&!A.y&&!A.oc){const {_q,...p}=A.p;if(hypot(p.x-g.J.x,p.z-g.J.z)<90)g.com.crea(p.x,p.z,{...p,est:A.esp?5:0,v:1.2,pose:0,clie:0,mis:0,arm:undefined,...(A.poli?{bando:'poli'}:{})})}this.limpia()}
  get todos(){return this.L.every(A=>A.m==='dentro')}
  // puesto en el vehículo: lado (+1 conductor), puerta y si va en el platón
  puesto(v,l){const t=TIPOS[v.tipo];if(l==='platon'||l==='platon2')return {d:l==='platon'?-1:1,pla:1,px:(l==='platon'?-1:1)*(t.W/2+.42),pz:-1.75};const p=puertaDe(v),d=l==='copiloto'||l==='atras'?-1:1;if(l==='atras'||l==='atrasI'){const z=p.z1-p.l-.06;p.z1=z;p.l=.78;p.az=z-.55;p.zt=undefined;p.atr=1}return {d,p,px:d*(t.W/2+.48),pz:p.z1-p.l*.62}}
  W(v,x,z){const c=cos(v.h),s=sin(v.h);return [v.x+x*c+z*s,v.z-x*s+z*c]}
  anda(A,x,z,vm,dt){const p=A.p,X=x-p.x,Z=z-p.z,l=hypot(X,Z);if(l<.12){p.v=max(0,p.v-dt*9);return true}const u=min(vm,l*3.2);p.v+=(u-p.v)*min(1,dt*7);const h=atan2(X,Z);p.h+=gir(p.h,h)*min(1,dt*9);const d=min(l,p.v*dt);p.x+=X/l*d;p.z+=Z/l*d;if(!A.libre){const q=choca(p.x,p.z,.3,p.y+.5);if(q){p.x=q.x;p.z=q.z}}p.f+=d/1.5;p.pose=A.esp?24:0;return l<.16}
  paso(dt){const g=this.g,J=g.J;for(const v of this.V)v.mv?.(v,dt);
    for(const A of [...this.L]){const p=A.p;A.oc=0;if(A.hace){A.hace(A,dt);p.y=A.y??piso(p.x,p.z);continue}
      if(A.m==='quieto'){p.v=max(0,p.v-dt*9);const D=hypot(J.x-p.x,J.z-p.z);if(A.mira&&D<11&&!A.fh)p.h+=gir(p.h,atan2(J.x-p.x,J.z-p.z))*min(1,dt*5);else if(A.fh!==undefined)p.h+=gir(p.h,A.fh)*min(1,dt*5);p.pose=A.esp?24:A.pose??0}
      else if(A.m==='sigue'){const a=J.h+PI+(A.k%2?-.55:.55),r=1.7+A.k*.35,x=J.x+sin(a)*r,z=J.z+cos(a)*r,D=hypot(x-p.x,z-p.z);if(D>32&&!J.veh){const e=g.cy+PI,X=J.x-sin(e)*9,Z=J.z-cos(e)*9;if(!adentro(X,Z)){p.x=X;p.z=Z}}if(D>.7||A.an){A.an=D>.35;this.anda(A,x,z,D>7?5.6:D>3?3.4:1.7,dt)}else{p.v=max(0,p.v-dt*9);p.pose=0;p.h+=gir(p.h,atan2(J.x-p.x,J.z-p.z))*min(1,dt*3)}}
      else if(A.m==='va'){A.tv=(A.tv||0)+dt;if(A.tv>12){p.x=A.d[0];p.z=A.d[1]}if(this.anda(A,...A.d,A.vm,dt)){A.tv=0;A.m='quieto';const f=A.al;A.al=null;f?.(A)}}
      else if(A.m==='sube'){const v=A.v,q=this.puesto(v,A.l),[x,z]=this.W(v,q.px,q.pz);
        if(!A.fa){A.t+=dt;const D=hypot(x-p.x,z-p.z);A.libre=D<2.2||A.t>3.5;// rodea el vehículo si la puerta queda del otro lado
          const lx=(p.x-v.x)*cos(v.h)-(p.z-v.z)*sin(v.h),lz=(p.x-v.x)*sin(v.h)+(p.z-v.z)*cos(v.h),t=TIPOS[v.tipo];let X=x,Z=z;if(lx*q.d<t.W/2&&D>1.2){const e=A.pu??(A.pu=lz>0?1:-1);[X,Z]=this.W(v,abs(lz)<t.L/2+.3?(lx*q.d<0?-q.d:q.d)*(t.W/2+.6):q.d*(t.W/2+.7),e*(t.L/2+.75));if(hypot(X-p.x,Z-p.z)<.4)[X,Z]=this.W(v,q.d*(t.W/2+.7),e*(t.L/2+.75))}
          if(this.anda(A,X,Z,D>6?5.4:2.6,dt)&&X===x||D<.2||A.t>14){A.fa=1;A.t=0;A.libre=0;A.pu=undefined;g.son.puerta?.()}}
        else{A.t+=dt/(q.pla?1.15:1.05);this.cuerpo(A,q,A.t);if(A.t>=1){A.m='dentro';this.suelta(A);const f=A.al;A.al=null;f?.(A)}}}
      else if(A.m==='baja'){const q=this.puesto(A.v,A.l);A.t+=dt/(q.pla?1.0:.95);this.cuerpo(A,q,1-A.t);if(A.t>=1){A.m='quieto';this.suelta(A);p.y=piso(p.x,p.z);p.pose=0;p.cab=p.ala=0;const f=A.al;A.al=null;f?.(A)}continue}
      if(A.m==='dentro'){const v=A.v,q=this.puesto(v,A.l);if(v.roto){A.m='quieto';continue}if(q.pla)this.cuerpo(A,q,1);else{A.oc=1;p.x=v.x;p.z=v.z;p.y=v.y}continue}
      if(A.m!=='sube'||!A.fa)p.y=piso(p.x,p.z)}}
  cuerpo(A,q,k){const p=A.p,v=A.v;p.v=0;if(q.pla){// trepa por el costado del platón y se sienta en el borde, mirando hacia adentro
      const a=ss(.08,.58,k),b=ss(.38,.92,k),x=mz(q.px,q.d*.60,b),y=mz(0,.80,a)+.10*sin(PI*b);[p.x,p.z]=this.W(v,x,mz(q.pz,-1.62,b));p.h=v.h-q.d*PI/2;p.y=v.y+y-sin(v.cab||0)*-1.62;if(k>.80){p.pose=6;p.cab=0}else{p.pose=21;p.km=min(.62,k);p.lad=1}return}
    const e=entra(v,q.p,q.d,k);[p.x,p.z]=this.W(v,e.x,e.z);p.h=e.h;p.y=v.y+e.y;p.pose=22;p.km=k;A.oc=k>.93;this.hoja(A).pon(v,q.p,k<.18?ss(0,.18,k):1-ss(.72,.98,k),q.d)}
  dibuja(dt,som){for(const A of this.L){const p=A.p;if(A.oc)continue;this.g.mul.pon(p);if(p.pose!==6)som(p)}}
  // ── Operativo: patrullas con sirena que llegan en fila y frenan cerca del punto ──
  operativo(x,z,n=3,al){const g=this.g,s=g.sim,b=calleEn(x,z,6,200);let R=null;for(const r of [150,115,190,80])for(let i=0;i<10&&!R;i++){const a=i*.628+az()*.4,q=calleEn(x+sin(a)*r,z+cos(a)*r,6,60);if(!q)continue;const w=ruta(q.x,q.z,b.x,b.z);if(!w||w.length<6)continue;let L=0;for(let k=2;k<w.length;k+=2)L+=hypot(w[k]-w[k-2],w[k+1]-w[k-1]);if(L>70&&L<330)R=w}
    if(!R){R=[b.x+sin(.8)*70,b.z+cos(.8)*70,b.x,b.z]}
    const O=[];let falt=n;for(let i=0;i<n;i++){const v=s.nuevo('policia',R[0],R[1],atan2(R[2]-R[0],R[3]-R[1]),'mision');v.fijo=1;v.sir=1;v.ru=null;s.traza(v,R);const T_=v.lr.at(-1),fin=max(12,T_-4-i*7.2);v.d=max(0,min(fin-40,T_-95)-i*11);v.vf=12;s.V=s.V.filter(w=>w===v||w.fijo||w===g.J.veh||w.est==='mision'||hypot(w.x-v.x,w.z-v.z)>9);s.avanza(v,12,.001,true);{let k=1;while(k<v.lr.length-1&&v.lr[k]<v.d)k++;const u=(v.d-v.lr[k-1])/((v.lr[k]-v.lr[k-1])||1),dx=R[k*2]-R[k*2-2],dz=R[k*2+1]-R[k*2-1],l=hypot(dx,dz)||1;v.x=R[k*2-2]+dx*u-dz/l*1.3;v.z=R[k*2-1]+dz*u+dx/l*1.3;v.h=atan2(dx,dz);s.postura(v,0,0,1)}
      let t=0;v.mv=(w,dt)=>{if(w.listo)return;t+=dt;const r=fin-w.d;if(r<.5&&w.vf<.6||t>20){w.vf=w.vx=w.vz=0;w.fr=1;w.listo=1;s.postura(w,0,0,.1);if(!--falt)al?.(O);w.alPara?.(w);return}s.avanza(w,min(14,Math.sqrt(max(0,2*4.5*r))),dt,false)};this.V.push(v);O.push(v)}
    return O}
  // ── Tarima del cantante: un balcón iluminado sobre la puerta del local ──
  tarima(d){const g=this.g,q=calleEn(d.x,d.z,5,80);let nx=q.x-d.x,nz=q.z-d.z,l=hypot(nx,nz)||1;nx/=l;nz/=l;let k=0;while(k<8&&!adentro(d.x-nx*k,d.z-nz*k))k+=.05;const tx=nz,tz=-nx,W=(a,b)=>[d.x-nx*k+tx*a+nx*b,d.z-nz*k+tz*a+nz*b];let a0=0,mj=-1;for(const a of [2.9,-2.9,2.2,-2.2,3.6,-3.6]){let n=0;for(const u of [-1.6,-.8,0,.8,1.6])if(adentro(...W(a+u,-.35))&&!adentro(...W(a+u,.45)))n++;if(n>mj){mj=n;a0=a}}
    const [cx,cz]=W(a0,0),G=new T.Group(),h=atan2(nx,nz),y0=alt(...W(a0,.6)),M=(c,r=.7,e)=>new T.MeshStandardMaterial({color:c,roughness:r,...(e?{emissive:e,emissiveIntensity:2.2}:{})}),ca=(w,hh,l,x,y,z,m)=>{const b=new T.Mesh(new T.BoxGeometry(w,hh,l),m);b.position.set(x,y,z);b.castShadow=true;G.add(b);return b},cil=(r,hh,x,y,z,m)=>{const b=new T.Mesh(new T.CylinderGeometry(r,r,hh,12),m);b.position.set(x,y,z);G.add(b);return b};
    const ne=M(0x15151a,.6),me=M(0x8a8c90,.35),ro=M(0xff3f78,.5,0xff2a66),am=M(0xffc65a,.5,0xffa62a);const Y=3.42;
    ca(3.5,.16,1.45,0,Y,.72,ne);ca(3.5,.05,.03,0,Y-.02,1.46,ro);for(const s of [-1,1]){const b=ca(.07,.07,1.55,s*1.5,Y-.48,.62,me);b.rotation.x=.62;ca(.05,.95,.05,s*1.70,Y+.52,1.40,me);ca(.03,.03,1.35,s*1.70,Y+.98,.74,me);ca(.42,.86,.36,s*1.38,Y+.52,.24,ne);for(const e of [.32,.72]){const c=cil(.13,.02,s*1.38,Y+e,.43,M(0x2b2b30,.4));c.rotation.x=PI/2}}
    ca(3.44,.04,.04,0,Y+.98,1.40,me);for(let i=-8;i<=8;i++)cil(.011,.92,i*.2,Y+.52,1.40,me);cil(.012,1.32,.14,Y+.74,1.02,me);cil(.12,.02,.14,Y+.09,1.02,ne);cil(.026,.10,.14,Y+1.43,1.02,M(0x303036,.3));
    // cortina, bombillos y reflectores
    ca(3.3,2.05,.05,0,Y+1.12,.05,M(0x4a0a1c,.95));for(let i=0;i<13;i++){const b=new T.Mesh(new T.SphereGeometry(.045,8,6),i%2?ro:am);b.position.set(-1.62+i*.27,Y+2.20-.10*sin(i/12*PI),.42);G.add(b)}ca(3.5,.05,.05,0,Y+2.28,.42,me);for(const s of [-1,1]){const b=ca(.05,2.2,.05,s*1.70,Y+1.18,.42,me);const f=cil(.085,.18,s*1.2,Y+2.10,.55,am);f.rotation.x=-.7}
    const lu=new T.PointLight(0xffb46a,14,7,1.6);lu.position.set(0,Y+2.0,1.5);G.add(lu);G.position.set(cx+nx*.24,y0,cz+nz*.24);G.rotation.y=h;g.esc.add(G);this.tar=G;return {y:y0+Y+.08,h,p:W(a0,.96),W,a0,n:[nx,nz]}}
  canta(n,x,z,y,h){const A=this.pon(n,x,z,{libre:1});A.y=y;A.p.x=x;A.p.z=z;A.p.y=y;A.hace=(A,dt)=>{A.p.pose=23;A.p.v=0;A.p.h=h+sin(this.g.sim.t*.7)*.28};return A}
}
const abs=Math.abs;
