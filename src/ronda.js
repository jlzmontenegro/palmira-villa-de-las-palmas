// Policías a pie, patrullas de ronda y denuncias por robo de vehículos
import {INT,calleEn} from './datos.js';
import {TIPOS} from './vehiculos.js';
import {ropaPoli,PRENDAS} from './gente.js';
const {hypot,random:az}=Math;
export class Ronda{
  constructor(g){this.g=g;this.t=0;this.den=null}
  // ¿Algún uniformado alcanza a ver?
  ve(R=55){const g=this.g,J=g.J;return g.sim.P.some(p=>(p.pol||p.bando==='poli')&&!p.muerto&&p.est!==2&&hypot(p.x-J.x,p.z-J.z)<R)||g.sim.V.some(v=>(v.tipo==='policia'||v.tipo==='polimoto')&&v!==J.veh&&!v.roto&&v.est!=='libre'&&hypot(v.x-J.x,v.z-J.z)<R*1.3)||!!g.ret.r?.gu.some(p=>!p.civ&&!p.caido&&hypot(p.x-J.x,p.z-J.z)<R)}
  robo(v,con){const g=this.g,J=g.J,t=TIPOS[v.tipo];if((v.tipo==='policia'||v.tipo==='polimoto')&&con)return g.delito(2);if(t.bici)return con&&g.delito(.4);if(g.mis.act||g.bar.gue)return con&&g.delito(.6);if(J.est)return g.delito(.4);
    if(this.ve()){g.delito(1.25);g.hud.dice('Policía','¡Alto ahí! ¡Ese vehículo no es suyo!',4)}else this.den={v,t:con?4+az()*4:11+az()*10}}
  paso(dt){const g=this.g,s=g.sim,J=g.J;if(INT.d)return;
    if(this.den&&(this.den.t-=dt)<0){const v=this.den.v;this.den=null;if(!J.est&&!g.mis.act&&J.vivo&&(J.veh===v||hypot(v.x-J.x,v.z-J.z)<45)){g.delito(1.25);J.ux=J.x;J.uz=J.z;const t=TIPOS[v.tipo];g.hud.dice('Central',`Robo de ${t.moto?'moto':'carro'} reportado: ${t.n}. Unidades cercanas, procedan.`,5)}}
    if((this.t-=dt)>0)return;this.t=.6;if(s.nP<2&&s.nT<1)return;
    const pie=s.P.filter(p=>p.pol&&!p.muerto),pat=s.V.filter(v=>(v.tipo==='policia'||v.tipo==='polimoto')&&v.est==='trafico');
    if(J.est>0&&!J.huye){const n=s.P.filter(p=>p.bando==='poli'&&!p.muerto).length;for(const p of pie)if(n<5&&p.est<2&&hypot(p.x-J.x,p.z-J.z)<48){s.P=s.P.filter(q=>q!==p);const r={};for(const k of PRENDAS)r[k]=p[k];const q=g.com.crea(p.x,p.z,{bando:'poli',arm:J.est>=4?'fusil':'pistola',sal:80,al:1,...r,tat:0,barba:false});q.h=p.h}
      for(const v of pat)if(hypot(v.x-J.x,v.z-J.z)<150){v.est='policia';v.tr=0;v.at=0;v.fijo=0}return}
    if(J.est||g.mis.act?.libre)return;
    if(pie.length<4&&s.nP>=2){const n=s.P.length;s.brotaP(J.x,J.z,false);if(s.P.length>n){const p=s.P.at(-1);Object.assign(p,ropaPoli(),{pol:1,pq:0,v:.95});if(az()<.6&&p.s>2){const q={...p,...ropaPoli(),pol:1,pq:0,s:p.s-1.1,des:p.des*.4,id:az(),f:az(),v:.95};p.v=q.v;s.P.push(q)}}}
    if(pat.length<2)s.brota(J.x,J.z,false,pat[0]?.tipo==='policia'||!pat[0]&&az()<.5?'polimoto':'policia')}
}
