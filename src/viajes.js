// Transporte de pasajeros: taxi, motorratón (solo mujeres, van atrás en la moto) y conductor de aplicación en carro particular.
import * as T from 'three';
import {M,calleEn,enLinea,prepara,adentro,choca,alt} from './datos.js';
import {ropa} from './gente.js';
import {pesos} from './hud.js';
import {MOTOS,PARTI} from './motos.js';
const {hypot,sin,cos,atan2,min,max,round,random:az}=Math,de=l=>l[az()*l.length|0];
const PART=PARTI,MUJ=['mujer','flaca','chica','senora'],TODOS=['mujer','flaca','chica','senora','joven','senor','estud','vecino'];
const NOM=['Marcela','Luz Dary','Yuliana','Paola','Gloria','Daniela','Viviana','Leidy','Carolina','Esperanza','Tatiana','Nancy'],NOH=['Wilson','Jairo','Brayan','Hernando','Camilo','Fabio','Edwin','Óscar'];
const K={taxi:{n:'Turno de taxi',base:5000,km:9,r0:90,r1:250,d0:400,d1:1800,ok:v=>v.tipo==='taxi',deja:'Dejaste el taxi'},
  mraton:{n:'Motorratón',base:3500,km:7,r0:70,r1:230,d0:300,d1:1500,ok:v=>!!MOTOS[v.tipo],deja:'Dejaste la moto'},
  didi:{n:'Conductor DiDi',base:6500,km:9.5,r0:160,r1:520,d0:600,d1:2600,ok:v=>PART.includes(v.tipo),deja:'Dejaste el carro'}};
const HAB={mraton:['¡Con cuidadito, que tengo el pelo recién planchado!','¿Y el casco? Bueno, dele, que voy tarde.','Métase por la ciclorruta… mentira, no se meta.','Yo le tengo más miedo a los huecos que a usted.','Mi mamá cree que ando en bus.','¡Agárrese usted, que yo ya estoy agarrada!'],
  taxi:['Por la treinta y uno no, que eso es un trancón.','¿Usted es de por acá?','Póngale volumen a esa salsa.','Déjeme en la esquina, no más.'],
  didi:['Hola, ¿me regala un poquito de aire?','Me siento adelante, por si acaso.','¿Lleva mucho trabajando con la aplicación?','¿Será que me presta el cargador?','Ponga la ruta que dice el mapa, por favor.']};
export const servicio=v=>!v||v.roto?null:v.tipo==='carroza'?'carroza':v.tipo==='policia'?'poli':v.tipo==='taxi'?'taxi':MOTOS[v.tipo]?'mraton':PART.includes(v.tipo)&&!v.banda?'didi':null;
export const NOMBRE=k=>K[k].n;
export function viajes(m,k){const g=m.g,J=g.J,s=g.sim;if(m.act){if(K[m.act.d.id])m.fin(true);return}const c=K[k];if(!J.veh||!c.ok(J.veh))return;
  const a=m.act={d:{id:k,turno:1,n:c.n},pago:0,t:1e9,n:0,pas:null};const v0=J.veh;let f=0,per=null,yo=null,T_=0,ofe=null,cal=5,dan=0,hab=0,fue=0;
  const quita=()=>{if(!per)return;per.clie=0;per.mis=0;if(per.est===5){per.est=0;per.pose=0}per=null};
  a.limpia=()=>{quita();baja(1);g.opcion=null};
  g.hud.aviso(c.n,(g.tactil?'Turno':'T')+' para terminar',3.5,'oro');g.son.telefono?.();
  const sitio=(r0,r1)=>{for(let i=0;i<30;i++){const n=az()*6.28,d=r0+az()*(r1-r0),q=calleEn(J.x+sin(n)*d,J.z+cos(n)*d,5,58);if(q&&!q.e.tierra&&hypot(q.x-J.x,q.z-J.z)>r0*.6)return q}return calleEn(J.x,J.z,5,1500)};
  // Espera en el andén, al lado de la vía
  const planta=q=>{const e=enLinea(q.e,q.s,{}),w=q.e.w/2+1.1;let P=null;for(const l of [1,-1,1.4,-1.4]){const x=q.x-e.dz*w*l,z=q.z+e.dx*w*l;prepara(x,z,15);if(!adentro(x,z)&&!choca(x,z,.4,alt(x,z)+.6)){P=[x,z];break}}P??=[q.x-e.dz*w,q.z+e.dx*w];const tp=de(k==='mraton'?MUJ:TODOS),muj=MUJ.includes(tp);yo={...ropa(tp)};a.nom=ofe?.nom??de(muj?NOM:NOH);per=g.com.crea(...P,{...yo,est:5,clie:3,mis:1,pose:0,v:0,h:atan2(q.x-P[0],q.z-P[1])});m.meta({x:q.x,z:q.z,n:a.nom});a.obj='Recoge a '+a.nom};
  const lugar=()=>{const L=M.lugares.filter(l=>{if(l.nx===null||l.c==='·')return false;const d=hypot(l.x-J.x,l.z-J.z);return d>c.d0&&d<c.d1});return de(L)};
  const busca=()=>{f=0;ofe=null;a.res=undefined;if(k==='didi'){a.p=null;g.ponRuta();a.obj=`Conectado · calificación ${cal.toFixed(1)}`;T_=2.5+az()*4}else planta(sitio(c.r0,c.r1))};
  const solicita=()=>{const q=sitio(c.r0,c.r1),l=lugar();if(!l)return T_=2;const muj=az()<.55,di=hypot(l.x-q.x,l.z-q.z),v=round((c.base+di*c.km)/100)*100;ofe={q,l,di,v,nom:de(muj?NOM:NOH),muj};f=3;T_=14;g.son.telefono?.();a.obj='Nueva solicitud';
    g.opcion={t:`${ofe.nom} · ${(hypot(q.x-J.x,q.z-J.z)/1000).toFixed(1)} km para recoger · ${pesos(v)}      ${g.tactil?'Acción':'E'}  Aceptar    ${g.tactil?'Arma':'Q'}  Rechazar`,E:()=>{g.opcion=null;const o=ofe;f=0;a.v=o;planta2(o)},Q:()=>{g.opcion=null;cal=max(1,cal-.05);g.hud.nota('Solicitud rechazada');busca()}}};
  const planta2=o=>{const t=TODOS;planta(o.q);const tp=de(t.filter(x=>MUJ.includes(x)===o.muj)),r=ropa(tp);yo=r;Object.assign(per,r);a.nom=o.nom;a.p.n=o.nom;a.obj='Recoge a '+o.nom};
  const sube=()=>{const l=a.v?.l??lugar();if(!l)return busca();f=1;s.P=s.P.filter(p=>p!==per);per=null;a.pas={...yo,f:0,v:0,pq:0};const q=calleEn(l.x+l.nx*4,l.z+l.nz*4,5,1500);a.di=hypot(q.x-J.x,q.z-J.z);a.res=a.di/(k==='mraton'?8:7)+25;m.meta({x:q.x,z:q.z,n:l.n});a.obj=`Lleva a ${a.nom} a ${l.n}`;g.son.puerta?.(k==='mraton');g.hud.dice(a.nom,k==='mraton'?`A ${l.n}, y no corra tanto.`:`A ${l.n}, por favor.`,4.5);dan=J.veh.dano;hab=14+az()*10;fue=0};
  // El pasajero queda de pie junto al vehículo y sigue su camino
  const baja=co=>{if(!a.pas)return;const v=J.veh,x=v?v.x+cos(v.h)*1.5:J.x+1.2,z=v?v.z-sin(v.h)*1.5:J.z,p=g.com.crea(x,z,{...yo,est:0,v:1.2,pose:0,h:J.h||0});a.pas=null;if(co===2){s.tumba(p,2.5*sin(J.h||0),2.4,2.5*cos(J.h||0),0);g.son.quejido?.(1.1)}else p.a=M.aceras.find(q=>hypot(q.p[0]-x,q.p[1]-z)<90&&q.L>6)||p.a;return p};
  busca();
  a.paso=dt=>{const v=J.veh;
    // bajarse del vehículo o destruirlo termina el turno de una vez
    if(v!==v0||v0.roto||v0.dano>=100){const roto=v0.roto||v0.dano>=100;if(f===1){baja(J.cai||roto?2:1);g.hud.dice(a.nom,J.cai||roto?'¡Ay! ¡Con usted no me vuelvo a montar!':'¿Y me va a dejar aquí botada?'.replace('botada',MUJ.includes(yo.tp)?'botada':'botado'),4)}m.fin(true);g.hud.sub(roto?'Se dañó el vehículo: terminó el turno.':J.cai?'Te caíste: terminó el turno.':'Te bajaste: terminó el turno.',4);return}
    if(k==='didi'&&f===0&&!per){if((T_-=dt)<=0)solicita();return}
    if(f===3){if((T_-=dt)<=0){g.opcion=null;g.hud.nota('Se venció la solicitud');busca()}return}
    const D=a.p?hypot(J.x-a.p.x,J.z-a.p.z):1e9;
    if(f===0){if(per&&(per.est!==5||per.muerto)){per.clie=0;per.mis=0;per=null;g.hud.sub('La persona salió corriendo.',3);busca();return}if(per&&D<16){const h=atan2(v.x-per.x,v.z-per.z);per.h+=atan2(sin(h-per.h),cos(h-per.h))*min(1,dt*4);per.pose=7}if(D<8&&g.vel()<2)sube();return}
    a.res-=dt;const V=Math.abs(v.vf||0);if(v.dano-dan>6){dan=v.dano;cal=max(1,cal-.3);g.hud.dice(a.nom,de(['¡Cuidado, que me mata!','¡Oiga, mire por dónde va!','¡Virgen del Palmar!']),3)}
    if((hab-=dt)<=0){hab=22+az()*16;if(V>24)g.hud.dice(a.nom,k==='mraton'?'¡Más despacio, que me tumba!':'No hay afán, ¿sí?',3);else g.hud.dice(a.nom,de(HAB[k]),3.5)}
    if(D<8&&g.vel()<2){const pr=k==='didi'?a.v.v*.9:c.base+a.di*c.km,ex=max(0,a.res)*(k==='mraton'?110:160)*(k==='didi'?cal/5:1)*(g.vida.pro.son>g.vida.reloj?1.15:1),p=round((pr+ex)/100)*100;a.pago+=p;a.n++;if(k==='didi'){cal=min(5,cal+(a.res>0?.15:-.2));cal=max(1,cal)}baja(1);g.hud.aviso('Carrera '+a.n,'+ '+pesos(p)+(k==='didi'?' · '+cal.toFixed(1)+' ★':''),2.5,'oro');g.son.moneda();a.v=null;busca()}}}
const q_=new T.Quaternion(),e_=new T.Euler(0,0,0,'YXZ'),v_=new T.Vector3();
// La pasajera de la moto va sentada detrás del conductor
export function dibujaPasajera(g){const a=g.mis.act,v=g.J.veh;if(!a?.pas||!MOTOS[v?.tipo])return;q_.setFromEuler(e_.set(v.cab||0,v.h,v.ala||0));v_.set(0,.05,-.66).applyQuaternion(q_);const p=a.pas;p.x=v.x+v_.x;p.y=v.y+v_.y;p.z=v.z+v_.z;p.h=v.h;p.cab=v.cab;p.ala=v.ala;p.giro=0;p.pose=1;g.mul.pon(p)}
