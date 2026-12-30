// Recorrido del menú: tomas en movimiento por la ciudad, cada una con su hora y su clima.
// Entre una y otra se funde una foto del juego en ese mismo encuadre, que tapa la carga del sitio nuevo.
import {alt} from './datos.js';
const {sin,cos,min,max}=Math,DU=15;
// f: foto · n: lugar · h: hora · ll: lluvia · c: centro de la carga · a,b: cámara al empezar y al terminar · m,k: hacia dónde mira · fo: campo de visión
export const TOMAS=[
  {f:'bolivar',n:'Parque Bolívar',h:9.2,ll:0,c:[4,20],g:(t)=>{const a=-.72+t*.34;return [4+cos(a)*96,30+t*4,sin(a)*96]},m:[-6,15,54],k:[-6,15,54],fo:50},
  {f:'carmen',n:'Iglesia del Carmen',h:7.4,ll:0,c:[250,-15],a:[269,19,-49],b:[262,14,-43],m:[232,24,-11],k:[230,25,-12],fo:62},
  {f:'trinidad',n:'Iglesia de La Trinidad',h:10.4,ll:0,c:[552,122],a:[566,19,98],b:[559,16,103],m:[551,16,146],k:[549,17.5,146],fo:58},
  {f:'veintiocho',n:'Carrera 28',h:17.3,ll:.9,c:[136,110],a:[137.6,3,98],b:[130,3.2,148],m:[127,4.4,165],k:[119,4.4,218],fo:58},
  {f:'cardenas',n:'Colegio Cárdenas',h:8.1,ll:0,c:[250,-605],a:[247.5,3,-571],b:[249,4,-590],m:[232,4,-606],k:[233,5,-618],fo:62},
  {f:'corredor',n:'Carrera 27 con calle 33',h:16.4,ll:0,c:[300,-200],a:[293,2.6,-216],b:[300,3.4,-207],m:[326,5,-192],k:[334,6,-190],fo:60},
  {f:'alkimia',n:'Alkimia Pub Bar',h:18.12,ll:0,c:[252,-640],a:[252.6,2.8,-647],b:[249.8,3.3,-641],m:[262,5,-633],k:[262,5.4,-630],fo:62},
  {f:'atardecer',n:'Centro de Palmira',h:17.5,ll:0,c:[60,20],a:[210,52,70],b:[180,62,50],m:[-40,14,20],k:[-60,14,20],fo:46}
];
const suave=t=>t*t*(3-2*t);
export class Recorrido{
  constructor(g){this.g=g;this.on=false;this.i=0;this.t=0;this.e='ver'}
  // Guarda dónde está el personaje y se va de recorrido
  toma(i=this.i){const g=this.g,J=g.J;if(g.jugado)return;if(!this.on)this.S={x:J.x,y:J.y,z:J.z,h:J.h,hora:g.hora};this.on=true;this.salta(i)}
  // Devuelve al personaje a su sitio, con su hora
  suelta(){if(!this.on)return;const g=this.g,J=g.J,s=this.S;this.on=false;window.fotos?.pon(this.i);Object.assign(J,{x:s.x,y:s.y,z:s.z,h:s.h});g.hora=s.hora;g.lluM=g.llu=g.moj=0;g.tCl=90;g.envT=0;this.limpia()}
  limpia(){const s=this.g.sim;s.V=[];s.P=[];s.listo=false}
  salta(i){const g=this.g,q=TOMAS[this.i=i%TOMAS.length];window.fotos?.pon(this.i);Object.assign(g.J,{x:q.c[0],z:q.c[1],y:alt(...q.c)-60});g.hora=q.h;g.tCl=1e9;g.lluM=g.llu=q.ll;g.moj=q.ll?1:0;g.envT=0;this.limpia();this.e='carga';this.t=0}
  pose(q,t){const s=suave(t)*.35+t*.65,L=(A,B)=>A.map((v,i)=>v+(B[i]-v)*s),p=q.g?q.g(s):L(q.a,q.b);p[1]+=alt(p[0],p[2]);const m=L(q.m,q.k);m[1]+=alt(m[0],m[2]);return [p,m]}
  camara(c,dt){const g=this.g,q=TOMAS[this.i],n=performance.now();this.t+=min(.5,(n-(this.ul||n))/1000);this.ul=n;
    if(this.on){if(this.e==='carga'){if(this.t>1.3&&(g.mun.cerca(g.J.x,g.J.z)&&!g.mun.pend||this.t>22)){this.e='ver';this.t=0;this.f0=3}}
      else{if(this.f0>0&&!--this.f0)window.fotos?.quita();if(this.e==='ver'&&this.t>DU-1.1){this.e='sale';window.fotos?.pon((this.i+1)%TOMAS.length)}if(this.t>DU)this.salta(this.i+1)}}
    const [p,m]=this.pose(q,this.on&&this.e!=='carga'?min(1,max(0,this.t/DU)):0);c.position.set(...p);c.fov=q.fo;c.lookAt(...m);c.updateProjectionMatrix();c.updateMatrixWorld()}
}
