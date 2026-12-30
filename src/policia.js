// Turno de policía: se activa con T en una patrulla. La central va pasando casos, cada vez más bravos.
import {M,calleEn,barrioDe} from './datos.js';
import {pasos} from './capitulos.js';
import {ropa} from './gente.js';
import {TIPOS} from './vehiculos.js';
import {pesos} from './hud.js';
const {hypot,sin,cos,min,max,round,random:az}=Math,de=l=>l[az()*l.length|0];
const RAN=[[0,'Patrullero'],[5,'Subintendente'],[15,'Intendente'],[30,'Subcomisario'],[50,'Comisario']];
export const rango=n=>RAN.filter(r=>n>=r[0]).at(-1)[1];
const PAGO={carro:22000,moto:26000,pie:15000,banda:42000};
const RAD={carro:b=>`Atención, unidad: carro hurtado saliendo de ${b}. Proceda.`,moto:b=>`Dos raponazos en ${b}. El sujeto va en moto. Proceda.`,pie:b=>`Hurto a persona en ${b}. El sujeto huye a pie.`,banda:b=>`Hombres armados en ${b}. Se escuchan disparos. Tenga cuidado.`};
export function turnoPolicia(m){const g=m.g,J=g.J,s=g.sim,c=g.com;if(m.act){if(m.act.d.id==='poli')m.fin(true);return}const v0=J.veh;if(v0?.tipo!=='policia')return;
  const P=g.vida.pro,a=m.act={d:{id:'poli',turno:1,n:'Turno de policía'},pago:0,t:1e9,n:0,libre:1,sirena:0};let f=0,T_=2,k='',cs=null,per=null,tq=0,fa=0,ci=0,fue=0,ul='';
  J.est=0;J.calor=0;v0.fijo=1;s.V=s.V.filter(v=>v===v0||v.est!=='policia');s.P=s.P.filter(p=>p.bando!=='poli');P.pol??=0;
  g.hud.aviso('Turno de policía',`${rango(P.pol)} · ${g.tactil?'Turno':'T'} para terminar`,3.8,'oro');g.son.telefono?.();a.obj='Patrulla mientras llama la central';
  const lib=()=>{cs?.fin?.();cs=null;if(per){per.mis=0;per=null}a.p=null;a.sirena=0;v0.sir=0;g.ponRuta()};
  a.limpia=()=>{lib();v0.fijo=0;g.dif=1};
  // civiles heridos de muerte por el uniformado
  a.civil=()=>{if(++ci>=2){m.fin(true);J.calor=2.2;J.est=2;g.hud.sub('Asuntos internos: mataste a dos civiles. Ahora te buscan a ti.',5)}else g.hud.dice('Central','¡Cuidado con la gente! A la próxima queda suspendido.',4)};
  const cerca=(r0,r1)=>{for(let i=0;i<40;i++){const n=az()*6.283,d=r0+az()*(r1-r0),q=calleEn(J.x+sin(n)*d,J.z+cos(n)*d,5,60);if(q&&!q.e.tierra&&q.e.L>12&&hypot(q.x-J.x,q.z-J.z)>r0*.6)return q}return calleEn(J.x,J.z,5,1500)};
  const lejos=()=>{const L=M.barrios.filter(b=>{const d=hypot(b.x-J.x,b.z-J.z);return d>500&&d<2200});return [0,1,2].map(()=>{const b=de(L.length>3?L:M.barrios);return [b.x,b.z]})};
  const caso=()=>{const n=a.n,op=['carro','pie','moto'];if(n>=2)op.push('banda');do k=n===0?'carro':de(op);while(k===ul&&op.length>1&&n);ul=k;const q=cerca(k==='banda'?160:60,k==='banda'?420:150),b=barrioDe(q.x,q.z)?.n||barrioDe(q.x,q.z)||'el centro',X=pasos(m);per=null;tq=0;f=1;a.sirena=1;v0.sir=1;g.son.telefono?.();g.hud.dice('Central',RAD[k](typeof b==='string'?b:'el centro'),5);
    if(k==='pie'){const e=q.e,x=q.x,z=q.z;per=c.crea(x,z,{...ropa('gorra'),est:1,t:999,mis:1,sal:60,id:.9});m.meta({x,z,n:'Sospechoso'});a.obj='Alcanza al ladrón y párate al lado'}
    else if(k==='banda'){const N=min(6,3+(n/4|0));cs=X.pelea([q.x,q.z],'los hombres armados',N,{arm:['pistola','machete','pistola',n>6?'sub':'pistola'],obj:'Controla a los armados',nom:'Armados',tapas:3});cs.ini();a.libre=1}
    else{const mo=k==='moto',ti=mo?'moto':de(['sedan','chispa','camioneta','suv'].filter(t=>TIPOS[t]));cs=X.persigue(ti,[[q.x,q.z],...lejos()],{n:mo?'Raponero':'Carro hurtado',vm:min(21,14.5+n*.45),fir:mo?min(4,2+(n/4|0)):3,av:8,obj:mo?'Ciérrale el paso':'Embístelo hasta que pare'});cs.ini()}};
  const listo=t=>{const p=round(PAGO[k]*(1+min(1.6,a.n*.12))/500)*500,r0=rango(P.pol);a.pago+=p;a.n++;P.pol++;lib();f=0;T_=3.5+az()*4;a.obj=`Casos resueltos: ${a.n} · ${pesos(a.pago)}`;g.son.moneda();const r1=rango(P.pol);if(r1!==r0){a.pago+=60000;g.hud.aviso('Ascenso: '+r1,'+ '+pesos(p+60000),4,'oro')}else g.hud.aviso(t,'+ '+pesos(p),2.6,'oro');g.guarda()};
  const pierde=t=>{lib();f=0;T_=5;fa++;g.hud.sub(t+(fa<3?` (${fa}/3)`:''),4);a.obj='Patrulla mientras llama la central';if(fa>=3){m.fin(true);g.hud.sub('Se te escaparon tres. La central te mandó a descansar.',4)}};
  a.paso=dt=>{const v=J.veh,D0=hypot(v0.x-J.x,v0.z-J.z);
    if(v0.roto||v0.dano>=100||!s.V.includes(v0)){m.fin(true);g.hud.sub('Destruyeron la patrulla: terminó el turno.',4);return}
    // solo en una balacera se puede bajar, y sin alejarse
    if(v!==v0&&!(k==='banda'&&f===1&&!v&&D0<90)){if(f===0&&fue&&!v&&D0<60){a.obj='Vuelve a la patrulla';if((T_-=dt)<-20){m.fin(true);g.hud.sub('Dejaste la patrulla: terminó el turno.',4)}return}m.fin(true);g.hud.sub('Te bajaste de la patrulla: terminó el turno.',4);return}
    if(v===v0)fue=0;else fue=1;v0.sir=a.sirena;
    if(f===0){if((T_-=dt)<=0)caso();return}
    if(f===1&&cs){const r=cs.paso(dt,a);if(typeof r==='string')return pierde(r==='Se escapó'?'Se te escapó':'El sospechoso se perdió');if(r!==true)return;if(k==='banda')return listo('Zona controlada');per=cs.p;cs.p=null;if(!per||!s.P.includes(per))return listo('Vehículo recuperado');per.mis=1;f=2}
    if(f===1&&k==='pie'){const D=hypot(per.x-J.x,per.z-J.z);a.p.x=per.x;a.p.z=per.z;if((tq-=dt)<0){tq=2;g.ponRuta(per.x,per.z)}if(!s.P.includes(per)||D>260)return pierde('Se te escapó');if(per.muerto){per=null;return pierde('El sospechoso murió')}if(per.est===1)per.t=99;if(per.est===0){per.est=1;per.t=99}if(per.est===2||D<7.5){f=2;g.hud.dice('Andrés','¡Quieto! ¡Policía! ¡Las manos donde las vea!',3)}return}
    // se entrega: hay que parar al lado y subirlo
    if(f===2){if(per.muerto||!s.P.includes(per))return per.muerto?pierde('El sospechoso murió'):listo('Vehículo recuperado');if(per.est!==2&&!per.quieto){per.est=3;per.quieto=1;per.bando=undefined;per.arm=undefined;per.v=0}
      const D=hypot(per.x-J.x,per.z-J.z);a.p={x:per.x,z:per.z,n:'Detenido'};a.obj='Para la patrulla al lado y súbelo';if(D<7&&g.vel()<1.6){if((a.ar=(a.ar||0)+dt)>1.3){a.ar=0;s.P=s.P.filter(p=>p!==per);per=null;g.son.puerta?.();g.hud.dice('Sospechoso',de(['Yo no hice nada, mi agente.','¡Eso no es mío!','Hablemos, que hablando se arregla.','Llámeme al abogado.']),3);listo('Capturado')}}else a.ar=0}}}
