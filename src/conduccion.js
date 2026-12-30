// Conducción del jugador: un modelo para carros y otro para motos. El tráfico y las patrullas usan uno más barato.
// Ejes del vehículo: vf hacia adelante, vl hacia la derecha; el giro r es positivo hacia la derecha.
const {sin,cos,tan,atan,atan2,abs,sqrt,exp,min,max,sign,ceil}=Math,G=9.81;
const ci=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=ci((v-a)/(b-a),0,1);return v*v*(3-2*v)};
// ── Motor y caja: cada marcha llega a una fracción de la velocidad máxima y empuja menos que la anterior ──
const REL=[.24,.42,.62,.82,1.04],EMP=[1.06,.86,.66,.50,.40],par=x=>x>1.02?.05:.72+.90*x-.62*x*x;
export function motor(v,t,ac,vf,dt){
  if(t.elec){v.mar=0;v.vuel=ci(vf/t.vm,0,1);v.tcm=0;return t.ac*(1-.80*v.vuel)}
  let g=v.mar||1;v.tcm=max(0,(v.tcm||0)-dt);const x=q=>max(0,vf)/(t.vm*REL[q-1]);
  if(v.tcm<=0){if(g<5&&x(g)>(ac>.1?.94:.62)){g++;v.tcm=t.moto?.13:t.L>5.5?.42:.24}else if(g>1&&x(g)<(ac>.1?.48:.36)){g--;v.tcm=.12}}
  v.mar=g;v.vuel=ci(x(g),0,1.05);return t.ac*EMP[g-1]*par(v.vuel)*(v.tcm>0?.15:1)}
const arrastre=t=>((t.elec?t.ac*.20:t.ac*EMP[4]*par(.96))-.35)/(t.vm*t.vm);
const TRAS=new Set(['deportivo','lujo','camioneta','bus','expreso','camion','grua']);
// ── Carro: dos ejes, llantas que patinan al pasar su límite y peso que se va adelante al frenar y atrás al acelerar ──
export function carro(v,ac,gi,fm,dt,t,moj,pe,mot){
  const a=t.ej,L=2*a,gr=t.L>5.5,mu=(gr?.72:1.24)*(1-.30*moj)*(v.tie?.80:1),alto=gr?1.05:t.ht>1.7?.68:.54,tras=TRAS.has(v.tipo),kd=arrastre(t);
  const n=ceil(dt/.0085),h=dt/n;let r=v.wr||0,axf=v.axf||0,des=0,ay=0,ax=0;
  for(let i=0;i<n;i++){let s=sin(v.h),c=cos(v.h);const vf=v.vx*s+v.vz*c,vl=-v.vx*c+v.vz*s,V=abs(vf),be=V>4?atan2(vl,V):0;
    // dirección: a más velocidad, menos ángulo; si el carro se atraviesa, contravolantea un poco
    const lim=min(.58,atan(L*mu*G/max(V*V,1))+.10),ob=ci(gi*lim+(abs(be)>.07?be*.55:0),-.62,.62);v.gi+=(ob-v.gi)*min(1,h*(gi?6.5:9));const de=v.gi;
    let fx=0,fre=0;if(ac>0)fx=vf<-.5?13*ac:motor(v,t,ac,vf,h)*mot*ac;else if(ac<0){if(vf>.5)fre=12.5*-ac;else fx=-t.ac*.55*max(0,1+vf/9)*mot*-ac;motor(v,t,0,vf,h)}else{motor(v,t,0,vf,h);fre=1.1}
    // carga de cada eje
    const tr=ci(alto*axf/(G*L),-.30,.30),Nf=G*(.5-tr),Nr=G*(.5+tr),mL=mu*1.55;let Ff=0,Fr=0;if(tras)Fr=ci(fx,-mL*Nr,mL*Nr);else Ff=ci(fx,-mL*Nf,mL*Nf);
    const sg=sign(vf);if(fre){const f=min(fre,mu*G*1.02);Ff-=sg*f*.62;Fr-=sg*f*.38}if(fm)Fr=-sg*mu*Nr*.75;
    const cir=(F,N)=>sqrt(max(.12,1-(F/(mL*N))**2)),k=ss(2,5,vf);
    const af=atan2(vl+a*r,max(V,1))-de,ar=atan2(vl-a*r,max(V,1)),ll=(q,B)=>-sin(1.45*atan(B*q));
    const Yf=ll(af,8.2)*mu*Nf*cir(Ff,Nf),Yr=ll(ar,10.5)*mu*Nr*cir(Fr,Nr)*(fm?.42:1);
    ax=Ff*cos(de)+Fr-Yf*sin(de)*k-sg*min(V/h,.35)-kd*vf*V-pe*9;ay=Yf*cos(de)+Yr;
    if(V<.6&&!ac&&abs(pe)<.12){ax=-vf/h*.3}
    axf+=(ax-axf)*min(1,h*9);
    const rk=vf*tan(de)/L,rd=r+(a*(Yf*cos(de)-Yr)/(a*a*1.15))*h;r=rd*k+rk*(1-k);r*=exp(-h*(fm?.25:.9)*k);
    let nf=vf+ax*h,nl=(vl+ay*h)*k+(1-k)*vl*exp(-h*16);if(!ac&&abs(nf)<.05)nf=0;if(fre&&sign(nf)!==sg)nf=0;
    v.vx=s*nf-c*nl;v.vz=c*nf+s*nl;v.h-=r*h;des=k*(abs(ar)>.13||fm&&V>4?abs(vl-a*r):0)+(1-k)*0}
  v.wr=r;v.axf=axf;v.der=des;v.dirR=-v.gi*1.05;const s=sin(v.h),c=cos(v.h);v.vf=v.vx*s+v.vz*c;v.con=1;return [axf,r*v.vf]}
// ── Caballito: el jinete jala el manubrio y sostiene la moto en la rueda de atrás. Con gas sube y sin gas baja;
// si se le va la mano con el gas, se va de espaldas ──
export function caballito(v,ac,dt,fm){const V=v.vf||0,h=min(dt,.05),on=v.cbo&&!fm&&V>(v.wa>.1?1.6:3)&&!v.ai;v.wa||=0;v.ww||=0;
  if(on){v.wt=(v.wt||0)+h;v.we=ci((v.we||0)+h*(ac>.1?.085:ac<-.1?-.9:-.24),0,.75);const ob=ac<-.1?.22:.60+v.we+.035*sin(v.wt*3.1);v.ww+=((ob-v.wa)*26-v.ww*7.5)*h}
  else{v.we=0;v.ww-=(v.wa>0?7.5:0)*h}
  v.wa+=v.ww*h;if(v.wa<=0){if(v.ww<-.9)v.wg=-v.ww;v.wa=0;v.ww=max(0,v.ww);if(!on)v.wt=0}if(v.wa>1.24&&on)v.atrasc=1}
// ── Moto: el manubrio pide inclinación, y es la inclinación la que hace girar ──
export function moto(v,ac,gi,fm,dt,t,moj,pe,mot){
  const mu=1.12*(1-.30*moj)*(v.tie?(v.tipo==='doble'?.95:.76):1),L=2*t.ej,kd=arrastre(t),n=ceil(dt/.0125),h=dt/n;let r=0,ax=0;const wa=v.wa||0;if(wa>.05)gi*=1-.6*ss(.05,.6,wa);
  for(let i=0;i<n;i++){let s=sin(v.h),c=cos(v.h);let vf=v.vx*s+v.vz*c,vl=-v.vx*c+v.vz*s;const V=abs(vf);let fre=0;ax=0;
    if(ac>0)ax=vf<-.5?12:motor(v,t,ac,vf,h)*mot*ac;else{motor(v,t,0,vf,h);if(ac<0){if(vf>.4)fre=11*(v.pf||1)*-ac;else ax=-2.2*max(0,1+vf/2.2)*-ac}else fre=1.0}if(fm)fre=max(fre,5.5);
    fre=min(fre,mu*G*(v.pf||1));ax-=sign(vf)*min(V/h,fre+.30)+kd*vf*V+pe*9;
    // frenar gasta agarre: no se puede acostar igual
    const q=ss(1.2,6.5,V),lim=atan(mu*sqrt(max(.25,1-(fre/(mu*G*1.25))**2)))*q,F=ci(gi,-1,1)*lim;v.phi??=v.gl||0;v.vph??=0;const w0=V>18?5.6:7.2;v.vph=ci(v.vph+((F-v.phi)*w0*w0-1.8*w0*v.vph)*h,-2.7,2.7);v.phi=ci(v.phi+v.vph*h,-.92,.92);
    v.gi+=(gi*.60-v.gi)*min(1,h*7);const lento=vf*tan(v.gi)/L,rap=G*tan(v.phi)/max(V,2.5)*sign(vf||1),k=ss(2.5,6,V);r=ci(lento*(1-k)+rap*k,-2.1,2.1);
    if(fm&&V>5)r*=1.22;v.h-=r*h;s=sin(v.h);c=cos(v.h);vf=v.vx*s+v.vz*c;vl=-v.vx*c+v.vz*s;vf+=ax*h;if(!ac&&abs(vf)<.06)vf=0;vl*=exp(-h*(fm?1.8:17*(1-.45*moj)));v.vx=s*vf-c*vl;v.vz=c*vf+s*vl;v.vf=vf;v.der=fm&&V>5||abs(vl)>2.4?abs(vl)+(fm?1.8:0):0}
  // contramanubrio al entrar en la curva, y levanta la llanta si le sobra fuerza
  v.dirR=-ci(atan(L*r/max(abs(v.vf),1.6))-v.vph*.045,-.62,.62)*1.4;const lev=t.ac>=10&&ac>.6&&v.vf>1.5&&v.mar<3?ci((ax-7.6)*.050,0,.20):0;v.la=(v.la||0)+(lev-(v.la||0))*min(1,dt*(lev>(v.la||0)?4.5:6));caballito(v,ac,dt,fm);v.lw=max(v.la,v.wa);v.con=2;v.wr=r;return [ax,r*v.vf]}
