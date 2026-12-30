// Corrige los postes que el inventario ubica dentro de la calzada: los lleva al andén más cercano.
// Uso: node herramientas/5-postes.mjs   (se corre después de 2-ciudad.mjs)
import fs from 'node:fs';import zlib from 'node:zlib';
const J=f=>JSON.parse(zlib.gunzipSync(fs.readFileSync('datos/'+f))),G=(f,o)=>fs.writeFileSync('datos/'+f,zlib.gzipSync(JSON.stringify(o),{level:9}));
const ca=J('calles.json.gz'),lu=J('lugares.json.gz');const R=new Map();
for(const t of ca.tramos){if(t[2]>5||t[6]&4)continue;for(let i=2;i<t[7].length;i+=2){const s=[t[7][i-2]/10,t[7][i-1]/10,t[7][i]/10,t[7][i+1]/10,t[5]/20];for(let a=Math.floor((Math.min(s[0],s[2])-20)/40);a<=(Math.max(s[0],s[2])+20)/40;a++)for(let b=Math.floor((Math.min(s[1],s[3])-20)/40);b<=(Math.max(s[1],s[3])+20)/40;b++){const k=a*9999+b;(R.get(k)||R.set(k,[]).get(k)).push(s)}}}
// mayor invasión de calzada en un punto: [profundidad, normal hacia fuera]
const inv=(x,z)=>{let m=-99,n=[0,0];for(const s of R.get(Math.floor(x/40)*9999+Math.floor(z/40))||[]){const dx=s[2]-s[0],dz=s[3]-s[1],l=dx*dx+dz*dz||1;const t=Math.max(0,Math.min(1,((x-s[0])*dx+(z-s[1])*dz)/l));let a=x-s[0]-dx*t,b=z-s[1]-dz*t,d=Math.hypot(a,b);if(d<.05){a=-dz;b=dx;d=Math.hypot(a,b)}const p=s[4]-Math.hypot(x-s[0]-dx*t,z-s[1]-dz*t);if(p>m){m=p;n=[a/d,b/d]}}return [m,n]};
const saca=(x,z,fuera)=>{let b=null;for(let r=0;r<=14&&!b;r+=.5)for(let i=0;i<24;i++){const X=x+Math.cos(i*.2618)*r,Z=z+Math.sin(i*.2618)*r;if(inv(X,Z)[0]<=-fuera){b=[X,Z];break}if(!r)break}return b};
let mov=0,qui=0,tot=0,mx=0;for(const s of ca.semaforos){const r=[];for(let i=0;i<s[3].length;i+=3){tot++;const x=s[3][i]/10,z=s[3][i+1]/10,b=saca(x,z,.55);if(!b){qui++;continue}const d=Math.hypot(b[0]-x,b[1]-z);if(d>.1){mov++;mx=Math.max(mx,d)}if(r.some(q=>Math.hypot(q[0]-b[0],q[1]-b[1])<1.6)){qui++;continue}r.push([...b,s[3][i+2]])}s[3]=r.flatMap(q=>[Math.round(q[0]*10),Math.round(q[1]*10),q[2]])}
console.log('semáforos',tot,'movidos',mov,'mayor desplazamiento',mx.toFixed(1),'quitados',qui);
// farolas: fuera las que estorban (se conserva el índice del vecino para los cables)
const v=[],id=[];for(let i=0;i<lu.postes.length;i+=5){const q=lu.postes.slice(i,i+5);const ok=inv(q[0]/10,q[1]/10)[0]<=-.2;id.push(ok?v.length:-1);if(ok)v.push(q)}for(const q of v)if(q[3]>=0)q[3]=id[q[3]];console.log('farolas quitadas',id.length-v.length);lu.postes=v.flat();
G('calles.json.gz',ca);G('lugares.json.gz',lu);
let mal=0;for(const s of ca.semaforos)for(let i=0;i<s[3].length;i+=3)if(inv(s[3][i]/10,s[3][i+1]/10)[0]>-.3)mal++;console.log('siguen en la calzada',mal);
