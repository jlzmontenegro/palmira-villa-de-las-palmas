// Personas: mallas esculpidas, esqueleto de 17 huesos en una textura y marcha con cinemática inversa.
import * as T from 'three';
import {parche} from './materiales.js';
const {sin,cos,abs,min,max,sqrt,hypot,acos,atan2,PI}=Math,ci=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=ci((v-a)/(b-a),0,1);return v*v*(3-2*v)},mz=(a,b,k)=>a+(b-a)*k;
// 0 cadera 1 columna 2 pecho 3 cuello 4 cabeza 5-7 brazo I 8-10 brazo D 11-13 pierna I 14-16 pierna D
const TH=.52,NB=17,PA=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15];
const JO=[[0,.95,0],[0,1.06,-.01],[0,1.22,-.01],[0,1.475,-.02],[0,1.54,-.012]];
for(const s of [1,-1]){const S=[.166,1.394,-.012],q=l=>[s*(S[0]+Math.sin(TH)*l),S[1]-Math.cos(TH)*l,S[2]];JO.push(q(0),q(.285),q(.535))}
for(const s of [1,-1])JO.push([s*.088,.92,0],[s*.099,.505,.004],[s*.102,.085,-.010]);
const L1=.415,L2=.42,A1=.285,A2=.25;
const OF=JO.map((j,i)=>PA[i]<0?j:i>=5&&i<=10&&i!==5&&i!==8?[0,-(i===6||i===9?A1:A2),0]:j.map((v,k)=>v-JO[PA[i]][k]));
OF[12]=[.011,-L1,.004];OF[15]=[-.011,-L1,.004];OF[13]=[.003,-L2,-.012];OF[16]=[-.003,-L2,-.012];
// inversa de la pose de reposo (brazos en A)
const IN=JO.map((j,i)=>{const f=i>=5&&i<=7?TH:i>=8&&i<=10?-TH:0,c=Math.cos(f),s=Math.sin(f);return [c,s,0,-(c*j[0]+s*j[1]),-s,c,0,-(-s*j[0]+c*j[1]),0,0,1,-j[2]]});
const W=Array.from({length:NB},()=>new Float64Array(12)),R=new Float64Array(NB*3),raiz=[0,0,0],fijo=new Uint8Array(NB);
function hueso(i){const p=PA[i],o=W[i],a=R[i*3],b=R[i*3+1],c=R[i*3+2];const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c);
  // Rx·Rz·Ry
  const m0=cc*cb,m1=-sc,m2=cc*sb,m3=ca*sc*cb+sa*sb,m4=ca*cc,m5=ca*sc*sb-sa*cb,m6=sa*sc*cb-ca*sb,m7=sa*cc,m8=sa*sc*sb+ca*cb;
  if(p<0){o[0]=m0;o[1]=m1;o[2]=m2;o[3]=raiz[0];o[4]=m3;o[5]=m4;o[6]=m5;o[7]=JO[0][1]+raiz[1];o[8]=m6;o[9]=m7;o[10]=m8;o[11]=raiz[2];return}
  const P=W[p],t=OF[i];for(let r=0;r<12;r+=4){const x=P[r],y=P[r+1],z=P[r+2];o[r]=x*m0+y*m3+z*m6;o[r+1]=x*m1+y*m4+z*m7;o[r+2]=x*m2+y*m5+z*m8;o[r+3]=x*t[0]+y*t[1]+z*t[2]+P[r+3]}}
// Extremidad de dos huesos hacia un punto (en el espacio del cuerpo); polo = hacia dónde apunta el codo o la rodilla
function alcanza(i,x,y,z,px,py,pz,l1,l2,sg){const P=W[PA[i]],t=OF[i],sx=P[0]*t[0]+P[1]*t[1]+P[2]*t[2]+P[3],sy=P[4]*t[0]+P[5]*t[1]+P[6]*t[2]+P[7],sz=P[8]*t[0]+P[9]*t[1]+P[10]*t[2]+P[11];let dx=x-sx,dy=y-sy,dz=z-sz,D=hypot(dx,dy,dz)||1e-3;dx/=D;dy/=D;dz/=D;D=min(D,l1+l2-.002);const a=(l1*l1+D*D-l2*l2)/(2*D),h=sqrt(max(0,l1*l1-a*a));const k=px*dx+py*dy+pz*dz;px-=k*dx;py-=k*dy;pz-=k*dz;const pl=hypot(px,py,pz)||1;px/=pl;py/=pl;pz/=pl;
  const ex=dx*a+px*h,ey=dy*a+py*h,ez=dz*a+pz*h;const ux=ex/l1,uy=ey/l1,uz=ez/l1,fx=(dx*D-ex)/l2,fy=(dy*D-ey)/l2,fz=(dz*D-ez)/l2;let nx=(uy*fz-uz*fy)*sg,ny=(uz*fx-ux*fz)*sg,nz=(ux*fy-uy*fx)*sg;let nl=hypot(nx,ny,nz);if(nl<.02){nx=1;ny=nz=0;nl=1}nx/=nl;ny/=nl;nz/=nl;
  const mete=(o,vx,vy,vz,X,Y,Z)=>{const yx=-vx,yy=-vy,yz=-vz;o[0]=nx;o[4]=ny;o[8]=nz;o[1]=yx;o[5]=yy;o[9]=yz;o[2]=ny*yz-nz*yy;o[6]=nz*yx-nx*yz;o[10]=nx*yy-ny*yx;o[3]=X;o[7]=Y;o[11]=Z};mete(W[i],ux,uy,uz,sx,sy,sz);mete(W[i+1],fx,fy,fz,sx+ex,sy+ey,sz+ez);fijo[i]=fijo[i+1]=1}
export const zancada=v=>v<1.9?.55+.62*v:1.728+(v-1.9)*.44;
const pie=[0,0,0,0];
// ── Marcha ── Ángulos de cadera, rodilla y tobillo (grados) según el porcentaje del ciclo, desde que el talón toca el piso.
// d: parte del ciclo con el pie apoyado · S: zancada de referencia
const MARCHA=[
  {d:.62,S:1.42,in:6,c:[[0,28],[10,24],[20,14],[30,4],[40,-5],[50,-11],[57,-9],[65,3],[75,20],[85,30],[93,31]],r:[[0,4],[7,13],[14,18],[22,15],[32,8],[41,5],[50,10],[57,25],[64,46],[72,60],[80,49],[88,24],[95,6]],t:[[0,0],[6,-6],[14,-1],[25,5],[38,9],[46,10],[53,3],[60,-14],[64,-18],[71,-9],[80,0],[90,2]]},
  {d:.36,S:2.35,in:9,c:[[0,36],[10,30],[20,17],[30,2],[38,-8],[45,-9],[52,1],[62,18],[72,35],[82,45],[91,43]],r:[[0,15],[8,32],[15,41],[22,37],[30,25],[37,17],[44,28],[54,64],[64,90],[72,95],[81,76],[90,37],[96,17]],t:[[0,4],[6,6],[15,20],[21,20],[29,6],[36,-17],[41,-21],[50,-11],[60,0],[76,5],[90,5]]},
  {d:.25,S:3.70,in:11,c:[[0,44],[8,34],[16,16],[24,-4],[30,-14],[38,-13],[48,6],[58,31],[68,55],[78,67],[88,62],[95,51]],r:[[0,22],[7,34],[13,37],[19,28],[25,18],[32,30],[42,72],[52,108],[61,118],[71,104],[81,74],[90,38],[96,23]],t:[[0,2],[6,8],[12,17],[18,10],[25,-20],[31,-24],[42,-10],[55,2],[75,8],[90,4]]}];
// Interpolación cíclica suave (Hermite) de los puntos anteriores
const cic=(l,u)=>{u=(u-Math.floor(u))*100;const n=l.length;let i=n-1;while(i>0&&l[i][0]>u)i--;const P=k=>{const q=((k%n)+n)%n;return [l[q][0]+Math.floor(k/n)*100,l[q][1]]};const a=P(i-1),b=P(i),c=P(i+1),e=P(i+2),h=c[0]-b[0],t=(u-b[0])/h,m1=(c[1]-a[1])/(c[0]-a[0])*h,m2=(e[1]-b[1])/(e[0]-b[0])*h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*b[1]+(t3-2*t2+t)*m1+(3*t2-2*t3)*c[1]+(t3-t2)*m2};
const NM=48,DOB=(L1+L2);
// Altura del tobillo sobre el piso y corrimiento cuando el pie rueda sobre el talón (a<0) o sobre la punta (a>0)
const yPie=a=>a>0?.01+.075*cos(a)+.115*sin(a):.085*cos(a)-.05*sin(a),zPie=a=>a>0?.115+.075*sin(a)-.115*cos(a):.05*cos(a)+.085*sin(a)-.05;
// De los ángulos salen tablas: inclinación del pie, avance y altura en el aire, y altura de la cadera
for(const m of MARCHA){const G=PI/180,fk=u=>{const h=(cic(m.c,u)-m.in)*G,k=max(2*G,cic(m.r,u)*G),q=h-k;return {z:sin(h)*L1+sin(q)*L2,y:-cos(h)*L1-cos(q)*L2,a:-(q+cic(m.t,u)*G)}};const ap=u=>{const f=fk(u);let a=f.a;const t=u/m.d;if(a<0)a*=1-ss(.10,.24,t);if(m.d>.5&&t<.55&&a>0)a=0;return {...f,a}};
  const H=[];for(let i=0;i<NM;i++){const u=i/NM,w=(u+.5)%1;let h=-9;for(const q of [u,w])if(q<m.d){const f=ap(q);h=max(h,yPie(f.a)-f.y)}H.push(h)}
  // fase aérea: la cadera sigue un arco entre un despegue y el siguiente contacto
  if(m.d<.5)for(const b of [0,.5]){const i=Math.round((b+m.d)*NM),j=Math.round((b+.5)*NM),y0=H[i-1],y1=H[j%NM];for(let k=i;k<j;k++){const t=(k-i+1)/(j-i+1);H[k]=mz(y0,y1,t)+.10*t*(1-t)}}
  // solo quedan los primeros armónicos: sube y baja sin brincos
  const me=H.reduce((a,b)=>a+b)/NM;m.h=[me];for(const n of [2,4]){let a=0,b=0;H.forEach((h,i)=>{a+=h*cos(n*2*PI*i/NM);b+=h*sin(n*2*PI*i/NM)});m.h.push(2*a/NM,2*b/NM)}
  m.alt=u=>m.h[0]+m.h[1]*cos(4*PI*u)+m.h[2]*sin(4*PI*u)+m.h[3]*cos(8*PI*u)+m.h[4]*sin(8*PI*u);
  const f0=ap(0),f1=ap(m.d*.9999),z0=f0.z-zPie(f0.a),z1=f1.z-zPie(f1.a);m.fr=z0/(z0-z1);m.aS=[];m.aV=[];m.zV=[];m.yV=[];for(let i=0;i<=NM;i++){const t=i/NM;m.aS.push(ap(t*m.d*.9999).a);const u=m.d+t*(1-m.d),f=fk(u);m.aV.push(f.a);m.zV.push((f.z-f1.z)/(f0.z-f1.z));m.yV.push(m.alt(u)+f.y)}
  // empalme exacto en el despegue y en el contacto
  const e0=yPie(m.aS[NM])-m.yV[0],e1=yPie(m.aS[0])-m.yV[NM],a0=m.aS[NM]-m.aV[0],a1=m.aS[0]-m.aV[NM];for(let i=0;i<=NM;i++){const t=i/NM;m.yV[i]=max(m.yV[i]+e0*(1-t)+e1*t,yPie(m.aV[i])+.012*sin(PI*t));m.aV[i]+=a0*(1-ss(0,.25,t))+a1*ss(.75,1,t)}}
const tab=(l,t)=>{t=ci(t,0,1)*NM;const i=min(NM-1,t|0);return l[i]+(l[i+1]-l[i])*(t-i)};
const pes=[1,0,0];const mzM=f=>pes[0]*f(MARCHA[0])+pes[1]*f(MARCHA[1])+pes[2]*f(MARCHA[2]);
const pesos_=v=>{const a=ss(1.9,3.0,v),b=ss(3.6,6.2,v);pes[0]=1-a;pes[1]=a*(1-b);pes[2]=a*b};
// Posición e inclinación del pie para la fase u: apoyado avanza exactamente con el piso, sin patinar
function paso_(u,S,d){const fr=mzM(m=>m.fr),z0=S*d*fr,z1=z0-S*d;if(u<d){const t=u/d,a=mzM(m=>tab(m.aS,t));pie[2]=a;pie[1]=yPie(a);pie[0]=mz(z0,z1,t)+zPie(a);pie[3]=0}else{const t=(u-d)/(1-d),aD=mzM(m=>m.aS[NM]),aC=mzM(m=>m.aS[0]),p0=z1+zPie(aD),p1=z0+zPie(aC);pie[2]=mzM(m=>tab(m.aV,t));pie[0]=mz(p0,p1,mzM(m=>tab(m.zV,t)));pie[1]=max(mzM(m=>tab(m.yV,t)),yPie(pie[2]));pie[3]=sin(PI*t)}}
const pow_=Math.pow,ag2=p=>p.aga||0;
// Matriz del arma en el espacio del cuerpo, a partir del último esqueleto calculado
export function manoArma(p,larga,m){const D=W[10],E=W[7],hx=D[3]-D[1]*.075,hy=D[7]-D[5]*.075,hz=D[11]-D[9]*.075;let x,y,z;const ap=p.apu&&!(p.gol>0);if(ap){const i=p.inc||0,t=p.pose===1?p.giroA||0:p.tor||0;x=sin(t)*cos(i);y=sin(i);z=cos(t)*cos(i)}else if(larga&&!(p.gol>0)&&(p.pose||0)!==4){x=E[3]-E[1]*.075-hx;y=E[7]-E[5]*.075-hy;z=E[11]-E[9]*.075-hz;const l=hypot(x,y,z)||1;x/=l;y/=l;z/=l}else{x=-D[1];y=-D[5];z=-D[9]}
  let ux=0,uy=1,uz=0;if(abs(y)>.93){ux=D[2];uy=D[6];uz=D[10]}let a=uy*z-uz*y,b=uz*x-ux*z,c=ux*y-uy*x;const l=hypot(a,b,c)||1;a/=l;b/=l;c/=l;m.set(a,y*c-z*b,x,hx,b,z*a-x*c,y,hy,c,x*b-y*a,z,hz,0,0,0,1);return m}
// Calcula las matrices de una persona. p: {pose,f,v,...}
export function esqueleto(p,t){R.fill(0);fijo.fill(0);raiz[0]=raiz[1]=raiz[2]=0;const v=p.v||0,ps=p.pose||0,id=(p.id||0)*6.28;const am=ss(.05,.7,v),run=ss(2.1,4.4,v),r=(i,x,y=0,z=0)=>{R[i*3]=x;R[i*3+1]=y;R[i*3+2]=z};let piesIK=0,zI,yI,aI,zD,yD,aD,xI=0,xD=0;
  if(ps===0||ps===2||ps===5||ps===7||ps===8){pesos_(v);const S=zancada(v),d=mzM(m=>m.d),f=p.f||0,u=f-Math.floor(f),w=(u+.5)%1,co=cos(u*2*PI),se=sin(u*2*PI);const q=1-am;
    paso_(u,S,d);zI=pie[0]*am;yI=mz(.085,pie[1],am);aI=pie[2]*am;xI=pie[3];paso_(w,S,d);zD=pie[0]*am;yD=mz(.085,pie[1],am);aD=pie[2]*am;xD=pie[3];
    // quieto: el peso descansa en una pierna y cambia de vez en cuando
    const l=ci(sin(t*.35+id)*6,-1,1),br=sin(t*1.7+id)*.5+.5;if(q>0){zI+=q*(.035-.035*l);zD+=q*(.035+.035*l);raiz[0]=q*l*.020}
    // la cadera sube en el apoyo medio y baja en el doble apoyo; nunca más alta de lo que dan las piernas
    const cx=(z,y)=>y+sqrt(max(.02,(DOB-.006)*(DOB-.006)-z*z))+.03-.95,hm=mzM(m=>m.alt(u))+.03-.95;raiz[1]=max(-.26,mz(-.004,min(hm,min(cx(zI,yI),cx(zD,yD))+.004),am));raiz[0]+=am*se*mz(.021,.009,run);raiz[2]=0;
    const ag=p.aga||0;if(ag>0)raiz[1]=min(raiz[1],-.40*ag);
    // pelvis: gira con la pierna que avanza, se ladea hacia la que va en el aire y se inclina al acelerar o curvar
    const spr=pes[2],gp=mz(.075,.13,run),gt=mz(.085,.17,run),li=p.lad_||0,fr=p.ace_||0,se2=sin(u*4*PI-.7);
    r(0,.035*am+.07*run+.05*spr+fr*.5,-gp*co*am,(.048*sin(u*2*PI-.25)*mz(1,.75,run))*am-q*l*.035+li);
    r(1,.02+.04*run+.03*spr+fr*.3-.012*se2*am,(gp+gt)*.45*co*am,-.030*sin(u*2*PI-.25)*am+q*l*.028+li*.25);
    r(2,.015+.05*run+.02*spr+fr*.2+br*.010*q,(gp+gt)*.55*co*am,-.016*sin(u*2*PI-.25)*am+q*l*.016);
    if(ag>0){R[0]+=.16*ag;R[3]+=.14*ag;R[6]+=.10*ag}if(p.tor){R[4]+=p.tor*.45;R[7]+=p.tor*.55}
    // la cabeza compensa y mira al frente
    r(3,.05-.05*run-.04*spr-.2*ag-fr*.4,-gt*.45*co*am,-li*.6);r(4,-.06-.07*run-.04*spr-fr*.4+.012*se2*am,-gt*.40*co*am+q*(.30*sin(t*.23+id*3)*sin(t*.11+id)),-li*.6-q*l*.010);
    // brazos: contrarios a las piernas, más atrás que adelante, con el codo que cierra al venir al frente
    const oI=-cos((u-.035)*2*PI),oD=-oI,A=mzM(m=>m===MARCHA[0]?.27:m===MARCHA[1]?.42:.78)*ss(.05,1.3,v),sg=mzM(m=>m===MARCHA[0]?.085:m===MARCHA[1]?.30:.16);
    const br_=(i,c,s)=>{const o=max(0,c),bk=max(0,-c);r(i,-(A*c)+sg*am+.03*q,s*mz(.05,-.10,run)*am-s*run*.42*o,s*mz(mz(.085,.075,am),.13,run)-s*run*.05*o);r(i+1,-mzM(m=>m===MARCHA[0]?.20+.26*(c*.5+.5)*am:m===MARCHA[1]?1.62+.16*o-.14*bk:1.66+.32*o-.38*bk),0,0);r(i+2,-.10-.05*sin(u*2*PI+i)*am,s*.12*run,s*-.05)};br_(5,oI,1);br_(8,oD,-1);
    if(ps===2){const k=sin(t*7+id)*.12;r(5,-2.75+k,0,.28);r(6,-.45);r(8,-2.75-k,0,-.28);r(9,-.45)}
    if(ps===5){r(8,-.62,.35,-.12);r(9,-1.95,0,0);r(10,-.15);r(4,.30,-.10,0)}
    if(ps===8){r(8,-.75,-.25,-.20);r(9,-2.25);r(4,0,-.22,-.08)}
    if(ps===7){const g=sin(t*2.3+id)*sin(t*.9+id*2);r(5,-.35-.35*max(0,g),.2,.14);r(6,-1.0-.5*max(0,g));r(8,-.30-.4*max(0,-g),-.2,-.14);r(9,-.9-.6*max(0,-g));r(4,.03*sin(t*3+id),.25*sin(t*.4+id),0)}
    if(p.apu){R[24]=-1.52-(p.inc||0);R[25]=-.12;R[26]=.02;r(9,-.05);r(10,.04);R[15]=-1.36-(p.inc||0);R[16]=.0;R[17]=-.50;r(6,-.30);r(4,-(p.inc||0)*.6);R[7]=0}
    if(p.gol>0){const k=sin(ci(p.gol,0,1)*PI);r(2,.1*k,.55*k-.1,0);r(8,-1.52*k-.4*(1-k),-.1,.05);r(9,-1.9*(1-k)-.05);r(5,-.7,.2,.12);r(6,-1.9)}
    piesIK=1}
  else if(ps===9){r(0,.12);r(1,.05);r(3,-.05);raiz[1]=0;r(5,-.7,0,.55);r(6,-.5);r(8,-.35,0,-.65);r(9,-.6);r(11,-.95);r(12,1.15);r(13,.25);r(14,-.1);r(15,.75);r(16,.4)}
  else if(ps===4){r(0,0,0,0);r(1,.05,0,.06);r(2,.02);r(4,-.12,.5,0);r(5,-.3,0,1.1);r(6,-.5);r(8,.1,0,-1.4);r(9,-.9);r(11,-.25,0,.12);r(12,.55);r(13,.5);r(14,.05,0,-.16);r(15,.2);r(16,.6)}
  else if(ps===6){raiz[1]=-.46;r(0,-.10);r(1,.05);r(2,.09);r(4,.05,.35*sin(t*.21+id),0)}
  // moto y bicicleta: cuerpo colocado por manos y pies
  else if(ps===1){raiz[1]=-.065;r(0,.10);r(1,.12);r(2,.14);r(3,-.05);r(4,-.24)}else if(ps===3){raiz[1]=.07;r(0,.32);r(1,.16);r(2,.16);r(3,-.14);r(4,-.42)}
  for(let i=0;i<5;i++)hueso(i);
  if(ps===1||ps===3||ps===6){const g=p.giro||0;if(ps===1){for(const s of [1,-1]){const i=s>0?5:8,j=s>0?11:14;if(s<0&&p.apu){const t=p.giroA||0,I=p.inc||0;alcanza(8,-.166+sin(t)*cos(I)*.50,1.36+raiz[1]+sin(I)*.5,.14+cos(t)*cos(I)*.50,-.5,-.8,0,A1,A2,-1)}else alcanza(i,s*.335,1.075+0,.50-s*g*.3,s*.75,-.55,-.5,A1,A2,-1);alcanza(j,s*.155,.40,.20,s*.35,.3,1,L1,L2,1)}}
    else if(ps===3){const f=p.f||0;for(const s of [1,-1]){const i=s>0?5:8,j=s>0?11:14,a=f*2*PI+(s>0?0:PI);alcanza(i,s*.235,1.05,.545-s*g*.2,s*.8,-.4,-.4,A1,A2,-1);alcanza(j,s*.10,.30+.085+sin(a)*-.16,.16+cos(a)*.16-.09,s*.1,.3,1,L1,L2,1)}}
    else for(const s of [1,-1]){alcanza(s>0?5:8,s*.10,.62,.30,s*.8,-.2,-.6,A1,A2,-1);alcanza(s>0?11:14,s*.11,.085,.42,0,.6,1,L1,L2,1)}
    for(const [j,b,a] of [[13,11,ps===3?.12:0],[16,14,ps===3?.12:0]]){const k=W[b+1],o=W[j],q=OF[j],c=cos(a),s=sin(a);o[0]=1;o[1]=0;o[2]=0;o[4]=0;o[5]=c;o[6]=-s;o[8]=0;o[9]=s;o[10]=c;for(let n=0;n<3;n++)o[n*4+3]=k[n*4]*q[0]+k[n*4+1]*q[1]+k[n*4+2]*q[2]+k[n*4+3]}
    for(const i of [7,10]){R[i*3]=ps===6?.2:-.55;hueso(i)}return W}
  for(let i=5;i<11;i++)hueso(i);
  if(p.larga&&(ps===0||ps===7)&&!(p.gol>0)){const I=p.apu?(p.inc||0):-.55,to=p.tor||0,ci_=cos(I),si=sin(I),ct=cos(to),st=sin(to),y0=1.36+raiz[1],rc=p.rec>0?sin(min(1,p.rec*3)*PI*.5):0;const q=(i,x,y,z,px)=>{const Y=y0+y*ci_+z*si,Z=z*ci_-y*si+(ag2(p)*.16);alcanza(i,x*ct+Z*st,Y,Z*ct-x*st,px,-.8,-.25,A1,A2,-1);hueso(i+2)};R[21]=-.12;R[30]=-.12;if(p.apu){q(8,-.125,-.055,.20,-.55);q(5,.005-rc*.03,-.045-rc*.16,.47-rc*.18,.45)}else{q(8,-.17,-.17,.14,-.6);q(5,.075,-.10-rc*.1,.43-rc*.12,.6)}}
  if(piesIK){for(const [j,z,y,a,s] of [[11,zI,yI,aI,1],[14,zD,yD,aD,-1]]){const o=W[j],P=W[0],t=OF[j];const hx=P[0]*t[0]+P[1]*t[1]+P[2]*t[2]+P[3];{const am2=ss(.05,.9,p.v||0),ru=ss(2.1,4.4,p.v||0),ai=s>0?xI:xD;alcanza(j,s*(mz(mz(.098,.052,am2),.026,ru)+.022*ai*am2+(p.aga||0)*.05),y,z,s*mz(.13,.05,am2),.05,1,L1,L2,1)}const f=W[j+2],k=W[j+1],q=OF[j+2],c=cos(a),e=sin(a),g=s*mz(.12,.04,ss(1,4,p.v||0)),cg=cos(g),sg=sin(g);f[0]=cg;f[1]=0;f[2]=sg;f[4]=e*sg;f[5]=c;f[6]=-e*cg;f[8]=-c*sg;f[9]=e;f[10]=c*cg;for(let n=0;n<3;n++)f[n*4+3]=k[n*4]*q[0]+k[n*4+1]*q[1]+k[n*4+2]*q[2]+k[n*4+3]}}
  else for(let i=11;i<17;i++)hueso(i);
  return W}
function escribe(d,o){for(let i=0;i<NB;i++){const a=W[i],b=IN[i],k=o+i*12;for(let r=0;r<12;r+=4){const x=a[r],y=a[r+1],z=a[r+2];d[k+r]=x*b[0]+y*b[4]+z*b[8];d[k+r+1]=x*b[1]+y*b[5]+z*b[9];d[k+r+2]=x*b[2]+y*b[6]+z*b[10];d[k+r+3]=x*b[3]+y*b[7]+z*b[11]+a[r+3]}}}
// ── Mallas ──
const MO={};
export async function cargaGente(buf){const d=new DataView(buf),h=d.getUint32(0,true),c=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,h-4)));for(const m of c){let o=h+m.o;const n=m.v,al=v=>v+(4-v%4)%4;const q=new Int16Array(buf.slice(o,o+n*6));o+=al(n*6);const z=new Uint8Array(buf.slice(o,o+n));o+=al(n);const b=new Uint8Array(buf.slice(o,o+n*2));o+=al(n*2);const w=new Uint8Array(buf.slice(o,o+n));o+=al(n);const di=new Int16Array(buf.slice(o,o+m.i*2));const P=new Float32Array(n*3);for(let k=0;k<3;k++){let a=0;for(let i=0;i<n;i++){a+=q[k*n+i];P[i*3+k]=a/16000}}const I=new (n>65535?Uint32Array:Uint16Array)(m.i);let a=0;for(let i=0;i<m.i;i++){a+=di[i];I[i]=a}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setIndex(new T.BufferAttribute(I,1));g.computeVertexNormals();const hz=new Float32Array(n*4);for(let i=0;i<n;i++){hz[i*4]=b[i*2];hz[i*4+1]=b[i*2+1];hz[i*4+2]=w[i]/255;hz[i*4+3]=z[i]}g.setAttribute('aHu',new T.BufferAttribute(hz,4));(MO[m.n]||={})[m.lod]=g}}
const TX_=NB*3+4,FIL=192;
const tHu=new T.DataTexture(new Float32Array(TX_*FIL*4),TX_,FIL,T.RGBAFormat,T.FloatType);tHu.magFilter=tHu.minFilter=T.NearestFilter;
const HV=`attribute vec4 aHu;attribute float aId;uniform highp sampler2D tHu;mat4 hue_(float b){int y=int(aId+.5),x=int(b+.5)*3;return transpose(mat4(texelFetch(tHu,ivec2(x,y),0),texelFetch(tHu,ivec2(x+1,y),0),texelFetch(tHu,ivec2(x+2,y),0),vec4(0.,0.,0.,1.)));}`;
const HM=`mat4 Hm=hue_(aHu.x)*(1.-aHu.z)+hue_(aHu.y)*aHu.z;`;
let mat,prof;
function material(){if(mat)return mat;const U={tHu:{value:tHu}};mat=parche(new T.MeshStandardMaterial({roughness:.85}),{id:'gente',din:1,u:U,cabV:HV+`varying vec3 vR;varying float vZ;varying vec3 vRN;varying vec4 vA,vB,vC,vD;`,vn:HM+`vRN=normal;objectNormal=mat3(Hm)*normal;`,v:`transformed=(Hm*vec4(position,1.)).xyz;vR=position;vZ=aHu.w;{int y=int(aId+.5);vA=texelFetch(tHu,ivec2(${NB*3},y),0);vB=texelFetch(tHu,ivec2(${NB*3+1},y),0);vC=texelFetch(tHu,ivec2(${NB*3+2},y),0);vD=texelFetch(tHu,ivec2(${NB*3+3},y),0);}`,
  cabF:`varying vec3 vR;varying float vZ;varying vec3 vRN;varying vec4 vA,vB,vC,vD;float gR=.85,gB=0.,gPiel=0.;
    float rz(vec3 p){return texture2D(uRuido,p.xy*1.+p.z*.7).r;}
    vec3 brz(vec3 p){float s=p.x<0.?-1.:1.;vec2 q=vec2(p.x*s-.166,p.y-1.394);return vec3(q.x*${Math.cos(TH).toFixed(5)}+q.y*${Math.sin(TH).toFixed(5)},-q.x*${Math.sin(TH).toFixed(5)}+q.y*${Math.cos(TH).toFixed(5)},p.z+.012);}
    float bd(float d,float w){float a=fwidth(d)*.7+1e-5;return 1.-smoothstep(w-a,w+a,abs(d));}
    float in_(float d){float a=fwidth(d)*.7+1e-5;return smoothstep(a,-a,d);}`,
  color:`{vec3 r=vR;float X=abs(r.x),sem=vC.w;vec3 c;vec4 fi=texture2D(uRuido,r.xy*6.+r.z*4.);vec3 pel=mix(vec3(.012,.009,.008),vec3(.07,.035,.018),smoothstep(.45,.8,vB.w));pel=mix(pel,vec3(.42,.41,.39),smoothstep(.86,.92,vB.w));
    if(vZ<.5){c=vC.rgb*(.94+.12*fi.g);gR=.52;gPiel=1.;vec3 lab=mix(vC.rgb,vec3(.42,.10,.085),.42)*.82;
      if(r.y>1.49&&r.z>-.02){vec2 e=vec2(X-.0305,r.y-1.6218);e.y-=e.x*.12;float fr=step(.03,r.z);
        c*=1.-.22*exp(-dot(e*vec2(38.,55.),e*vec2(38.,55.)))*fr;c=mix(c,c*vec3(1.16,.88,.84),exp(-dot((r.xy-vec2(sign(r.x)*.042,1.592))*42.,(r.xy-vec2(sign(r.x)*.042,1.592))*42.))*.55*fr);c=mix(c,c*vec3(1.10,.90,.86),exp(-dot((r.xy-vec2(0.,1.594))*70.,(r.xy-vec2(0.,1.594))*70.))*.6*fr);
        float al=.0066*(1.-pow(abs(e.x)/.0158,2.2));float ab=e.y>0.?al:al*.78;float ojo=step(abs(e.x),.0158)*in_(abs(e.y)-max(ab,0.))*fr;float iri=length(vec2(X-.0305+sin(uT*.31+sem*40.)*.0018*sign(r.x),e.y-.0004));vec3 oj=mix(vec3(.40,.37,.345),mix(vec3(.05,.022,.010),vec3(.10,.05,.02),sem),in_(iri-.0058));oj=mix(oj,vec3(.004),in_(iri-.0026));oj*=.55+.45*smoothstep(.006,-.002,e.y);oj+=vec3(.3)*in_(length(vec2(X-.0305-.0018*sign(r.x),e.y-.0024))-.0011);float par=step(.985,fract(uT*.23+sem*7.));c=mix(c,oj,ojo*(1.-par));gR=mix(gR,.12,ojo);
        float pes=bd(e.y-al-.0006,.0011+.0009*vD.w*0.)*step(abs(e.x),.0165)*fr;c=mix(c,vec3(.012),pes*.9);
        vec2 b=vec2(X-.0315,r.y-1.6395);b.y-=.0035-b.x*b.x*22.-b.x*.05;float cej=in_(abs(b.y)-(.0036-.0020*smoothstep(-.004,.020,b.x)))*in_(abs(b.x)-.0185)*fr*(.65+.35*step(.35,fract((r.x*1.6+r.y)*420.)));c=mix(c,pel*.9+c*.06,cej*.88);
        float mb=.0215*(1.-.0);vec2 m=vec2(r.x,r.y-1.5612);float bo=in_(abs(m.x)-mb);float sup=.0052*(1.-pow(abs(m.x)/mb,2.))-.0011*exp(-m.x*m.x*90000.),inf=.0078*(1.-pow(abs(m.x)/mb,2.3));float la=in_(m.y>0.?m.y-sup:-m.y-inf)*bo*step(.05,r.z);c=mix(c,lab,la*.85);c=mix(c,vec3(.05,.015,.012),bd(m.y+.0004*0.,.0008)*bo*step(.05,r.z)*.85);gR=mix(gR,.35,la);
        float na=in_(length(vec2(X-.0064,(r.y-1.5838)*1.25))-.0031)*step(.085,r.z);c=mix(c,vec3(.03,.012,.01),na*.8);
        if(vD.w>=10.){float ba=smoothstep(1.588,1.572,r.y+max(0.,.035-X)*.22)*smoothstep(1.495,1.525,r.y)*step(.0,r.z)*(1.-la);float bg=smoothstep(.010,.004,abs(r.y-1.5755))*step(X,.026)*step(.08,r.z);c=mix(c,pel+c*.25,max(ba*.62,bg*.75)*(.55+.45*fi.b));}}
      if(X>.0765&&r.y>1.575&&r.y<1.65)c*=.72+.28*smoothstep(.0,.6,abs(vRN.x));c*=mix(1.,.62,smoothstep(1.53,1.505,r.y)*smoothstep(1.44,1.50,r.y)*smoothstep(-.02,.03,r.z));
      vec3 q=brz(r);if(q.y<-.60&&r.y<1.2){float un=0.;c=mix(c,c*vec3(1.10,.92,.88),smoothstep(-.63,-.68,q.y)*.7);}}
    else if(vZ<1.5){c=vA.rgb;float pt=mod(vD.w,10.);vec3 q=brz(r);bool man=q.y<-.02&&X>.165+max(0.,(1.38-r.y)*.02)&&q.x>-.09;vec2 g=man?vec2(atan(q.x,q.z)*.055,q.y):vec2(r.x,r.y);
      if(pt<.5){}else if(pt<1.5){c=mix(c,vA.rgb*.25+.55*step(.5,sem)+.01,step(.5,fract(g.y*16.)));}else if(pt<2.5){float a=step(.6,fract(g.x*20.)),b=step(.6,fract(g.y*20.));c*=1.-.32*a-.32*b;c=mix(c,vec3(.7,.68,.62),(bd(fract(g.x*20.)-.3,.04)+bd(fract(g.y*20.)-.3,.04))*.35);}else if(pt<3.5&&r.z>0.&&!man){vec2 u=(r.xy-vec2(0.,1.285))/vec2(.085,.065);float m=in_(max(abs(u.x),abs(u.y))-1.);float d=texture2D(uRuido,u*.13+sem).r;c=mix(c,mix(vec3(.75,.72,.65),fract(sem*vec3(3.,7.,11.))*.7,step(.5,d)),m*step(.38,texture2D(uRuido,u*.35+sem*3.).g));}else if(pt<4.5&&pt>3.5){c=mix(c,vec3(.72,.71,.68),smoothstep(.0,.01,r.y-1.30)*(man?0.:1.)*step(r.y,1.46)*.0);}
      else if(pt>4.5&&pt<5.5&&!man){float bx=step(X,.13)*step(1.02,r.y);c=mix(c,vec3(.62,.75,.03),bx*.0+step(1.0,r.y)*step(X,.165));float cin=bd(r.y-1.14,.022)+bd(X-.088,.020)*step(1.14,r.y);c=mix(c,vec3(.72,.73,.72),clamp(cin,0.,1.));}
      gR=.92;c*=.90+.16*texture2D(uRuido,g*14.).b;float te=sin(g.x*1900.)*sin(g.y*1900.);c*=1.+.05*te*smoothstep(.0008,.0001,fwidth(g.x));
      gB+=(man?sin(q.y*95.+q.z*50.+fi.r*5.)*.0016*smoothstep(-.02,-.10,q.y):sin(r.y*70.+r.x*28.*sign(r.x)+fi.r*6.)*.0022*smoothstep(1.24,1.04,r.y)+sin((X-.05)*60.+r.y*45.+fi.g*4.)*.0014*smoothstep(1.36,1.28,r.y)*smoothstep(.06,.14,X));
      if(vD.w>=0.&&!man){float cu=length(vec2(r.x,r.z+.012))-.064-max(0.,r.z)*.1;c*=1.-.28*bd(cu-.017,.0014)*step(1.40,r.y);if(mod(vD.w,10.)>1.5&&mod(vD.w,10.)<2.5||mod(vD.w,10.)>5.5){float pl=step(0.,r.z);c*=1.-.30*bd(r.x-.014,.0010)*pl;float bt=length(vec2(r.x,mod(r.y-.965,.078)-.039))-.0052;c=mix(c,vec3(.75,.74,.70),in_(bt)*pl*step(.94,r.y));}}
      if(man){float fi_=abs(q.y+.172);c*=1.-.25*bd(fi_,.0012);}else c*=1.-.25*bd(r.y-.935,.0012);}
    else if(vZ<2.5){c=vB.rgb;float vq=dot(vB.rgb,vec3(.33));gR=.9;float tw=sin((r.y+r.x)*2600.);c*=.88+.22*fi.b;c*=1.+.07*tw*smoothstep(.0006,.0001,fwidth(r.y));float dn=step(vB.r*1.25,vB.b);
      c=mix(c,c*1.75+.02,dn*smoothstep(.07,.0,abs(X-.095))*smoothstep(.0,.05,r.z)*smoothstep(.50,.62,r.y)*smoothstep(.88,.78,r.y)*.75);float a=atan(r.z+.004,X-.095);float cost=bd(abs(r.z+.006),.0012)*step(.12,X);c*=1.-.35*cost;c*=1.-.35*bd(X,.0016)*step(.80,r.y);
      if(r.y>.80&&r.z<-.02){vec2 b=abs(vec2(X-.068,r.y-.925))-vec2(.040,.048);float d=max(b.x,b.y+max(0.,X-.068)*0.);c*=1.-.35*bd(d,.0012)-.18*bd(d+.005,.0008);}if(r.y>.90&&r.z>.0){float d=length(vec2(X-.150,r.y-1.0))-.072;c*=1.-.35*bd(d,.0012);}
      float ci_=smoothstep(.984,.986,r.y)*step(r.y,1.020);vec3 cu=mix(vec3(.030,.018,.012),vec3(.12,.06,.03),step(.6,sem));c=mix(c,cu,ci_);gR=mix(gR,.42,ci_);float he=in_(max(abs(r.x)-.019,abs(r.y-1.002)-.015))*step(0.,r.z);c=mix(c,vec3(.55,.52,.45),he);
      c*=1.-.25*bd(r.y-.068,.0015);gB+=sin(r.y*88.+r.z*40.+fi.r*6.)*.0022*(smoothstep(.60,.52,r.y)*smoothstep(.42,.48,r.y)+smoothstep(.26,.12,r.y)*1.2)+sin(r.y*70.+X*90.+fi.g*5.)*.0018*smoothstep(.80,.88,r.y)*smoothstep(.97,.90,r.y)*step(0.,r.z);}
    else if(vZ<3.5){float an=r.y>1.70?atan(r.z+.03,r.x)*14.:0.;float h=texture2D(uRuido,vec2(r.x*7.+r.z*6.+an*.05,r.y*.9)).b;float h2=texture2D(uRuido,vec2(r.x*22.+r.z*19.,r.y*1.7)).b;c=pel*(.55+h*.8+h2*.4);gR=.78;gB+=(h2-.5)*.0010+(h-.5)*.0016;}
    else if(vZ<4.5){float bl=step(.5,vA.w);vec3 za=mix(vec3(.62,.61,.58),mix(vec3(.02,.02,.022),vec3(.10,.045,.025),step(.75,vA.w)),bl);float so=in_(r.y-.026);c=mix(za,mix(vec3(.60,.59,.55),vec3(.02),step(.62,vA.w)),so);c*=1.-.35*bd(r.y-.027,.0014);float cor=step(.03,r.z)*step(r.z,.105)*step(abs(X-.108),.022)*step(.045,r.y);c=mix(c,mix(vec3(.8),za*.5,bl*0.+step(vA.w,.25)),cor*step(.5,fract(r.z*62.))*(1.-so)*step(vA.w,.75));gR=mix(.75,.38,step(.75,vA.w));c*=.88+.2*fi.b;}
    else if(vZ<6.5){c=vD.rgb*(.9+.15*fi.b);gR=mix(.9,.28,step(1.4,abs(r.y-0.))*step(4.9,mod(vD.w,10.))*step(mod(vD.w,10.),5.1));if(r.y>1.6&&dot(vD.rgb,vec3(1.))>1.2&&vD.r>vD.b*1.4){c*=.78+.22*sin(length(r.xz)*900.);}}
    else{c=vec3(.012,.014,.018);gR=.07;}
    diffuseColor.rgb=max(c,vec3(.002));}`,
  rug:`roughnessFactor=mix(gR,gR*.55,uMoj);`,nor:`if(gB!=0.){vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);float hx=dFdx(gB),hy=dFdy(gB);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float de=dot(dx,r1);vec3 g=sign(de)*(hx*r1+hy*r2);float lj=smoothstep(.006,.0015,length(dx));normal=normalize(mix(normal,normalize(abs(de)*normal+g*1.),lj));}`,
  emi:`if(gPiel>.5){float sss=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.35,.2)*sss*.35*max(uSol.y,0.)*(1.-uNoche);}`});
  mat.userData.U=U;prof=new T.MeshDepthMaterial();prof.onBeforeCompile=s=>{s.uniforms.tHu=U.tHu;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+HV).replace('#include <begin_vertex>',HM+`vec3 transformed=(Hm*vec4(position,1.)).xyz;`)};return mat}
function malla_(g0,n){const g=new T.BufferGeometry();g.index=g0.index;for(const k in g0.attributes)g.setAttribute(k,g0.attributes[k]);const a=new T.InstancedBufferAttribute(new Float32Array(n),1);a.setUsage(T.DynamicDrawUsage);g.setAttribute('aId',a);const m=new T.InstancedMesh(g,material(),n);m.customDepthMaterial=prof;m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.count=0;return {m,a,n:0,cap:n}}
const D_=tHu.image.data;
function colores(f,p){const k=(f*TX_+NB*3)*4;const c1=p.c1,c2=p.c2,c3=p.c3,c4=p.c4||GRIS;D_[k]=c1[0];D_[k+1]=c1[1];D_[k+2]=c1[2];D_[k+3]=p.zap??.1;D_[k+4]=c2[0];D_[k+5]=c2[1];D_[k+6]=c2[2];D_[k+7]=p.pelo??.2;D_[k+8]=c3[0];D_[k+9]=c3[1];D_[k+10]=c3[2];D_[k+11]=p.id??.5;D_[k+12]=c4[0];D_[k+13]=c4[1];D_[k+14]=c4[2];D_[k+15]=(p.pat||0)+(p.barba?10:0)}
const GRIS=[.2,.2,.21];
export class Heroe{
  constructor(esc){const q=malla_(MO.heroe[0],1);this.m=q.m;q.m.count=1;q.m.setMatrixAt(0,new T.Matrix4());q.a.setX(0,0);esc.add(this.m);this.f=0;this.gol=0;this.apu=0;this.ropa={c1:[.80,.50,.015],c2:[.045,.075,.17],c3:[.40,.225,.14],c4:[.02,.02,.02],zap:.1,pelo:.2,id:.37,pat:0,barba:1};this.v=0;this.t=0}
  anima(dt,o){this.t+=dt;const v=o.v||0;this.v+=(v-this.v)*min(1,dt*14);const M={pie:0,aire:9,sentado:6,moto:1,bici:3,caido:4,manos:2}[o.pose];if(M===0)this.f+=(o.atr?-1:1)*v*dt/zancada(this.v);else if(M===3)this.f+=dt*min(1.5,v*.21);if(this.gol>0)this.gol=max(0,this.gol-dt*3);const P_=this.P_||(this.P_={id:.37});{const y=this.m.rotation.y,dy=Math.atan2(sin(y-(this.y0??y)),cos(y-(this.y0??y)));this.y0=y;const li=ci(-dy/max(dt,.004)*this.v*.016,-.24,.24),ac=ci((v-(this.va??v))/max(dt,.004)*.022,-.16,.18);this.va=v;const k=min(1,dt*7);this.li=(this.li||0)+(li-(this.li||0))*k;this.ac=(this.ac||0)+(ac-(this.ac||0))*k;P_.lad_=M===0?this.li:0;P_.ace_=M===0?this.ac:0}P_.pose=M;P_.f=this.f;P_.v=this.v;P_.inc=o.rec>0?-.35:o.inc||0;P_.apu=(this.apu>0||o.rec>0)&&(M===0||M===1);P_.gol=this.gol;P_.giro=o.giro;P_.arm=o.arm;P_.larga=o.larga;P_.tor=o.tor||0;P_.aga=o.aga||0;P_.giroA=o.giroA||0;P_.rec=o.rec||0;esqueleto(P_,this.t);if(o.arm)o.alPoner(P_);
    // transición suave entre poses
    if(this.pm!==M){this.pm=M;this.mz=1;this.pv=this.ul?this.ul.slice():null}escribe(D_,0);if(this.mz>0&&this.pv){this.mz=max(0,this.mz-dt*6);const k=this.mz*this.mz;for(let i=0;i<NB*12;i++)D_[i]+=(this.pv[i]-D_[i])*k}this.ul=D_.slice(0,NB*12);colores(0,this.ropa);tHu.needsUpdate=true}
}
export class Multitud{
  constructor(esc,n=150){this.k={};for(const t in MO){if(t==='heroe')continue;const a=malla_(MO[t][1],8),b=malla_(MO[t][2],30),c=malla_(MO[t][3],70);c.m.castShadow=false;b.m.name=c.m.name='lejos';esc.add(a.m,b.m,c.m);this.k[t]=[a,b,c]}this.max=min(n,FIL-1);this.n=0;this.M=new T.Matrix4();this.q=new T.Quaternion();this.e=new T.Euler(0,0,0,'YXZ');this.v=new T.Vector3();this.s=new T.Vector3()}
  inicia(cam,t){this.n=0;this.t=t;this.cam=cam;if(cam){const e=cam.matrixWorld.elements;this.dx=-e[8];this.dz=-e[10]}for(const k in this.k)for(const l of this.k[k])l.n=0}
  pon(p){if(this.n>=this.max)return;const X=p.x-this.cam.position.x,Z=p.z-this.cam.position.z,d=hypot(X,Z);if(d>9&&(X*this.dx+Z*this.dz)<d*-.05)return;const K=this.k[p.tp]||this.k.joven;let i0=d<4.5?0:d<16?1:2,l=K[i0];while(l&&l.n>=l.cap)l=K[++i0];if(!l)return;const f=++this.n,i=l.n++;this.e.set(p.cab||0,p.h,p.ala||0);this.q.setFromEuler(this.e);const k=p.alt||1;this.M.compose(this.v.set(p.x,p.y,p.z),this.q,this.s.set(k*(p.gor||1),k,k*(p.gor||1)));l.m.setMatrixAt(i,this.M);l.a.setX(i,f);
    esqueleto(p,this.t);if(p.arm&&p.est!==2)this.alPoner?.(p,this.M);escribe(D_,f*TX_*4);colores(f,p)}
  fin(){for(const k in this.k)for(const l of this.k[k]){l.m.count=l.n;l.m.visible=l.n>0;if(l.n){l.m.instanceMatrix.needsUpdate=l.a.needsUpdate=true}}tHu.needsUpdate=true}
}
// ── Vestuario ──
const CAM=[[.66,.65,.62],[.05,.10,.26],[.30,.035,.035],[.035,.036,.04],[.07,.22,.13],[.40,.16,.20],[.20,.34,.46],[.62,.44,.10],[.46,.40,.31],[.25,.26,.28],[.55,.24,.10],[.16,.08,.16]],PAN=[[.045,.075,.16],[.09,.14,.26],[.028,.03,.035],[.24,.19,.13],[.13,.135,.14],[.05,.06,.10],[.16,.21,.30]],PIE=[[.52,.33,.235],[.44,.265,.175],[.34,.195,.125],[.23,.125,.078],[.13,.072,.048],[.085,.048,.034]],ACC=[[.05,.06,.09],[.35,.04,.04],[.03,.03,.035],[.09,.13,.07],[.50,.48,.44],[.05,.13,.30]];
const el=a=>a[Math.random()*a.length|0],az=Math.random;
export const ropa=tp=>{tp??=el(['joven','joven','gorra','senor','mujer','mujer','senora','chica','chica']);const f=tp==='mujer'||tp==='senora'||tp==='chica',vi=tp==='senor'||tp==='senora';return {tp,c1:el(CAM),c2:el(PAN),c3:el(PIE).map(v=>v*(.9+az()*.2)),c4:tp==='senor'?el([[.62,.52,.34],[.60,.56,.46],[.12,.08,.05]]):el(ACC),id:az(),zap:tp==='senor'?.8+az()*.15:az()*.72,pelo:vi&&az()<.6?.95:az()*.8,pat:tp==='senor'?el([6,2,2,6]):tp==='gorra'?el([6,1,0]):tp==='senora'?el([3,0,1]):el([0,0,1,3,3]),barba:!f&&az()<.45,alt:(f?.93:.975)+az()*.07,gor:.95+az()*.12}};
export const ropaPoli=()=>({...ropa('gorra'),c1:[.10,.13,.045],c2:[.055,.075,.03],c4:[.07,.095,.035],pat:5,barba:false,alt:1,gor:1,zap:.7});
export const ropaMoto=()=>({...ropa('moto'),c4:el([[.02,.02,.022],[.5,.03,.03],[.6,.6,.6],[.03,.08,.3],[.55,.32,.02]]),pat:az()<.55?5:0});
export {W as HUESOS};
