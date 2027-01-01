// Banderas de tela que ondean: todas siguen el mismo viento, cada una con su propio compás. El movimiento lo hace la tarjeta gráfica.
import * as T from 'three';
import {parche} from './materiales.js';
export const COL=[[[.72,.52,.02],.5],[[.03,.08,.34],.25],[[.50,.03,.04],.25]],VALLE=[[[.15,.38,.58],1/3],[[.74,.73,.70],1/3],[[.15,.38,.58],1/3]],PALMIRA=[[[.06,.30,.10],1/3],[[.74,.73,.70],1/3],[[.70,.56,.05],1/3]];
let mat=null;
// aB: avance desde el asta (0 a 1), altura bajo el borde de arriba, compás y largo de la tela
const tela=()=>mat||=parche(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86}),{id:'bandera',cabV:`uniform float uT,uLlu;attribute vec4 aB;
  vec3 ondea(float s,float y){float f=aB.z,r=clamp(.5+.33*sin(uT*.41+f)+.2*sin(uT*.97+f*2.3)+uLlu*.3,0.,1.),a=-.86+.16*sin(uT*.23+f*.4)+.10*sin(uT*.71+f),q=uT*(2.9+.35*sin(f*5.))+f*3.,L=aB.w;
    float av=s*mix(.80,.97,r),ca=s*s*mix(.62,.16,r)+s*y*.10*(1.-r);
    float on=(sin(s*6.2-q+y*1.1)*.13+sin(s*11.-q*1.7+y*2.3+f)*.038)*smoothstep(0.,.55,s)*mix(.75,1.15,r);
    vec2 d=vec2(cos(a),sin(a));return vec3(d.x*av*L-d.y*on*L,-y-ca*L*.62+sin(s*5.-q*.9)*.03*s*L,d.y*av*L+d.x*on*L);}`,
  emi:`{float tl=max(dot(-normalize(inverseTransformDirection(normal,viewMatrix)),uSol),0.)*smoothstep(0.,.12,uSol.y)*(1.-uNoche);totalEmissiveRadiance+=diffuseColor.rgb*tl*.55;}`,
  vn:`{vec3 p0=ondea(aB.x,aB.y),n_=cross(ondea(aB.x+.02,aB.y)-p0,ondea(aB.x,aB.y+.03)-p0);objectNormal=-normalize(n_);}`,v:`transformed=position+ondea(aB.x,aB.y);`});
// L: lista de [x,y,z,colores]; y es donde se amarra la punta de arriba
export function banderas(g,L,w=1.95,h=1.3){const p=[],n=[],c=[],b=[],ix=[],N=16;L.forEach(([x,y,z,C],k)=>{let y0=0;const f=(k*2.399+x*.37+z*.21)%6.283+6.283;for(const [col,q] of C){const m=Math.max(1,Math.round(q*6)),o=p.length/3;for(let j=0;j<=m;j++)for(let i=0;i<=N;i++){p.push(x,y,z);n.push(0,0,1);c.push(...col);b.push(i/N,(y0+q*j/m)*h,f,w)}for(let j=0;j<m;j++)for(let i=0;i<N;i++){const a=o+j*(N+1)+i;ix.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)}y0+=q}});
  const G=new T.BufferGeometry();for(const [s,d,l] of [['position',p,3],['normal',n,3],['color',c,3],['aB',b,4]])G.setAttribute(s,new T.Float32BufferAttribute(d,l));G.setIndex(ix);G.computeBoundingSphere();G.boundingSphere.radius+=3;const m=new T.Mesh(G,tela());m.receiveShadow=true;g.esc.add(m);return m}
