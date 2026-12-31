// Celular de Andrés: guarda los mensajes que le llegan, muestra las conversaciones y sugiere la misión que sigue.
import {barrioDe} from './datos.js';
const $=i=>document.getElementById(i),{hypot,random:az}=Math,de=l=>l[az()*l.length|0];
const HIS=[(b,n)=>`Andrés, lo estoy esperando por ${b}. Es por lo de «${n}», no lo deje enfriar.`,(b,n)=>`¿Dónde anda? Tenemos que hablar de «${n}». Estoy en ${b}.`,(b,n)=>`Hermano, sin eso no avanzamos: «${n}». Cáigame a ${b} apenas pueda.`,(b,n)=>`Le mandé la ubicación. ${b}. Venga solo, es sobre «${n}».`,(b,n)=>`Se nos está pasando el tiempo. «${n}» es lo que sigue. Lo veo en ${b}.`];
const EXT=[(b,n)=>`Oiga, ¿le sirve un trabajito? «${n}», por ${b}. Pagan de una.`,(b,n)=>`Vecino, necesito una mano con «${n}». Estoy por ${b}.`,(b,n)=>`Si anda corto de plata, pase por ${b}. Hay algo: «${n}».`];
const COL=['#7a4a2b','#2f5d50','#5b3f6b','#8a5a1c','#2d4f78','#7a2f3a','#4c5a2a'];
const g_=c=>c.g.mando?.on&&c.g.mando.n;
export class Celular{
  constructor(g){this.g=g;this.ab=false;this.chat=null;this.t=22;this.n=0;this.sel=0;const e=$('fono');
    e.addEventListener('click',v=>{const b=v.target.closest('button');if(!b)return;if(b.dataset.q)this.abre(b.dataset.q);else if(b.dataset.v!==undefined)this.ruta(b.dataset.v);else if(b.dataset.a==='at')this.atras();else if(b.dataset.a==='x')this.cierra()});
    const h=g.hud,m=h.mensaje.bind(h);h.mensaje=(q,t,d)=>{this.guarda(q,t);m(q,t,d)}}
  get L(){const p=this.g.vida.pro;return p.chat||(p.chat=[])}
  guarda(q,t,m){const L=this.L,h=this.g.hora;L.push({q,t,m,h:String(h|0).padStart(2,'0')+':'+String(h%1*60|0).padStart(2,'0'),n:1});if(L.length>70)L.splice(0,L.length-70);if(this.ab){if(this.chat===q)L.at(-1).n=0;this.pinta()}this.cuenta()}
  cuenta(){const n=this.L.filter(m=>m.n).length,e=$('nuevos');const tk=this.g.mando?.on?'▲':'B';if(this.tk!==tk){this.tk=tk;e.nextElementSibling.textContent=tk}if(this.nn!==n){this.nn=n;e.textContent=n>9?'9+':n;e.parentNode.classList.toggle('hay',n>0);document.body.classList.toggle('msj',n>0)}}
  alterna(){this.ab?this.cierra():this.muestra()}
  muestra(){const g=this.g;if(g.cine||!g.J.vivo||g.ints.jue)return;this.ab=true;this.chat=null;this.sel=0;$('fono').hidden=false;document.body.classList.add('fono');$('cel').classList.remove('ver');g.son.tono?.(880,.05,.05,'triangle');this.pinta()}
  cierra(){if(!this.ab)return;this.ab=false;$('fono').hidden=true;document.body.classList.remove('fono')}
  atras(){if(this.chat){this.chat=null;this.pinta()}else this.cierra()}
  gente(){const v=new Map();for(const m of this.L){const c=v.get(m.q)||{q:m.q,n:0};c.n+=m.n?1:0;c.u=m;v.delete(m.q);v.set(m.q,c)}return [...v.values()].reverse()}
  abre(q){this.chat=q;for(const m of this.L)if(m.q===q)m.n=0;this.cuenta();this.g.son.tono?.(1100,.04,.04,'triangle');this.pinta();this.g.guarda()}
  mision(id){const d=this.g.mis.disp().find(d=>d.id===id);return d&&!(d.cap&&this.g.mis.hechas.has(id))?d:null}
  ruta(id){const g=this.g,d=this.mision(id);if(!d)return;if(g.mis.act)return g.hud.sub('Primero termina lo que estás haciendo.',3);g.punto=[d.x,d.z];g.ponRuta(d.x,d.z);g.hud.nota('Ruta a '+d.n);this.cierra()}
  tecla(c){const G=this.gente();if(c==='Escape'||c==='Backspace')this.atras();else if(c==='KeyB')this.cierra();
    else if(/^Digit[1-9]$/.test(c)&&!this.chat){const q=G[+c[5]-1];if(q)this.abre(q.q)}
    else if(!this.chat&&(c==='ArrowDown'||c==='ArrowUp')){this.sel=Math.max(0,Math.min(G.length-1,this.sel+(c==='ArrowDown'?1:-1)));this.pinta()}
    else if(c==='KeyE'||c==='Enter'){if(!this.chat){if(G[this.sel])this.abre(G[this.sel].q)}else{const m=this.L.filter(m=>m.q===this.chat&&m.m&&this.mision(m.m)).at(-1);if(m)this.ruta(m.m)}}
    else return false;return true}
  pinta(){const e=$('fono'),w=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;return n},cu=e.querySelector('.cu'),ti=e.querySelector('.ti b'),at=e.querySelector('[data-a=at]'),pie=e.querySelector('.pie');cu.textContent='';at.hidden=!this.chat;const av=q=>{const a=w('i','',q.replace(/^(Doña|Don|El|La|Inspectora|Padre|Sargento) /,'')[0]);let s=0;for(const c of q)s+=c.charCodeAt(0);a.style.background=COL[s%COL.length];return a};
    const ta=this.g.tactil;if(!this.chat){ti.textContent='Mensajes';const G=this.gente();if(!G.length)cu.append(w('p','va','Todavía no te ha escrito nadie.'));G.slice(0,9).forEach((c,i)=>{const b=w('button','co'+(i===this.sel&&!ta?' se':''));b.type='button';b.dataset.q=c.q;const x=w('span');x.append(w('b','',c.q),w('small','',c.u.t));b.append(av(c.q),x,w('time','',c.u.h));if(c.n)b.append(w('em','',c.n));cu.append(b)});pie.textContent=ta?'':g_(this)?`Cruceta y ${g_(this)[0]} para abrir · ${g_(this)[1]} para guardar`:'Flechas y E para abrir · B para guardar';cu.scrollTop=0;cu.querySelector('.se')?.scrollIntoView({block:'nearest'});return}
    ti.textContent=this.chat;const M=this.L.filter(m=>m.q===this.chat);let ul=null;for(const m of M){const b=w('div','gl');b.append(w('span','',m.t),w('time','',m.h));if(m.m&&this.mision(m.m)){ul=w('button','ir','Ver la ruta');ul.type='button';ul.dataset.v=m.m;b.append(ul)}cu.append(b)}pie.textContent=ta?'':g_(this)?(ul?g_(this)[0]+' para poner la ruta · ':'')+g_(this)[1]+' para volver':ul?'E para poner la ruta · Esc para volver':'Esc para volver · B para guardar';cu.scrollTop=1e6}
  // Escriben cuando Andrés lleva un rato sin misión
  paso(dt){const g=this.g,J=g.J;this.cuenta();if(this.ab&&(!J.vivo||g.cine||g.menu||J.cai||J.det||g.fuegoYa))this.cierra();if(g.mis.act||g.cine||J.est||!J.vivo||g.menu||g.bar.gue){this.t=Math.max(this.t,18);return}if((this.t-=dt)>0)return;this.t=150+az()*60;
    const L=g.mis.disp(),h=g.mis.sigue,s=h&&L.includes(h)?h:null,o=L.filter(d=>!d.cap&&!g.mis.hechas.has(d.id)&&d.quien);const d=s&&(this.n%3!==2||!o.length)?s:de(o);if(!d||!d.quien||hypot(d.x-J.x,d.z-J.z)<60)return;this.n++;const b=barrioDe(d.x,d.z)||'el centro',t=(d.cap?HIS[(this.n+d.cap)%HIS.length]:de(EXT))(b,d.n);const p=this.L.length;g.son.telefono();g.hud.mensaje(d.quien,t,9);if(this.L.length>=p)this.L.at(-1).m=d.id;if(this.ab)this.pinta();if(!this.dic){this.dic=1;setTimeout(()=>g.hud.sub(g.tactil?'Toca el celular para leer el mensaje.':'B: sacar el celular',4),2500)}}
}
