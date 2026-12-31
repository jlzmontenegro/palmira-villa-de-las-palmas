// Tren cañero: cabezote de trompa con sus cromos y vagones de reja colmados de caña quemada y verde.
const {sin,cos,PI,min,max}=Math,B=[1,1,1],NG=[.022,.022,.025],GR=[.13,.13,.14],CR=[.62,.63,.65],VI=[.02,.025,.03],AMB=[1,.45,.04],RO=[.8,.02,.02];
const CAB=[[-1,0],[-1,.45],[-.99,.55],[-.93,.94],[-.86,.985],[-.7,1],[0,1]],TROMPA=[[-1,0],[-1,.62],[-.95,.86],[-.80,.97],[-.5,1],[0,1]];
// guardabarro en arco sobre una llanta
const arco=(g,x,y,z,r,w,a0,a1,c,n=10)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,p=(t,q,R=r)=>[x+q*w/2,y+sin(t)*R,z+cos(t)*R];g.cuad(p(a,-1),p(b,-1),p(b,1),p(a,1),c);g.cuad(p(a,1,r-.03),p(b,1,r-.03),p(b,-1,r-.03),p(a,-1,r-.03),c);for(const q of [-1,1]){const A=p(a,q),C=p(b,q),D=p(b,q,r-.05),E=p(a,q,r-.05);q>0?g.cuad(A,C,D,E,c):g.cuad(E,D,C,A,c)}}};
export function cabezote(P,D,V,L){
  // cabina, trompa y capó
  P.loft([[.28,1.10,1.02,2.82,1,.03],[.40,1.15,1.0,2.93,1,.05],[1.22,1.15,1.0,2.93,1,.05],[1.42,1.13,1.0,2.80,1,.04],[1.74,1.06,1.0,2.02,1,.02]],B,0,CAB);
  P.loft([[1.60,.80,.98,1.98,1,.03],[2.20,.75,.95,1.91,1,.03],[2.78,.68,.92,1.76,1,.03],[2.93,.63,.94,1.66,1,.02]],B,0,TROMPA);
  P.caja(0,1.93,2.15,.10,.05,1.2,B);for(const s of [-1,1]){arco(P,s*1.0,.50,2.0,.63,.46,.12,PI-.12,B,12);P.caja(s*.86,1.0,2.60,.34,.30,.40,B)}
  // parabrisas partido, ventanas laterales y trasera
  const pb=(x0,x1)=>{const q=(x,k)=>[x*(1-.05*k),2.07+.68*k,1.735-.285*k];V.cuad(q(x0,0),q(x1,0),q(x1,1),q(x0,1),VI)};pb(-.98,-.03);pb(.03,.98);
  for(const s of [-1,1]){const x=(v)=>s*(1.15*(v<.55?.995:.99-(v-.55)/.39*.06)+.012),q=(z,y)=>[x((y-1)/1.93),y,z],a=[q(.55,2.08),q(1.40,2.08),q(1.24,2.72),q(.55,2.72)];s>0?V.cuad(a[1],a[0],a[3],a[2],VI):V.cuad(a[0],a[1],a[2],a[3],VI);
    // puerta, manija, peldaños y tanque
    for(const [z,y,h,l] of [[.50,1.92,1.72,.014],[1.46,1.52,.92,.014]])D.caja(s*1.158,y,z,.012,h,l,NG);D.caja(s*1.158,1.06,.98,.012,.014,.95,NG);D.caja(s*1.175,1.90,.62,.03,.04,.16,CR);
    D.cil([s*.98,.78,.95],[s*.98,.78,-.10],.31,.31,16,CR);for(const z of [.78,.42,.06])D.cil([s*.98,.78,z-.03],[s*.98,.78,z+.03],.322,.322,16,GR);D.caja(s*1.0,1.09,.45,.40,.03,.9,GR);D.caja(s*1.02,.62,1.18,.32,.05,.34,CR);D.caja(s*1.02,.98,1.18,.28,.04,.30,CR);
    // chimeneas con su protector y filtros de aire
    D.cil([s*1.0,1.05,.10],[s*1.0,3.30,.10],.075,.075,12,CR);D.cil([s*1.0,1.55,.10],[s*1.0,2.65,.10],.115,.115,12,[.50,.51,.53]);for(let i=0;i<9;i++)D.caja(s*1.0,1.65+i*.11,.215,.10,.035,.012,NG);D.cil([s*1.0,3.30,.10],[s*1.04,3.52,-.02],.075,.08,12,CR);
    D.cil([s*.98,1.36,1.92],[s*.98,1.96,1.92],.165,.165,14,CR);D.cil([s*.98,1.96,1.92],[s*.98,2.03,1.92],.12,.10,12,NG);D.cil([s*.98,1.55,1.92],[s*.72,1.55,1.92],.06,.06,8,NG);
    // espejos
    D.cil([s*1.10,2.70,1.46],[s*1.40,2.66,1.58],.014,.014,5,CR);D.cil([s*1.12,2.08,1.52],[s*1.40,2.12,1.58],.014,.014,5,CR);D.caja(s*1.42,2.40,1.58,.20,.58,.07,CR);D.caja(s*1.42,2.40,1.54,.17,.52,.012,VI);
    // farolas, direccionales y luces traseras
    D.caja(s*.90,1.03,2.83,.30,.24,.06,CR);L.caja(s*.90,1.03,2.865,.24,.17,.03,[1,1,.94],1);L.caja(s*1.10,1.12,2.62,.05,.08,.12,AMB,6);L.caja(s*.62,.86,-2.98,.24,.12,.05,RO,2);
    // chasís y guardabarros traseros
    D.caja(s*.43,.80,-.72,.11,.26,4.5,GR);arco(D,s*.96,.50,-.95,.60,.56,.35,PI-.9,NG,8);arco(D,s*.96,.50,-2.0,.60,.56,.9,PI-.35,NG,8);D.caja(s*.96,.52,-2.72,.56,.56,.03,NG);D.cil([s*.45,.5,2.0],[s*.95,.5,2.0],.08,.08,8,GR);for(const z of [-.95,-2.0])D.cil([0,.5,z],[s*.95,.5,z],.10,.10,8,GR)}
  // persiana, bómper, visera y luces del techo
  D.caja(0,1.30,2.95,1.10,.80,.05,CR);D.caja(0,1.30,2.98,.96,.68,.02,NG);for(let i=0;i<13;i++)D.caja(-.45+i*.075,1.30,2.995,.022,.68,.02,CR);D.caja(0,1.30,2.998,.96,.02,.02,CR);
  D.caja(0,.60,3.04,2.36,.36,.14,CR);D.caja(0,.60,3.115,.70,.14,.012,NG);for(const s of [-1,1])L.caja(s*.72,.60,3.118,.20,.11,.012,[1,1,.9],1);D.caja(0,.38,2.98,2.1,.10,.10,NG);
  D.caja(0,2.84,1.52,2.02,.035,.26,CR);for(let i=-2;i<=2;i++)L.caja(i*.36,3.0,1.16,.10,.06,.14,AMB,5);D.cil([.42,3.0,.85],[.42,3.05,.25],.045,.035,8,CR);D.cil([-.42,3.0,.85],[-.42,3.05,.35],.045,.035,8,CR);
  // detrás de la cabina: mangueras, plataforma y quinta rueda
  D.caja(0,2.35,.27,1.1,.42,.02,VI);D.caja(0,.95,-.15,.80,.04,.75,GR);for(const [x,c] of [[-.16,[.40,.02,.02]],[0,[.02,.08,.38]],[.16,NG]]){D.cil([x,1.70,.24],[x*1.2,1.25,-.35],.02,.02,6,c);D.cil([x*1.2,1.25,-.35],[x,1.12,-1.0],.02,.02,6,c)}
  D.cil([0,.98,-1.5],[0,1.08,-1.5],.52,.52,18,NG);D.caja(0,.95,-1.5,.9,.08,.7,GR);for(const z of [.2,-1.0,-2.5])D.caja(0,.80,z,.85,.16,.12,GR)}
// Caña: tallos quemados, pajizos y verdes; semilla fija para que todos los vagones salgan iguales
const TAL=[[.27,.20,.075],[.33,.26,.11],[.19,.105,.055],[.14,.075,.05],[.24,.27,.085],[.38,.33,.17],[.21,.16,.07]];
export function vagon(D,L,t){const l=t.L,w=t.W/2,c=[.24,.055,.035],h1=3.55;let q=7;const rn=()=>(q=(q*16807)%2147483647)/2147483647,gs=()=>rn()+rn()+rn()-1.5,tal=()=>{const k=TAL[rn()*TAL.length|0],m=.75+rn()*.45;return k.map(v=>min(.42,v*m))};
  // plataforma y rodaje
  D.caja(0,.98,0,w*1.9,.14,l,GR);for(const s of [-1,1]){D.caja(s*.45,.80,0,.12,.26,l-.3,GR);D.caja(s*w*.62,.52,-l/2+.12,.5,.5,.03,NG);L.caja(s*w*.76,.98,-l/2-.03,.25,.12,.05,RO,2);L.caja(s*(w+.01),.98,l/2-.5,.03,.07,.12,AMB,5);L.caja(s*(w+.01),.98,-.2,.03,.07,.12,AMB,5)}for(const z of [2.4,-2.4,-1.35])D.cil([-w*.8,.45,z],[w*.8,.45,z],.09,.09,8,GR);D.caja(0,.80,l/2+.5,.14,.12,1.2,GR);
  // el bulto: un lomo colmado que asoma por encima de la reja
  const lomo=z=>h1-.10+.30*Math.sqrt(max(0,1-Math.pow(Math.abs(z)/(l/2),4)))+.07*sin(z*2.3)+.05*sin(z*5.1+1),E=[];for(let i=0;i<=10;i++){const z=-l/2+.10+(l-.20)*i/10;E.push([z,w-.13,1.04,lomo(z)-.06,1,.12])}D.loft(E,[.125,.088,.040],0,[[-1,0],[-1,.80],[-.95,.90],[-.78,.97],[-.45,1],[0,1]]);
  const palo=(x,y,z,dx,dy,dz,le,r,n=3)=>{const m=le/2/Math.hypot(dx,dy,dz),a=[x-dx*m,y-dy*m,z-dz*m],b=[x+dx*m,y+dy*m,z+dz*m];for(const p of [a,b])p[2]=max(-l/2-.10,min(l/2+.10,p[2]));D.cil(a,b,r,r*.9,n,tal(),0,n>3)};
  // costados: tallos acostados y enredados, algunos salidos entre los parales
  for(const s of [-1,1])for(let i=0;i<340;i++){const y=1.10+rn()*(h1-1.05),z=(rn()-.5)*(l+.5);palo(s*(w-.12+rn()*.11),y,z,gs()*.12,gs()*.42,1,1.1+rn()*1.1,.026+rn()*.014)}
  // copete
  for(let i=0;i<300;i++){const x=(rn()-.5)*2*(w-.12),z=(rn()-.5)*(l+.3),u=Math.abs(x)/w;palo(x,lomo(z)+.03+rn()*.10-.22*u*u*u,z,gs()*.75,gs()*.16,1,1.0+rn()*1.2,.027+rn()*.014)}
  // puntas por delante y por detrás
  for(const s of [-1,1])for(let i=0;i<210;i++){const x=(rn()-.5)*2*(w-.14),y=1.10+rn()*(h1-1.0);palo(x,y,s*(l/2-.16+rn()*.12),gs()*.55,gs()*.5,1,.5+rn()*.3,.027+rn()*.014,5)}
  // hojas secas y cogollos que cuelgan
  for(let i=0;i<130;i++){const s=rn()<.5?-1:1,z=(rn()-.5)*(l-.4),y=1.6+rn()*(h1-1.35),x=s*(w+.01+rn()*.05),g=rn()<.4?[.13,.22,.05]:[.34,.28,.13],le=.35+rn()*.5,dz=gs()*.5,a=[x,y,z],b=[x,y,z+.045],e=[x+s*(.05+rn()*.10),y-le,z+dz];D.tri(a,b,e,g);D.tri(b,a,e,g)}
  // reja: parales, largueros y malla delgada
  for(let i=0;i<=8;i++)for(const s of [-1,1])D.caja(s*w,2.28,-l/2+i*l/8,.08,2.62,.08,c);for(const s of [-1,1]){for(const y of [1.12,1.95,2.75,h1])D.caja(s*w,y,0,.055,y===h1?.09:.055,l,c);for(let i=0;i<5;i++)D.caja(-w+i*w/2,2.28,s*l/2,.075,2.62,.075,c);for(const y of [1.12,2.35,h1])D.caja(0,y,s*l/2,w*2,.06,.055,c)}}
