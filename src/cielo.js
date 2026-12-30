// Cielo: dispersión atmosférica (Rayleigh + Mie), nubes volumétricas, estrellas y cordilleras.
import * as T from 'three';
export const CIELO=`
uniform vec3 uSol;uniform float uSolE,uNoche,uBruma,uLlu;
const vec3 BR=vec3(5.8e-6,13.5e-6,33.1e-6);
float masaA(float mu){mu=max(mu,0.);return 1./(mu+.15*pow(93.885-degrees(acos(mu)),-1.253));}
vec3 trSol(){float m=masaA(uSol.y+.02);return exp(-(BR*8000.+vec3(4e-6)*1200.*1.4)*m);}
vec3 dispersa(vec3 d,float dist,out vec3 ext){float bm=mix(4.2e-6,40e-6,uBruma*.18);vec3 t;if(dist<0.){float m=min(masaA(max(d.y,0.)),38.);t=BR*8000.*m*.95+bm*1250.*m*1.3;}else t=BR*dist*1.15+bm*dist*2.2*(1.+uLlu*14.);
  ext=exp(-t);float c=dot(d,uSol);float pr=.0597*(1.+c*c);float g=.78;float pm=.0796*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5);vec3 es=uSolE*trSol()*smoothstep(-.16,.06,uSol.y);vec3 bmv=vec3(bm);
  vec3 L=es*(pr*BR*1.9+pm*bmv)/(BR+bmv)*(1.-ext);L+=uSolE*.012*vec3(.55,.75,1.)*(1.-ext)*smoothstep(-.12,.2,uSol.y);
  L+=vec3(.010,.016,.034)*uNoche*(1.-ext*.6)+vec3(.05,.032,.016)*uNoche*pow(1.-clamp(d.y,0.,1.),7.)*(dist<0.?1.:.15);
  float gr=dot(L,vec3(.33));return mix(L,vec3(gr)*vec3(.72,.78,.85),uLlu*.8);}
`;
// Réplica en CPU para la luz del sol y ambiente
export function luzSol(y){const mu=Math.max(y+.02,0),m=1/(mu+.15*Math.pow(93.885-Math.acos(Math.min(1,mu))*57.2958,-1.253));return [5.8e-6,13.5e-6,33.1e-6].map(b=>Math.exp(-(b*8000+4e-6*1680)*m))}
const FS=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}`;
function ruido3(n){const d=new Uint8Array(n*n*n*2);const mk=f=>{const g=new Float32Array(f*f*f);for(let i=0;i<g.length;i++)g[i]=Math.random();return g};
  const val=(g,f,x,y,z)=>{const u=x/n*f,v=y/n*f,w=z/n*f,i=u|0,j=v|0,k=w|0;const s=t=>t*t*(3-2*t);const a=s(u-i),b=s(v-j),c=s(w-k);const G=(p,q,r)=>g[((r%f)*f+(q%f))*f+(p%f)];const L=(p,q,t)=>p+(q-p)*t;return L(L(L(G(i,j,k),G(i+1,j,k),a),L(G(i,j+1,k),G(i+1,j+1,k),a),b),L(L(G(i,j,k+1),G(i+1,j,k+1),a),L(G(i,j+1,k+1),G(i+1,j+1,k+1),a),b),c)};
  const wor=f=>{const p=[];for(let i=0;i<f*f*f;i++)p.push([Math.random(),Math.random(),Math.random()]);return (x,y,z)=>{const u=x/n*f,v=y/n*f,w=z/n*f,i=u|0,j=v|0,k=w|0;let m=9;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const P=p[(((k+c+f)%f)*f+(j+b+f)%f)*f+(i+a+f)%f];const X=i+a+P[0]-u,Y=j+b+P[1]-v,Z=k+c+P[2]-w;m=Math.min(m,X*X+Y*Y+Z*Z)}return 1-Math.min(1,Math.sqrt(m))}};
  const g1=mk(4),g2=mk(8),g3=mk(16),w1=wor(4),w2=wor(8);let q=0;for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){const p=val(g1,4,x,y,z)*.55+val(g2,8,x,y,z)*.3+val(g3,16,x,y,z)*.15;d[q++]=255*Math.min(1,Math.max(0,p*.6+w1(x,y,z)*.4));d[q++]=255*(w2(x,y,z)*.65+val(g3,16,x,y,z)*.35)}
  const t=new T.Data3DTexture(d,n,n,n);t.format=T.RGFormat;t.type=T.UnsignedByteType;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;return t}
export class Cielo{
  constructor(M,U){this.U=U;this.esc=new T.Scene();this.uC={...U,uInv:{value:new T.Matrix4()},uCam:{value:new T.Vector3()},t3:{value:ruido3(40)},uCob:{value:.37},uPasos:{value:28},tNub:{value:null},uAmbN:{value:new T.Color()}};
    const quad=new T.PlaneGeometry(2,2);this.camQ=new T.OrthographicCamera(-1,1,1,-1,0,1);
    const cab=`varying vec2 vUv;uniform mat4 uInv;uniform vec3 uCam;uniform float uT;`+CIELO;const dir=`vec4 a_=uInv*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(a_.xyz/a_.w-uCam);`;
    this.matN=new T.ShaderMaterial({uniforms:this.uC,vertexShader:FS,depthTest:false,depthWrite:false,fragmentShader:`precision highp sampler3D;uniform sampler3D t3;uniform float uCob;uniform int uPasos;`+cab+`
      const float B0=1500.,B1=3300.;
      float den(vec3 p,bool det){float h=(p.y-B0)/(B1-B0);if(h<0.||h>1.)return 0.;vec3 q=p*.000105+vec3(uT*.0011,0.,uT*.0004);float b=texture(t3,q).r;float cob=uCob+uLlu*.32;float f=smoothstep(0.,.12,h)*smoothstep(1.,.35,h);float d=smoothstep(1.-cob,1.-cob+.22,b*(.55+.55*f)+.12*f);if(det&&d>.0){float e=texture(t3,p*.00062+vec3(uT*.003)).g;d=clamp(d-e*.42*(1.-d*.7),0.,1.);}return d*f;}
      void main(){${dir}if(d.y<.015){gl_FragColor=vec4(0.,0.,0.,1.);return;}float t0=B0/d.y,t1=min(B1/d.y,t0+9000.);int N=uPasos;float dt=(t1-t0)/float(N);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float t=t0+dt*j;
        vec3 es=uSolE*trSol()*smoothstep(-.12,.05,uSol.y);float c=dot(d,uSol);float ph=mix(.0796*(1.-.36)/pow(1.36-1.2*c,1.5),.0796*(1.-.04)/pow(1.04+.4*c,1.5),.45)*1.35;vec3 e_;vec3 amb=dispersa(normalize(vec3(d.x,.7,d.z)),-1.,e_)*1.15;float T_=1.;vec3 L=vec3(0.);
        for(int i=0;i<N;i++){vec3 p=vec3(uCam.x,0.,uCam.z)+d*t;float q=den(p,true);if(q>.01){float s=0.;vec3 l=normalize(uSol+vec3(0.,.12,0.));for(int k=1;k<=4;k++)s+=den(p+l*float(k*k)*42.,k<2)*float(k)*52.;float be=exp(-s*.012)*.75+exp(-s*.0025)*.25;float pw=1.-exp(-q*3.);float h=(p.y-B0)/(B1-B0);vec3 li=es*ph*be*(.4+.6*pw)*1.9+amb*(.35+.65*h);float ex=exp(-q*dt*.0052);L+=T_*(1.-ex)*li;T_*=ex;if(T_<.02)break;}t+=dt;}
        vec3 ext;vec3 in_=dispersa(d,t0*.55,ext);float ho=smoothstep(.015,.10,d.y);L=L*ext+in_*(1.-T_);gl_FragColor=vec4(L*ho,mix(1.,T_,ho));}`});
    this.escN=new T.Scene();{const m=new T.Mesh(quad,this.matN);m.frustumCulled=false;this.escN.add(m)}
    this.matC=new T.ShaderMaterial({uniforms:this.uC,vertexShader:FS,depthTest:false,depthWrite:false,fragmentShader:`uniform sampler2D tNub;`+cab+`
      float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
      void main(){${dir}vec3 ext;vec3 L=dispersa(vec3(d.x,max(d.y,.0),d.z),-1.,ext);float c=dot(d,uSol);L+=uSolE*60.*trSol()*smoothstep(.99990,.99996,c)*ext*step(0.,d.y);
        if(uNoche>.01&&d.y>0.){vec3 q=floor(d*190.);float s=h31(q);vec3 f=fract(d*190.)-.5;float e=smoothstep(.9965,1.,s)*smoothstep(.42,.05,length(f));L+=vec3(.9,.95,1.)*e*uNoche*1.3*(.7+.3*sin(uT*3.+s*900.))*ext*(1.-uLlu);vec3 lu=normalize(vec3(-uSol.x,max(.35,-uSol.y),-uSol.z+.25));float m=dot(d,lu);L+=vec3(.9,.93,1.)*(smoothstep(.99965,.99978,m)*2.2+pow(max(m,0.),900.)*.12)*uNoche*(1.-uLlu);}
        vec2 px=1./vec2(textureSize(tNub,0));vec4 n=texture2D(tNub,vUv)*.24;for(int i=0;i<4;i++){vec2 o=vec2(i<2?1.:-1.,i==0||i==2?1.:-1.);n+=(texture2D(tNub,vUv+o*px*.8)*.12+texture2D(tNub,vUv+vec2(o.x+o.y,o.x-o.y)*px*.95)*.07);}L=L*n.a+n.rgb;gl_FragColor=vec4(L*mix(1.6,1.,uNoche),1.);}`});
    const m=new T.Mesh(quad,this.matC);m.frustumCulled=false;m.renderOrder=-10;this.esc.add(m);
    // cordilleras reales
    const {A,R,h}=M.hor,p=new Float32Array(A*R*3),ix=[];for(let r=0;r<R;r++){const d=2600*Math.pow(62000/2600,r/(R-1));for(let a=0;a<A;a++){const t=a/A*Math.PI*2,k=r*A+a;p[k*3]=Math.cos(t)*d;p[k*3+1]=h[k]/10-1000-(r<14?(14-r)*2.2:0);p[k*3+2]=Math.sin(t)*d;if(r<R-1){const b=r*A+(a+1)%A;ix.push(k,b,k+A,b,b+A,k+A)}}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
    this.matM=new T.ShaderMaterial({uniforms:{...this.uC,uCP:{value:new T.Vector3()}},side:T.DoubleSide,vertexShader:`varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vP,vN;uniform vec3 uCP;uniform sampler2D uRuido;`+CIELO+`void main(){vec3 n=normalize(vN);if(n.y<0.)n=-n;vec3 v=vP-uCP;float d=length(v);v/=d;vec4 r=texture2D(uRuido,vP.xz*.00011),r2=texture2D(uRuido,vP.xz*.0009);float e=vP.y;vec3 c=mix(vec3(.12,.17,.045),vec3(.20,.22,.08),r2.r);c=mix(c,vec3(.05,.09,.03),smoothstep(250.,900.,e+r.r*500.));c=mix(c,vec3(.16,.15,.09),smoothstep(2100.,2700.,e+r2.r*400.));vec3 es=uSolE*trSol()*smoothstep(-.12,.05,uSol.y);vec3 x;vec3 am=dispersa(vec3(0.,1.,0.),-1.,x);vec3 L=c*(es*max(dot(n,uSol),0.)*.2+am*.9);L+=vec3(.9,.55,.25)*uNoche*step(.985,r2.b*.5+r2.g*.5)*0.;vec3 ext;vec3 in_=dispersa(normalize(vec3(v.x,max(v.y,.01),v.z)),d,ext);gl_FragColor=vec4((L*ext+in_)*mix(1.6,1.,uNoche),1.);}`});
    this.mont=new T.Mesh(g,this.matM);this.mont.frustumCulled=false;this.esc.add(this.mont);
    this.cam=new T.PerspectiveCamera(60,1,50,90000);this.rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:false});this.uC.tNub.value=this.rt.texture;
    // esfera simple para el mapa de entorno
    this.escE=new T.Scene();this.matE=new T.ShaderMaterial({uniforms:this.uC,side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vD;`+CIELO+`void main(){vec3 d=normalize(vD),e;vec3 L=dispersa(vec3(d.x,abs(d.y),d.z),-1.,e);if(d.y<0.)L=mix(L,dot(L,vec3(.33))*vec3(.5,.45,.38),smoothstep(0.,-.12,d.y));gl_FragColor=vec4(min(L,vec3(12.)),1.);}`});this.escE.add(new T.Mesh(new T.SphereGeometry(10,32,16),this.matE));
  }
  tam(w,h,q){this.rt.setSize(Math.max(2,w*q|0),Math.max(2,h*q|0))}
  prep(cam){const c=this.cam;c.fov=cam.fov;c.aspect=cam.aspect;c.position.copy(cam.position);c.quaternion.copy(cam.quaternion);c.updateProjectionMatrix();c.updateMatrixWorld();this.uC.uInv.value.multiplyMatrices(c.matrixWorld,c.projectionMatrixInverse);this.uC.uCam.value.copy(c.position);this.matM.uniforms.uCP.value.copy(c.position)}
  nubes(r,cam){this.prep(cam);r.setRenderTarget(this.rt);r.render(this.escN,this.camQ)}
  dibuja(r,cam){this.prep(cam);r.render(this.esc,this.cam)}
}
