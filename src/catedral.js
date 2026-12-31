// Interior de la Catedral del Palmar, hecho a ojo con fotos públicas de la nave, el altar y el púlpito:
// seis tramos con bóveda de arista, crucero con cúpula, transepto con rosetones y ábside pintado. Medidas aproximadas.
import * as T from 'three';
import {G} from './vehiculos.js';
import {Sala} from './salas.js';
import {material} from './interiores.js';
import {ropa} from './gente.js';
import {alt} from './datos.js';
const {sin,cos,PI,min,max,sqrt,abs,hypot,atan2,random:az}=Math;
const LI=0,MA=2,PA=3,LU=4,ME=5,VT=6,MR=7,TE=11;
const CL=[.76,.72,.64],CL2=[.70,.655,.57],TR=[.60,.47,.32],OR=[.66,.47,.13],MB=[.78,.76,.71],MV=[.42,.50,.45],MD=[.135,.045,.028],NG=[.03,.03,.035],VE=[.055,.115,.085],RO=[.40,.03,.035];
const R=5,YS=9,ZC=-12.5,PZ=[25.5,20,14.5,9,3.5,-2,-7.5],MISAS=[7,12,18],DURA=1.4;
// superficie curva suave: F(u,v) da el punto; col puede ser una función de (u,v)
function sup(g,F,nu,nv,col,k=PA){const P=[],N=[],e=1e-3,id=(i,j)=>i*(nv+1)+j;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu,p=F(u,j/nv),v=max(.02,min(.98,j/nv)),a=F(max(0,u-e),v),b=F(min(1,u+e),v),c=F(u,max(0,v-e)),d=F(u,min(1,v+e)),x=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],y=[d[0]-c[0],d[1]-c[1],d[2]-c[2]],n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],l=hypot(...n)||1;P.push(p);N.push(n.map(q=>q/l))}
  const f=typeof col==='function';for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)for(const [a,b] of [[i,j],[i+1,j],[i+1,j+1],[i,j],[i+1,j+1],[i,j+1]]){const q=id(a,b);g.p.push(...P[q]);g.n.push(...N[q]);g.c.push(...(f?col(a/nu,b/nv):col));g.l.push(k)}}
const tubo=(g,P,r,c,k=LI,n=6)=>{for(let i=1;i<P.length;i++)g.cil(P[i-1],P[i],r,r,n,c,k,false)};
const linea=(F,n)=>Array.from({length:n+1},(_,i)=>F(i/n));
// Vitral redondo y su aro, sobre una pared que mira a x (e='x') o a z
function roseton(g,x,y,z,r,e){const P=(q,l,d=0)=>e==='x'?[x+d,y+sin(q)*l,z+cos(q)*l]:[x+cos(q)*l,y+sin(q)*l,z+d],s=e==='x'?-Math.sign(x):-Math.sign(z);sup(g,(u,v)=>P(u*2*PI,.02+v*r,s*.03),28,2,[1,1,1],VT);tubo(g,linea(u=>P(u*2*PI,r,s*.05),28),r*.10,TR);tubo(g,linea(u=>P(u*2*PI,r*.36,s*.05),16),r*.045,CL);for(let i=0;i<8;i++)tubo(g,[P(i*PI/4,r*.36,s*.05),P(i*PI/4,r,s*.05)],r*.035,CL)}
// Ventana de medio punto encendida por el día
function ventana(g,x,y,z,w,h,e){const s=e==='x'?-Math.sign(x):-Math.sign(z)||1,P=(a,b,d)=>e==='x'?[x+s*d,y+b,z+a]:[x+a,y+b,z+s*d];g.cuad(P(-w/2,0,.03),P(w/2,0,.03),P(w/2,h,.03),P(-w/2,h,.03),[1,1,1],VT);sup(g,(u,v)=>P(cos(u*PI)*w/2*v,h+sin(u*PI)*w/2*v,.03),12,1,[1,1,1],VT);tubo(g,[P(-w/2,0,.05),P(-w/2,h,.05),...linea(u=>P(-cos(u*PI)*w/2,h+sin(u*PI)*w/2,.05),12),P(w/2,0,.05),P(-w/2,0,.05)],.06,TR)}
const estrella=(g,x,z,r,c)=>{for(let i=0;i<5;i++){const a=i*2*PI/5-PI/2,b=a+PI/5,q=a-PI/5,P=(t,l)=>[x+cos(t)*l,.016,z+sin(t)*l];g.tri([x,.016,z],P(b,r*.42),P(a,r),c,MR);g.tri([x,.016,z],P(a,r),P(q,r*.42),c,MR)}};

export function catedral(I,d){const W=21,L=60,s=new Sala(W,L,YS,{pared:CL,piso:[[.60,.55,.45],MR],boveda:1,pw:3.2,ph:4.6,zocalo:[.34,.27,.18]}),g=s.g,a=W/2,b=L/2;
  // ── Pilares y arcos de la nave ──
  const pilar=(k,z)=>{const x=k*5.65;s.c(x,0,z,1.5,.55,1.5,MB,MR);g.caja(x,4.75,z,1.3,8.5,1.3,CL,PA);g.caja(k*4.94,4.75,z,.18,8.5,.78,CL2,PA);for(const [y,h,w] of [[5.05,.12,1.46],[5.20,.20,1.56]])g.caja(x,y,z,w,h,w,h>.15?TR:CL,LI);g.caja(k*4.90,8.02,z,.34,.34,.98,OR,LI);g.caja(k*4.88,8.24,z,.42,.12,1.10,CL)};
  for(const k of [-1,1]){for(const z of [...PZ,-17.5])pilar(k,z);
    for(let i=0;i<7;i++){const z0=i?PZ[i-1]:b,z1=PZ[i],lo=i?z0-.65:z0,hi=z1+.65,zc=(lo+hi)/2,r=(lo-hi)/2,A=u=>[5.35+sin(u*PI)*r,zc-cos(u*PI)*r];
      for(const x of [5.15,6.15])sup(g,(u,v)=>{const [y,z]=A(u);return [k*x,y+(YS-y)*v,z]},18,1,CL,PA);sup(g,(u,v)=>{const [y,z]=A(u);return [k*(5.15+v),y,z]},18,1,CL2,PA);
      sup(g,(u,v)=>[k*5.12,5.35+sin(u*PI)*(r+.30*v),zc-cos(u*PI)*(r+.30*v)],18,1,TR,LI);tubo(g,linea(u=>[k*5.10,5.35+sin(u*PI)*(r+.32),zc-cos(u*PI)*(r+.32)],18),.045,CL);
      g.caja(k*5.11,5.35+r+.12,zc,.16,.62,.42,CL,LI)}
    // entablamento corrido, con su filo dorado
    for(const [y,h,p,c] of [[8.52,.16,.12,CL2],[8.66,.10,.22,OR],[8.84,.24,.34,CL],[8.99,.06,.44,TR]])g.caja(k*(5.15-p/2),y,(b-7.5)/2,p,h,b+7.5,c,LI);
    // nave lateral: bóveda corrida, cuadros, ventanas redondas y pilastras
    const X=8.32,h=2.19,yL=x=>7.52+1.15*sqrt(max(0,1-((x-X)/h)**2));sup(g,(u,v)=>{const x=X-h*cos(u*PI);return [k*x,yL(x),b+(-7.5-b)*v]},16,14,CL,PA);
    for(const z of PZ){tubo(g,linea(u=>{const x=X-h*cos(u*PI);return [k*x,yL(x)-.03,z]},16),.13,TR);g.caja(k*(a-.09),3.7,z,.18,7.4,.6,CL2,PA);g.caja(k*(a-.12),7.38,z,.26,.22,.8,OR)}
    sup(g,(u,v)=>{const x=X-h*cos(u*PI),y=yL(x);return [k*x,y+(YS-y)*v,-7.5]},16,1,CL,PA);
    for(let i=1;i<7;i++){const z=(PZ[i-1]+PZ[i])/2;roseton(g,k*(a-.01),6.05,z,.62,'x');if(k<0&&i===3||k>0&&(i===2||i===4))continue;for(const e of [-.72,.72]){const c=[[.16,.11,.07],[.08,.11,.15],[.17,.07,.05]][(i+(e>0?1:0))%3],P=(q,y,p)=>[k*(a-p),y,z+e+q];g.caja(k*(a-.05),2.75,z+e,.10,2.1,1.16,OR,LI);sup(g,(u,v)=>P(cos(u*PI)*.58*v,3.8+sin(u*PI)*.58*v,.10),12,1,OR,LI);g.caja(k*(a-.115),2.75,z+e,.03,2.0,.98,c,LI);sup(g,(u,v)=>P(cos(u*PI)*.49*v,3.75+sin(u*PI)*.49*v,.13),12,1,c,LI);/* figura pintada */sup(g,(u,v)=>P((u-.5)*2*(.34-.20*v),1.85+1.35*v,.14),6,6,(u,v)=>v>.8?[.36,.22,.15]:u<.5?[.30,.10,.08]:[.12,.17,.30],LI);sup(g,(u,v)=>P(cos(u*2*PI)*.13*v,3.36+sin(u*2*PI)*.15*v,.145),10,1,[.42,.27,.18],LI);tubo(g,linea(u=>P(cos(u*2*PI)*.22,3.38+sin(u*2*PI)*.22,.145),14),.012,OR)}}}
  // ── Bóveda central: cañón con lunetos, nervios y ventanas altas ──
  const canon=x=>YS+sqrt(max(0,R*R-x*x));
  for(let i=0;i<7;i++){const z0=i?PZ[i-1]:b,z1=PZ[i],zc=(z0+z1)/2,hb=(z0-z1)/2*.82,ht=3.2,lu=q=>abs(q)<hb?YS+ht*sqrt(1-(q/hb)**2):0;
    sup(g,(u,v)=>{const x=-cos(u*PI)*R,z=z0+(z1-z0)*v;return [x,max(canon(x),lu(z-zc)),z]},36,20,(u,v)=>{const x=-cos(u*PI)*R;return lu(z0+(z1-z0)*v-zc)>canon(x)?CL2:CL},PA);
    for(const k of [-1,1]){sup(g,(u,v)=>{const q=-cos(u*PI)*hb;return [k*R,YS+(lu(q)-YS)*v,zc+q]},18,1,CL,PA);ventana(g,k*R,9.75,zc,1.05,.95,'x');
      tubo(g,linea(u=>{const q=-cos(u*PI)*hb*.999,y=lu(q)-YS;return [k*sqrt(max(0,R*R-y*y))*.995,YS+y-.03,zc+q]},20),.075,TR);tubo(g,linea(u=>{const q=-cos(u*PI)*hb*.96,y=(lu(q)-YS)*.97;return [k*sqrt(max(0,R*R-y*y))*.985,YS+y-.09,zc+q]},20),.022,OR)}
    g.cil([0,YS+R-.10,zc],[0,YS+R-.02,zc],.34,.5,16,OR);g.cil([0,YS+R-.16,zc],[0,YS+R-.08,zc],.16,.3,14,CL)}
  const faja=(z,w,r=R-.16)=>{sup(g,(u,v)=>[-cos(u*PI)*r,YS+sin(u*PI)*r,z+(v-.5)*w],32,1,CL2,PA);for(const e of [-.5,.5]){sup(g,(u,v)=>[-cos(u*PI)*(r+v*.18),YS+sin(u*PI)*(r+v*.18),z+e*w],32,1,TR,LI);tubo(g,linea(u=>[-cos(u*PI)*(r-.01),YS+sin(u*PI)*(r-.01),z+e*w*.8],32),.025,OR)}};
  for(const z of PZ)faja(z,.74);faja(-17.5,.9);faja(-23,.6);
  // ── Crucero: pechinas, tambor con doce ventanas y cúpula ──
  sup(g,(u,v)=>{const t=u*2*PI,q=min(R/max(1e-6,abs(cos(t))),R/max(1e-6,abs(sin(t)))),r=q+(R*.97-q)*v;return [cos(t)*r,YS+sqrt(max(0,2*R*R-r*r)),ZC+sin(t)*r]},64,8,CL2,PA);
  const an=(r,y,q)=>[cos(q*2*PI)*r,y,ZC+sin(q*2*PI)*r];for(const [y,r,w,c] of [[14.02,4.80,.10,OR],[14.22,4.74,.16,CL],[17.15,4.78,.14,CL],[17.38,4.74,.08,OR]])tubo(g,linea(u=>an(r,y,u),48),w,c);
  sup(g,(u,v)=>an(4.9,14.1+3.2*v,u),48,1,CL,PA);for(let i=0;i<12;i++){const t=i/12,D=(o,y,r=4.86)=>{const q=t+o/(2*PI*4.86);return an(r,y,q)};g.cuad(D(-.5,14.8),D(.5,14.8),D(.5,16.2),D(-.5,16.2),[1,.97,.88],LU);sup(g,(u,v)=>D(cos(u*PI)*.5*v,16.2+sin(u*PI)*.5*v),10,1,[1,.97,.88],LU);tubo(g,[D(-.5,14.8,4.82),D(-.5,16.2,4.82),...linea(u=>D(-cos(u*PI)*.5,16.2+sin(u*PI)*.5,4.82),10),D(.5,14.8,4.82)],.06,TR);const c=(i+.5)/12;g.cil(an(4.76,14.3,c),an(4.76,17.1,c),.13,.11,8,CL2)}
  sup(g,(u,v)=>{const f=v*PI/2*.93;return an(cos(f)*4.85,17.3+sin(f)*5,u)},48,14,(u,v)=>v>.86?OR:[.66-.12*v,.60-.14*v,.50-.16*v],PA);for(let i=0;i<12;i++)tubo(g,linea(u=>{const f=u*PI/2*.93;return an(cos(f)*4.79,17.3+sin(f)*4.94,(i+.5)/12)},12),.075,TR);g.cil([0,22.12,ZC],[0,22.2,ZC],.62,.62,18,[1,.95,.82],LU);
  // ── Transepto: brazos con cañón, rosetón, murales y altar lateral ──
  for(const k of [-1,1]){sup(g,(u,v)=>[k*(R+(a-R)*v),YS+sin(u*PI)*R,ZC-cos(u*PI)*R],32,2,CL,PA);sup(g,(u,v)=>[k*a,YS+sin(u*PI)*R*v,ZC-cos(u*PI)*R*v],32,2,CL,PA);tubo(g,linea(u=>[k*(a-.1),YS+sin(u*PI)*(R-.1),ZC-cos(u*PI)*(R-.1)],32),.12,TR);
    g.caja(k*(a-.10),8.84,ZC,.24,.3,10,TR);roseton(g,k*(a-.01),10.9,ZC,1.45,'x');s.c(k*7.9,0,-17.5,5.2,9,.3,CL,PA);g.caja(k*7.9,8.84,-17.3,5.2,.3,.3,TR);
    // murales claros a lado y lado del altar
    for(const e of [-3,3])sup(g,(u,v)=>[k*(a-.04),2.2+5.2*v,ZC+e+(u-.5)*2.6],40,80,(u,v)=>{const m=.5+.5*sin(u*23+v*9)*sin(v*31-u*11),x=u-.5;let c=v>.60?[.46+.10*m,.52+.08*m,.55+.06*m]:v>.34-.10*x?[.40+.08*m,.42+.08*m,.33+.05*m]:[.46+.08*m,.38+.07*m,.27+.05*m];for(const [X,Y,h,q] of [[-.26,.10,.40,[.42,.16,.11]],[-.02,.12,.50,[.15,.23,.42]],[.24,.08,.38,[.46,.37,.18]]]){const w=.10*(1.15-.55*(v-Y)/h);if(v>Y&&v<Y+h&&abs(x-X)<w)c=q.map(e=>e*(.75+.4*m));if(hypot((x-X)*1.0,(v-Y-h-.045)*2)<.055)c=[.46,.30,.21];else if(hypot((x-X)*1.0,(v-Y-h-.045)*2)<.095&&X===-.02)c=[.70,.55,.22]}return u<.05||u>.95||v<.025||v>.975?TR:c},PA);
    s.c(k*(a-.55),0,ZC,1.1,1.05,3.0,MB,MR);g.caja(k*(a-.55),1.10,ZC,1.2,.07,3.1,[.80,.79,.76],TE);g.caja(k*(a-.22),3.9,ZC,.40,4.6,2.9,k<0?RO:[.50,.36,.15],LI);for(const e of [-1.25,1.25]){g.cil([k*(a-.52),1.6,ZC+e],[k*(a-.52),5.4,ZC+e],.13,.11,10,OR);g.caja(k*(a-.45),5.55,ZC+e,.5,.3,.5,OR)}g.caja(k*(a-.36),5.85,ZC,.6,.3,3.2,OR);g.caja(k*(a-.36),6.5,ZC,.4,1.1,1.5,k<0?RO:OR,LI,.2);g.caja(k*(a-.44),3.75,ZC,.08,2.9,1.75,OR);g.caja(k*(a-.49),3.75,ZC,.04,2.6,1.45,[.09,.08,.09],LI);
    // imagen dentro del marco
    const V=(q,y,p=.52)=>[k*(a-p),y,ZC+q];sup(g,(u,v)=>V((u-.5)*2*(.52-.34*v),2.65+1.75*v),10,10,(u,v)=>v>.84?[.40,.25,.17]:abs(u-.5)<.16+.1*v?[.52,.46,.40]:k<0?[.06,.13,.32]:[.30,.17,.07],LI);tubo(g,linea(u=>V(cos(u*2*PI)*.26,4.36+sin(u*2*PI)*.26),16),.018,OR);for(const e of [-1.1,-.7,.7,1.1]){g.cil([k*(a-.6),1.13,ZC+e],[k*(a-.6),1.45,ZC+e],.035,.03,8,OR,ME);g.cil([k*(a-.6),1.45,ZC+e],[k*(a-.6),1.80,ZC+e],.026,.026,8,[.8,.78,.70]);g.cil([k*(a-.6),1.80,ZC+e],[k*(a-.6),1.86,ZC+e],.014,.002,6,[1,.72,.3],LU)}}
  // ── Presbiterio y ábside ──
  for(const k of [-1,1]){sup(g,(u,v)=>[k*R,YS*v,-17.5-5.5*u],2,1,CL,PA);s.mu.push([k*R,-17.5,k*R,-23,YS]);for(const z of [-20.2,-22.6]){g.caja(k*(R-.10),4.6,z,.2,8.2,.6,MV,MR);g.caja(k*(R-.14),8.3,z,.3,.35,.8,OR)}g.caja(k*(R-.16),8.84,-20.2,.34,.3,5.6,CL)}
  g.caja(4.94,1.75,-19.0,.10,2.5,1.15,MD,MA);g.caja(4.93,3.05,-19.0,.16,.14,1.4,TR);
  sup(g,(u,v)=>[-cos(u*PI)*R,YS+sin(u*PI)*R,-17.5-5.5*v],32,4,(u,v)=>(Math.floor(u*8)+Math.floor(v*4))%2?CL:CL2,PA);
  const ab=(t,y,r=R)=>[-cos(t)*r,y,-23-sin(t)*r];sup(g,(u,v)=>ab(u*PI,YS*v),32,2,CL,PA);for(let i=0;i<10;i++){const p=ab(i*PI/10,0),q=ab((i+1)*PI/10,0);s.mu.push([p[0],p[2],q[0],q[2],YS])}
  for(let i=0;i<=8;i++){const p=ab(.12+i*(PI-.24)/8,0,R-.12);g.cil([p[0],.5,p[2]],[p[0],8.1,p[2]],.20,.17,10,MV,MR);g.cil([p[0],8.1,p[2]],[p[0],8.45,p[2]],.18,.32,10,OR)}for(const [y,r,w,c] of [[8.55,.10,.10,OR],[8.82,.12,.16,CL]])tubo(g,linea(u=>ab(u*PI,y,R-r),32),w,c);for(const t of [.32,.68])for(const o of [0])ventanaAb(g,ab,t*PI,4.4);
  // semicúpula con la pintura: cielo oscuro, resplandor y figuras
  sup(g,(u,v)=>{const t=u*PI,f=v*PI/2;return [-cos(t)*cos(f)*R,YS+sin(f)*R,-23-sin(t)*cos(f)*R]},72,36,(u,v)=>{const x=(u-.5)*2*cos(v*1.4),y=v,h=hypot(x*1.25,(y-.40)*1.5),lz=Math.exp(-h*h*9),n=.5+.5*sin(u*31+sin(v*17)*2.4)*sin(v*23+u*7);let c=[.055+.55*lz+.03*n,.045+.36*lz+.025*n,.045+.11*lz+.022*n];const m=abs(x)<.075+.10*(.52-y)&&y>.16&&y<.52;if(m)c=abs(x)<.035?[.45,.40,.36]:[.05,.10,.30];if(hypot(x,y-.555)<.035)c=[.42,.27,.18];for(const [fx,fy,q] of [[-.42,.20,[.30,.08,.05]],[.42,.20,[.10,.16,.10]],[-.62,.14,[.20,.14,.06]],[.62,.14,[.24,.10,.12]],[-.25,.13,[.12,.10,.20]],[.25,.13,[.26,.18,.08]]]){if(abs(x-fx)<.055&&abs(y-fy)<.10)c=q;if(hypot(x-fx,y-fy-.12)<.026)c=[.36,.22,.15]}if(y<.07+.03*sin(u*40))c=[.12+.05*n,.10+.04*n,.08+.03*n];return c},PA);
  // gradas de mármol
  for(let i=0;i<3;i++){const z1=-17.2-i*.45,h=.17*(i+1);g.caja(0,h/2,(z1-23)/2,10,h,z1+23,MB,MR);s.pl.push([-5,5,-28,z1,h])}g.cil([0,.02,-23],[0,.51,-23],5,5,32,MB,MR);const y=.51;
  sup(g,(u,v)=>[(u-.5)*2.2,.018+(v>.5?0:0),-17-v*.01],1,1,RO,TE);g.caja(0,y+.008,-20.2,2.2,.016,3.9,RO,TE);
  // balaustrada con puertas de hierro abiertas
  for(const k of [-1,1]){const x0=1.35,x1=4.85,xm=(x0+x1)/2,z=-16.35;g.caja(k*xm,.08,z,x1-x0,.16,.34,MB,MR);g.caja(k*xm,.92,z,x1-x0+.1,.13,.38,MB,MR);for(let x=x0+.34;x<x1-.2;x+=.27){g.cil([k*x,.16,z],[k*x,.42,z],.05,.095,8,MB,MR,false);g.cil([k*x,.42,z],[k*x,.86,z],.095,.05,8,MB,MR,false)}for(const x of [x0+.1,xm,x1-.1])g.caja(k*x,.5,z,.3,.86,.32,MB,MR);s.solido(...(k<0?[-x1,-x0]:[x0,x1]),z-.18,z+.18,.98);for(let i=0;i<=5;i++)g.cil([k*(x0-.03),.1,z-.1-i*.2],[k*(x0-.03),.86,z-.1-i*.2],.012,.012,5,NG,ME);for(const h of [.12,.5,.86])g.caja(k*(x0-.03),h,z-.6,.025,.025,1.05,NG,ME)}
  // altar, sede, ambón, banderas y flores
  s.c(0,y,-20.9,2.8,.93,1.0,MB,MR);g.caja(0,y+.96,-20.9,3.1,.07,1.2,[.82,.81,.78],TE);g.caja(0,y+.70,-20.36,3.0,.48,.02,[.82,.81,.78],TE);g.caja(0,y+.68,-20.345,.5,.44,.02,OR,LI);for(const x of [-1.2,1.2]){g.cil([x,y+1,-20.9],[x,y+1.35,-20.9],.03,.03,8,[.8,.78,.7]);g.cil([x,y+1.35,-20.9],[x,y+1.41,-20.9],.012,.002,6,[1,.72,.3],LU)}
  s.c(2.75,y,-18.75,.5,1.12,.42,MB,MR);g.caja(2.75,y+1.17,-18.78,.62,.05,.5,OR);g.caja(2.75,y+1.22,-18.78,.46,.05,.34,[.80,.78,.72]);s.c(-3.7,y,-21.3,.8,.5,.75,RO,TE);g.caja(-3.7,y+1.25,-21.64,.86,1.6,.12,MD,MA);g.caja(-3.7,y+1.2,-21.57,.64,1.2,.04,RO,TE);
  for(const [x,C] of [[3.9,[[.80,.58,.03],[.03,.08,.36],[.50,.03,.04]]],[-3.9,[[.80,.62,.06],[.80,.79,.75]]]]){g.cil([x,y,-22.6],[x,y+2.9,-22.6],.022,.022,8,OR,ME);C.forEach((c,i)=>{const n=C.length,q=C.length===3?[0,.5,.75,1]:[0,.5,1];for(let j=0;j<6;j++)g.caja(x-Math.sign(x)*(.05+(q[i]+q[i+1])*.17),y+2.0,-22.6+(j-2.5)*.03,(q[i+1]-q[i])*.34,1.5,.012,c,TE)})}
  for(const [x,z,h] of [[-2.2,-19.9,y],[2.0,-20.1,y],[-1.7,-24.9,y+1.55],[1.7,-24.9,y+1.55],[-9.2,-14.7,0],[9.2,-10.3,0]]){g.cil([x,h,z],[x,h+.34,z],.10,.16,10,MB,MR);for(let i=0;i<22;i++){const t=i*2.4,r=.07+.20*((i*7%11)/11),q=h+.42+.30*((i*5%9)/9);g.cil([x+cos(t)*r*.3,h+.3,z+sin(t)*r*.3],[x+cos(t)*r,q,z+sin(t)*r],.008,.008,4,[.05,.17,.05]);g.cil([x+cos(t)*r,q-.03,z+sin(t)*r],[x+cos(t)*r,q+.03,z+sin(t)*r],.05,.02,6,i%3?[.80,.78,.72]:[.62,.10,.16])}}
  templete(g,y);s.solido(-2.6,2.6,-27,-25.4,5);
  // ── Púlpito de mármol con su escalera ──
  {const x=-4.15,z=-7.55;s.cil(x,0,z,.3,.42,MB,MR,.34,8);s.cil(x,.3,z,1.35,.20,MV,MR,.20,12,0);g.cil([x,1.6,z],[x,1.95,z],.22,.72,8,MB,MR);g.cil([x,1.95,z],[x,2.95,z],.68,.70,8,MB,MR);g.cil([x,2.93,z],[x,3.05,z],.80,.80,8,MB,MR);g.cil([x,1.90,z],[x,2.0,z],.78,.78,8,OR);for(let i=0;i<8;i++){const t=(i+.5)*PI/4;g.caja(x+cos(t)*.66,2.45,z+sin(t)*.66,.10,.62,.10,CL2)}for(let i=0;i<9;i++){const X=-8.0+i*.36,h=.21*(i+1);g.caja(X,h-.06,-8.5,.36,.12,.95,MB,MR);for(const e of [-.45,.45]){g.cil([X,h,-8.5+e],[X,h+.72,-8.5+e],.045,.045,6,MB,MR,false)}}for(const e of [-.45,.45]){g.cil([-8.2,.95,-8.5+e],[-4.9,2.88,-8.5+e],.07,.07,6,MB,MR);g.cil([-8.2,.10,-8.5+e],[-4.9,1.95,-8.5+e],.09,.09,6,MB,MR)}s.solido(-8.2,-4.7,-9.0,-8.0,2)}
  // ── Bancas con reclinatorio ──
  s.fila=[];for(let i=0;i<23;i++){const z=21-i*1.15;s.fila.push(z);for(const k of [-1,1]){const x=k*3.1;g.caja(x,.44,z,3.3,.05,.42,MD,MA);g.caja(x,.72,z+.235,3.3,.50,.04,MD,MA);g.caja(x,.98,z+.235,3.36,.05,.10,MD,MA);g.caja(x,.13,z-.47,3.2,.07,.19,[.20,.05,.04],TE);for(const e of [-1.67,1.67]){g.caja(x+e,.50,z+.02,.06,1.0,.52,MD,MA);g.caja(x+e*.96,.06,z-.47,.05,.10,.16,MD,MA)}s.solido(x-1.68,x+1.68,z-.21,z+.27,1.0)}}
  // ── Piso: pasillo claro con franjas verdes y estrellas; losa negra con el monograma ──
  const pi=(x,z,w,l,c,h=.010)=>g.cuad([x-w/2,h,z+l/2],[x+w/2,h,z+l/2],[x+w/2,h,z-l/2],[x-w/2,h,z-l/2],c,MR);pi(0,7,2.5,31,[.70,.66,.57]);for(const k of [-1,1]){pi(k*1.18,7,.16,31,VE,.013);pi(k*.86,7,.05,31,VE,.013)}for(let i=0;i<6;i++){const z=20-i*5.2;if(i%2)for(const [w,l,x,q] of [[1.1,.09,0,1.6],[1.1,.09,0,-1.6],[.09,3.2,.55,0],[.09,3.2,-.55,0]])pi(x,z+q,w,l,[.30,.32,.30],.014);else estrella(g,0,z,.72,VE)}
  pi(0,-13.2,3.4,2.7,[.022,.022,.026],.012);for(let i=0;i<32;i++){const t=i*PI/16,r=i%2?.98:.80;g.tri([cos(t-.03)*.55,.017,-13.2+sin(t-.03)*.55],[cos(t+.03)*.55,.017,-13.2+sin(t+.03)*.55],[cos(t)*r,.017,-13.2+sin(t)*r],OR,LI)}for(const [p,q] of [[[-.32,.30],[0,-.34]],[[0,-.34],[.32,.30]],[[-.18,.06],[.18,.06]],[[-.40,-.26],[-.40,.30]],[[.40,-.26],[.40,.30]],[[-.40,-.26],[0,.12]],[[.40,-.26],[0,.12]]])g.cil([p[0],.018,-13.2+p[1]],[q[0],.018,-13.2+q[1]],.026,.026,4,OR);
  // ── Coro sobre la entrada, con su órgano ──
  g.caja(0,5.05,27.75,10,.32,4.5,CL2,PA);g.caja(0,5.02,25.45,10,.5,.14,TR);for(let x=-4.8;x<=4.8;x+=.3)g.cil([x,5.25,25.6],[x,5.95,25.6],.05,.05,6,CL,LI,false);g.caja(0,6.0,25.6,10,.10,.2,MD,MA);g.caja(0,6.0,29.2,5.2,1.6,.9,MD,MA);for(let i=0;i<17;i++){const x=(i-8)*.29,h=1.5+1.3*abs(cos(i*PI/8));g.cil([x,6.8,29.0],[x,6.8+h,29.0],.10,.10,8,[.60,.58,.50],ME)}sup(g,(u,v)=>[-cos(u*PI)*R*v,YS+sin(u*PI)*R*v,b-.01],32,2,CL,PA);roseton(g,0,11.4,b-.02,1.5,'z');
  // portón de madera de dos hojas
  g.caja(0,2.3,b-.12,3.2,4.6,.06,MD,MA);for(const k of [-1,1])for(const [y,h] of [[.85,1.1],[2.2,1.2],[3.6,1.2]]){g.caja(k*.8,y,b-.16,1.15,h,.05,[.18,.065,.035],MA);g.caja(k*.8,y,b-.19,.85,h-.3,.03,MD,MA)}g.caja(0,2.3,b-.16,.05,4.6,.05,[.08,.03,.02],MA);for(const k of [-1,1])g.cil([k*.14,1.05,b-.20],[k*.14,1.35,b-.20],.02,.02,6,OR,ME);
  // lámparas colgantes
  for(const z of [17.2,6.2,-4.7]){g.cil([0,8.0,z],[0,13.7,z],.012,.012,5,NG,ME);tubo(g,linea(u=>[cos(u*2*PI)*.75,7.7,z+sin(u*2*PI)*.75],18),.03,OR,ME);tubo(g,linea(u=>[cos(u*2*PI)*.38,8.0,z+sin(u*2*PI)*.38],12),.025,OR,ME);for(let i=0;i<8;i++){const t=i*PI/4,X=cos(t)*.75,Z=z+sin(t)*.75;g.cil([0,8.3,z],[X,7.7,Z],.012,.012,4,OR,ME);g.cil([X,7.72,Z],[X,7.90,Z],.035,.055,8,[1,.86,.60],LU)}}
  for(const k of [-1,1])for(const z of [20,9,-2])for(const e of [-.22,.22])g.cil([k*4.72,4.2,z+e],[k*4.72,4.42,z+e],.05,.08,8,[1,.85,.60],LU);
  // confesionarios, pila y mesa de veladoras
  for(const z of [2,11.75]){s.c(a-.75,0,z,1.2,2.5,2.2,MD,MA);g.caja(a-.75,2.62,z,1.34,.16,2.36,MD,MA);g.caja(a-1.37,1.2,z,.03,1.9,.8,RO,TE)}s.cil(-a+1.6,0,b-4,.95,.18,MB,MR,.42,16);
  s.c(-a+.45,0,6.25,.5,.95,1.9,NG,ME);for(let i=0;i<24;i++){const x=-a+.30+(i%3)*.16,z=5.45+(i/3|0)*.23;g.cil([x,.95,z],[x,1.03,z],.035,.035,7,[.45,.03,.03]);if(i%4)g.cil([x,1.03,z],[x,1.08,z],.012,.002,5,[1,.65,.2],LU)}
  // velones que guardan la espada
  s.vel=[[-3.3,-18.75,y],[3.75,-18.75,y],[-a+1.35,6.25,0]].map(([x,z,h])=>{s.cil(x,h,z,.10,.20,OR,ME,.12,12);s.cil(x,h+.1,z,.95,.045,OR,ME,.05,10,0);g.cil([x,h+1.02,z],[x,h+1.10,z],.13,.13,12,OR,ME);s.cil(x,h+1.10,z,.62,.075,[.80,.78,.70],LI,.07,12,0);return {x,z,y:h+1.80,on:0}});s.vel.forEach((v,i)=>s.punto(v.x+(i>1?.7:0),v.z+(i<2?.7:0),'Encender el velón',()=>I.vela(i),{r:1.3}));
  s.punto(0,-19.6,'Mirar el altar',()=>I.altar(),{r:1.2,n:'altar'});s.cripta=[0,-13.2];s.punto(2.1,b-1.3,'Leer el horario de misas',()=>I.dice('Aviso','Misas: siete de la mañana, doce del día y seis de la tarde.',4),{r:1.1});g.caja(2.35,1.6,b-.08,.7,.95,.04,MD,MA);g.caja(2.35,1.6,b-.11,.58,.82,.02,[.80,.78,.70]);
  misa(I,s);return s}
function ventanaAb(g,ab,t,y){const w=.07;for(const [q,r] of [[0,.05]]){sup(g,(u,v)=>ab(t+(u-.5)*2*w*1.6,y+v*1.9,4.95),4,1,[1,1,1],VT);tubo(g,[ab(t-w*1.6,y,4.9),ab(t-w*1.6,y+1.9,4.9),ab(t+w*1.6,y+1.9,4.9),ab(t+w*1.6,y,4.9),ab(t-w*1.6,y,4.9)],r,TR)}}
// Templete de mármol del altar mayor, con la Virgen en el nicho
function templete(g,y){const z=-26.2;g.caja(0,y+.55,z,5.2,1.1,1.5,MB,MR);g.caja(0,y+1.15,z,5.4,.12,1.6,MB,MR);g.caja(0,y+1.40,z,4.4,.42,1.2,MV,MR);g.caja(0,y+1.65,z,4.5,.08,1.3,MB,MR);
  g.caja(0,y+1.95,z+.35,1.0,.62,.5,MB,MR);g.caja(0,y+1.97,z+.61,.5,.46,.03,OR,ME);
  const X=.86,h0=y+1.7,h1=y+4.3;for(const k of [-1,1])for(const e of [-.45,.45]){g.cil([k*X,h0,z+e],[k*X,h0+.2,z+e],.17,.13,10,MB,MR);g.cil([k*X,h0+.2,z+e],[k*X,h1-.25,z+e],.105,.09,12,[.62,.66,.60],MR);g.cil([k*X,h1-.25,z+e],[k*X,h1,z+e],.09,.17,10,OR)}
  g.caja(0,h1+.10,z,2.15,.20,1.3,MB,MR);g.caja(0,h1+.25,z,2.3,.10,1.42,OR);sup(g,(u,v)=>{const f=v*PI/2;return [cos(u*2*PI)*cos(f)*.92,h1+.3+sin(f)*1.0,z+sin(u*2*PI)*cos(f)*.62]},24,8,MB,MR);g.caja(0,h1+1.45,z,.14,.35,.14,OR,LI,.4);g.caja(0,h1+1.85,z,.05,.55,.05,OR);g.caja(0,h1+1.95,z,.32,.05,.05,OR);
  sup(g,(u,v)=>[(u-.5)*1.5,h0+.1+v*2.4,z-.44-.12*sin(u*PI)],10,1,[.36,.50,.52],PA);sup(g,(u,v)=>[cos(u*2*PI)*(.36+.26*v),h0+1.55+sin(u*2*PI)*(.72+.34*v),z-.36],28,1,[1,.80,.42],LU);
  // imagen: manto azul, túnica clara, corona y Niño
  const B=h0+.12;g.cil([0,B-.1,z],[0,B,z],.34,.30,14,OR);sup(g,(u,v)=>{const t=u*2*PI,r=.32-.17*v+.03*sin(t*7)*(1-v);return [cos(t)*r,B+v*1.35,z+sin(t)*r*.8]},28,8,(u,v)=>{const t=u*2*PI;return sin(t)>.55?[.74,.70,.64]:[.05,.12,.36]},TE);sup(g,(u,v)=>{const t=u*2*PI,f=(v-.5)*PI;return [cos(t)*cos(f)*.115,B+1.46+sin(f)*.14,z+.02+sin(t)*cos(f)*.115]},14,8,(u,v)=>sin(u*2*PI)>.1&&v<.82?[.50,.32,.22]:[.05,.12,.36],LI);g.cil([0,B+1.57,z],[0,B+1.74,z],.10,.14,10,OR,ME);g.cil([.17,B+.86,z+.18],[.15,B+1.14,z+.20],.08,.06,9,[.72,.66,.58],TE);sup(g,(u,v)=>{const t=u*2*PI,f=(v-.5)*PI;return [.15+cos(t)*cos(f)*.062,B+1.21+sin(f)*.07,z+.21+sin(t)*cos(f)*.062]},10,6,[.50,.32,.22],LI);
  for(const k of [-1,1]){const x=k*1.72;g.caja(x,y+2.6,z,.95,1.8,.9,MB,MR);g.caja(x,y+2.55,z+.46,.56,1.3,.03,[.36,.50,.52],PA);g.cil([x,y+1.95,z+.52],[x,y+2.75,z+.52],.17,.10,10,k<0?[.34,.20,.10]:[.60,.56,.48],TE);g.cil([x,y+2.77,z+.52],[x,y+2.95,z+.52],.075,.06,9,[.46,.29,.20]);for(const e of [-.40,.40])g.cil([x+e,y+1.7,z+.50],[x+e,y+3.4,z+.50],.05,.045,8,OR);g.caja(x,y+3.56,z,1.08,.14,1.04,OR);g.caja(x,y+4.15,z,.8,1.05,.7,MB,MR,.12);g.cil([x,y+4.65,z],[x,y+5.0,z],.05,.01,6,OR);const q=k*2.38;g.caja(q,y+2.15,z,.42,.9,.7,MV,MR);g.caja(q,y+2.95,z,.40,.75,.5,MB,MR,.1)}
  for(const x of [-2.4,-1.5,-.62,.62,1.5,2.4]){g.cil([x,y+1.2,z+.68],[x,y+1.55,z+.68],.05,.025,8,OR,ME);g.cil([x,y+1.55,z+.68],[x,y+1.98,z+.68],.024,.024,8,[.8,.78,.70]);g.cil([x,y+1.98,z+.68],[x,y+2.05,z+.68],.012,.002,6,[1,.72,.3],LU)}}

// ── Los que rezan y la misa de las horas señaladas ──
// po: 0 sentado, 1 de pie, 2 de rodillas en el reclinatorio
function misa(I,s){const g=I.g,Y=k=>s.fila[k]-.02,F=['senora','senor','mujer','chica','vecino','senora','flaca','joven'];const uno=(i,x,tp,po)=>({x,z:Y(i),h:PI,ps:16,po,tp});
  s.per.push(uno(9,-2.2,'senora',2),uno(13,2.6,'senora',0),uno(13,3.3,'chica',0),uno(16,-3.6,'senor',0),uno(5,3.9,'mujer',2));
  const oc=new Set(['9,-2.2','13,2.6','13,3.3','16,-3.6','5,3.9']);let m=null,pad=null,ropa_=null,tL=0;
  s.arma=gr=>{ropa_=sotana();ropa_.g.visible=false;gr.add(ropa_.g)};
  const FR=[[.02,'Hermanos, bienvenidos. Hoy pedimos por los que no volvieron a la casa.'],[.16,'Palmira ha enterrado demasiados muchachos. Que cada banca vacía nos duela a todos.'],[.29,'No se hagan los sordos cuando el vecino llora.'],[.40,'El que perdona no olvida: descansa.'],[.50,'De pie, por favor. Oremos por esta ciudad.'],[.60,'Un momento de silencio.'],[.80,'Dense la paz, aunque estén peleados.'],[.92,'Vayan en paz, y cuídense en la calle.']];
  const empieza=(h,tarde)=>{m={h,i:0,L:[]};for(let k=0,c=0;k<22&&c<200;c++){const i=11+(az()*12|0),x=(az()<.5?-1:1)*(1.75+(az()*5|0)*.62),q=i+','+x.toFixed(1);if(oc.has(q))continue;oc.add(q);k++;const p=I.mete({...uno(i,x,F[k%F.length],tarde?0:1)});p.va=az()*1.6;p.fie=1;m.L.push(p)}
    const c=I.g.mis.cara['Padre Emilio'];pad=I.mete({x:4.3,z:-19,h:-PI/2,ps:17,padre:1,tp:'senor',...(c||ropa('senor')),pelo:.92});if(tarde){pad.x=s.X+(tarde<.45?2.75:0);pad.z=s.Z+(tarde<.45?-19.45:-21.75)}else{g.fundido();g.son.campana?.(.8);g.hud.aviso('Misa de '+({7:'siete',12:'doce',18:'seis'}[h]),'Catedral del Palmar',3)}m.i=FR.findIndex(f=>f[0]>=(tarde||0));if(m.i<0)m.i=99};
  const acaba=()=>{g.fundido();const L=new Set([...m.L,pad]);g.sim.P=g.sim.P.filter(p=>!L.has(p));oc.clear();m=pad=null;ropa_.g.visible=false;g.hud.sub('Terminó la misa.',3)};
  s.anim=dt=>{const h=g.hora,H=MISAS.find(q=>h>=q&&h<q+DURA);if(!m&&H!==undefined){const u=(h-H)/DURA;empieza(H,u>.05?u:0)}else if(m&&H!==m.h)acaba();const u=m?(h-m.h)/DURA:0,fa=!m?null:u<.08?1:u<.47?0:u<.56?1:u<.74?2:u<.90?1:1;
    for(const p of g.sim.P){if(p.ps!==16)continue;let o=fa;if(o===null){p.cam=(p.cam??20+az()*30)-dt;if(p.cam<0){p.cam=25+az()*40;p.ob=p.ob===2?0:p.tp==='senora'||az()<.4?2:0}o=p.ob??p.po}else{if(p.ofa!==o){p.ofa=o;p.va=az()*1.5}if((p.va-=dt)>0)o=p.po;else if(o===2&&p.id<.18)o=0}const e=o-p.po;p.po+=Math.sign(e)*min(abs(e),dt*.85)}
    if(!pad)return;const de=u<.10?[4.3,-19]:u<.47?[2.75,-19.45]:u<.93?[0,-21.75]:[4.3,-19],x=pad.x-s.X,z=pad.z-s.Z;let tx=de[0],tz=de[1];if(z<-21&&tx>1.8||tx<1&&z>-21.4&&x>1.8){tx=2.2;tz=tx<1?-21.75:-20.6;if(abs(x-2.2)<.25){tx=de[0]<1?2.2:de[0];tz=de[0]<1?-21.75:de[1]}}if(tx<1&&x>1.9&&z>-21.5){tx=2.2;tz=-21.75}
    const D=hypot(tx-x,tz-z),mv=D>.06;let hh=u>=.93&&!mv?PI/2:0;if(mv){const v=min(.95*dt,D);pad.x+=(tx-x)/D*v;pad.z+=(tz-z)/D*v;hh=atan2(tx-x,tz-z)}pad.h0=hh;pad.y=alt(pad.x,pad.z);const el=u>.58&&u<.70&&!mv?1:0;pad.el=(pad.el||0)+(el-(pad.el||0))*min(1,dt*1.8);pad.an=(pad.an||0)+(mv?dt:0);ropa_.pon(pad,s,mv);
    if(m.i<FR.length&&u>=FR[m.i][0]){const [,t]=FR[m.i++];if(!g.cine)I.dice('Padre Emilio',t)}}}
// Alba, casulla verde y mangas; la prenda sigue al cuerpo del sacerdote
function sotana(){const G_=new T.Group(),q=new G(),V=[.045,.17,.075],B=[.80,.79,.75];
  sup(q,(u,v)=>{const t=u*2*PI,r=.29-.07*v+.018*sin(t*9)*(1-v);return [cos(t)*r*1.05,.02+v*1.0,sin(t)*r*.85]},36,6,B,TE);
  sup(q,(u,v)=>{const t=u*2*PI,k=1-v,w=.10+.40*Math.pow(k,.62),l=.09+.19*Math.pow(k,.7);return [cos(t)*w*(1+.03*sin(t*8)*k),.62+.86*Math.pow(v,.9)+.10*abs(cos(t))*k*k*1.4,sin(t)*l+.01]},40,14,(u,v)=>v<.05?OR:V,TE);
  for(const e of [-1,1]){q.caja(0,1.06,e*.262+.01,.055,.62,.012,OR,TE);q.caja(0,1.20,e*.252+.01,.30,.055,.012,OR,TE)}
  const m=new T.Mesh(q.geo(),material());m.castShadow=true;G_.add(m);const mg=()=>{const w=new G();sup(w,(u,v)=>[cos(u*2*PI)*(.072+.016*v),sin(u*2*PI)*(.072+.016*v),v],14,2,B,TE);const M_=new T.Mesh(w.geo(),material());G_.add(M_);return M_},M=[mg(),mg()];const ho=new G();ho.cil([0,0,-.004],[0,0,.004],.075,.075,20,[.86,.83,.74]);const H=new T.Mesh(ho.geo(),material());G_.add(H);const A=new T.Vector3(),C=new T.Vector3();
  return {g:G_,pon(p,s,mv){G_.visible=true;G_.position.set(p.x-s.X,p.y-s.y+(mv?abs(sin(p.an*6))*.012:0),p.z-s.Z);G_.rotation.y=p.h;for(const e of [1,-1]){const [x,y,z]=manos(p.el||0,e),k=M[e>0?0:1];A.set(e*.25,1.22,.05);C.set(x,y,z);k.position.copy(A);k.up.set(0,1,.01);C.sub(A);const l=C.length();k.rotation.set(0,0,0);k.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),C.normalize());k.scale.set(1,1,max(.1,l-.035))}H.visible=(p.el||0)>.3;H.position.set(0,manos(p.el||0,1)[1]+.10,.40)}}}
export const manos=(k,e)=>[e*(.30-.24*k),1.20+.44*k,.36+.03*k];
