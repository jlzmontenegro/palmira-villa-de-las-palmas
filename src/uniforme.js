// Uniformes y vehículos de la Policía y de los agentes de tránsito, según fotos de 2024 a 2026:
// azul noche con letras y cuadritos verde limón; agentes de camisa celeste y chaleco reflectivo.
import * as T from 'three';
// Alfabeto de puntos de 5 × 7 para letras con volumen (gorras, maleteros)
const ABC={P:[30,17,17,30,16,16,16],O:[14,17,17,17,17,17,14],L:[16,16,16,16,16,16,31],I:[14,4,4,4,4,4,14],C:[14,17,16,16,16,17,14],A:[14,17,17,31,17,17,17],T:[31,4,4,4,4,4,4],R:[30,17,17,30,20,18,17],N:[17,25,21,19,17,17,17],S:[15,16,16,14,1,1,30]};
// Devuelve barras [columna, ancho, fila] centradas; la tilde va en una fila extra
export function barras(t,tilde=-1){const R=[],W=t.length*6-1;[...t].forEach((c,k)=>{ABC[c].forEach((b,f)=>{for(let i=0;i<5;i++)if(b>>(4-i)&1){let n=1;while(i+n<5&&b>>(4-i-n)&1)n++;R.push([k*6+i-W/2,n,f]);i+=n}});if(k===tilde)R.push([k*6+2-W/2,2,-1.6])});return R}
export const LIMA=[.44,.70,.02],NOCHE=[.010,.013,.028];
// Gorra con visera: cuadritos en la base y letras al frente para la policía; lisa con un filo claro para tránsito
const GO={};
function gorra(k){if(GO[k])return GO[k].clone();const P=[],C=[],I=[],az=k===6?[.012,.015,.032]:[.014,.022,.055],cu=(a,b,c,d,q)=>{const n=P.length/3;P.push(...a,...b,...c,...d);for(let i=0;i<4;i++)C.push(...q);I.push(n,n+1,n+2,n,n+2,n+3)},n=40,H=[[.1025,-.030],[.1035,-.014],[.1040,.002],[.1005,.034],[.0890,.058],[.0610,.073],[.001,.080]],p=(i,j)=>{const a=i/n*6.28319;return [Math.sin(a)*H[j][0],H[j][1],Math.cos(a)*H[j][0]*1.16]};
  for(let j=0;j<H.length-1;j++)for(let i=0;i<n;i++)cu(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),k===6?j<2?(i+j)%2?LIMA:[.60,.62,.58]:az:j===0?[.34,.42,.50]:az);
  for(let i=0;i<12;i++){const q=(u,r)=>{const a=(u/12-.5)*2.25,e=r?.072*Math.max(0,Math.cos(a*.82)):0;return [Math.sin(a)*(.1035+(r?.004:0)),-.022-(r?.014+.010*Math.abs(Math.sin(a)):0),Math.cos(a)*.1035*1.16+e]};cu(q(i,1),q(i+1,1),q(i+1,0),q(i,0),az.map(v=>v*.8))}
  if(k===6)for(const [x,w,f] of barras('POLICIA',5)){const s=.0026,R=.1046,A=u=>{const a=u*s/R;return a},y=.036-f*s*1.15,L=(u,v)=>[Math.sin(A(u))*R,v,Math.cos(A(u))*R*1.16];cu(L(x,y-s*1.1),L(x+w,y-s*1.1),L(x+w,y),L(x,y),LIMA)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.82,side:T.DoubleSide}));m.castShadow=true;GO[k]=m;return m.clone()}
export {gorra};
// Renglón de letras al pie de la hoja de tatuajes: POLICÍA a la izquierda y TRÁNSITO a la derecha
export const HOJA=720;
export function letrero(x){x.save();x.fillStyle='#000';x.fillRect(0,600,1020,120);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';x.font='900 96px Arial, Helvetica, sans-serif';x.fillText('POLICÍA',255,706,486);x.fillText('TRÁNSITO',765,706,486);x.restore()}
// Chaleco, mangas y letras pintadas sobre el cuerpo (uRol 6 policía, 7 agente de tránsito)
export const UNIF=`
  else if(uRol>5.5){bool po=uRol<6.5;vec3 li=vec3(.44,.70,.02),n=po?vec3(.0105,.0135,.029):vec3(.36,.48,.66);
    if(ar){if(s<uMu){a=n*te;a*=1.-.4*en_(.002-abs(s-uMu+.03));if(po){float q=(s-.170)/.016;if(q>0.&&q<2.)a=mod(floor(q)+floor(atan(vB.z,1.38-y-X*.3)*9.),2.)<.5?li:n;}}}
    #ifndef TELA
    else if(y>.99&&y<1.455&&X<.19){float bo=.150+.02*smoothstep(1.30,1.10,y);bool cue=X<(fr?.052+(y-1.36)*.35:.060)&&y>(fr?1.345:1.43);
      if(X<bo&&!cue){a=(po?vec3(.022,.025,.034):vec3(.020,.030,.062))*te;a*=1.-.45*en_(.0025-abs(bo-.008-X));
        float w=fr?.170:.215,h=w/4.25,cy=fr?1.262:1.285;vec2 t=vec2((fr?vB.x:-vB.x)/w+.5,(y-cy)/h+.5);
        if(po){if(y<1.18){a*=1.-.30*en_(.0016-abs(fract((y-1.0)/.036)-.5)*.036);}vec2 k=vec2(vB.x,y-(fr?1.212:1.228))/.0125;if(abs(vB.x)<w*.5&&k.y>0.&&k.y<2.)a=mod(floor(k.x)+floor(k.y),2.)<.5?li:a;}
        else{float b=en_(.021-abs(X-.098)),c=en_(.021-abs(y-1.115)),pl=max(en_(.008-abs(X-.098))*b,en_(.008-abs(y-1.115))*c);a=mix(a,vec3(.50,.68,.03),max(b,c));a=mix(a,vec3(.62,.64,.62),pl);if(fr)t=vec2(-1.);else{w=.150;t.x=-vB.x/w+.5;t.y=(y-1.225)/(w/4.25)+.5;}}
        if(t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.){float lo=clamp(log2(fwidth(y)*120./h+1e-4),0.,5.),r_=textureLod(tTat,vec2((t.x+(po?0.:1.))*.5,(720.-120.*t.y)/720.),lo).r;a=mix(a,po?li:vec3(.66,.67,.66),smoothstep(.25,.75,r_));}
        if(fr)a*=1.-.5*en_(.0018-X);}}
    #endif
    if(!ar&&abs(y-.962)<.024&&X<.25){a=vec3(.012,.012,.014);if(fr&&X<.024&&abs(y-.962)<.015)a=vec3(.10,.10,.10);}}`;
