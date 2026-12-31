// Voces: lee en voz alta los diálogos con las voces en español del navegador. Cada personaje conserva su tono.
const {min,max,random:az}=Math;
const ELLA=/^(Abuela|Doña|Señora|Inspectora|La |Yuli|Marcela|Luz|Yuliana|Paola|Gloria|Daniela|Viviana|Leidy|Carolina|Esperanza|Tatiana|Nancy|Madre|Mamá|Funcionaria|Secretaria|Odontóloga|Enfermera|Doctora|Profesora|Cajera|Vecina|Central|Mujer|Clienta|Psicóloga|Recepcionista|Una señora|Carmenza|Camila|Coordinadora|Directora|Bibliotecaria|Monja|Rectora|Mesera)/;
export const FEM=['mujer','flaca','chica','senora'];
// Tono y velocidad de los que más hablan
const PER={'Abuela Rosa':[1.0,.84],'Doña Nubia':[.95,.92],Yuli:[1.18,1.04],'Inspectora Rentería':[.92,1.0],'La Flaca':[1.08,1.1],'Doña Gladys':[.96,.9],Andrés:[1.0,1.03],'El Mono':[1.14,1.12],'Don Hernán':[.78,.88],Kevin:[1.32,1.1],Chucho:[.88,1.0],'El Doctor':[.72,.86],Samir:[1.08,1.08],'Sargento Duque':[.80,.98],'Padre Emilio':[.84,.86],Central:[1.0,1.1]};
export class Voz{
  constructor(g){this.g=g;this.s=window.speechSynthesis||null;this.on=localStorage.getItem('palmira.voces')!=='no';this.V={f:[],m:[]};if(this.s){const c=()=>this.carga();c();this.s.addEventListener?.('voiceschanged',c)}
    const h=g.hud,d=h.dice.bind(h),b=h.sub.bind(h);h.dice=(q,t,n)=>{d(q,t,n);this.di(q,String(t))};h.sub=(t,n,mudo)=>{b(t,n);if(!t||mudo)return;const m=/^([A-ZÁÉÍÓÚÑ][^:«]{1,28}): «(.+)»$/.exec(t);if(m)this.di(m[1],m[2])}}
  carga(){const L=this.s.getVoices().filter(v=>/^es/i.test(v.lang)),pu=v=>(/CO/i.test(v.lang)?0:/MX|US|419/i.test(v.lang)?1:/VE|EC|PE|PA|CR/i.test(v.lang)?1.5:/ES/i.test(v.lang)?4:3)-(/natural|neural|online|google/i.test(v.name)?.6:0);L.sort((a,b)=>pu(a)-pu(b));
    const m=/gonzalo|raul|raúl|jorge|pablo|alvaro|álvaro|tomas|tomás|diego|carlos|juan|enrique|andres|andrés|alonso|male\b(?<!female)|hombre|sebasti|mateo|marcelo|luis|javier|emilio|rodrigo|manuel|victor|mario|lorenzo|federico|roberto/i;this.V.m=L.filter(v=>m.test(v.name));this.V.f=L.filter(v=>!m.test(v.name));if(!this.V.m.length)this.V.m=L;if(!this.V.f.length)this.V.f=L}
  get colombia(){return this.V.f.concat(this.V.m).some(v=>/CO$/i.test(v.lang))}
  get hay(){return !!this.s&&this.on&&this.g.son.on&&this.V.f.length+this.V.m.length>0}
  get hablando(){return this.hay&&this.di_&&(this.s.speaking||this.s.pending)}
  calla(){this.di_=null;if(this.s&&(this.s.speaking||this.s.pending))this.s.cancel()}
  // Voces de España: se escribe con seseo para que no suenen a la «z» peninsular
  seseo(t){return t.replace(/z/g,'s').replace(/Z/g,'S').replace(/c(?=[eiéí])/g,'s').replace(/C(?=[eiéí])/g,'S')}
  limpia(t){return t.replace(/\$\s*([\d.]+)/g,(_,n)=>n.replace(/\./g,'')+' pesos').replace(/[«»"★✓·]/g,' ').replace(/\s+/g,' ').trim()}
  frase(q,t,vol,f,to,ve){const L=this.V[f?'f':'m'];let k=0;for(const c of q)k=k*31+c.charCodeAt(0)|0;k=Math.abs(k);const n=L.filter(v=>v.lang===L[0].lang).length||1,vz=L[k%min(n,L.length)],es=/ES$/i.test(vz.lang),nat=/natural|neural|online/i.test(vz.name),u=new SpeechSynthesisUtterance(es?this.seseo(this.limpia(t)):this.limpia(t));u.voice=vz;u.lang=vz.lang;const unica=this.V.m===this.V.f||!this.V.m.some(v=>!this.V.f.includes(v));u.pitch=max(.1,min(2,(to??.88+(k%29)/100)*(unica&&!f?.62:1)));u.rate=ve??.96+(k%13)/100;/* las voces naturales ya traen su entonación: apenas se mueven; las del sistema, algo más ágiles */{const m=nat?.35:.6;u.pitch=unica&&!f?u.pitch:1+(u.pitch-1)*m;u.rate=nat?1.02+(u.rate-1)*.6:1.10+(u.rate-1)*.7}u.volume=max(0,min(1,vol*min(1,this.g.son.vol*1.6)));return u}
  di(q,t){if(!this.hay||this.g.menu||!t)return;const p=PER[q],f=q==='Sospechoso'||q==='Policía'?false:ELLA.test(q);if(this.mu||this.s.pending)this.s.cancel();this.mu=null;const u=this.frase(q||'x',t,1,f,p?.[0],p?.[1]);this.di_=u;u.onend=u.onerror=()=>{if(this.di_===u)this.di_=null};this.s.speak(u)}
  // Lo que se alcanza a oír de otros: más bajito mientras más lejos
  murmura(id,t,f,vol){if(!this.hay||this.g.menu||this.di_||this.s.speaking||vol<.03)return false;const u=this.frase('m'+id,t,vol,f,undefined,1.08);this.mu=u;u.onend=u.onerror=()=>{if(this.mu===u)this.mu=null};this.s.speak(u);return true}
}
