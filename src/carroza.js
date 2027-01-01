// Carrozas (victorias) del Parque Bolívar: se manejan al paso o al trote y pasean turistas por el centro.
import * as T from 'three';
import {M,piso,alt,calleEn,enLinea,prepara,adentro,choca} from './datos.js';
import {G,TIPOS} from './vehiculos.js';
import {Caballo} from './caballo.js';
import {ropa} from './gente.js';
import {pesos} from './hud.js';
const {sin,cos,PI,min,max,abs,hypot,atan2,round,random:az}=Math,de=l=>l[az()*l.length|0];
// Dónde esperan, hacia dónde miran y de qué pelaje es cada caballo
const PU=[{x:0,z:-56.6,h:1.414,capa:'tordillo',c:[.80,.79,.75]},{x:24.8,z:-53.1,h:1.414,capa:'castano',c:[.80,.79,.75]}];
const NE=[.03,.03,.035],RO=[.36,.05,.05],OR=[.52,.40,.15],MD=[.16,.075,.035];
const ZA=-1.60,ZD=-.05,RA=.54,RD=.43;
// Carruaje blanco, como manda la tradición del parque
const BL=[.78,.77,.73],CO=[.70,.67,.60];
function coche(c){const NE=BL,MD=[.62,.60,.55],g=new G();
  // caja abierta: costados curvos con grueso, piso y espaldar
  const E=[[-2.02,.50,.98,1.62],[-1.90,.565,.80,1.63],[-1.70,.595,.70,1.57],[-1.50,.60,.66,1.44],[-1.30,.595,.64,1.22],[-1.10,.58,.635,1.04],[-.88,.56,.63,.955],[-.66,.54,.64,.95],[-.50,.525,.68,1.06],[-.36,.505,.76,1.25],[-.22,.48,.88,1.36]],ff=[.80,.94,1,.995,.975],pt=(e,j,o)=>[(e[1]-o)*ff[j],e[2]+(e[3]-e[2])*j/4,e[0]];
  for(const s of [-1,1]){const X=q=>[q[0]*s,q[1],q[2]];for(let i=1;i<E.length;i++){const a=E[i-1],b=E[i];for(let j=0;j<4;j++){g.cuad(X(pt(a,j,0)),X(pt(b,j,0)),X(pt(b,j+1,0)),X(pt(a,j+1,0)),c);g.cuad(X(pt(a,j,.045)),X(pt(b,j,.045)),X(pt(b,j+1,.045)),X(pt(a,j+1,.045)),[.20,.03,.03])}g.cuad(X(pt(a,4,0)),X(pt(b,4,0)),X(pt(b,4,.045)),X(pt(a,4,.045)),OR)}}
  for(let i=1;i<E.length;i++){const a=E[i-1],b=E[i],f=(e,y)=>[[-e[1]*.8,e[2]+y,e[0]],[e[1]*.8,e[2]+y,e[0]]];for(const y of [0,.03]){const [p,q]=f(a,y),[u,w]=f(b,y);g.cuad(p,q,w,u,y?[.05,.035,.028]:c)}}
  for(const e of [E[0],E[E.length-1]])for(let j=0;j<4;j++){const p=pt(e,j,0),q=pt(e,j+1,0);g.cuad([-p[0],p[1],p[2]],p,q,[-q[0],q[1],q[2]],c)}
  // filetes dorados y cojines capitoneados
  for(const s of [-1,1]){for(const [j,o] of [[3,-.006],[1,-.004]])for(let i=1;i<E.length;i++){const a=pt(E[i-1],j,o),b=pt(E[i],j,o);g.cil([s*a[0],...a.slice(1)],[s*b[0],...b.slice(1)],.008,.008,5,OR,0,false)}}
  g.caja(0,.93,-1.50,.98,.26,.52,MD);g.caja(0,1.13,-1.50,1.02,.15,.58,RO,0,.95);for(let i=0;i<4;i++)g.caja(-.375+i*.25,1.44,-1.84,.235,.50,.14,i%2?RO:[.32,.043,.043],0,.93);
  // pescante con baranda, tablero y estribos
  g.caja(0,1.44,-.38,.84,.11,.44,RO,0,.95);g.caja(0,1.32,-.38,.88,.14,.48,c);for(const s of [-1,1]){g.cil([s*.42,1.48,-.60],[s*.42,1.72,-.60],.012,.012,5,NE);g.cil([s*.42,1.72,-.60],[s*.42,1.62,-.20],.012,.012,5,NE)}g.cil([-.42,1.72,-.60],[.42,1.72,-.60],.012,.012,5,NE);
  g.cuad([-.44,.92,-.24],[.44,.92,-.24],[.44,1.02,.22],[-.44,1.02,.22],MD);g.cuad([-.44,1.02,.22],[.44,1.02,.22],[.42,1.40,.32],[-.42,1.40,.32],NE);
  for(const s of [-1,1]){g.caja(s*.74,.50,-.92,.22,.03,.34,NE);g.cil([s*.60,.76,-.92],[s*.74,.50,-.92],.014,.014,5,NE)}
  // capota plegable con sus arcos
  const Pc=(q,x)=>[x,1.55+sin(q)*.90,-1.50+cos(q)*.84];for(let i=0;i<9;i++){const t=1.62+i*.205,u=t+.205;g.cuad(Pc(t,-.62),Pc(t,.62),Pc(u,.62),Pc(u,-.62),i%2?CO:[.66,.63,.56]);for(const s of [-1,1])g.tri([s*.62,1.55,-1.50],Pc(t,s*.62),Pc(u,s*.62),NE)}for(const t of [1.62,2.24,2.85])for(const s of [-1,1])g.cil([s*.635,1.55,-1.50],Pc(t,s*.635),.014,.012,5,OR);g.cil(Pc(1.62,-.64),Pc(1.62,.64),.018,.018,6,NE);
  // guardabarros, ballestas y ejes
  for(const [z,R,w] of [[ZA,RA+.09,.13],[ZD,RD+.07,.11]])for(const s of [-1,1])for(let i=0;i<9;i++){const a=.18+i*.30,b=a+.30,p=(q,x)=>[s*x,R*sin(q)+(z===ZA?RA:RD),z-cos(q)*R];g.cuad(p(a,.71-w/2),p(a,.71+w/2),p(b,.71+w/2),p(b,.71-w/2),NE)}
  for(const [z,R] of [[ZA,RA],[ZD,RD]]){g.cil([-.68,R,z],[.68,R,z],.030,.030,7,NE);for(const s of [-1,1])for(let i=0;i<6;i++){const f=q=>[s*.46,R+.06+.09*sin(q*PI),z-.36+.72*q];g.cil(f(i/6),f((i+1)/6),.020,.020,5,NE)}g.cil([0,R+.02,z],[0,.74,z],.045,.045,6,NE)}
  // faroles de latón
  for(const s of [-1,1]){g.caja(s*.56,1.34,-.30,.11,.19,.11,[1,.82,.45],5);for(const y of [1.235,1.445])g.caja(s*.56,y,-.30,.135,.022,.135,OR);g.cil([s*.56,1.45,-.30],[s*.56,1.54,-.30],.055,.006,6,OR);g.cil([s*.47,1.25,-.30],[s*.56,1.25,-.30],.012,.012,5,OR)}
  return g.geo()}
function rueda(R,n){const MD=BL,g=new G(),K=28;for(let i=0;i<K;i++){const a=i/K*2*PI,b=(i+1)/K*2*PI,p=(q,r)=>[0,sin(q)*r,cos(q)*r];g.cil(p(a,R-.022),p(b,R-.022),.025,.025,6,NE,0,false);g.cil(p(a,R-.052),p(b,R-.052),.020,.020,5,MD,0,false)}for(let i=0;i<n;i++){const a=i/n*2*PI;g.cil([0,sin(a)*.05,cos(a)*.05],[0,sin(a)*(R-.05),cos(a)*(R-.05)],.017,.012,5,MD,0,false)}g.cil([-.09,0,0],[.09,0,0],.062,.050,10,OR);return g.geo()}
// Varas, tiros y riendas: giran con el caballo (origen en el eje delantero)
function varas(){const MD=BL,g=new G();for(const s of [-1,1]){const L=[[.40,.62,0],[.40,.78,.45],[.385,.98,.95],[.375,1.06,1.75],[.36,1.10,2.20]];for(let i=1;i<L.length;i++)g.cil([s*L[i-1][0],...L[i-1].slice(1)],[s*L[i][0],...L[i].slice(1)],.030,.028,7,MD);g.cil([s*.36,1.10,2.20],[s*.352,1.10,2.24],.034,.030,7,OR);g.cil([s*.33,1.12,1.93],[s*.40,.80,.30],.009,.009,4,NE);
    const r=[[.10,1.82,-.12],[.16,1.62,.75],[.20,1.545,1.66],[.12,1.66,2.36],[.075,1.505,2.90]];for(let i=1;i<r.length;i++)g.cil([s*r[i-1][0],...r[i-1].slice(1)],[s*r[i][0],...r[i].slice(1)],.0075,.0075,4,NE,0,false)}g.cil([-.40,.62,0],[.40,.62,0],.030,.030,7,MD);return g.geo()}
TIPOS.carroza={n:'Carroza',L:5.3,W:1.5,vm:7,ac:2.1,masa:1.6,r:RA,ej:1.6,bici:1,carr:1};
export class Carrozas{
  constructor(g){this.g=g;const mat=g.mun.mon.mat,esc=g.esc,m=(p,q)=>{const o=new T.Mesh(q,mat);o.castShadow=o.receiveShadow=true;p.add(o);return o},gr=new T.Group(),va=varas(),ra=rueda(RA,14),rd=rueda(RD,12);esc.add(gr);this.gr=gr;
    this.L=PU.map((p,i)=>{const o=new T.Group();o.rotation.order='YXZ';gr.add(o);m(o,coche(p.c));const c={p,o,v:null,R:[],av:0,gi:0,re:18+i*17+az()*20,po:35+i*30+az()*40,ca:0,f0:0};for(const s of [-1,1]){const w=m(o,ra);w.position.set(s*.71,RA,ZA);c.R.push([w,RA])}c.ti=new T.Group();c.ti.position.set(0,0,ZD);o.add(c.ti);m(c.ti,va);for(const s of [-1,1]){const w=m(o,rd);w.position.set(s*.71,RD,ZD);w.rotation.order='YXZ';c.R.push([w,RD,1])}c.k=new Caballo(gr,p.capa);return c});
    // popó: bolitas que quedan un rato en la calle
    const b=new T.IcosahedronGeometry(1,1);this.bo=new T.InstancedMesh(b,new T.MeshStandardMaterial({color:0x4a3616,roughness:.95}),160);this.bo.count=0;this.bo.frustumCulled=false;this.bo.castShadow=this.bo.receiveShadow=true;gr.add(this.bo);this.B=[];this.A=new T.Matrix4();this.q=new T.Quaternion();this.a=new T.Vector3();this.s=new T.Vector3()}
  de(v){return this.L.find(c=>c.v===v)}
  relincha(c,g=1){if(c.k.re>0)return;c.k.relincha();const J=this.g.J,d=hypot(c.k.o.position.x-J.x,c.k.o.position.z-J.z);this.g.son.en(c.k.o.position,s=>s.relincho(g),{y:c.k.o.position.y+1.7,ref:14,max:80,dur:3})}
  // Carrozas como vehículos: aparecen en su puesto y se quedan donde uno las deje mientras siga cerca
  paso(dt){const g=this.g,J=g.J,s=g.sim;for(const c of this.L){const p=c.p;if(c.v&&(!s.V.includes(c.v)||c.v.roto)){c.v=null;c.k.pq=0}if(!c.v&&hypot(J.x-p.x,J.z-p.z)<150&&!s.V.some(v=>v!==J.veh&&hypot(v.x-p.x,v.z-p.z)<4)){const v=c.v=s.nuevo('carroza',p.x,p.z,p.h,'libre');v.cond=null;v.vf=0;v.fijo=1;s.postura(v,0,0,1)}const v=c.v;if(v){v.dano=min(v.dano,45);v.gp=null;if(c.im&&v.dano>c.im+3&&v===J.veh)this.relincha(c,1.2);c.im=v.dano}}}
  dibuja(dt,som){const g=this.g,J=g.J,cam=g.cam.position;let cerca=false;for(const c of this.L){const v=c.v,x=v?v.x:c.p.x,z=v?v.z:c.p.z,D=hypot(x-cam.x,z-cam.z),ve=D<190;c.o.visible=c.k.o.visible=ve;if(!ve)continue;cerca=true;if(!v)prepara(x,z,8);const h=v?v.h:c.p.h,y=v?v.y:piso(x,z),V=v?v.vf||0:0;c.o.position.set(x,y,z);c.o.rotation.set(v?v.cab||0:0,h,0);const mov=J.veh===v&&v;
      c.gi+=((mov?max(-.5,min(.5,(v.dirR||0)*.9)):0)-c.gi)*min(1,dt*4);c.ti.rotation.y=c.gi;c.av+=V*dt;for(const [w,R,d] of c.R)w.rotation.set(c.av/R%(2*PI),d?c.gi:0,0);
      const s=sin(h),k=cos(h),px=x+s*ZD,pz=z+k*ZD,H=h+c.gi,sx=sin(H),cx=cos(H),hx=px+sx*1.55,hz=pz+cx*1.55,ya=piso(hx+sx*.5,hz+cx*.5),yb=piso(hx-sx*.55,hz-cx*.55),K=c.k,O=K.o;O.rotation.order='YXZ';const yo=(ya+yb)/2;K.yy=K.yy===undefined||abs(K.yy-yo)>.8?yo:K.yy+(yo-K.yy)*min(1,dt*12);O.position.set(hx,K.yy,hz);O.rotation.set(-atan2(ya-yb,1.05)*.85,H,0);K.anima(dt,V,c.gi*2);
      if(som){som(x-s*.85,y,z-k*.85,h,.62,1.05);som(hx,K.yy,hz,H,.26,.80)}
      const dJ=hypot(hx-J.x,hz-J.z);if(K.pisa&&dJ<45)g.son.en({x:hx,z:hz},s=>{for(let i=0;i<K.pisa;i++)s.casco(1,abs(V))},{ref:10,max:48,dur:.6});
      if((c.re-=dt)<0){c.re=28+az()*50;if(dJ<60)this.relincha(c)}
      // levanta la cola y va dejando caer bolitas
      if((c.po-=dt)<0){c.po=95+az()*130;if(dJ<60){K.po=4.2;c.ca=9+(az()*5|0);c.tc=.9}}
      if(c.ca>0&&(c.tc-=dt)<0){c.tc=.12+az()*.16;c.ca--;const r=.030+az()*.014,B=this.B;if(B.length>=160)B.shift();B.push({x:hx-sx*.93+(az()-.5)*.05,y:K.yy+1.16,z:hz-cx*.93+(az()-.5)*.05,vx:sx*V*.8+(az()-.5)*.5,vz:cx*V*.8+(az()-.5)*.5,vy:-.2,r,t:260,e:.75+az()*.35,g:az()*6,cae:1});if(!c.ca&&mov&&!g.cine&&!c.di){c.di=1;g.hud.sub(de(['El caballo dejó un recuerdo en la calle.','Eso es abono, siga tranquilo.']),3)}}}
    const B=this.B;if(B.length){let n=0,mu=0;for(const b of B){b.t-=dt;if(b.t<0){mu=1;continue}if(b.cae){b.vy-=9.8*dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=b.vy*dt;let y=piso(b.x,b.z)+b.r*.8;for(const o of B)if(o!==b&&!o.cae){const d=hypot(o.x-b.x,o.z-b.z);if(d<(o.r+b.r)*.9){const k=(o.r+b.r)*.5/(d||.01);b.x+=(b.x-o.x+.001)*k;b.z+=(b.z-o.z+.001)*k;if(hypot(o.x-b.x,o.z-b.z)<(o.r+b.r)*.8)y=max(y,o.y+(o.r+b.r)*.45)}}if(b.y<=y){b.y=y;b.cae=0}}if(n<160){this.q.setFromAxisAngle(this.a.set(.3,1,.2).normalize(),b.g);const k=min(1,b.t/8);this.A.compose(this.a.set(b.x,b.y-(1-k)*b.r,b.z),this.q,this.s.set(b.r,b.r*b.e*.9*max(.05,k),b.r*1.1));this.bo.setMatrixAt(n++,this.A)}}if(mu)this.B=B.filter(b=>b.t>0);this.bo.count=n;this.bo.instanceMatrix.needsUpdate=true}else this.bo.count=0;this.bo.visible=B.length>0;
    // los turistas van atrás, en el asiento
    const a=g.mis.act;if(a?.tur&&J.veh?.tipo==='carroza'){const v=J.veh,s=sin(v.h),k=cos(v.h);a.tur.forEach((p,i)=>{const l=i?-.25:.25,b=-1.50;p.x=v.x+s*b+k*l;p.z=v.z+k*b-s*l;p.y=v.y+.745-b*0-sin(v.cab||0)*b;p.h=v.h;p.v=0;p.pose=6;g.mul.pon(p)})}}
  // Andrés en el pescante
  sienta(H,v){const s=sin(v.h),k=cos(v.h),b=-.40;H.position.set(v.x+s*b,v.y+1.03-sin(v.cab||0)*b,v.z+k*b);H.rotation.set(v.cab||0,v.h,0,'YXZ')}}
// ── Paseo turístico (T en la carroza) ──
const SI=[['la Catedral',-20,62],['Los Carmelos',238,-14],['La Trinidad',551,150],['la Casa de la Cultura',576,122],['la Alcaldía',5,50],['el Centro Cultural Guillermo Barney',110,14],['la Factoría',250,-208],['la Galería',338,276],['la Estación del Ferrocarril',-440,45]];
const VI={'la Catedral':['¡Qué torre tan alta! Tómeme una foto.','¿Es verdad que la madera del techo es original?'],'Los Carmelos':['Mire esas dos torres, parece de cuento.','Mi abuela se casó ahí.'],'La Trinidad':['Qué iglesia tan bonita. ¡Foto!','Pare tantico, que esta es para el recuerdo.'],'la Casa de la Cultura':['¿Aquí hacen conciertos? Volvemos el sábado.'],'la Alcaldía':['Todo el parque se ve desde aquí. ¡Foto!'],'el Centro Cultural Guillermo Barney':['Qué casona tan bien conservada.'],'la Factoría':['Mire ese portal de ladrillo. ¡Foto!'],'la Galería':['¡Huele a fruta! Cómpreme un chontaduro.'],'la Estación del Ferrocarril':['Mi papá llegó a Palmira en ese tren.','¡Qué estación tan linda! Foto, foto.']};
const HB=['¿Cómo se llama el caballo?','Qué frescura, así sí provoca conocer Palmira.','El clap clap de los cascos me relaja.','Allá en Bogotá no hay de esto.','Vaya despacito, que estoy grabando.','¿Y sí le dan agüita al caballo?'],GR=[['mujer','joven'],['senora','senor'],['chica','flaca'],['flaca','vecino'],['mujer','senora'],['chica','joven']];
const NM={mujer:'Marcela',senora:'Doña Gloria',chica:'Yuliana',flaca:'Paola'};
export function paseo(m){const g=m.g,J=g.J,s=g.sim;if(m.act){if(m.act.d.id==='carroza')m.fin(true);return}const v0=J.veh;if(v0?.tipo!=='carroza')return;const a=m.act={d:{id:'carroza',turno:1,n:'Paseo en carroza'},pago:0,t:1e9,n:0,tur:null};let f=0,per=[],ru=[],i=0,di=0,co=5,dan=0,hab=0,T_=0,nom='';
  g.hud.aviso('Paseo en carroza',(g.tactil?'Turno':'T')+' para terminar',3.5,'oro');
  const quita=()=>{for(const p of per){p.clie=0;p.mis=0;if(p.est===5){p.est=0;p.pose=0}}per=[]};
  const baja=()=>{if(!a.tur)return;const v=v0;a.tur.forEach((r,j)=>{const l=j?1.7:1.3,x=v.x+cos(v.h)*l-sin(v.h)*(1.2+j*.5),z=v.z-sin(v.h)*l-cos(v.h)*(1.2+j*.5),p=g.com.crea(x,z,{...r,est:0,v:1.2,pose:0,h:v.h+PI/2});p.a=M.aceras.find(q=>hypot(q.p[0]-x,q.p[1]-z)<90&&q.L>6)||p.a});a.tur=null};
  a.limpia=()=>{quita();baja()};
  const espera=()=>{f=0;co=5;let q=null;for(let k=0;k<30&&!q;k++){const n=az()*6.28,d=55+az()*70,c=calleEn(sin(n)*d,cos(n)*d,5,58);if(c&&!c.e.tierra&&hypot(c.x-J.x,c.z-J.z)>25)q=c}q??=calleEn(J.x,J.z,5,1500);const e=enLinea(q.e,q.s,{}),w=q.e.w/2+1.1;let P=[q.x-e.dz*w,q.z+e.dx*w];for(const l of [1,-1,1.4,-1.4]){const x=q.x-e.dz*w*l,z=q.z+e.dx*w*l;prepara(x,z,15);if(!adentro(x,z)&&!choca(x,z,.4,alt(x,z)+.6)){P=[x,z];break}}const t=de(GR);nom=NM[t[0]];per=t.map((tp,j)=>g.com.crea(P[0]+e.dx*j*.75,P[1]+e.dz*j*.75,{...ropa(tp),tp,est:5,clie:3,mis:1,pose:0,v:0,h:atan2(q.x-P[0],q.z-P[1])}));m.meta({x:q.x,z:q.z,n:'Turistas'});a.obj='Recoge a los turistas'};
  const meta=()=>{const [n,x,z]=ru[i],q=calleEn(x,z,5,200)||{x,z};m.meta({x:q.x,z:q.z,n});a.obj=i===ru.length-1?'Vuelve al Parque Bolívar':`Muéstrales ${n} (${i+1}/${ru.length-1})`};
  const sube=()=>{a.tur=per.map(p=>{const {c1,c2,c3,c4,mod,mc,fij,tp,id}=p;return {...p,c1,c2,c3,c4,mod,mc,fij,tp,id,est:0,clie:0,mis:0,f:0,pq:0,cab:0,ala:0}});s.P=s.P.filter(p=>!per.includes(p));per=[];
    // dos o tres paradas, siempre a la más cercana que falte
    ru=[];let X=J.x,Z=J.z;di=0;const N=2+(az()<.5?1:0);for(let k=0;k<N;k++){const c=SI.filter(q=>{const d=hypot(q[1]-X,q[2]-Z);return !ru.includes(q)&&d>70&&d<(k?380:470)});if(!c.length)break;const q=de(c);di+=hypot(q[1]-X,q[2]-Z);[,X,Z]=q;ru.push(q)}di+=hypot(X-0,Z+60);ru.push(['el Parque Bolívar',0,-62]);i=0;f=1;dan=v0.dano;hab=12;g.son.puerta?.(1);g.hud.dice(nom,'¡Buenas! Llévenos a conocer el centro, y sin afán.',4);meta()};
  espera();
  a.paso=dt=>{const v=J.veh;if(v!==v0||v0.roto){if(f)g.hud.dice(nom,'¿Y nos va a dejar aquí botados?',4);m.fin(a.pago>0,'Dejaste la carroza');return}
    const D=a.p?hypot(J.x-a.p.x,J.z-a.p.z):1e9,V=g.vel();
    if(f===0){if(per.some(p=>p.est!==5||p.muerto)){quita();g.hud.sub('Los turistas salieron corriendo.',3);return espera()}if(D<18)for(const p of per){const h=atan2(v.x-p.x,v.z-p.z);p.h+=atan2(sin(h-p.h),cos(h-p.h))*min(1,dt*4);p.pose=7}if(D<9&&V<1)sube();return}
    if(v.dano-dan>1.5){dan=v.dano;co=max(0,co-1);g.hud.dice(nom,de(['¡Ay, casi me caigo!','¡Cuidado con el caballo!','¡Virgen del Palmar!']),3);if(co<=0){g.hud.sub('Los turistas se asustaron y se bajaron sin pagar.',4);baja();return espera()}}else dan=min(dan,v.dano);
    if((hab-=dt)<=0){hab=20+az()*14;g.hud.dice(nom,de(HB),3.5)}
    if(f===2){if((T_-=dt)<=0){f=1;i++;meta()}return}
    if(D<11&&V<1){if(i<ru.length-1){f=2;T_=4.2;a.obj='Espera mientras toman la foto';g.son.ruido?.(.05,2600,.16,1.4);g.hud.dice(nom,de(VI[ru[i][0]]),4)}else{const p=round((18000+di*11+co*2000)/500)*500;a.pago+=p;a.n++;baja();g.hud.aviso('Paseo '+a.n,'+ '+pesos(p)+(co>=5?' · con propina completa':''),2.8,'oro');g.son.moneda();espera()}}}}
