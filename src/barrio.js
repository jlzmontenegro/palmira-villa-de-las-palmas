// Barrios: puestos del parque, armas escondidas y guerra por los barrios. Bandas, vendedores y negocios son ficticios.
import * as T from 'three';
import {M,alt,piso,choca,adentro,prepara,fijo,INT} from './datos.js';
import {MAT} from './materiales.js';
import {G,sombrilla} from './vehiculos.js';
import {ropa} from './gente.js';
import {ARMAS} from './combate.js';
import {pesos} from './hud.js';
const {hypot,sin,cos,atan2,PI,min,max,random:az}=Math;
const MD=[.24,.12,.05],AL=[.52,.53,.55],BL=[.74,.72,.66],NG=[.03,.03,.035],VE=[.10,.30,.07],RJ=[.60,.05,.04],AM=[.75,.50,.03],AZ=[.03,.16,.45];
const esf=(g,x,y,z,r,c)=>{g.cil([x,y-r*.9,z],[x,y,z],r*.55,r,8,c);g.cil([x,y,z],[x,y+r*.9,z],r,r*.45,8,c)};
const rued=(g,x,z,r)=>{g.cil([x-.03,r,z],[x+.03,r,z],r,r,16,NG);g.cil([x-.04,r,z],[x+.04,r,z],r*.55,r*.55,12,AL)};
const PU={
  cholado(){const g=new G();g.caja(0,.62,0,1.5,.62,.72,AZ);g.caja(0,.62,.365,1.36,.44,.02,AM);g.caja(0,.95,0,1.6,.05,.82,AL);for(const s of [-1,1]){rued(g,s*.80,.12,.30);g.cil([s*.68,.36,-.3],[s*.68,0,-.3],.03,.03,6,NG)}
    g.caja(-.34,1.14,0,.44,.34,.36,[.70,.80,.86]);g.caja(-.34,1.33,0,.50,.05,.42,AL);const c=[[.75,.03,.05],[.90,.50,.02],[.16,.50,.08],[.42,.05,.40],[.92,.78,.10]];for(let i=0;i<5;i++){const x=.06+i*.14;g.cil([x,.98,-.24],[x,1.22,-.24],.045,.045,8,c[i]);g.cil([x,1.22,-.24],[x,1.32,-.24],.03,.015,8,BL)}
    for(let i=0;i<4;i++){const x=.10+i*.17;g.cil([x,.98,.12],[x,1.14,.12],.045,.062,10,c[(i*2)%5]);esf(g,x,1.17,.12,.055,[.80,.84,.88]);g.cil([x+.02,1.18,.12],[x+.05,1.32,.10],.006,.006,5,RJ)}for(let i=0;i<4;i++)esf(g,-.62+i*.10,1.02,.28,.055,[[.70,.10,.06],[.85,.50,.05],[.20,.45,.08],[.80,.72,.10]][i]);sombrilla(g,.1,2.05,-.1,1.15,.98);return g},
  chonta(){const g=new G();g.caja(0,.74,0,1.5,.05,.75,MD);for(const a of [-.68,.68])for(const b of [-.32,.32])g.caja(a,.36,b,.05,.72,.05,MD);g.caja(0,.60,.385,1.52,.30,.015,[.78,.76,.70]);for(let i=0;i<7;i++)g.caja(-.66+i*.22,.60,.395,.10,.30,.01,RJ);
    const c=[[.80,.20,.03],[.72,.10,.04],[.85,.34,.04]];g.cil([-.32,.76,0],[-.32,.86,0],.30,.36,18,AL);let k=0;for(let r=0;r<4;r++){const n=[13,9,5,1][r],R=[.27,.18,.09,0][r];for(let i=0;i<n;i++)esf(g,-.32+cos(i/n*6.28)*R,.90+r*.062,sin(i/n*6.28)*R,.046,c[k++%3])}
    for(let i=0;i<4;i++){const x=.16+i*.15;g.caja(x,.80,.16,.11,.07,.11,[.80,.80,.78]);esf(g,x,.86,.16,.045,c[i%3])}g.cil([.24,.77,-.2],[.24,.97,-.2],.05,.05,10,[.72,.40,.03]);g.cil([.44,.77,-.2],[.44,.90,-.2],.045,.045,10,BL);sombrilla(g,0,2.05,-.30,1.12,.0);
    g.caja(.55,.40,-.75,.36,.04,.36,RJ);for(const a of [-.15,.15])for(const b of [-.15,.15])g.caja(.55+a,.20,-.75+b,.03,.40,.03,RJ);return g},
  mango(){const g=new G();g.caja(0,.58,0,1.55,.10,.85,MD);for(const s of [-1,1]){g.caja(s*.76,.72,0,.04,.22,.85,MD);g.caja(0,.72,s*.41,1.55,.22,.04,MD);rued(g,s*.84,0,.36);g.cil([s*.5,.62,-.4],[s*.5,.80,-1.0],.022,.022,6,MD)}g.cil([0,.55,.36],[0,0,.36],.03,.03,6,NG);
    let k=0;for(let r=0;r<3;r++)for(let i=0;i<9-r*2;i++)for(let j=0;j<5-r;j++){k++;esf(g,-.62+r*.13+i*.145,.70+r*.085,-.30+r*.07+j*.145,.066,[[.13,.34,.05],[.20,.42,.07],[.10,.28,.05]][k%3])}for(let i=0;i<5;i++){g.caja(.48+(i%2)*.14,.90+(i>>1)*.02,-.24+i*.12,.09,.16,.05,[.55,.66,.22])}g.cil([.62,.84,.30],[.62,1.02,.30],.04,.03,8,BL);sombrilla(g,-.1,2.10,-.2,1.2,.6);return g}};
const MENU={cholado:['Cholados',[['Cholado completo',8000,45],['Cholado sencillo',5000,25],['Lulada',5000,28]],'¿Con lecherita y cereza, mi amor?'],chonta:['Chontaduro',[['Chontaduro con miel',4000,20],['Chontaduro con sal',3000,15],['Borojó con leche',6000,32]],'¡Chontaduro maduro! ¿Con sal o con miel?'],mango:['Mango biche',[['Mango biche con sal y limón',3000,18],['Mango biche con pimienta',3500,20],['Bolsa grande',6000,36]],'Mango biche fresquito, vecino.']};
// Armas que no salen en el mapa. Las pistas las dan los vendedores
const RARAS=[{id:'raqueta',p:[1440,-70],t:'En el Bosque Municipal hay tanto zancudo que alguien dejó una raqueta cargada cerca del lago.'},{id:'guadua',p:[-800,1880],t:'Por los lados del guadual, al sur, dejaron un palo bien curado.'},{id:'cauchera',p:[-770,-1300],t:'Los pelados esconden la cauchera donde cuelgan el columpio, allá por el norte, en la tarzanera.'},{id:'hechiza',p:[-600,800],t:'Dicen que en el cementerio, entre las tumbas, hay un arma hechiza envuelta en trapos.'},{id:'volador',p:[-770,40],t:'Los del estadio guardaron el tubo de los voladores detrás de la tribuna.'},{id:'espada',t:'El párroco dice que la Catedral guarda algo bajo el altar. Que hay que encender tres velones.'},{id:'chancla',t:'La chancla de su abuela, mijo. Eso sí es un arma. Mire en la casa de ella.'}];
export const ZON=[{id:'trini',n:'La Trinidad',x:560,z:150},{id:'barba',n:'Santa Bárbara',x:-797,z:-264},{id:'river',n:'Rivera Escobar',x:-1110,z:-120},{id:'emi',n:'La Emilia',x:-845,z:-808},{id:'prado',n:'El Prado',x:-1326,z:-841},{id:'ana',n:'Santa Ana',x:-1801,z:-704},{id:'rinc',n:'Rincón de las Flores',x:1518,z:944},{id:'monte',n:'Monteverde',x:1715,z:-1081}];
const R=150;
export class Barrio{
  constructor(g){this.g=g;const P=g.vida.pro;P.zon=P.zon||{};P.rar=P.rar||{};this.t=0;this.tC=200;this.gue=null;this.pu=[];ZON.forEach((z,i)=>z.ren=7000+i*1000);
    // Puestos alrededor de la plaza y en otros dos parques
    this.gr=new T.Group();g.esc.add(this.gr);const L=[['cholado',20,-17,'Cholados doña Stella','senora'],['cholado',-21,14,'Cholados El Primo','joven'],['chonta',4,-27,'Doña Ruperta','senora'],['chonta',-25,-14,'Doña Carmen Rosa','senora'],['mango',25,9,'Doña Miryam','senora'],['mango',-6,25,'Doña Nelly','senora'],['cholado',236,-204,'Cholados La Factoría','chica'],['chonta',330,248,'Doña Tomasa','senora'],['cholado',1064,-40,'Cholados del Amor','mujer']];
    for(const [t,x,z,n,tp] of L){prepara(x,z,16);const q=this.sitio(x,z,1.25);if(!q)continue;const cen=hypot(x,z)<60?[0,0]:[x+3,z+8],h=atan2(cen[0]-q[0],cen[1]-q[1]),y=alt(...q);const m=new T.Mesh(PU[t]().geo(),MAT.obj);m.position.set(q[0],piso(...q),q[1]);m.rotation.y=h;m.castShadow=m.receiveShadow=true;this.gr.add(m);const W=(a,b)=>[q[0]+cos(h)*a+sin(h)*b,q[1]-sin(h)*a+cos(h)*b];for(const a of [-.45,.45])fijo(...W(a,0),.48,1.2);const v=W(t==='chonta'?-.2:.1,t==='chonta'?-.78:-.82),c=W(0,1.35);
      this.pu.push({t,n,m,x:c[0],z:c[1],per:{...ropa(tp),...(tp==='senora'?{c1:[[.55,.12,.20],[.12,.30,.42],[.62,.45,.10],[.30,.10,.34]][this.pu.length%4],pat:3,c3:[[.20,.105,.065],[.27,.15,.095],[.33,.20,.13]][this.pu.length%3]}:{}),x:v[0],z:v[1],y,h,h0:h,f:0,v:0,vr:0,cab:0,pose:7}})}}
  // Punto libre más cercano: ni dentro de un edificio, ni sobre un árbol, ni en el agua
  sitio(x,z,r=.6){const agua=(a,b)=>M.zonas.some(q=>(q.k==='agua'||q.k==='piscina')&&dentro(q.p,a,b));for(let k=0;k<90;k++){const a=k*2.4,R_=k*.28,X=x+cos(a)*R_,Z=z+sin(a)*R_;if(!adentro(X,Z)&&!choca(X,Z,r,alt(X,Z)+.6)&&!agua(X,Z))return [X,Z]}return null}
  menu(q){const [n,l,s]=MENU[q.t],I=this.g.ints,J=this.g.J;I.menu(q.n,'«'+s+'»',[...l.map(([a,p,v])=>({n:a,d:'Recupera '+v+' de salud',p,f:()=>{J.salud=min(100,J.salud+v);this.g.hud.nota(a)}})),{n:'Preguntar qué se oye por ahí',d:'Un rumor cuesta una propina',p:2000,f:()=>this.rumor(q)}])}
  rumor(q){const g=this.g,l=RARAS.filter(r=>!g.com.tiene(r.id)&&!g.vida.pro.rar[r.id]);const r=l[az()*l.length|0];setTimeout(()=>g.hud.dice(q.n,r?r.t:'Ya no queda nada escondido, usted se lo encontró todo.',8),200)}
  marcas(){const r=[],P=this.g.vida.pro.zon;if(this.gue)r.push({x:this.gue.z.x,z:this.gue.z.z,l:'!',n:this.gue.z.n,col:'#ff6a55'});else if(!this.g.mis.act&&this.on)for(const z of ZON)r.push({x:z.cx??z.x,z:z.cz??z.z,l:P[z.id]?'⚑':'',n:z.n+(P[z.id]?' · hay '+pesos(this.caja(z)):' · de Los Rieles'),col:P[z.id]?'#8fdc7a':'#e08a6a',sv:1});if(!this.g.mis.act)for(const q of this.pu)if(hypot(q.x-this.g.J.x,q.z-this.g.J.z)<140)r.push({x:q.x,z:q.z,l:'',n:q.n,col:'#ffcf70',sv:1});return r}
  get on(){return this.g.mis.hechas.has('bod')}
  // Círculos del mapa: verde propio, rojo de la banda
  circ(){if(!this.on)return [];const P=this.g.vida.pro.zon;return ZON.map(z=>({x:z.x,z:z.z,r:R,c:this.gue?.z===z?'#ffb03a':P[z.id]?'#58c46a':'#d8452f'}))}
  caja(z){const q=this.g.vida.pro.zon[z.id];return q?Math.floor(z.ren*min(12,this.g.vida.reloj-q.t)/1000)*1000:0}
  paso(dt){const g=this.g,J=g.J;if(INT.d)return;
    for(const q of this.pu)if(!g.mis.act&&J.vivo&&!J.veh&&hypot(J.x-q.x,J.z-q.z)<1.7&&!J.est)g.vida.cerca={id:'puesto',a:'Comprar',n:q.n,f:()=>this.menu(q)};
    this.t-=dt;if(this.t<=0){this.t=.5;this.busca();if(this.on&&J.vivo)this.vigila()}
    if(this.gue)this.guerra(dt)}
  busca(){const g=this.g,J=g.J,c=g.com,P=g.vida.pro.rar;for(const r of RARAS){if(!r.p||P[r.id])continue;if(c.tiene(r.id)){P[r.id]=1;continue}if(hypot(r.p[0]-J.x,r.p[1]-J.z)>95||c.sue.some(q=>q.id===r.id))continue;prepara(...r.p,30);const s=this.sitio(...r.p)||r.p;c.sue.push({id:r.id,x:s[0],z:s[1],y:piso(...s),n:ARMAS[r.id].dot||0,t:1e9,fijo:1,g:0,alCoger:()=>{P[r.id]=1;g.son.bien();g.hud.aviso(ARMAS[r.id].n,'Arma escondida encontrada',4,'oro')}})}}
  vigila(){const g=this.g,J=g.J,P=g.vida.pro.zon,v=g.vida;if(!v.pro.avz){v.pro.avz=1;setTimeout(()=>{g.son.telefono();g.hud.mensaje('El Mono','Los Rieles tienen ocho barrios. Tumbe a tres en uno y se arma la guerra. Si lo gana, la gente nos paga por cuidarlo.',12)},16000)}
    if(g.mis.act||this.gue)return;for(const z of ZON){const d=hypot(J.x-z.x,J.z-z.z);if(d>R)continue;if(P[z.id]){const n=this.caja(z);if(n>=5000&&d<R*.6){J.dinero+=n;P[z.id].t=v.reloj;g.son.moneda();g.hud.nota(z.n+' + '+pesos(n));g.guarda()}continue}
      z.E=(z.E||[]).filter(p=>g.sim.P.includes(p));if(!z.E.length&&(z.tE??-1e9)<g.sim.t-150){z.tE=g.sim.t;z.ba=0;for(let i=0;i<4;i++){const q=g.mis.puesto(z.x,z.z,6,60);if(hypot(q[0]-J.x,q[1]-J.z)<22)continue;const p=g.com.riel(...q,['punos','pistola','machete','pistola'][i],{terr:1});p.alCaer=()=>{if(p.heridoPor){z.ba++;if(z.ba>=3)this.empieza(z)}};z.E.push(p)}if(z.E.length)g.hud.sub(z.n+': territorio de Los Rieles. Tumba a tres para pelear el barrio.',5)}}
    // Contraataques a lo que ya es tuyo
    this.tC-=.5;if(this.tC<=0){this.tC=260+az()*220;const l=ZON.filter(z=>P[z.id]&&hypot(J.x-z.x,J.z-z.z)<1700);if(l.length&&!J.est&&!g.cine){const z=l[az()*l.length|0];this.gue={z,def:1,ola:0,E:[],t:200,lj:0};g.son.telefono();g.hud.mensaje('El Mono','¡Los Rieles se le metieron a '+z.n+'! Tiene tres minutos para llegar.',8);g.ponRuta(z.x,z.z)}}}
  empieza(z){if(this.gue)return;this.gue={z,ola:0,E:[],t:420,lj:0};const g=this.g;g.J.est=0;g.J.calor=0;g.hud.aviso('Guerra de barrio',z.n,3.5,'mal');this.sale()}
  sale(){const q=this.gue,g=this.g,J=g.J,o=q.ola++;q.E=[];const n=q.def?5:3+o,A=[['pistola','machete','pistola'],['pistola','sub','pistola'],['sub','escopeta','fusil','pistola']][q.def?1:min(2,o)];for(let i=0;i<n;i++)q.E.push(g.com.riel(...g.mis.puesto(J.x,J.z,26,46),A[i%A.length],{al:1,mis:1,sal:60+o*8}));if(!q.def)g.hud.sub(`Oleada ${o+1} de 3`,3)}
  guerra(dt){const q=this.gue,g=this.g,J=g.J,z=q.z,d=hypot(J.x-z.x,J.z-z.z);q.t-=dt;if(!J.vivo||q.t<=0)return this.acaba(false);if(g.mis.act)return this.acaba(null);if(q.def&&!q.ola){q.obj=`Defiende ${z.n} · ${Math.ceil(q.t)} s`;if(d<R*.8)this.sale();return}
    q.lj=d>R*1.5?q.lj+dt:0;if(q.lj>10)return this.acaba(false);const v=q.E.filter(p=>!p.muerto);q.obj=q.lj?'Vuelve a '+z.n:`${z.n}: quedan ${v.length}`+(q.def?'':` · oleada ${q.ola} de 3`);
    // los que se quedan atascados reaparecen más cerca
    q.tr=v.length===q.nv?(q.tr||0)+dt:0;q.nv=v.length;if(q.tr>22){q.tr=8;for(const p of v)if(hypot(p.x-J.x,p.z-J.z)>16&&!p.vi){const s=g.mis.puesto(J.x,J.z,20,34);p.x=s[0];p.z=s[1];p.y=alt(...s);p.via=null;p.al=1}}
    if(!v.length){if(q.def||q.ola>=3)return this.acaba(true);q.pa=(q.pa||0)+dt;if(q.pa>2.5){q.pa=0;this.sale()}}}
  acaba(ok){const q=this.gue,g=this.g,P=g.vida.pro.zon,z=q.z;this.gue=null;for(const p of q.E)p.mis=0;g.ponRuta();if(ok===null)return;if(ok){const n=q.def?30000:80000;g.J.dinero+=n;P[z.id]=P[z.id]||{t:g.vida.reloj};g.son.bien();g.hud.aviso(q.def?'Barrio defendido':'¡El barrio es tuyo!',z.n+' · + '+pesos(n),4.5,'oro');if(!q.def)setTimeout(()=>g.hud.sub('La junta del barrio te paga '+pesos(z.ren)+' por hora de juego. Pasa a recogerla.',6),4600)}else{if(q.def)delete P[z.id];z.E=[];z.tE=g.sim.t-90;g.son.mal();g.hud.aviso(q.def?'Perdiste el barrio':'Se quedaron con el barrio',z.n,4,'mal')}g.guarda()}
  // Vendedoras y vendedores
  dibuja(dt,pon){const J=this.g.J;for(const q of this.pu){const p=q.per,D=hypot(p.x-J.x,p.z-J.z);q.m.visible=D<260;if(D>95||INT.d)continue;p.y=piso(p.x,p.z);const h=D<7?atan2(J.x-p.x,J.z-p.z):p.h0;p.h+=atan2(sin(h-p.h),cos(h-p.h))*min(1,dt*4);pon(p)}}
}
const dentro=(p,x,z)=>{let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])c=!c;return c};
