// Mando o control (Xbox, PlayStation o genérico) con la Gamepad API. Traduce botones a las mismas teclas del juego.
const $=i=>document.getElementById(i),abs=Math.abs,max=Math.max,min=Math.min;
const XB=['A','B','X','Y','LB','RB','LT','RT','Vista','Menú','L3','R3'],PS=['✕','○','□','△','L1','R1','L2','R2','Create','Options','L3','R3'];
const zona=(v,z=.17)=>abs(v)<z?0:Math.sign(v)*(abs(v)-z)/(1-z);
export class Mando{
  constructor(g){this.g=g;this.on=false;this.h=new Set();this.b=[];this.rep=0;this.dir='';this.t=performance.now();this.corre=false;this.ps=false;
    this.sen=+(localStorage.getItem('palmira.mando.cam')??1)||1;this.vib=localStorage.getItem('palmira.mando.vib')!=='no';
    const V=$('mVib'),C=$('mCam');V.value=this.vib?'si':'no';V.onchange=()=>{this.vib=V.value==='si';localStorage.setItem('palmira.mando.vib',V.value);this.vibra(.5,160)};C.value=this.sen;C.oninput=()=>{this.sen=+C.value;localStorage.setItem('palmira.mando.cam',C.value)};
    this.ayM=document.querySelector('#capaMapa p');this.ayT=this.ayM.innerHTML;
    addEventListener('gamepadconnected',()=>{if(!g.menu)g.hud.nota('Control conectado')});
    addEventListener('gamepaddisconnected',()=>{if(!this.on)return;this.activa(false);if(g.jugado&&!g.menu&&!g.hud.abierto&&!g.tda)g.abreMenu()});
    for(const e of ['keydown','mousedown','touchstart'])addEventListener(e,q=>{if(q.isTrusted)this.activa(false)},{passive:true});
    const s=g.hud.sub.bind(g.hud);g.hud.sub=(t,...r)=>s(this.txt(t),...r)}
  pad(){let q=null;for(const p of navigator.getGamepads?.()||[])if(p&&p.connected&&p.buttons.length>=10&&(!q||(p.mapping==='standard')-(q.mapping==='standard')>0||p.mapping===q.mapping&&p.timestamp>q.timestamp))q=p;return q}
  activa(v){if(this.on===v)return;this.on=v;document.body.classList.toggle('mando',v);if(v){this.g.tactil=false;const n=this.n=this.ps?PS:XB;this.ayM.textContent=`Palanca izquierda mueve · ${n[7]} acerca · ${n[6]} aleja · ${n[0]} pone destino · ${n[1]} cierra`}else{this.suelta();this.g.jx=this.g.jy=0;this.ayM.innerHTML=this.ayT}}
  suelta(){for(const c of this.h)this.g.tec[c]=false;this.h.clear();this.corre=false}
  // Cambia el nombre de la tecla por el del botón en los avisos
  txt(t){if(!this.on||typeof t!=='string')return t;const n=this.n,v=!!this.g.J.veh,M={E:n[2],F:n[3],Q:n[4],T:'Cruceta der.',B:'Cruceta arriba',R:v?'Cruceta abajo':n[5],V:'Cruceta abajo',X:n[1],M:n[8],H:n[10],G:n[5],Mayús:v?n[1]:n[10],Espacio:n[0]};return t.replace(/(^|[\s.·(])(Mayús|Espacio|[EFQTBRVXMHG])(?=: |  )/g,(a,p,k)=>p+M[k])}
  vibra(f,ms){if(!this.vib||!this.on)return;this.pad()?.vibrationActuator?.playEffect?.('dual-rumble',{duration:ms,strongMagnitude:min(1,f),weakMagnitude:min(1,f*.7)})?.catch?.(()=>{})}
  // Repite la dirección mientras se mantiene
  paso_(d,dt){if(d!==this.dir){this.dir=d;this.rep=.40;return d}if(d&&(this.rep-=dt)<=0){this.rep=.13;return d}return ''}
  foco(L,d,k){L=L.filter(e=>!e.disabled&&e.offsetParent);if(!L.length)return null;let i=L.indexOf(document.activeElement);const fuera=i<0;if(fuera)i=min(this[k]||0,L.length-1);else if(d==='ab')i=(i+1)%L.length;else if(d==='ar')i=(i-1+L.length)%L.length;this[k]=i;const e=L[i];if(fuera||d||!e.classList.contains('foc')){document.querySelector('.foc')?.classList.remove('foc');e.classList.add('foc');e.focus({focusVisible:true,preventScroll:true});e.scrollIntoView({block:'nearest'})}return e}
  menu(d,ya){const g=this.g,A=$('ajustes'),ab=!A.hidden;const e=this.foco([...(ab?A:$('menu')).querySelectorAll('button,select,input:not([type=text]),summary')],d==='ar'||d==='ab'?d:'',ab?'iA':'iM');
    if(e&&(d==='iz'||d==='de')){const s=d==='de'?1:-1;if(e.matches('select')){const i=max(0,min(e.options.length-1,e.selectedIndex+s));if(i!==e.selectedIndex){e.selectedIndex=i;e.dispatchEvent(new Event('change',{bubbles:true}))}}else if(e.matches('input')){s>0?e.stepUp():e.stepDown();for(const n of ['input','change'])e.dispatchEvent(new Event(n,{bubbles:true}))}else if(e.closest('#modos'))this.foco([...$('menu').querySelectorAll('button')],s>0?'ab':'ar','iM')}
    if(ya(0)&&e&&!e.matches('select,input'))e.click();else if(ya(1)){if(ab)$('cierraConf').click();else if(g.jugado)g.entra()}else if(ya(9)){if(ab)$('cierraConf').click();$('jugar').click()}}
  mapa(p,x,y,ya,dt){const g=this.g,h=g.hud,z=p(7)-p(6);if(x||y||z){const v=620*dt/h.v.e;h.v.x+=x*v;h.v.z+=y*v;h.v.e=max(.07,min(3,h.v.e*Math.exp(z*dt*1.7)));h.pinta()}
    if(ya(0)){let X=h.v.x,Z=h.v.z,m=26/h.v.e;for(const q of h.marcas){const d=Math.hypot(q.x-h.v.x,q.z-h.v.z);if(d<m){m=d;X=q.x;Z=q.z}}h.alElegir?.(X,Z)}else if(ya(1)||ya(8)||ya(9))g.mapa()}
  cuadro(){const t=performance.now(),dt=min(.1,(t-this.t)/1000);this.t=t;const P=this.pad(),g=this.g;if(!P){if(this.on)this.activa(false);return}
    const p=i=>P.buttons[i]?.value||0,ap=i=>!!P.buttons[i]?.pressed||p(i)>.45,B=P.buttons.map((_,i)=>ap(i)),an=this.b;this.b=B;const ya=i=>B[i]&&!an[i];
    let lx=P.axes[0]||0,ly=P.axes[1]||0,rx=zona(P.axes[2]||0),ry=zona(P.axes[3]||0);const lm=Math.hypot(lx,ly),lk=lm<.2?0:min(1,(lm-.2)/.75)/lm;lx*=lk;ly*=lk;
    if(!this.on){if(!B.some((v,i)=>v&&!an[i])&&lm<.5&&abs(rx)+abs(ry)<.5)return;this.ps=/054c|dualsense|dualshock|wireless controller|playstation/i.test(P.id);this.activa(true)}
    if(!document.hasFocus()){this.suelta();g.jx=g.jy=0;return}
    if(B.some((v,i)=>v&&!an[i])&&g.son.a?.state==='suspended')g.son.a.resume();
    const cr=B[12]?'ar':B[13]?'ab':B[14]?'iz':B[15]?'de':'',pa=abs(ly)>.55&&abs(ly)>abs(lx)?(ly>0?'ab':'ar'):abs(lx)>.65?(lx>0?'de':'iz'):'';
    if(g.menu||g.tda||g.hud.abierto){this.suelta();g.jx=g.jy=0;if(g.menu)this.menu(this.paso_(cr||pa,dt),ya);else if(g.tda){const e=this.foco([...document.querySelectorAll('#tienda button')],this.paso_(cr||pa,dt),'iT');if(ya(0)&&e)e.click();else if(ya(1))g.abreTienda()}else this.mapa(p,lx,ly,ya,dt);return}
    this.iT=0;this.dir=cr;if(ya(9))return g.pulsa('Escape');if(g.cine||g.ints.jue){this.suelta();g.jx=g.jy=0;if(ya(0)||ya(2)||ya(7))g.pulsa('KeyE');return}
    const J=g.J,v=J.veh,D=new Set(),cel=g.cel.ab;
    if(cel){if(ya(12))g.pulsa('ArrowUp');if(ya(13))g.pulsa('ArrowDown');if(ya(0))g.pulsa('Enter');if(ya(1))g.pulsa('Escape')}
    else{if(ya(12))g.pulsa('KeyB');if(ya(13))g.pulsa(v?'KeyR':'KeyV');if(ya(15))g.pulsa('KeyT');if(ya(1)&&!v)g.pulsa('KeyX');if(B[0])D.add('Space')}
    if(ya(2))g.pulsa('KeyE');if(ya(3))g.pulsa('KeyF');if(ya(4))g.pulsa('KeyQ');if(ya(8))return g.pulsa('KeyM');if(ya(11))g.pulsa('KeyC');
    if(v){this.corre=false;g.jx=lx*(.55+.45*abs(lx));g.jy=max(-1,min(1,zona(p(7),.05)-zona(p(6),.05)));if(ya(10))g.pulsa('KeyH');if(B[1]&&!cel)D.add('ShiftLeft');if(B[5]){D.add('KeyG');if(rx<-.5)D.add('KeyZ');if(rx>.5)D.add('KeyX')}}
    else{g.jx=lx;g.jy=-ly;if(ya(10))this.corre=!this.corre;if(lm<.3)this.corre=false;if(this.corre)D.add('ShiftLeft');if(ya(5))g.pulsa('KeyR');if(ap(6)){if(ya(6)&&g.fue)g.com.ayuda();D.add('Apunta')}if(ap(7))D.add('Fuego')}
    if((rx||ry)&&!(v&&B[5])){const c=q=>q*abs(q)**.6,k=2.6*this.sen*dt*(D.has('Apunta')?.5*($('mira').classList.contains('ene')?.55:1):1);g.gira(c(rx)*k,c(ry)*k*.8,1)}
    for(const c of this.h)if(!D.has(c))g.tec[c]=false;for(const c of D)g.tec[c]=true;this.h=D;
    // vibra con los golpes propios y los del carro
    if(this.sa!==undefined&&J.salud<this.sa-1.5)this.vibra(.35+(this.sa-J.salud)*.02,220);this.sa=J.salud;if(v&&this.ve===v&&v.dano>this.da+.8)this.vibra(.3+(v.dano-this.da)*.03,260);this.ve=v;this.da=v?.dano||0}
}
