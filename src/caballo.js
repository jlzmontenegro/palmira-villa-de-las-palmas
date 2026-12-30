// Caballo: una sola superficie lisa (músculos fundidos entre sí) con esqueleto, crin, cola y arreos propios.
// Mira hacia +z, con el piso en y=0 y el centro del cuerpo en z=0. Alzada 1,50 m.
import * as T from 'three';
import {parche} from './materiales.js';
const {sin,cos,PI,min,max,abs,hypot,sqrt,exp,atan2,floor}=Math;
const ss=(a,b,x)=>{const k=max(0,min(1,(x-a)/(b-a)));return k*k*(3-2*k)},me=(a,b,k)=>a.map((q,i)=>q+(b[i]-q)*k);
const az=(i,s=0)=>{const q=sin(i*127.1+s*311.7)*43758.5453;return q-floor(q)};
// ── Esqueleto: [padre, y, z, x]. Los pares van izquierda (x>0) y derecha
const H=[[-1,1.15,0,0],[0,1.28,.52,0],[1,1.58,.86,0],[2,1.84,1.06,0],[0,1.36,-.80,0],[4,1.12,-.94,0],[3,1.92,1.05,.055],[3,1.92,1.05,-.055]];
for(const s of [1,-1]){const b=H.length;H.push([0,1.10,.47,.155*s],[b,.50,.50,.155*s],[b+1,.17,.49,.155*s])}
for(const s of [1,-1]){const b=H.length;H.push([0,1.12,-.48,.14*s],[b,.88,-.40,.165*s],[b+1,.54,-.66,.15*s],[b+2,.18,-.62,.15*s])}
// ── Músculos: conos redondos [hueso, par, a, b, radio a, radio b, ancho, fusión]
const Q=[[0,0,[0,1.14,.34],[0,1.125,-.26],.345,.325,.80,.10],[0,0,[0,1.20,-.34],[0,1.20,-.60],.295,.250,.94,.10],[0,1,[.12,1.17,-.52],[.145,.98,-.56],.205,.155,.86,.09],[0,0,[0,1.10,.46],[0,1.02,.60],.265,.185,.88,.09],[0,1,[.115,1.30,.40],[.150,1.04,.58],.130,.130,.80,.08],[0,0,[0,1.395,.34],[0,1.365,.02],.110,.110,.62,.10],
  [1,0,[0,1.24,.54],[0,1.55,.86],.245,.158,.60,.10],[2,0,[0,1.55,.86],[0,1.80,1.045],.158,.108,.62,.07],[3,0,[0,1.845,1.085],[0,1.800,1.130],.098,.096,.92,.06],[3,0,[0,1.735,1.150],[0,1.690,1.185],.122,.098,.58,.05],[3,0,[0,1.775,1.185],[0,1.500,1.435],.070,.056,.92,.05],[3,0,[0,1.640,1.235],[0,1.455,1.420],.060,.044,.90,.05],[3,0,[0,1.480,1.440],[0,1.450,1.465],.061,.056,.96,.04],
  [3,1,[.060,1.770,1.185],[.050,1.730,1.215],.034,.026,1,.03],[3,1,[.030,1.490,1.478],[.028,1.470,1.485],.028,.026,1,.025],
  [4,0,[0,1.36,-.79],[0,1.14,-.93],.046,.028,1,.05],
  [8,1,[.158,1.06,.52],[.160,.90,.495],.112,.082,.86,.07],[8,1,[.160,.90,.495],[.156,.54,.500],.080,.051,.92,.05],[9,1,[.155,.505,.507],[.155,.470,.505],.057,.050,.95,.03],[9,1,[.155,.47,.498],[.155,.19,.490],.043,.037,.84,.03],[9,1,[.155,.175,.485],[.155,.165,.485],.049,.047,.95,.03],[10,1,[.155,.165,.490],[.155,.080,.535],.042,.048,1,.03],
  [14,1,[.140,1.04,-.46],[.165,.90,-.40],.185,.135,.74,.09],[15,1,[.160,.90,-.42],[.152,.58,-.635],.128,.055,.78,.06],[16,1,[.150,.555,-.655],[.150,.505,-.650],.060,.052,.82,.03],[16,1,[.150,.600,-.705],[.150,.560,-.690],.026,.030,.9,.03],[16,1,[.150,.51,-.650],[.150,.20,-.622],.046,.040,.84,.03],[16,1,[.150,.185,-.625],[.150,.175,-.622],.052,.050,.95,.03],[17,1,[.150,.175,-.615],[.150,.080,-.565],.044,.049,1,.03]];
const dq=(q,x,y,z)=>{const A=q[2],B=q[3],w=q[6];x=(x-A[0])/w;y-=A[1];z-=A[2];const bx=(B[0]-A[0])/w,by=B[1]-A[1],bz=B[2]-A[2],t=max(0,min(1,(x*bx+y*by+z*bz)/(bx*bx+by*by+bz*bz)));x-=bx*t;y-=by*t;z-=bz*t;return sqrt(x*x+y*y+z*z)-q[4]-(q[5]-q[4])*t};
const sdf=(x,y,z)=>{x=abs(x);let d=9;for(const q of Q){const e=dq(q,x,y,z),k=q[7],h=max(0,k-abs(d-e))/k;d=min(d,e)-h*h*k*.25}return d};
const nor=(x,y,z)=>{const e=.006,a=[sdf(x+e,y,z)-sdf(x-e,y,z),sdf(x,y+e,z)-sdf(x,y-e,z),sdf(x,y,z+e)-sdf(x,y,z-e)],l=hypot(...a)||1;return a.map(q=>q/l)};
// Desde adentro hacia afuera, dónde está la piel
const piel=(c,d,o=0)=>{let t=0;for(;t<.9&&sdf(c[0]+d[0]*t,c[1]+d[1]*t,c[2]+d[2]*t)<0;t+=.012);let a=t-.012,b=t;for(let i=0;i<6;i++){const m=(a+b)/2;sdf(c[0]+d[0]*m,c[1]+d[1]*m,c[2]+d[2]*m)<0?a=m:b=m}return c.map((q,i)=>q+d[i]*(b+o))};
const hueso=(q,x)=>q[0]<8||x>=0?q[0]:q[0]<11?q[0]+3:q[0]+4;
function pesos(x,y,z){const W={};for(const q of Q){const d=dq(q,abs(x),y,z),w=exp(-max(0,d)/.032)+1e-9,b=hueso(q,x);if(!(W[b]>w))W[b]=w}const L=Object.entries(W).sort((a,b)=>b[1]-a[1]).slice(0,4),s=L.reduce((a,q)=>a+q[1],0);while(L.length<4)L.push([0,0]);return [L.map(q=>+q[0]),L.map(q=>q[1]/s)]}
// Piel por mallado de la superficie; se calcula una vez y sirve para todos
let PIEL=null;
function cuero(){if(PIEL)return PIEL;const h=.027,nx=16,y0=.03,ny=74,z0=-1.02,nz=96,S=new Float32Array((nx+1)*ny*nz);for(let i=0;i<=nx;i++)for(let j=0;j<ny;j++)for(let k=0;k<nz;k++)S[(i*ny+j)*nz+k]=sdf(i*h,y0+j*h,z0+k*h);
  const N=nx*2,V=(i,j,k)=>S[(abs(i-nx)*ny+j)*nz+k],id=new Int32Array(N*ny*nz).fill(-1),P=[],I=[];
  for(let i=0;i<N;i++)for(let j=0;j<ny-1;j++)for(let k=0;k<nz-1;k++){const c=[];for(let q=0;q<8;q++)c.push(V(i+(q&1),j+(q>>1&1),k+(q>>2)));let n=0,a=0,b=0,d=0;for(let q=0;q<8;q++)for(const e of [1,2,4]){if(q&e)continue;const u=c[q],w=c[q|e];if(u<0===w<0)continue;const t=u/(u-w);n++;a+=(q&1)+(e===1?t:0);b+=(q>>1&1)+(e===2?t:0);d+=(q>>2)+(e===4?t:0)}if(!n)continue;id[(i*ny+j)*nz+k]=P.length;P.push([(i-nx+a/n)*h,y0+(j+b/n)*h,z0+(k+d/n)*h])}
  const D=(i,j,k)=>id[(i*ny+j)*nz+k],cu=(a,b,c,d,f)=>{if(min(a,b,c,d)<0)return;f?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
  for(let i=1;i<N;i++)for(let j=1;j<ny-1;j++)for(let k=1;k<nz-1;k++){const s=V(i,j,k)<0;if(s!==V(i+1,j,k)<0&&i<N-1)cu(D(i,j-1,k-1),D(i,j,k-1),D(i,j,k),D(i,j-1,k),s);if(s!==V(i,j+1,k)<0)cu(D(i-1,j,k-1),D(i-1,j,k),D(i,j,k),D(i,j,k-1),s);if(s!==V(i,j,k+1)<0)cu(D(i-1,j-1,k),D(i,j-1,k),D(i,j,k),D(i-1,j,k),s)}
  // cada vértice se acomoda sobre la superficie exacta
  const M=P.map(p=>{let n=nor(...p);const d=sdf(...p);p=p.map((q,i)=>q-n[i]*d);return [p,nor(...p),...pesos(...p)]});return PIEL={M,I}}
const CAPAS={tordillo:{b:[.60,.585,.55],o:[.40,.39,.375],h:[.095,.085,.085],pt:[.30,.29,.285],cr:[.46,.44,.41],cr2:[.22,.21,.20],ca:[.10,.095,.09],lu:0},castano:{b:[.215,.088,.036],o:[.115,.045,.020],h:[.030,.022,.020],pt:[.022,.018,.017],cr:[.020,.016,.015],cr2:[.055,.032,.022],ca:[.05,.045,.042],lu:1}};
function malla(capa){const C=CAPAS[capa],{M,I}=cuero(),p=[],n=[],c=[],si=[],sw=[],ix=I.slice();const v=(a,b,col,w)=>{p.push(...a);n.push(...b);c.push(...col);const q=w||pesos(...a);si.push(...q[0]);sw.push(...q[1]);return p.length/3-1};
  const ru=(x,y,z,f)=>.5+.5*sin(x*f+sin(z*f*.7+1.3)*1.7)*sin(y*f*1.1+sin(x*f*.6)*1.5)*sin(z*f*.9+.4);
  for(const [a,b,i,w] of M){const [x,y,z]=a;let k=me(C.b,C.o,.55*ss(.35,-.75,b[1])+.18*ru(x,y,z,9));if(!C.lu)k=me(k,C.o,.30*ss(.45,.95,ru(x,y,z,24))*ss(.75,1.05,y)*ss(.55,.1,z));else k=me(k,[.30,.135,.058],.35*ss(.3,1,b[1]));const pie=z<-.2||z<.62?y:1;if(z<.75)k=me(k,C.pt,ss(.62,.42,pie)*(C.lu?.96:.65));const dm=hypot(x*.7,y-1.455,z-1.475);k=me(k,C.h,ss(.17,.07,dm)*.92);
    if(C.lu){const f=ss(.028+.014*sin(y*22),.016,abs(x))*ss(.2,.5,b[2])*ss(1.50,1.54,y)*ss(1.87,1.83,y)*(z>1.05?1:0);k=me(k,[.62,.60,.57],f);if(x>0&&z<-.2)k=me(k,[.60,.58,.55],ss(.30,.24,y))}
    // cuenca del ojo y ollares
    k=me(k,C.h,.75*ss(.050,.022,hypot(abs(x)-.082,(y-1.752)*1.2,z-1.205)));v(a,b,k,[i,w])}
  const tira=(L,W,col,nr,pe)=>{let A=-1,B=-1;L.forEach((q,i)=>{const w=W(i/(L.length-1)),d=L[min(i+1,L.length-1)].map((e,j)=>e-L[max(0,i-1)][j]),m=nr(q,i),t=[d[1]*m[2]-d[2]*m[1],d[2]*m[0]-d[0]*m[2],d[0]*m[1]-d[1]*m[0]],l=hypot(...t)||1,u=t.map(e=>e/l*w),k=typeof col==='function'?col(i/(L.length-1)):col,P=pe?pe(q,i/(L.length-1)):undefined,a=v(q.map((e,j)=>e-u[j]),m,k,P),b=v(q.map((e,j)=>e+u[j]),m,k,P);if(i)ix.push(A,B,b,A,b,a);A=a;B=b})};
  const cono=(a,b,r,s,col,m,w)=>{const d=b.map((q,i)=>q-a[i]),l=hypot(...d),D=d.map(q=>q/l),u=abs(D[0])<.9?[0,D[2],-D[1]]:[-D[2],0,D[0]],k=hypot(...u),U=u.map(q=>q/k),V=[D[1]*U[2]-D[2]*U[1],D[2]*U[0]-D[0]*U[2],D[0]*U[1]-D[1]*U[0]];let A=[],B=[];for(let i=0;i<=m;i++){const t=i/m*2*PI,e=U.map((q,j)=>q*cos(t)+V[j]*sin(t));A.push(v(a.map((q,j)=>q+e[j]*r),e,col,w));B.push(v(b.map((q,j)=>q+e[j]*s),e,col,w));if(i)ix.push(A[i-1],A[i],B[i],A[i-1],B[i],B[i-1])}const c0=v(b,D,col,w);for(let i=1;i<=m;i++)ix.push(B[i-1],B[i],c0)};
  const uno=b=>[[b,0,0,0],[1,0,0,0]];
  // cascos, orejas, ojos y ollares
  for(const s of [1,-1]){cono([.155*s,.095,.528],[.155*s,.0,.560],.049,.064,C.ca,14,uno(s>0?10:13));cono([.150*s,.095,-.572],[.150*s,.0,-.540],.049,.062,C.ca,14,uno(s>0?17:21));
    const o=[[.050*s,1.900,1.055],[.064*s,1.955,1.058],[.072*s,2.010,1.066],[.066*s,2.062,1.082]];for(const [f,col,g] of [[1,C.b,1],[.62,C.h,-1]])for(const e of [1,-1])tira(o.map(q=>[q[0]+e*.012,q[1],q[2]+(g<0?.006:-.004)]),t=>.026*f*sin(PI*min(1,.28+t*.70)),col,()=>[e*.5,.1,.85],()=>uno(s>0?6:7));
    const oj=piel([0,1.755,1.200],[s,0,.12],-.012);for(let i=0;i<5;i++){const a=i/5*PI/2,b=(i+1)/5*PI/2;cono([oj[0]+s*sin(a)*.018,oj[1],oj[2]+sin(a)*.004],[oj[0]+s*sin(b)*.018,oj[1],oj[2]+sin(b)*.004],cos(a)*.024,cos(b)*.024+.0005,[.006,.004,.003],10,uno(3))}
    tira([0,1,2,3,4].map(i=>{const a=i/4*PI;return [oj[0]+s*.010,oj[1]+.010+sin(a)*.017,oj[2]-cos(a)*.030]}),()=>.0065,C.h,()=>[s,.3,0],()=>uno(3));
    const na=piel([.012*s,1.482,1.470],[s*.72,.05,.69],.002);tira([[na[0],na[1]+.020,na[2]-.004],na,[na[0]-.001*s,na[1]-.018,na[2]+.001]],t=>.013*sin(PI*(.18+.64*t)),[.006,.004,.004],()=>[s*.7,0,.7],()=>uno(3))}
  tira([[.050,1.440,1.452],[.034,1.434,1.500],[0,1.432,1.524],[-.034,1.434,1.500],[-.050,1.440,1.452]],()=>.0035,[.012,.009,.009],q=>[q[0]*9,0,1],()=>uno(3));
  // crin: mechones que nacen en la cresta y caen pegados al cuello
  const ej=t=>t<.55?me([1.26,.50],[1.57,.87],t/.55):me([1.57,.87],[1.84,1.07],(t-.55)/.45);const pelo=(i,q)=>me(C.cr,C.cr2,.75*az(i,3))/* tono */;
  for(let i=0;i<120;i++){const t=.05+.95*(i%60+az(i)*.9)/60,[cy,cz]=ej(t),[y2,z2]=ej(min(1,t+.03)),[y1,z1]=ej(t-.03),l=hypot(y2-y1,z2-z1),uy=(z2-z1)/l,uz=-(y2-y1)/l,la=i%2?1.25+.35*az(i,1):.75+.5*az(i,1),L=[];for(let j=0;j<=6;j++){const a=j/6*la,dr=-.10*j/6*az(i,2);const q=piel([0,cy+dr*.6,cz+dr*.25],[-sin(a),cos(a)*uy,cos(a)*uz],.006+.012*(i%2)+.010*az(i,5)*j/6);q[1]-=.07*(j/6)**2;L.push(q)}tira(L,q=>.021*(1-.75*q*q),pelo(i),q=>{const m=nor(...q);return [m[0]*.8,m[1]+.25,m[2]]},q=>pesos(q[0]*.7,q[1],q[2]))}
  for(let i=0;i<14;i++){const x=(az(i,7)-.5)*.055,L=[];for(let j=0;j<5;j++){const f=j/4*(.7+.4*az(i,8));L.push([x*(1+f*.6),1.955-.19*f,1.075+.150*f+.012*sin(f*3)+.006*az(i,9)])}L.forEach(q=>{const d=sdf(...q);if(d<.006)q[2]+=.008-d});tira(L,q=>.014*(1-.8*q),pelo(i+200),()=>[0,.4,.9],()=>uno(3))}
  // cola
  for(let i=0;i<110;i++){const a=az(i,1)*2*PI,r=.022+.055*az(i,2),s0=az(i,3)*.55,la=.62+.38*az(i,4),L=[];for(let j=0;j<=7;j++){const f=j/7,y=1.36-.22*s0-(.86*la-.1*s0)*f,ab=sin(min(1,f*1.7)*PI/2),z=-.80-.14*s0-.10*ab*(1-.35*f)+sin(a)*r*ab*(1-.3*f),x=cos(a)*r*ab*(1-.25*f)*1.05;L.push([x,y,z])}tira(L,q=>.016*(1-.72*q*q),pelo(i+400),()=>[cos(a)*.8,.25,-.35+sin(a)*.7],(q,f)=>{const k=ss(.12,.62,f*.8+s0*.4);return [[4,5,0,0],[1-k,k,0,0]]})}
  // arreos de cuero: pechera, cincha, sillín, cabezada y anteojeras
  const CU=[.030,.017,.011],HE=[.48,.36,.13],banda=(o,U,w,a0,a1,m,of,col,W)=>{let A=-1,B=-1;for(let i=0;i<=m;i++){const a=a0+(a1-a0)*i/m,d=U(a),e=W||[0,0,1],P=[-1,1].map(s=>piel(o.map((q,j)=>q+e[j]*s*w/2),d,of)),x=P.map(q=>v(q,nor(...q),col));if(i)ix.push(A,B,x[1],A,x[1],x[0]);A=x[0];B=x[1]}},an=a=>[cos(a),sin(a),0];
  banda([0,1.13,.17],an,.075,0,2*PI,34,.010,CU);banda([0,1.18,.17],an,.17,.62,PI-.62,16,.018,CU);banda([0,1.18,.17],an,.022,.66,PI-.66,16,.022,HE);
  banda([0,1.10,.36],a=>[cos(a),.10,sin(a)],.080,-.55,PI+.55,26,.014,CU,[0,1,0]);banda([0,1.12,-.42],a=>[cos(a),-.06,-abs(sin(a))],.05,-.35,PI+.35,24,.012,CU,[0,1,0]);
  const he=(y,z,w,of,col=CU)=>{const d=[0,-.725,.689],u=[0,.689,.725];banda([0,y,z],a=>[cos(a),sin(a)*u[1],sin(a)*u[2]],w,0,2*PI,20,of,col,d)};he(1.560,1.345,.026,.006);he(1.835,1.110,.026,.007);
  for(const s of [1,-1]){const ca=[[1.835,1.110],[1.77,1.165],[1.70,1.225],[1.62,1.295],[1.545,1.360],[1.500,1.405]].map(([y,z])=>piel([0,y,z],[s,0,0],.007));tira(ca,()=>.011,CU,()=>[s,0,0]);const b=piel([0,1.760,1.180],[s,0,0],.020);tira([[b[0],b[1]+.052,b[2]-.018],[b[0]+.008*s,b[1],b[2]+.006],[b[0]+.004*s,b[1]-.050,b[2]+.030]],()=>.036,CU,()=>[s,0,.2],()=>uno(3));cono([ca[5][0]-.004*s,ca[5][1],ca[5][2]],[ca[5][0]+.006*s,ca[5][1],ca[5][2]],.021,.021,HE,12,uno(3))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(sw,4));g.setIndex(ix);return g}
let MA=null;
// Distancia cadera→menudillo según cuánto se flexiona la pata, para pisar donde toca
const TA=[0,1].map(tr=>{const L=[];for(let i=0;i<=60;i++){const f=-.22+i*.028;L.push([f,...cadena(tr,f)])}return L});
function cadena(tr,f){const g=(y,z,a)=>[y*cos(a)-z*sin(a),y*sin(a)+z*cos(a)];let y,z;if(!tr){const b=g(-.33,-.01,f);y=-.60+b[0];z=.03+b[1]}else{const a=g(-.34,-.26,f*.8),b=g(-.36,.04,f*.8-f*1.30);y=-.24+a[0]+b[0];z=.08+a[1]+b[1]}return [hypot(y,z),atan2(z,-y)]}
export class Caballo{constructor(esc,capa='tordillo'){MA??=parche(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.56}),{id:'caballo',din:1});this.o=new T.Group();const m=this.m=new T.SkinnedMesh(malla(capa),MA),B=this.b=H.map(()=>new T.Bone());H.forEach((h,i)=>{const q=H[h[0]];B[i].position.set(h[3]-(q?q[3]:0),h[1]-(q?q[1]:0),h[2]-(q?q[2]:0));(q?B[h[0]]:m).add(B[i])});m.updateMatrixWorld(true);m.bind(new T.Skeleton(B));m.boundingSphere=new T.Sphere(new T.Vector3(0,1,.2),2.1);m.castShadow=m.receiveShadow=true;this.o.add(m);esc.add(this.o);this.f=az(esc.children.length)*1;this.t=this.f*50;this.v=0;this.re=0;this.po=0;this.pa=0;this.y0=0}
  relincha(){this.re=2.1}
  // v m/s · gi giro (−1..1)
  anima(dt,v,gi=0){const B=this.b,t=this.t+=dt;this.v+=(v-this.v)*min(1,dt*6);const V=abs(this.v),m=ss(1.9,2.9,V),mu=ss(.05,.45,V),du=.62-.20*m,es=min(2.8,.85+.46*V);this.f+=dt*this.v/es;const f=this.f;this.re=max(0,this.re-dt);this.po=max(0,this.po-dt);const re=ss(0,.35,this.re)*ss(2.1,1.8,this.re),po=ss(0,.6,this.po)*ss(4.2,3.6,this.po);
    const bo=mu*(.012*(1-m)*cos(f*4*PI)+.030*m*cos(f*4*PI)),qu=1-mu;B[0].position.y=1.15-.012-.014*mu+bo;B[0].rotation.x=mu*.012*sin(f*4*PI);B[0].rotation.z=mu*.018*(1-m)*sin(f*2*PI);
    // de pie: baja la cabeza a ratos y descansa una pata de atrás
    const ba=qu*ss(.55,.95,sin(t*.13+this.t0_())),ca=qu*sin(t*.31)*.05;this.pa+=((qu>.9?ss(.2,.5,sin(t*.09+2)):0)-this.pa)*min(1,dt*1.2);
    B[1].rotation.x=.10+.42*ba-.10*m-.30*re+mu*.045*sin(f*4*PI+.6);B[2].rotation.x=-.02+.30*ba-.10*re+mu*.03*sin(f*4*PI+.2);B[3].rotation.x=-.10-.05*ba-.38*re+re*.07*sin(t*31)+ca-mu*.05*sin(f*4*PI);B[1].rotation.y=gi*.16+qu*.10*sin(t*.17);B[2].rotation.y=gi*.16+qu*.12*sin(t*.23+1);B[3].rotation.y=gi*.10+re*.05*sin(t*19);
    const mo=max(0,sin(t*.7)-.75)*4;B[4].rotation.x=.10+.22*m+po*.95+.03*sin(t*1.3);B[4].rotation.z=.10*sin(t*1.7)*(1+3*mo*qu)*(1-po);B[5].rotation.x=-.05+.12*m-po*.35;B[5].rotation.z=.16*sin(t*1.7-.7)*(1+3*mo*qu)*(1-po);
    for(const [i,s] of [[6,1],[7,-1]]){B[i].rotation.y=s*(.25*sin(t*.5+i)+.2)+(sin(t*.9+i*2)>.93?s*.5:0);B[i].rotation.x=-re*.5-.15*m}
    let pi=0;for(let q=0;q<4;q++){const tr=q>1?1:0,iz=!(q%2),b=tr?iz?14:18:iz?8:11,of=tr?iz?0:.5:iz?.25+.25*m:.75+.25*m;let u=(f+of)%1;if(u<0)u+=1;const tv=min(1.12,du*es),ap=u<du,k=ap?u/du:(u-du)/(1-du),zz=ap?.5-k:-.5+k*k*(3-2*k),al=ap?0:sin(PI*min(1,k*1.05))*(tr?.10+.05*m:.12+.10*m);
        const H0=tr?[1.12,-.48]:[1.10,.47],P0=tr?[.18,-.62]:[.17,.49],rp=!iz&&tr?this.pa*qu:0;let ty=P0[0]+al*mu+rp*.055-(B[0].position.y-1.15)-(H0[0]),tz=P0[1]+(zz*tv*.92+(tr?.05:-.02)*m)*mu+rp*.06-H0[1];
        // qué tanto flexionar para que la distancia cuadre
        const D=hypot(ty,tz),L=TA[tr];let i=0,mj=9;for(let j=0;j<L.length;j++){const e=abs(L[j][1]-D);if(e<mj){mj=e;i=j}}const [fl,,an]=L[i],a=atan2(tz,-ty),hi=-(a-an);B[b].rotation.x=hi;let su=hi;if(!tr){B[b+1].rotation.x=fl;su+=fl;B[b+2].rotation.x=-su+(ap?0:mu*(1.05*sin(PI*k)*(1-k*.55)))}else{B[b+1].rotation.x=fl*.8;B[b+2].rotation.x=-fl*1.30;su+=fl*.8-fl*1.30;B[b+3].rotation.x=-su+(ap?0:mu*.85*sin(PI*k)*(1-k*.5))+rp*.75}
        const w=ap&&mu>.5;if(w&&!(this.ap_??=[])[q])pi++;(this.ap_??=[])[q]=w}
    this.pisa=pi}
  t0_(){return this.m.id%7}}
