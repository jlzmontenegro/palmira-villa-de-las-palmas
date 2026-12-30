// Pedazos que saltan en los choques, humo de los carros golpeados y remiendos con cinta
import * as T from 'three';
import {piso,INT} from './datos.js';
import {TIPOS} from './vehiculos.js';
const {sin,cos,min,max,hypot,random:az}=Math,N=72;
export class Danos{
  constructor(g){this.g=g;this.i=0;this.L=[];const m=this.m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.45,metalness:.1}),N);m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(N*3),3);m.castShadow=true;m.frustumCulled=false;m.count=0;g.esc.add(m);this.A=new T.Matrix4();this.q=new T.Quaternion();this.e=new T.Euler();this.v=new T.Vector3();this.s=new T.Vector3()}
  suelta(x,y,z,vx,vy,vz,s,c){const p={x,y,z,vx,vy,vz,s,c,a:az()*6,b:az()*6,wa:(az()-.5)*16,wb:(az()-.5)*16,t:50+az()*20};if(this.L.length<N)this.L.push(p);else this.L[this.i++%N]=p}
  choque(v,x,y,z,im,nx,nz){if(!v||im<4.5||INT.d)return;const t=TIPOS[v.tipo];if(!t||t.bici)return;const n=min(9,(im-3)*.6)|0,V=.35;for(let i=0;i<n;i++){const r=az(),c=r<.45?v.col:r<.75?[.03,.03,.032]:r<.9?[.55,.60,.60]:[.55,.03,.02],k=r>.75?.5:1;this.suelta(x,y+az()*.3,z,(v.vx||0)*V+nx*(1+az()*3)+(az()-.5)*4,1.5+az()*3,(v.vz||0)*V+nz*(1+az()*3)+(az()-.5)*4,[(.06+az()*.16)*k,(.02+az()*.03),(.05+az()*.14)*k],c)}
    if(im>6)this.g.son.ruido?.(.22,5200,min(.4,im*.022),.9);
    // con el frente o la cola destrozados se cae el bómper; con el costado, el espejo
    const g=v.gp;if(!g||t.moto||v.tipo==='vagon')return;const s=sin(v.h),h=cos(v.h);for(const [k,d] of [[0,1],[1,-1]])if(g[k]>.72&&!(v.sb?.[k])){(v.sb=v.sb||{})[k]=1;const o=d*(t.L/2+.1);this.suelta(v.x+s*o,v.y+.45,v.z+h*o,(v.vx||0)*.5+s*d*2,2,(v.vz||0)*.5+h*d*2,[t.W*.86,.16,.09],v.col)}for(const [k,d] of [[2,1],[3,-1]])if(g[k]>.6&&!(v.sb?.[k])){(v.sb=v.sb||{})[k]=1;this.suelta(v.x+h*d*t.W*.5,v.y+1,v.z-s*d*t.W*.5,h*d*2,1.5,-s*d*2,[.10,.13,.16],[.03,.03,.032])}}
  paso(dt){const g=this.g,J=g.J,L=this.L;if(INT.d){this.m.visible=false;return}
    for(const p of L){p.t-=dt;if(!p.q){p.vy-=9.8*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.a+=p.wa*dt;p.b+=p.wb*dt;const y=piso(p.x,p.z)+p.s[1]/2+.01;if(p.y<y){p.y=y;if(p.vy<-1.2){p.vy*=-.32;p.vx*=.6;p.vz*=.6;p.wa*=.5}else{p.vy=0;const k=Math.exp(-dt*7);p.vx*=k;p.vz*=k;p.wb*=k;p.a=0;if(hypot(p.vx,p.vz)<.08)p.q=1}}}}
    this.L=L.filter(p=>p.t>0);let n=0;for(const p of this.L){this.e.set(p.a,p.b,0);this.q.setFromEuler(this.e);const k=min(1,p.t);this.A.compose(this.v.set(p.x,p.y,p.z),this.q,this.s.set(p.s[0]*k,p.s[1]*k,p.s[2]*k));this.m.setMatrixAt(n,this.A);this.m.instanceColor.setXYZ(n++,...p.c)}this.m.count=n;this.m.visible=n>0;if(n)this.m.instanceMatrix.needsUpdate=this.m.instanceColor.needsUpdate=true;
    for(const v of g.sim.V){const f=v.gp?.[0]||0;if(v.roto||f<.5&&v.dano<=60||hypot(v.x-J.x,v.z-J.z)>70)continue;const t=TIPOS[v.tipo];if(t.bici)continue;const grave=v.dano>60;if(grave&&v===J.veh)continue;if(az()<dt*(grave?10:5+f*5)){const o=t.L*.38;g.par.emite(1,1,v.x+sin(v.h)*o,v.y+.95,v.z+cos(v.h)*o,{v:[0,1.2,0],d:.3,c:grave?[.12,.12,.12]:[.75,.76,.78],s:.42,vida:1.2})}}
    // Lo que venden en el Todo a 5.000 se usa solo
    const P=g.vida.pro,v=J.veh;if(P.cinta>0&&v&&v.dano>45&&v.dano<100&&!v.roto&&hypot(v.vx,v.vz)<.4&&!J.est){this.tc=(this.tc||0)+dt;if(this.tc>1.6){this.tc=0;P.cinta--;v.dano=max(8,v.dano-45);if(v.gp)v.gp=v.gp.map(q=>q*.55);g.son.clic?.(0,900,.2);g.hud.nota('Remiendo con cinta y alambre · quedan '+P.cinta);g.guarda()}}else this.tc=0;
    if(P.cura>0&&J.vivo&&J.salud<30&&!g.mis.nada){this.th=(this.th||0)+dt;if(this.th>1.2){this.th=0;P.cura--;J.salud=min(100,J.salud+40);g.hud.nota('Botiquín de bolsillo · quedan '+P.cura);g.guarda()}}else this.th=0}}
