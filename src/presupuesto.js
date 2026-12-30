// Presupuestos por categoría y lectura en vivo (tecla P)
export const PRE={
  // tri: triángulos por objeto · tex: lado máximo de textura · hue: huesos · dc: llamadas de dibujo por objeto
  heroe:{tri:45000,tex:2048,hue:75,dc:4,cerca:'siempre'},
  npc:{tri:15000,tex:1024,hue:55,dc:2,cerca:'8 completos; los demás por instancias'},
  npcLejos:{tri:1500,tex:0,hue:17,dc:0,cerca:'desde 16 m'},
  vehiculo:{tri:30000,tex:1024,hue:0,dc:8,cerca:'6 completos; los demás por instancias'},
  vehiculoLejos:{tri:5000,tex:512,hue:0,dc:0,cerca:'desde 55 m, sin bajos ni detalles'},
  entorno:{tri:4000,tex:1024,hue:0,dc:1,cerca:'por instancias y bloques'}};
// Techo por cuadro según la calidad: [llamadas de dibujo, miles de triángulos]
export const TECHO={minima:[300,1200],baja:[340,1600],media:[620,2800],alta:[900,4200],ultra:[1300,7000]};
// Si un cuadro se pasa del techo, la gente y los carros cambian antes a su versión liviana; si sobra, vuelven
export const LOD={k:1};
export function regula(r,nivel){const t=TECHO[nivel]||TECHO.baja,i=r.info.render,u=Math.max(i.calls/t[0],i.triangles/1000/t[1]);LOD.k=Math.max(.55,Math.min(1,LOD.k+(u>1?-.08:u<.85?.04:0)))}
export function informe(r,nivel){const i=r.info,t=TECHO[nivel]||TECHO.baja,c=i.render.calls,k=Math.round(i.render.triangles/1000);return `${c}/${t[0]} dibujos · ${k}/${t[1]} mil triángulos · ${i.memory.textures} texturas`}
export function revisa(cat,o){const p=PRE[cat],f=[];if(o.tri>p.tri)f.push(`${o.tri} triángulos (máximo ${p.tri})`);if(o.tex>p.tex)f.push(`textura de ${o.tex} px (máximo ${p.tex})`);if(o.hue>p.hue)f.push(`${o.hue} huesos (máximo ${p.hue})`);if(o.dc>p.dc)f.push(`${o.dc} materiales (máximo ${p.dc})`);return f}
