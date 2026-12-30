// Texturas PBR generadas por código y materiales de la ciudad.
import * as T from 'three';
import {CIELO} from './cielo.js';
export const NL=10;
export const U={uT:{value:0},uNoche:{value:0},uMoj:{value:0},uLlu:{value:0},uLamps:{value:Array.from({length:NL},()=>new T.Vector4(0,-999,0,0))},uSol:{value:new T.Vector3(0,1,0)},uSolC:{value:new T.Color(1,1,1)},uSolE:{value:20},uBruma:{value:1},
  uRefl:{value:null},uReflM:{value:new T.Matrix4()},uReflOn:{value:0},uCamP:{value:new T.Vector3()},uRad:{value:900},uRuido:{value:null},uFarP:{value:new T.Vector4()},uFarD:{value:new T.Vector3(0,0,1)}};

// ── Ruido teselable y mapas ──
function ruido(n,oct,sem){const r=new Float32Array(n*n);let am=1,tot=0;for(let o=0;o<oct.length;o++){const f=oct[o],g=new Float32Array(f*f);let s=sem*7919+o*104729+1;for(let i=0;i<g.length;i++){s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0;g[i]=((s^s>>>13)>>>0)/4294967296}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*f,v=y/n*f,i=u|0,j=v|0;let a=u-i,b=v-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const i1=(i+1)%f,j1=(j+1)%f;r[y*n+x]+=am*((g[j*f+i]*(1-a)+g[j*f+i1]*a)*(1-b)+(g[j1*f+i]*(1-a)+g[j1*f+i1]*a)*b)}tot+=am;am*=.6}for(let i=0;i<r.length;i++)r[i]/=tot;return r}
function tex(n,f,srgb){const d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=f(x,y),k=(y*n+x)*4;d[k]=c[0]*255;d[k+1]=c[1]*255;d[k+2]=c[2]*255;d[k+3]=c[3]===undefined?255:c[3]*255}
  const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t}
// Empaqueta: RG normal, B albedo (luminancia), A rugosidad
function pbr(n,h,alb,rug,fz){return tex(n,(x,y)=>{const H=(a,b)=>h[((b+n)%n)*n+(a+n)%n];const dx=(H(x-1,y)-H(x+1,y))*fz,dy=(H(x,y-1)-H(x,y+1))*fz,l=Math.hypot(dx,dy,1);const i=y*n+x;return [dx/l*.5+.5,dy/l*.5+.5,Math.min(1,Math.max(0,alb(i,x,y))),Math.min(1,Math.max(0,rug(i,x,y)))]})}
export const TX={};
export function texturas(){const n=512;
  {const g=ruido(n,[256,128,64],1),m=ruido(n,[8,16,32],2),gr=ruido(n,[6,12,24,48],9),h=g.map((v,i)=>{const c=Math.abs(gr[i]-.5)<.003&&m[i]>.5?1:0;return v*.7-c*.35});TX.asf=pbr(n,h,(i)=>.46+g[i]*.24+m[i]*.2-(Math.abs(gr[i]-.5)<.003&&m[i]>.5?.13:0),i=>.78+g[i]*.2,2.4)}
  {const g=ruido(n,[256,128],3),m=ruido(n,[4,8,16],4);const j=(x,y)=>{const a=n/4;return x%a<3||y%a<3};TX.con=pbr(n,g.map((v,i)=>v*.3-(j(i%n,i/n|0)?.9:0)),(i,x,y)=>.6+g[i]*.12+m[i]*.22-(j(x,y)?.25:0),i=>.82+g[i]*.12,2.5)}
  {const g=ruido(n,[128,64,32],5),m=ruido(n,[4,8,16],6);TX.pas=pbr(n,g,i=>.35+g[i]*.45+m[i]*.2,()=>.95,4)}
  {const g=ruido(n,[128,64],7),lh=32,lw=64;const J=(x,y)=>{const f=y/lh|0,X=(x+(f&1)*lw/2)%lw;return X<3||y%lh<3};TX.lad=pbr(n,g.map((v,i)=>J(i%n,i/n|0)?0:.6+v*.3),(i,x,y)=>{if(J(x,y))return .92;const f=y/lh|0,c=((x+(f&1)*lw/2)/lw|0)%8;return .42+((c*37+f*91)%17)/17*.22+g[i]*.12},()=>.9,3)}
  {const g=ruido(n,[128,64,16],8);TX.tej=pbr(n,g.map((v,i)=>{const x=i%n,y=i/n|0,u=(x%32)/32,w=(y%64)/64;return Math.sin(u*Math.PI)*1.6+w*.5+v*.2}),(i,x,y)=>{const u=(x%32)/32,w=(y%64)/64;return (.42+Math.sin(u*Math.PI)*.35)*(w<.09?.55:1)*(.75+g[i]*.5)},()=>.88,2.2)}
  {const a=ruido(256,[4,8,16,32],11),b=ruido(256,[8,16,32,64],12),c=ruido(256,[64,128],13),d=ruido(256,[2,4,8],14);TX.rui=tex(256,(x,y)=>{const i=y*256+x;return [a[i],b[i],c[i],d[i]]});U.uRuido.value=TX.rui}
}
// ── Inyección común: farolas, mojado, reflejos, máscara de movimiento ──
const VC=`varying vec3 vPW;`;
export const FC=`varying vec3 vPW;uniform float uT,uNoche,uMoj,uLlu,uReflOn;uniform vec4 uLamps[${NL}];uniform sampler2D uRefl,uRuido;uniform mat4 uReflM;uniform vec3 uSol,uFarD;uniform vec4 uFarP;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 pn(vec4 t,float k){vec2 q=(t.xy*2.-1.)*k;return normalize(vec3(q.x,q.y,1.));}
vec3 lamparas(vec3 P,vec3 N){vec3 s=vec3(0.);if(uFarP.w>0.){vec3 d=uFarP.xyz-P;float q=dot(d,d);if(q<4900.){d/=sqrt(q);float a=-dot(d,uFarD);s+=vec3(1.,.83,.58)*uFarP.w*smoothstep(.84,.965,a)*(.25+.75*max(dot(N,d),0.))*step(-.1,dot(N,d))/(q*.55+8.)*smoothstep(70.,40.,sqrt(q));}}if(uNoche<.02)return s;for(int i=0;i<${NL};i++){vec4 L=uLamps[i];vec3 d=L.xyz-P;float q=dot(d,d);if(q<900.&&L.w>0.){d/=sqrt(q);float c=smoothstep(.12,.75,d.y);s+=vec3(1.,.72,.42)*L.w*c*max(dot(N,d),0.)/(q+6.);}}return s;}`;
export function parche(m,o={}){const id=o.id||Math.random().toString(36).slice(2);m.customProgramCacheKey=()=>'p'+id;
  m.onBeforeCompile=s=>{for(const k in U)s.uniforms[k]=U[k];for(const k in o.u||{})s.uniforms[k]=o.u[k];
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VC+(o.cabV||'')).replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.v||'')).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+(o.vn||'')).replace('#include <project_vertex>',`#include <project_vertex>
      {vec4 w_=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw_=instanceMatrix*w_;\n#endif\nvPW=(modelMatrix*w_).xyz;}${o.vf||''}`);
    let f=s.fragmentShader.replace('#include <common>','#include <common>\n'+FC+(o.cabF||''));
    f=f.replace('#include <color_fragment>','#include <color_fragment>\n'+(o.color||'')).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+(o.rug||'')).replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n'+(o.met||'')).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(o.nor||'')).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+(o.emi||''))
      .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>\n{vec3 nW=inverseTransformDirection(normal,viewMatrix);reflectedLight.directDiffuse+=lamparas(vPW,nW)*diffuseColor.rgb;}`)
      .replace('#include <opaque_fragment>',(o.sal||'')+'\n#include <opaque_fragment>').replace('#include <dithering_fragment>','#include <dithering_fragment>\n'+(m.transparent?'':`gl_FragColor.a=${o.din?'0.':'1.'};`));
    s.fragmentShader=f};return m}
const REFL=`
vec3 reflejo(vec3 P,vec2 d){vec4 q=uReflM*vec4(P,1.);vec2 u=q.xy/q.w+d;return texture2D(uRefl,clamp(u,.002,.998)).rgb;}`;
export const MAT={};
export function materiales(sueloTex,box){
  const std=o=>new T.MeshStandardMaterial(Object.assign({color:0xffffff,roughness:.9,metalness:0,envMapIntensity:1},o));
  // Fachadas: ventanas, puertas, rejas, persianas y techos dibujados en el fragmento
  MAT.edif=parche(std({side:T.DoubleSide}),{id:'edif',u:{tLad:{value:TX.lad},tTej:{value:TX.tej},tCon:{value:TX.con}},
    cabV:`attribute vec4 aM,aI;varying vec4 vM;varying vec4 vI;`,v:`vM=aM;vI=aI;`,
    cabF:`varying vec4 vM;varying vec4 vI;uniform sampler2D tLad,tTej,tCon;float gEmi,gRug,gMet;vec3 gEc;vec3 gNt;float gNk;
      vec3 pinta(float r){if(r<.27)return vec3(.80,.785,.74);if(r<.37)return vec3(.76,.67,.48);if(r<.45)return vec3(.77,.49,.34);if(r<.51)return vec3(.66,.27,.19);if(r<.57)return vec3(.74,.47,.43);if(r<.62)return vec3(.09,.18,.44);if(r<.70)return vec3(.50,.68,.54);if(r<.75)return vec3(.28,.45,.27);if(r<.82)return vec3(.78,.54,.22);if(r<.91)return vec3(.57,.56,.53);return vec3(.44,.58,.67);}
      vec3 zoca(float r){if(r<.32)return vec3(.31,.085,.06);if(r<.46)return vec3(.15,.28,.14);if(r<.60)return vec3(.12,.07,.045);if(r<.72)return vec3(.055,.12,.32);if(r<.87)return vec3(.34,.33,.32);return vec3(.52,.31,.10);}
      vec3 teja(float r){return mix(vec3(.36,.17,.105),vec3(.52,.27,.17),r);}
      float caja(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return q.x*q.y;}`,
    color:`{float s=vI.x/255.,tp=vI.y,fr=mod(vI.z,2.),uso=floor(mod(vI.z,16.)/2.),pis=vI.w;bool colo=vI.z>15.5;float zq=fract(s*5.77+.21),zh=mix(.80,1.40,fract(s*11.3));vec3 zc=zoca(fract(s*23.1));bool zo=false;float r1=fract(s*7.31+.13),r2=fract(s*13.7+.41),r3=fract(s*29.3+.77);
      gEmi=0.;gRug=.9;gMet=0.;gEc=vec3(0.);gNt=vec3(0.,0.,1.);gNk=0.;vec3 c;vec4 rn=texture2D(uRuido,vPW.xz*.013+vPW.y*.021);vec2 fw=vec2(fwidth(vM.x),fwidth(vM.y))+1e-4;float lej=smoothstep(.25,.02,max(fw.x,fw.y));
      if(tp<.5){float u=vM.x,v=vM.y,L=vM.z,al=vM.w;vec3 base=pinta(fract(s*17.17));if(colo)base=s<.55?vec3(.80,.785,.74):vec3(.76,.67,.48);bool lad=!colo&&((fr<.5&&r1<.45)||(fr>.5&&r2<.16));zo=fr>.5&&zq<.66&&!lad;
        vec4 tl=texture2D(tLad,vec2(u,v)*.62);if(lad){c=mix(vec3(.50,.25,.16),vec3(.62,.34,.22),r3)*(.45+tl.b*.8);gNt=pn(tl,1.);gNk=lej;}else{if(fr<.5&&r1<.75)base=mix(base,vec3(.52,.50,.47),.7);c=base*(.86+.2*rn.g);if(fr>.5&&zq>.80&&!colo){c*=.62+tl.b*.62;gNt=pn(tl,1.);gNk=lej;}
          if(zo){float e=smoothstep(zh+fw.y,zh-fw.y,v);vec3 z=zc*(.85+.25*rn.g);if(fract(s*23.1)>.72&&fract(s*23.1)<.87){vec2 q=abs(fract(vec2(u,v)/.33)-.5);z*=1.-.35*step(.47,max(q.x,q.y))*lej;}c=mix(c,z,e);}
          if(fr>.5&&r2>.30){vec4 dq=texture2D(uRuido,vec2(u*.23+s*9.,v*.31));float de=smoothstep(.70,.74,(dq.r*.75+dq.g*.25)*(1.30-.36*v/max(zh,.9)))*step(v,2.2)*step(.35,r3);vec3 ab=mix(vec3(.60,.56,.49),vec3(.50,.25,.16)*(.5+tl.b*.7),smoothstep(.72,.80,dq.r));c=mix(c,ab,de*.8);}}
        c*=1.-.28*smoothstep(1.2,0.,v)*rn.r;c*=1.-.3*smoothstep(.5,.75,rn.r)*smoothstep(al-1.6,al,v);
        float pi=floor(max(v,0.)/3.2),fv=v-pi*3.2;
        if(v>al-.02&&v<al+.12)c*=.8;
        if(uso==2.){float o=.5+.5*sin(u*18.);if(v>3.)c=mix(vec3(.55,.57,.58),c,.3)*(.82+.18*mix(.5,o,lej));if(fr>.5){float n=max(1.,floor(L/9.)),cw=L/n,x=mod(u,cw);float d=caja(vec2(x,v),vec2(cw*.5-2.2,0.),vec2(cw*.5+2.2,4.2),fw);c=mix(c,vec3(.30,.36,.42)*(.8+.2*sin(v*22.)),d);gMet=d*.5;gRug=mix(gRug,.5,d);}}
        else if(pis>3.5&&fr>.5&&v>3.4&&v<al&&L>6.&&fract(s*3.91)<.30){vec2 q=vec2(u/.62,(v-3.4)/1.55),f=abs(fract(q)-.5);float al_=smoothstep(.36,.40,f.x)+smoothstep(.455,.475,f.y),h=clamp(al_,0.,1.);vec3 co=vec3(.60,.58,.52)*(.85+.2*rn.g);c=mix(mix(vec3(.10,.10,.095),co*.35,smoothstep(.0,.4,fract(q).x)),co,mix(.45,h,lej));}
        else if(L>1.5&&v<al&&v>0.){
          if(pi<.5&&fr>.5&&uso==1.){float n=max(1.,floor(L/3.6+.4)),cw=L/n,k=floor(u/cw),x=u-k*cw;float ra=h21(vec2(k,vI.x));float vit=caja(vec2(x,fv),vec2(.14,.12),vec2(cw-.14,2.65),fw);float ab=step(uNoche*.55,ra)*step(ra,.84);
              vec3 per=mix(vec3(.62,.64,.66),pinta(fract(ra*5.3)),.35)*(.78+.22*mix(.5,.5+.5*sin(fv*52.),lej));float tip=fract(ra*7.7);vec2 ce=tip<.5?vec2(x*5.5,fv*2.6):vec2(x*2.2,fv*2.);vec2 ci=floor(ce),cf=fract(ce);float pr=h21(ci+vI.x);vec3 fo=mix(vec3(.30,.27,.22),vec3(.42,.42,.40),r2);vec3 pq=pinta(fract(pr*3.7+ra))*(.55+.5*fract(pr*9.1));float ph=.35+.5*fract(pr*5.3);float hay=step(.18,cf.x)*step(cf.x,.86)*step(.1,cf.y)*step(cf.y,ph+.1)*step(.22,pr);float ent=smoothstep(cw*.5-.62,cw*.5-.6,x)*(1.-smoothstep(cw*.5+.6,cw*.5+.62,x))*step(2.6,cw);
              float es=step(tip,.2);vec3 ti=mix(fo*.55,pq*.75,hay*es*mix(.6,1.,lej));ti=mix(ti,vec3(.12,.11,.10),(1.-smoothstep(.0,.09,cf.y))*lej*es);if(es<.5){ti=fo*(.30+.35*smoothstep(.3,2.6,fv));float mo=step(fv,.98)*step(x,cw*.62);ti=mix(ti,pinta(fract(ra*3.1))*.42*(.7+.3*step(.06,abs(fv-.92))),mo*step(tip,.62));float mx=abs(x-cw*.8),cu=(1.-smoothstep(.16,.19,mx*(1.+.5*step(1.35,fv))))*step(.35,fv)*step(fv,1.42)+(1.-smoothstep(.075,.09,length(vec2(mx,fv-1.56))));ti=mix(ti,pinta(fract(ra*6.3))*.5,min(cu,1.)*step(.42,tip)*step(tip,.62));}ti=mix(ti,fo*.32*(1.-.5*smoothstep(1.,0.,fv)),max(ent,step(fv,.32)*.6));ti=mix(vec3(dot(ti,vec3(.33))),ti,.55);ti*=smoothstep(2.9,1.6,fv)*.5+.3;ti*=tip>.62?.34:.55;{vec3 V=normalize(cameraPosition-vPW);float re=pow(1.-abs(dot(V,normalize(cross(dFdx(vPW),dFdy(vPW))))),3.);ti=mix(ti,vec3(.34,.38,.42)*(1.-uNoche),clamp(.10+re*.6,0.,.6));if(tip>.62){float af=caja(vec2(x,fv),vec2(cw*.12,1.0),vec2(cw*.12+.62,1.9),fw);vec3 ac=pinta(fract(ra*9.1));ti=mix(ti,ac*.75*(1.-.35*step(.6,fract(fv*5.))),af);}}
              c=mix(c,ab>.5?ti:per,vit);if(ab>.5){gRug=mix(gRug,.12,vit);gEmi+=vit*(.10+uNoche*.55);gEc=vec3(1.,.90,.74)*(ti*2.+.12);}else{gRug=mix(gRug,.5,vit);gMet=vit*.6;}
              float ban=caja(vec2(u,fv),vec2(.05,2.7),vec2(L-.05,3.15),fw);c=mix(c,pinta(r3)*.9,ban*.75);}
          else{float n=max(1.,floor(L/3.1)),cw=L/n,k=floor(u/cw),x=u-k*cw;float ra=h21(vec2(k+pi*17.,vI.x+3.)),rb=h21(vec2(k*3.+1.,vI.x));bool pla=pi<.5&&fr>.5;
            bool pu=pla&&(n<1.5||k==floor(rb*n));bool gar=pla&&!pu&&L>5.&&rb<.38&&uso!=3.;
            if(fr<.5&&ra<.55&&uso!=3.){}else if(pu){float a=cw*.5+(L>4.?-.2:cw*.08);float m=caja(vec2(x,fv),vec2(a-.58,0.),vec2(a+.58,2.28),fw),d=caja(vec2(x,fv),vec2(a-.5,0.),vec2(a+.5,2.18),fw);c=mix(c,vec3(.75,.73,.68),m);vec3 pc=colo||r3<.4?vec3(.24,.13,.07):r3<.62?vec3(.74,.73,.70):r3<.8?vec3(.10,.10,.11):zc*1.1;float pan=caja(vec2(abs(x-a),mod(fv,1.05)),vec2(.08,.14),vec2(.42,.92),fw);c=mix(c,pc*(1.-.3*pan*lej),d);gRug=mix(gRug,.55,d);
                if(n<1.5&&cw>2.9){float w=caja(vec2(x,fv),vec2(.3,1.),vec2(min(1.35,cw*.36),2.15),fw);c=mix(c,vec3(.05,.06,.07),w);gRug=mix(gRug,.12,w);}}
            else if(gar){float d=caja(vec2(x,fv),vec2(cw*.5-1.35,0.),vec2(cw*.5+1.35,2.4),fw);vec3 pc=r2<.5?vec3(.78,.77,.74):pinta(r1)*.7;c=mix(c,pc*(.8+.2*mix(.5,step(.12,fract(fv*3.3)),lej)),d);gRug=mix(gRug,.5,d);}
            else{float wW=uso==3.?cw*.42:(r2<.4?.62:.78),y0=pi<.5?.95:.9,y1=2.25;vec2 a=vec2(cw*.5-wW,y0),b=vec2(cw*.5+wW,y1);float m=caja(vec2(x,fv),a-.09,b+.09,fw),w=caja(vec2(x,fv),a,b,fw);
              vec3 marco=colo?vec3(.15,.075,.04):zo&&r3>.35?zc*1.05:r3<.5?vec3(.86,.85,.82):vec3(.20,.17,.15);if(colo){wW=.56;y0=pi<.5?.75:.12;a=vec2(cw*.5-wW,y0);b=vec2(cw*.5+wW,y1);m=caja(vec2(x,fv),a-.10,b+.10,fw);w=caja(vec2(x,fv),a,b,fw);}c=mix(c,marco,m);float cor=step(.45,ra);vec3 vid=mix(vec3(.035,.045,.055),vec3(.55,.52,.46)*(.55+.45*sin(x*24.+ra*9.)),cor*.45);vid*=.55+.45*smoothstep(y1,y1-.5,fv);
              float mu=1.-caja(vec2(abs(x-cw*.5),fv),vec2(.02,y0),vec2(9.,y1),fw);if(colo){vec2 pq=abs(fract(vec2((x-cw*.5)/.56,fv/.62))-.5);vid=vec3(.17,.085,.045)*(.75+.4*step(max(pq.x,pq.y),.36))*(.8+.3*rn.b);}else if(pi>.5&&ra>.84){vec2 ro=vec2(x+fv,x-fv)*4.6;vec2 fr_=abs(fract(ro)-.5);float ca=smoothstep(.27,.31,max(fr_.x,fr_.y));vid=mix(vec3(.03),vec3(.42,.20,.13),mix(.5,ca,lej));mu=0.;}c=mix(c,vid,w);c=mix(c,marco,w*mu*lej);gRug=mix(gRug,.1,w*(1.-mu));
              float luz=step(h21(vec2(k*7.+pi*3.,vI.x*1.7)),uNoche*.42);gEmi+=w*luz*uNoche*(1.-mu*.8)*.6;gEc=mix(vec3(1.,.60,.26),vec3(.75,.88,1.),step(.8,ra));
              if(pla&&r1<.8&&!colo){float g=(1.-smoothstep(.012,.012+fw.x,abs(fract(x*7.)-.5)/7.))+(1.-smoothstep(.015,.015+fw.y,abs(fract(fv*1.6)-.5)/1.6));vec3 rc=r2<.5?vec3(.09,.09,.09):vec3(.78,.78,.76);c=mix(c,rc,clamp(g,0.,1.)*w*lej*.9);}
              c*=1.-.25*caja(vec2(x,fv),vec2(a.x-.1,y0-.35),vec2(b.x+.1,y0-.09),fw+.05)*lej;}}}}
      else if(tp<1.5){vec4 t=texture2D(tTej,vM.xy*vec2(.55,.45));c=teja(fract(s*5.1+rn.g*.5))*(.45+t.b*1.1);c=mix(c,vec3(.16,.14,.12),smoothstep(.52,.78,rn.r)*.55);gNt=pn(t,1.1);gNk=lej;}
      else if(tp<2.5){vec4 t=texture2D(tCon,vM.xy*.2);c=mix(vec3(.42,.41,.39),vec3(.56,.54,.51),r2)*(.6+t.b*.6);c*=1.-.35*smoothstep(.45,.75,rn.r);}
      else if(tp<3.5){float o=sin(vM.x*30.);c=(r3<.2?vec3(.12,.22,.52):r3<.3?vec3(.24,.42,.32):vec3(.70,.71,.71))*(.86+.14*mix(0.,o,lej));c=mix(c,vec3(.35,.20,.12),smoothstep(.55,.8,rn.g)*.5);gMet=.25;gRug=.48;gNt=normalize(vec3(cos(vM.x*30.)*.4,0.,1.));gNk=lej;}
      else if(tp<4.5){vec2 q=vM.xy;float b=1.-smoothstep(.016,.016+fw.x,abs(fract(q.x*7.)-.5)/7.);float h=step(vM.w-.07,q.y)+step(q.y,.05);if(lej>.3&&b+h<.5)discard;c=r2<.6?vec3(.07,.07,.075):vec3(.75,.74,.70);gRug=.55;}
      else if(tp<5.5){c=mix(pinta(r1),vec3(.85),step(.5,fract(vM.x*1.1))*step(.4,r2));c*=.9;}
      else if(tp<6.5){c=r2<.5?vec3(.03,.035,.04):r2<.8?vec3(.05,.16,.42):vec3(.55,.55,.53);gRug=.5;}
      else if(tp<7.5){float o=sin(vM.x*17.);c=mix(vec3(.40,.39,.37),vec3(.55,.54,.52),r2)*(.85+.15*mix(0.,o,lej));c*=1.-.5*smoothstep(.4,.75,rn.r);gNt=normalize(vec3(cos(vM.x*17.)*.5,0.,1.));gNk=lej;}
      else if(tp<8.5){vec4 tl=texture2D(tLad,vM.xy*.62);c=r1<.5?vec3(.52,.28,.18)*(.45+tl.b*.8):mix(pinta(fract(s*17.17)),vec3(.5),.4)*(.8+.25*rn.g);}
      else if(tp<9.5)c=vec3(.66,.64,.60)*(.8+.25*rn.g);
      else if(tp<10.5){vec2 q=vM.xy;float b=1.-smoothstep(.030,.030+fw.x,abs(fract(q.x*7.)-.5)/7.);float h=step(vM.w-.09,q.y)+step(q.y,.10);if(lej>.3&&b+h<.5)discard;c=vec3(.17,.085,.045)*(.8+.4*rn.g);gRug=.6;}
      else{vec2 q=abs(fract(vM.xy/.30)-.5);c=mix(vec3(.40,.115,.075)*(.8+.35*h21(floor(vM.xy/.30))),vec3(.66,.64,.60),smoothstep(.455,.475,max(q.x,q.y))*max(lej,.35));gRug=.6;}
      diffuseColor.rgb=c;}`,
    rug:`roughnessFactor=mix(gRug,min(gRug,.55),uMoj*.5);`,met:`metalnessFactor=gMet;`,
    nor:`if(gNk>.01){vec3 dp1=dFdx(vViewPosition),dp2=dFdy(vViewPosition);vec2 d1=dFdx(vM.xy),d2=dFdy(vM.xy);vec3 a=cross(dp2,normal),b=cross(normal,dp1);vec3 t=a*d1.x+b*d2.x,bt=a*d1.y+b*d2.y;float iv=inversesqrt(max(max(dot(t,t),dot(bt,bt)),1e-12));normal=normalize(mix(normal,normalize(mat3(t*iv,bt*iv,normal)*gNt),gNk*.8));}`,
    emi:`totalEmissiveRadiance+=gEc*gEmi;`});
  // Pase previo de profundidad (evita sombrear fachadas tapadas); las barandas caladas se excluyen
  MAT.pre=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});MAT.pre.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aI;').replace('#include <project_vertex>','#include <project_vertex>\nif(aI.y>3.5&&aI.y<4.5||aI.y>9.5&&aI.y<10.5)gl_Position=vec4(2.,2.,2.,1.);')};MAT.pre.customProgramCacheKey=()=>'pre';
  // Calzada: asfalto con parches, tierra, adoquín; mojado con reflejo planar
  const sueloV={cabV:`attribute vec4 aM,aI;varying vec4 vM;varying vec4 vI;`,v:`vM=aM;vI=aI;`};
  const MOJ=`{float mo=uMoj;if(mo>.01){vec4 rr=texture2D(uRuido,vPW.xz*.045);float ch=smoothstep(.66-.14*mo,.76-.12*mo,rr.r)*mo*gLiso;diffuseColor.rgb*=1.-.36*mo;roughnessFactor=mix(roughnessFactor,.30,mo*.6);roughnessFactor=mix(roughnessFactor,.04,ch);gCh=ch;}}`;
  const SALM=`if(gCh+uMoj*gLiso>.02&&uReflOn>.5){vec3 V=normalize(uCamP_-vPW);float F=.03+.97*pow(1.-max(V.y,0.),5.);vec4 rr=texture2D(uRuido,vPW.xz*.3+uT*.03);vec2 on=(rr.rg-.5)*vec2(.006,.016)*(1.+uLlu);outgoingLight=mix(outgoingLight,reflejo(vPW,on),clamp(F*1.35,0.,.55)*max(gCh,uMoj*.10*gLiso));}`.replace('uCamP_','cameraPosition');
  MAT.calle=parche(std({}),{id:'calle',u:{tAsf:{value:TX.asf},tPas:{value:TX.pas},tCon:{value:TX.con}},...sueloV,cabF:`varying vec4 vM;varying vec4 vI;uniform sampler2D tAsf,tPas,tCon;float gCh=0.,gLiso=1.;vec3 gNt;`+REFL,
    color:`{float tp=vI.x;vec2 p=vPW.xz;vec4 rn=texture2D(uRuido,p*.011),r2=texture2D(uRuido,p*.05);vec3 c;vec4 t;
      if(tp<.5){t=texture2D(tAsf,p*.23);c=vec3(.128,.127,.125)*(.45+t.b*1.05);c*=.82+.36*rn.a;float pa=smoothstep(.60,.615,r2.a);c=mix(c,vec3(.060,.060,.062)*(.6+t.b),pa*.75);float x=vM.x*vM.z,w=vM.z;if(vI.y<.5&&vM.w<6.){float ca=w*.25;float hu=exp(-pow((abs(abs(x-w*.5)-ca)-.75)*2.2,2.));c*=1.-.16*hu;c*=1.-.3*smoothstep(.55,0.,min(x,w-x));}gLiso=1.;}
      else if(tp<1.5){t=texture2D(tPas,p*.21);c=vec3(.42,.32,.22)*(.55+t.b*.8);gLiso=.6;}
      else if(tp<2.5){t=texture2D(tCon,p*.42);c=mix(vec3(.50,.36,.28),vec3(.55,.50,.44),r2.a)*(.4+t.b*.85);}
      else if(tp<3.5){t=texture2D(tAsf,p*.23);c=vec3(.36,.17,.13)*(.55+t.b*.8);}
      else{t=texture2D(tCon,p*.3);c=vec3(.52,.49,.45)*(.45+t.b*.75);}
      diffuseColor.rgb=c;gNt=pn(t,tp<.5?.34:.6);roughnessFactor_=t.a;}`.replace('roughnessFactor_=t.a;','gR=t.a;'),
    rug:`roughnessFactor=gR;`+MOJ,nor:`{vec3 nw=normalize(vec3(gNt.x,gNt.z*1.6,gNt.y));nw=mix(nw,vec3(0.,1.,0.),gCh);normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}`,sal:SALM});
  MAT.calle.userData.x=1;{const o=MAT.calle.onBeforeCompile;MAT.calle.onBeforeCompile=s=>{o(s);s.fragmentShader=s.fragmentShader.replace('float gCh=0.,','float gR=.9,gCh=0.,')}}
  MAT.marca=parche(std({polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{id:'marca',cabV:`attribute vec4 aI;varying vec4 vI;`,v:`vI=aI;`,cabF:`varying vec4 vI;float gCh=0.,gLiso=1.;`,
    color:`{vec4 a=texture2D(uRuido,vPW.xz*.12),b=texture2D(uRuido,vPW.xz*.9);if(a.g*.55+b.b*.45>.66)discard;diffuseColor.rgb=(vI.x<.5?vec3(.58,.58,.555):vec3(.62,.40,.05))*(.72+.35*b.r);}`,rug:`roughnessFactor=mix(.7,.25,uMoj);`,emi:`totalEmissiveRadiance+=diffuseColor.rgb*.0;`});
  MAT.acera=parche(std({}),{id:'acera',u:{tCon:{value:TX.con},tLad:{value:TX.lad}},...sueloV,cabF:`varying vec4 vM;varying vec4 vI;uniform sampler2D tCon,tLad;float gCh=0.,gLiso=.5;vec3 gNt;`+REFL,
    color:`{vec2 p=vPW.xz;vec4 rn=texture2D(uRuido,p*.017);vec4 t=texture2D(tCon,p*.33);vec3 c=mix(vec3(.345,.335,.315),vec3(.42,.395,.36),rn.r);vec2 pl=vec2(vM.x*vM.z,vM.y);float le=smoothstep(.10,.02,fwidth(vM.y));if(vI.x<.5){if(rn.a>.60){vec2 q=abs(fract(pl/.33)-.5);float da=mod(floor(pl.x/.33)+floor(pl.y/.33),2.);c=mix(vec3(.36,.15,.10),vec3(.33,.31,.29),da*step(.70,rn.a));c=mix(c,vec3(.50,.47,.42),smoothstep(.455,.48,max(q.x,q.y))*le*.8);}else{float q=abs(fract(pl.y/1.4)-.5);c*=1.-.35*smoothstep(.488,.495,q)*le;}}vec3 sp;{float k=mod(floor((vI.x<.5?vM.y:vM.z)/1.15),3.);sp=k<.5?vec3(.42,.09,.07):k<1.5?vec3(.62,.47,.10):vec3(.62,.60,.55);}bool pt=vI.y>.5;if(vI.x>.5&&vI.x<1.5){c=vec3(.42,.41,.385);if(vM.y<.5&&!pt)c*=.8;if(pt)c=sp;}else if(pt&&vI.x<.5&&vM.x*vM.z>vM.z-.17)c=sp;diffuseColor.rgb=c*(.42+t.b*.72);gNt=pn(t,.45);}`,
    rug:`roughnessFactor=.88;`+MOJ,nor:`if(vI.x<.5||vI.x>1.5){vec3 nw=normalize(vec3(gNt.x,gNt.z*1.6,gNt.y));normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}`,sal:SALM});
  // Zonas: césped, canchas, parqueaderos
  MAT.zona=parche(std({polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),{id:'zona',u:{tPas:{value:TX.pas},tCon:{value:TX.con},tAsf:{value:TX.asf}},...sueloV,cabF:`varying vec4 vM;varying vec4 vI;uniform sampler2D tPas,tCon,tAsf;float gCh=0.,gLiso=.3;vec3 gNt;float ln(float d,float w){return 1.-smoothstep(w,w+fwidth(d)+.01,abs(d));}
      float rec(vec2 p,vec2 a,vec2 b,float w){vec2 q=step(a-w,p)*step(p,b+w);return max(max(ln(p.x-a.x,w),ln(p.x-b.x,w)),max(ln(p.y-a.y,w),ln(p.y-b.y,w)))*q.x*q.y;}`,
    color:`{float k=vI.x;vec2 p=vPW.xz;vec4 t=texture2D(tPas,p*.3),rn=texture2D(uRuido,p*.012),r2=texture2D(uRuido,p*.06);vec2 q=vM.xy,S=vM.zw;vec3 ver=mix(vec3(.115,.20,.045),vec3(.24,.28,.09),rn.r*.9);vec3 c=ver*(.35+t.b*1.1);c=mix(c,vec3(.36,.26,.17)*(.5+t.b*.7),smoothstep(.60,.72,r2.a)*.7);
      if(k<.5){float cm=min(S.x,S.y);if(cm>14.){float d=abs(q.y-S.y*.5+sin(q.x*.09)*S.y*.12),d2=abs(q.x-S.x*.5+sin(q.y*.11)*S.x*.1);float a=1.-smoothstep(1.1,1.35,min(d,d2));float pl=1.-smoothstep(cm*.13,cm*.13+.2,length(q-S*.5));a=max(a,pl);vec4 u=texture2D(tCon,p*.4);c=mix(c,vec3(.56,.44,.36)*(.42+u.b*.7),a);}}
      else if(k<1.5){}else if(k<2.5)c*=.62;else if(k<3.5)c=mix(c,vec3(.7,.69,.66),step(.62,h21(floor(p*.55)))*step(.25,fract(p.x*.55))*.8);
      else if(k<4.5){float f=mod(floor(q.x/5.5),2.);c=mix(vec3(.12,.25,.05),vec3(.155,.30,.07),f)*(.45+t.b*.9);c=mix(c,vec3(.38,.29,.18),smoothstep(.62,.8,r2.a)*.6);if(S.x>35.&&S.y>20.){float m=1.5,w=.06;vec2 a=vec2(m),b=S-m;float l=rec(q,a,b,w);l=max(l,ln(q.x-S.x*.5,w)*step(m,q.y)*step(q.y,S.y-m));l=max(l,ln(length(q-S*.5)-S.y*.13,w));float ah=S.y*.3,aw=S.x*.15;l=max(l,rec(q,vec2(m,S.y*.5-ah),vec2(m+aw,S.y*.5+ah),w));l=max(l,rec(q,vec2(S.x-m-aw,S.y*.5-ah),vec2(S.x-m,S.y*.5+ah),w));c=mix(c,vec3(.8),l*.85);}}
      else if(k<5.5){vec4 u=texture2D(tAsf,p*.2);c=(vI.y>1.5?vec3(.50,.20,.12):vec3(.17,.33,.30))*(.6+u.b*.6);float m=1.,w=.05;float l=rec(q,vec2(m),S-m,w);l=max(l,ln(q.x-S.x*.5,w)*step(m,q.y)*step(q.y,S.y-m));l=max(l,ln(length(q-S*.5)-min(S.x,S.y)*.12,w));if(vI.y>.5&&vI.y<1.5){float ex=min(q.x,S.x-q.x);l=max(l,ln(length(vec2(ex-m,q.y-S.y*.5))-S.y*.38,w));l=max(l,rec(vec2(ex,q.y),vec2(m,S.y*.5-1.8),vec2(m+4.6,S.y*.5+1.8),w));}c=mix(c,vec3(.85),l*.9);}
      else if(k<6.5){vec4 u=texture2D(tAsf,p*.23);c=vec3(.21)*(.45+u.b);float fi=mod(q.y,16.);float l=ln(fract(q.x/2.5)*2.5-1.25,.05)*step(fi,5.)*step(1.,q.x);l=max(l,ln(fract(q.x/2.5)*2.5-1.25,.05)*step(11.,fi));c=mix(c,vec3(.78),l*.85);gLiso=1.;}
      else if(k<7.5){vec4 u=texture2D(tCon,p*.35);c=vec3(.40,.30,.245)*(.42+u.b*.75);}
      else{vec2 o=q-S*.5;float d=length(o);vec2 g=fract(q/.42);float ju=step(.035,g.x)*step(.035,g.y);float pz=h21(floor(q/.42));float an=mod(floor(d/2.2),3.);float cz=step(abs(o.x),2.1)+step(abs(o.y),2.1);vec3 a=vec3(.44,.42,.385),b=vec3(.335,.20,.15);float f=d<16.?step(1.5,an):step(.5,mod(floor(q.x/5.04)+floor(q.y/5.04),2.))*.85*step(cz,.5);c=mix(a,b,f)*(.86+.2*pz)*mix(.72,1.,ju)*(.72+.42*texture2D(tCon,p*.12).b);c*=.88+.25*rn.r;gLiso=.8;}
      diffuseColor.rgb=c;gNt=k>7.5?vec3(0.,0.,1.):pn(t,.6);}`,rug:`roughnessFactor=.95;`+MOJ,nor:`{vec3 nw=normalize(vec3(gNt.x,gNt.z*2.,gNt.y));normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}`});
  // Terreno base con máscara de uso del suelo
  MAT.terreno=parche(std({}),{id:'terreno',u:{tS:{value:sueloTex},tPas:{value:TX.pas},uBox:{value:new T.Vector4(box.x0,box.z0,box.x1-box.x0,box.z1-box.z0)}},cabF:`uniform sampler2D tS,tPas;uniform vec4 uBox;float gCh=0.,gLiso=.3;vec3 gNt;`,
    color:`{vec2 p=vPW.xz;vec4 rn=texture2D(uRuido,p*.02),rg=texture2D(uRuido,p*.0021);vec2 q=(p-uBox.xy+(rn.rg-.5)*14.)/uBox.zw;vec4 m=texture2D(tS,q);vec4 t=texture2D(tPas,p*.25);
      vec3 urb=mix(vec3(.34,.29,.23),vec3(.40,.37,.33),rn.r)*(.55+t.b*.7);urb=mix(urb,vec3(.17,.22,.07)*(.5+t.b),smoothstep(.5,.62,rn.a)*.8);
      float su=.5+.5*sin((p.x*.5+p.y*.86)*4.2);vec3 ca=mix(vec3(.13,.19,.04),vec3(.27,.32,.10),rg.r)*(.55+t.b*.6)*(.8+.3*su);float lo=step(.985,fract(p.x*.0035+rg.g*.02))+step(.985,fract(p.y*.0042));ca=mix(ca,vec3(.38,.28,.18),clamp(lo,0.,1.));
      vec3 pas=mix(vec3(.13,.20,.05),vec3(.26,.28,.10),rn.g)*(.45+t.b*.9);vec3 bos=vec3(.09,.13,.035)*(.5+t.b);
      float s=max(m.r+m.g+m.b+m.a,.001);diffuseColor.rgb=(urb*m.r+ca*m.g+pas*m.b+bos*m.a)/s;gNt=pn(t,.8);}`,
    rug:`roughnessFactor=.97;diffuseColor.rgb*=1.-.3*uMoj;`,nor:`{vec3 nw=normalize(vec3(gNt.x,gNt.z*2.,gNt.y));normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}`});
  // Agua: cáusticas, ondas y reflejo planar
  MAT.agua=parche(std({roughness:.08}),{id:'agua',cabV:`attribute vec4 aM;varying vec4 vM;`,v:`vM=aM;`,cabF:`varying vec4 vM;`+REFL+`
      float caus(vec2 p){float t=uT*.55+23.;vec2 i=p;float c=1.;for(int n=0;n<4;n++){float k=t*(1.-3.5/float(n+1));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x/(sin(i.x+k)/.005),p.y/(cos(i.y+k)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
      vec3 onda(vec2 p){vec2 a=texture2D(uRuido,p*.06+uT*vec2(.012,.008)).rg-.5,b=texture2D(uRuido,p*.17-uT*vec2(.02,.013)).gr-.5;return normalize(vec3((a.x+b.x*.6)*.28,1.,(a.y+b.y*.6)*.28));}`,
    color:`{float pi=vM.x;vec3 V=normalize(cameraPosition-vPW);vec3 n=onda(vPW.xz);float pr=pi>.5?1.4:1.1;vec2 fo=vPW.xz-V.xz/max(V.y,.25)*pr*.6+n.xz*1.2;vec3 fon=pi>.5?mix(vec3(.10,.42,.50),vec3(.30,.66,.70),step(.06,fract(fo.x*1.6))*step(.06,fract(fo.y*1.6))):vec3(.075,.10,.055)*(.6+texture2D(uRuido,fo*.08).r);
      float ca=caus(mod(fo*(pi>.5?1.5:.9),6.28318)-250.);fon+=fon*ca*(pi>.5?1.9:2.6)*max(uSol.y,0.)*(1.-uNoche);diffuseColor.rgb=fon*(pi>.5?1.:.9);}`,
    rug:`roughnessFactor=.06;`,nor:`normal=normalize((viewMatrix*vec4(onda(vPW.xz),0.)).xyz);`,
    sal:`{vec3 V=normalize(cameraPosition-vPW),n=onda(vPW.xz);float F=.02+.98*pow(1.-max(dot(V,n),0.),5.);if(uReflOn>.5)outgoingLight=mix(diffuseColor.rgb*max(outgoingLight.g,.0)/max(diffuseColor.g,.01)*1.,reflejo(vPW,n.xz*.08),clamp(F,0.,.95));}`});
  // Vegetación con viento
  const VI=`{float k=max(position.y,0.);vec3 b=vec3(instanceMatrix[3]);float w=sin(uT*1.6+b.x*.35+b.z*.27)+.5*sin(uT*3.7+b.x+position.x*2.);transformed.x+=w*.012*k*(1.+uLlu*2.);transformed.z+=w*.008*k*(1.+uLlu*2.);}`;
  MAT.hoja=parche(std({vertexColors:true,side:T.DoubleSide,roughness:.8}),{id:'hoja',cabV:`uniform float uT,uLlu;`,v:VI,emi:`{float b=pow(max(dot(normalize(vPW-cameraPosition),uSol),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(.9,1.,.3)*b*.5*(1.-uNoche);}`});
  MAT.obj=parche(std({vertexColors:true,roughness:.8}),{id:'obj'});
  MAT.objDin=parche(std({vertexColors:true,roughness:.7}),{id:'objd',din:1});
  return MAT}
