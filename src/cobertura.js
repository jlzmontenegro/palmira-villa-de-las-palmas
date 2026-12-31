// Cubrirse: pegado a un muro, un carro o una moto. Al apuntar se asoma por la esquina o por encima; al recargar se esconde.
import {rayo,choca,alt,piso,prepara} from './datos.js';
import {TIPOS} from './vehiculos.js';
const {sin,cos,abs,min,max,hypot,atan2,sign,PI}=Math,w_=a=>atan2(sin(a),cos(a));
const DM=.40,R0=2.1;
export class Cobertura{
  constructor(g){this.g=g;this.c=null;this.as=0;this.o=0;this.la=1;this.k=0;this.tS=0;this.tV=0;this.av=0}
  // El mejor parapeto cercano; prefiere el que se tiene al frente
  busca(){const J=this.g.J,y=J.y+.6;let b=null,m=1e9;prepara(J.x,J.z,12);
    for(let i=0;i<28;i++){const a=i/28*2*PI,s=sin(a),c=cos(a),r=rayo(J.x,J.z,y,s,c,0,R0);if(r>=R0)continue;const p=r-.45*cos(a-J.h);if(p<m){m=p;b={a,r}}}
    let W=null;if(b){const s=sin(b.a),c=cos(b.a),q=choca(J.x+s*(b.r-.04),J.z+c*(b.r-.04),.2,y);if(q){const nx=q.nx,nz=q.nz,x=J.x+s*b.r+nx*DM,z=J.z+c*b.r+nz*DM;if(rayo(x,z,y,-nx,-nz,0,DM+.3)<DM+.3)W={x,z,nx,nz,baja:rayo(x,z,J.y+1.35,-nx,-nz,0,DM+.4)>=DM+.4}}}
    // En esquinas y salientes la normal del choque sale en diagonal: vale la dirección del punto más cercano del muro
    if(b&&!W){let r=R0,a=0;for(let i=0;i<72;i++){const h=i/72*2*PI,q=rayo(J.x,J.z,y,sin(h),cos(h),0,R0);if(q<r){r=q;a=h}}if(r<R0){const nx=-sin(a),nz=-cos(a),x=J.x-nx*(r-DM),z=J.z-nz*(r-DM);if(rayo(x,z,y,-nx,-nz,0,DM+.3)<DM+.3)W={x,z,nx,nz,baja:rayo(x,z,J.y+1.35,-nx,-nz,0,DM+.4)>=DM+.4}}}
    let V=null;for(const v of this.g.sim.V){const t=TIPOS[v.tipo];if(t.bici||v.est==='vagon'||hypot(v.vx||0,v.vz||0)>1)continue;const X=J.x-v.x,Z=J.z-v.z;if(X*X+Z*Z>90||abs(J.y-v.y)>1.4)continue;const s=sin(v.h),c=cos(v.h),f=X*s+Z*c,l=-X*c+Z*s,df=max(0,abs(f)-t.L/2),dl=max(0,abs(l)-t.W/2),d=hypot(df,dl);if(d>R0-.3)continue;
      const la=t.moto||dl>=df,nx=la?-c*sign(l):s*sign(f),nz=la?s*sign(l):c*sign(f),p=d-.45*-(nx*sin(J.h)+nz*cos(J.h));if(p<m){m=p;V={v,la,sg:sign(la?l:f)||1,u:la?f:l,baja:t.L<5.6||!!t.moto}}}
    return V||W}
  alterna(){const g=this.g,J=g.J;if(this.c)return this.sal();if(!J.vivo||J.veh||J.cai||J.sen||g.cine||!J.suelo)return;const c=this.busca();if(!c)return g.hud.sub('No hay dónde cubrirse aquí. Acércate a un muro, un carro o una moto.',3);
    this.c=c;this.o=0;this.as=0;this.tS=0;J.v=0;g.son.ruido(.09,340,.16,.9);if(!this.vio){this.vio=1;g.hud.sub(g.tactil?'A cubierto. Dispara para asomarte; en ⋯, «Cubrirse» para salir.':'A cubierto. Apunta para asomarte y V para salir.',4)}}
  sal(){if(!this.c)return;this.c=null;this.as=0;this.g.J.agaM=false}
  // Marco del parapeto: punto, normal hacia afuera y dirección a lo largo
  marco(c){if(!c.v)return c;const v=c.v,t=TIPOS[v.tipo],s=sin(v.h),k=cos(v.h),lim=(c.la?t.L:t.W)/2;const nx=c.la?-k*c.sg:s*c.sg,nz=c.la?s*c.sg:k*c.sg,D=(c.la?t.W:t.L)/2+DM,ax=c.la?s:-k,az=c.la?k:s;c.nx=nx;c.nz=nz;c.ax=ax;c.az=az;c.lim=lim;c.x=v.x+nx*D+ax*c.u;c.z=v.z+nz*D+az*c.u;return c}
  // ¿Sigue habiendo parapeto si me corro d metros a lo largo?
  hay(c,d){if(c.v){const q=(c.ax*c.nz-c.az*c.nx)>=0?1:-1;return abs(c.u+d*q)<c.lim-.12}const tx=c.nz,tz=-c.nx,x=c.x+tx*d,z=c.z+tz*d,y=this.g.J.y+.6;return rayo(x,z,y,-c.nx,-c.nz,0,DM+.35)<DM+.35}
  borde(c,s){for(let d=.1;d<1.5;d+=.1)if(!this.hay(c,s*d))return d;return 9}
  paso(dt,ix,iz,paz){const g=this.g,J=g.J,k=g.tec,c=this.c;const ease=(a,b,q)=>a+(b-a)*min(1,dt*q);
    if(!c){this.k=ease(this.k,0,8);this.la=ease(this.la,1,6);return false}
    if(!J.vivo||J.veh||paz||J.sen||J.det||g.her.gol>0||k.Space||c.v&&(!g.sim.V.includes(c.v)||hypot(c.v.vx||0,c.v.vz||0)>1.2)){this.sal();return false}
    this.marco(c);const {nx,nz}=c,tx=nz,tz=-nx,l=hypot(ix,iz),s=sin(g.cy),o=cos(g.cy),dx=s*iz-o*ix,dz=o*iz+s*ix,nd=dx*nx+dz*nz,td=dx*tx+dz*tz;
    const as=g.fue&&(k.Apunta||g.her.apu>0||k.Fuego)&&g.com.rec<=0;
    if(!as&&l>.3&&nd>.72*l){if((this.tS+=dt)>.14){this.sal();return false}}else this.tS=0;
    // se corre a lo largo, sin pasarse de la esquina
    let v=0;if(!as&&abs(td)>.25&&this.tS===0){const d=td*(k.ShiftLeft||k.ShiftRight?2.6:1.6)*dt,q=sign(d);if(this.hay(c,d+q*.22)){const x=c.x+tx*d,z=c.z+tz*d,r=rayo(c.x,c.z,J.y+.6,tx*q,tz*q,0,.45);if(r>=.45){if(c.v)c.u+=d*((c.ax*nz-c.az*nx)>=0?1:-1);else{const h=rayo(x,z,J.y+.6,-nx,-nz,0,DM+.35);c.x=x-nx*(h-DM);c.z=z-nz*(h-DM)}v=abs(td)*(k.ShiftLeft||k.ShiftRight?2.6:1.6)}}this.di=q}
    J.v=ease(J.v,v,10);
    // asomarse: por encima si es bajo; si es alto, por la esquina más cercana
    if(as&&!this.as){this.as=1;this.ob=0;if(!c.baja&&s*nx+o*nz<.35){const a=this.borde(c,1),b=this.borde(c,-1),de=(-o*tx+s*tz)>0?1:-1;const e=a===9&&b===9?0:abs(a-b)<.25?de:a<b?1:-1;if(e)this.ob=e*((e>0?a:b)+.40);else if(g.sim.t-this.tV>5){this.tV=g.sim.t;g.hud.sub('Córrete hasta la esquina para poder asomarte.',2.5)}}}
    if(!as)this.as=0;this.o=ease(this.o,as?this.ob:0,10);const la=as&&this.ob?sign(this.ob)*((-o*tx+s*tz)>0?1:-1):1;this.la=ease(this.la,la,9);this.k=ease(this.k,as?0:1,10);
    let x=c.x+tx*this.o,z=c.z+tz*this.o;const q=choca(x,z,.30,J.y+.6);if(q&&hypot(q.x-x,q.z-z)<.3){x=q.x;z=q.z}J.x=ease(J.x,x,16);J.z=ease(J.z,z,16);
    J.agaM=!!c.baja&&!as;{const y=piso(J.x,J.z);J.y=ease(J.y,y,20);if(J.y<y)J.y=y;J.vy=0;J.suelo=true}
    const h=as?g.cy:J.v>.25?atan2(tx*this.di,tz*this.di):atan2(nx,nz);J.h+=w_(h-J.h)*min(1,dt*(as?16:9));g.tor=(g.tor||0)*max(0,1-dt*9);g.atr=false;return true}
  // Con enemigos cerca y un parapeto al lado, recuerda la tecla
  avisa(dt){if((this.av-=dt)>0||this.c||this.nV>=3)return;this.av=1.2;const g=this.g,J=g.J;if(J.veh||!g.fue||g.tactil)return;if(!(J.est>0||g.sim.P.some(p=>p.bando==='banda'&&p.al&&!p.muerto&&hypot(p.x-J.x,p.z-J.z)<45)))return;if(this.busca()){this.nV=(this.nV||0)+1;this.av=25;g.hud.sub('V: cubrirte aquí',2.5)}}
}
