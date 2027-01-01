// Recorrido del menú: tomas en movimiento por la ciudad, cada una con su hora y su clima.
// Entre una y otra se funde una foto del juego en ese mismo encuadre, que tapa la carga del sitio nuevo.
import {alt} from './datos.js';
const {sin,cos,min,max}=Math,DU=15;
// f: foto · n: lugar · h: hora · ll: lluvia · c: centro de la carga · a,b: cámara al empezar y al terminar · m,k: hacia dónde mira · fo: campo de visión
export const TOMAS=[
  {f:'bolivar',n:'Parque Bolívar y la Catedral',h:9.2,ll:0,c:[4,10],a:[-41,4.4,-45],b:[-43.5,3.7,-33],m:[-26,11,38],k:[-29,12,40],fo:60},
  {f:'llanogrande',n:'Centro comercial Llanogrande',h:10.2,ll:0,c:[-1845,-70],a:[-1968,52,34],b:[-1936,46,38],m:[-1858,0,-72],k:[-1850,0,-76],fo:56},
  {f:'carmen',n:'Iglesia del Carmen',h:7.6,ll:0,c:[240,-15],a:[279,4.4,-28.5],b:[268,3.8,-28.5],m:[222,13,-26],k:[216,15,-25],fo:66},
  {f:'unicentro',n:'Unicentro, carrera 39',h:8.7,ll:0,c:[-1090,-1430],a:[-1086,4.2,-1463],b:[-1083.5,3.4,-1453],m:[-1103,5.5,-1428],k:[-1104,6,-1428],fo:64},
  {f:'trinidad',n:'La Trinidad y la Casa de la Cultura',h:10.4,ll:0,c:[548,126],a:[518.6,4.6,106.6],b:[524,3.8,112],m:[546,11,146],k:[549,12,146],fo:66},
  {f:'bosque',n:'Bosque Municipal',h:9.3,ll:0,c:[1468,125],a:[1460.8,3.7,132.4],b:[1465.5,3.1,130.9],m:[1467,3.6,117],k:[1471,3.6,117],fo:66},
  {f:'veintiocho',n:'Carrera 28',h:17.2,ll:.9,c:[136,110],a:[137.6,3,92],b:[130,3.2,128],m:[127,4.4,165],k:[119,4.4,218],fo:60},
  {f:'hospital',n:'Hospital Raúl Orejuela Bueno',h:8.3,ll:0,c:[212,-950],a:[213.4,4.3,-915],b:[211,3.7,-931],m:[199,8,-962],k:[197,9,-966],fo:64},
  {f:'cardenas',n:'Colegio Cárdenas',h:8.1,ll:0,c:[244,-605],a:[247.5,3,-571],b:[249,4,-590],m:[232,4,-606],k:[233,5,-618],fo:62},
  {f:'alkimia',n:'Alkimia Pub Bar',h:18.02,ll:0,c:[252,-640],a:[252.6,2.8,-647],b:[249.8,3.3,-641],m:[262,5,-633],k:[262,5.4,-630],fo:62},
  {f:'atardecer',n:'Centro de Palmira',h:17,ll:0,c:[40,40],a:[62,4.8,49.6],b:[51,4,47.4],m:[-18,12,42],k:[-24,12,42],fo:60}
];
const suave=t=>t*t*(3-2*t);
export class Recorrido{
  constructor(g){this.g=g;this.on=false;this.i=0;this.t=0;this.e='ver'}
  // Guarda dónde está el personaje y se va de recorrido
  toma(i=this.i){const g=this.g,J=g.J;if(g.jugado)return;if(!this.on)this.S={x:J.x,y:J.y,z:J.z,h:J.h,hora:g.hora};this.on=true;this.salta(i)}
  // Devuelve al personaje a su sitio, con su hora
  suelta(){if(!this.on)return;const g=this.g,J=g.J,s=this.S;this.on=false;window.fotos?.pon(this.i);Object.assign(J,{x:s.x,y:s.y,z:s.z,h:s.h});g.hora=s.hora;g.lluM=g.llu=g.moj=0;g.tCl=90;g.envT=0;this.limpia()}
  limpia(){const s=this.g.sim;s.V=[];s.P=[];s.listo=false}
  salta(i){const g=this.g,q=TOMAS[this.i=i%TOMAS.length];window.fotos?.pon(this.i);Object.assign(g.J,{x:q.c[0],z:q.c[1],y:alt(...q.c)-60});g.hora=q.h;g.tCl=1e9;g.lluM=g.llu=q.ll;g.moj=q.ll?1:0;g.envT=0;this.limpia();this.e='carga';this.t=0;this.pob=0;this.tp=0}
  // Llena el encuadre de vida: carros rodando por las vías que se ven y gente caminando por sus andenes
  puebla(q){const s=this.g.sim,[p,m]=this.pose(q,.3),h=Math.atan2(m[0]-p[0],m[2]-p[2]),me=q.fo*.0085,pt=()=>{const a=h+(Math.random()-.5)*2*me,d=12+Math.random()*75;return [p[0]+sin(a)*d,p[2]+cos(a)*d]},cerca=(l,r)=>l.filter(o=>this.ve(q,o.x,o.z,.3,r)).length;
    for(let i=0;i<14&&cerca(s.V.filter(v=>v.est==='trafico'),90)<9;i++)s.brota(p[0],p[2],true,0,pt);
    for(let i=0;i<60&&cerca(s.P,55)<(q.gen||20);i++){const [x,z]=pt(),g=s.ponP(x,z,9);if(g&&Math.hypot(g.x-p[0],g.z-p[2])<4.5)s.P.pop()}}
  ve(q,x,z,t,r){const [p,m]=this.pose(q,t),X=x-p[0],Z=z-p[2],d=Math.hypot(X,Z);if(d>r||d<1)return false;let a=Math.atan2(X,Z)-Math.atan2(m[0]-p[0],m[2]-p[2]);a=Math.atan2(sin(a),cos(a));return Math.abs(a)<q.fo*.0155}
  // Mientras dura la toma siguen entrando vehículos por los lados, nunca aparecen a la vista
  entra(q){const s=this.g.sim,t=min(1,this.t/DU),[p,m]=this.pose(q,t),c=[(p[0]+m[0])/2,(p[2]+m[2])/2];let v=null;const n=s.V.length;s.brota(c[0],c[1],true,0,()=>{for(let i=0;i<12;i++){const a=Math.random()*6.283,d=25+Math.random()*50,x=c[0]+cos(a)*d,z=c[1]+sin(a)*d;if(!this.ve(q,x,z,t,130))return [x,z]}return [1e7,1e7]});
    if(s.V.length>n){v=s.V.at(-1);if(this.ve(q,v.x,v.z,t,130)){s.V.pop();return}if(!v.e.o&&sin(v.h)*(c[0]-v.x)+cos(v.h)*(c[1]-v.z)<0){v.sen=-v.sen;v.s=v.e.L-v.s;const o=s.punto(v,v.s,{});v.x=o.x;v.z=o.z;v.h=Math.atan2(o.dx,o.dz)}}}
  pose(q,t){const s=suave(t)*.35+t*.65,L=(A,B)=>A.map((v,i)=>v+(B[i]-v)*s),p=q.g?q.g(s):L(q.a,q.b);p[1]+=alt(p[0],p[2]);const m=L(q.m,q.k);m[1]+=alt(m[0],m[2]);return [p,m]}
  camara(c,dt){const g=this.g,q=TOMAS[this.i],n=performance.now();this.t+=min(.5,(n-(this.ul||n))/1000);this.ul=n;
    if(this.on){if(this.e==='carga'){if(this.t>1.3&&(g.mun.cerca(g.J.x,g.J.z)&&!g.mun.pend||this.t>22)){this.e='ver';this.t=0;this.f0=3;if(!this.pob){this.pob=1;this.puebla(q)}}}
      else{if((this.tp+=dt||0)>1.1){this.tp=0;this.entra(q)}if(this.f0>0&&!--this.f0)window.fotos?.quita();if(this.e==='ver'&&this.t>DU-1.1){this.e='sale';window.fotos?.pon((this.i+1)%TOMAS.length)}if(this.t>DU)this.salta(this.i+1)}}
    const [p,m]=this.pose(q,this.on&&this.e!=='carga'?min(1,max(0,this.t/DU)):0);c.position.set(...p);c.fov=q.fo;c.lookAt(...m);c.updateProjectionMatrix();c.updateMatrixWorld()}
}
