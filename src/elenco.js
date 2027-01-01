// Las personas con modelo propio. c1, c2, c3: color medio de camisa, pantalón y piel, para que de lejos
// la versión liviana (malla) lleve la misma ropa. med: claridad media de la camisa; cin: altura de la cintura en metros.
// cu: cuerpo de manga corta cuya ropa (color, estampado, mochos o pantalón, tatuajes) se pinta distinta en cada persona.
export const ELENCO=[
  {archivo:'Male_Adult_01',malla:'joven',sexo:'m',tp:['joven','estud','vecino','gorra'],alto:1.76,c1:[.36,.33,.29],c2:[.31,.23,.12],c3:[.30,.145,.092],clara:1,pelo:.15,corte:-1,med:.33,cin:.98,mo:1},
  {archivo:'Male_Adult_04',malla:'joven',sexo:'m',tp:['joven','estud','gorra','vecino'],alto:1.77,c3:[.155,.072,.042],pelo:.1,corte:-1,cu:1,osc:1},
  {archivo:'Male_Adult_08',malla:'joven',sexo:'m',tp:['vecino','joven','estud','gorra'],alto:1.76,c3:[.32,.145,.088],clara:1,pelo:.1,corte:4,cu:1},
  {archivo:'Male_Adult_12',malla:'vecino',sexo:'m',tp:['joven','gorra','estud','vecino','senor'],alto:1.75,c3:[.105,.045,.027],pelo:.05,corte:5,cu:1,osc:2},
  {archivo:'Male_Adult_14',malla:'vecino',sexo:'m',tp:['senor','vecino'],alto:1.72,c3:[.34,.155,.10],clara:1,pelo:.8,corte:-1,cu:1},
  {archivo:'Female_Adult_03',malla:'mujer',sexo:'f',tp:['mujer','flaca','chica'],alto:1.68,c1:[.19,.030,.17],c2:[.018,.018,.020],c3:[.24,.115,.075],pelo:.05,corte:-2,med:.07,cin:.84},
  {archivo:'Female_Adult_08',malla:'mujer',sexo:'f',tp:['mujer','flaca','chica'],alto:1.68,c1:[.19,.030,.17],c2:[.018,.018,.020],c3:[.30,.15,.10],clara:1,pelo:.1,corte:-2,med:.07,cin:.84},
  {archivo:'Female_Adult_12',malla:'chica',sexo:'f',tp:['chica','flaca','mujer'],alto:1.67,c1:[.19,.030,.17],c2:[.018,.018,.020],c3:[.27,.13,.085],clara:1,pelo:.12,corte:-2,med:.07,cin:.84},
  // Solo para la abuela Rosa: nadie más sale con su cara, y su vestido no se tiñe
  {archivo:'Abuela',malla:'senora',sexo:'f',tp:[],alto:1.50,c1:[.115,.165,.27],c2:[.115,.165,.27],c3:[.33,.165,.10],pelo:.97,corte:-2,med:.2,cin:0,propia:1}];
const CAM=[null,[.50,.49,.46],[.62,.52,.40],[.030,.031,.035],[.21,.030,.034],[.038,.075,.18],[.060,.13,.085],[.20,.22,.12],[.40,.16,.18],[.16,.24,.33],[.08,.19,.20],[.45,.28,.07],[.34,.10,.055]];
// Pantalones y faldas de mujer: licra, jean, caqui y tonos vivos
const PANM=[[.022,.022,.025],[.055,.085,.16],[.10,.15,.24],[.26,.21,.14],[.10,.028,.075],[.30,.29,.27]];
const {random}=Math,el=a=>a[random()*a.length|0];
// Tono de piel de la gente: de cada diez, cinco trigueños (0), tres blancos o bronceados (1), un negro (2) y un indígena (3)
let bolsa=[];
export function etnia(){if(!bolsa.length){bolsa=[0,0,0,0,0,1,1,1,2,3];for(let i=9;i;i--){const j=random()*(i+1)|0;[bolsa[i],bolsa[j]]=[bolsa[j],bolsa[i]]}}return bolsa.pop()}
const TEZ=[[[.265,.128,.080],[.245,.115,.070],[.285,.140,.089]],[[.37,.190,.130],[.34,.168,.110],[.40,.215,.152]],[[.105,.047,.029],[.082,.036,.023],[.130,.060,.037]],[[.215,.093,.052],[.235,.104,.060]]];
// Hace calor: en Palmira casi todo el mundo anda de manga corta, y buena parte de mochos o short
const MOCHO={joven:.62,gorra:.68,estud:.35,vecino:.38,senor:.10,mujer:.28,flaca:.50,chica:.62};
// Viste a la persona con uno de los modelos de su tipo; ropa y tono de piel cambian para que no salgan clones
let ul=-1;
export function reparte(o){const et=o.et??etnia(),mo=random()<(MOCHO[o.tp]||0)?1:0,L=[];ELENCO.forEach((d,i)=>{if(d.tp.includes(o.tp)&&(d.osc===2?et===2:!(d.osc&&et===1)))L.push(i)});if(L.length>1&&L.includes(ul))L.splice(L.indexOf(ul),1);if(!L.length){o.mo=o.tp==='senora'?0:mo;return o}const i=ul=el(L),d=ELENCO[i],tz=el(TEZ[et]),lu=.95+random()*.1,pie=tz.map((v,k)=>v*lu/d.c3[k]);
  o.mod=i;o.pie_=pie;o.c3=d.c3.map((v,k)=>v*pie[k]);o.pelo=d.pelo;o.corte=d.corte;o.mo=d.mo??mo;o.barba=false;
  if(d.cu){if(o.pat>3.5&&o.pat<5.5)o.pat=0;if(o.pat===7&&!o.c4)o.pat=0;o.tin=undefined}
  else if(d.sexo==='f'){o.cam_=el(CAM);o.c1=(o.cam_||d.c1).slice();o.pan_=el(PANM);o.c2=o.pan_;o.pat=0;o.tat=0}
  else{o.cam_=el(CAM);o.c1=(o.cam_||d.c1).slice();o.c2=d.c2;o.tin=undefined;o.pat=0;o.tat=0}
  o.tp=d.malla;o.mc=o.c1;return o}
// Cara y cuerpo para la gente de uniforme: uno de los modelos de manga corta, según el tono de piel; el 1 no, que el pelo no le cabe en la gorra
export function oficial(){const et=etnia(),L=[];ELENCO.forEach((d,i)=>{if(d.cu&&i!==1&&(d.osc===2?et===2:!(d.osc&&et===1)))L.push(i)});const i=el(L),d=ELENCO[i],tz=el(TEZ[et]),pie=tz.map((v,k)=>v/d.c3[k]);return {et,mod:i,pie_:pie,c3:d.c3.map((v,k)=>v*pie[k]),pelo:d.pelo,corte:d.corte}}
// Un personaje fijo de la historia: siempre la misma cara, el mismo tono y la misma ropa
export function fijo(mod,o){const d=ELENCO[mod],pie=o.pie||[1,1,1];return {c1:d.c1,c2:d.c2,...o,mod,fij:1,tp:d.malla,pie_:pie,c3:d.c3.map((v,k)=>v*pie[k]),cam_:d.cu||d.propia?undefined:o.c1,pan_:d.sexo==='f'&&!d.propia?o.c2:undefined,mo:o.mo||0,pelo:o.pelo??d.pelo,corte:d.corte,barba:false,tat:o.tat||0}}
