// Une catastro, OSM, curvas de nivel IGAC, semáforos y comercios en los archivos que lee el juego.
import fs from 'node:fs';
import {ll,en,leer,gz,BOX,RAW,area,dentro,distSeg,simplifica,simplificaAnillo,Rejilla} from './comun.mjs';
const OUT=process.env.PALMIRA_OUT||'datos';const t0=Date.now();const log=(...a)=>console.log(((Date.now()-t0)/1000).toFixed(1)+'s',...a);
let sem=12345;const rnd=()=>{sem=(sem*1664525+1013904223)>>>0;return sem/4294967296};
const enBox=(x,z,m=0)=>x>BOX.x0+m&&x<BOX.x1-m&&z>BOX.z0+m&&z<BOX.z1-m;
const D=v=>Math.round(v*10);

// ───────── Relieve: superficie armónica que pasa por las curvas de nivel ─────────
const G=25,nx=Math.round((BOX.x1-BOX.x0)/G)+1,nz=Math.round((BOX.z1-BOX.z0)/G)+1;
let H=new Float64Array(nx*nz);{
  const s=new Float64Array(nx*nz),n=new Uint16Array(nx*nz);
  for(const f of leer('carto7.json').features)for(const p of f.geometry.paths)for(let i=1;i<p.length;i++){
    const a=en(...p[i-1]),b=en(...p[i]),L=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.ceil(L/8));
    for(let j=0;j<k;j++){const x=a[0]+(b[0]-a[0])*j/k,z=a[1]+(b[1]-a[1])*j/k,ix=Math.round((x-BOX.x0)/G),iz=Math.round((z-BOX.z0)/G);
      if(ix>=0&&iz>=0&&ix<nx&&iz<nz){s[iz*nx+ix]+=f.attributes.CNAltura;n[iz*nx+ix]++}}}
  let m=0,c=0;for(let i=0;i<H.length;i++)if(n[i]){m+=s[i]/n[i];c++}m/=c;
  for(let i=0;i<H.length;i++)H[i]=n[i]?s[i]/n[i]:m;
  // Multirresolución barata: SOR con muchas pasadas
  for(let it=0;it<2500;it++){const w=1.93;for(let z=0;z<nz;z++)for(let x=0;x<nx;x++){const i=z*nx+x;if(n[i])continue;
    const l=H[z*nx+(x?x-1:x+1)],r=H[z*nx+(x<nx-1?x+1:x-1)],u=H[(z?z-1:z+1)*nx+x],d=H[(z<nz-1?z+1:z-1)*nx+x];H[i]+=w*((l+r+u+d)/4-H[i])}}
  for(let it=0;it<10;it++){const q=H.slice();for(let z=1;z<nz-1;z++)for(let x=1;x<nx-1;x++){const i=z*nx+x;q[i]=(H[i]*4+(H[i-1]+H[i+1]+H[i-nx]+H[i+nx])*2+H[i-nx-1]+H[i-nx+1]+H[i+nx-1]+H[i+nx+1])/16}H=q}
  let a=1e9,b=-1e9;for(const h of H){a=Math.min(a,h);b=Math.max(b,h)}log('relieve',nx,nz,a.toFixed(1),b.toFixed(1),'celdas con curva',c);
}

// ───────── Edificios ─────────
const USO={Comercial:1,Industrial:2,Educativo:3,Religioso:4,Salubridad:5,Institucional:6,Cultural:6,Recreacional:7};
let edif=[];for(const c of leer('cons.json')){
  const m=c.w.match(/\(([^()]*)\)/);if(!m)continue;let p=m[1].split(',').map(s=>en(...s.trim().split(' ').map(Number)));p.pop();
  p=simplificaAnillo(p,.3);if(p.length>60)p=simplificaAnillo(p,.8);if(p.length<3||p.length>120)continue;
  let A=area(p);if(Math.abs(A)<7)continue;if(A<0){p.reverse();A=-A}
  let cx=0,cz=0;for(const q of p){cx+=q[0];cz+=q[1]}cx/=p.length;cz/=p.length;
  if(!enBox(cx,cz,30))continue;
  const conv=c.t==='Convencional';edif.push({p,A,cx,cz,f:Math.min(12,Math.max(1,c.p||1)),conv,u:USO[c.d]||0,fr:0});
}
log('edificios',edif.length);

// ───────── Calles ─────────
const CL=['trunk','primary','secondary','tertiary','residential','service','pedestrian','track','cycleway','footway'];
const cls=h=>{h=h.replace('_link','');if(h==='unclassified'||h==='living_street')return 4;if(h==='path'||h==='steps')return 9;if(h==='services')return 5;return CL.indexOf(h)};
const W0=[8,8,8,7.5,6.5,4.5,5,4,2.5,1.8],WM=[7,7,6.5,6,5,3.5,3,3,2,1.4],WX=[11,11,11,10,8.5,6,9,5,3,2.5];
const ways=leer('roads.json').elements.filter(w=>w.geometry&&cls(w.tags.highway)>=0&&w.tags.area!=='yes'&&!w.tags.tunnel);
const usos=new Map();for(const w of ways)w.nodes.forEach((n,i)=>usos.set(n,(usos.get(n)||0)+(i===0||i===w.nodes.length-1?2:1)));
const nombres=[''],ni=new Map([['',0]]);const nom=s=>{s=(s||'').trim();if(!ni.has(s)){ni.set(s,nombres.length);nombres.push(s)}return ni.get(s)};
const pos=new Map();for(const w of ways)w.nodes.forEach((n,i)=>pos.set(n,ll(w.geometry[i].lon,w.geometry[i].lat)));
const cruce=new Set(leer('extra.json').elements.filter(e=>e.type==='node'&&e.tags?.highway==='crossing').map(e=>e.id));
const semOSM=leer('extra.json').elements.filter(e=>e.type==='node'&&e.tags?.highway==='traffic_signals');
let E=[];for(const w of ways){const c=cls(w.tags.highway);let run=[w.nodes[0]];
  for(let i=1;i<w.nodes.length;i++){run.push(w.nodes[i]);if(usos.get(w.nodes[i])>1||i===w.nodes.length-1){
    const p=run.map(n=>pos.get(n));if(p.every(q=>enBox(...q,20))&&run.length>1){
      let o=w.tags.oneway==='yes'||w.tags.junction==='roundabout'?1:w.tags.oneway==='-1'?-1:0;
      const e={a:run[0],b:run[run.length-1],c,n:nom(w.tags.name),o,p,nodos:run,L:0,puente:!!w.tags.bridge,cruz:w.tags.footway==='crossing',tierra:/unpaved|ground|dirt|gravel/.test(w.tags.surface||'')||c===7,ln:+w.tags.lanes||0};
      if(o===-1){e.p.reverse();e.nodos.reverse();[e.a,e.b]=[e.b,e.a];e.o=1}
      for(let k=1;k<p.length;k++)e.L+=Math.hypot(p[k][0]-p[k-1][0],p[k][1]-p[k-1][1]);if(e.L>.5)E.push(e)}
    run=[w.nodes[i]]}}}
log('tramos de calle',E.length,'km',(E.reduce((s,e)=>s+e.L,0)/1000).toFixed(0));

// Muros en rejilla para medir de fachada a fachada
const muros=new Rejilla(12);for(const b of edif)if(b.conv)for(let i=0,j=b.p.length-1;i<b.p.length;j=i++){const s=[b.p[j],b.p[i]];muros.mete(Math.min(s[0][0],s[1][0]),Math.min(s[0][1],s[1][1]),Math.max(s[0][0],s[1][0]),Math.max(s[0][1],s[1][1]),s)}
const rayo=(x,z,dx,dz,R)=>{let m=R;const x1=x+dx*R,z1=z+dz*R;for(const [a,b] of muros.busca(Math.min(x,x1),Math.min(z,z1),Math.max(x,x1),Math.max(z,z1))){
  const ex=b[0]-a[0],ez=b[1]-a[1],d=dx*ez-dz*ex;if(Math.abs(d)<1e-6)continue;const t=((a[0]-x)*ez-(a[1]-z)*ex)/d,u=((a[0]-x)*dz-(a[1]-z)*dx)/d;if(t>0&&t<m&&u>=0&&u<=1)m=t}return m};
const med=a=>{a.sort((x,y)=>x-y);return a[a.length>>1]};
const muestras=(p,paso)=>{const r=[];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.01)continue;const dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,k=Math.max(1,Math.round(L/paso));for(let j=0;j<k;j++){const t=(j+.5)/k*L;r.push([a[0]+dx*t,a[1]+dz*t,dx,dz])}}return r};
const asim=[0,0,0];for(const e of E){const l=[],r=[];if(e.c<=6)for(const [x,z,dx,dz] of muestras(e.p,12)){const a=rayo(x,z,dz,-dx,18),b=rayo(x,z,-dz,dx,18);if(a<18)l.push(a);if(b<18)r.push(b);if(a<14&&b<14&&e.c===4){asim[0]+=dz*(a-b)/2;asim[1]+=-dx*(a-b)/2;asim[2]++}}
  e.dl=l.length>1?med(l):0;e.dr=r.length>1?med(r):0}
log('desfase medio OSM-catastro (m)',(2*asim[0]/asim[2]).toFixed(2),(2*asim[1]/asim[2]).toFixed(2),'muestras',asim[2]);
let medidas=0;for(const e of E){let w=W0[e.c];if(e.dl&&e.dr&&e.c<=6){w=e.dl+e.dr-3.4;medidas++}else if((e.dl||e.dr)&&e.c<=6)w=2*(e.dl||e.dr)-3.4;
  if(e.ln&&e.c<5)w=Math.max(w,e.ln*3.1);w=Math.min(WX[e.c],Math.max(WM[e.c],w));const m=Math.min(e.dl||99,e.dr||99);if(m<w/2+.6)w=Math.max(WM[e.c]*.85,(m-.6)*2);e.w=Math.min(w,WX[e.c])}
// Suaviza anchos entre tramos seguidos de la misma calle
for(let it=0;it<3;it++){const en=new Map();for(const e of E)for(const n of [e.a,e.b]){if(!en.has(n))en.set(n,[]);en.get(n).push(e)}
  const nw=E.map(e=>{let s=e.w*2,k=2;for(const n of [e.a,e.b])for(const f of en.get(n))if(f!==e&&f.n===e.n&&f.c===e.c&&e.n){s+=f.w;k++}return s/k});E.forEach((e,i)=>e.w=nw[i])}
log('tramos con ancho medido',medidas);
const vias=new Rejilla(20);for(const e of E)for(let i=1;i<e.p.length;i++){const a=e.p[i-1],b=e.p[i],r=e.w/2+3;vias.mete(Math.min(a[0],b[0])-r,Math.min(a[1],b[1])-r,Math.max(a[0],b[0])+r,Math.max(a[1],b[1])+r,{a,b,e})}
const enVia=(x,z,m,ex,maxc=6)=>{for(const s of vias.busca(x,z,x,z))if(s.e!==ex&&s.e.c<=maxc&&distSeg(x,z,s.a,s.b)[0]<s.e.w/2+m)return s.e;return null};

// Quita construcciones plantadas en plena calzada y orienta fachadas
let quit=0;edif=edif.filter(b=>{const e=enVia(b.cx,b.cz,-1,null,5);if(e&&b.A<400){quit++;return false}return true});
const cerca=(x,z,R)=>{let m=R,g=null;for(const s of vias.busca(x-R,z-R,x+R,z+R)){if(s.e.c>6||s.e.c===5&&s.e.w<3)continue;const d=distSeg(x,z,s.a,s.b);const v=d[0]-s.e.w/2;if(v<m){m=v;g={d:v,x:d[2],z:d[3],e:s.e}}}return g};
for(const b of edif){if(!b.conv)continue;let best=1e9,bi=-1;const n=b.p.length;for(let i=0;i<n&&i<16;i++){const a=b.p[i],c=b.p[(i+1)%n],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<1.6)continue;const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2,nxx=(c[1]-a[1])/L,nzz=-(c[0]-a[0])/L;
  const g=cerca(mx,mz,18);if(!g)continue;const dx=g.x-mx,dz=g.z-mz,l=Math.hypot(dx,dz)||1,dot=(dx*nxx+dz*nzz)/l;if(dot<.6)continue;if(rayo(mx+nxx*.5,mz+nzz*.5,nxx,nzz,Math.max(.6,g.d))<g.d-.8)continue;
  if(g.d<7)b.fr|=1<<i;if(g.d<best){best=g.d;bi=i}}if(bi>=0)b.fr|=1<<bi}
log('quitados de la calzada',quit,'con fachada a la calle',edif.filter(b=>b.fr).length);
const rejE=new Rejilla(20);for(const b of edif){let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(const q of b.p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}b.bb=[x0,z0,x1,z1];rejE.mete(x0,z0,x1,z1,b)}
const enEdif=(x,z,m=0)=>{for(const b of rejE.busca(x-m,z-m,x+m,z+m)){if(dentro(b.p,x,z))return b;if(m)for(let i=0,j=b.p.length-1;i<b.p.length;j=i++)if(distSeg(x,z,b.p[j],b.p[i])[0]<m)return b}return null};

// ───────── Zonas: parques, canchas, agua… ─────────
const Z=[];const anillo=g=>{const p=g.map(q=>ll(q.lon,q.lat));if(p.length>2&&Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<.5)p.pop();return simplificaAnillo(p,.4)};
const tipoZ=t=>{if(t.leisure==='swimming_pool')return 'piscina';if(t.natural==='water'||t.landuse==='reservoir')return 'agua';if(t.leisure==='pitch')return /soccer|football/.test(t.sport||'')||!t.sport?'futbol':'cancha';if(t.leisure==='track')return null;
  if(['park','playground','common'].includes(t.leisure))return 'parque';if(t.natural==='wood'||t.landuse==='forest')return 'bosque';if(t.landuse==='cemetery')return 'cementerio';if(['grass','greenery','recreation_ground','meadow'].includes(t.landuse)||['grassland','scrub'].includes(t.natural))return 'pasto';if(t.amenity==='parking'||t.amenity==='parking_space')return 'parqueadero';if(t.place==='square')return 'plaza';return null};
const polis=e=>e.type==='way'?[e.geometry]:e.type==='relation'?(e.members||[]).filter(m=>m.role==='outer'&&m.geometry?.length>3).map(m=>m.geometry):[];
for(const e of [...leer('areas.json').elements,...leer('pois.json').elements]){const k=tipoZ(e.tags||{});if(!k)continue;for(const g of polis(e)){if(!g||g.length<4)continue;const a=g[0],b=g.at(-1);if(Math.hypot(a.lat-b.lat,a.lon-b.lon)>1e-6)continue;let p=anillo(g);if(p.length<3)continue;const A=area(p);if(Math.abs(A)<8||!p.every(q=>enBox(...q)))continue;if(A<0)p.reverse();const n=e.tags.name;Z.push({k,n:n&&!/privad/i.test(n)?n:'',p,A:Math.abs(A),dep:e.tags.sport||''})}}
for(const f of leer('carto17.json').features)for(const r of f.geometry.rings){let p=simplificaAnillo(r.map(q=>en(...q)),.8);if(p.every(q=>enBox(...q))&&p.length<400){if(area(p)<0)p.reverse();Z.push({k:'agua',n:f.attributes.DNombre||'',p,A:area(p),dep:''})}}
const cu={};for(const z of Z)cu[z.k]=(cu[z.k]||0)+1;log('zonas',JSON.stringify(cu));
const rz=new Rejilla(40);for(const z of Z){let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(const q of z.p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}z.bb=[x0,z0,x1,z1];rz.mete(x0,z0,x1,z1,z)}
const enZona=(x,z,ks)=>{for(const o of rz.busca(x,z,x,z))if(ks.includes(o.k)&&dentro(o.p,x,z))return o;return null};

// ───────── Aceras (se cortan al entrar en otra calzada) ─────────
const AC=[];for(const e of E){if(e.c>4||e.tierra||e.puente)continue;for(const s of [-1,1]){const d=s<0?e.dl:e.dr;let sw=d?Math.min(3,Math.max(1.1,d-e.w/2-.1)):1.6;const off=e.w/2+sw/2;let run=[];
  const cierra=()=>{if(run.length>2){AC.push({p:simplifica(run,.12),w:sw,s,c:e.c})}run=[]};
  const ps=[];for(let i=1;i<e.p.length;i++){const a=e.p[i-1],b=e.p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.05)continue;const k=Math.max(1,Math.ceil(L/2));for(let j=i===1?0:1;j<=k;j++)ps.push([a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k])}
  for(let i=0;i<ps.length;i++){const a=ps[Math.max(0,i-1)],b=ps[Math.min(ps.length-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L*s,nz=(b[0]-a[0])/L*s,x=ps[i][0]+nx*off,z=ps[i][1]+nz*off;
    if(enVia(ps[i][0]+nx*(e.w/2+.3),ps[i][1]+nz*(e.w/2+.3),.05,e,5)||enVia(x,z,sw*.35,e,5))cierra();else run.push([x,z])}cierra()}}
log('aceras',AC.length,'km',(AC.reduce((s,a)=>s+a.p.reduce((t,q,i)=>i?t+Math.hypot(q[0]-a.p[i-1][0],q[1]-a.p[i-1][1]):0,0),0)/1000).toFixed(0));

// ───────── Semáforos (inventario de la Alcaldía) ─────────
const num=s=>parseFloat(String(s).replace(',','.'));const grupos=new Map();
for(const s of leer('sema.json')){if(!/Mastil|Mensula/.test(s.elemento)||!s.coordenada_elemento_en_x)continue;const la=num(s.coordenada_elemento_en_x),lo=num(s.coordenada_elemento_en_y);if(!(la>3.48&&la<3.58&&lo<-76.25&&lo>-76.35))continue;const [x,z]=ll(lo,la);if(!enBox(x,z,20))continue;
  const k=s.cod_controlador;if(!grupos.has(k))grupos.set(k,{n:s.direccion_cruce||s.direccion_controlador,ps:[]});const g=grupos.get(k);if(!g.ps.some(p=>Math.hypot(p[0]-x,p[1]-z)<1.5))g.ps.push([x,z,/Mensula/.test(s.elemento)?1:0])}
for(const s of semOSM){const [x,z]=ll(s.lon,s.lat);if(enBox(x,z,20)&&![...grupos.values()].some(g=>g.ps.some(p=>Math.hypot(p[0]-x,p[1]-z)<45)))grupos.set('o'+s.id,{n:'',ps:[],c:[x,z]})}
const SE=[];const CEB=[];const nodosE=new Map();for(const e of E)for(const [n,q] of [[e.a,e.p[0]],[e.b,e.p.at(-1)]]){if(!nodosE.has(n))nodosE.set(n,{p:q,es:[]});nodosE.get(n).es.push(e)}
const nodoSem=new Map();
for(const g of grupos.values()){let cx=0,cz=0;if(g.c)[cx,cz]=g.c;else{for(const p of g.ps){cx+=p[0];cz+=p[1]}cx/=g.ps.length;cz/=g.ps.length}
  // subgrupo por cercanía: un controlador puede manejar varios cruces
  const restos=g.ps.length?g.ps.slice():[[cx,cz,-1]];while(restos.length){const s=restos.shift(),gr=[s];for(let i=0;i<restos.length;i++)if(gr.some(q=>Math.hypot(q[0]-restos[i][0],q[1]-restos[i][1])<32)){gr.push(restos.splice(i,1)[0]);i=-1}
    let x=0,z=0;for(const p of gr){x+=p[0];z+=p[1]}x/=gr.length;z/=gr.length;
    const ns=[...nodosE].filter(([,v])=>Math.hypot(v.p[0]-x,v.p[1]-z)<32&&v.es.filter(e=>e.c<=4).length>=3).sort((a,b)=>Math.hypot(a[1].p[0]-x,a[1].p[1]-z)-Math.hypot(b[1].p[0]-x,b[1].p[1]-z));
    if(!ns.length)continue;const id=SE.length;for(const [n] of ns)if(!nodoSem.has(n))nodoSem.set(n,id);
    SE.push({n:g.n,x:ns[0][1].p[0],z:ns[0][1].p[1],ps:gr.filter(p=>p[2]>=0)})}}
log('cruces semaforizados',SE.length,'postes',SE.reduce((s,g)=>s+g.ps.length,0));

// ───────── Cebras: nodos de cruce de OSM y bocas de cruces semaforizados ─────────
const puntoA=(p,d)=>{let r=d;for(let i=1;i<p.length;i++){const L=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(r<=L&&L>0){const t=r/L;return [p[i-1][0]+(p[i][0]-p[i-1][0])*t,p[i-1][1]+(p[i][1]-p[i-1][1])*t,(p[i][0]-p[i-1][0])/L,(p[i][1]-p[i-1][1])/L]}r-=L}return null};
const ceb=(x,z,dx,dz,w,o)=>{if(!CEB.some(c=>Math.hypot(c[0]-x,c[1]-z)<5))CEB.push([x,z,dx,dz,w,o])};let co=0;
for(const e of E)if(e.c<=5&&!e.tierra)e.nodos.forEach((n,i)=>{if(cruce.has(n)){const a=e.p[Math.max(0,i-1)],b=e.p[Math.min(e.p.length-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;ceb(...e.p[i],(b[0]-a[0])/L,(b[1]-a[1])/L,e.w,0);co=CEB.length}});
for(const [n] of nodoSem){const N=nodosE.get(n);for(const e of N.es){if(e.c>4||e.tierra)continue;const q=e.a===n?e.p:e.p.slice().reverse();let ow=0;for(const f of N.es)if(f!==e&&f.c<=5){const d1=puntoA(q,Math.min(2,e.L*.9)),r=f.a===n?f.p:f.p.slice().reverse(),d2=puntoA(r,Math.min(2,f.L*.9));if(d1&&d2&&Math.abs(d1[2]*d2[3]-d1[3]*d2[2])>.5)ow=Math.max(ow,f.w)}
  const s=puntoA(q,ow/2+3.2);if(s&&e.L>ow/2+7&&!enVia(s[0],s[1],-.3,e,4))ceb(s[0],s[1],s[2],s[3],e.w,(e.a===n?1:2))}}
log('cebras OSM',co,'total',CEB.length);

// ───────── PARE: calle menor que llega a una mayor sin semáforo ─────────
const PA=[];for(const [n,N] of nodosE){if(nodoSem.has(n))continue;const v=N.es.filter(e=>e.c<=4);if(v.length<3)continue;const m=Math.min(...v.map(e=>e.c));if(m>3)continue;for(const e of v){if(e.c<=m||e.tierra)continue;if(e.o===1&&e.a===n)continue;const q=e.a===n?e.p:e.p.slice().reverse();const ow=Math.max(...v.filter(f=>f.c===m).map(f=>f.w));const s=puntoA(q,ow/2+1.6);if(s&&e.L>ow/2+8)PA.push([s[0],s[1],-s[2],-s[3],e.w,e.o])}}
log('PARE',PA.length);

// ───────── Lugares y comercios en su fachada ─────────
const catES={restaurant:'r',casual_eatery:'r',fast_food_restaurant:'r',food_service:'r',food_and_drink:'r',coffee_shop:'c',cafe:'c',bakery:'c',bar:'b',dance_club:'b',music_venue:'b',pharmacy_and_drug_store:'f',supermarket:'m',food_and_beverage_store:'m',convenience:'m',fashion_and_apparel_store:'t',hardware_home_and_garden_store:'h',gas_station:'g',fuel:'g',bank_or_credit_union:'$',bank:'$',atm:'$',hospital:'s',clinic:'s',health_care:'s',dental_clinic:'s',school:'e',place_of_learning:'e',college_university:'e',university:'e',preschool:'e',kindergarten:'e',christian_place_of_worship:'i',place_of_worship:'i',hotel:'o',lodging:'o',police:'p',mall:'x',shopping_mall:'x'};
const fuera=/attorney|law_firm|lawyer|erotic|love_hotel|park$|sport_league|b2b|corporate|family_service|home_service|real_estate|historic_site|event_or_party|gender|escort/;
const lug=[];const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');const vis=new Map();
const meteL=(n,cat,x,z,cf)=>{if(!n||n.length<3||n.length>48||!enBox(x,z,30)||fuera.test(cat))return;const k=norm(n);const v=vis.get(k);if(v&&v.some(q=>Math.hypot(q[0]-x,q[1]-z)<120))return;(v||vis.set(k,[]).get(k)).push([x,z]);lug.push({n:n.replace(/\s+/g,' '),c:catES[cat]||'·',x,z,cf})};
for(const e of leer('pois.json').elements){const t=e.tags;const la=e.lat??(e.bounds.minlat+e.bounds.maxlat)/2,lo=e.lon??(e.bounds.minlon+e.bounds.maxlon)/2;meteL(t.name,t.shop||t.amenity||t.tourism||t.office||'',...ll(lo,la),1)}
const nO=lug.length;for(const p of leer('places.json'))if(p.confidence>=.55&&p.operating_status!=='permanently_closed'&&p.nombre&&p.bcat!=='park')meteL(p.nombre,p.bcat||p.cat||'',...ll(p.lon,p.lat),p.confidence);
let conF=0;const ocup=new Map();for(const l of lug.sort((a,b)=>b.cf-a.cf)){let m=32,s=null;for(const b of rejE.busca(l.x-32,l.z-32,l.x+32,l.z+32)){if(!b.fr||!b.conv)continue;const n=b.p.length;for(let i=0;i<n&&i<16;i++){if(!(b.fr>>i&1))continue;const a=b.p[i],c=b.p[(i+1)%n],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<2.4)continue;const d=distSeg(l.x,l.z,a,c)[0];const k=b.p[i].join();const oc=ocup.get(k)||0;const cap=Math.max(1,Math.floor(L/6));if(oc>=cap)continue;const v=d+oc*4;if(v<m){m=v;s={b,a,c,L,k,oc,cap}}}}
  if(s){ocup.set(s.k,s.oc+1);const t=(s.oc+.5)/s.cap;l.fx=s.a[0]+(s.c[0]-s.a[0])*t;l.fz=s.a[1]+(s.c[1]-s.a[1])*t;l.nx=(s.c[1]-s.a[1])/s.L;l.nz=-(s.c[0]-s.a[0])/s.L;l.w=Math.min(s.L/s.cap-.4,6);conF++;if(!s.b.u||s.b.u===2)s.b.u='eis'.includes(l.c)?({e:3,i:4,s:5})[l.c]:1}}
log('lugares',lug.length,'de OSM',nO,'con fachada',conF);

// ───────── Árboles ─────────
const AR=[];const ra=new Rejilla(8);const arbol=(x,z,t,s,m=3)=>{if(!enBox(x,z,10))return;for(const a of ra.busca(x-m,z-m,x+m,z+m))if(Math.hypot(a[0]-x,a[1]-z)<m)return;if(enVia(x,z,.7,null,6)||enEdif(x,z,.8))return;const a=[x,z,t,s];AR.push(a);ra.mete(x,z,x,z,a)};
for(const e of leer('extra.json').elements)if(e.type==='node'&&e.tags?.natural==='tree')arbol(...ll(e.lon,e.lat),/palm|roystonea/i.test(JSON.stringify(e.tags))?1:0,1);
const osmA=AR.length;for(const z of Z){const den={parque:55,bosque:38,pasto:220,cementerio:160,plaza:120}[z.k];if(!den)continue;const n=Math.min(2500,z.A/den);for(let i=0;i<n;i++){const x=z.bb[0]+rnd()*(z.bb[2]-z.bb[0]),y=z.bb[1]+rnd()*(z.bb[3]-z.bb[1]);if(dentro(z.p,x,y)&&!enZona(x,y,['agua','piscina','futbol','cancha','parqueadero']))arbol(x,y,rnd()<(z.k==='bosque'?.08:.22)?1:rnd()<.12?2:0,.75+rnd()*.6,z.k==='bosque'?4.5:5.5)}}
// Bosques y guaduales que cartografió el IGAC (1:10.000)
for(const f of leer('carto20.json').features){const p=simplificaAnillo(f.geometry.rings[0].map(q=>en(...q)),2);let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(const q of p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}x0=Math.max(x0,BOX.x0);x1=Math.min(x1,BOX.x1);z0=Math.max(z0,BOX.z0);z1=Math.min(z1,BOX.z1);if(x1<=x0||z1<=z0)continue;const n=Math.min(4000,(x1-x0)*(z1-z0)/75);for(let i=0;i<n;i++){const x=x0+rnd()*(x1-x0),y=z0+rnd()*(z1-z0);if(dentro(p,x,y))arbol(x,y,rnd()<.06?1:0,.8+rnd()*.5,6)}}
const parA=AR.length;for(const a of AC){if(a.w<1.5)continue;for(const [x,z,dx,dz] of muestras(a.p,17))if(rnd()<.3)arbol(x+dz*a.w*.22*a.s*-1,z-dx*a.w*.22*a.s*-1,rnd()<.15?1:0,.45+rnd()*.35,7)}
log('árboles OSM',osmA,'parques/bosques',parA-osmA,'de acera',AR.length-parA);

// ───────── Postes de luz con cable ─────────
const PO=[];for(const e of E){if(e.c>4||e.L<14||e.tierra&&e.L<40)continue;const lado=(e.p[0][0]*7+e.p[0][1]*3|0)&1?1:-1;let prev=-1;const paso=30,k=Math.max(1,Math.round((e.L-8)/paso));for(let i=0;i<k;i++){const s=puntoA(e.p,4+(i+.5)*(e.L-8)/k);if(!s)continue;const o=e.w/2+.45,x=s[0]-s[3]*o*lado,z=s[1]+s[2]*o*lado;if(enVia(x,z,.15,e,5)||enEdif(x,z)){prev=-1;continue}PO.push([x,z,Math.atan2(s[3]*lado,-s[2]*lado),prev,e.c<=3?1:0]);prev=PO.length-1}}
log('postes',PO.length);

// ───────── Máscara de suelo (10 m): 0 urbano 1 caña 2 pasto 3 bosque ─────────
const M=10,mx=Math.round((BOX.x1-BOX.x0)/M),mz=Math.round((BOX.z1-BOX.z0)/M),mk=new Uint8Array(mx*mz).fill(1);
const pinta=(x,z,r,v)=>{for(let j=Math.max(0,Math.floor((z-r-BOX.z0)/M));j<=Math.min(mz-1,(z+r-BOX.z0)/M);j++)for(let i=Math.max(0,Math.floor((x-r-BOX.x0)/M));i<=Math.min(mx-1,(x+r-BOX.x0)/M);i++)mk[j*mx+i]=v};
for(const b of edif)pinta(b.cx,b.cz,b.A>1500?45:22,0);for(const e of E)if(e.c<=6)for(const [x,z] of muestras(e.p,10))pinta(x,z,e.c<=3||e.c>=5?14:22,0);
for(const z of Z)if(z.k!=='agua'&&z.k!=='piscina')for(let y=z.bb[1];y<z.bb[3];y+=M)for(let x=z.bb[0];x<z.bb[2];x+=M)if(dentro(z.p,x,y)&&mk[Math.floor((y-BOX.z0)/M)*mx+Math.floor((x-BOX.x0)/M)]===1)mk[Math.floor((y-BOX.z0)/M)*mx+Math.floor((x-BOX.x0)/M)]=2;
for(const a of AR){const i=Math.floor((a[1]-BOX.z0)/M)*mx+Math.floor((a[0]-BOX.x0)/M);if(mk[i]===1)mk[i]=3}
{let c=0;for(const v of mk)if(v===1)c++;log('suelo: caña',(100*c/mk.length).toFixed(0)+'%')}

// ───────── Escritura ─────────
const plano=p=>p.flatMap(q=>[D(q[0]),D(q[1])]);
{ // edificios.bin: [cx i16,cz i16 (celda), n u16] + registros
  const C=250,cel=new Map();for(const b of edif){const i=Math.floor(b.cx/C),j=Math.floor(b.cz/C),k=i+','+j;if(!cel.has(k))cel.set(k,[]);cel.get(k).push(b)}
  let tam=4;for(const v of cel.values()){tam+=6;for(const b of v)tam+=6+b.p.length*4}const buf=Buffer.alloc(tam);let o=0;buf.writeUInt32LE(cel.size,o);o+=4;
  for(const [k,v] of cel){const [i,j]=k.split(',').map(Number);buf.writeInt16LE(i,o);buf.writeInt16LE(j,o+2);buf.writeUInt16LE(v.length,o+4);o+=6;for(const b of v){buf[o]=b.p.length;buf[o+1]=b.f;buf[o+2]=b.u|(b.conv?0:128);buf[o+3]=0;buf.writeUInt16LE(b.fr,o+4);o+=6;for(const q of b.p){buf.writeInt16LE(Math.max(-32768,Math.min(32767,Math.round((q[0]-i*C)*20))),o);buf.writeInt16LE(Math.max(-32768,Math.min(32767,Math.round((q[1]-j*C)*20))),o+2);o+=4}}}
  gz(OUT+'/edificios.bin.gz',buf);log('celdas',cel.size)}
{const b=Buffer.alloc(nx*nz*2);for(let i=0;i<H.length;i++)b.writeUInt16LE(Math.round((H[i]-900)*100),i*2);gz(OUT+'/relieve.bin.gz',b);gz(OUT+'/suelo.bin.gz',Buffer.from(mk))}
const nid=new Map();const NP=[],NS=[];const idn=n=>{if(!nid.has(n)){nid.set(n,NS.length);const q=nodosE.get(n).p;NP.push(D(q[0]),D(q[1]));NS.push(nodoSem.has(n)?nodoSem.get(n):-1)}return nid.get(n)};
gz(OUT+'/calles.json.gz',Buffer.from(JSON.stringify({box:BOX,g:G,nx,nz,m:M,mx,mz,nombres,
  tramos:E.map(e=>[idn(e.a),idn(e.b),e.c,e.n,e.o,D(e.w),(e.tierra?1:0)|(e.puente?2:0)|(e.cruz?4:0),plano(simplifica(e.p,.15))]),nodos:NP,nodoSem:NS,
  aceras:AC.map(a=>[D(a.w)*a.s,plano(a.p)]),cebras:CEB.map(c=>[D(c[0]),D(c[1]),Math.round(c[2]*100),Math.round(c[3]*100),D(c[4]),c[5]]),pares:PA.map(c=>[D(c[0]),D(c[1]),Math.round(c[2]*100),Math.round(c[3]*100),D(c[4]),c[5]]),
  semaforos:SE.map(s=>[s.n,D(s.x),D(s.z),s.ps.flatMap(p=>[D(p[0]),D(p[1]),p[2]])])})));
const barr=leer('areas.json').elements.filter(e=>e.tags.name&&(e.tags.place&&e.tags.place!=='square'||e.tags.landuse==='residential')).map(e=>{const la=e.lat??(e.bounds.minlat+e.bounds.maxlat)/2,lo=e.lon??(e.bounds.minlon+e.bounds.maxlon)/2;return [e.tags.name,...ll(lo,la).map(D)]}).filter(b=>enBox(b[1]/10,b[2]/10));
gz(OUT+'/lugares.json.gz',Buffer.from(JSON.stringify({zonas:Z.map(z=>[z.k,z.n,plano(z.p),z.dep]),barrios:barr,
  lugares:lug.map(l=>l.fx!==undefined?[l.n,l.c,D(l.fx),D(l.fz),Math.round(l.nx*100),Math.round(l.nz*100),D(l.w)]:[l.n,l.c,D(l.x),D(l.z)]),
  arboles:AR.flatMap(a=>[D(a[0]),D(a[1]),a[2],Math.round(a[3]*20)]),postes:PO.flatMap(p=>[D(p[0]),D(p[1]),Math.round(p[2]*100),p[3],p[4]])})));
log('listo');
