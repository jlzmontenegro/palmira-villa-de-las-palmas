// Quita los edificios del catastro que quedan atravesados sobre el eje de una calle abierta.
// Uso: node herramientas/6-edificios.mjs [--ver]   (se corre después de 5-postes.mjs)
import fs from 'node:fs';import zlib from 'node:zlib';
const C=250,ver=process.argv.includes('--ver');const ca=JSON.parse(zlib.gunzipSync(fs.readFileSync('datos/calles.json.gz')));
const R=new Map();for(const t of ca.tramos){const c=t[2];if(c>5||t[6]&6)continue;const p=t[7];for(let i=2;i<p.length;i+=2){const a=p[i-2]/10,b=p[i-1]/10,dx=p[i]/10-a,dz=p[i+1]/10-b,l=Math.hypot(dx,dz),n=Math.max(1,Math.ceil(l/1.5));for(let k=0;k<n;k++){const x=a+dx*(k+.5)/n,z=b+dz*(k+.5)/n,q=Math.floor(x/25)*99991+Math.floor(z/25);(R.get(q)||R.set(q,[]).get(q)).push([x,z,c,l/n])}}}
const den=(p,x,z)=>{let d=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])d=!d;return d};
const u=zlib.gunzipSync(fs.readFileSync('datos/edificios.bin.gz')),d=new DataView(u.buffer,u.byteOffset,u.length),out=[u.subarray(0,4)];let o=4,tot=0,qui=0;const nc=d.getUint32(0,true),que=[];
for(let c=0;c<nc;c++){const ci=d.getInt16(o,true),cj=d.getInt16(o+2,true),m=d.getUint16(o+4,true),cab=Buffer.from(u.subarray(o,o+6));o+=6;const ok=[];for(let q=0;q<m;q++){const n=d.getUint8(o),o0=o;o+=6;const p=[];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,A=0;for(let i=0;i<n;i++){const x=d.getInt16(o,true)/20+ci*C,z=d.getInt16(o+2,true)/20+cj*C;o+=4;p.push(x,z);x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)A+=p[j]*p[i+1]-p[i]*p[j+1];A=Math.abs(A/2);tot++;
  let L=0,L4=0;for(let a=Math.floor(x0/25);a<=Math.floor(x1/25);a++)for(let b=Math.floor(z0/25);b<=Math.floor(z1/25);b++)for(const s of R.get(a*99991+b)||[])if(s[0]>x0&&s[0]<x1&&s[1]>z0&&s[1]<z1&&den(p,s[0],s[1])){L+=s[3];if(s[2]<5)L4+=s[3]}
  // calles de barrio y avenidas: fuera casi siempre; accesos internos: solo si la construcción es pequeña
  if(L4>3&&A<2500||L>3&&A<600){qui++;que.push([A|0,L|0,L4|0,x0|0,z0|0])}else{if(L>3)que.push(['queda',A|0,L|0,L4|0,x0|0,z0|0]);ok.push(u.subarray(o0,o))}}
  cab.writeUInt16LE(ok.length,4);out.push(cab,...ok)}
que.sort((a,b)=>b[0]-a[0]);console.log('edificios',tot,'quitados',qui,'atravesados que quedan',que.filter(q=>q[0]==='queda').length);if(ver)console.log(que.slice(0,25).join('\n'),'\n',que.filter(q=>q[0]==='queda').slice(0,25).join('\n'));
if(!ver)fs.writeFileSync('datos/edificios.bin.gz',zlib.gzipSync(Buffer.concat(out),{level:9}));
