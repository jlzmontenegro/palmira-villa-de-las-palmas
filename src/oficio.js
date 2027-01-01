// Prendas de oficio para los personajes de la historia, pintadas sobre el cuerpo en su postura de reposo:
// 1 traje con solapa (y corbata, o placa colgada), 2 delantal, 3 overol engrasado, 4 cuello de sacerdote, 5 correa cruzada.
// Además, dos accesorios con volumen: sombrero de ala y bolso de herramientas.
import * as T from 'three';
import {UNIF,gorra} from './uniforme.js';
export const ROCV='varying vec3 vB;uniform float uRol,uMu;',ROCF='varying vec3 vB;uniform float uRol,uMu;uniform vec3 uS1,uS2,uS3;float en_(float d){return smoothstep(0.,max(fwidth(d),.0006),d);}';
// el saco lleva volumen propio: manga y faldón separados del cuerpo
export const ROV=`vB=position;if(uRol>.5&&uRol<1.5){float X_=abs(position.x),s_=(X_-.17)*.72+(1.38-position.y)*.69;if(X_>.19&&position.y>.80)transformed+=normal*.013*(1.-smoothstep(uMu-.004,uMu+.004,s_));else if(X_<.27)transformed+=normal*(.012+.012*smoothstep(1.0,.80,position.y))*smoothstep(.775,.785,position.y)*(1.-smoothstep(1.36,1.42,position.y));}
  if(uRol>5.5){float X_=abs(position.x);if(X_>.19&&position.y>.80)transformed+=normal*.008;else if(position.y>.99&&position.y<1.44)transformed+=normal*.014*(1.-smoothstep(.135,.175,X_));}`;
export const ROF=`if(uRol>.5){vec3 a=diffuseColor.rgb;float X=abs(vB.x),y=vB.y,s=(X-.17)*.72+(1.38-y)*.69,te=.90+.20*texture2D(uRuido,vB.xy*7.+vB.zz*5.).b;bool fr=vB.z>.0&&X<.20,ar=X>.19&&y>.80;
  if(uRol<1.5){
    #ifdef TELA
    float an=.29,al=1.47;bool hm=false;
    #else
    float an=.205,al=vZo>.5?1.60:1.40;bool hm=true;
    #endif
    bool cu=!hm&&X<.075+(1.46-y)*.35&&y>1.36;
    if(ar?s<uMu:(y>.78&&y<al&&X<.27)){vec3 c=uS1*te;float v=(y-1.04)*an;
      if(ar)c=mix(c,uS2,step(uMu-.012,s));
      else if(fr&&y>1.03){float d=v-X;c=mix(c,uS1*te*1.35,en_(X-v)*en_(v+.034-X));c*=1.-.55*en_(.0022-abs(X-v-.034));
        if(d>0.){c=uS2*(.96-.10*smoothstep(.02,.0,d));if(uS3.x>=0.){float w=.013+.011*smoothstep(1.36,1.12,y);c=mix(c,uS3*te,en_(w-X));}
          else{c=mix(c,vec3(.02,.03,.07),en_(.0035-abs(X-max(0.,(y-1.165)*.17))));vec2 q=abs(vec2(vB.x,y-1.135));if(max(q.x*1.4,q.y)<.030){c=vec3(.03);if(length(q*vec2(1.25,1.))<.022)c=vec3(.72,.50,.12);if(length(q)<.008)c=vec3(.25,.16,.03);}
            if(X<(y-1.285)*.52)c=a;}}
        if(cu&&uS3.x<0.&&d>0.&&y>1.40)c=a;}
      if(fr&&y<1.04){c*=1.-.6*en_(.0022-abs(vB.x-.004));for(int i=0;i<2;i++)if(length(vec2(vB.x+.012,y-1.0+float(i)*.085))<.0075)c=vec3(.012);if(X>.075&&X<.150)c*=1.-.45*en_(.0025-abs(y-.915));}
      if(cu&&!ar&&!(fr&&y<1.40)&&y>1.42)c=a;if(hm&&!ar&&y>1.435&&X<.115)c=fr&&X<.020&&y<1.475&&uS3.x>=0.?uS3*te:uS2*(.95-.25*en_(.002-abs(y-1.44)));
      a=c;}}
  else if(uRol<2.5){float w=mix(.150,.088,smoothstep(1.06,1.24,y));if(vB.z>.0&&y>.845&&y<1.27&&X<w){a=uS2*te;a*=1.-.35*en_(.003-abs(w-.010-X))-.30*en_(.0025-abs(y-1.255));if(y>.86&&y<.985&&X<.085)a*=1.-.30*en_(.0025-min(abs(y-.98),abs(X-.082)));}
    else if(!ar&&y>1.26&&y<1.45&&abs(X-.080)<.009)a=uS2*te;else if(!ar&&abs(y-1.02)<.011&&X<.24)a=uS2*te;}
  else if(uRol<3.5){if(y>.09&&y<1.44&&!(X>.30)){float m=texture2D(uRuido,vB.xy*1.7+.2).r,n=texture2D(uRuido,vB.zy*2.3+.6).g;a*=mix(1.,.38,smoothstep(.56,.78,m)*.8)*mix(1.,.6,smoothstep(.6,.8,n));if(fr&&y>.92)a=mix(a,vec3(.35,.35,.36),en_(.0035-X)*.8);if(fr&&abs(vB.x-.085)<.034&&abs(y-1.255)<.014)a=abs(vB.x-.085)<.030&&abs(y-1.255)<.010?vec3(.62,.60,.55):vec3(.40,.03,.02);if(abs(y-.955)<.016)a=vec3(.045,.030,.018);}}
  else if(uRol<4.5){if(vB.z>-.02&&X<.030&&y>1.447&&y<1.476)a=vec3(.80,.79,.76);}
`+UNIF+`
  else{float d=abs((vB.x*.80-(y-1.17)*.60));if(!ar&&y>.92&&y<1.46&&d<.021&&X<.20)a=vec3(.055,.048,.035)*te*(1.-.4*en_(.004-abs(d-.016)));}
  diffuseColor.rgb=max(a,vec3(.002));}`;
export const uRol=mu=>({uRol:{value:0},uMu:{value:mu},uS1:{value:new T.Vector3()},uS2:{value:new T.Vector3()},uS3:{value:new T.Vector3()}});
let MS=null,MB=null;
// sombrero aguadeño: copa hundida, cinta negra y ala apenas caída
function sombrero(){if(MS)return MS.clone();const P=[[0,.105],[.045,.100],[.062,.112],[.082,.098],[.092,.05],[.097,.0],[.10,-.004],[.15,-.010],[.185,-.004],[.186,-.008],[.15,-.015],[.095,-.012]].map(p=>new T.Vector2(...p)),g=new T.LatheGeometry(P,26);g.scale(1,1,1.16);const c=new T.CylinderGeometry(.0955,.0995,.024,26,1,true);c.scale(1,1,1.16);c.translate(0,.013,0);
  MS=new T.Group();MS.add(new T.Mesh(g,new T.MeshStandardMaterial({color:0xe6dcc0,roughness:.85,side:T.DoubleSide})),new T.Mesh(c,new T.MeshStandardMaterial({color:0x17130f,roughness:.7})));MS.traverse(m=>{m.castShadow=!!m.isMesh});return MS.clone()}
function bolso(){if(MB)return MB.clone();const M=(c)=>new T.MeshStandardMaterial({color:c,roughness:.85}),a=new T.Mesh(new T.BoxGeometry(.085,.20,.26),M(0x3a3428)),b=new T.Mesh(new T.BoxGeometry(.012,.10,.265),M(0x2a251c)),c=new T.Mesh(new T.BoxGeometry(.016,.022,.05),M(0x9a9a95));a.position.set(-.045,0,0);b.position.set(-.090,.045,0);c.position.set(-.094,.0,0);MB=new T.Group();MB.add(a,b,c);MB.traverse(m=>{m.castShadow=!!m.isMesh});return MB.clone()}
// cuelga una pieza de un hueso usando la postura de reposo del modelo
function cuelga(q,hu,o,x,y,z){let sk=null;q.m.traverse(m=>{if(m.isSkinnedMesh&&!sk)sk=m});const i=sk.skeleton.bones.findIndex(b=>b.name===hu);if(i<0)return null;o.matrixAutoUpdate=false;o.matrix.copy(sk.skeleton.boneInverses[i]).multiply(new T.Matrix4().makeTranslation(x,y,z));sk.skeleton.bones[i].add(o);return o}
function copa(q){if(q.b.copa)return q.b.copa;let t=0,z0=9,z1=-9;q.m.traverse(m=>{if(!m.isSkinnedMesh)return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)t=Math.max(t,p.getY(i))});q.m.traverse(m=>{if(!m.isSkinnedMesh)return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>t-.10){z0=Math.min(z0,p.getZ(i));z1=Math.max(z1,p.getZ(i))}});return q.b.copa=[t,(z0+z1)/2]}
export function prendas(q,p){const u=q.u;u.uRol.value=p.rol||0;if(p.rol){u.uS1.value.set(...(p.s1||p.c1));u.uS2.value.set(...(p.s2||[.78,.77,.74]));u.uS3.value.set(...(p.s3||[-1,0,0]))}
  if(p.som&&!q.som_){const [t,z]=copa(q);q.som_=cuelga(q,'Bip01_Head',sombrero(),0,t-.098,z)}if(q.som_)q.som_.visible=!!p.som;
  {const k=p.rol>5?p.rol:0;if(k&&!q.go_)q.go_={};if(k&&!q.go_[k]){const [t,z]=copa(q);q.go_[k]=cuelga(q,'Bip01_Head',gorra(k),0,t-.067,z)}if(q.go_){for(const i in q.go_)q.go_[i].visible=+i===k;q.m.traverse(m=>{if(m.isMesh&&m.material.name==='pelo')m.visible=!k})}}
  if(p.bol&&!q.bol_)q.bol_=cuelga(q,'Bip01_Spine',bolso(),-.165,.90,-.09);if(q.bol_)q.bol_.visible=!!p.bol}
