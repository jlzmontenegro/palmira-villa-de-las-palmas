// Vida de la ciudad: compras, taller, droguería, casa y sucesos de la calle.
import {M,alt,calleEn,enLinea,acera,INT} from './datos.js';
import {ARMAS} from './combate.js';
import {TIPOS} from './vehiculos.js';
import {ropa} from './gente.js';
import {pesos} from './hud.js';
import {icDe} from './iconos.js';
import {sitiosNuevos} from './ciudad.js';
import {sitiosCampus} from './campus.js';
const {hypot,sin,cos,atan2,random:az}=Math;
export class Vida{
  constructor(g){this.g=g;this.t=70;this.s=null;this.def=[
    {id:'armas',sala:'armas',n:'El Cerrajero',a:'Entrar',p:[250,345],l:'A',req:'vac'},
    {id:'taller',n:'Taller de Chucho',a:'Reparar y pintar',p:[-470,340],l:'⚒',carro:1},
    {id:'droga',n:'Droguería del Parque',a:'Curarse',p:[-95,-15],l:'✚'},{id:'droga',n:'Droguería La Trinidad',a:'Curarse',p:[620,40],l:'✚'},{id:'droga',n:'Droguería del Llano',a:'Curarse',p:[-1640,60],l:'✚'},
    {id:'hosp',sala:'hosp',n:'Hospital Raúl Orejuela Bueno',a:'Entrar',p:[206,-973],l:'H'},
    // Casas: ahí se guarda la partida. Negocios: producen por cada hora de juego. Nombres ficticios
    {id:'casa',cl:'abuela',n:'Casa de la abuela',p:[470,190],l:'⌂',pr:0,veh:'moto',sala:'casa'},
    {id:'casa',cl:'apto',n:'Apartamento del Centro',p:[90,-70],l:'⌂',pr:1200000,veh:'sedan',sala:'casa'},
    {id:'casa',cl:'norte',n:'Casa del Norte',p:[-1020,-1180],l:'⌂',pr:3500000,veh:'suv',sala:'casa'},
    {id:'casa',cl:'finca',n:'Finca de Llanogrande',p:[-1700,130],l:'⌂',pr:7000000,veh:'deportivo',sala:'casa'},
    {id:'neg',cl:'puesto',n:'Puesto de frutas',p:[395,250],l:'$',pr:400000},
    {id:'neg',cl:'pan',n:'Panadería La Espiga',p:[-150,60],l:'$',pr:900000},
    {id:'neg',cl:'lava',n:'Lavadero El Brillo',p:[640,-160],l:'$',pr:2200000},
    {id:'neg',cl:'salsa',n:'Salsoteca La Clave',p:[-330,-300],l:'$',pr:3800000},
    {id:'neg',cl:'buses',n:'Parqueadero La Terminal',p:[40,-1010],l:'$',pr:5000000},
    {id:'neg',cl:'trap',n:'Trapiche El Guarapo',p:[1240,120],l:'$',pr:7500000},
    // Lugares públicos y locales a los que se entra. Los nombres de bancos y locales son ficticios
    ...[['catedral','✝','Catedral del Palmar',[-42,40]],['alcaldia','C','Alcaldía de Palmira',[8,47]],['teatro','T','Teatro Municipal',[107,14]],['estadio','E','Estadio',[-668,118]],
      ['banco','B','Banco de la Villa',[61,-65]],['banco','B','Banco Palmares',[367,101]],['banco','B','Banco del Azúcar',[285,-729]],
      ['mini','M','Minimarket Don Chepe',[267,-127]],['mini','M','Minimarket La Rebaja del Barrio',[356,370]],['mini','M','Minimarket El Vecino',[-587,-211]],['mini','M','Minimarket Doña Fanny',[309,-876]],['mini','M','Minimarket La Esquina',[983,231]],['mini','M','Minimarket El Paisa',[-616,-1209]],['mini','M','Minimarket Santa Ana',[-1463,-619]],['mini','M','Minimarket Oriente',[1875,160]],
      ['pelu','✂','Barbería El Duro',[158,1]],['pelu','✂','Peluquería Yamileth',[-117,-84]],['pelu','✂','Barbería La Navaja',[474,-101]],['pelu','✂','Peluquería Estilo Norte',[181,-492]],
      ['ropa','R','Almacén La Moda',[236,26]],['ropa','R','Variedades Jenny',[344,34]],['ropa','R','Boutique La 30',[212,-316]],['ropa','Z','Calzado Rumbero',[108,64],1],['ropa','Z','Calzado El Trote',[431,4],1]].map(([sala,l,n,p,zap])=>({id:'sala',sala,l,n,p,zap,a:'Entrar',lado:1})),...sitiosNuevos(),...sitiosCampus()];
    this.pro=g.pa.pro||{abuela:{}};this.reloj=g.pa.reloj||0;for(const d of this.def)if(d.id==='neg')d.ren=Math.round(d.pr*.035/1000)*1000;
    for(const d of this.def){const q=calleEn(...d.p,4,1500),o=enLinea(q.e,q.s,{}),k=-(q.e.w/2+(d.carro?-1.4:1.1));let ac=acera(q,o,k);if(d.lado){const b=acera(q,o,-k),e=a=>hypot(a.x-d.p[0],a.z-d.p[1]);if(e(b)<e(ac))ac=b}d.x=ac.x;d.z=ac.z}}
  disp(){return this.def.filter(d=>!d.req||this.g.mis.tiene(d.req))}
  // Dinero acumulado en un negocio propio (hasta doce horas de juego)
  caja(d){const q=this.pro[d.cl];return q?Math.floor(d.ren*(this.pro.perm?1.1:1)*Math.min(12,this.reloj-(q.t||0))/1000)*1000:0}
  de(d){return !!this.pro[d.cl]}
  marcas(){const r=this.g.mis.act?[]:this.disp().map(d=>({x:d.x,z:d.z,ic:icDe(d),pri:d.pri||(d.cl&&this.de(d)?5:d.cl?1:2),n:d.n+(d.cl&&!this.de(d)?' · '+pesos(d.pr):d.id==='neg'?' · hay '+pesos(this.caja(d)):''),col:d.cl?this.de(d)?'#8fbf7d':'#85888a':'#d9d6cc',sv:1}));if(!this.g.mis.act&&this.tri&&hypot(this.tri.x-this.g.J.x,this.tri.z-this.g.J.z)<900)r.push({x:this.tri.x,z:this.tri.z,ic:'triciclo',n:'Triciclo de mazamorra',col:'#b9c4bb',sv:1});if(!this.g.mis.act)for(const c of this.g.car?.L||[]){const q=c.v||c.p;if(hypot(q.x-this.g.J.x,q.z-this.g.J.z)<900)r.push({x:q.x,z:q.z,ic:'carroza',n:'Carroza del parque',col:'#b9c4bb',sv:1})}if(this.s?.m)r.push({x:this.s.m.x,z:this.s.m.z,ic:'alerta',pri:8,n:this.s.n,col:'#d4705f'});return r}
  usa(d){const g=this.g,J=g.J,no=t=>g.hud.sub(t,3);if(d.f)return d.f();if(d.sala&&!d.cura&&!(d.cl&&!this.de(d))){if(J.est)return no('Con la policía detrás no te dejan entrar.');if(g.mis.act&&g.mis.act.sala!==d.n)return;return g.ints.entra(d)}
    if(d.id==='hosp'){if(J.est)return no('No te atienden con la policía detrás.');if(J.salud>=99)return no('El médico: «Usted está bien. Siguiente.»');const p=Math.round((100-J.salud)*600/1000)*1000+10000;if(J.dinero<p)return no('La atención cuesta '+pesos(p)+' y no te alcanza.');J.dinero-=p;J.salud=100;g.hora=(g.hora+1)%24;g.envT=0;g.fundido();g.guarda();return no('Te atendieron en urgencias. Pagaste '+pesos(p)+'.')}
    if(d.id==='droga'){if(J.salud>=99)return no('Estás bien de salud.');if(J.dinero<15000)return no('No te alcanza: vale $ 15.000.');J.dinero-=15000;J.salud=100;g.son.moneda();g.hud.nota('Salud completa');return g.guarda()}
    if(d.cl&&!this.de(d))return g.abreTienda({n:d.n,t:d.id==='neg'?`Produce ${pesos(d.ren)} por hora de juego y guarda hasta doce horas. Pasa por el frente y la plata es tuya.`:'Sirve para guardar la partida, dormir y sacar un vehículo del garaje.',l:[{n:'Comprar',d:J.dinero<d.pr?'Te faltan '+pesos(d.pr-J.dinero):'Tienes '+pesos(J.dinero),p:d.pr,no:J.dinero<d.pr}],elige:i=>{if(i||J.dinero<d.pr)return;J.dinero-=d.pr;this.pro[d.cl]={t:this.reloj};g.son.bien();g.guarda();g.abreTienda();g.hud.aviso(d.n,'Ahora es tuyo',3.5,'oro')}});
    if(d.id==='neg')return no(`${d.n} es tuyo. Produce ${pesos(d.ren)} por hora de juego.`);
    if(d.id==='taller'){const v=J.veh;if(!v)return no('Trae un vehículo.');if(J.est&&!J.huye&&g.dP<45)return no('Te están viendo. Piérdelos primero.');const p=g.mis.hechas.has('tal')?30000:60000;if(J.dinero<p)return no('No te alcanza: vale '+pesos(p)+'.');J.dinero-=p;v.dano=0;v.col=[[.55,.02,.02],[.02,.10,.32],[.62,.61,.58],[.03,.03,.035],[.03,.22,.12],[.70,.42,.02],[.28,.29,.31]][az()*7|0];J.est=0;J.calor=0;g.fundido();g.son.recarga(1.6);g.guarda();return no('Quedó como nuevo. Ya nadie busca este carro.')}
    this.armas()}
  garaje(d){const g=this.g,P=this.pro,en=k=>(P.patio||[]).some(k),L=[];if(d.veh)L.push({m:{tipo:d.veh,casa:d.cl},pa:en(q=>q.casa===d.cl)});(P.veh||[]).forEach((q,i)=>L.push({m:{...q,gar:i},pa:en(k=>k.gar===i)}));const saca=m=>{const v=this.saca(m,d);g.hud.sub('Tu '+TIPOS[m.tipo].n+' está en la calle, frente a la casa.',4);return v};if(L.length===1&&!L[0].pa)return saca(L[0].m);
    g.abreTienda({n:'Garaje',t:'¿Cuál sacas?',l:L.map(q=>({n:TIPOS[q.m.tipo].n,d:q.pa?'Está en los patios de tránsito':TIPOS[q.m.tipo].moto?'Moto':'Carro',p:0,ya:q.pa?'Retenido':'Sacar',no:q.pa})),elige:i=>{const q=L[i];if(!q||q.pa)return;g.abreTienda();saca(q.m)}})}
  saca(m,d){const g=this.g,J=g.J;g.sim.V=g.sim.V.filter(v=>!v.garaje||v===J.veh);const v=g.mis.presta(m.tipo,(d||J).x,(d||J).z,5);if(m.col)v.col=m.col;v.garaje=1;v.fijo=1;v.gar=m.gar;v.casa=m.casa;if(m.gar!=null)v.soat=1;return v}
  armas(){const g=this.g,J=g.J,h={has:i=>g.mis.tiene(i)},abre=()=>{const L=[];const pon=(n,d,p,f,no,ya)=>L.push({n,d,p,f,no:no||J.dinero<p,ya});
      pon('Chaleco antibalas','Absorbe la mayor parte de cada tiro',120000,()=>{J.cha=100},J.cha>=100,J.cha>=100?'Puesto':'');
      if(J.dec){const n=Object.keys(J.dec).map(i=>ARMAS[i].n).join(', ');pon('Recuperar lo incautado',n,150000,()=>{for(const i in J.dec)if(J.inv[i])J.inv[i].r+=J.dec[i].r+J.dec[i].c;else J.inv[i]=J.dec[i];J.dec=null})}
      for(const [id,r] of [['machete'],['pistola'],['sub','seg'],['escopeta','bod'],['fusil','esc'],['granada','bod'],...['cauchera','hechiza','volador'].filter(i=>g.com.tiene(i)).map(i=>[i])]){const a=ARMAS[id],t=g.com.tiene(id);if(r&&!h.has(r)){L.push({n:a.n,d:'Más adelante en la historia',p:0,no:1,ya:'Cerrado'});continue}if(a.cu)pon(a.n,'Para pelear de cerca',a.pr,()=>g.com.da(id),t,t?'Ya lo tienes':'');else if(a.tira)pon(a.n,t?`Llevas ${J.inv[id].c+J.inv[id].r}`:'Explota a los dos segundos',a.pr,()=>g.com.da(id,1));else if(t)pon('Munición · '+a.n,`${a.carg*2} tiros · tienes ${J.inv[id].c+J.inv[id].r}`,a.mun,()=>g.com.da(id,a.carg*2));else pon(a.n,a.una?'También se usa desde el carro':'Solo a pie',a.pr,()=>g.com.da(id,a.carg))}
      g.abreTienda({n:'El Cerrajero',t:'«Yo no pregunto y usted no me conoce.» Tienes '+pesos(J.dinero),l:L,elige:i=>{const q=L[i];if(!q||q.no)return;J.dinero-=q.p;q.f();g.son.moneda();g.guarda();abre()}})};abre()}
  // ── Sucesos: algo pasa cada cierto tiempo y el jugador decide si se mete ──
  paso(dt){const g=this.g,J=g.J;this.cerca=null;this.reloj+=dt/60;
    // al pasar por un negocio propio se recoge lo producido, a pie o en carro
    if(J.vivo)for(const d of this.def)if(d.id==='neg'&&this.de(d)&&hypot(J.x-d.x,J.z-d.z)<10){const n=this.caja(d);if(n>=5000){J.dinero+=n;this.pro[d.cl].t=this.reloj;g.son.moneda();g.hud.nota(d.n+' + '+pesos(n));g.guarda()}}
    this.motoP();this.triP();if(J.vivo)for(const d of this.disp())if((!g.mis.act||g.mis.act.sala===d.n)&&hypot(J.x-d.x,J.z-d.z)<(d.carro?6:3.4)&&(d.carro||!J.veh))this.cerca=d;g.bar?.paso(dt);if(g.bar?.gue)return;
    if(this.s){const s=this.s;s.t-=dt;if(s.t<=0||g.mis.act||!J.vivo||s.m&&hypot(s.m.x-J.x,s.m.z-J.z)>230)return this.acaba();s.paso(dt);return}
    if(g.mis.act||J.est||!g.mis.tiene('vac')||g.cine)return;this.t-=dt*(g.hora>19||g.hora<5?1.5:1);if(this.t>0)return;this.t=75+az()*70;const op=['atraco','cobro','balacera'];if(g.mis.tiene('tom'))op.push('sicarios');const k=op.filter(o=>o!==this.ult),e=k[az()*k.length|0];this.ult=e;this[e]()}
  acaba(ok,pago,t){const s=this.s,g=this.g;this.s=null;for(const p of s.P||[])if(p.mis)p.mis=0;if(ok){g.J.dinero+=pago;g.son.moneda();g.hud.nota('+ '+pesos(pago));g.hud.sub(t,4);g.guarda()}else g.sim.V=g.sim.V.filter(v=>!(s.V||[]).includes(v)||!v.banda)}
  lugar(r0,r1){const J=this.g.J;for(let k=0;k<30;k++){const p=this.g.mis.puesto(J.x,J.z,r0,r1);if(hypot(p[0]-J.x,p[1]-J.z)>r0*.7)return p}return null}
  atraco(){const g=this.g,q=this.lugar(28,55);if(!q)return;const v=g.com.crea(q[0],q[1],{tp:'senora',...ropa('senora'),est:1,t:0,mis:1}),p=g.com.crea(q[0]+1.5,q[1]+1,{tp:'gorra',...ropa('gorra'),est:1,t:80,mis:1,sal:45});v.est=0;this.s={n:'Ladrón',t:75,P:[v,p],m:p,paso:()=>{p.t=20;if(p.est===2){this.acaba(1,20000+Math.round(az()*4)*5000,'Señora: «¡Dios lo bendiga! Ahí tenía toda la quincena.»')}}};g.hud.sub('Una señora grita: «¡Cójanlo, me robó el bolso!»',5)}
  cobro(){const g=this.g,q=this.lugar(35,70);if(!q)return;const E=[0,1].map(i=>g.com.riel(q[0]+i*1.8,q[1]+i,i?'pistola':'machete',{mis:1}));this.s={n:'Los Rieles cobran vacuna',t:110,P:E,m:E[0],paso:()=>{this.s.m=E.find(p=>!p.muerto)||E[0];if(E.every(p=>p.muerto))this.acaba(1,50000,'Tendero: «Vecino, hoy no pago vacuna. Tome, es suyo.»')}};g.hud.sub('Los Rieles están cobrando vacuna cerca de aquí.',5)}
  balacera(){const g=this.g,q=this.lugar(60,95);if(!q)return;const c=g.com,h=az()*6.28,E=[],P=[];for(let i=0;i<3;i++){E.push(c.riel(q[0]+cos(h)*9+i*1.6,q[1]+sin(h)*9+i,i?'pistola':'sub',{mis:1,al:1}));P.push(c.crea(q[0]-cos(h)*9+i*1.6,q[1]-sin(h)*9+i,{bando:'poli',arm:'pistola',sal:80,al:1,mis:1}))}const v=g.mis.tapa('policia',q[0]-cos(h)*6,q[1]-sin(h)*6,h+1.2);v.fijo=0;v.sir=1;let mio=0;for(const p of E)p.alCaer=()=>{if(p.heridoPor)mio++};this.s={n:'Balacera',t:120,P:[...E,...P],m:{x:q[0],z:q[1]},paso:()=>{if(E.every(p=>p.muerto)){v.sir=0;for(const p of P)if(!p.muerto){p.est=0;p.arm=undefined;p.apu=0}this.acaba(1,mio?mio*25000:0,mio?'Agente: «Yo no vi nada. Pero gracias.»':'La policía controló la balacera.')}else if(P.every(p=>p.muerto))for(const p of E)p.lejos=30}};g.hud.sub('Se oyen tiros cerca.',4)}
  sicarios(){const g=this.g,V=[g.mis.sicario('pistola',80),az()<.6?g.mis.sicario('sub',95):null].filter(Boolean);if(!V.length)return;this.s={n:'Sicarios',t:100,V,P:[],m:V[0],paso:()=>{const v=V.find(v=>v.banda&&g.sim.V.includes(v)),p=g.sim.P.find(p=>p.bando==='banda'&&!p.muerto&&p.al&&hypot(p.x-g.J.x,p.z-g.J.z)<90);this.s.m=v||p||null;if(!v&&!p)this.acaba(1,40000,'Andrés: «Díganle al Caimán que mande más.»')}};g.son.telefono();g.hud.mensaje('Yuli','Cuidado, mandaron dos motos por usted.',6)}
  // Triciclo de la mazamorra, frente a la olla de doña Nubia
  triP(){const g=this.g,J=g.J;if(!g.mis.tiene('dom'))return;const P=this.tri||(this.tri=(()=>{const q=calleEn(300,262,5,900),o=enLinea(q.e,q.s,{}),k=q.e.w/2-.8;return {x:q.x-o.dz*k,z:q.z+o.dx*k,h:atan2(o.dx,o.dz)}})()),D=hypot(J.x-P.x,J.z-P.z);if((!this.tv||!g.sim.V.includes(this.tv)||this.tv.roto)&&D<150){const v=this.tv=g.sim.nuevo('triciclo',P.x,P.z,P.h,'libre');v.cond=null;v.vf=0;v.fijo=1;v.col=[.05,.22,.42];g.sim.postura(v,0,0,1)}if(J.veh?.tipo==='triciclo'){if(!g.mis.act&&!J.est&&!this.of2){this.of2=1;g.mis.mazamorra(J.veh)}}else this.of2=0}
  // La moto del prestamista espera siempre en el mismo sitio; al subirse empieza el recorrido
  motoP(){const g=this.g,J=g.J;if(!g.mis.tiene('vac'))return;const P=this.pm||(this.pm=(()=>{const q=calleEn(545,255,4,900),o=enLinea(q.e,q.s,{}),k=q.e.w/2-.7;return {x:q.x-o.dz*k,z:q.z+o.dx*k,h:atan2(o.dx,o.dz)-.8}})());
    if((!this.mp||!g.sim.V.includes(this.mp)||this.mp.roto)&&hypot(J.x-P.x,J.z-P.z)<150&&hypot(J.x-P.x,J.z-P.z)>14||!this.mp&&hypot(J.x-P.x,J.z-P.z)<14){const v=this.mp=g.sim.nuevo('moto',P.x,P.z,P.h,'libre');v.cond=null;v.vf=0;v.fijo=1;v.col=[.02,.20,.09];v.gota=1;g.sim.postura(v,0,0,1)}
    if(J.veh?.gota&&!g.mis.act&&!J.est&&!this.ofr){this.ofr=1;g.mis.prestamista(J.veh)}if(!J.veh)this.ofr=0}
}
