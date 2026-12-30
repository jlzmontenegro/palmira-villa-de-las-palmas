// Costado norte de la calle 42, entre las carreras 25 y 19: muro de ladrillo, muro pintado con triángulos, ciclorruta azul y samanes.
import * as T from 'three';
import {M,alt,piso,muroExtra} from './datos.js';
import {G} from './vehiculos.js';
const {hypot,max,min}=Math,E=x=>-1098+(x-790)*.148;
const TRI=[[.035,.10,.52],[.52,.20,.42],[.16,.55,.44],[.22,.11,.38],[.42,.66,.64]],LAD=[.40,.17,.10],BL=[.72,.71,.68],AZ=[.05,.22,.48],AM=[.70,.48,.05];
// Antes de cargar: césped donde había caña, samanes sobre la ciclorruta y arboleda detrás del muro
export function jardin42(M){
  for(let j=0;j<M.mz;j++){const z=M.box.z0+(j+.5)*M.m;if(z<-1190||z>-1050)continue;for(let i=0;i<M.mx;i++){const x=M.box.x0+(i+.5)*M.m;if(x>690&&x<1020&&z<E(x)-2&&z>E(x)-64&&M.suelo[j*M.mx+i]===1)M.suelo[j*M.mx+i]=2}}
  const pon=(x,z,t,s)=>{if(!M.arboles.some(a=>hypot(a.x-x,a.z-z)<8))M.arboles.push({x,z,t,s})};
  for(const [x,s] of [[708,.62],[750,.66],[792,.6],[834,.68],[876,.6],[918,.66],[960,.62],[1002,.6]])pon(x,E(x)-6.9,3,s);
  for(let i=0;i<34;i++){const x=702+(i*47%310),z=E(x)-17-(i*29%38);pon(x,z,i%5===0?3:i%3===0?1:0,i%5===0?.95:1.05+(i%4)*.1)}
  // Samanes grandes del separador, frente a la carrera 34
  for(const [x,z,s] of [[-614,-1246,1.05],[-568,-1243,1.1],[-522,-1241,1],[-660,-1249,1.1],[-706,-1253,1],[-752,-1254,1.1]])pon(x,z,3,s)}
export function muro42(g){const mat=g.mun.mon.mat,H=2.5,D=9.5;
  const muro=(x0,x1,h,pinta)=>{const o=new G(),ox=(x0+x1)/2,oz=E(ox)-D,oy=alt(ox,oz),Y=x=>alt(x,E(x)-D)-oy,P=(x,y,b=0)=>[x-ox,Y(x)+y,E(x)-D+b-oz];
    for(let x=x0;x<x1-.01;x+=8){const e=min(x1,x+8),c=pinta?BL:LAD,k=pinta?0:1;o.cuad(P(x,-.4,.1),P(e,-.4,.1),P(e,h,.1),P(x,h,.1),c,k);o.cuad(P(e,-.4,-.1),P(x,-.4,-.1),P(x,h,-.1),P(e,h,-.1),c,2);o.cuad(P(x,h,.14),P(e,h,.14),P(e,h,-.14),P(x,h,-.14),BL,2);
      if(pinta){const n=Math.round(x/8),m=(x+e)/2,q=(a,b,d,i)=>o.tri(P(...a,.125),P(...b,.125),P(...d,.125),TRI[(i%5+5)%5],0),y0=.05,y1=h-.03;q([x,y0],[m,y0],[x,y1],n*3);q([m,y0],[m,y1],[x,y1],n*3+1);q([m,y0],[e,y1],[m,y1],n*3+2);q([m,y0],[e,y0],[e,y1],n*3+4)}
      else{o.caja(...P(x,h/2,.02),.32,h+.2,.34,[.55,.50,.44],2)}
      const a=E(x)-D,b=E(e)-D;muroExtra(x,a,e,b,alt(x,a)+h,1)}
    const m=new T.Mesh(o.geo(),mat);m.position.set(ox,oy,oz);m.castShadow=m.receiveShadow=true;g.esc.add(m)};
  const reja=(x0,x1)=>{const o=new G(),ox=(x0+x1)/2,oz=E(ox)-D,oy=alt(ox,oz),c=(x,y,w,h)=>o.caja(x-ox,y,E(x)-D-oz,w,h,.05,BL,0);for(let x=x0+.1;x<x1;x+=.19)c(x,1.2,.035,2.3);c(ox,2.32,x1-x0,.07);c(ox,.2,x1-x0,.07);c(x0+.06,1.25,.12,2.6);c(x1-.06,1.25,.12,2.6);muroExtra(x0,E(x0)-D,x1,E(x1)-D,oy+2.3,1);const m=new T.Mesh(o.geo(),mat);m.position.set(ox,oy,oz);m.castShadow=true;g.esc.add(m)};
  for(let x=525;x<628;x+=40)muro(x,min(628,x+40),2.9,false);muro(652,690,2.9,false);
  for(let x=700;x<1010;x+=52){muro(x,min(1012,x+48),H,true);if(x+52<1012)reja(x+48,x+52)}
  // ciclorruta con bordillo amarillo y línea central
  for(let x0=700;x0<1012;x0+=39){const x1=min(1012,x0+39),o=new G(),ox=(x0+x1)/2,oz=E(ox)-3.4,oy=alt(ox,oz),P=(x,b,y)=>{const z=E(x)-b;return [x-ox,max(piso(x,z),alt(x,z))-oy+y,z-oz]};
    for(let x=x0;x<x1-.01;x+=3){const e=min(x1,x+3);o.cuad(P(x,2.3,.035),P(e,2.3,.035),P(e,4.7,.035),P(x,4.7,.035),AZ,2);o.cuad(P(x,2.0,.04),P(e,2.0,.04),P(e,2.3,.04),P(x,2.3,.04),AM,2);if(Math.round(x/3)%2)o.cuad(P(x+.4,3.45,.045),P(e-.8,3.45,.045),P(e-.8,3.55,.045),P(x+.4,3.55,.045),AM,0)}
    const m=new T.Mesh(o.geo(),mat);m.position.set(ox,oy,oz);m.receiveShadow=true;g.esc.add(m)}}
