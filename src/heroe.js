// El protagonista con modelo propio: cuerpo y cabeza de Microsoft Rocketbox (MIT) armados en un solo archivo.
// Camina y trota con ciclos grabados; al correr a fondo, saltar, apuntar, manejar o caerse sigue el esqueleto del juego.
import * as T from 'three';
import {parche} from './materiales.js';
import {TEX,HUESOS} from './gente.js';
import {PELO,CUERO,melena} from './peinado.js';
const {min,max}=Math,ss=(a,b,v)=>{v=min(1,max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
const D={archivo:'heroe',sexo:'m',alto:1.80,heroe:1};
export const CV=`varying float vAl;flat varying float vZo;`,CF=CV+`uniform vec3 uPie;uniform sampler2D tTat,tHaw;uniform vec3 uC1,uC2,uC4,uZa;uniform vec4 uTin;uniform float uPat,uLar,uBar,uTat;float gR=.86;`;
export const VE='vAl=position.y;vZo=_zona;if(uLar>.5){if(_zona<.5&&position.y<.62&&position.y>.055)transformed+=normal*(.014+.017*smoothstep(.30,.50,position.y)+.016*smoothstep(.26,.10,position.y));else if(_zona>1.5&&_zona<2.5)transformed-=vec3(normal.x,0.,normal.z)*.019*smoothstep(.78,.54,position.y);}';
export const CUERPO=`{vec3 a=diffuseColor.rgb;float L=dot(a,vec3(.3333));vec2 u=vec2(vMapUv.x,1.-vMapUv.y);bool lat=u.x<.312||u.x>.69;vec4 fi=texture2D(uRuido,u*9.);
  if(vZo<.5&&uLar>.5&&vAl<.60){a=uC2*(.86+.30*fi.b)*mix(1.,.72,smoothstep(.12,.07,vAl));gR=.9;}
  else if(vZo<.5){gR=.56;a*=uPie;if(uTat>.5){vec2 t=vec2(-1.);if(vAl>.70){if(u.y>.612&&u.y<.875)t=vec2((u.x<.5?.02:1.02)+(u.x<.5?u.x:u.x-.69)/.31*.96,(u.y-.612)/.262);}else if(u.x>.5&&u.y>.258&&u.y<.455)t=vec2(2.02+(u.x-.69)/.31*.96,(u.y-.258)/.197);if(t.y>=0.&&t.y<=1.){float lo=clamp(log2(fwidth(u.y)*2300.+1e-4),0.,6.);float k=textureLod(tTat,vec2(t.x/3.,t.y*.83333),lo).r;a=mix(a,a*.16+vec3(.012,.016,.019),k*.88);}}}
  else if(vZo<1.5||vZo>3.5){float l=L/.62;vec3 c=uC1;vec2 h=u*4.8;
    if(uPat>6.5&&uPat<7.5){vec3 e=texture2D(tHaw,h).rgb;c=mix(c,mix(uC4*.45,uC4,smoothstep(.3,.8,e.r)),smoothstep(.12,.34,e.r));vec3 fl=vec3(.62,.075,.04);{float m=9.,s=0.;for(int i=0;i<6;i++){vec2 k=i==0?vec2(.459,.420):i==1?vec2(.117,.781):i==2?vec2(.801,.234):i==3?vec2(.859,.840):i==4?vec2(.586,.703):vec2(.039,.430);vec2 d=h-vec2(k.x,1.-k.y);d-=floor(d+.5);float l_=dot(d,d);if(l_<m){m=l_;s=float(i);}}if(mod(s,2.)>.5)fl=vec3(.72,.40,.08);}c=mix(c,fl*(.45+.6*e.g),smoothstep(.18,.40,e.g));c=mix(c,vec3(.80,.62,.20),smoothstep(.4,.7,e.b));}
    else if(uPat>.5&&uPat<1.5)c=mix(c,vec3(.62,.60,.56),step(.5,fract(u.y*34.)));
    else if(uPat>1.5&&uPat<2.5){float p=step(.6,fract(u.x*30.)),q=step(.6,fract(u.y*30.));c*=1.-.34*p-.34*q;c=mix(c,vec3(.6,.58,.52),(step(.94,fract(u.x*30.+.35))+step(.94,fract(u.y*30.+.35)))*.35);}
    else if(uPat>2.5&&uPat<3.5){vec2 w=(u-vec2(.5,.69))/vec2(.075,.065);if(max(abs(w.x),abs(w.y))<1.)c=mix(c,mix(vec3(.66,.62,.54),vec3(.50,.10,.05),step(.5,texture2D(uRuido,w*.13+.3).r)),step(.40,texture2D(uRuido,w*.32).g));}
    else if(uPat>5.5&&uPat<7.5&&!lat){float x=abs(u.x-.5);c*=1.-.22*smoothstep(.0022,.0008,abs(x-.055))-.18*smoothstep(.0022,.0008,abs(x-.066));}
    a=c*l*(.93+.14*fi.b);gR=.90;if(vZo>3.5)a*=1.15;}
  else if(vZo<2.5){a=uC2*(uLar>.5?mix(1.,L/.42,smoothstep(.50,.62,vAl)):L/.42)*(.90+.2*fi.g);gR=.92;}
  else{a=uZa*min(1.08,.30+L*1.25);gR=.48;}
  diffuseColor.rgb=max(a,vec3(.002));}`;
const CARA=`{vec3 a=diffuseColor.rgb;vec2 u=vec2(vMapUv.x,1.-vMapUv.y);float X=abs(u.x-.5),l=dot(a,vec3(.3333));gR=.55;
  float ba=smoothstep(.125,.095,X)*smoothstep(.418,.440,u.y)*smoothstep(.535,.50,u.y),bg=smoothstep(.060,.045,X)*smoothstep(.366,.374,u.y)*smoothstep(.392,.386,u.y),pa=smoothstep(.055,.043,abs(X-.105-(u.y-.36)*-.30))*smoothstep(.36,.46,u.y)*smoothstep(.55,.50,u.y)*.55;float pu=texture2D(uRuido,u*46.).g;a=mix(a,a*vec3(.30,.29,.31),max(max(ba*.80,bg*.75),pa*.5)*uBar*(.35+1.0*pu));
  float pe=uTin.w*smoothstep(.115,.055,l)*step(u.y,.34)*(1.-smoothstep(.13,.11,X)*step(.185,u.y));a=mix(a,uTin.rgb*(.35+l*7.),pe);gR=mix(gR,.8,pe);diffuseColor.rgb=a;}`;
const SSS='{float sss=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.35,.2)*sss*.26*max(uSol.y,0.)*(1.-uNoche);}';
export const ZAP=z=>z<.07?[.80,.79,.76]:z<.5?[.42,.045,.04]:z<.75?[.17,.085,.04]:[.028,.028,.032];
const v1=new T.Vector3(),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4(),e1=new T.Vector3();
export class Protagonista{
  constructor(g){this.g=g;this.on=false;this.her={l:0,b:0,ph:0};this.carga().catch(e=>console.warn('Protagonista:',e.message))}
  async carga(){const g=this.g,F=g.fig,L=await F.base(),o=(await L.loadAsync('activos/personajes/heroe.glb')).scene;
    const u=this.u={tTat:{value:TEX.tat},tHaw:{value:TEX.haw},uC1:{value:new T.Vector3()},uC2:{value:new T.Vector3()},uC4:{value:new T.Vector3()},uZa:{value:new T.Vector3()},uTin:{value:new T.Vector4()},uPat:{value:0},uLar:{value:0},uBar:{value:1},uTat:{value:1},uPie:{value:new T.Vector3(1,1,1)},uCo:{value:6},uGo:{value:0}};
    const b=F.alista(o,D),W=g.sim.t;o.traverse(x=>{if(!x.isMesh)return;const n=x.material.name,m=x.material;for(const k of ['map','normalMap'])if(m[k])m[k].anisotropy=8;if(m.normalMap)m.normalScale.setScalar(n==='cuerpo'?.9:.8);x.material=parche(m,{id:'her'+n,din:1,u,cabV:CV+'attribute float _zona;uniform float uLar;varying vec3 vPo;',v:VE+'vPo=position;',cabF:CF+(n==='cara'?'varying vec3 vPo;'+PELO:''),color:n==='cuerpo'?CUERPO:n==='cara'?CARA+CUERO:'if(uTin.w>.5)diffuseColor.rgb=uTin.rgb*(.4+dot(diffuseColor.rgb,vec3(3.)));',rug:'roughnessFactor=mix(gR,gR*.70,uMoj);diffuseColor.rgb*=1.-.22*uMoj;',emi:n==='cara'?SSS:n==='cuerpo'?SSS.replace('float sss=','float sss=(vZo<.5?1.:0.)*'):''})});
    {const c=[];o.traverse(x=>{if(x.isMesh)c.push(x)});const de=k=>c.find(x=>x.material.name===k);this.mel=melena(de('cara'),u);this.mec=de('pelo')}
    // sin copias: hay un solo protagonista
    const c=F.clone;F.clone=x=>x;const q=this.q=F.toma(b,true);F.clone=c;this.o=q.o;q.her=this.her;q.R=1;const N={};q.hs.forEach(h=>N[h.name]=h);this.N=N;
    // fase en que el pie izquierdo llega más adelante en cada ciclo, para que el paso grabado y el del juego vayan juntos
    this.fa={};for(const k of ['caminar','correr']){const y=F.cic.m[k];let z=-1e9,f=0;for(let i=0;i<40;i++){for(const h of q.hs){const r=y.t[h.name]?.quaternion;if(r)h.quaternion.fromArray(r.evaluate(y.d*i/40))}q.m.updateMatrixWorld(true);const a=N.Bip01_L_Foot.getWorldPosition(v1).z-N.Bip01_R_Foot.getWorldPosition(e1).z;if(a>z){z=a;f=i/40}}this.fa[k]=f}
    g.queda.add(this.o); // dentro de los edificios se esconde la ciudad, pero él no
    this.on=true;g.her.m.count=0;this.o.visible=false}
  actualiza(dt,p,H){const F=this.g.fig,q=this.q,r=H.ropa,u=this.u,h=this.her,M=p.pose||0,k=min(1,dt*9);
    u.uC1.value.set(...r.c1);u.uC2.value.set(...r.c2);u.uC4.value.set(...r.c4);u.uZa.value.set(...(ZAP(r.zap)));u.uPat.value=r.pat||0;u.uLar.value=H.lar||0;u.uBar.value=r.barba?1:.12;u.uTat.value=r.tat?1:0;{const co=r.co??6;u.uCo.value=co;u.uGo.value=H.som?1:0;this.mel.visible=co<6;this.mec.visible=!H.som&&co>=5}const ti=r.tin;u.uTin.value.set(...(ti||[0,0,0]),ti?1:0);
    const pie=M===0||M===7,l=!pie||p.aga>.02||p.coj>.02||p.hun>.02||p.tor&&Math.abs(p.tor)>.05||p.gol>0||p.gu>.02?1:ss(2.6,4.4,p.v||0),b=p.arm||p.cel>.02||p.apu||p.gol>0||p.gu>.02||p.larga?1:0;h.l+=(l-h.l)*(l>h.l?min(1,dt*16):k);h.b+=(b-h.b)*min(1,dt*14);if(!pie)h.l=Math.max(h.l,min(1,h.l+dt*8));h.ph=(((p.f||0)+this.fa[q.c>.5?'correr':'caminar'])%1+1)%1;
    q.o.position.copy(H.m.position);q.o.quaternion.copy(H.m.quaternion);q.o.visible=H.m.visible;F.dt=min(dt,.1);F.mueve(q,p,M,1);q.o.updateMatrixWorld(true);
    // sombrero y gafas: siguen la cabeza del modelo
    const c=this.N.Bip01_Head;c.getWorldPosition(v1);c.getWorldQuaternion(q1).multiply(q2.copy(q.b.rep.Bip01_Head).invert());m1.compose(v1,q1,e1.set(1.04,1.06,1.05));H.m.updateMatrix();H.cM.copy(m2.copy(H.m.matrix).invert().multiply(m1))}
  // Centro de la palma, donde va el arma
  mano(izq,v){const h=this.N[izq?'Bip01_L_Hand':'Bip01_R_Hand'],a=this.N[izq?'Bip01_L_Forearm':'Bip01_R_Forearm'];h.getWorldPosition(v);const o=this.g.her.P_;if(o?.wa){const m=HUESOS[izq?7:10];e1.set(m[1],m[5],m[9]).transformDirection(this.g.her.m.matrix)}else{a.getWorldPosition(e1);e1.sub(v).normalize()}return v.addScaledVector(e1,-.075)}
}
