// Aeropuerto Alfonso Bonilla Aragón, al noroccidente. Forma y distancia adaptadas al borde del mapa.
import * as T from 'three';
import {alt,fijo} from './datos.js';
import {G} from './vehiculos.js';
import {Sala} from './salas.js';
import {pesos} from './hud.js';
import {guion,pasos} from './capitulos.js';
const {sin,cos,abs,min,max,hypot,PI}=Math;
export const PIS={x:-2790,z0:-3950,z1:-1290,w:45},ROD={x:-2700,w:18},PLA={x0:-2691,x1:-2492,z0:-1700,z1:-1290},TER={x:-2466,z:-1480,l:150,w:34};
// Vía de acceso: sale de la carretera del norte y hace un anillo frente a la terminal
export function viasAero(M){const n0=M.nodos.reduce((b,n,i)=>{const d=hypot(n.x+2305,n.z+1100);return d<b[0]?[d,i]:b},[1e9,0])[1],N=(x,z)=>{M.nodos.push({x,z,sem:-1,e:[]});return M.nodos.length-1},E=(a,b,p,o,w=8.5,c=4)=>{let L=0;const s=[0];for(let i=2;i<p.length;i+=2){L+=hypot(p[i]-p[i-2],p[i+1]-p[i-1]);s.push(L)}const e={id:M.tramos.length,a,b,c,n:0,o,w,tierra:0,puente:0,cruz:0,p,L,s};M.tramos.push(e);M.nodos[a].e.push(e);M.nodos[b].e.push(e)};
  const A=N(-2392,-1290),B=N(-2392,-1660),q=M.nodos[n0];E(n0,A,[q.x,q.z,-2330,-1150,-2368,-1205,-2388,-1250,-2392,-1290],0);
  E(A,B,[-2392,-1290,-2412,-1306,-2430,-1330,-2436,-1360,-2436,-1600,-2430,-1628,-2414,-1648,-2392,-1660],1);
  E(B,A,[-2392,-1660,-2368,-1648,-2352,-1628,-2346,-1600,-2346,-1350,-2352,-1326,-2368,-1306,-2392,-1290],1);
  for(let z=-1600;z<=-1340;z+=32)for(const x of [-2429,-2353])M.postes.push({x,z,a:x<-2400?PI/2:-PI/2,prev:-1,av:1});
  // césped en vez de caña y un parqueadero dentro del anillo
  for(let j=0;j<M.mz;j++)for(let i=0;i<M.mx;i++){const x=M.box.x0+(i+.5)*M.m,z=M.box.z0+(j+.5)*M.m;if(x<-2310&&z<-1100&&enAero(x,z,14)&&M.suelo[j*M.mx+i]===1)M.suelo[j*M.mx+i]=2}
  const p=[-2420,-1590,-2362,-1590,-2362,-1360,-2420,-1360];M.zonas.push({k:'parqueadero',n:'Parqueadero del aeropuerto',p,dep:'',x:-2391,z:-1475})}
// Losas donde no crece nada
export const enAero=(x,z,m=6)=>x>PIS.x-PIS.w/2-m-25&&x<ROD.x+ROD.w/2+m&&z>PIS.z0-m&&z<PIS.z1+m||x>PLA.x0-m&&x<-2325&&z>PLA.z0-m&&z<PLA.z1+m+30||x>-2400&&x<-2310&&z>-1300&&z<-1100;

const BL=[.74,.75,.74],GR=[.30,.31,.32],VD=[.03,.10,.12],AZ=[.02,.10,.20],NE=[.03,.03,.035];
// Avión de pasillo único. Nariz hacia +z, librea inventada
function avion(col){const g=new G(),R=[[0,0],[-.38,.038],[-.71,.146],[-.92,.31],[-1,.5],[-.92,.69],[-.71,.854],[-.38,.962],[0,1]],f=(z,r,y=3.1)=>[z,r,y-r,y+r,1,0];
  g.loft([f(-18.5,.22,4.3),f(-16.5,.62,4.05),f(-13,1.25,3.6),f(-9,1.80,3.2),f(-6,1.95),f(8,1.95),f(12.5,1.93),f(15,1.72,3.05),f(16.7,1.30,2.9),f(17.8,.78,2.76),f(18.4,.25,2.68)],BL,0,R);
  g.loft([f(-13.2,1.30,3.62),f(-9,1.83,3.21),f(-7,1.965)],col,0,R);
  // ventanillas, parabrisas y puertas
  for(const s of [-1,1]){for(let i=0;i<34;i++){const z=10.6-i*.56;g.cuad([s*1.925,3.36,z-.12],[s*1.925,3.36,z+.12],[s*1.875,3.70,z+.12],[s*1.875,3.70,z-.12],NE,4)}for(const z of [12.2,-8.9]){g.caja(s*1.86,3.15,z,.10,1.75,.85,[.60,.61,.61],0)}g.cuad([s*.10,3.52,17.05],[s*1.02,3.42,16.55],[s*.86,3.92,16.05],[s*.10,4.00,16.5],NE,4);g.cuad([s*1.05,3.42,16.52],[s*1.46,3.36,15.75],[s*1.28,3.84,15.45],[s*.90,3.92,16.0],NE,4)}
  // alas en flecha con diedro, cola y timón
  const ala=(s,a,b,z0,z1,c0,c1,y0,y1,t,c)=>{const P=[[a,y0,z0],[a,y0,z0-c0],[b,y1,z1-c1],[b,y1,z1]].map(([x,y,z])=>[x*s,y,z]),U=P.map(([x,y,z],i)=>[x,y+(i<2?t:t*.4),z]);g.cuad(...U,c,0);g.cuad(...P,c,0);for(let i=0;i<4;i++){const j=(i+1)%4;g.cuad(P[i],P[j],U[j],U[i],c,0)}};
  for(const s of [-1,1]){ala(s,1.2,17,4.6,-4.4,6.6,1.7,2.1,3.7,.42,[.62,.63,.64]);ala(s,16.9,17.4,-4.6,-5.4,1.5,.7,3.75,5.6,.10,col);ala(s,.5,6.3,-13.2,-16.4,3.4,1.4,4.3,4.9,.20,[.62,.63,.64]);
    g.cil([s*5.6,1.75,1.2],[s*5.6,1.75,4.6],.78,1.02,20,BL);g.cil([s*5.6,1.75,4.62],[s*5.6,1.75,4.66],.86,.86,20,NE);g.cil([s*5.6,1.75,-.6],[s*5.6,1.75,1.2],.42,.72,16,GR);g.caja(s*5.6,2.55,1.9,.24,.65,3.2,[.60,.61,.61]);
    for(const z of [-1.2,-2.2])g.cil([s*2.7-.18,.55,z],[s*2.7+.18,.55,z],.55,.55,16,NE);g.cil([s*2.7,.55,-1.7],[s*2.4,2.4,-1.7],.12,.14,8,GR)}
  {const c=col,F=[[-11.6,5.0],[-17.0,4.55],[-19.4,10.6],[-17.0,10.6]],a=F.map(([z,y])=>[.16,y,z]),b=F.map(([z,y])=>[-.16,y,z]);g.cuad(...a,c,0);g.cuad(...b,c,0);for(let i=0;i<4;i++){const j=(i+1)%4;g.cuad(a[i],a[j],b[j],b[i],c,0)}}
  for(const s of [-.22,.22])g.cil([s-.1,.42,13.4],[s+.1,.42,13.4],.42,.42,14,NE);g.cil([0,.42,13.4],[0,1.7,13.4],.09,.11,8,GR);
  g.caja(0,1.12,0,.24,.10,.24,[1,.05,.03],5);for(const [s,q] of [[-1,[.05,.9,.2]],[1,[1,.05,.03]]])g.caja(s*17.2,3.95,-5,.14,.10,.3,q,5);return g}
// Terminal: cubierta curva en voladizo, vidrio de piso a techo y columnas en V
function terminal(){const g=new G(),L=TER.l/2,W=TER.w/2,n=20,H=t=>9.6+3.4*sin(t*PI*.86+.22);
  for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,x0=-W-3+t0*(2*W+13),x1=-W-3+t1*(2*W+13),y0=H(t0),y1=H(t1);g.cuad([x0,y0,L+3],[x1,y1,L+3],[x1,y1,-L-3],[x0,y0,-L-3],[.66,.67,.66],0);g.cuad([x0,y0-.45,-L-3],[x1,y1-.45,-L-3],[x1,y1-.45,L+3],[x0,y0-.45,L+3],[.52,.40,.26],2);for(const s of [-1,1])g.cuad([x0,y0-.45,s*(L+3)],[x1,y1-.45,s*(L+3)],[x1,y1,s*(L+3)],[x0,y0,s*(L+3)],[.60,.61,.60],0)}
  const y=x=>H((x+W+3)/(2*W+13))-.4;for(const s of [-1,1]){const X=s*W,Y=y(X);g.cuad([X,.5,L],[X,.5,-L],[X,Y,-L],[X,Y,L],VD,4);g.caja(X,.25,0,.5,.5,TER.l,[.42,.42,.41],2);for(let z=-L;z<=L+.1;z+=5)g.caja(X+s*.10,Y/2,z,.24,Y,.16,[.56,.57,.57]);for(const h of [3.4,6.4])g.caja(X+s*.08,h,0,.18,.14,TER.l,[.56,.57,.57]);
    for(let i=0;i<8;i++){const a=-W+i*W/4,b=a+W/4;g.cuad([a,0,s*L],[b,0,s*L],[b,y(b),s*L],[a,y(a),s*L],[.58,.57,.54],2)}}
  for(let z=-L+10;z<L;z+=20)for(const s of [-1,1])g.cil([W+4.2,0,z],[W+6.6,y(W+6.6),z+s*4.4],.17,.13,10,[.62,.63,.63]);
  g.caja(W+4.6,.08,0,9,.16,TER.l+6,[.46,.45,.43],2);for(const z of [-45,0,45]){g.caja(W+.16,1.45,z,.10,2.7,5.2,[.10,.20,.22],4);g.caja(W+1.1,2.95,z,2.2,.16,6,[.10,.12,.14])}
  // muelle de embarque hacia la plataforma con mangas
  g.caja(-W-9,5.2,0,18,3.2,6,[.60,.61,.60]);g.caja(-W-9,5.4,0,18.1,1.5,6.06,VD,4);for(const x of [-W-5,-W-14])g.cil([x,0,0],[x,3.6,0],.45,.45,12,[.44,.44,.43],2);
  for(const z of [-45,45]){g.caja(-W-7,4.4,z,14,2.7,2.6,[.55,.56,.57]);g.caja(-W-14.5,4.4,z,2.6,3.0,3.2,GR);g.cil([-W-12,0,z],[-W-12,3.1,z],.32,.32,10,GR)}return g}
function torre(){const g=new G();g.cil([0,0,0],[0,25,0],2.6,2.1,20,[.60,.59,.56],2);g.cil([0,25,0],[0,27,0],2.2,4.2,20,[.50,.50,.49],2);g.cil([0,27,0],[0,30.2,0],3.9,4.6,20,VD,4);for(let i=0;i<10;i++){const a=i*PI/5;g.cil([cos(a)*3.95,27,sin(a)*3.95],[cos(a)*4.65,30.2,sin(a)*4.65],.08,.08,6,[.60,.61,.61])}g.cil([0,30.2,0],[0,30.9,0],5.0,4.6,20,[.62,.63,.62]);g.cil([0,30.9,0],[0,36,0],.10,.04,6,GR);g.caja(0,36.1,0,.3,.3,.3,[1,.05,.03],5);return g}
function hangar(){const g=new G(),n=16,R=17,L=21;for(let i=0;i<n;i++){const a=i*PI/n,b=(i+1)*PI/n,p=t=>[cos(t)*R,2.5+sin(t)*9.5];const [x0,y0]=p(a),[x1,y1]=p(b),c=i%2?[.52,.54,.55]:[.47,.49,.50];g.cuad([x0,y0,L],[x0,y0,-L],[x1,y1,-L],[x1,y1,L],c);g.cuad([x0,2.5,-L],[x1,2.5,-L],[x1,y1,-L],[x0,y0,-L],[.44,.46,.47]);if(abs((x0+x1)/2)>13.5||y0>9)g.cuad([x0,y0>9&&abs(x0)<13.5?9:2.5,L],[x1,y1>9&&abs(x1)<13.5?9:2.5,L],[x1,y1,L],[x0,y0,L],[.44,.46,.47])}for(const s of [-1,1])g.caja(s*R,1.25,0,.3,2.5,L*2,[.44,.46,.47]);return g}

export class Aeropuerto{
  constructor(g,{pon,mundo,muros,mat}){this.g=g;
    // pavimentos y pintura
    const P=[],C=[],L=[],N=[],I=[],q=(x0,z0,x1,z1,c,y,pz=10,px=10)=>{const nx=Math.ceil((x1-x0)/px),nz=Math.ceil((z1-z0)/pz);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=x0+(x1-x0)*i/nx,b=x0+(x1-x0)*(i+1)/nx,d=z0+(z1-z0)*j/nz,e=z0+(z1-z0)*(j+1)/nz,k=P.length/3;for(const [x,z] of [[a,d],[a,e],[b,e],[b,d]]){P.push(x,alt(x,z)+y,z);N.push(0,1,0);C.push(...c);L.push(0)}I.push(k,k+1,k+2,k,k+2,k+3)}};
    const AS=[.105,.106,.11],CO=[.33,.325,.31],BP=[.66,.66,.63],AM=[.60,.40,.05],X=PIS.x,W=PIS.w/2;
    q(X-W-7,PIS.z0-60,X+W+7,PIS.z1+20,[.16,.16,.155],.05);q(X-W,PIS.z0,X+W,PIS.z1,AS,.07);q(ROD.x-ROD.w/2,PIS.z0+40,ROD.x+ROD.w/2,PIS.z1,AS,.07);for(const z of [PIS.z0+50,-3100,-2300,PIS.z1-12])q(X+W,z-12,ROD.x-ROD.w/2,z+12,AS,.068);
    q(PLA.x0,PLA.z0,PLA.x1,PLA.z1,CO,.065);
    const r=.095;for(const s of [-1,1])q(X+s*(W-1)-.45,PIS.z0,X+s*(W-1)+.45,PIS.z1,BP,r);for(let z=PIS.z0+130;z<PIS.z1-130;z+=50)q(X-.45,z,X+.45,z+30,BP,r);
    for(const [z,s] of [[PIS.z0+8,1],[PIS.z1-8,-1]]){for(let i=0;i<12;i++){const x=X+(i-5.5)*3.3+(i<6?-1.2:1.2);q(x-.9,min(z,z+s*30),x+.9,max(z,z+s*30),BP,r)}for(const k of [-1,1])for(const d of [300,150])q(X+k*9-(d===300?3:1.4),min(z+s*d,z+s*(d+45)),X+k*9+(d===300?3:1.4),max(z+s*d,z+s*(d+45)),BP,r)}
    q(ROD.x-.12,PIS.z0+50,ROD.x+.12,PIS.z1-12,AM,r);for(const z of [PIS.z0+50,-3100,-2300,PIS.z1-12])q(X+W-10,z-.12,ROD.x,z+.12,AM,r);for(const z of [-1615,-1525,-1435,-1345]){q(ROD.x,z-.12,-2530,z+.12,AM,r)}
    const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(P,3));e.setAttribute('normal',new T.Float32BufferAttribute(N,3));e.setAttribute('color',new T.Float32BufferAttribute(C,3));e.setAttribute('aLuz',new T.Float32BufferAttribute(L,1));e.setIndex(I);const m=new T.Mesh(e,g.matObj);m.receiveShadow=true;g.esc.add(m);
    // edificios
    const yT=alt(TER.x,TER.z)+.05,sol=(x,z,h,a,b,H)=>muros(mundo(x,z,h),[[-a,-b],[a,-b],[a,b],[-a,b]],alt(x,z)+H);
    pon(terminal(),TER.x,TER.z,0,yT);sol(TER.x,TER.z,0,TER.w/2,TER.l/2,10);for(let z=-65;z<75;z+=20)fijo(TER.x+TER.w/2+4.2,TER.z+z,.3,4);
    pon(torre(),-2520,-1735,0);fijo(-2520,-1735,2.7,26);for(const z of [-1790,-1840]){pon(hangar(),-2580,z,-PI/2);const W_=mundo(-2580,z,-PI/2);muros(W_,[[-17,-21],[-16.6,-21],[-16.6,21],[-17,21]],yT+9);muros(W_,[[16.6,-21],[17,-21],[17,21],[16.6,21]],yT+9);muros(W_,[[-17,-21],[17,-21],[17,-20.6],[-17,-20.6]],yT+9)}
    // letrero sobre la fachada
    {const c=document.createElement('canvas');c.width=2048;c.height=128;const x=c.getContext('2d');x.fillStyle='#f2efe6';x.textAlign='center';x.textBaseline='middle';x.font='600 84px "Barlow Condensed",sans-serif';x.letterSpacing='6px';x.fillText('AEROPUERTO ALFONSO BONILLA ARAGÓN',1024,66);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const l=new T.Mesh(new T.PlaneGeometry(46,2.9),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.35}));l.position.set(TER.x+TER.w/2+.45,yT+7.9,TER.z);l.rotation.y=PI/2;g.esc.add(l)}
    // aviones parqueados y el que opera
    const LB=[[.02,.12,.30],[.42,.05,.04],[.03,.22,.14]];this.G=LB.map(c=>avion(c));for(const [i,z] of [[0,-1435],[1,-1525],[2,-1615]]){const x=-2527;pon(this.G[i],x,z,PI/2,alt(x,z)+.07);const W_=mundo(x,z,PI/2);muros(W_,[[-1.6,-16],[1.6,-16],[1.6,17.5],[-1.6,17.5]],alt(x,z)+5);for(const s of [-1,1]){fijo(...W_(s*2.7,-1.7),.8,2.6);fijo(...W_(s*5.6,2.8),1.1,2.9)}}
    this.a=new T.Mesh(this.G[0].geo(),mat);this.a.castShadow=true;g.esc.add(this.a);this.t=20;this.rel()}
  rel(){this.y0=alt(PIS.x,-2600)+.07}
  // Un avión que despega al norte, da la vuelta, aterriza y regresa por la calle de rodaje
  paso(dt,J){const a=this.a,X=PIS.x,Y=this.y0;let t=this.t+=dt,x=X,z,y=0,c=0,h=PI,v=0;const D=42,AI=70,AP=52,FR=34,z0=PIS.z1-30;
    if(t<D){const V=2.05*t;z=z0-min(V*t/2,1e9);v=V;const u=max(0,t-34);y=u*u*.9;c=min(.20,max(0,t-32)*.09)}
    else if(t<D+AI){const u=t-D;z=z0-2.05*D*D/2-u*95;y=58+u*22;c=.18;v=95;if(u>32){a.visible=false;this.son(null);return}}
    else if(t<D+AI+AP){const u=t-D-AI,k=1-u/AP;z=-1750+k*72*AP;y=k*k*30+k*190;c=k<.06?.09:.03;v=72}
    else if(t<D+AI+AP+FR){const u=t-D-AI-AP;z=-1750-(72*u-u*u*.88);v=72-1.76*u;c=max(0,.09-u*.03)}
    else{const zf=-1750-(72*FR-FR*FR*.88),R=[[X,zf],[X,-3100+ -40],[X+30,-3100],[ROD.x-30,-3100],[ROD.x,-3070],[ROD.x,PIS.z1-42],[ROD.x-30,PIS.z1-12],[X+30,PIS.z1-12],[X,PIS.z1-30]];if(zf<-3140)R.splice(1,1);
      if(!this.R){this.R=R;this.s=0}let s=this.s,i=1;const cer=J&&!J.lejos&&hypot(J.x-a.position.x-sin(a.rotation.y)*24,J.z-a.position.z-cos(a.rotation.y)*24)<13;if(!cer)this.s=s+=dt*12;else this.t-=dt;for(;i<R.length;i++){const l=hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]);if(s<l){x=R[i-1][0]+(R[i][0]-R[i-1][0])*s/l;z=R[i-1][1]+(R[i][1]-R[i-1][1])*s/l;h=Math.atan2(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]);break}s-=l}if(i>=R.length){this.R=null;this.t=0;x=X;z=z0}v=12;const dh=Math.atan2(sin(h-a.rotation.y),cos(h-a.rotation.y));h=a.rotation.y+max(-dt*.45,min(dt*.45,dh))}
    a.visible=true;a.position.set(x,Y+y,z);a.rotation.order='YXZ';a.rotation.set(-c,h,0);a.updateMatrix();
    if(J){const d=hypot(x-J.x,z-J.z,y);this.son(d,v,x-J.x,z-J.z);if(y<3&&v>25&&d<9&&!this.go){this.go=1;setTimeout(()=>this.go=0,4000);const g=this.g;g.J.salud=min(g.J.salud,1);g.hud.aviso('¡Pista activa!','Casi te lleva un avión',3,'mal')}}}
  son(d,v=0,dx=0,dz=0){const g=this.g;g.son.turbina?.(d>2600?null:d,v>14?1:.35,{x:g.J.x+dx,y:g.J.y+Math.sqrt(max(4,d*d-dx*dx-dz*dz)),z:g.J.z+dz})}
}

// ── Interior ──
const LI=0,ME=5,MR=7,LU=4,PA=3,OR=[.62,.42,.10];
export function aero(I,d){const g=I.g,J=g.J,s=new Sala(34,20,6.2,{pared:[.68,.69,.68],piso:[[.58,.58,.56],MR],zocalo:AZ,techo:[.50,.38,.24],pw:4.2,ph:2.8}),G_=s.g;
  // costillas de madera en curva y ventanal a la plataforma
  for(let i=0;i<=11;i++){const x=-16.5+i*3;let a=null;for(let k=0;k<=12;k++){const t=k/12,q=[x,4.7+1.35*sin(t*PI),-9.9+t*19.8];if(a)G_.cil(a,q,.09,.09,6,[.34,.19,.08],MA_);a=q}}
  s.cuadro(0,2.5,-10,0,30,3.6,[.62,.76,.90],LU,GR);for(let i=-7;i<=7;i++)G_.caja(i*2.1,2.5,-9.9,.10,3.7,.10,GR,ME);
  // registro
  for(let i=0;i<4;i++){const x=-14+i*3.1;s.mostrador(x,-5.2,2.4,.8,1.08,AZ,[.72,.73,.72],LI);G_.caja(x+.5,1.34,-5.3,.5,.34,.05,NE,ME);s.letra(['A1','A2','A3','A4'][i],x,2.55,-5.4,0,.8,.42,'#0f2a40','#f4d35e');if(i<3)s.p(x,-6.2,0,['mujer','joven','chica'][i],{at:1})}
  for(let i=0;i<5;i++){const x=-14.8+i*2.4;s.cil(x,0,-2.6,1,.035,GR,ME,.035,8);if(i<4)G_.caja(x+1.2,.92,-2.6,2.4,.05,.02,[.05,.15,.35],LI)}
  // tablero de vuelos
  const H=['CAR · Cartagena','BOG · Bogotá','ADZ · San Andrés','MDE · Medellín','MIA · Miami','MAD · Madrid'],h0=g.hora|0;G_.caja(1.5,3.75,-6.3,8.4,2.5,.16,NE,ME);for(const x of [-2.4,5.4])s.cil(x,0,-6.3,5,.07,GR,ME,.07,8);s.letra('SALIDAS',1.5,4.72,-6.2,0,8,.36,'#0c0d10','#f4d35e');H.forEach((q,i)=>s.letra(`${String((h0+1+i)%24).padStart(2,'0')}:${['10','25','40','05','50','15'][i]}   ${q}   ${['A tiempo','Embarcando','Demorado','A tiempo','A tiempo','Cancelado'][i]}`,1.5,4.36-i*.32,-6.2,0,8,.29,'#0c0d10',i===5||i===2?'#ff8d6b':'#e8ecec'));
  // sillas de espera con gente y maletas
  for(const z of [.2,2.0])for(let i=0;i<7;i++)s.silla(-4+i*.95,z,z<1?2:0,[.06,.08,.10],ME);const mal=(x,z,c)=>{s.cil(x,0,z,.01,.01,NE,ME,.01,4,0);G_.caja(x,.36,z,.40,.58,.24,c,LI,.94);G_.caja(x,.80,z,.24,.32,.03,GR,ME)};mal(-3.4,-.8,[.50,.06,.05]);mal(-1.2,3.0,[.05,.22,.35]);mal(1.0,-.9,[.55,.42,.06]);mal(-9.6,-1.5,[.10,.12,.13]);mal(-6.8,-1.4,[.30,.08,.25]);
  s.p(-4,.22,2,'senora',{ps:6});s.p(-1.15,1.98,0,'joven',{ps:6});s.p(.75,.22,2,'senor',{ps:6});s.p(-9.1,-1.6,2,'chica');s.p(-6.3,-1.5,2,'vecino');s.p(4.6,-1.8,1,'mujer',{ps:7});s.p(5.8,-1.7,3,'estud',{ps:7});
  // cafetería y recuerdos
  s.cil(12.4,0,-3.4,1.05,1.6,[.30,.15,.06],LI,1.6,28);G_.cil([12.4,1.05,-3.4],[12.4,1.11,-3.4],1.72,1.72,28,[.70,.68,.62],MR);s.p(12.4,-5.6,0,'mujer',{at:1});s.letra('Café del Valle',12.4,3.1,-6.6,0,3.4,.6,'#3a1c08','#f6e7c8');G_.caja(12.4,3.1,-6.7,3.7,.8,.10,[.20,.10,.04],LI);for(const x of [10.7,14.1])s.cil(x,0,-6.7,3.4,.05,GR,ME,.05,8);
  s.estante(14.6,4.2,.7,4.4,1.9,4,[.30,.17,.08]);s.mostrador(11.4,6.0,2.4,.7,1.02,OR,[.72,.70,.64],LI);s.p(11.4,6.9,2,'senora',{at:1});s.letra('Recuerdos del Valle',16.93,2.9,4.2,-PI/2,4,.5,'#123c2a','#f2c230');
  s.mostrador(-13,5.2,3.2,.7,1.05,[.55,.40,.03],[.72,.70,.64],LI);s.p(-13,6.1,2,'joven',{at:1});s.letra('Taxis y transporte',-13,2.5,6.0,PI,3.2,.45,'#1a1a1a','#f4c21a');G_.caja(-13,2.5,6.06,3.5,.65,.08,NE,LI);
  for(const x of [-12,-4,4,12])for(const z of [-3,4])s.lamp(x,z,2.4,.3,4.6);s.mata(-16,8.6,2);s.mata(16,8.6,2);s.mata(4.5,8.8,1.8);
  s.punto(-10.9,-3.9,'Preguntar por los vuelos',()=>I.dice('Mostrador',['El de Bogotá ya está embarcando.','San Andrés sale demorado. Allá está lloviendo.','Sin cédula no hay viaje, señor.','El de Madrid lo cancelaron. Otra vez.'][Math.random()*4|0],4),{r:1.7});
  s.punto(12.4,-1.2,'Tinto y pandebono · $ 9.000',()=>I.compra('Tinto y pandebono',9000,30),{r:1.6});
  s.punto(11.4,5.0,'Comprar un recuerdo',()=>{const P=g.vida.pro;I.menu('Recuerdos del Valle','«Lleve algo para la abuela.»',[{n:'Manjar blanco en mate',d:'Recupera 45 de salud',p:16000,f:()=>{J.salud=min(100,J.salud+45)}},{n:'Sombrero vueltiao pequeño',d:'Para la repisa de la abuela',p:35000,no:!!P.somb,ya:P.somb?'Ya lo tienes':'',f:()=>{P.somb=1;g.hud.nota('Recuerdo para la abuela')}}])},{r:1.6});
  s.punto(-6,-1,'Ayudar con las maletas',()=>{if(!I.puede('mal',3))return I.dice('Viajero','Ya me ayudaron, gracias. Más tarde llega otro vuelo.',4);I.barra({titulo:'Subir maletas a la banda',n:7,ancho:.20,vel:2.5,pausa:.35,alTocar:b=>{b?g.son.clic?.(0,500,.10):g.son.seco()},alFin:k=>{I.uso('mal');const p=k*5000;J.dinero+=p;g.hud.aviso(k>4?'Buen maletero':'Se te cayeron varias','+ '+pesos(p),3,k>4?'oro':'');g.guarda()}})},{r:1.7});
  s.punto(-13,4.2,'Recoger un pasajero',()=>{if(g.mis.act)return I.dice('Despachador','Termine primero lo que está haciendo.',3);pasajero(g)},{r:1.7});s.paz=1;return s}
const MA_=2;
const DEST=[['Unicentro',[-1157,-1390]],['la Terminal',[-92,-1060]],['el Parque Bolívar',[60,10]],['el Estadio',[-640,-14]],['el Hospital',[206,-973]],['Zamorano',[650,-2897]]];
// Carrera con pasajero recién llegado: paga por distancia y por no golpear el carro
export function pasajero(g){g.ints.sale();const J=g.J,m=g.mis,[n,p]=DEST[Math.random()*DEST.length|0],D=hypot(p[0]-J.x,p[1]-J.z),pago=Math.round((26000+D*14)/1000)*1000;m.arranca({id:'aer_',turno:1,n:'Pasajero del aeropuerto',x:J.x,z:J.z,ini:()=>guion(m,pago,[pasos(m).maneja('sedan',[J.x,J.z],p,n,{sube:'Súbete al carro. El pasajero ya puso las maletas',obj:'Lleva al pasajero a '+n,t:100+D*.11,dmg:55,ay:'«¡Joven, las maletas!»',mal:'El pasajero se bajó del susto'})])})}
