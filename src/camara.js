// Cámara de Comercio (calle 28 # 31-30): remate de la fachada visto en una foto de 2022.
import * as T from 'three';
import {alt,muroExtra} from './datos.js';
import {G} from './vehiculos.js';
const CR=[.62,.57,.48],VI=[.05,.20,.36],VE=[.015,.13,.115],GR=[.36,.35,.33],AC=[.55,.56,.57],NE=[.05,.055,.06];
const X0=-237.65,Z0=187.53,TX=.9886,TZ=.1511; // centro del frente y dirección de la pared
const mundo=(x,z)=>[X0+TX*x-TZ*z,Z0+TZ*x+TX*z];
export function camaraComercio(esc,mat){
  const g=new G(),y=alt(X0,Z0);
  // paños lisos en crema y franja vertical de vidrio azul
  g.caja(6.8,8.15,.05,5.6,8.9,.14,CR);g.caja(2.65,8.05,.09,2.3,9.1,.22,VI,4);for(let i=0;i<7;i++)g.caja(2.65,3.6+i*1.5,.21,2.3,.05,.05,AC);for(const s of [-1.15,0,1.15])g.caja(2.65+s,8.05,.21,.05,9.1,.05,AC);
  // banda verde oscura sobre la entrada
  g.caja(6.2,3.28,.22,7,.62,.44,VE);g.caja(6.2,2.95,.40,7,.05,.10,AC);
  // escalones con barandas
  for(let i=0;i<3;i++)g.caja(6.6,.07+i*.14,.60-i*.19,3.8,.14,1.16-i*.38,GR);
  for(const x of [4.75,6.6,8.45]){g.cil([x,.14,1.08],[x,1.02,1.08],.022,.022,8,AC);g.cil([x,.42,.20],[x,1.30,.20],.022,.022,8,AC);g.cil([x,1.02,1.08],[x,1.30,.20],.024,.024,8,AC);g.cil([x,.60,1.08],[x,.88,.20],.016,.016,8,AC)}
  const o=new T.Mesh(g.geo(),mat);o.castShadow=o.receiveShadow=true;
  // letras sobre el paño crema
  const c=document.createElement('canvas');c.width=1024;c.height=300;const q=c.getContext('2d');q.fillStyle='#e9e4d8';q.font='700 108px "Barlow Semi Condensed",system-ui';q.textAlign='center';q.textBaseline='middle';q.shadowColor='#0008';q.shadowOffsetX=q.shadowOffsetY=3;q.fillStyle='#4a4d50';q.fillText('CÁMARA DE COMERCIO',512,95,990);q.fillText('DE PALMIRA',512,215,990);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const l=new T.Mesh(new T.PlaneGeometry(5,1.46),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2}));l.position.set(6.8,8.6,.135);
  const r=new T.Group();r.position.set(X0,y,Z0);r.rotation.y=-Math.atan2(TZ,TX);r.add(o,l);esc.add(r);
  const p=[[4.7,.1],[4.7,1.2],[8.5,1.2],[8.5,.1]].map(a=>mundo(...a));for(let i=1;i<4;i++)muroExtra(...p[i-1],...p[i],y+1.1);
  return r}
