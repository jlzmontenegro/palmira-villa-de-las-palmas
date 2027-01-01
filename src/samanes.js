// Samanes y ceibas: tronco con raíces, ramas que salen unas de otras y copa repartida sobre ellas.
// Cada punta de la copa cuelga del ramo más cercano, y cada ramo de una rama maestra; así no hay hojas sueltas ni huecos.
import * as T from 'three';
const {cos,sin,sqrt,hypot,max,min,PI}=Math,OR=2.399963;
const ES={
  3:{R:.74,h:3.1,nr:6,ra:[.9,.34,3],mae:6,ram:30,pun:124,hojas:6,tam:1.12,cor:[.265,.222,.178],ver:[.235,.385,.105],base:[.62,8.9],
    // copa en sombrilla: ancha, casi plana, con el borde caído
    copa:(i,n,f)=>{const q=sqrt((i+.5)/n)*9.4*f,a=i*OR;return [cos(a)*q,11.1-(q/9.4)**2.4*2.7-(1-f)*2.2,sin(a)*q]}},
  4:{R:.82,h:8.8,nr:7,ra:[1.75,.95,2.2],mae:7,ram:28,pun:116,hojas:6,tam:1.10,cor:[.40,.375,.33],ver:[.245,.390,.115],base:[.55,12.6],
    // copa redonda arriba de un fuste alto
    copa:(i,n,f)=>{const y=1-1.42*(i+.5)/n,q=sqrt(max(0,1-y*y)),a=i*OR;return [cos(a)*q*6.3*f,14.2+y*4.3*f,sin(a)*q*6.3*f]}}};
export function grande(tipo){const S=ES[tipo],p=[],n=[],c=[],uv=[],ix=[];let sem=tipo*991+17;const r=()=>(sem=sem*16807%2147483647)/2147483647,j=k=>(r()-.5)*2*k;
  // Tubo continuo por un camino; rad(i,ángulo) da el grosor. La corteza lleva vetas a lo largo
  const tubo=(P,rad,sg,col=S.cor)=>{const b0=p.length/3,N=P.length,ve=Array.from({length:sg},()=>.58+r()*.72);let X=null;
    for(let i=0;i<N;i++){const A=P[max(0,i-1)],B=P[min(N-1,i+1)],d=new T.Vector3(B[0]-A[0],B[1]-A[1],B[2]-A[2]).normalize();X=X||(Math.abs(d.y)>.9?new T.Vector3(1,0,0):new T.Vector3(0,1,0));X=X.clone().addScaledVector(d,-X.dot(d)).normalize();const Y=new T.Vector3().crossVectors(d,X),os=.82+r()*.3;
      for(let k=0;k<=sg;k++){const a=k/sg*2*PI,q=rad(i,a),u=cos(a),w=sin(a),x=X.x*u+Y.x*w,y=X.y*u+Y.y*w,z=X.z*u+Y.z*w,m=ve[k%sg]*os*(.80+.20*y);p.push(P[i][0]+x*q,P[i][1]+y*q,P[i][2]+z*q);n.push(x,y,z);c.push(col[0]*m,col[1]*m,col[2]*m);uv.push(.75,.025)}}
    for(let i=0;i<N-1;i++)for(let k=0;k<sg;k++){const a=b0+i*(sg+1)+k,b=a+sg+1;ix.push(a,a+1,b,a+1,b+1,b)}};
  // Curva de A a B que arranca en la dirección d y llega con un poco de torcedura
  const curva=(A,d,B,k,tor)=>{const L=hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]),C=[0,1,2].map(i=>A[i]+d[i]*L*.45),O=[];for(let i=0;i<=k;i++){const t=i/k,u=1-t,f=i&&i<k?tor*L:0;O.push([0,1,2].map(e=>u*u*A[e]+2*u*t*C[e]+t*t*B[e]+j(f)))}return O};
  // tronco: ensancha en la base; en la ceiba las raíces suben como aletones
  const [alR,fR,eR]=S.ra,T0=[-.45,0,.35,.9,1.7,S.h*.55+.6,S.h*.82+.3,S.h+.5].filter((y,i,a)=>!i||y>a[i-1]).map((y,i)=>[i>3?j(.07):0,y,i>3?j(.07):0]);
  const gr=(y,a)=>{const b=max(0,1-max(0,y)/(tipo===4?2.9:1.3));return S.R*(1-.30*max(0,y)/S.h)*(1+.28*b*b+fR*alR*b*b*max(0,cos(a*S.nr))**eR)};
  tubo(T0,(i,a)=>gr(T0[i][1],a),tipo===4?28:18);
  for(let i=0;i<S.nr;i++){const a=i/S.nr*2*PI+j(.18),q=S.R*1.1,L=(tipo===4?2.3:1.9)+r()*.9;tubo([[cos(a)*q*.5,.42,sin(a)*q*.5],[cos(a)*q,.16,sin(a)*q],[cos(a+.1)*(q+L*.5),.02,sin(a+.1)*(q+L*.5)],[cos(a+.22)*(q+L),-.28,sin(a+.22)*(q+L)]],k=>[.24,.20,.13,.05][k]*S.R*1.3,6)}
  // ramas maestras, cada una desde una altura distinta
  const M=[],y1=S.copa(0,1,0)[1];for(let i=0;i<S.mae;i++){const a=i*OR+j(.16),D=S.copa(S.pun*.62|0,S.pun,.74),q=hypot(D[0],D[2])*(.88+r()*.2),y=S.h*(tipo===4?.80+.2*i/S.mae:.86+.14*i/S.mae),B=[cos(a)*q,(tipo===4?12.8+i%3*.9:D[1]-.35+j(.35)),sin(a)*q];
    const P=curva([cos(a)*.12,y-.25,sin(a)*.12],[cos(a)*.62,tipo===4?.72:.78,sin(a)*.62],B,7,.016),R0=S.R*sqrt(1/S.mae)*1.12;tubo(P,k=>R0*(1-.70*k/7),8);M.push({P,R0})}
  {const B=[j(.4),S.copa(0,S.pun,1)[1]-1.5,j(.4)],P=curva([0,S.h-.2,0],[0,1,0],B,5,.02);tubo(P,k=>S.R*.46*(1-.72*k/5),8);M.push({P,R0:S.R*.46})}
  // ramos: del punto de rama maestra más cercano que quede más adentro
  const Q=[];for(let i=0;i<S.ram;i++){const B=S.copa(i,S.ram,.84);B[0]+=j(.3);B[1]+=j(.25)-.25;B[2]+=j(.3);let m=[1e9];const rb=hypot(B[0],B[2]);for(const o of M)o.P.forEach((a,k)=>{if(k<2)return;const ra=hypot(a[0],a[2]),d=hypot(a[0]-B[0],a[1]-B[1],a[2]-B[2])+(ra>rb*.92+.3?3:0)+(a[1]>B[1]-.1?2:0);if(d<m[0])m=[d,o,k]});
    const [,o,k]=m,A=o.P[k],Z=o.P[min(k+1,7<o.P.length?7:o.P.length-1)]||A,L=hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2])||1,d=[(Z[0]-A[0])*.25+(B[0]-A[0])/L*.5,.55,(Z[2]-A[2])*.25+(B[2]-A[2])/L*.5],rr=min(o.R0*(1-.7*k/(o.P.length-1))*.72,.055+.016*L);
    const P=curva(A,d,B,3,.03);tubo(P,t=>rr*(1-.62*t/3),5);Q.push({B,P,r:rr*.38,d:[(B[0]-P[2][0]),(B[1]-P[2][1]),(B[2]-P[2][2])]})}
  // puntas con sus hojas
  const cy=S.base[1],hoja=(C,rad,m)=>{for(let i=0;i<m;i++){const z=1-2*(i+.5)/m,a=i*OR+C[0]*3,q=sqrt(1-z*z),d=[cos(a)*q,z,sin(a)*q],k=.5+r()*.5,A=[C[0]+d[0]*rad*k,C[1]+d[1]*rad*.52*k,C[2]+d[2]*rad*k],s=S.tam*(.82+r()*.42),f=new T.Vector3(d[0]*.6+j(.5),.75+j(.45),d[2]*.6+j(.5)).normalize(),e=new T.Vector3(j(1),j(.4),j(1)).normalize(),U=new T.Vector3().crossVectors(e,f).normalize(),V=new T.Vector3().crossVectors(f,U),N=new T.Vector3(A[0]*.10+d[0]*.35,(A[1]-cy)*.16+d[1]*.35+.62,A[2]*.10+d[2]*.35).normalize();
      const so=min(1,.52+.10*max(0,A[1]-cy+1.2)+.22*max(0,d[1]*k+.5)),t=r(),b=p.length/3;for(const [u,v,x,y] of [[-1,-1,.01,.01],[1,-1,.49,.01],[1,1,.49,.99],[-1,1,.01,.99]]){p.push(A[0]+(U.x*u+V.x*v)*s,A[1]+(U.y*u+V.y*v)*s,A[2]+(U.z*u+V.z*v)*s);n.push(N.x,N.y,N.z);c.push((S.ver[0]+t*.075)*so,(S.ver[1]+t*.075)*so,(S.ver[2]+t*.02)*so);uv.push(x,y)}ix.push(b,b+1,b+2,b,b+2,b+3)}};
  for(let i=0;i<S.pun;i++){const B=S.copa(i,S.pun,1);B[0]+=j(.45);B[1]+=j(.34);B[2]+=j(.45);let m=[1e9];for(const o of Q){const d=hypot(o.B[0]-B[0],o.B[1]-B[1],o.B[2]-B[2]);if(d<m[0])m=[d,o]}const o=m[1],L=m[0]||1;tubo(curva(o.B,[o.d[0]*.3/L,.35,o.d[2]*.3/L],B,2,.03),t=>max(.012,o.r*(1-.42*t)),3);hoja(B,1.25+r()*.45,S.hojas)}
  for(const o of Q)hoja([o.B[0],o.B[1]+.25,o.B[2]],1.1,3);
  // quiches pegados a las ramas del samán
  if(tipo===3)for(const o of M.slice(0,S.mae))for(let k=2;k<6;k++)if(r()<.62){const A=o.P[k],y=A[1]+o.R0*(1-.1*k)*.8;for(let i=0;i<6;i++){const a=i*1.047+j(.3),L=.26+r()*.22,b=p.length/3,v=.7+r()*.5;for(const [x,h,w] of [[.03,0,.045],[.03,0,-.045],[L,.16+r()*.16,0]]){p.push(A[0]+cos(a)*x-sin(a)*w,y+h,A[2]+sin(a)*x+cos(a)*w);n.push(0,1,0);c.push(.20*v,.26*v,.13*v);uv.push(.75,.025)}ix.push(b,b+1,b+2)}}
  const g=new T.BufferGeometry();for(const [k,a,e] of [['position',p,3],['normal',n,3],['color',c,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,e));g.setIndex(ix);return g}
// Samanes que se ven en las fotos de la calle 31, las carreras 28, 35, 19, 32 y 33A: [x,z,tamaño]. El punto exacto se ajustó para no estorbar calzadas ni casas
const VIAS=[-687.1,-177.9,0.98,-661.3,-174.2,1.01,-635.4,-171.7,0.99,-600.2,-165.3,0.91,-568.5,-160.5,1.02,287.8,-904.6,0.87,284.1,-878.9,0.89,-721,-1290.4,0.67,-693,-1231.6,0.71,-549.4,-447.6,0.66,1053.6,-1570.1,0.85,1055.7,-1534.2,0.89,1057.6,-1504.4,0.77,1059.2,-1478.4,0.91,1060.4,-1452.2,0.87,1061.9,-1426.3,0.84,1063.4,-1400.3,0.81,1064.8,-1374.3,0.78,1066.3,-1348.4,0.92,1067.8,-1322.4,0.89,1069.2,-1296.5,0.85,1070.7,-1270.5,0.82,1072.2,-1244.5,0.79,-528.9,1247.5,0.81,-541.8,1276.7,0.94,-553.2,1305.7,0.89,-563.7,1333.8,0.91,-574.5,1361.8,0.88,-585.3,1391,0.92,-595.7,1419.3,0.96,-606.2,1447.7,0.99,-616.9,1475.7,0.96,-626.9,1504,0.87,-637.7,1532,0.85,-633.3,1561.8,0.85,-657.6,1582.2,0.87,-667.7,1610.7,0.95,-678.2,1639.7,0.84,-688.6,1667.9,0.87,-698.6,1696.2,0.96,-694.9,1726.1,0.88,-706.4,1755.9,0.86,-714.3,1784.9,0.89,-737.8,1806,0.88,-747.7,1834.3,0.98,-758.5,1863.6,0.84,-768.8,1891.8,0.88,-784.9,1917.2,0.94,-803.4,1942.6,0.89,-822.7,1965.6,0.95,-845.8,1987,0.81,-870.2,2006.7,0.97,-897.5,2023.3,0.95,-923.5,2038.2,0.81,-949.9,2052.4,0.95,-976.2,2067,0.95,-1002.2,2081.8,0.99,-1028.7,2096,0.94,-1055.8,2110.2,0.81,-1082.2,2124.4,0.95,-1109.2,2137.9,0.98,-1135.9,2152.3,0.92,-1163.7,2167.9,0.95,-502.2,390.6,0.92,-505.2,414.4,0.94,-508.1,438.2,0.96,-511.2,463,0.82,-513.9,486.9,0.87,-517.9,511.8,0.81,-521,535.6,0.99,-524.3,559.8,0.98,-527.8,583.6,0.92,-531.3,607.3,0.86];
export function arbolesVias(M){const P=[];for(let i=0;i<VIAS.length;i+=3)P.push({x:VIAS[i],z:VIAS[i+1],t:3,s:VIAS[i+2]});M.arboles=M.arboles.filter(a=>a.t>2||!P.some(p=>hypot(p.x-a.x,p.z-a.z)<5.5));M.arboles.push(...P.filter(p=>!M.arboles.some(a=>a.t>2&&hypot(p.x-a.x,p.z-a.z)<12)))}
