// Iconos del mapa: dibujos propios en una cuadrícula de 24 × 24. Cada trazo se rellena por separado con la regla par-impar.
const R={
  casa:['Casas',['M12 2.6L1.8 11.6H4.8V21H10V15H14V21H19.2V11.6H22.2Z']],
  negocio:['Negocios en venta',['M3 3.5H21L22.6 9.2Q22.4 12 19.9 12Q18.2 12 17.2 10.5Q16.2 12 14.6 12Q13 12 12 10.5Q11 12 9.4 12Q7.8 12 6.8 10.5Q5.8 12 4.1 12Q1.6 12 1.4 9.2Z','M4 13.6H20V21H14.6V16H9.4V21H4Z']],
  arma:['Armas',['M1.5 6H22V10.6H13.6L12.6 14.2H9.4L8.2 20.4H3.2L4.8 11.4L1.5 10.6Z']],
  taller:['Talleres',['M14.6 2.2A5.9 5.9 0 0 0 9 10.2L2.4 16.8A3.3 3.3 0 0 0 7.1 21.5L13.7 14.9A5.9 5.9 0 0 0 21.6 9.2L17.6 10.6L13.3 6.3Z']],
  salud:['Droguerías',['M9 2.5H15V9H21.5V15H15V21.5H9V15H2.5V9H9Z']],
  hospital:['Hospital y puestos de salud',['M1.5 5H4.3V12.5H22.5V20H19.8V16.6H4.3V20H1.5Z','M8 11.6A2.5 2.5 0 1 1 8.02 11.6Z','M11.6 7H18.4Q22.5 7.2 22.5 11.4H11.6Z']],
  iglesia:['Iglesia',['M11 .8H13V2.8H15V4.8H13V7L18 11V21.5H13.6V17.4A1.6 1.6 0 0 0 10.4 17.4V21.5H6V11L11 7V4.8H9V2.8H11Z','M2 14L4.8 12.4V21.5H2Z','M19.2 12.4L22 14V21.5H19.2Z']],
  gobierno:['Instituciones públicas',['M12 1.8L22.4 7.8V10H1.6V7.8Z','M4 11.4H7V18H4Z','M10.5 11.4H13.5V18H10.5Z','M17 11.4H20V18H17Z','M1.8 19.4H22.2V22H1.8Z']],
  teatro:['Teatro',['M3.6 3.4Q12 6.8 20.4 3.4V11Q20.4 19.4 12 22Q3.6 19.4 3.6 11ZM7 9H10.6V11.2H7ZM13.4 9H17V11.2H13.4ZM7.4 13.8Q12 16 16.6 13.8Q15.4 18.4 12 18.4Q8.6 18.4 7.4 13.8Z']],
  estadio:['Estadio y canchas',['M12 1.8A10.2 10.2 0 1 0 12.01 1.8ZM12 7.2L16.4 10.4L14.7 15.6H9.3L7.6 10.4ZM11.2 3.4H12.8V6H11.2ZM18 9.6L20.6 8.8V10.6L18.4 11.2ZM6 9.6L3.4 8.8V10.6L5.6 11.2ZM15.4 17L17 19L15.6 19.9L14.2 17.8ZM8.6 17L7 19L8.4 19.9L9.8 17.8Z']],
  banco:['Bancos y cajeros',['M1.2 5.5H22.8V18.5H1.2ZM12 8.2A3.8 3.8 0 1 0 12.01 8.2ZM3.6 8H6V9.8H3.6ZM18 14.2H20.4V16H18Z']],
  mercado:['Minimarkets',['M1.4 2.8H5.6L6.5 5.8H22.4L19.8 14.6H8.4L4.6 5H1.4Z','M9.6 16.8A2.3 2.3 0 1 0 9.62 16.8Z','M17.8 16.8A2.3 2.3 0 1 0 17.82 16.8Z']],
  pelo:['Barberías y peluquerías',['M6 2.6A3.7 3.7 0 1 0 6.02 2.6ZM6 4.6A1.7 1.7 0 1 1 5.98 4.6Z','M6 14A3.7 3.7 0 1 0 6.02 14ZM6 16A1.7 1.7 0 1 1 5.98 16Z','M8.6 7.2L22.4 16.8L19.6 18.6L7 9.8Z','M8.6 16.8L22.4 7.2L19.6 5.4L7 14.2Z']],
  ropa:['Ropa',['M8 2.6Q12 6.2 16 2.6L22.6 7L19.8 12L17.6 10.8V21.4H6.4V10.8L4.2 12L1.4 7Z']],
  zapato:['Calzado',['M3 6Q6 8.4 8.6 5.6L14.2 11.6Q17 13.8 20.6 14Q22.6 14.8 22.6 17H1.8Q1.6 10.6 3 6Z','M1.8 18.4H22.6V20.6H1.8Z']],
  uni:['Universidades',['M12 2.6L23.4 8.4L12 14.2L.6 8.4Z','M5.2 12.4L12 15.9L18.8 12.4V17.2Q12 22 5.2 17.2Z','M21.2 10.4H22.8V17.6H21.2Z']],
  cole:['Colegios',['M16.6 1.8L22.2 7.4L19.6 10L14 4.4Z','M12.9 5.5L18.5 11.1L8.4 21.2L1.8 22.2L2.8 15.6Z']],
  libro:['Bibliotecas',['M11.1 5.4Q7 2.8 1.6 3.8V19Q7 18 11.1 20.8Z','M12.9 5.4Q17 2.8 22.4 3.8V19Q17 18 12.9 20.8Z']],
  moto:['Venta de motos',['M5.4 11.8A4.5 4.5 0 1 0 5.42 11.8ZM5.4 14.2A2.1 2.1 0 1 1 5.38 14.2Z','M18.6 11.8A4.5 4.5 0 1 0 18.62 11.8ZM18.6 14.2A2.1 2.1 0 1 1 18.58 14.2Z','M3.4 8.6H10L12 10.4H14.8L13.8 6H11.2V4H15.4L17.6 12.4L15.6 13.6L12.4 16.8H10.2Q9.6 11.8 3.4 10.8Z']],
  carro:['Venta de carros',['M5.4 4.4H18.6L20.6 10.6Q22.4 11.4 22.4 13.6V18H20.4V20.6H17.2V18H6.8V20.6H3.6V18H1.6V13.6Q1.6 11.4 3.4 10.6ZM7 6.6L5.8 10.4H18.2L17 6.6ZM4.6 13H8V15.2H4.6ZM16 13H19.4V15.2H16Z']],
  etiqueta:['Todo a 5.000',['M2.4 2.4H12L22.4 12.8L12.8 22.4L2.4 12ZM7 5A2 2 0 1 0 7.02 5Z']],
  patio:['Patios de tránsito',['M5.6 2.4H13.4A6.4 6.4 0 0 1 13.4 15.2H9.8V21.6H5.6ZM9.8 6.4V11.2H13.2A2.4 2.4 0 0 0 13.2 6.4Z']],
  disco:['Discotecas',['M8.6 4.4L21 1.8V15.4A3.4 3.4 0 1 1 18.6 12.2V7L11 8.6V18.4A3.4 3.4 0 1 1 8.6 15.2Z']],
  bar:['Bares',['M2 2.6H22L13.4 12.2V19.2H17.6V21.6H6.4V19.2H10.6V12.2ZM7 4.8L8.9 7H15.1L17 4.8Z']],
  comida:['Comidas rápidas',['M2.6 10Q2.8 3.4 12 3.4Q21.2 3.4 21.4 10Z','M1.8 11.6H22.2V14.2H1.8Z','M2.6 15.8H21.4V17Q21.4 20.8 17.8 20.8H6.2Q2.6 20.8 2.6 17Z']],
  vaso:['Cholados y lulada',['M5.8 8H18.2L16.6 22H7.4Z','M4.6 4.6H12.2L14.4 .8L16.2 1.8L14.6 4.6H19.4V6.6H4.6Z']],
  spa:['Spa',['M12 2.4Q16.8 8 12 20.4Q7.2 8 12 2.4Z','M1.6 10Q8 10 10.6 20.6Q2.6 19.4 1.6 10Z','M22.4 10Q16 10 13.4 20.6Q21.4 19.4 22.4 10Z']],
  tatu:['Tatuajes',['M12 2.4H20V9.4H16.6V12.4H12Z','M10.6 9.8L14.4 13.6L8 19L1.4 22.6L5 16.2Z','M21 3.6H23V8.2H21Z']],
  diente:['Odontología',['M7 2.4Q10 2.4 12 4Q14 2.4 17 2.4Q22 3 21.4 9Q20.8 13 18.8 15.2Q18.2 22 16 22Q14.4 22 13.9 17.2Q13.4 14.6 12 14.6Q10.6 14.6 10.1 17.2Q9.6 22 8 22Q5.8 22 5.2 15.2Q3.2 13 2.6 9Q2 3 7 2.4Z']],
  ojo:['Oftalmología',['M.8 12Q6 4.4 12 4.4Q18 4.4 23.2 12Q18 19.6 12 19.6Q6 19.6 .8 12ZM12 7A5 5 0 1 0 12.01 7Z','M12 9.6A2.4 2.4 0 1 0 12.01 9.6Z']],
  mente:['Psicología',['M12 1.8Q20.4 2 20.6 10L22.8 14.4H20.4V18.6H16.4V22.2H7V17.4Q2.8 14.8 2.8 10Q3.4 2 12 1.8ZM10.6 5.6V8.2H8V11H10.6V13.6H13.4V11H16V8.2H13.4V5.6Z']],
  avion:['Aeropuerto',['M12 1Q13.9 2.6 13.9 6V8.8L23 14.4V17.2L13.9 14.4V19L16.8 21V22.8L12 21.4L7.2 22.8V21L10.1 19V14.4L1 17.2V14.4L10.1 8.8V6Q10.1 2.6 12 1Z']],
  rampa:['Pistas de acrobacias',['M1.4 21Q14.6 20 20.4 6H22.6V21Z','M3 11.4L9.6 7L8.4 5L14.8 4.6L12 10.4L10.8 8.8L4.2 13.2Z']],
  pesas:['Gimnasios',['M1 8.6H3.8V15.4H1Z','M4.8 5.4H8.6V18.6H4.8Z','M9.6 10.8H14.4V13.2H9.6Z','M15.4 5.4H19.2V18.6H15.4Z','M20.2 8.6H23V15.4H20.2Z']],
  domino:['Mesas de dominó',['M2 6H22V18H2ZM11.4 7.6H12.6V16.4H11.4ZM6.6 10.8A1.4 1.4 0 1 0 6.62 10.8ZM15.6 8A1.3 1.3 0 1 0 15.62 8ZM18.6 13.4A1.3 1.3 0 1 0 18.62 13.4Z']],
  carroza:['Carroza de caballo',['M1.6 13.4H12.2L13.4 9.4H15L13.8 15H3.4Z','M2 12.4A5.4 5.4 0 0 1 7.6 6.2V12.4Z','M5.4 14.4A3.3 3.3 0 1 0 5.42 14.4ZM5.4 16.2A1.5 1.5 0 1 1 5.38 16.2Z','M11.6 15.4A2.8 2.8 0 1 0 11.62 15.4ZM11.6 17A1.2 1.2 0 1 1 11.58 17Z','M14.6 11.6H18.2L19.8 6.4L21.2 5L22.8 8.4L21 9.2L20.6 13.2V20.6H19.4V15.4H16.8V20.6H15.6V13.6H14.4Z']],
  triciclo:['Triciclo de mazamorra',['M2.4 6H15L13 13.4H4.4Z','M7 14.6A3.6 3.6 0 1 0 7.02 14.6ZM7 16.6A1.6 1.6 0 1 1 6.98 16.6Z','M18.6 14.2A3.8 3.8 0 1 0 18.62 14.2ZM18.6 16.4A1.6 1.6 0 1 1 18.58 16.4Z','M14.4 12L17 4H21V6H18.4L15.6 14.6H12.4V12Z']],
  escudo:['Retén',['M12 1.6L21.4 4.8V12Q20.4 19.6 12 22.6Q3.6 19.6 2.6 12V4.8ZM12 6L13.7 10H18L14.6 12.6L15.9 16.8L12 14.2L8.1 16.8L9.4 12.6L6 10H10.3Z']],
  alerta:['Suceso',['M10.2 2H13.8L13.2 15H10.8Z','M12 17.2A2.5 2.5 0 1 0 12.01 17.2Z']],
  bandera:['Zona del barrio',['M4.6 1.8H7V22.2H4.6Z','M8.4 2.6H21.4L18 7.4L21.4 12.2H8.4Z']],
  lugar:['Destino',['M12 1.6A7.6 7.6 0 0 1 19.6 9.2Q19.6 14.4 12 22.6Q4.4 14.4 4.4 9.2A7.6 7.6 0 0 1 12 1.6ZM12 6.2A3 3 0 1 0 12.01 6.2Z']]};
const P={};for(const k in R)P[k]=R[k][1].map(d=>new Path2D(d));
export const nombreIc=k=>R[k]?.[0]||'';
const SALA={armas:'arma',hosp:'hospital',casa:'casa',catedral:'iglesia',alcaldia:'gobierno',teatro:'teatro',estadio:'estadio',banco:'banco',mini:'mercado',pelu:'pelo',ropa:'ropa',uni:'uni',cole:'cole',insti:'gobierno',biblio:'libro',conce:'moto',cinco:'etiqueta'},ID={armas:'arma',taller:'taller',droga:'salud',hosp:'hospital',casa:'casa',neg:'negocio',patio:'patio'};
export const icDe=d=>d.ic||(d.sala==='ropa'&&d.zap?'zapato':d.sala==='conce'&&d.autos?'carro':SALA[d.sala]||ID[d.id]||'lugar');
// Color de fondo por familia: salud verde, hospital rojo, plata verde oscuro, comida naranja, rumba morado, estudio azul, ropa rosado viejo, motor cobre…
const FO={casa:'#4d7a3a',negocio:'#6d6f45',arma:'#7a2f2b',taller:'#8a5a2a',salud:'#1f8a5b',hospital:'#b23a36',iglesia:'#8b6f3c',gobierno:'#3f5f86',teatro:'#7a3558',estadio:'#3b7d4c',banco:'#2f6b4f',mercado:'#b07a1e',pelo:'#2c7f8c',ropa:'#a34f6e',zapato:'#8c4a3c',uni:'#3a4f9a',cole:'#3f74b8',libro:'#5a5fa8',moto:'#a4502a',carro:'#96402f',etiqueta:'#b0912a',patio:'#4a5f73',disco:'#7b3fa0',bar:'#8f3b7a',comida:'#c2622a',vaso:'#c9583f',spa:'#4f8f86',tatu:'#55506b',diente:'#3c8fa3',ojo:'#3479a0',mente:'#6b5aa6',avion:'#3b6ea5',rampa:'#a86a24',pesas:'#5d6b2f',domino:'#6a4b36',carroza:'#7d5a38',triciclo:'#a8772f',escudo:'#2f4f8f',alerta:'#c23b2e',bandera:'#a33a30'};
// Dibuja el icono centrado; t es el tamaño del cuadro en píxeles
export function icono(c,k,x,y,t,o={}){const b=t/2,r=t*.26;c.save();c.translate(x,y);if(!o.solo){c.beginPath();c.roundRect(-b,-b,t,t,r);c.fillStyle=o.f||FO[k]||'#15181b';c.fill();c.lineWidth=Math.max(1,t*.07);c.strokeStyle=o.b||'#e4e1d7';c.stroke()}const s=t*(o.solo?.98:.68)/24;c.scale(s,s);c.translate(-12,-12);c.fillStyle=o.c||'#f1efe8';for(const p of P[k]||P.lugar)c.fill(p,'evenodd');c.restore()}
// Misión: disco con la inicial de quien la da
export function letraM(c,l,x,y,t,f){c.save();c.beginPath();c.arc(x,y,t/2,0,7);c.fillStyle=f;c.fill();c.lineWidth=Math.max(1.5,t*.10);c.strokeStyle='#0d0f11';c.stroke();c.fillStyle='#14110a';c.font=`800 ${t*.68}px "Barlow Semi Condensed",system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText(l,x,y+t*.05);c.restore()}
const TIT=/^(Doña|Don|El|La|Inspectora|Sargento|Padre|Los|Las|Número)\s+/;
export const inicial=n=>{const s=(n||'?').replace(TIT,'');return (s[0]||'?').toUpperCase()};
