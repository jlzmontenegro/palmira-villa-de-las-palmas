// Deja el andén libre: ensancha los andenes de menos de 1,5 m y recorta las casas que quedaron encima de uno.
// Conserva qué paredes son fachada y mueve con cada casa su ficha de src/frentes.js.
// Uso: node herramientas/11-andenes.mjs [--aplica]   (una sola vez, después de 10-esquinas.mjs; luego se corre 9-letreros.mjs)
import fs from 'node:fs';import zlib from 'node:zlib';
const C=250,G=20,AN=1.5,ap=process.argv.includes('--aplica'),lee=f=>zlib.gunzipSync(fs.readFileSync(f));
const FIJAS=[[260,-640,30]]; // edificios hechos a mano que no se tocan: x, z, radio
const ca=JSON.parse(lee('datos/calles.json.gz')),S=new Map();let en=0;
for(const a of ca.aceras){const l=Math.sign(a[0]);let w=Math.abs(a[0])/10,p=a[1].map(v=>v/10);
  if(w<AN){en++;const d=(AN-w)/2*l,q=[],n=p.length/2;for(let i=0;i<n;i++){const e=Math.max(0,i-1),f=Math.min(n-1,i+1),X=p[f*2]-p[e*2],Z=p[f*2+1]-p[e*2+1],L=Math.hypot(X,Z)||1;q.push(p[i*2]-Z/L*d,p[i*2+1]+X/L*d)}p=q;w=AN;a[0]=l*AN*10;a[1]=p.map(v=>Math.round(v*10))}
  for(let i=2;i<p.length;i+=2){const [x,z,e,f]=[p[i-2],p[i-1],p[i],p[i+1]],L=Math.hypot(e-x,f-z);if(L<.4)continue;const s={a:x,b:z,ux:(e-x)/L,uz:(f-z)/L,l:L,h:w/2+.06,la:l};for(let k=0;k<=Math.ceil(L/8);k++){const t=Math.min(1,k*8/L),q=Math.floor((x+(e-x)*t)/G)*99991+Math.floor((z+(f-z)*t)/G);(S.get(q)||S.set(q,new Set()).get(q)).add(s)}}}
const area=p=>{let A=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)A+=p[j]*p[i+1]-p[i]*p[j+1];return A/2};
const corta=(p,f)=>{const o=[];for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){const a=f(p[j],p[j+1]),b=f(p[i],p[i+1]);if(a>=0!==b>=0){const t=a/(a-b);o.push(p[j]+(p[i]-p[j])*t,p[j+1]+(p[i+1]-p[j+1])*t)}if(b>=0)o.push(p[i],p[i+1])}return o};
const aSeg=(x,z,a,b,c,d)=>{const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-u*t,z-b-v*t)};
const {FRENTES}=await import('../src/frentes.js'),FC=new Map();FRENTES.forEach((f,i)=>{const k=Math.floor(f[0]/G)*99991+Math.floor(f[1]/G);(FC.get(k)||FC.set(k,[]).get(k)).push(i)});const mue=new Map();
const u=lee('datos/edificios.bin.gz'),d=new DataView(u.buffer,u.byteOffset,u.length),out=[u.subarray(0,4)],nc=d.getUint32(0,true);let o=4,tot=0,rec=0,dej=0,m2=0,larg=0;const H=[0,0,0,0,0];
for(let c=0;c<nc;c++){const ci=d.getInt16(o,true),cj=d.getInt16(o+2,true),m=d.getUint16(o+4,true);out.push(u.subarray(o,o+6));o+=6;
  for(let q=0;q<m;q++){const n=d.getUint8(o),o0=o;o+=6;const p=[];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<n;i++){const x=d.getInt16(o,true)/20+ci*C,z=d.getInt16(o+2,true)/20+cj*C;o+=4;p.push(x,z);x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}tot++;
    const crudo=u.subarray(o0,o),A0=area(p);if(FIJAS.some(f=>Math.hypot((x0+x1)/2-f[0],(z0+z1)/2-f[1])<f[2])){out.push(crudo);continue}
    const L=new Set();for(let a=Math.floor((x0-3)/G);a<=Math.floor((x1+3)/G);a++)for(let b=Math.floor((z0-3)/G);b<=Math.floor((z1+3)/G);b++)for(const s of S.get(a*99991+b)||[])L.add(s);
    let P=p,cam=0;for(const s of L){const t=(x,z)=>(x-s.a)*s.ux+(z-s.b)*s.uz,y=(x,z)=>s.la*(-(x-s.a)*s.uz+(z-s.b)*s.ux);// y crece hacia afuera de la vía
      const r=corta(corta(corta(corta(P,(x,z)=>t(x,z)),(x,z)=>s.l-t(x,z)),(x,z)=>y(x,z)+s.h),(x,z)=>s.h-y(x,z)),Ar=r.length<6?0:Math.abs(area(r));if(Ar<.12)continue;
      const np=corta(P,(x,z)=>y(x,z)-s.h),Aa=Math.abs(area(P)),An=np.length>=6?Math.abs(area(np)):0;
      if(An>Math.abs(A0)*.55&&An>14&&Aa-An<Ar*2+3){H[Math.min(4,Math.floor((Aa-An)/Math.max(3,s.l)))]++;P=np;cam=1}else dej++}
    if(!cam){out.push(crudo);continue}
    const w=[];for(let i=0;i<P.length;i+=2){const X=Math.round((P[i]-ci*C)*20)/20+ci*C,Z=Math.round((P[i+1]-cj*C)*20)/20+cj*C,k=w.length;if(k&&Math.hypot(X-w[k-2],Z-w[k-1])<.12)continue;w.push(X,Z)}if(Math.hypot(w[0]-w.at(-2),w[1]-w.at(-1))<.12)w.length-=2;const N=w.length/2;if(N<3||N>255){out.push(crudo);dej++;continue}
    const fr=d.getUint16(o0+4,true);let f2=0;for(let i=0;i<Math.min(16,N);i++){const j=(i+1)%N,x=(w[i*2]+w[j*2])/2,z=(w[i*2+1]+w[j*2+1])/2;let vie=-1;for(let k=0;k<n;k++){const e=(k+1)%n;if(aSeg(x,z,p[k*2],p[k*2+1],p[e*2],p[e*2+1])<.09&&aSeg(w[i*2],w[i*2+1],p[k*2],p[k*2+1],p[e*2],p[e*2+1])<.15){vie=k;break}}if(vie<0||vie<16&&fr>>vie&1)f2|=1<<i}
    const b=Buffer.alloc(6+N*4);crudo.copy?crudo.copy(b,0,0,6):b.set(crudo.subarray(0,6));b[0]=N;b.writeUInt16LE(f2,4);for(let i=0;i<N;i++){b.writeInt16LE(Math.round((w[i*2]-ci*C)*20),6+i*4);b.writeInt16LE(Math.round((w[i*2+1]-cj*C)*20),8+i*4)}out.push(b);rec++;m2+=Math.abs(A0)-Math.abs(area(w));
    // la ficha de la casa se muda a la mitad de la pared nueva más cercana
    for(let a=Math.floor((x0-1)/G);a<=Math.floor((x1+1)/G);a++)for(let e=Math.floor((z0-1)/G);e<=Math.floor((z1+1)/G);e++)for(const i of FC.get(a*99991+e)||[]){const [X,Z]=FRENTES[i];let t=0;for(let k=0;k<n&&!t;k++){const g=(k+1)%n;if(aSeg(X,Z,p[k*2],p[k*2+1],p[g*2],p[g*2+1])<.12)t=1}if(!t||mue.has(i))continue;let B=1e9,R=null;for(let k=0;k<N;k++){const g=(k+1)%N,D=aSeg(X,Z,w[k*2],w[k*2+1],w[g*2],w[g*2+1]);if(Math.hypot(w[g*2]-w[k*2],w[g*2+1]-w[k*2+1])>1&&D<B){B=D;R=[(w[k*2]+w[g*2])/2,(w[k*2+1]+w[g*2+1])/2]}}if(R)mue.set(i,R)}}}
console.log({casas:tot,recortadas:rec,'sin tocar por quedar muy pequeñas':dej,'m²':m2|0,'andenes ensanchados':en,'fichas movidas':mue.size});
if(ap){let t=fs.readFileSync('src/frentes.js','utf8'),no=0;for(const [i,R] of mue){const f=FRENTES[i],v=`[${f[0]},${f[1]},`,k=t.indexOf(v);if(k<0||t.indexOf(v,k+1)>=0){no++;continue}t=t.slice(0,k)+`[${+R[0].toFixed(2)},${+R[1].toFixed(2)},`+t.slice(k+v.length)}
  fs.writeFileSync('src/frentes.js',t);fs.writeFileSync('datos/edificios.bin.gz',zlib.gzipSync(Buffer.concat(out),{level:9}));fs.writeFileSync('datos/calles.json.gz',zlib.gzipSync(JSON.stringify(ca),{level:9}));console.log('fichas sin mover',no)}
