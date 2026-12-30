// Esculpe a las personas como volúmenes continuos (campos de distancia) y los convierte en mallas con huesos.
// Uso: node herramientas/4-personas.mjs   →  datos/personas.bin.gz
import fs from 'node:fs';import zlib from 'node:zlib';
const gz=(f,b)=>{const z=zlib.gzipSync(b,{level:9});fs.writeFileSync(f,z);console.log(f,(z.length/1024).toFixed(0)+' KB')};
const {sin,cos,abs,min,max,hypot,sqrt,PI}=Math;const TH=.52,cT=cos(TH),sT=sin(TH);
export const HOM=[.166,1.394,-.012];
const ci=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=ci((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const smin=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin(-a,-b,k);
const elip=(x,y,z,cx,cy,cz,rx,ry,rz)=>{x=(x-cx)/rx;y=(y-cy)/ry;z=(z-cz)/rz;const k0=hypot(x,y,z),k1=hypot(x/rx,y/ry,z/rz);return k1<1e-6?-min(rx,ry,rz):k0*(k0-1)/k1};
// cono redondeado con sección aplanada (ez = escala en z)
const cono=(x,y,z,a,b,ra,rb,ez=1)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2];const t=ci((px*dx+py*dy+pz*dz)/(dx*dx+dy*dy+dz*dz),0,1);return hypot(px-dx*t,py-dy*t,(pz-dz*t)/ez)-(ra+(rb-ra)*t)};
const caja=(x,y,z,cx,cy,cz,hx,hy,hz,r)=>{const a=abs(x-cx)-hx+r,b=abs(y-cy)-hy+r,c=abs(z-cz)-hz+r;return hypot(max(a,0),max(b,0),max(c,0))+min(max(a,b,c),0)-r};
// brazo: del espacio en A al espacio vertical del brazo (y hacia abajo negativo)
const aBr=(x,y,z,s)=>{x=x*s-HOM[0];y-=HOM[1];z-=HOM[2];return [x*cT+y*sT,-x*sT+y*cT,z]};
const M_={h:{f:0,ba:0,ho:1,ca:1},m:{f:1,ba:0,ho:.86,ca:1.07}};
function modelo(o){const F=o.f,ho=F?.93:1,ca=F?1.06:1,ba=o.barriga||0;const S=HOM[0]*ho;
  const torso=(x,y,z,e)=>{const X=abs(x);let d=elip(X,y,z,.052*ho,1.315,.002,.105*ho+e,.150+e,.098+e+(F?-.012:0));
    d=smin(d,cono(X,y,z,[0,1.418,-.02],[S*.86,1.385,-.012],.046+e,.050+e),.07);d=smin(d,cono(x,y,z,[0,1.39,-.024],[0,1.482,-.02],.082+e,.050+e),.07);
    d=smin(d,elip(X,y,z,.0,1.12,.0,(F?.118:.138)+ba*.5+e,.16+e,(F?.088:.098)+ba+e),.09);d=smin(d,elip(X,y,z,.035,.965,-.008,.128*ca+ba*.3+e,.115+e,.108+ba*.4+e),.09);
    if(F){d=smin(d,elip(X,y,z,.062,1.285,.082,.052+e,.055+e,.048+e),.035)}else d=smin(d,elip(X,y,z,.066,1.335,.072,.070+e,.050+e,.036+e),.045);
    if(ba>.02)d=smin(d,elip(x,y,z,0,1.075,.06,.115+e,.12+e,.075+ba+e),.06);d=smin(d,elip(X,y,z,.075,1.34,-.075,.065+e,.085+e,.035+e),.05);return d};
  const brazo=(q,e,ha)=>{let [x,y,z]=q;const g=F?.86:1;let d=cono(x,y,z,[-.010,-.006,0],[-.004,-.07,0],.048*g+e,.050*g+e);d=smin(d,cono(x,y,z,[0,-.05,0],[0,-.285,0],.050*g+e,.037*g+e),.03);d=smin(d,elip(x,y,z,0,-.15,.012,.043*g+e,.08+e,.047*g+e),.03);if(ha>.3){d=smin(d,cono(x,y,z,[0,-.285,0],[0,-.355,.004],.036*g+e,.0405*g+e),.02);d=smin(d,cono(x,y,z,[0,-.355,.004],[0,-.545,.012],.0405*g+e,.0235*g+e,1.0),.02)}return d};
  const pierna=(X,y,z,e,lo)=>{let d=cono(X,y,z,[.080*ca,.92,-.004],[.095,.70,.004],.085*ca+e,.076*ca+e);d=smin(d,cono(X,y,z,[.095,.70,.004],[.099,.505,.010],.076*ca+e,.053+e),.03);d=smin(d,cono(X,y,z,[.099,.505,.006],[.101,.36,-.012],.053+e+lo*.2,.055+e+lo*.4),.03);d=smin(d,cono(X,y,z,[.101,.36,-.012],[.102,.09,-.010],.055+e+lo*.4,.036+e+lo),.03);return d};
  const cadera=(x,y,z,e)=>{const X=abs(x);let d=elip(X,y,z,.036,.965,-.006,.130*ca+ba*.3+e,.10+e,.106+ba*.4+e);d=smin(d,elip(X,y,z,.066,.915,-.052,.084*ca+e,.085+e,.076+e),.05);return d};
  const P=[];
  // ── torso y mangas ──
  const larga=o.manga==='larga',ms=larga?-.525:o.manga==='sin'?-.02:-.185;const eC=.011;
  P.push({n:'camisa',z:1,h:[.0115,0.0203,.034],b:[-.52,.80,-.24,.52,1.52,.27],f:(x,y,z)=>{const s=x<0?-1:1;const q=aBr(x,y,z,s);let t=torso(x,y,z,eC);if(!o.metida&&o.falda!==2&&y<1.12){const X=abs(x);t=smin(t,min(cadera(x,y,z,.019),pierna(X,y,z,.018,0)),.04)}const oh=o.falda===2?-9:o.metida?.985:.915+.008*sin(x*22);
      let br=brazo(q,eC-.001+.008*ss(0,ms,q[1])+(larga?.002:0),larga?1:0);br=max(br,ms-q[1]);let d=smin(t,br,.045);d+=.0022*sin(y*58+x*21+z*17)*ss(1.24,1.02,y)+.0016*sin(q[1]*75+q[2]*40)*ss(-.02,-.10,q[1]);
      if(ba>0||!o.metida)d-=.007*ss(1.10,.93,y);d=max(d,oh-y);const cu=hypot(x,(z+.012)*1.0)-.064-(F?.022:0)-max(0,z)*(F?.35:.1);d=smax(d,-max(cu,1.418-(F?.03:0)-y),.012);if(o.cuello){const c2=abs(hypot(x,z+.014)-.060-max(0,1.475-y)*.35)-.004;d=min(d,max(c2,abs(y-1.452)-.024))}return d},
    w:(x,y,z)=>{const s=x<0?-1:1,q=aBr(x,y,z,s);const br=ss(.045,-.075,q[1])*ss(.105,.175,abs(x))*(1-ss(-.03,-.10,q[1])*ss(-.055,-.085,q[0]));if(br>.5&&q[1]<-.20){const k=ss(-.25,-.32,q[1]);return [s>0?5:8,s>0?6:9,k]}if(br>.001)return [2,s>0?5:8,br];if(o.falda===2&&y<.93)return pes(x,y);if(y<1.0)return [0,1,ss(.93,1.04,y)];return [1,2,ss(1.06,1.26,y)]}});
  const pes=(x,y)=>{const s=x>0;return [0,s?11:14,ss(.93,.70,y)*ss(0,.05,abs(x))]};
  // ── piernas ──
  if(!o.falda){const lo=o.ancho||.008;P.push({n:'pantalon',z:2,h:[.0115,0.0209,.035],b:[-.24,.03,-.22,.24,1.07,.20],f:(x,y,z)=>{const X=abs(x);let d=pierna(X,y,z,.008+.004*ss(.9,.3,y),lo);d=smin(d,cadera(x,y,z,.006),.035);d=smax(d,.0035-X,.012)*1;if(y>.80)d=min(d,cadera(x,y,z,.006));d+=.0024*sin(y*85+z*30+x*12)*(ss(.58,.52,y)*ss(.42,.48,y)+ss(.24,.10,y)*1.3)+.0012*sin(y*40+x*50);d=max(d,y-1.022);return max(d,.055-y)},
      w:(x,y)=>{const s=x>0,m=s?11:14;if(y>.80)return [0,m,ss(1.0,.82,y)*ss(-.0,.035,abs(x))];if(y>.40)return [m,m+1,ss(.56,.45,y)];return [m+1,m+2,ss(.115,.075,y)*.6]}})}
  else{P.push({n:'falda',z:o.falda===2?1:2,h:[.0125,0.0232,.036],b:[-.30,.40,-.27,.30,1.07,.28],f:(x,y,z)=>{const k=ss(1.0,o.falda===2?.50:.55,y);const a=Math.atan2(z,x);const r=1+.035*sin(a*9)*k;const R=.125*ca+k*.075;let d=(hypot(x,(z+.008)*1.12)/r-R-.012)*.9;d=smin(d,cadera(x,y,z,.012),.03);d=max(d,y-1.03);d=max(d,(o.falda===2?.50:.56)-y);return d},w:(x,y)=>pes(x,y)});
    P.push({n:'piernas',z:0,h:[.0115,0.0209,.034],b:[-.2,.03,-.16,.2,.82,.16],f:(x,y,z)=>{let d=pierna(abs(x),y,z,-.004,0);return max(d,y-.8)},w:(x,y)=>{const m=x>0?11:14;return y>.40?[m,m+1,ss(.56,.45,y)]:[m+1,m+2,ss(.115,.075,y)]}})}
  // ── zapatos ──
  P.push({n:'zapato',z:4,h:[.0085,0.0162,.028],b:[-.19,-.01,-.13,.19,.15,.22],f:(x,y,z)=>{const X=abs(x)-.102-max(0,z)*.10;let d=elip(X,y,z,0,.048,-.045,.036,.048,.052);d=smin(d,elip(X,y,z,.002,.030,.085,.044,.040,.078),.05);d=smin(d,cono(X,y,z,[0,.05,-.03],[0,o.falda?.055:.10,-.02],.036,.040),.03);const so=caja(X,y,z,.001,.014,.028,.046-.012*abs(z-.02)*4*.3,.014,.128,.013);const su=max(hypot(max(abs(X)-.012,0),max(abs(z-.030)-.095,0))-.036,abs(y-.014)-.014);d=smin(d,min(so+.004,su),.008);return max(d,-y)},
    w:x=>[x>0?13:16,x>0?13:16,0]});
  // ── brazos y manos ──
  if(!larga)P.push({n:'brazo',z:0,h:[.0095,0.0186,.030],b:[-.62,.85,-.09,.62,1.46,.10],f:(x,y,z)=>{const s=x<0?-1:1,q=aBr(x,y,z,s);let d=brazo(q,0,1);return max(d,q[1]-(o.manga==='sin'?.06:-.10))},w:(x,y,z)=>{const s=x<0?-1:1,q=aBr(x,y,z,s),a=s>0?5:8;if(q[1]<-.42)return [a+1,a+2,ss(-.50,-.55,q[1])];return [a,a+1,ss(-.25,-.32,q[1])]}});
  const g=F?.88:1;const ded=(x,y,z)=>{let d=1;for(let i=0;i<4;i++){const zz=(.027-i*.0185)*g,L=[.036,.042,.039,.030][i]*g,r=.0084*g;const a=[-.002,-.632,.012+zz],b=[-.007,-.632-L*.95,.012+zz*1.06],c=[-.022,-.632-L*1.75,.012+zz*1.02];d=min(d,smin(cono(x,y,z,a,b,r*1.08,r),cono(x,y,z,b,c,r,r*.82),.004))}return d};
  P.push({n:'mano',z:0,h:[.0052,0.0122,.021],b:[-.72,.68,-.07,.72,.96,.09],f:(x,y,z)=>{const s=x<0?-1:1,q=aBr(x,y,z,s);[x,y,z]=q;let d=cono(x,y,z,[0,larga?-.46:-.53,.012],[0,-.565,.013],.0215*g,.020*g,1.15);d=smin(d,elip(x,y,z,-.001,-.598,.013,.0145*g,.045*g,.041*g),.018);d=smin(d,ded(x,y,z),.008);const p=[-.004,-.572,.040*g],r=[-.012,-.607,.064*g],t=[-.018,-.640,.071*g];d=smin(d,smin(cono(x,y,z,p,r,.0145*g,.0105*g),cono(x,y,z,r,t,.0102*g,.0082*g),.006),.012);return max(d,y+(larga?.46:.532))},w:x=>[x>0?7:10,x>0?7:10,0]});
  // ── cabeza ──
  const cab=(x,y,z)=>{const X=abs(x);const fm=F?.94:1;let d=elip(x,y,z,0,1.652,-.014,.0765,.092,.097);d=smin(d,elip(x,y,z,0,1.602,.020,.0625*fm,.075,.074),.045);d=smin(d,elip(X,y,z,.030*fm,1.548,.028,.030,.030,.045),.035);d=smin(d,elip(x,y,z,0,1.530,.068,F?.017:.022,.0165,.017),.030);
    d=smin(d,elip(X,y,z,.040,1.597,.056,.021,.017,.018),.028);d=smin(d,cono(X,y,z,[.012,1.640,.084],[.046,1.641,.066],F?.006:.009,.007),.022);
    d=smax(d,-elip(X,y,z,.0305,1.6215,.101,.0185,.0125,.017),.016);d=smin(d,elip(X,y,z,.0305,1.6215,.0735,.0140,.0128,.0140),.004);
    d=smin(d,cono(x,y,z,[0,1.633,.084],[0,1.594,.1035],.0062,.0098),.013);d=smin(d,elip(X,y,z,.0088,1.5900,.0945,.0078,.0066,.0095),.007);d=smax(d,-elip(X,y,z,.0062,1.5832,.099,.0032,.003,.004),.003);
    d=smin(d,elip(x,y,z,0,1.5665,.0865,.0200,.0052,.0085),.008);d=smin(d,elip(x,y,z,0,1.5560,.0850,.0175,.0060,.0088),.006);d=smax(d,-elip(x,y,z,0,1.5612,.0960,.0215,.0014,.0060),.003);
    const ex=X-.0765,ey=y-1.612,ez=z+.012;let or=elip(ex+ez*.25,ey+ez*.2,ez,.002,0,0,.0075,.0305,.0185);or=smax(or,-elip(ex,ey,ez,.0125,.002,.003,.0070,.020,.0105),.004);d=smin(d,or,.006);
    const ne=cono(x,y,z,[0,1.44,-.026],[0,1.555,-.016],(F?.044:.054),(F?.043:.052));d=smin(d,ne,.025);return d};
  P.push({n:'cabeza',z:0,h:[.0052,0.0110,.019],b:[-.11,1.40,-.13,.11,1.77,.13],f:(x,y,z)=>max(cab(x,y,z),1.415-y),w:(x,y)=>y<1.50?[2,3,ss(1.42,1.485,y)]:[3,4,ss(1.495,1.56,y)]});
  // ── pelo, gorra o sombrero ──
  const craneo=(x,y,z,e)=>smin(elip(x,y,z,0,1.652,-.014,.0765+e,.092+e,.097+e),elip(x,y,z,0,1.602,-.005,.0645+e,.075+e,.080+e),.045);
  const ru=(x,y,z)=>.0022*sin(x*140+z*60)*sin(y*120+z*150);
  const wC=(x,y)=>y<1.52?[2,4,ss(1.36,1.54,y)]:[4,4,0];
  if(o.pelo!=='calvo'&&o.pelo!=='casco')P.push({n:'pelo',z:3,h:[.0068,0.0133,.022],b:[-.14,1.22,-.19,.14,1.80,.13],f:(x,y,z)=>{const X=abs(x);const lin=1.672+.018*ss(.03,.07,X)*-1;let d;
      if(o.pelo==='corto'||o.pelo==='gorra'||o.pelo==='sombrero'){const v=.009+.010*ss(1.64,1.74,y)*(o.pelo==='corto'?1:0);d=craneo(x,y,z,v)+ru(x,y,z);const co=max((1.692-.03*ss(.02,.065,X))-y,z-.050-.02*ss(.062,.02,X))*1;const fr=max(1.688-y+max(0,.052-z)*-1.0,0);const base=1.555+.075*ss(-.05,.03,z)+.075*ss(.028,.062,z);d=smax(d,base-y,.006);if(z>-.028&&z<.014&&y<1.645)d=max(d,.004+(1.645-y)*.4)}
      else{d=craneo(x,y,z,.013)+ru(x,y,z)*1.2;const ab=1.60+.085*ss(.025,.075,z)-.10*ss(.045,.07,X)*ss(.07,.03,z);d=smax(d,ab-y-.0,.010);
        if(o.pelo==='largo'){let l=smin(cono(X,y,z,[.045,1.62,-.05],[.062,1.36,-.055],.046,.034,1),cono(x,y,z,[0,1.62,-.070],[0,1.32,-.088],.060,.034,.8),.05);l=smin(l,cono(X,y,z,[.070,1.63,-.005],[.080,1.42,-.004],.022,.016),.03);l+=ru(x,y*.25,z)*1.5;d=smin(d,l,.03)}
        else if(o.pelo==='cola'){d=smin(d,cono(x,y,z,[0,1.69,-.115],[0,1.50,-.140],.026,.014),.012)}else if(o.pelo==='mono')d=smin(d,elip(x,y,z,0,1.725,-.085,.040,.036,.040),.010)}
      return max(d,-(cab(x,y,z)+.004))},w:o.pelo==='largo'?wC:()=>[4,4,0]});
  if(o.pelo==='gorra')P.push({n:'gorra',z:6,h:[.0068,0.0133,.022],b:[-.12,1.63,-.14,.12,1.80,.22],f:(x,y,z)=>{let d=max(craneo(x,y,z,.021),1.680+.12*max(0,-z)*0-y);const vi=max(hypot(x/.078,(z-.075)/.095)*.085-.085,abs(y-1.690+(z-.07)*.22+x*x*2.2)-.0065,.055-z);return smin(d,vi,.008)},w:()=>[4,4,0]});
  if(o.pelo==='sombrero')P.push({n:'sombrero',z:6,h:[.0075,0.0151,.024],b:[-.22,1.62,-.24,.22,1.84,.22],f:(x,y,z)=>{const Z=z+.012;const copa=max(elip(x,y,Z,0,1.70,0,.094,.118-.012*ss(.0,.05,.05-abs(x)),.110),1.690-y);const a=max(hypot(x*1.08,Z)-.182,abs(y-1.694-abs(x)*abs(x)*1.5+.25*Z*Z)-.0075);return smin(copa,a,.012)},w:()=>[4,4,0]});
  if(o.pelo==='casco'){const cs=(x,y,z,e)=>smin(elip(x,y,z,0,1.665,-.010,.124+e,.128+e,.140+e),elip(x,y,z,0,1.590,.018,.110+e,.085+e,.128+e),.05);const vis=(x,y,z)=>max(abs(y-1.632)-.044,.030-z);
    P.push({n:'casco',z:6,h:[.0085,0.0157,.024],b:[-.15,1.48,-.18,.15,1.82,.18],f:(x,y,z)=>max(smax(cs(x,y,z,0),-max(vis(x,y,z),-cs(x,y,z,-.013)),.003),1.515+.02*max(0,-z)*4-y),w:()=>[4,4,0]},{n:'visor',z:7,h:[.0085,0.0157,.024],b:[-.15,1.56,0,.15,1.70,.18],f:(x,y,z)=>max(cs(x,y,z,-.004),-cs(x,y,z,-.034),vis(x,y,z)-.006),w:()=>[4,4,0]})}
  if(o.morral)P.push({n:'morral',z:6,h:[.0125,0.0232,.034],b:[-.20,1.0,-.30,.20,1.46,.14],f:(x,y,z)=>{let d=caja(x,y,z,0,1.235,-.170,.135,.180,.070,.05);d=smin(d,caja(x,y,z,0,1.17,-.238,.10,.09,.022,.02),.012);const X=abs(x);const t=torso(x,y,z,.013);const co=max(t-.013,-(t+.012),abs(X-.088)-.021,1.10-y,-(z+.14));return min(d,co)},w:(x,y)=>[1,2,ss(1.06,1.26,y)]});
  return P}
// ── Superficie a malla: redes de superficie (surface nets) ──
function malla(p,h){const [x0,y0,z0,x1,y1,z1]=p.b,nx=Math.ceil((x1-x0)/h)+2,ny=Math.ceil((y1-y0)/h)+2,nz=Math.ceil((z1-z0)/h)+2;const g=new Float32Array(nx*ny*nz);const X=i=>x0+(i-.5)*h,Y=j=>y0+(j-.5)*h,Z=k=>z0+(k-.5)*h;for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)g[(k*ny+j)*nx+i]=p.f(X(i)+1e-6,Y(j),Z(k));
  const id=new Int32Array(nx*ny*nz).fill(-1),V=[],T=[];const E=[];for(let a=0;a<8;a++)for(let b=0;b<3;b++)if(!(a>>b&1))E.push([a,a|1<<b]);
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const o=(k*ny+j)*nx+i;let m=0;const c=[];for(let a=0;a<8;a++){const v=g[o+(a&1)+(a>>1&1)*nx+(a>>2)*nx*ny];c.push(v);if(v<0)m|=1<<a}if(!m||m===255)continue;let n=0,x=0,y=0,z=0;for(const [a,b] of E){if((c[a]<0)===(c[b]<0))continue;const t=c[a]/(c[a]-c[b]);x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2)+((b>>2)-(a>>2))*t;n++}id[o]=V.length/3;let P=[X(i)+x/n*h,Y(j)+y/n*h,Z(k)+z/n*h];
      for(let it=0;it<2;it++){const e=h*.12,d=p.f(...P),gx=(p.f(P[0]+e,P[1],P[2])-d)/e,gy=(p.f(P[0],P[1]+e,P[2])-d)/e,gz_=(p.f(P[0],P[1],P[2]+e)-d)/e,l=gx*gx+gy*gy+gz_*gz_||1;const s=ci(d/l,-h*.5,h*.5);P=[P[0]-gx*s,P[1]-gy*s,P[2]-gz_*s]}V.push(...P)}
  const D=[1,nx,nx*ny];for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const o=(k*ny+j)*nx+i;for(let a=0;a<3;a++){const s=g[o]<0,t=g[o+D[a]]<0;if(s===t)continue;const u=D[(a+1)%3],v=D[(a+2)%3];const q=[id[o-u-v],id[o-v],id[o],id[o-u]];if(q.some(e=>e<0))continue;if(s)T.push(q[0],q[1],q[2],q[0],q[2],q[3]);else T.push(q[0],q[2],q[1],q[0],q[3],q[2])}}
  return {V,T}}
// Reordena triángulos para aprovechar la caché de vértices de la tarjeta gráfica (Tipsify)
function ordena(I,n,k=20){const nt=I.length/3,ini=new Int32Array(n+1);for(const v of I)ini[v+1]++;for(let i=0;i<n;i++)ini[i+1]+=ini[i];const p=ini.slice(),ad=new Int32Array(I.length);for(let t=0;t<nt;t++)for(let j=0;j<3;j++)ad[p[I[t*3+j]]++]=t;const viv=new Int32Array(n);for(const v of I)viv[v]++;const ca=new Int32Array(n),he=new Uint8Array(nt),pila=[],O=[];let ts=k+1,cur=0,f=0;while(f>=0){const ve=[];for(let a=ini[f];a<ini[f+1];a++){const t=ad[a];if(he[t])continue;he[t]=1;for(let j=0;j<3;j++){const v=I[t*3+j];O.push(v);pila.push(v);ve.push(v);viv[v]--;if(ts-ca[v]>k)ca[v]=ts++}}
    let m=-1;f=-1;for(const v of ve)if(viv[v]>0){let q=0;if(ts-ca[v]+2*viv[v]<=k)q=ts-ca[v];if(q>m){m=q;f=v}}if(f<0){while(pila.length){const v=pila.pop();if(viv[v]>0){f=v;break}}if(f<0){while(cur<n&&viv[cur]<=0)cur++;f=cur<n?cur:-1}}}
  const nu=new Int32Array(n).fill(-1),vi=[];for(let i=0;i<O.length;i++){const v=O[i];if(nu[v]<0){nu[v]=vi.length;vi.push(v)}O[i]=nu[v]}return {I:O,vi}}
const TIPOS=[{n:'heroe',manga:'corta',pelo:'corto',ancho:.007,solo:0},{n:'joven',manga:'corta',pelo:'corto',ancho:.010,morral:1},{n:'senor',barriga:.035,manga:'larga',pelo:'sombrero',cuello:1,metida:1,ancho:.014},{n:'gorra',barriga:.012,manga:'corta',pelo:'gorra',cuello:1,ancho:.012},{n:'mujer',f:1,manga:'sin',pelo:'largo',ancho:.002},{n:'senora',f:1,barriga:.018,manga:'corta',pelo:'mono',falda:2},{n:'chica',f:1,manga:'corta',pelo:'cola',falda:0,ancho:.012},{n:'moto',manga:'larga',pelo:'casco',ancho:.010}];
const out=[],cabz=[];let off=0;const mete=b=>{const u=new Uint8Array(b.buffer,b.byteOffset,b.byteLength);out.push(u);off+=u.length;const p=(4-off%4)%4;if(p){out.push(new Uint8Array(p));off+=p}};
for(const t of TIPOS){const P=modelo(t);for(const lod of t.solo===undefined?[1,2,3]:[0]){let V=[],Z=[],B=[],W=[],I=[];for(const p of P){const m=malla(p,lod===3?p.h[2]*1.95:lod===0?p.h[0]*1.5:p.h[lod]);const b=V.length/3;for(let i=0;i<m.V.length;i+=3){const [x,y,z]=[m.V[i],m.V[i+1],m.V[i+2]];V.push(x,y,z);Z.push(p.z);const [a,c,k]=p.w(x,y,z);B.push(a,c);W.push(Math.round(ci(k,0,1)*255))}for(const i of m.T)I.push(b+i)}
    {const o=ordena(I,V.length/3);I=o.I;V=o.vi.flatMap(i=>[V[i*3],V[i*3+1],V[i*3+2]]);Z=o.vi.map(i=>Z[i]);const b=B,w=W;B=o.vi.flatMap(i=>[b[i*2],b[i*2+1]]);W=o.vi.map(i=>w[i])}
    const n=V.length/3;const q=Int16Array.from(V,v=>Math.round(v*16000));const c={n:t.n,lod,v:n,i:I.length,o:off};
    // deltas por componente: comprime mejor
    const dp=new Int16Array(n*3);for(let k=0;k<3;k++){let a=0;for(let i=0;i<n;i++){dp[k*n+i]=q[i*3+k]-a;a=q[i*3+k]}}mete(dp);mete(Uint8Array.from(Z));mete(Uint8Array.from(B));mete(Uint8Array.from(W));const di=new Int32Array(I.length);let a=0;for(let i=0;i<I.length;i++){di[i]=I[i]-a;a=I[i]}const d16=new Int16Array(di.length);for(let i=0;i<di.length;i++)d16[i]=di[i];if(di.some((v,i)=>v!==d16[i]))throw 'índice';mete(d16);cabz.push(c);console.log(t.n,lod,'vértices',n,'triángulos',I.length/3)}}
const J=new TextEncoder().encode(JSON.stringify(cabz));const h=new Uint8Array(4+J.length+(4-J.length%4)%4);new DataView(h.buffer).setUint32(0,h.length,true);h.set(J,4);for(let i=4+J.length;i<h.length;i++)h[i]=32;gz('datos/personas.bin.gz',Buffer.concat([h,...out]));
