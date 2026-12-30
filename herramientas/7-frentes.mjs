// Recorta los frentes del catastro que se meten en la calzada: el eje de OpenStreetMap y el catastro no siempre cuadran.
// Uso: node herramientas/7-frentes.mjs [--ver]   (se corre después de 6-edificios.mjs)
import fs from 'node:fs';import zlib from 'node:zlib';
const C=250,G=20,ver=process.argv.includes('--ver'),MAR=.45;const ca=JSON.parse(zlib.gunzipSync(fs.readFileSync('datos/calles.json.gz')));
const S=new Map(),seg=[];
for(const t of ca.tramos){const c=t[2],w=t[5]/10;if(c>5||t[6]&6)continue;const p=t[7];for(let i=2;i<p.length;i+=2){const a=p[i-2]/10,b=p[i-1]/10,e=p[i]/10,f=p[i+1]/10,l=Math.hypot(e-a,f-b);if(l<.5)continue;const s={a,b,ux:(e-a)/l,uz:(f-b)/l,l,h:w/2+MAR,c,m:0,peor:9};seg.push(s);for(let k=0;k<=Math.ceil(l/8);k++){const q=Math.floor((a+(e-a)*Math.min(1,k*8/l))/G)*99991+Math.floor((b+(f-b)*Math.min(1,k*8/l))/G);const g=S.get(q)||S.set(q,new Set()).get(q);g.add(s)}}}
const area=p=>{let A=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)A+=p[j]*p[i+1]-p[i]*p[j+1];return A/2};
// deja lo que cumple f(x,z)>=0
const corta=(p,f)=>{const o=[];for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){const a=f(p[j],p[j+1]),b=f(p[i],p[i+1]);if(a>=0!==b>=0){const t=a/(a-b);o.push(p[j]+(p[i]-p[j])*t,p[j+1]+(p[i+1]-p[j+1])*t)}if(b>=0)o.push(p[i],p[i+1])}return o};
const u=zlib.gunzipSync(fs.readFileSync('datos/edificios.bin.gz')),d=new DataView(u.buffer,u.byteOffset,u.length),out=[u.subarray(0,4)];let o=4,tot=0,rec=0,par=0,qui=0,dej=0,am2=0;const nc=d.getUint32(0,true),que=[],hist={};
for(let c=0;c<nc;c++){const ci=d.getInt16(o,true),cj=d.getInt16(o+2,true),m=d.getUint16(o+4,true),cab=Buffer.from(u.subarray(o,o+6));o+=6;const ok=[];
  for(let q=0;q<m;q++){const n=d.getUint8(o),o0=o,ca6=Buffer.from(u.subarray(o,o+6));o+=6;let p=[],x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<n;i++){const x=d.getInt16(o,true)/20+ci*C,z=d.getInt16(o+2,true)/20+cj*C;o+=4;p.push(x,z);x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}tot++;
    const A0=Math.abs(area(p)),L=new Set();for(let a=Math.floor((x0-6)/G);a<=Math.floor((x1+6)/G);a++)for(let b=Math.floor((z0-6)/G);b<=Math.floor((z1+6)/G);b++)for(const s of S.get(a*99991+b)||[])L.add(s);
    let P=[p],cam=0;for(const s of L){const t=(x,z)=>(x-s.a)*s.ux+(z-s.b)*s.uz,y=(x,z)=>-(x-s.a)*s.uz+(z-s.b)*s.ux,N=[];for(const p of P){
      const r=corta(corta(corta(corta(p,(x,z)=>t(x,z)),(x,z)=>s.l-t(x,z)),(x,z)=>y(x,z)+s.h),(x,z)=>s.h-y(x,z)),Ar=r.length<6?0:Math.abs(area(r));if(Ar<.25){N.push(p);continue}s.m++;
      const A=area(p),Aa=Math.abs(A);let cy=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)cy+=(y(p[j],p[j+1])+y(p[i],p[i+1]))*(p[j]*p[i+1]-p[i]*p[j+1]);const lado=Math.sign(cy/A)||1;
      const np=corta(p,(x,z)=>lado*y(x,z)-s.h),An=np.length>=6?Math.abs(area(np)):0;
      if(An>Aa*.5&&Aa-An<Ar*2.2+4){N.push(np);cam=1}else if(Ar>Aa*.45&&Aa<140)cam=1;
      else if(s.c<5){// se parte: lo que queda antes, después y a cada lado del tramo
        cam=1;par++;const me=corta(corta(p,(x,z)=>t(x,z)),(x,z)=>s.l-t(x,z));for(const k of [corta(p,(x,z)=>-t(x,z)),corta(p,(x,z)=>t(x,z)-s.l),corta(me,(x,z)=>y(x,z)-s.h),corta(me,(x,z)=>-y(x,z)-s.h)])if(k.length>=6&&Math.abs(area(k))>5)N.push(k)}
      else{N.push(p);dej++;que.push([A0|0,Ar.toFixed(1),x0|0,z0|0,s.c])}}P=N;if(!P.length)break}
    if(!cam){ok.push(u.subarray(o0,o));continue}let hay=0;for(const p of P){
    const w=[];for(let i=0;i<p.length;i+=2){const k=w.length;if(k&&Math.hypot(p[i]-w[k-2],p[i+1]-w[k-1])<.12)continue;w.push(p[i],p[i+1])}if(w.length>4&&Math.hypot(w[0]-w.at(-2),w[1]-w.at(-1))<.12)w.length-=2;if(w.length<6||w.length/2>255||Math.abs(area(w))<3)continue;
    hay++;am2-=Math.abs(area(w));const c6=Buffer.from(ca6);c6[0]=w.length/2;const b=Buffer.alloc(w.length*2);for(let i=0;i<w.length;i+=2){b.writeInt16LE(Math.round((w[i]-ci*C)*20),i*2);b.writeInt16LE(Math.round((w[i+1]-cj*C)*20),i*2+2)}ok.push(Buffer.concat([c6,b]))}am2+=A0;if(hay)rec++;else qui++}
  cab.writeUInt16LE(ok.length,4);out.push(cab,...ok)}
que.sort((a,b)=>b[1]-a[1]);console.log({tot,recortados:rec,'cortes por la mitad':par,quitados:qui,'sin tocar':dej,'m² recortados':am2|0,'segmentos con frente encima':seg.filter(s=>s.m).length,segmentos:seg.length});if(ver)console.log(que.slice(0,20).join('\n'));
if(!ver)fs.writeFileSync('datos/edificios.bin.gz',zlib.gzipSync(Buffer.concat(out),{level:9}));
