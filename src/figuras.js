// Personas con modelo propio (Microsoft Rocketbox, MIT). Caminan, corren, esperan y conversan con ciclos grabados;
// en las demás poses (caerse, levantarse, manos arriba, celular) su esqueleto copia el del juego.
import * as T from 'three';
import {parche} from './materiales.js';
import {esqueleto,HUESOS,INV,JUNTAS} from './gente.js';
import {ELENCO} from './elenco.js';
import {CV,CF,VE,CUERPO,ZAP} from './heroe.js';
import {TEX} from './gente.js';
import {ROCV,ROCF,ROV,ROF,uRol,prendas} from './oficio.js';
import {LOD,revisa} from './presupuesto.js';
const {min,max,abs,sin,cos,hypot,floor,PI}=Math,B='activos/personajes/',CDN='https://cdn.jsdelivr.net/npm/three@0.188.0/examples/jsm/';
const CUPO={minima:0,baja:4,media:6,alta:8,ultra:8};
// hueso del modelo → hueso del juego, y hacia dónde apunta cada extremidad
const MAPA={Bip01:0,Bip01_Spine:1,Bip01_Spine1:2,Bip01_Spine2:2,Bip01_Neck:3,Bip01_Head:4};
for(const [l,a,p] of [['L',5,11],['R',8,14]])['UpperArm','Forearm','Hand'].forEach((n,i)=>MAPA[`Bip01_${l}_${n}`]=a+i),['Thigh','Calf','Foot'].forEach((n,i)=>MAPA[`Bip01_${l}_${n}`]=p+i);
const HIJO={UpperArm:'Forearm',Forearm:'Hand',Thigh:'Calf',Calf:'Foot'};
const SSS='{float sss=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.35,.2)*sss*.30*max(uSol.y,0.)*(1.-uNoche);}';
// La camisa cambia de color y la piel de tono sin tocar costuras, sombras ni estampado
const TINTE=`{vec3 a=diffuseColor.rgb;float l_=dot(a,vec3(.3333));float pi_=smoothstep(1.45,1.95,a.r/max(a.b,.003))*smoothstep(1.12,1.32,a.r/max(a.g,.003))*smoothstep(.012,.03,a.r);
  #ifdef TELA
  float l0=dot(a,vec3(.2126,.7152,.0722)),lu=l0/uMed;a=mix(a,uCam.rgb*clamp(lu,.12,1.7),uCam.w*(1.-pi_)*(1.-smoothstep(uTop*.8,uTop*1.25,l0))*smoothstep(uCin-.012,uCin+.012,vAl));
  if(uPan.w>.5&&vAl<uCin&&l0<.10&&pi_<.5){a=uPan.rgb*clamp(l0/.018,.35,2.2);if(vAl<uCor&&vAl>.045)a=uPiel*clamp(.95+l0*6.,.9,1.25);}
  #else
  if(uTin.w>.5){float X_=abs(vMapUv.x-.5),y_=1.-vMapUv.y;a=mix(a,uTin.rgb*(.35+l_*7.),smoothstep(.13,.06,l_)*step(y_,.45)*(1.-smoothstep(.14,.12,X_)*step(.175,y_)));}
  #endif
  diffuseColor.rgb=a*mix(vec3(1.),uPie,pi_);}`;
const q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),m4=new T.Matrix4(),v1=new T.Vector3(),v2=new T.Vector3(),EY=new T.Vector3(0,1,0),EZ=new T.Vector3(0,0,1);
const mio=(a,b,k)=>a+(b-a)*k;
// Altura de la cadera (m) con la que se grabaron los pasos de mujer: quien tiene piernas más cortas baja y acorta el paso
const CADERA=.923;
export class Figuras{
  constructor(g){this.g=g;this.L=[];this.uso=[];this.n=0}
  // Cargador y ciclos de caminar, correr, esperar y conversar: se piden una sola vez
  base(){return this.pb||(this.pb=this.base_())}
  async base_(){const [{GLTFLoader},{clone}]=await Promise.all(['loaders/GLTFLoader.js','utils/SkeletonUtils.js'].map(f=>import(CDN+f)));this.clone=clone;const L=new GLTFLoader();
    const [m,f]=await Promise.all(['pasos_m','pasos_f'].map(n=>L.loadAsync(B+n+'.glb')));const cic=a=>{const o={};for(const c of a.animations){const t={};for(const k of c.tracks){const i=k.name.lastIndexOf('.');(t[k.name.slice(0,i)]||={})[k.name.slice(i+1)]=k.createInterpolant()}o[c.name]={t,d:c.duration}}return o};this.cic={m:cic(m),f:cic(f)};return L}
  async carga(){const L=await this.base();
    await Promise.all(ELENCO.map(async(d,i)=>{this.L[i]=this.alista((await L.loadAsync(B+d.archivo+'.glb')).scene,d)}));this.lista=1}
  // Mide el modelo y calcula la corrección entre su esqueleto y el del juego
  alista(o,d){const b={o,d,libres:[]};let tri=0;o.updateMatrixWorld(true);const N={};o.traverse(x=>{N[x.name]=x;if(x.isMesh){tri+=x.geometry.index.count/3;x.castShadow=x.receiveShadow=true;x.frustumCulled=false;const u=x.material;if(u.normalMap)u.normalScale.setScalar(1);for(const k of ['map','normalMap'])if(u[k])u[k].anisotropy=4}});
      const c=new T.Box3().setFromObject(o);b.e=d.alto/(c.max.y-c.min.y);b.cad=N.Bip01.getWorldPosition(v1).y;b.ky=d.propia?b.cad/CADERA:1;b.f=revisa(d.heroe?'heroe':'npc',{tri,tex:d.heroe?2048:1024,hue:52,dc:3});if(b.f.length)console.warn(d.archivo,b.f.join());
      // corrección entre la postura de reposo de cada esqueleto
      b.rep={};for(const n in MAPA){const h=N[n];if(!h)continue;const q=h.getWorldQuaternion(new T.Quaternion()),k=n.slice(8),hi=HIJO[k],j=MAPA[n];if(hi){h.getWorldPosition(v1);N[n.slice(0,8)+hi].getWorldPosition(v2);v2.sub(v1).normalize();v1.set(...JUNTAS[j+1].map((x,r)=>x-JUNTAS[j][r])).normalize();b.ult=new T.Quaternion().setFromUnitVectors(v2,v1);q.premultiply(b.ult)}else if(k==='Hand'){N[n.slice(0,8)+'Forearm'].getWorldPosition(v1);h.getWorldPosition(v2);v2.sub(v1).normalize();v1.set(...JUNTAS[j].map((x,r)=>x-JUNTAS[j-1][r])).normalize();q.premultiply(q3.setFromUnitVectors(v2,v1))}b.rep[n]=q}
      return b}
  toma(b,pr){let q=b.libres.pop();if(q)return q;const o=new T.Group(),m=this.clone(b.o),u={uCam:{value:new T.Vector4()},uPie:{value:new T.Vector3(1,1,1)},uMed:{value:b.d.med},uCin:{value:b.d.cin},uTop:{value:b.d.tope||9},uPan:{value:new T.Vector4()},uPiel:{value:new T.Vector3()},uCor:{value:0},uTin:{value:new T.Vector4()},...uRol(b.d.sexo==='m'?.54:.41)};if(b.d.cu)Object.assign(u,{tTat:{value:TEX.tat},tHaw:{value:TEX.haw},uC1:{value:new T.Vector3()},uC2:{value:new T.Vector3()},uC4:{value:new T.Vector3()},uZa:{value:new T.Vector3()},uPat:{value:0},uLar:{value:0},uBar:{value:0},uTat:{value:0}});m.scale.setScalar(b.e);o.add(m);o.rotation.order='YXZ';this.g.esc.add(o);const hs=[];let raiz;
    m.traverse(x=>{if(x.isMesh&&!pr){const a=x.material,t=a.name==='tela',r=a.clone();r.name=a.name;x.material=a.name==='cuerpo'?parche(r,{id:'figcuerpo',din:1,u,cabV:CV+'attribute float _zona;uniform float uLar;'+ROCV,v:VE+ROV,cabF:CF+ROCF,color:CUERPO+ROF,rug:'roughnessFactor=mix(gR,gR*.70,uMoj);diffuseColor.rgb*=1.-.22*uMoj;',emi:SSS.replace('float sss=','float sss=(vZo<.5?1.:0.)*')}):parche(r,{id:'fig'+a.name,din:1,u,cabV:'varying float vAl;uniform float uCor;'+(t?ROCV:''),v:'vAl=position.y;'+(t?ROV:'')+(t?'if(uCor>0.&&position.y>.07&&position.y<uCor)transformed-=normal*(.012+.010*smoothstep(.36,.12,position.y))*smoothstep(uCor,uCor-.03,position.y);':''),cabF:(t?'\n#define TELA\n':'\n')+'varying float vAl;uniform vec4 uCam;uniform vec3 uPie;uniform float uMed,uCin,uTop,uCor;uniform vec4 uPan,uTin;uniform vec3 uPiel;'+(t?ROCF:''),rug:'roughnessFactor=mix(roughnessFactor,roughnessFactor*.6,uMoj);'+(a.name==='piel'?'':'diffuseColor.rgb*=1.-.32*uMoj;'),met:a.name==='pelo'?'if(uTin.w>.5)diffuseColor.rgb=uTin.rgb*(.4+dot(diffuseColor.rgb,vec3(3.)));':TINTE+(t?ROF:''),emi:a.name==='piel'?SSS:''})}if(x.name==='Bip01')raiz=x;if(/^Bip01/.test(x.name))hs.push(x)});
    return {o,m,b,u,hs,raiz,pa:hs.map(h=>hs.indexOf(h.parent)),w:hs.map(()=>new T.Quaternion()),r:hs.map(()=>new T.Quaternion()),br:hs.map(h=>/Clavicle|UpperArm|Forearm|Hand|Finger/.test(h.name)),ph:Math.random(),t:Math.random()*9,V:0,c:0,h:0,R:0}}
  inicia(dt){if(!this.pide&&CUPO[this.g.nivel]){this.pide=1;this.carga().catch(e=>console.warn('Personas:',e.message))}this.dt=min(dt,.1);this.n=0;for(const q of this.uso)q.vi=0}
  // Devuelve true si la persona queda dibujada con su modelo
  pon(p){if(p.mod===undefined||p.mc!==p.c1&&!p.fij||!this.lista)return false;const b=this.L[p.mod],ps=p.pose||0;if(!b||ps===1||ps===3||this.n>=(CUPO[this.g.nivel]??4))return false;
    const C=this.g.cam.position,X=p.x-C.x,Z=p.z-C.z,d=hypot(X,Z);let q=p._q;if(q&&(q.due!==p||q.b!==b))q=null;if(d>(q?18:16)*LOD.k)return false;this.n++;
    if(!q){q=this.toma(b);q.due=p;p._q=q;q.nu=1;this.uso.push(q);const t=p.cam_;q.u.uCam.value.set(...(t||[0,0,0]),t?1:0);this.viste(q,p)}q.vi=1;
    const E=this.g.cam.matrixWorld.elements;q.o.visible=!(d>4&&(X*-E[8]+Z*-E[10])<d*-.05);q.o.position.set(p.x,p.y,p.z);q.o.rotation.set(p.cab||0,p.h,p.ala||0);const k=p.alt||1,a=1+((p.gor||1)-1)*.5;q.o.scale.set(k*a,k,k*a);if(p.arm)q.R=1;this.mueve(q,p,ps,k);if(p.arm&&p.est!==2){q.o.updateMatrix();this.g.mul.alPoner?.(p,q.o.matrix)}return true}
  // Ropa, calzado, tono de piel y tinte de cada persona
  viste(q,p){const u=q.u;u.uPie.value.set(...(p.pie_||[1,1,1]));const ti=p.tin;u.uTin.value.set(...(ti||[0,0,0]),ti?1:0);u.uPan.value.set(...(p.pan_||[0,0,0]),p.pan_?1:0);u.uPiel.value.set(...p.c3);u.uCor.value=p.mo?.56:0;prendas(q,p);if(!q.b.d.cu)return;u.uC1.value.set(...p.c1);u.uC2.value.set(...p.c2);u.uC4.value.set(...(p.c4||[.4,.4,.4]));u.uZa.value.set(...ZAP(p.zap||0));u.uPat.value=p.pat||0;u.uLar.value=p.mo?0:1;u.uTat.value=p.tat?1:0}
  mueve(q,p,ps,k){const dt=this.dt,s=q.nu?1:min(1,dt*7),V=max(0,p.est===2?0:p.v||0),cc=this.cic[q.b.d.sexo],v=q.b.d.sexo==='m'?[1.40,3.07]:[1.29,3.16],e=q.b.e*k;
    q.V+=(V-q.V)*s;const cor=max(0,min(1,(q.V/e-1.9)/1.0));q.c+=(cor-q.c)*s;q.h+=((ps===7?1:0)-q.h)*min(1,s*.6);const and=min(1,q.V/.55),cl=(ps===0||ps===7)&&p.est!==2&&!(p.gol>0)&&!(p.gu>.02)&&!(p.coj>0)&&!(p.aga>0)&&!p.arm&&!p.apu;q.R=q.nu?(cl?0:1):q.R+((cl?0:1)>q.R?1:-1)*min(abs((cl?0:1)-q.R),dt*3.2);q.nu=0;let Rb=q.R;if(q.her){const H=q.her;q.R=H.l;Rb=Math.max(H.l,H.b);q.ph=H.ph}
    // el paso avanza lo mismo que la persona: el pie apoyado no patina
    const lar=mio(v[0]*cc.caminar.d,v[1]*cc.correr.d,q.c)*e*q.b.ky;if(!q.her)q.ph=(q.ph+q.V*dt/lar)%1;q.t+=dt;if(!q.o.visible)return;
    const tw=q.ph*cc.caminar.d,tr=q.ph*cc.correr.d,ti=q.t%cc.quieto.d,th=q.t%cc.conversar.d,R=q.R*q.R*(3-2*q.R);let y=0;
    const mz=(q2,n,c,t,w)=>{const i=c.t[n]?.quaternion;if(i&&w>.001){q1.fromArray(i.evaluate(t));w>=.999?q2.copy(q1):q2.slerp(q1,w)}},al=(c,t)=>c.t.Bip01.position.evaluate(t);
    y=al(cc.quieto,ti)[1];y=mio(y,al(cc.caminar,tw)[1],and);y=mio(y,al(cc.correr,tr)[1],q.c)*q.b.ky;
    const my=p.my||0;const Rc=q.her?Rb*Rb*(3-2*Rb):R;if((R>0||Rc>0)&&!q.her)esqueleto(p,this.g.sim.t);
    for(let i=0;i<q.hs.length;i++){const h=q.hs[i],n=h.name,pa=q.pa[i],o=h.quaternion;mz(o,n,cc.quieto,ti,1);mz(o,n,cc.conversar,th,q.h);mz(o,n,cc.caminar,tw,and);mz(o,n,cc.correr,tr,q.c);
      const P=pa<0?null:q.w[pa];if(my&&P&&(n==='Bip01_Neck'||n==='Bip01_Head')){q2.setFromAxisAngle(EY,my*.45);q3.copy(P).invert();o.premultiply(P).premultiply(q2).premultiply(q3)}
      const Ri=q.br[i]?Rc:R;if(R>0||Rc>0){const Pr=pa<0?null:q.r[pa],j=MAPA[n],re=q.b.rep[n];if(re){gira(j,q3);q.r[i].copy(q3).multiply(re)}else{q.r[i].copy(o);if(Pr)q.r[i].premultiply(Pr)}if(Ri>0){q3.copy(q.r[i]);if(P)q3.premultiply(q2.copy(P).invert());o.slerp(q3,Ri)}}
      // dedos cerrados sobre el arma o en puño
      if(p.pu>.3&&Ri>.3&&n.startsWith('Finger',8)){const u=n[14]==='0'?.35:n.length>15?1.25:1.05;o.multiply(q2.setFromAxisAngle(EZ,u*Ri*min(1,p.pu)))}
      q.w[i].copy(o);if(P)q.w[i].premultiply(P)}
    const W=HUESOS[0],c=q.b.cad,sR=R>0?1/q.b.e*100:0;q.raiz.position.set(R>0?W[3]*sR*R:0,R>0?mio(y,(c+(W[7]-.95)*c/.95)*100,R):y,R>0?W[11]*sR*R:0)}
  fin(){for(let i=this.uso.length;i--;){const q=this.uso[i];if(!q.vi){q.o.visible=false;if(q.due?._q===q)q.due._q=null;q.due=null;q.b.libres.push(q);this.uso.splice(i,1)}}}
}
// giro del hueso del juego respecto a su reposo
function gira(i,q){const a=HUESOS[i],b=INV[i],d=(r,c)=>a[r*4]*b[c]+a[r*4+1]*b[4+c]+a[r*4+2]*b[8+c];m4.set(d(0,0),d(0,1),d(0,2),0,d(1,0),d(1,1),d(1,2),0,d(2,0),d(2,1),d(2,2),0,0,0,0,1);q.setFromRotationMatrix(m4)}
