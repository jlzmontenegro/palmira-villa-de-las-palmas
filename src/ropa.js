// Apariencia del jugador: peluquería, ropa, zapatos, sombreros y gafas. Todo queda guardado en la partida.
import {pesos} from './hud.js';
import {TEX} from './gente.js';
const N=[.022,.023,.026];
export const CAT={
  cam:[{n:'Hawaiana azul',p:0,c1:[.012,.085,.17],c4:[.06,.30,.16],pat:7},{n:'Hawaiana negra',p:38000,c1:[.016,.017,.020],c4:[.05,.24,.12],pat:7},{n:'Hawaiana blanca',p:42000,c1:[.70,.67,.58],c4:[.05,.27,.22],pat:7},{n:'Camiseta negra',p:18000,c1:N,pat:0},{n:'Camiseta blanca',p:18000,c1:[.72,.71,.68],pat:0},{n:'Camiseta amarilla',p:18000,c1:[.80,.50,.015],pat:0},{n:'Camiseta rayada',p:26000,c1:[.62,.05,.05],pat:1},{n:'Estampada',p:30000,c1:[.10,.30,.34],pat:3},{n:'Camisa a cuadros',p:45000,c1:[.36,.07,.05],pat:2},{n:'Polo verde caña',p:52000,c1:[.07,.27,.10],pat:6},{n:'Guayabera',p:90000,c1:[.78,.76,.69],pat:6},{n:'Camisa de salsero',p:140000,c1:[.45,.02,.16],pat:6}],
  pan:[{n:'Mochos de jean',p:0,c2:[.044,.062,.108],c4:[.13,.165,.225]},{n:'Mochos negros',p:28000,c2:[.028,.029,.033],c4:[.055,.056,.06]},{n:'Mochos caqui',p:32000,c2:[.30,.24,.15],c4:[.40,.33,.22]},{n:'Jean azul',p:35000,l:1,c2:[.044,.062,.108]},{n:'Jean claro',l:1,p:35000,c2:[.17,.23,.33]},{n:'Pantalón negro',l:1,p:40000,c2:[.025,.026,.03]},{n:'Dril caqui',l:1,p:48000,c2:[.30,.24,.15]},{n:'Lino blanco',l:1,p:95000,c2:[.60,.59,.54]}],
  som:[{n:'Sin nada en la cabeza',p:0,k:''},{n:'Gorra negra',p:25000,k:'gorra'},{n:'Sombrero vueltiao',p:120000,k:'vueltiao'}],
  gaf:[{n:'Sin gafas',p:0,k:''},{n:'Gafas oscuras',p:35000,k:'gafas'}],
  zap:[{n:'Zapatillas blancas',p:0,zap:.05},{n:'Tenis de color',p:60000,zap:.4},{n:'Botas de trabajo',p:85000,zap:.62},{n:'Zapatos de baile',p:130000,zap:.9}]};
const TIT={cam:'Camisa',pan:'Pantalón',som:'Cabeza',gaf:'Gafas',zap:'Zapatos'};
const CORTE=[['Corte siete',18000,6],['Corte urbano',16000,5],['Corte clásico',10000,0],['Rapado',8000,1],['Degradado',14000,4],['Cresta',18000,3],['Afro',22000,2]],TINTE=[['Pelo negro natural',12000,null],['Tinte rubio',28000,[.52,.33,.10]],['Tinte rojo',28000,[.42,.035,.02]],['Tinte azul',32000,[.03,.12,.50]]];
export class Rop{
  constructor(g){this.g=g;const p=g.vida.pro;this.l=p.look=Object.assign({cam:0,pan:0,som:0,gaf:0,zap:0,corte:6,tin:null,barba:1},p.look);this.l.mio=this.l.mio||{};/* los cortes que se pidieron cuando la peluquería aún no los mostraba volvían de golpe: todos arrancan otra vez con el siete */if(!this.l.siete){this.l.siete=1;this.l.corte=6}this.aplica()}
  aplica(){const l=this.l,H=this.g.her,r=H.ropa,c=CAT.cam[l.cam];r.c1=c.c1;r.pat=c.pat;{const q=CAT.pan[l.pan]||CAT.pan[0];r.c2=q.c2;if(q.c4)r.c4=q.c4;H.largo(q.l)}if(c.c4)r.c4=c.c4;r.zap=CAT.zap[l.zap].zap;r.corte=l.som&&(l.corte===2||l.corte===3||l.corte>=5)?0:l.corte;r.co=l.corte;r.tin=l.tin;r.barba=l.barba;r.tat=1;TEX.dq=[l.dis||1,l.tb??7];TEX.dis?.();H.som=CAT.som[l.som].k;H.gaf=CAT.gaf[l.gaf].k}
  tiene(k,i){return i===0||!!this.l.mio[k+i]}
  // Tienda: se compra y queda puesto
  tienda(t){const g=this.g,J=g.J,ks=t==='z'?['zap']:['cam','pan','som','gaf'],L=[];for(const k of ks)CAT[k].forEach((q,i)=>{if(i===0&&t!=='z')return;const m=this.tiene(k,i),pu=this.l[k]===i;L.push({n:q.n,d:TIT[k],p:m?0:q.p,ya:pu?'Puesto':m?'Es tuyo':'',no:pu||!m&&J.dinero<q.p,k,i})});
    g.abreTienda({n:t==='z'?'Calzado':'Ropa',t:'Tienes '+pesos(J.dinero)+'. Lo que compras queda puesto y se guarda en tu armario.',l:L,elige:i=>{const q=L[i];if(!q||q.no)return;if(q.p){J.dinero-=q.p;g.son.moneda()}this.l.mio[q.k+q.i]=1;this.l[q.k]=q.i;this.aplica();g.guarda();this.tienda(t)}})}
  armario(){const g=this.g,L=[];for(const k in CAT)CAT[k].forEach((q,i)=>{if(this.tiene(k,i))L.push({n:q.n,d:TIT[k],p:0,ya:this.l[k]===i?'Puesto':'Ponerse',no:this.l[k]===i,k,i})});g.abreTienda({n:'Armario',t:'Lo que has comprado.',l:L,elige:i=>{const q=L[i];if(!q||q.no)return;this.l[q.k]=q.i;this.aplica();g.guarda();this.armario()}})}
  pelu(){const g=this.g,J=g.J,l=this.l,L=[];const pon=(n,d,p,pu,f)=>L.push({n,d,p,ya:pu?'Ya lo tienes':'',no:pu||J.dinero<p,f});for(const [n,p,c] of CORTE)pon(n,'Corte',p,l.corte===c,()=>{l.corte=c});for(const [n,p,c] of TINTE)pon(n,'Color',p,String(l.tin)===String(c),()=>{l.tin=c});pon(l.barba?'Afeitarse':'Dejarse la barba','Barba',6000,false,()=>{l.barba=l.barba?0:1});
    g.abreTienda({n:'Peluquería',t:'«¿Cómo lo va a querer, parcero?» Tienes '+pesos(J.dinero)+'.',l:L,elige:i=>{const q=L[i];if(!q||q.no)return;J.dinero-=q.p;q.f();this.aplica();g.son.tijeras?.();g.son.moneda();g.guarda();this.pelu()}})}
}
