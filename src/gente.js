// Personaje con esqueleto (malla con huesos) y multitud instanciada animada en la GPU.
import * as T from 'three';
import {parche} from './materiales.js';
// huesos: 0 cadera 1 torso 2 cabeza 3 brazoI 4 antebrazoI 5 brazoD 6 antebrazoD 7 musloI 8 piernaI 9 musloD 10 piernaD
export const HU=[[0,.95,0,-1],[0,1.05,0,0],[0,1.49,0,1],[.185,1.41,0,1],[.225,1.13,0,3],[-.185,1.41,0,1],[-.225,1.13,0,5],[.092,.92,0,0],[.10,.50,.005,7],[-.092,.92,0,0],[-.10,.50,.005,9]];
function cuerpo(){const P=[],N=[],Z=[],S=[],W=[];const n=10;
  const tubo=(A,tapa=true)=>{const an=A.map(([x,y,z,rx,rz])=>Array.from({length:n+1},(_,i)=>{const a=i/n*Math.PI*2;return [x+Math.cos(a)*rx,y,z+Math.sin(a)*rz,Math.cos(a)/Math.max(rx,.01),Math.sin(a)/Math.max(rz,.01)]}));
    const v=(k,i)=>{const q=an[k][i],a=A[k];const l=Math.hypot(q[3],q[4])||1;const k0=Math.max(0,k-1),k1=Math.min(A.length-1,k+1);const dy=A[k1][1]-A[k0][1]||1e-3,dr=(A[k1][3]+A[k1][4]-A[k0][3]-A[k0][4])/2;const ny=-dr/dy*Math.sign(1);const L=Math.hypot(1,ny);P.push(q[0],q[1],q[2]);N.push(q[3]/l/L,ny/L,q[4]/l/L);Z.push(a[5]);const h=a[6],h2=a[7]??h,w=a[8]??0;S.push(h,h2,0,0);W.push(1-w,w,0,0)};
    for(let k=1;k<A.length;k++)for(let i=0;i<n;i++){const up=A[k][1]>A[k-1][1];const t=up?[[k-1,i],[k,i],[k,i+1],[k-1,i],[k,i+1],[k-1,i+1]]:[[k-1,i],[k,i+1],[k,i],[k-1,i],[k-1,i+1],[k,i+1]];for(const q of t)v(...q)}};
  // x,y,z,rx,rz,zona,hueso,hueso2,peso2
  tubo([[0,.86,0,.02,.02,2,0],[0,.87,0,.15,.105,2,0],[0,.95,0,.165,.115,2,0],[0,1.02,0,.155,.105,2,0,1,.4],[0,1.03,0,.162,.112,1,0,1,.5],[0,1.15,0,.155,.105,1,1],[0,1.30,.005,.180,.120,1,1],[0,1.38,0,.178,.110,1,1],[0,1.43,0,.150,.092,1,1],[0,1.465,-.005,.085,.068,1,1],[0,1.46,-.005,.055,.055,0,1,2,.4],[0,1.53,0,.05,.052,0,2]]);
  tubo([[0,1.50,.015,.03,.04,0,2],[0,1.525,.02,.062,.07,0,2],[0,1.58,.012,.078,.092,0,2],[0,1.645,.005,.082,.098,0,2],[0,1.70,0,.074,.088,0,2],[0,1.745,-.005,.03,.04,0,2]]);
  tubo([[0,1.565,-.035,.076,.075,3,2],[0,1.64,-.018,.089,.093,3,2],[0,1.665,.0,.090,.105,3,2],[0,1.72,-.004,.078,.092,3,2],[0,1.765,-.006,.03,.035,3,2],[0,1.768,-.006,.002,.002,3,2]]);
  tubo([[0,1.585,.108,.004,.004,0,2],[0,1.59,.106,.014,.02,0,2],[0,1.625,.098,.008,.010,0,2]]);for(const s of [-1,1])tubo([[s*.032,1.622,.094,.002,.002,5,2],[s*.032,1.630,.092,.012,.010,5,2],[s*.032,1.638,.092,.002,.002,5,2]]);
  for(const [s,a,b,m,p] of [[1,3,4,7,8],[-1,5,6,9,10]]){tubo([[s*.150,1.462,0,.006,.008,1,1,a,.6],[s*.158,1.455,0,.028,.036,1,1,a,.6],[s*.170,1.435,0,.045,.052,1,1,a,.8],[s*.184,1.395,0,.055,.061,1,a],[s*.198,1.33,0,.056,.061,1,a],[s*.210,1.235,0,.054,.057,1,a],[s*.213,1.235,0,.044,.046,0,a],[s*.225,1.13,0,.041,.043,0,a,b,.5],[s*.232,1.03,.005,.038,.040,0,b],[s*.238,.90,.012,.029,.031,0,b],[s*.240,.86,.016,.030,.040,0,b],[s*.238,.78,.022,.026,.040,0,b],[s*.236,.735,.022,.008,.012,0,b]]);
    tubo([[s*.085,.95,0,.075,.085,2,0,m,.4],[s*.092,.88,0,.086,.096,2,m],[s*.096,.70,.004,.072,.080,2,m],[s*.10,.50,.005,.057,.062,2,m,p,.5],[s*.10,.36,-.006,.055,.062,2,p],[s*.10,.12,-.006,.046,.052,2,p],[s*.10,.08,-.004,.036,.044,2,p]]);
    tubo([[s*.10,.125,-.012,.040,.052,4,p],[s*.102,.07,.02,.046,.105,4,p],[s*.103,.03,.045,.050,.140,4,p],[s*.103,.0,.045,.050,.140,4,p],[s*.103,-.002,.045,.001,.001,4,p]])}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('aZ',new T.Float32BufferAttribute(Z,1));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(S,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(W,4));return g}
let base;
export class Heroe{
  constructor(esc){base??=cuerpo();const g=base.clone();const CZ=[[.42,.24,.15],[.86,.62,.03],[.05,.09,.20],[.05,.03,.025],[.75,.75,.74],[.02,.02,.02]],c=[];for(const z of g.attributes.aZ.array)c.push(...CZ[z]);g.setAttribute('color',new T.Float32BufferAttribute(c,3));
    this.b=HU.map(()=>new T.Bone());HU.forEach(([x,y,z,p],i)=>{const q=p<0?[0,0,0]:HU[p];this.b[i].position.set(x-q[0],y-q[1],z-q[2]);if(p>=0)this.b[p].add(this.b[i])});this.m=new T.SkinnedMesh(g,parche(new T.MeshStandardMaterial({vertexColors:true,roughness:.75}),{id:'heroe',din:1}));this.m.add(this.b[0]);this.m.updateMatrixWorld(true);this.m.bind(new T.Skeleton(this.b));this.m.castShadow=this.m.receiveShadow=true;this.m.frustumCulled=false;esc.add(this.m);this.f=0;this.r=HU.map(()=>[0,0,0]);this.gol=0;this.apu=0;
    const ar=new T.Mesh(new T.BoxGeometry(.045,.13,.24),new T.MeshStandardMaterial({color:0x15171a,roughness:.4,metalness:.5}));ar.position.set(-.012,-.34,.10);this.arma=ar;ar.visible=false;ar.castShadow=true;this.b[6].add(ar)}
  // pose: pie | aire | sentado | moto | bici | caido
  anima(dt,o){const R=HU.map(()=>[0,0,0]);const v=o.v||0;let y=0;if(o.pose==='pie'){const c=Math.min(1,v/6.5),am=Math.min(1,v/1.4);this.f+=dt*(v<.1?0:3.6+v*1.32);const f=this.f,s=Math.sin(f),A=(.42+.55*c)*am;for(const [m,p,k] of [[7,8,1],[9,10,-1]]){R[m][0]=-s*k*A-.12*c*am;R[p][0]=Math.max(.06*am,(.5+1.15*c)*am*Math.max(0,Math.sin(f+(k>0?0:Math.PI)-2.2)*.6+.45)*1.15)}for(const [a,q,k] of [[3,4,-1],[5,6,1]]){R[a][0]=-s*k*A*.85;R[a][2]=-k*-.10;R[q][0]=-(.18+1.25*c)*am-.12}R[1][0]=.05*am+.20*c;R[1][1]=s*.12*am;R[2][0]=-.10*c;y=-Math.abs(Math.cos(f))*.035*am-.03*c;if(v<.1){const t=performance.now()/1000;R[1][0]=Math.sin(t*1.6)*.012;R[3][2]=.09;R[5][2]=-.09;R[4][0]=R[6][0]=-.14}}
    else if(o.pose==='aire'){R[7][0]=-.8;R[8][0]=1.1;R[9][0]=.15;R[10][0]=.7;R[3][0]=-.6;R[5][0]=-.4;R[3][2]=.7;R[5][2]=-.7;R[1][0]=.15}
    else if(o.pose==='sentado'||o.pose==='moto'){const k=o.pose==='moto';R[7][0]=R[9][0]=k?-1.25:-1.45;R[8][0]=R[10][0]=k?1.35:1.2;R[7][2]=.2;R[9][2]=-.2;R[3][0]=R[5][0]=k?-1.02:-1.1;R[4][0]=R[6][0]=-.42;R[1][0]=k?.32:-.1;R[2][0]=k?-.25:.05;y=k?-.10:-.35}
    else if(o.pose==='bici'){this.f+=dt*Math.min(9,v*1.3);for(const [m,p,k] of [[7,8,0],[9,10,Math.PI]]){R[m][0]=-1.02+Math.sin(this.f+k)*.38;R[p][0]=1.2+Math.sin(this.f+k+1.2)*.42}R[1][0]=.55;R[2][0]=-.45;R[3][0]=R[5][0]=-1.25;R[4][0]=R[6][0]=-.15;y=.02}
    else if(o.pose==='caido'){R[3][2]=1.2;R[5][2]=-1.1;R[7][0]=-.2;R[8][0]=.5;R[9][2]=-.2}
    if(this.gol>0){this.gol-=dt*3.2;const k=Math.sin(Math.max(0,this.gol)*Math.PI);R[5][0]=-1.5*k;R[6][0]=-1.6*(1-k);R[1][1]=.45*k}if(this.apu>0&&o.pose!=='caido'){R[5][0]=-1.52-(o.inc||0);R[6][0]=-.04;R[5][2]=.05;R[3][0]=-1.25-(o.inc||0);R[3][2]=-.45;R[4][0]=-.35}
    const l=Math.min(1,dt*14);for(let i=0;i<HU.length;i++){for(let k=0;k<3;k++)this.r[i][k]+=(R[i][k]-this.r[i][k])*l;this.b[i].rotation.set(...this.r[i])}this.y=(this.y||0)+(y-(this.y||0))*l;this.b[0].position.y=.95+this.y}
}
// GLSL: rotaciones jerárquicas en el vértice según fase y pose
const VA=`{float h=aHu;float f=aAn.x,A=aAn.y,ps=aAn.z;vec4 r=vec4(0.);
 float s=sin(f),c2=clamp((A-.45)*2.,0.,1.);float mI,pI,mD,pD,bI,cI,bD,cD,to;float am=smoothstep(0.,.15,A);
 mI=-s*A;mD=s*A;pI=(.4+1.2*c2)*am*max(0.,sin(f-2.2)*.6+.45)*1.1;pD=(.4+1.2*c2)*am*max(0.,sin(f+.94)*.6+.45)*1.1;bI=s*A*.85;bD=-s*A*.85;cI=cD=-(.15+1.2*c2)*am-.12;to=.04+.16*c2;
 if(ps>.5&&ps<1.5){mI=mD=-1.25;pI=pD=1.35;bI=bD=-1.02;cI=cD=-.42;to=.30;}else if(ps>1.5&&ps<2.5){bI=bD=-2.7;cI=cD=-.4;}else if(ps>2.5&&ps<3.5){mI=-1.02+s*.38;mD=-1.02-s*.38;pI=1.2+sin(f+1.2)*.42;pD=1.2-sin(f+1.2)*.42;bI=bD=-1.25;cI=cD=-.15;to=.55;}else if(ps>3.5){bI=-.3;bD=-1.;mI=.1;pI=.6;mD=-.3;pD=.3;cI=cD=-.3;to=0.;}
 #define RX(a,py,pz) {float ca=cos(a),sa=sin(a);vec2 q=P.yz-vec2(py,pz);P.yz=vec2(q.x*ca-q.y*sa,q.x*sa+q.y*ca)+vec2(py,pz);N.yz=vec2(N.y*ca-N.z*sa,N.y*sa+N.z*ca);}
 if(h>7.5&&h<8.5){RX(pI,.50,.005)}if(h>9.5){RX(pD,.50,.005)}if(h>6.5&&h<8.5){RX(mI,.92,0.)}if(h>8.5){RX(mD,.92,0.)}
 if(h>3.5&&h<4.5){RX(cI,1.13,0.)}if(h>5.5&&h<6.5){RX(cD,1.13,0.)}if(h>2.5&&h<4.5){RX(bI,1.41,0.)}if(h>4.5&&h<6.5){RX(bD,1.41,0.)}if(h>1.5&&h<2.5){RX(-to*.7,1.49,0.)}if(h>.5&&h<6.5){RX(to,1.05,0.)}
 P.y-=abs(cos(f))*.03*am*step(ps,.5);}`;
export class Multitud{
  constructor(esc,n=170){base??=cuerpo();const g=base.clone();g.deleteAttribute('skinIndex');g.deleteAttribute('skinWeight');const sk=base.attributes.skinIndex.array,sw=base.attributes.skinWeight.array,h=[];for(let i=0;i<sk.length;i+=4)h.push(sw[i+1]>.5?sk[i+1]:sk[i]);g.setAttribute('aHu',new T.Float32BufferAttribute(h,1));
    const at=(k,m)=>{const a=new T.InstancedBufferAttribute(new Float32Array(n*m),m);a.setUsage(T.DynamicDrawUsage);g.setAttribute(k,a);return a};this.an=at('aAn',4);this.c1=at('aC1',3);this.c2=at('aC2',3);this.c3=at('aC3',4);
    const cab=`attribute float aZ,aHu;attribute vec4 aAn,aC3;attribute vec3 aC1,aC2;varying vec3 vCo;`;const mat=parche(new T.MeshStandardMaterial({roughness:.8}),{id:'multi',din:1,cabV:cab,vn:`vec3 P=position,N=normal;${VA}objectNormal=N;`,v:`transformed=P;vCo=aZ<.5?aC3.rgb:aZ<1.5?aC1:aZ<2.5?aC2:aZ<3.5?vec3(.04,.025,.02)*(1.+aC3.w*4.):aZ<4.5?vec3(.12,.12,.13)*(1.+aC3.w*4.):vec3(.02);`,cabF:`varying vec3 vCo;`,color:`diffuseColor.rgb=vCo;`});
    this.m=new T.InstancedMesh(g,mat,n);this.m.frustumCulled=false;this.m.castShadow=this.m.receiveShadow=true;this.m.instanceMatrix.setUsage(T.DynamicDrawUsage);const d=new T.MeshDepthMaterial();d.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+cab).replace('#include <begin_vertex>',`vec3 P=position,N=normal;${VA}vec3 transformed=P;`)};this.m.customDepthMaterial=d;esc.add(this.m);this.max=n;this.n=0;this.M=new T.Matrix4();this.q=new T.Quaternion();this.e=new T.Euler(0,0,0,'YXZ');this.v=new T.Vector3();this.s=new T.Vector3()}
  inicia(){this.n=0}
  pon(p){if(this.n>=this.max)return;const i=this.n++;this.e.set(p.cab||0,p.h,p.ala||0);this.q.setFromEuler(this.e);const k=p.alt||1;this.M.compose(this.v.set(p.x,p.y,p.z),this.q,this.s.set(k*(p.gor||1),k,k*(p.gor||1)));this.m.setMatrixAt(i,this.M);this.an.setXYZW(i,p.f||0,p.A||0,p.pose||0,0);this.c1.setXYZ(i,...p.c1);this.c2.setXYZ(i,...p.c2);this.c3.setXYZW(i,...p.c3)}
  fin(){this.m.count=this.n;this.m.instanceMatrix.needsUpdate=this.an.needsUpdate=this.c1.needsUpdate=this.c2.needsUpdate=this.c3.needsUpdate=true}
}
const CAM=[[.75,.75,.72],[.80,.55,.05],[.05,.12,.40],[.55,.05,.05],[.06,.06,.07],[.10,.40,.20],[.70,.30,.35],[.30,.50,.65],[.45,.20,.45],[.85,.40,.10],[.50,.48,.42]],PAN=[[.05,.08,.16],[.10,.16,.28],[.04,.04,.045],[.30,.26,.20],[.18,.18,.19],[.45,.42,.36]],PIE=[[.62,.40,.28],[.48,.29,.19],[.34,.19,.12],[.20,.11,.075],[.13,.07,.05]];
const el=a=>a[Math.random()*a.length|0];
export const ropa=()=>({c1:el(CAM),c2:el(PAN),c3:[...el(PIE),Math.random()],alt:.90+Math.random()*.16,gor:.92+Math.random()*.22});
export const ropaPoli=()=>({c1:[.20,.26,.08],c2:[.05,.09,.04],c3:[...el(PIE),0],alt:1.02,gor:1});
