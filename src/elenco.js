// Las ocho personas con modelo propio. c1, c2, c3: color medio de camisa, pantalón y piel, para que de lejos
// la versión liviana (malla) lleve la misma ropa. med: claridad media de la camisa; cin: altura de la cintura en metros;
// tope: claridad desde la que una prenda conserva su color (la camiseta bajo la chaqueta).
export const ELENCO=[
  {archivo:'Male_Adult_01',malla:'joven',sexo:'m',tp:['joven','estud','vecino'],alto:1.76,c1:[.36,.33,.29],c2:[.31,.23,.12],c3:[.30,.145,.092],clara:1,pelo:.15,corte:-1,med:.33,cin:.98},
  {archivo:'Male_Adult_04',malla:'vecino',sexo:'m',tp:['joven','estud','gorra'],alto:1.77,c1:[.045,.052,.048],c2:[.050,.038,.024],c3:[.155,.072,.042],pelo:.1,corte:-1,med:.05,cin:.98},
  {archivo:'Male_Adult_08',malla:'vecino',sexo:'m',tp:['vecino','senor','joven'],alto:1.76,c1:[.24,.36,.50],c2:[.019,.022,.030],c3:[.32,.145,.088],clara:1,pelo:.1,corte:4,med:.34,cin:.885},
  {archivo:'Male_Adult_12',malla:'vecino',sexo:'m',tp:['joven','gorra','estud','vecino'],alto:1.75,c1:[.050,.068,.092],c2:[.17,.20,.22],c3:[.105,.045,.027],pelo:.05,corte:5,med:.09,cin:.98,tope:.30},
  {archivo:'Male_Adult_14',malla:'senor',sexo:'m',tp:['senor','vecino'],alto:1.72,c1:[.135,.140,.112],c2:[.32,.24,.135],c3:[.34,.155,.10],clara:1,pelo:.8,corte:-1,med:.13,cin:.98},
  {archivo:'Female_Adult_03',malla:'mujer',sexo:'f',tp:['mujer','flaca','chica'],alto:1.68,c1:[.19,.030,.17],c2:[.018,.018,.020],c3:[.24,.115,.075],pelo:.05,corte:-2,med:.07,cin:.84},
  {archivo:'Female_Adult_08',malla:'mujer',sexo:'f',tp:['mujer','flaca','chica'],alto:1.68,c1:[.21,.21,.205],c2:[.042,.066,.095],c3:[.30,.15,.10],clara:1,pelo:.1,corte:-2,med:.20,cin:.98},
  {archivo:'Female_Adult_12',malla:'chica',sexo:'f',tp:['chica','flaca','mujer'],alto:1.67,c1:[.022,.022,.024],c2:[.030,.030,.032],c3:[.30,.15,.10],clara:1,pelo:.12,corte:-2,med:.03,cin:.98}];
const CAM=[null,null,null,[.50,.49,.46],[.030,.031,.035],[.21,.030,.034],[.038,.075,.18],[.060,.13,.085],[.20,.22,.12],[.29,.13,.16],[.16,.24,.33],[.08,.19,.20],[.18,.19,.20],[.24,.065,.050]];
const TONO=[[1,1,1],[.80,.74,.70],[.64,.55,.50],[.50,.41,.37],[.36,.28,.25]];
const {random}=Math,el=a=>a[random()*a.length|0];
// Viste a la persona con uno de los modelos de su tipo; camisa y tono de piel cambian para que no salgan clones
let ul=-1;
export function reparte(o){const L=[];ELENCO.forEach((d,i)=>{if(d.tp.includes(o.tp)&&i!==ul)L.push(i)});if(!L.length)return o;const i=ul=el(L),d=ELENCO[i],cam=el(CAM),pie=d.clara?el(TONO):el(TONO.slice(0,2));
  o.mod=i;o.tp=d.malla;o.cam_=cam;o.pie_=pie;o.mc=o.c1=(cam||d.c1).slice();o.c2=d.c2;o.c3=d.c3.map((v,k)=>v*pie[k]);o.pelo=d.pelo;o.corte=d.corte;o.tin=undefined;o.pat=0;o.barba=i===1||i===3;o.tat=0;return o}
