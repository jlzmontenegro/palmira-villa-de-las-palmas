// Cordilleras Central y Occidental: malla polar desde teselas de elevación abiertas (Mapzen/AWS).
import {PNG} from 'pngjs';import fs from 'node:fs';import proj4 from 'proj4';import {E0,N0,RAW,gz} from './comun.mjs';
const X0=293,Y0=500,n=4,S=256,T=new Float32Array((n*S)**2);
for(let i=0;i<n;i++)for(let j=0;j<n;j++){const p=PNG.sync.read(fs.readFileSync(`${RAW}/mt/${X0+i}-${Y0+j}.png`));for(let y=0;y<S;y++)for(let x=0;x<S;x++){const k=(y*S+x)*4;T[(j*S+y)*n*S+i*S+x]=p.data[k]*256+p.data[k+1]+p.data[k+2]/256-32768}}
const A=320,R=56,b=Buffer.alloc(4+A*R*2);b.writeUInt16LE(A,0);b.writeUInt16LE(R,2);let M=0;
for(let r=0;r<R;r++){const d=2600*Math.pow(62000/2600,r/(R-1));for(let a=0;a<A;a++){const t=a/A*2*Math.PI,[lo,la]=proj4('EPSG:9377','EPSG:4326',[E0+Math.cos(t)*d,N0-Math.sin(t)*d]);
 const px=((lo+180)/360*1024-X0)*S,py=((1-Math.asinh(Math.tan(la*Math.PI/180))/Math.PI)/2*1024-Y0)*S;let h=T[Math.max(0,Math.min(n*S-1,Math.round(py)))*n*S+Math.max(0,Math.min(n*S-1,Math.round(px)))];h=Math.max(900,h);M=Math.max(M,h);b.writeUInt16LE(Math.round(h*10),4+(r*A+a)*2)}}
gz((process.env.PALMIRA_OUT||'datos')+'/horizonte.bin.gz',b);console.log('cumbre',M);
