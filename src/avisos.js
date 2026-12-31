// Avisos de los negocios como en la calle: nombre, colores, forma y dibujo del oficio tomados de mirar fotos. Sin logos de marcas.
import * as T from 'three';
import {alt} from './datos.js';
import {parche} from './materiales.js';
import {AVISOS} from './avisos-datos.js';
const LET=['Anton,Impact','italic 900|Arial','700|Georgia','"Sedgwick Ave Display","Brush Script MT",cursive','900|"Arial Black",Arial','700|"Barlow Semi Condensed",Arial','700|"Trebuchet MS",Arial'];
const letra=(f,s)=>{const [a,b]=(LET[f]||LET[4]).split('|');return b?`${a} ${s}px ${b}`:`${s}px ${a}`};
// Dibujos sencillos del oficio en una caja de lado 1 centrada en el origen; t es el color y f el del fondo
const DIB={
  llanta(c,t,f){c.fillStyle=t;c.beginPath();c.arc(0,0,.46,0,7);c.fill();c.fillStyle=f;c.beginPath();c.arc(0,0,.29,0,7);c.fill();c.fillStyle=t;for(let i=0;i<5;i++){c.save();c.rotate(i*1.2566);c.fillRect(-.045,0,.09,.3);c.restore()}c.beginPath();c.arc(0,0,.09,0,7);c.fill()},
  moto(c,t,f){c.strokeStyle=t;c.fillStyle=t;c.lineWidth=.07;for(const x of [-.32,.32]){c.beginPath();c.arc(x,.2,.16,0,7);c.stroke()}c.beginPath();c.moveTo(-.36,.2);c.lineTo(-.14,-.06);c.lineTo(.12,-.08);c.lineTo(.2,-.2);c.lineTo(.34,.2);c.lineTo(.2,.2);c.lineTo(.08,.1);c.lineTo(-.08,.24);c.closePath();c.fill();c.fillRect(-.44,-.12,.36,.07);c.beginPath();c.moveTo(.2,-.2);c.lineTo(.1,-.3);c.stroke()},
  casco(c,t,f){c.fillStyle=t;c.beginPath();c.arc(0,0,.42,2.5,6.6);c.lineTo(.36,.28);c.lineTo(-.3,.34);c.closePath();c.fill();c.fillStyle=f;c.beginPath();c.moveTo(.42,-.1);c.lineTo(-.02,-.12);c.lineTo(-.04,.1);c.lineTo(.4,.14);c.closePath();c.fill()},
  bici(c,t){c.strokeStyle=t;c.lineWidth=.055;for(const x of [-.28,.28]){c.beginPath();c.arc(x,.14,.19,0,7);c.stroke()}c.beginPath();c.moveTo(-.28,.14);c.lineTo(-.1,-.16);c.lineTo(.18,-.16);c.lineTo(0,.14);c.closePath();c.moveTo(0,.14);c.lineTo(-.14,-.26);c.moveTo(.28,.14);c.lineTo(.14,-.28);c.lineTo(.27,-.31);c.moveTo(-.21,-.26);c.lineTo(-.07,-.26);c.stroke()},
  pollo(c,t,f){c.fillStyle=t;c.beginPath();c.ellipse(.02,.08,.32,.25,0,0,7);c.fill();c.beginPath();c.arc(-.24,-.2,.15,0,7);c.fill();c.beginPath();c.moveTo(.24,.0);c.lineTo(.46,-.24);c.lineTo(.4,.12);c.fill();c.beginPath();c.moveTo(-.38,-.2);c.lineTo(-.48,-.15);c.lineTo(-.38,-.1);c.fill();c.fillRect(-.06,.3,.05,.16);c.fillRect(.08,.3,.05,.16);c.fillStyle=f;c.beginPath();c.arc(-.28,-.23,.03,0,7);c.fill()},
  pan(c,t,f){c.fillStyle='#e8a63c';for(const [x,y] of [[-.2,.12],[.2,.12],[0,-.16]]){c.beginPath();c.arc(x,y,.23,0,7);c.fill()}c.fillStyle='#f8dc9a';for(const [x,y] of [[-.26,.05],[.14,.05],[-.06,-.23]]){c.beginPath();c.arc(x,y,.07,0,7);c.fill()}},
  hamburguesa(c,t,f){c.fillStyle='#d98b34';c.beginPath();c.arc(0,-.06,.4,3.14159,0);c.fill();c.fillStyle='#4f9a35';c.fillRect(-.43,-.05,.86,.08);c.fillStyle='#5b2a16';c.fillRect(-.4,.03,.8,.11);c.fillStyle='#f1c22e';c.fillRect(-.4,.13,.8,.05);c.fillStyle='#d98b34';c.fillRect(-.4,.19,.8,.14)},
  botella(c,t){c.fillStyle=t;c.beginPath();c.moveTo(-.07,-.46);c.lineTo(.07,-.46);c.lineTo(.07,-.2);c.quadraticCurveTo(.18,-.1,.18,.04);c.lineTo(.18,.44);c.lineTo(-.18,.44);c.lineTo(-.18,.04);c.quadraticCurveTo(-.18,-.1,-.07,-.2);c.fill()},
  cruz(c,t){c.fillStyle=t;c.fillRect(-.13,-.4,.26,.8);c.fillRect(-.4,-.13,.8,.26)},
  huella(c,t){c.fillStyle=t;c.beginPath();c.ellipse(0,.16,.24,.2,0,0,7);c.fill();for(const [x,y] of [[-.3,-.04],[-.11,-.25],[.11,-.25],[.3,-.04]]){c.beginPath();c.ellipse(x,y,.09,.13,x,0,7);c.fill()}},
  celular(c,t,f){c.fillStyle=t;c.fillRect(-.22,-.44,.44,.88);c.fillStyle=f;c.fillRect(-.17,-.34,.34,.62)},
  brocha(c,t){c.save();c.rotate(.6);c.fillStyle=t;c.fillRect(-.06,.02,.12,.44);c.fillRect(-.18,-.12,.36,.14);c.fillStyle='#e8502f';c.fillRect(-.18,-.42,.36,.28);c.restore()},
  llave(c,t,f){c.save();c.rotate(.78);c.fillStyle=t;c.fillRect(-.07,-.3,.14,.6);for(const y of [-.32,.32]){c.beginPath();c.arc(0,y,.17,0,7);c.fill()}c.fillStyle=f;c.fillRect(-.06,-.52,.12,.2);c.fillRect(-.06,.32,.12,.2);c.restore()},
  martillo(c,t){c.save();c.rotate(.6);c.fillStyle=t;c.fillRect(-.05,-.2,.1,.66);c.fillRect(-.28,-.4,.5,.2);c.restore()},
  gota(c,t){c.fillStyle=t;c.beginPath();c.moveTo(0,-.45);c.bezierCurveTo(.12,-.18,.3,0,.3,.17);c.arc(0,.17,.3,0,3.14159);c.bezierCurveTo(-.3,0,-.12,-.18,0,-.45);c.fill()},
  tijeras(c,t){c.strokeStyle=t;c.lineWidth=.08;c.beginPath();c.moveTo(-.3,-.42);c.lineTo(.16,.2);c.moveTo(.3,-.42);c.lineTo(-.16,.2);c.stroke();for(const x of [-.22,.22]){c.beginPath();c.arc(x,.3,.12,0,7);c.stroke()}},
  bigote(c,t){c.fillStyle=t;c.beginPath();c.moveTo(0,-.06);c.bezierCurveTo(.12,-.2,.28,-.1,.48,-.12);c.bezierCurveTo(.4,.16,.12,.18,0,.02);c.bezierCurveTo(-.12,.18,-.4,.16,-.48,-.12);c.bezierCurveTo(-.28,-.1,-.12,-.2,0,-.06);c.fill()},
  bebe(c,t){c.fillStyle='#f0c49a';c.beginPath();c.arc(0,.02,.36,0,7);c.fill();c.strokeStyle='#3a2415';c.lineWidth=.04;c.beginPath();c.arc(0,.08,.15,.3,2.8);c.stroke();c.fillStyle='#3a2415';for(const x of [-.13,.13]){c.beginPath();c.arc(x,-.04,.04,0,7);c.fill()}},
  pinata(c){const k=['#e6397f','#f4d022','#35b56a','#f07c22','#7d49b8'];for(let i=0;i<5;i++){c.save();c.rotate(i*1.2566);c.fillStyle=k[i];c.beginPath();c.moveTo(-.16,-.13);c.lineTo(0,-.48);c.lineTo(.16,-.13);c.fill();c.restore()}c.fillStyle='#fff';c.beginPath();c.arc(0,0,.19,0,7);c.fill()},
  fruta(c){c.fillStyle='#d92b35';c.beginPath();c.arc(-.1,.08,.27,0,7);c.fill();c.fillStyle='#f2a321';c.beginPath();c.arc(.2,.16,.2,0,7);c.fill();c.fillStyle='#3f9440';c.beginPath();c.ellipse(.04,-.28,.2,.09,-.5,0,7);c.fill()},
  carne(c){c.fillStyle='#b8332e';c.beginPath();c.ellipse(0,0,.42,.28,-.2,0,7);c.fill();c.fillStyle='#f0c8b4';c.beginPath();c.ellipse(.04,-.02,.3,.17,-.2,0,7);c.fill();c.fillStyle='#5f9e3a';c.beginPath();c.ellipse(-.3,.2,.16,.09,.4,0,7);c.fill()},
  caja(c,t,f){c.fillStyle=t;c.beginPath();c.arc(0,0,.42,0,7);c.fill();c.fillStyle=f;c.font='900 .62px Arial';c.save();c.scale(.01,.01);c.font='900 62px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('$',0,4);c.restore()},
  rayo(c,t){c.fillStyle=t;c.beginPath();c.moveTo(.1,-.46);c.lineTo(-.26,.08);c.lineTo(-.02,.08);c.lineTo(-.1,.46);c.lineTo(.28,-.1);c.lineTo(.04,-.1);c.fill()},
  casa(c,t){c.strokeStyle=t;c.lineWidth=.09;c.beginPath();c.moveTo(-.45,.05);c.lineTo(0,-.34);c.lineTo(.45,.05);c.moveTo(-.28,.0);c.lineTo(-.28,.34);c.lineTo(.28,.34);c.lineTo(.28,.0);c.stroke()},
  ropa(c,t){c.fillStyle=t;c.beginPath();for(const [x,y] of [[-.16,-.38],[.16,-.38],[.46,-.16],[.32,.04],[.22,-.04],[.22,.4],[-.22,.4],[-.22,-.04],[-.32,.04],[-.46,-.16]])c.lineTo(x,y);c.fill()},
  papel(c,t,f){c.fillStyle=t;c.fillRect(-.28,-.4,.56,.8);c.fillStyle=f;for(let i=0;i<4;i++)c.fillRect(-.19,-.26+i*.16,.38,.05)}
};
// [x,z,nx,nz,y,w,h,forma,nombre,sub,letra,fondo,tinta,segundo,patrón,dibujo] · forma: 0 panel 1 valla 2 toldo 3 vertical 4 pintado
export function dibujaAviso(c,o,PW,PH){const [,,,,,w,h,forma,nom,sub,le,F,Q,K,pa,di]=o,W=w*100,H=h*100;c.setTransform(PW/W,0,0,PH/H,0,0);c.fillStyle=F;c.fillRect(0,0,W,H);let x0=W*.03,x1=W*.97,y0=H*.08,y1=H*.92,colS=Q;
  if(pa===1){c.fillStyle=K;c.fillRect(0,H*.72,W,H*.28);if(sub)colS=claro(K)?'#17181b':'#fff'}
  if(pa===2){c.fillStyle=K;c.beginPath();c.moveTo(W*.68,0);c.quadraticCurveTo(W*.74,H*.5,W*.66,H);c.lineTo(W,H);c.lineTo(W,0);c.fill();x1=W*.66}
  if(pa===3){const n=6,q=H/n;for(let i=0;i<4;i++)for(let j=0;j<n;j++){c.fillStyle=(i+j)%2?'#f2f2f0':'#141416';c.fillRect(W-(i+1)*q,j*q,q,q)}x1=W-4*q-W*.02}
  if(pa===5){c.strokeStyle=K;c.lineWidth=H*.10;c.strokeRect(0,0,W,H)}
  if(pa===6){const n=Math.max(4,Math.round(W/28));for(let i=0;i<n;i++){c.fillStyle=[F,K,F,Q][i%4];c.fillRect(i*W/n,0,W/n+1,H)}}
  if(pa===7){c.fillStyle=K;c.fillRect(0,0,W,H*.3)}
  if(pa===8){c.fillStyle=K;c.fillRect(0,0,W*.2,H);c.fillRect(W*.8,0,W*.2,H);x0=W*.21;x1=W*.79}
  if(forma===2){c.fillStyle='#0003';for(let x=0;x<W;x+=60)c.fillRect(x,0,3,H)}
  if(DIB[di]&&forma!==3){const s=Math.min((y1-y0)*(pa===1?.72:.92),W*.34);c.save();c.translate(nom?x0+s*.55:W/2,pa===1?H*.37:H/2);c.scale(s,s);DIB[di](c,claro(F)===claro(K)?Q:K,F);c.restore();if(nom)x0+=s*1.15}
  c.textAlign='center';c.textBaseline='middle';
  if(forma===3){c.fillStyle=Q;const n=nom.length,s=Math.min(H*.94/n,W*.95);for(let i=0;i<n;i++){c.font=letra(le,s*.96);c.fillText(nom[i],W/2,H*.03+(i+.55)*H*.94/n)}return}
  // Reparte el nombre en una o dos líneas, lo que deje la letra más grande
  const pon=(t,cx,cy,mw,mh,f,col)=>{const p=t.split(' ');let L=[[t]];if(p.length>1&&mh>mw*.16)for(let i=1;i<p.length;i++)L.push([p.slice(0,i).join(' '),p.slice(i).join(' ')]);let b=null;for(const l of L){c.font=letra(f,100);const a=Math.max(...l.map(q=>c.measureText(q).width));const s=Math.min(mw/a*100,mh/l.length*(l.length>1?.92:.88));if(!b||s>b.s*1.12)b={s,l}}c.font=letra(f,b.s);c.fillStyle=col;b.l.forEach((q,i)=>c.fillText(q,cx,cy+(i-(b.l.length-1)/2)*b.s*1.04+b.s*.04))};
  const mw=x1-x0,cx=(x0+x1)/2;if(!nom)return;
  if(sub){pon(nom,cx,H*(pa===7?.52:.37),mw,H*(pa===7?.42:.62),le,Q);pon(sub,pa===1?W/2:cx,H*.86,pa===1?W*.94:mw,H*.2,5,colS)}else pon(nom,cx,pa===1?H*.37:H/2,mw,pa===1?H*.66:H*.84,le,Q);
  if(pa===2&&K){}}
const claro=h=>{const n=parseInt(h.slice(1),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>140};
const PL={};for(const a of AVISOS){const k=Math.floor(a[0]/100)+','+Math.floor(a[1]/100);(PL[k]=PL[k]||[]).push(a)}
// ¿Ese local ya tiene su aviso propio? Entonces no se le pone el genérico
// Nombres del mapa que en la foto están en otro local, donde ya tienen su aviso
export const SOBRAN=/^(Ciclo Garcia Palmira|Bicicletas CR ISAZA|Forro Motos|Par[ií]s Frag\w*|Veterinary Center Scooby-Doo|National Open University.*|Instituto Inte|Instituto Nacional de Tecnolog[ií]a Empresarial|CENAL Palmira|La choza de olafo|Cl[ií]nica del Palmar|Notar[ií]a Tercera|Se[ñn]orial Gourmet|Dr\. Giancarlo Storino.*|Dra\. Mar[ií]a .*|Reserva Forestal Bosque De Yotoco|MAS OFERTA CLASIFICADOS|Colitas cubanas centro|Locomotora Store|Conceptos Odontol[oó]gicos De Avanzada|Iglesia Pentecostal ciudad del Campo)$/i;
export function conAviso(x,z,nx,nz){for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const a of PL[(Math.floor(x/100)+i)+','+(Math.floor(z/100)+j)]||[])if(a[2]*nx+a[3]*nz>.8&&Math.hypot(a[0]-x,a[1]-z)<a[5]/2+2.5)return true;return false}
class Atlas{constructor(W,H,cw,ch){Object.assign(this,{cw,ch,nx:W/cw,n:W/cw*H/ch});this.sl=Array(this.n).fill(null);this.pos=new Map();const t=this.t=new T.DataTexture(new Uint8Array(W*H*4),W,H,T.RGBAFormat);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=8;t.needsUpdate=true}
  pide(L){const q=new Set(L.slice(0,this.n));this.sl.forEach((o,i)=>{if(o&&!q.has(o)){this.sl[i]=null;this.pos.delete(o)}});this.cola=[...q].filter(o=>!this.pos.has(o))}
  sube(ren,cx,k){let n=0;const c=Math.min(k,this.cola.length);while(n<c){const i=this.sl.indexOf(null);if(i<0){this.cola=[];break}const o=this.cola.shift();n++;dibujaAviso(cx,o,this.cw,this.ch);const s=new T.DataTexture(new Uint8Array(cx.getImageData(0,0,this.cw,this.ch).data.buffer),this.cw,this.ch,T.RGBAFormat);s.colorSpace=T.SRGBColorSpace;s.needsUpdate=true;this.t.generateMipmaps=n===c;ren.copyTextureToTexture(s,this.t,null,new T.Vector2(i%this.nx*this.cw,Math.floor(i/this.nx)*this.ch));s.dispose();this.sl[i]=o;this.pos.set(o,i)}this.t.generateMipmaps=true;return n}}
export class Avisos{
  constructor(esc,ren){Object.assign(this,{esc,ren,x:1e9,z:1e9,N:360})}
  nace(){this.lejos=new Atlas(1024,1024,128,32);this.cerca=new Atlas(2048,2048,512,128);const c=document.createElement('canvas');c.width=512;c.height=128;this.cx=c.getContext('2d',{willReadFrequently:true});const g=new T.BoxGeometry(1,1,1),at=(n,k)=>{const a=new T.InstancedBufferAttribute(new Float32Array(this.N*k),k);g.setAttribute(n,a);return a};this.aC=at('aC',4);this.aK=at('aK',3);
    const m=parche(new T.MeshStandardMaterial({roughness:.55}),{id:'avis',u:{tLe:{value:this.lejos.t},tCe:{value:this.cerca.t}},cabV:'attribute vec4 aC;attribute vec3 aK;varying vec4 vC;varying vec3 vK;varying vec2 vQ;varying float vF;',v:'vC=aC;vK=aK;vQ=vec2(normal.z<-.5?-position.x:position.x,position.y)+.5;vF=normal.z;',cabF:'varying vec4 vC;varying vec3 vK;varying vec2 vQ;varying float vF;uniform sampler2D tLe,tCe;',
      color:'{vec2 q=clamp(vec2(vQ.x,1.-vQ.y),vec2(.006,.02),vec2(.994,.98));vec3 a=texture2D(tLe,(vC.xy+q)*vec2(.125,.03125)).rgb,b=texture2D(tCe,(vC.zw+q)*vec2(.25,.0625)).rgb;float cara=step(.5,vF);diffuseColor.rgb=mix(vK,vC.z>-.5?b:vC.x>-.5?a:vK,cara);}',emi:'totalEmissiveRadiance+=diffuseColor.rgb*uNoche*(vC.x>-.5||vC.z>-.5?.9:0.)*step(.5,vF);'});
    this.m=new T.InstancedMesh(g,m,this.N);this.m.count=0;this.m.frustumCulled=false;this.esc.add(this.m)}
  pone(o,A){const [x,z,nx,nz,y,w,h,fo]=o,Y=new T.Vector3(0,1,0),q=new T.Quaternion().setFromAxisAngle(Y,Math.atan2(nx,nz)),y0=alt(x-nx*4,z-nz*4)+.12;if(fo===2){const q2=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-1.197);return A.compose(new T.Vector3(x+nx*.60,y0+y+.22,z+nz*.60),q.multiply(q2),new T.Vector3(w,1.24,.03))}const e=fo===4?.02:.14;return A.compose(new T.Vector3(x+nx*(e/2+.01),y0+y+h/2,z+nz*(e/2+.01)),q,new T.Vector3(w,h,e))}
  actualiza(x,z){if(Math.hypot(x-this.x,z-this.z)>9){this.x=x;this.z=z;const L=[],ci=Math.floor(x/100),cj=Math.floor(z/100);for(let i=ci-3;i<=ci+3;i++)for(let j=cj-3;j<=cj+3;j++)for(const a of PL[i+','+j]||[]){const d=Math.hypot(a[0]-x,a[1]-z);if(d<290)L.push([d,a])}if(!L.length){if(this.m)this.m.count=0;this.V=[];return}if(!this.m)this.nace();L.sort((a,b)=>a[0]-b[0]);this.V=L.slice(0,256).map(q=>q[1]);this.lejos.pide(this.V);this.cerca.pide(L.filter(q=>q[0]<95).map(q=>q[1]));this.sucio=true}
    if(!this.V?.length)return;if(this.lejos.cola.length+this.cerca.cola.length&&this.ren){if(this.cerca.cola.length)this.cerca.sube(this.ren,this.cx,2);if(this.lejos.cola.length)this.lejos.sube(this.ren,this.cx,4);this.sucio=true}
    if(!this.sucio)return;this.sucio=false;const A=new T.Matrix4(),k=new T.Color();let n=0;for(const o of this.V){if(n>=this.N-2)break;const l=this.lejos.pos.get(o),c=this.cerca.pos.get(o);k.set(o[11]);if(!claro(o[11]))k.multiplyScalar(.8);this.m.setMatrixAt(n,this.pone(o,A));this.aC.setXYZW(n,l===undefined?-1:l%8,l===undefined?-1:Math.floor(l/8),c===undefined?-1:c%4,c===undefined?-1:Math.floor(c/4));this.aK.setXYZ(n,k.r,k.g,k.b);n++;
        if(o[7]===1){const [X,Z,nx,nz,y,w,h]=o,y0=alt(X-nx*4,Z-nz*4)+.12,q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.atan2(nx,nz));for(const s of [-1,1]){const u=s*w*.36;A.compose(new T.Vector3(X+nz*u-nx*.10,y0+y+h*.42,Z-nx*u-nz*.10),q,new T.Vector3(.07,h*1.0,.07));this.m.setMatrixAt(n,A);this.aC.setXYZW(n,-1,-1,-1,-1);this.aK.setXYZ(n,.16,.17,.18);n++}}}
    this.m.count=n;this.m.instanceMatrix.needsUpdate=this.aC.needsUpdate=this.aK.needsUpdate=true}
}
