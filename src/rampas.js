// Pistas de acrobacias en lotes libres de siete barrios. La rampa es parte del piso: las llantas la suben de verdad.
import * as T from 'three';
import {alt,muroExtra,fijo,seg} from './datos.js';
import {pesos} from './hud.js';
const {sin,cos,abs,min,max,hypot,floor,PI,sign}=Math;
// nombre, centro, rumbo
export const PISTAS=[['Pista Zamorano',514,-2793,.79],['Pista El Sesquicentenario',-186,2024,1.57],['Pista Santa Bárbara',-1499,-388,1.18],['Pista Juan Pablo II',-1279,-1420,0],['Pista del Estadio',-903,157,1.18],['Pista Las Flores',1413,566,1.18],['Pista del Terminal',162,-881,.39]].map(([n,x,z,h],i)=>({n,x,z,h,i,s:sin(h),c:cos(h)}));
export const LP=96,WP=13;
// Rampas en coordenadas de la pista: u a lo largo, w a lo ancho, L largo, H alto, d hacia dónde sube (0 = lomas)
const RAM=[{u:-19,w:-3.3,b:4.8,L:7,H:1.75,d:1},{u:-1,w:-3.3,b:4.8,L:9,H:1.75,d:-1},{u:-8,w:3.3,b:4.8,L:9,H:2.7,d:1},{u:26,w:-3.3,b:4.8,L:12,H:.62,d:0},{u:-40,w:3.3,b:4.8,L:12,H:.62,d:0}];
const PE=1.55,ECO=.075;
const perfil=(r,t)=>r.d===0?r.H*(.5-.5*cos(t*4*PI)):r.H*Math.pow(r.d>0?t:1-t,PE);
// Alto sobre el terreno, o -1 fuera de la pista
export function sobre(x,z){for(const p of PISTAS){const X=x-p.x,Z=z-p.z;if(X>60||X<-60||Z>60||Z<-60)continue;const u=X*p.s+Z*p.c,w=X*p.c-Z*p.s;if(abs(u)>LP/2||abs(w)>WP/2)continue;for(const r of RAM)if(u>=r.u&&u<=r.u+r.L&&abs(w-r.w)<=r.b/2)return ECO+perfil(r,(u-r.u)/r.L);return ECO}return -1}
// Si se va subiendo por una rampa, cuánto sube por metro en la dirección que lleva
export function pendiente(x,z,vx,vz){const h=sobre(x,z);if(h<.25)return null;const l=hypot(vx,vz);if(l<4)return null;const e=.35,b=sobre(x-vx/l*e,z-vz/l*e);if(b<0)return null;return {h,m:(h-b)/e,p:PISTAS.find(p=>hypot(p.x-x,p.z-z)<62)}}
// Un vehículo contra el costado o la cara alta de una rampa. El centro del vehículo decide por dónde sale, así nunca
// lo empujan dos lados a la vez; si dos rampas lo aprietan, pasa. Devuelve cuánto moverlo y hacia dónde, o null
const PU=[[1,0],[1,.8],[1,-.8],[-1,0],[-1,.8],[-1,-.8],[0,1],[0,-1],[.5,0],[-.5,0],[.5,1],[.5,-1],[-.5,1],[-.5,-1]],SA={nx:0,nz:0,p:0,X:0,Z:0};
export function costado(v,L,W){let n=0,ax=0,az_=0,mp=0,X=0,Z=0;const s=sin(v.h),c=cos(v.h),k=sin(v.cab||0),l=sin(v.ala||0);
  for(const p of PISTAS){const dx=v.x-p.x,dz=v.z-p.z;if(abs(dx)>64||abs(dz)>64)continue;const cu=dx*p.s+dz*p.c,cw=dx*p.c-dz*p.s;
    for(const r of RAM){if(cu<r.u-L||cu>r.u+r.L+L||abs(cw-r.w)>r.b/2+L)continue;let q=0,ex=0,ey=0,bx=0,bz=0;
      const lados=[[0,1,r.w+r.b/2-cw],[0,-1,cw-r.w+r.b/2]];if(r.d>0)lados.push([1,0,r.u+r.L-cu]);if(r.d<0)lados.push([-1,0,cu-r.u]);lados.sort((a,b)=>a[2]-b[2]);const [eu,ew]=lados[0];
      for(const [a,b] of PU){const o=a*L/2,m=b*W/2,x=s*o+c*m,z=c*o-s*m,u=cu+x*p.s+z*p.c,w=cw+x*p.c-z*p.s;if(u<=r.u||u>=r.u+r.L||abs(w-r.w)>=r.b/2)continue;const y=v.y-alt(v.x,v.z)-k*o+l*m;if(ECO+perfil(r,(u-r.u)/r.L)-y<.55)continue;const pe=eu>0?r.u+r.L-u:eu<0?u-r.u:ew>0?r.w+r.b/2-w:w-r.w+r.b/2;if(pe>q){q=pe;bx=x;bz=z}}
      if(q>0){ex=eu*p.s+ew*p.c;ey=eu*p.c-ew*p.s;if(n&&ax*ex+az_*ey<-.2)return null;n++;if(q>mp){mp=q;ax=ex;az_=ey;X=bx;Z=bz}}}}
  if(!n)return null;SA.nx=ax;SA.nz=az_;SA.p=mp;SA.X=X;SA.Z=Z;return SA}
export class Rampas{
  constructor(g){this.g=g;const P=[],N=[],C=[],L=[],I=[];
    const v=(p,u,w,y,n,c)=>{const x=p.x+u*p.s+w*p.c,z=p.z+u*p.c-w*p.s;P.push(x,alt(x,z)+y,z);N.push(n[0]*p.s+n[2]*p.c,n[1],n[0]*p.c-n[2]*p.s);C.push(...c);L.push(0);return P.length/3-1},cara=(a,b,c,d)=>I.push(a,b,c,a,c,d);
    const GR=[.30,.30,.29],AS=[.105,.105,.11],MA=[.30,.19,.10],AM=[.62,.42,.04],BL=[.62,.61,.57];
    const caja=(p,u,w,y,a,b,h,c)=>{for(const [n,q] of [[[0,1,0],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]]],[[1,0,0],[[1,0,-1],[1,1,-1],[1,1,1],[1,0,1]]],[[-1,0,0],[[-1,0,1],[-1,1,1],[-1,1,-1],[-1,0,-1]]],[[0,0,1],[[1,0,1],[1,1,1],[-1,1,1],[-1,0,1]]],[[0,0,-1],[[-1,0,-1],[-1,1,-1],[1,1,-1],[1,0,-1]]]])cara(...q.map(k=>v(p,u+k[0]*a/2,w+k[2]*b/2,y+k[1]*h,n,c)))};
    for(const p of PISTAS){
      // losa de asfalto con borde pintado
      for(let u=-LP/2;u<LP/2;u+=4)for(let w=-WP/2;w<WP/2-.1;w+=WP/4)cara(v(p,u,w,ECO,[0,1,0],AS),v(p,u,w+WP/4,ECO,[0,1,0],AS),v(p,u+4,w+WP/4,ECO,[0,1,0],AS),v(p,u+4,w,ECO,[0,1,0],AS));
      const raya=(u,w,a,b,c)=>cara(v(p,u-a/2,w-b/2,ECO+.012,[0,1,0],c),v(p,u-a/2,w+b/2,ECO+.012,[0,1,0],c),v(p,u+a/2,w+b/2,ECO+.012,[0,1,0],c),v(p,u+a/2,w-b/2,ECO+.012,[0,1,0],c));
      for(let u=-LP/2+2;u<LP/2;u+=4)for(const s of [-1,1])raya(u,s*(WP/2-.35),3,.14,BL);for(const [u,w] of [[-30,-3.3],[-25,-3.3],[-16,3.3],[-12,3.3]])for(const k of [-1,1])for(let i=0;i<5;i++)raya(u-i*.22,w+k*i*.30,.5,.32,AM);
      for(const r of RAM){const n=r.d?14:24,W0=r.w-r.b/2,W1=r.w+r.b/2;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,u0=r.u+t0*r.L,u1=r.u+t1*r.L,y0=perfil(r,t0)+ECO,y1=perfil(r,t1)+ECO,m=(y1-y0)/(u1-u0),l=hypot(1,m),nn=[-m/l,1/l,0],pin=r.d&&(r.d>0?t0>.92:t1<.08),c=pin?(i%2?AM:AM):r.d?(i%2?MA:MA.map(q=>q*.9)):GR;cara(v(p,u0,W0,y0,nn,c),v(p,u0,W1,y0,nn,c),v(p,u1,W1,y1,nn,c),v(p,u1,W0,y1,nn,c));
          for(const [w,s] of [[W0,-1],[W1,1]]){const q=[v(p,u0,w,0,[0,0,s],GR),v(p,u0,w,y0,[0,0,s],GR),v(p,u1,w,y1,[0,0,s],GR),v(p,u1,w,0,[0,0,s],GR)];s>0?cara(q[3],q[2],q[1],q[0]):cara(...q);const h=max(y0,y1)-.45;if(h>.35){const a=this.pto(p,u0,w),b=this.pto(p,u1,w);muroExtra(...a,...b,alt(...a)+h,1)}}}
        if(r.d){const u=r.d>0?r.u+r.L:r.u,q=[v(p,u,W0,0,[r.d,0,0],GR),v(p,u,W0,r.H+ECO,[r.d,0,0],GR),v(p,u,W1,r.H+ECO,[r.d,0,0],GR),v(p,u,W1,0,[r.d,0,0],GR)];r.d>0?cara(...q):cara(q[3],q[2],q[1],q[0]);const a=this.pto(p,u,W0),b=this.pto(p,u,W1);muroExtra(...a,...b,alt(...a)+r.H-.7,1);
          // cubo de guadua y tablas de refuerzo para que no parezca un bloque
          for(const w of [W0-.05,W1+.05])for(let i=2;i<=4;i++){const t=i/4*.97,uu=r.u+(r.d>0?t:1-t)*r.L;caja(p,uu,w,0,.12,.10,perfil(r,(uu-r.u)/r.L),MA)}}}
      // llantas apiladas en las cuatro esquinas y valla con el nombre
      for(const a of [-1,1])for(const b of [-1,1]){const u=a*(LP/2-1),w=b*(WP/2+.5);for(let k=0;k<3;k++)caja(p,u,w,k*.24,.72,.72,.20,k%2?[.55,.54,.50]:[.03,.03,.032]);const q=this.pto(p,u,w);fijo(q[0],q[1],.45,.7)}
      const a=this.pto(p,-LP/2+3,-WP/2-1.2);p.va=a;caja(p,-LP/2+3,-WP/2-3.0,0,.10,.10,3.4,GR);caja(p,-LP/2+3,-WP/2-.5,0,.10,.10,3.4,GR);fijo(...this.pto(p,-LP/2+3,-WP/2-3.0),.12,3);fijo(...this.pto(p,-LP/2+3,-WP/2-.5),.12,3);
      const c=document.createElement('canvas');c.width=512;c.height=192;const x=c.getContext('2d');x.fillStyle='#22262a';x.fillRect(0,0,512,192);x.fillStyle='#d9a531';for(let i=-2;i<14;i++){x.beginPath();x.moveTo(i*44,192);x.lineTo(i*44+22,192);x.lineTo(i*44+44,168);x.lineTo(i*44+22,168);x.fill()}x.fillStyle='#efe9da';x.textAlign='center';x.textBaseline='middle';let f=62;do{x.font=`700 ${f}px "Barlow Condensed",sans-serif`;f-=3}while(x.measureText(p.n).width>470);x.fillText(p.n,256,66);x.font='600 30px "Barlow Condensed",sans-serif';x.fillStyle='#c9c3b4';x.fillText('Vuela, gira y cae parado',256,126);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const m=new T.Mesh(new T.PlaneGeometry(3,1.12),new T.MeshStandardMaterial({map:t,roughness:.8,side:T.DoubleSide}));const q=this.pto(p,-LP/2+3,-WP/2-1.75);m.position.set(q[0],alt(...q)+2.75,q[1]);m.rotation.y=p.h+PI;m.translateZ(.09);m.castShadow=true;g.esc.add(m)}
    const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(P,3));e.setAttribute('normal',new T.Float32BufferAttribute(N,3));e.setAttribute('color',new T.Float32BufferAttribute(C,3));e.setAttribute('aLuz',new T.Float32BufferAttribute(L,1));e.setIndex(I);const m=new T.Mesh(e,g.matObj);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;g.esc.add(m);
    g.sim.ev.salto=s=>this.salto(s)}
  pto(p,u,w){return [p.x+u*p.s+w*p.c,p.z+u*p.c-w*p.s]}
  cerca(x,z,R=70){return PISTAS.find(p=>hypot(p.x-x,p.z-z)<R)}
  // Encajado entre dos rampas (un bus, por ejemplo): si acelera y no se mueve, se desliza hacia el costado libre
  atasco(v,ac,dt){const p=abs(v.vf||0)<.8&&abs(ac)>.3&&!v.ai&&this.cerca(v.x,v.z,60);this.tAt=p?(this.tAt||0)+dt:0;if(this.tAt<1.6)return;const w=(v.x-p.x)*p.c-(v.z-p.z)*p.s,u=(v.x-p.x)*p.s+(v.z-p.z)*p.c;if(abs(u)>30||abs(w)>9)return;const s=w<0?-1:1;v.x+=s*p.c*dt*2.6;v.z-=s*p.s*dt*2.6}
  // Mientras vuela
  vuelo(){const v=this.g.J.veh,a=v?.ai;if(!a||a.t<.35||a.cae)return;const vp=floor(abs(a.sp)/(2*PI)+.12),gi=floor(abs(a.sy)/(2*PI)+.12);this.g.hud.sub(`${hypot(v.x-a.x0,v.z-a.z0).toFixed(0)} m · ${a.ym.toFixed(1)} m de alto${vp?` · ${vp} ${vp>1?'volteretas':'voltereta'}`:''}${gi?` · ${gi} ${gi>1?'giros':'giro'}`:''}`,.4)}
  // Al caer: paga por distancia, altura, volteretas y giros; repetir lo mismo en la misma pista paga cada vez menos
  // Caballito: cuenta tiempo y metros en una rueda y paga al bajar parado
  caballito(v,dt){const g=this.g,c=this.cb||(this.cb={t:0,m:0,a:0,v:null});if(c.v!==v){c.v=v;c.t=c.m=c.a=0}
    if(v.atrasc){v.atrasc=0;v.wa=v.ww=v.we=0;c.t=c.m=c.a=0;g.hud.aviso('Se fue de espaldas','Suelta el gas un momento cuando la moto suba mucho',3.2,'mal');g.seCae(9);return}
    if(v.wg){const k=min(1,v.wg/3);v.wg=0;g.son.golpe();g.son.ruido(.10,170,.4*k,.9);g.sac=max(g.sac||0,.18*k)}
    if(v.wa>.30&&!v.ai){c.t+=dt;c.m+=abs(v.vf)*dt;if(c.t-c.a>.2&&c.t>.8){c.a=c.t;g.hud.sub(`Caballito · ${c.t.toFixed(1).replace('.',',')} s · ${c.m.toFixed(0)} m${v.wa>1.02?' · ¡Suelta el gas!':''}`,.9)}}
    else if(c.t&&v.wa<.12){const t=c.t,m=c.m;c.t=c.m=c.a=0;if(t<1.5||v.ai)return;const P=g.vida.pro,S=P.cab||(P.cab={m:0,t:-9,n:0}),h=g.vida.reloj??0;if(h-S.t>2)S.n=0;S.t=h;let p=min(16000,t*700+m*55)*max(.2,1-S.n++*.12),ex='';if(m>S.m+1){if(S.m>25){p+=4000;ex=' · récord'}S.m=m}p=Math.round(p/500)*500;g.J.dinero+=p;g.son.moneda?.();g.hud.aviso(t>8?'¡Caballito de locos!':t>4?'¡Qué caballito!':'Caballito',`${m.toFixed(0)} m · ${t.toFixed(1).replace('.',',')} s  + ${pesos(p)}${ex}`,2.8,'oro')}}
  salto(s){const g=this.g,P=g.vida.pro,S=P.sal||(P.sal={m:0,v:0,p:{},n:0}),vp=floor(abs(s.sp)/(2*PI)+.18),gi=floor(abs(s.sy)/(2*PI)+.18);if(!s.bien){if(s.d>5)g.hud.aviso('Se fue de jeta','Suelta las teclas antes de caer para enderezarte',3,'mal');this.ult=null;return}if(s.d<4.5&&!vp&&!gi)return;
    const p=s.p,k=p?p.i:9,h=g.vida.reloj??0,q=S.p[k]||(S.p[k]={t:-9,n:0});if(h-q.t>3){q.n=0}q.t=h;const bono=max(.25,1-q.n*.12);q.n++;let pago=1500+s.d*220+s.alto*900+vp*14000+gi*9000+(vp&&gi?12000:0);pago*=bono;let ex='';if(p&&!q.ya){q.ya=1;pago+=20000;ex=' · primera vez aquí'}if(s.d>S.m+.5){if(S.m>8){pago+=5000;ex+=' · récord'}S.m=s.d}S.v=max(S.v,vp);S.n++;pago=Math.round(pago/500)*500;g.J.dinero+=pago;g.son.moneda?.();
    g.hud.aviso(vp&&gi?'¡Locura total!':vp>1?'¡Doble voltereta!':vp?'¡Voltereta!':gi?'¡Giro completo!':s.d>28?'¡Salto monstruo!':s.d>16?'¡Buen salto!':'Salto',`${s.d.toFixed(0)} m · ${s.t.toFixed(1)} s  + ${pesos(pago)}${ex}`,3.2,'oro');this.ult={d:s.d,vp,gi,p:p?.i,n:(this.ult?.n||0)+1,t:s.t};if(Object.values(S.p).filter(q=>q.ya).length>=PISTAS.length&&!S.tod){S.tod=1;g.J.dinero+=150000;setTimeout(()=>g.hud.aviso('Rey de las rampas','Conquistaste las siete pistas  + $ 150.000',5,'oro'),3400)}g.guarda()}
  marcas(){if(this.g.mis.act)return [];const S=this.g.vida.pro.sal;return PISTAS.map(p=>({x:p.x,z:p.z,ic:'rampa',pri:3,n:p.n+(S?.p[p.i]?.ya?' ✓':''),col:'#c9a45a',sv:1}))}
}
// Franja limpia alrededor de cada pista: ahí no crece caña ni pasto alto
export const despejado=(x,z,m=7)=>{for(const p of PISTAS){const X=x-p.x,Z=z-p.z;if(abs(X)>75||abs(Z)>75)continue;if(abs(X*p.s+Z*p.c)<LP/2+m*2&&abs(X*p.c-Z*p.s)<WP/2+m)return true}return false};
