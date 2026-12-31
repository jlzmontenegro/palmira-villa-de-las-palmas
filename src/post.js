// Cadena de postproceso HDR.
import * as T from 'three';
import {CIELO} from './cielo.js';
const V=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export class Post{
  constructor(r,U){this.r=r;this.U=U;this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.e=new T.Scene();this.e.add(this.q);this.c=new T.OrthographicCamera(-1,1,1,-1,0,1);
    const m=(f,u,o={})=>new T.ShaderMaterial(Object.assign({uniforms:u,vertexShader:V,fragmentShader:'varying vec2 vUv;\n'+f,depthTest:false,depthWrite:false,toneMapped:false},o));
    this.uM={uInv:{value:new T.Matrix4()},uPrev:{value:new T.Matrix4()},uCam:{value:new T.Vector3()},tDep:{value:null},tCol:{value:null},tVol:{value:null},uSM:{value:new T.Matrix4()},tSom:{value:null},uPx:{value:new T.Vector2()},uMB:{value:0},uVol:{value:1},uPV:{value:18},uAO:{value:1},uSV:{value:0},uSolC2:{value:new T.Vector3()},...U};
    const pos=`uniform mat4 uInv;uniform vec3 uCam;uniform sampler2D tDep;uniform vec2 uPx;vec3 mundo(vec2 u,float z){vec4 p=uInv*vec4(vec3(u,z)*2.-1.,1.);return p.xyz/p.w;}float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;
    // luz volumétrica (marcha por el mapa de sombras) + oclusión ambiental
    this.mV=m(`precision highp sampler2DShadow;uniform sampler2DShadow tSom;uniform mat4 uSM;uniform float uVol,uAO;uniform int uPV;`+pos+`
      void main(){float z=texture2D(tDep,vUv).r;vec3 P=mundo(vUv,min(z,.99999));vec3 v=P-uCam;float D=length(v);v/=D;float j=ign(gl_FragCoord.xy);float s=0.;
        if(uVol>.5){float M=min(D,130.);int N=uPV;for(int i=0;i<N;i++){float t=M*(float(i)+j)/float(N);vec4 q=uSM*vec4(uCam+v*t,1.);vec3 c=q.xyz/q.w;float l=1.;if(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.&&c.z<1.)l=texture(tSom,vec3(c.xy,c.z-.0006));s+=l;}s=s/float(N)*M/130.;}
        float ao=1.;if(uAO>.5&&z<.99999&&D<160.){vec2 e=1./uPx;vec3 px=mundo(vUv+vec2(e.x,0.),texture2D(tDep,vUv+vec2(e.x,0.)).r)-P,py=mundo(vUv+vec2(0.,e.y),texture2D(tDep,vUv+vec2(0.,e.y)).r)-P;vec3 qx=P-mundo(vUv-vec2(e.x,0.),texture2D(tDep,vUv-vec2(e.x,0.)).r),qy=P-mundo(vUv-vec2(0.,e.y),texture2D(tDep,vUv-vec2(0.,e.y)).r);if(dot(qx,qx)<dot(px,px))px=qx;if(dot(qy,qy)<dot(py,py))py=qy;vec3 n=cross(px,py);n/=max(length(n),1e-9);float R=clamp(uPx.y*.9/D,3.,uPx.y*.11),o=0.;for(int i=0;i<12;i++){float a=(float(i)+j)*2.39996,r=R*sqrt((float(i)+.5)/12.);vec2 u=vUv+vec2(cos(a),sin(a))*r*e;vec3 q=mundo(u,texture2D(tDep,u).r)-P;float l=max(length(q),1e-4);o+=max(dot(q/l,n)-.08,0.)*smoothstep(2.2,.4,l);}ao=1.-min(o/12.*1.9,.8);}
        gl_FragColor=vec4(s,ao,0.,1.);}`,this.uM);
    this.mC=m(`uniform sampler2D tCol,tVol;uniform mat4 uPrev;uniform float uMB,uVol,uSV;uniform vec3 uSolC2;`+pos+CIELO+`
      void main(){float z=texture2D(tDep,vUv).r;vec3 P=mundo(vUv,z);vec4 c0=clamp(texture2D(tCol,vUv),0.,6e4);if(isnan(c0.r+c0.g+c0.b))c0.rgb=vec3(.05);vec3 c=c0.rgb;
        if(uMB>.01&&c0.a>.5){vec4 q=uPrev*vec4(z>=1.?uCam+normalize(P-uCam)*5000.:P,1.);vec2 pu=q.xy/q.w*.5+.5;vec2 ve=(vUv-pu)*uMB;float l=length(ve*uPx);if(l>.8){ve*=min(1.,46./l);float w=1.,j=ign(gl_FragCoord.xy)-.5;for(int i=0;i<9;i++){vec4 s=texture2D(tCol,vUv+ve*((float(i)+.5+j)/9.-.5));float k=step(.5,s.a);c+=s.rgb*k;w+=k;}c/=w;}}
        vec4 vo=vec4(0.,1.,0.,1.);if(uSV<1.5){vec2 e=2./uPx,b=vUv;/* luz del cuadro anterior: se busca donde estaba ese punto */if(uSV>.5){vec4 q=uPrev*vec4(z>=1.?uCam+normalize(P-uCam)*5000.:P,1.);b=q.xy/q.w*.5+.5;}vo=vec4(0.);for(int i=0;i<4;i++)vo+=texture2D(tVol,b+(vec2(float(i&1),float(i>>1))-.5)*e)*.25;}
        vec3 v=P-uCam;float D=length(v);v/=D;if(z<1.){c*=vo.g;vec3 ex;vec3 in_=dispersa(normalize(vec3(v.x,max(v.y,.02),v.z)),D,ex);c=c*ex+in_;}
        if(uVol>.5){float co=dot(v,uSol);float ph=.0796*(1.-.5)/pow(1.5-1.414*co,1.5);c+=uSolC2*ph*vo.r*(.020+.022*uBruma+uLlu*.02);}
        gl_FragColor=vec4(min(c,vec3(400.)),1.);}`,this.uM);
    this.uB={t:{value:null},e:{value:new T.Vector2()},p:{value:0}};
    this.mD=m(`uniform sampler2D t;uniform vec2 e;uniform float p;void main(){vec3 s=vec3(0.);float w=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 c=texture2D(t,vUv+vec2(x,y)*e*1.2).rgb;float k=(x==0?2.:1.)*(y==0?2.:1.);if(p>.5)k/=1.+max(c.r,max(c.g,c.b))*.12;s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}`,this.uB);
    this.mU=m(`uniform sampler2D t;uniform vec2 e;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(t,vUv+vec2(x,y)*e).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(s/16.*.82,1.);}`,this.uB,{blending:T.AdditiveBlending,transparent:true});
    this.uE={t:{value:null},a:{value:null},k:{value:1}};this.mE=m(`uniform sampler2D t,a;uniform float k;void main(){float s=0.,w=0.;for(int y=0;y<6;y++)for(int x=0;x<8;x++){vec2 u=(vec2(x,y)+.5)/vec2(8.,6.);vec3 c=texture2D(t,u).rgb;float q=mix(.4,1.,exp(-dot(u-.5,u-.5)*5.));s+=log(max(dot(c,vec3(.2126,.7152,.0722)),1e-4))*q;w+=q;}float l=exp(s/w),p=texture2D(a,vec2(.5)).r;if(!(p>0.&&p<1e4))p=l;gl_FragColor=vec4(p+(l-p)*k,0.,0.,1.);}`,this.uE);
    this.uF={tC:{value:null},tB:{value:null},tX:{value:null},uT:U.uT,uNoche:U.uNoche,uPx:this.uM.uPx,uBl:{value:.016},uDano:{value:0},uFx:{value:1},uGris:{value:0},uExp:{value:1},uRefE:{value:.262},uLlu:U.uLlu,uSol:U.uSol};
    this.mF=m(`uniform sampler2D tC,tB,tX;uniform float uRefE,uT,uNoche,uBl,uDano,uFx,uGris,uExp,uLlu;uniform vec2 uPx;uniform vec3 uSol;
      vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
      vec3 lee(vec2 u){return texture2D(tC,u).rgb;}
      void main(){vec2 d=vUv-.5;float r2=dot(d,d);vec3 c;if(uFx>.5){vec2 e=1./uPx;vec3 a=lee(vUv),n=(lee(vUv+vec2(0.,-e.y))+lee(vUv+vec2(0.,e.y))+lee(vUv+vec2(-e.x,0.))+lee(vUv+vec2(e.x,0.)))*.25;c=max(a+clamp((a-n)*.35,-a*.25,a*.25),0.);}else{vec2 e=1./uPx;vec3 a=lee(vUv),n=lee(vUv+vec2(0.,-e.y)),s=lee(vUv+vec2(0.,e.y)),o=lee(vUv+vec2(-e.x,0.)),q=lee(vUv+vec2(e.x,0.));vec3 W=vec3(.3,.6,.1);float la=dot(a,W),mx=max(la,max(max(dot(n,W),dot(s,W)),max(dot(o,W),dot(q,W)))),mn=min(la,min(min(dot(n,W),dot(s,W)),min(dot(o,W),dot(q,W))));c=mx-mn>mx*.15?(a*2.+n+s+o+q)/6.:a;}
        c=mix(c,texture2D(tB,vUv).rgb,uBl);
        float lu=texture2D(tX,vec2(.5)).r;float ex=clamp(mix(.185,.098,uNoche)/max(lu,.0006),.035,mix(3.2,5.,uNoche))*uExp;float dia=(1.-uNoche)*(1.-uLlu*.8)*smoothstep(.12,.4,uSol.y);ex=mix(ex,exp(mix(log(ex),log(uRefE),.62)),dia);c*=ex;
        c=aces(c*1.18);
        // gradación: sombras frías, luces cálidas, atardecer dorado
        float l=dot(c,vec3(.2126,.7152,.0722));float at=smoothstep(.42,.04,uSol.y)*smoothstep(-.12,.02,uSol.y)*(1.-uLlu);
        vec3 som=mix(vec3(.985,1.,1.02),vec3(.93,.985,1.08),uNoche),luz=mix(vec3(1.012,1.,.985),vec3(1.05,1.,.965),at);{float vd=at*smoothstep(1.22,1.04,c.g/max(c.b,.001))*smoothstep(0.,.05,c.b-c.r);c.g=mix(c.g,min(c.g,mix(c.r,c.b,.60)),vd);}c*=mix(som,luz,smoothstep(.05,.75,l));{float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sa=(mx-mn)/max(mx,.001);c=mix(vec3(l),c,1.06-.20*smoothstep(.45,.95,sa)-.16*uLlu-uGris);}c=mix(c,c*c*(3.-2.*c),.26);
        c=pow(max(c,0.),vec3(1./2.2));c*=1.-r2*.16;c=mix(c,vec3(.55,.02,.02),uDano*smoothstep(.08,.5,r2));c+=(fract(sin(dot(gl_FragCoord.xy+fract(uT)*97.,vec2(12.9898,78.233)))*43758.5453)-.5)*.006;gl_FragColor=vec4(c,1.);}`,this.uF);
    this.prevVP=new T.Matrix4();this.ex=[0,1].map(()=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter}));this.pri=true}
  tam(w,h,cfg){this.w=w;this.h=h;this.cfg=cfg;for(const k of ['rt','rc','rv'])this[k]?.dispose();for(const b of this.bl||[])b.dispose();const o={type:T.HalfFloatType,depthBuffer:false};
    this.rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:cfg.msaa});this.rt.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);this.rc=new T.WebGLRenderTarget(w,h,o);this.rv=new T.WebGLRenderTarget(w>>1,h>>1,o);
    this.bl=[];let a=w,b=h;for(let i=0;i<cfg.bloom;i++){a=Math.max(4,a>>1);b=Math.max(4,b>>1);this.bl.push(new T.WebGLRenderTarget(a,b,o))}this.uM.uPx.value.set(w,h)}
  p(m,t){this.q.material=m;this.r.setRenderTarget(t);this.r.render(this.e,this.c)}
  aplica(cam,sol,dt,mb){const r=this.r,u=this.uM,vp=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);u.uInv.value.copy(vp).invert();u.uPrev.value.copy(this.pri?vp:this.prevVP);this.prevVP.copy(vp);u.uCam.value.copy(cam.position);u.tDep.value=this.rt.depthTexture;u.tCol.value=this.rt.texture;u.tVol.value=this.rv.texture;u.uMB.value=mb;
    const sm=sol.shadow.map?.depthTexture;u.uVol.value=sm&&this.cfg.vol?1:0;u.uPV.value=this.cfg.pv||18;u.tSom.value=sm||null;u.uSM.value.copy(sol.shadow.matrix);u.uAO.value=this.cfg.ao?1:0;
    const ac=r.autoClear;r.autoClear=true;/* sin luz volumétrica ni oclusión la pasada sobra; en media va cada dos cuadros */const nada=!u.uVol.value&&!u.uAO.value,sal=!nada&&this.sv&&!this.cfg.ao&&!this.pri;u.uSV.value=nada||!sm?2:sal?1:0;if(sm&&!nada&&!sal)this.p(this.mV,this.rv);this.p(this.mC,this.rc);
    let s=this.rc;this.uB.p.value=1;for(const b of this.bl){this.uB.t.value=s.texture;this.uB.e.value.set(1/s.width,1/s.height);this.p(this.mD,b);this.uB.p.value=0;s=b}
    this.uE.t.value=this.bl.at(-1).texture;this.uE.a.value=this.ex[0].texture;this.uE.k.value=this.pri?1:1-Math.exp(-dt*1.6);this.p(this.mE,this.ex[1]);this.ex.reverse();
    r.autoClear=false;for(let i=this.bl.length-1;i>0;i--){this.uB.t.value=this.bl[i].texture;this.uB.e.value.set(1/this.bl[i].width,1/this.bl[i].height);this.p(this.mU,this.bl[i-1])}
    this.uF.tC.value=this.rc.texture;this.uF.tB.value=this.bl[0].texture;this.uF.tX.value=this.ex[0].texture;this.uF.uFx.value=this.cfg.msaa?1:0;r.autoClear=true;this.p(this.mF,null);r.autoClear=ac;this.pri=false}
}
