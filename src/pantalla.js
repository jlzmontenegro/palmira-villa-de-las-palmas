// Pantalla completa en el celular y botones táctiles que aparecen solo cuando sirven
import {iconoArma} from './iconarma.js';
const $=i=>document.getElementById(i),B=document.body.classList,el=document.documentElement;
const llena=()=>document.fullscreenElement||document.webkitFullscreenElement;
export class Pantalla{
  constructor(g){this.g=g;this.sola=matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches||!!navigator.standalone;this.b={};for(const b of document.querySelectorAll('#bots button[data-k]'))this.b[b.dataset.k]=b;
    const L=[...document.querySelectorAll('[data-pant]')];for(const b of L){b.hidden=this.sola;b.addEventListener('click',()=>this.cambia())}
    const pinta=()=>{const f=!!llena();for(const b of L)(b.querySelector('span')||b).textContent=f?'Salir de pantalla completa':'Pantalla completa'};for(const e of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,pinta);
    const m=$('mas'),t=$('abreMas');this.mas=v=>{m.hidden=!v;B.toggle('conmas',v);t.setAttribute('aria-expanded',v);t.classList.toggle('on',v)};t.addEventListener('pointerdown',e=>{e.preventDefault();this.mas(m.hidden);this.toca()});m.addEventListener('click',()=>this.mas(false));
    $('mini').addEventListener('click',()=>{if(g.tactil)g.pulsa('KeyM')});$('avc').addEventListener('click',()=>{if(g.tactil)g.pulsa('KeyB')});
    // casi invisibles mientras no se tocan
    addEventListener('pointerdown',e=>{if(e.pointerType==='touch')this.toca()},{passive:true});this.toca()}
  toca(){B.remove('quieto');clearTimeout(this.tq);this.tq=setTimeout(()=>B.add('quieto'),3500)}
  async cambia(){const g=this.g;if(llena()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
    const f=el.requestFullscreen||el.webkitRequestFullscreen;if(!f)return this.avisa();try{await Promise.race([f.call(el,{navigationUI:'hide'}),new Promise((s,n)=>setTimeout(()=>llena()?s():n(),2500))]);await screen.orientation?.lock?.('landscape').catch(()=>{})}catch{this.avisa()}}
  avisa(){const t='Este navegador no la permite. En iPhone: toca Compartir, luego «Agregar a inicio», y abre el juego desde ahí.';if(this.g.menu){$('sinPant').textContent=t;$('sinPant').hidden=false}else this.g.hud.sub(t,7)}
  pon(k,t){const s=this.b[k]?.querySelector('span');if(s&&s.textContent!==t){s.textContent=t;this.b[k].setAttribute('aria-label',t)}}
  // o: v vehículo, mo moto o bici, ac hay acción, su hay a qué subirse, op oferta para aceptar o rechazar, ar arma en uso
  cuadro(o){if(!this.g.tactil)return;const v=!!o.v,k=`${v}${o.mo}${o.ac}${o.su}${o.op}${!!o.ar}`;if(!this.t0)this.t0=performance.now();const gu=performance.now()-this.t0<9000;if(gu!==this.gu)B.toggle('guia',this.gu=gu);iconoArma($('icoF'),o.ar||'punos',o.n);this.b.ShiftLeft.classList.toggle('on',!!this.g.tec.ShiftLeft);if(k===this.k)return;this.k=k;
    B.toggle('t-veh',v);B.toggle('t-moto',!!o.mo);B.toggle('t-acc',!!o.ac);B.toggle('t-sub',v||!!o.su);B.toggle('t-opc',!!o.op);B.toggle('t-arma',!!o.ar);
    this.pon('KeyX',v?'Turno':'Agachar');this.pon('KeyR',v?'Radio':'Recargar');this.pon('Space',v?'Freno':'Saltar');this.pon('KeyF',v?'Bajar':'Subir');this.pon('ShiftLeft',o.mo?'Caballito':'Correr')}
}
