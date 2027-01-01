// Gente detrás de vitrinas y ventanas: los mismos personajes de la calle, con su ropa y su paso, fotografiados al arrancar
// en una hoja de imágenes que lee el shader de fachadas. Fila = persona; columnas 0 a 7 = caminando de lado, 8 a 11 = de pie.
import * as T from 'three';
import {U} from './materiales.js';
import {ropa} from './gente.js';
const COL=12,FIL=8,CAPA=5,AN=1.04,AL=2.08,QUIEN=['mujer','joven','senor','chica','vecino','flaca','estud','senora'],GIRO=[.45,-.5,.05,2.75],TEZ=[0,1,0,1,3,0,2,0];
// Ocho personas distintas: otra cara, otra camisa y la mezcla de tonos de piel de la ciudad
function grupo(){const L=[];QUIEN.forEach((tp,i)=>{let m=null,s=-1;for(let k=0;k<160&&s<9;k++){const o=ropa(tp);let v=(o.et===TEZ[i]?5:0)-(o.mod>=5&&!o.cam_?3:0);if(!L.some(q=>q.mod!==undefined&&q.mod===o.mod))v+=3;v+=Math.min(1,Math.min(9,...L.map(q=>Math.hypot(...q.c1.map((c,j)=>Math.sqrt(c)-Math.sqrt(o.c1[j])))))*4);if(v>s){s=v;m=o}}L.push(Object.assign(m,{pose:0,h:0,v:0,f:0,est:0}))});return L}
export class Dentro{
  constructor(g){this.g=g;this.i=0;this.t=0;
    const c=this.c=new T.OrthographicCamera(-AN/2,AN/2,AL-.04,-.04,.1,12);c.layers.set(CAPA);for(const l of [g.sol,g.hem])l.layers.enable(CAPA);
    this.e2=new T.Scene();this.c2=new T.OrthographicCamera(-1,1,1,-1,0,1);
    // La malla escribe alfa 0 y el fondo queda en 1: se invierte. El color va en raíz para que ocho bits alcancen
    this.mq=new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{t:{value:null}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D t;void main(){vec4 a=texture2D(t,v);float k=clamp(1.-a.a,0.,1.);gl_FragColor=vec4(sqrt(clamp(a.rgb*k,0.,1.)),k);}'});
    const q=new T.Mesh(new T.PlaneGeometry(2,2),this.mq);q.frustumCulled=false;this.e2.add(q)}
  // Una foto por cuadro para que no se sienta
  paso(){if(this.fin||this.g.menu&&!this.g.jugado&&this.t++<90)return;const g=this.g,F=g.fig,sin=g.nivel==='minima';if(!sin&&!F.lista){if(!F.pide||this.t++<1500)return}
    if(!this.rt){const h=['minima','baja'].includes(g.nivel)?160:256,w=h/2;this.w=w;this.h=h;this.rt=new T.WebGLRenderTarget(COL*w,FIL*h,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});this.tm=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:4});this.L=grupo()}
    this.foto(this.i/COL|0,this.i%COL);if(++this.i%COL===0){U.uPer.value.set(this.i/COL,this.h);U.tPer.value=this.rt.texture}
    if(this.i>=COL*FIL){this.fin=1;this.tm.dispose();this.mq.dispose();this.L=null}}
  foto(f,k){const g=this.g,r=g.r,F=g.fig,M=g.mul,p=this.L[f],e=g.esc,s=g.sol,X=g.J.x+60,Y=g.J.y+420,Z=g.J.z,an=k<8;
    Object.assign(p,{x:X,y:Y,z:Z,v:an?1.2:0,f:k/8,h:an?Math.PI/2:GIRO[k-8]});const b=g.nivel!=='minima'&&F.lista&&p.mod!==undefined&&F.L[p.mod];
    let q=null,G=null;const ca=[];const capa=o=>o.traverse(m=>{if(m.isMesh){m.layers.enable(CAPA);ca.push(m)}});
    if(b){q=F.toma(b);{const t=p.cam_;q.u.uCam.value.set(...(t||[0,0,0]),t?1:0)}F.viste(q,p);q.nu=1;q.V=0;q.ph=k/8;q.t=1+k*.7;q.o.visible=true;const a=1+((p.gor||1)-1)*.5,l=p.alt||1,d=F.dt;q.o.position.set(X,Y,Z);q.o.rotation.set(0,p.h,0);q.o.scale.set(l*a,l,l*a);F.dt=0;F.mueve(q,p,0,l);F.dt=d;capa(q.o)}
    else{G=[M.glb,M.fig,M.cam,M.J];M.glb=M.fig=M.J=null;this.c.position.set(X,Y,Z+4);this.c.rotation.set(0,0,0);this.c.updateMatrixWorld();M.inicia(this.c,g.sim.t||0);M.pon(p);M.fin();for(const t in M.k)for(const l of M.k[t])if(l.n)capa(l.m)}
    // Luz pareja de interior; las lámparas de la calle y la lluvia no cuentan aquí
    const c=this.c,ant=[s.intensity,s.position.clone(),s.target.position.clone(),g.hem.intensity,e.environmentIntensity,U.uNoche.value,U.uMoj.value,U.uLlu.value,U.uFarP.value.w,U.uSol.value.y,r.shadowMap.autoUpdate,r.autoClear,s.color.clone(),g.hem.color.clone(),g.hem.groundColor.clone()];
    try{s.position.set(X-2.2,Y+5,Z+4.5);s.target.position.set(X,Y+1,Z);s.color.set(0xfffaf2);s.intensity=1.5;g.hem.color.set(0xffffff);g.hem.groundColor.set(0x8d877c);g.hem.intensity=2.1;e.environmentIntensity=0;U.uNoche.value=U.uMoj.value=U.uLlu.value=U.uFarP.value.w=U.uSol.value.y=0;r.shadowMap.autoUpdate=false;r.autoClear=false;
      c.position.set(X,Y,Z+4);c.rotation.set(0,0,0);r.setRenderTarget(this.tm);r.getClearColor(this.cc||(this.cc=new T.Color()));const al=r.getClearAlpha();r.setClearColor(0,1);r.clear();r.render(e,c);r.setClearColor(this.cc,al);
      this.mq.uniforms.t.value=this.tm.texture;const v=this.rt;v.viewport.set(k*this.w,f*this.h,this.w,this.h);v.scissor.copy(v.viewport);v.scissorTest=true;r.setRenderTarget(v);r.render(this.e2,this.c2)}
    finally{r.setRenderTarget(null);[s.intensity,,,g.hem.intensity,e.environmentIntensity,U.uNoche.value,U.uMoj.value,U.uLlu.value,U.uFarP.value.w,U.uSol.value.y,r.shadowMap.autoUpdate,r.autoClear]=ant;s.position.copy(ant[1]);s.target.position.copy(ant[2]);s.color.copy(ant[12]);g.hem.color.copy(ant[13]);g.hem.groundColor.copy(ant[14]);s.updateMatrixWorld();s.target.updateMatrixWorld();
      for(const m of ca)m.layers.disable(CAPA);if(q){q.o.visible=false;q.due=null;b.libres.push(q)}if(G){[M.glb,M.fig,M.cam,M.J]=G}}}
}
