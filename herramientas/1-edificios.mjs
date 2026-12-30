// Exporta las construcciones del catastro municipal (datos.gov.co pj73-4r57) a JSON intermedio.
import {DuckDBInstance} from '@duckdb/node-api';
import fs from 'node:fs';
import {RAW,E0,N0,BOX} from './comun.mjs';
const c=await (await DuckDBInstance.create(':memory:')).connect();
await c.run('INSTALL spatial');await c.run('LOAD spatial');
const Z=`/vsizip/${process.env.PALMIRA_GDB}`;
await c.run(`create table cons as select NAME n,NUMERO_PIS p,TIPO_CONST t,ANIO_CONST a,ST_Force2D(Shape) g from st_read('${Z}',layer='LC_Construccion_ON')
 where st_xmin(Shape)>${E0+BOX.x0} and st_xmax(Shape)<${E0+BOX.x1} and st_ymax(Shape)<${N0-BOX.z0} and st_ymin(Shape)>${N0-BOX.z1}`);
await c.run(`create table pred as select left(NUMERO_PREDIAL,21) k,
 max(case when DESTINACION_ECONOMICA_1='Comercial' then 1 else 0 end) com, mode(DESTINACION_ECONOMICA_1) d from st_read('${Z}',layer='LC_Predio') group by 1`);
// Una fila por polígono; se descartan calcos exactos conservando el de más pisos.
await c.run(`create table f as select n,p,t,a,unnest(st_dump(g)).geom g from cons`);
await c.run(`copy (select max(p) p,any_value(t) t,max(a) a,any_value(coalesce(case when pred.com=1 then 'Comercial' else pred.d end,'')) d,
 st_astext(st_reduceprecision(st_exteriorring(g),0.01)) w from f left join pred on left(f.n,21)=pred.k where st_area(g)>5 group by st_astext(st_reduceprecision(st_exteriorring(g),0.01)))
 to '${RAW}/cons.json' (format json, array true)`);
console.log((await c.runAndReadAll(`select count(*) n from read_json('${RAW}/cons.json')`)).getRowObjectsJson(),fs.statSync(RAW+'/cons.json').size);
