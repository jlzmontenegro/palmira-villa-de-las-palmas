// Cortes de pelo del protagonista. El corte siete viene pintado en el modelo; los demás borran esa pintura,
// sombrean el cuero cabelludo y crecen en capas finas sobre la cabeza, con el largo que pide cada corte.
import * as T from 'three';
import {parche} from './materiales.js';
export const CAPAS=20;
// p en metros, en la pose de reposo. nace: altura donde empieza el pelo. largo: cuánto crece. tupe: qué tan tupido se ve
export const PELO=`uniform float uCo,uGo;
float nace(vec3 p){return 1.634+.036*smoothstep(-.075,-.020,p.z)+.024*smoothstep(.026,.056,p.z)+.060*smoothstep(.060,.092,p.z);}
float cima(vec3 p){return smoothstep(1.728,1.768,p.y);}
float largo(vec3 p){float s=p.y-nace(p),b=smoothstep(.002,.030,s),t=cima(p),L=0.;
  if(uCo<.5)L=mix(.007,.021,t);else if(uCo<1.5)L=.0;else if(uCo<2.5)L=mix(.036,.054,t);
  else if(uCo<3.5)L=mix(.0016,.052*(.75+.25*smoothstep(-.06,.06,p.z)),smoothstep(.026,.015,abs(p.x))*smoothstep(1.66,1.70,p.y));
  else if(uCo<4.5)L=mix(.0012,.022,max(t,smoothstep(.045,.115,s)));else L=mix(.0012,.017,smoothstep(1.752,1.772,p.y));
  return min(L*b,uGo>.5?.003:1.);}
float tupe(vec3 p){float s=p.y-nace(p);
  if(uCo<.5)return smoothstep(-.002,.012,s)*.96;if(uCo<1.5)return smoothstep(-.003,.012,s)*.90;if(uCo<2.5)return smoothstep(-.002,.008,s);
  if(uCo<3.5)return smoothstep(-.002,.014,s)*mix(.58,1.,smoothstep(.028,.018,abs(p.x)));
  if(uCo<4.5)return max(smoothstep(-.002,.085,s),smoothstep(.0,.012,s)*smoothstep(1.744,1.760,p.y))*.97;return max(smoothstep(.008,.105,s)*.86,smoothstep(1.745,1.765,p.y)*.95);}
`;
// Pintura del cuero cabelludo, dentro del material de la cara
export const CUERO=`if(uCo<5.5){float s_=vPo.y-nace(vPo),or_=smoothstep(.079,.085,abs(vPo.x))*smoothstep(1.704,1.694,vPo.y),z_=smoothstep(-.030,-.012,s_)*(1.-or_);
  vec3 pi_=textureLod(map,vec2(.5,.80),4.).rgb;float n_=texture2D(uRuido,vMapUv*52.).g,m_=texture2D(uRuido,vMapUv*7.).b;vec3 c_=pi_*(.80+.16*m_);
  vec3 h_=uTin.w>.5?uTin.rgb*.55:vec3(.017,.013,.011);float t_=tupe(vPo);c_=mix(c_,h_,clamp(t_*(.84+.32*n_),0.,1.)*step(.001,t_));diffuseColor.rgb=mix(diffuseColor.rgb,c_,z_);gR=mix(gR,.82,z_*t_);}`;
// Capas de pelo: copia del cuero cabelludo repetida hacia afuera
export function melena(cara,u){const g=cara.geometry,I=g.index.array,P=g.attributes.position,q=new T.Vector3(),sirve=i=>{q.fromBufferAttribute(P,i);const ox=Math.abs(q.x)>.081&&q.y<1.70,z=q.z,s=(a,b)=>{const t=Math.min(1,Math.max(0,(z-a)/(b-a)));return t*t*(3-2*t)};return !ox&&q.y>1.634+.036*s(-.075,-.02)+.024*s(.026,.056)+.06*s(.06,.092)-.012};
  const tr=[];for(let i=0;i<I.length;i+=3)if(sirve(I[i])&&sirve(I[i+1])&&sirve(I[i+2]))tr.push(I[i],I[i+1],I[i+2]);const v=[...new Set(tr)],de=new Map(v.map((k,i)=>[k,i])),n=v.length,G=new T.BufferGeometry();
  for(const k of ['position','normal','uv','skinIndex','skinWeight']){const a=g.attributes[k],w=a.itemSize,B=k==='skinIndex'?new Uint16Array(n*w*CAPAS):new Float32Array(n*w*CAPAS);for(let i=0;i<n;i++)for(let c=0;c<w;c++){const x=a.getComponent(v[i],c);for(let l=0;l<CAPAS;l++)B[(l*n+i)*w+c]=x}G.setAttribute(k,new T.BufferAttribute(B,w))}
  const C=new Float32Array(n*CAPAS),X=new Uint32Array(tr.length*CAPAS);for(let l=0;l<CAPAS;l++){C.fill((l+1)/CAPAS,l*n,l*n+n);for(let i=0;i<tr.length;i++)X[l*tr.length+i]=l*n+de.get(tr[i])}G.setAttribute('capa',new T.BufferAttribute(C,1));G.setIndex(new T.BufferAttribute(X,1));
  const V='varying vec3 vPo;varying float vCa;varying vec2 vUv_;'+PELO,M=parche(new T.MeshStandardMaterial({roughness:1,side:T.DoubleSide}),{id:'melena',din:1,u,cabV:'attribute float capa;'+V,v:'vPo=position;vCa=capa;vUv_=uv;{float L=largo(position);transformed+=normal*L*capa;if(uCo<.5||uCo>3.5)transformed+=vec3(.0,-.10,.34)*L*capa*capa;else if(uCo>2.5)transformed.y+=L*capa*.35;}',cabF:V+'uniform vec4 uTin;',
    color:`{float L=largo(vPo),s=vPo.y-nace(vPo);bool af=uCo>1.5&&uCo<2.5;float me=texture2D(uRuido,af?vUv_*7.:vUv_*vec2(58.,7.)).b,n=texture2D(uRuido,vUv_*(af?15.:26.)).g*.6+me*.4;if(L<.009||s<.002||n<mix(.26,af?.58:.64,vCa*vCa)+.45*(1.-smoothstep(.009,.016,L)))discard;vec3 h=uTin.w>.5?uTin.rgb:vec3(.015,.012,.010);diffuseColor.rgb=h*(.22+1.05*vCa*vCa)*(.35+1.5*smoothstep(.25,.75,me)*(.6+.8*n));}`});
  const m=new T.SkinnedMesh(G,M);m.name='melena';m.frustumCulled=false;m.receiveShadow=true;m.position.copy(cara.position);m.quaternion.copy(cara.quaternion);m.scale.copy(cara.scale);cara.parent.add(m);m.bind(cara.skeleton,cara.bindMatrix);return m}
