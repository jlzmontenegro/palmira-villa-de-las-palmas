# Palmira: Villa de las Palmas

Mundo abierto en el navegador sobre Palmira, Valle del Cauca (Colombia). Calles, edificios y relieve salen de datos abiertos; el resto se genera por código. WebGL 2, sin instalación.

**Jugar:** https://jlzmontenegro.github.io/palmira-villa-de-las-palmas/

## Controles

| Tecla | Acción |
|---|---|
| WASD / flechas | Caminar o conducir |
| Ratón | Mirar |
| F | Subir o bajar de un vehículo |
| Mayús / Espacio | Correr / saltar o freno de mano |
| Clic, clic derecho, Q | Atacar, apuntar, cambiar de arma |
| E / T | Aceptar misión / turno de taxi |
| H, R, C, M | Pito, radio, cámara, mapa |
| P | Contador de cuadros |

En la dirección se puede fijar `?calidad=minima|baja|media|alta|ultra`, `&hora=18.2` y `&clima=sol|lluvia`.

## De dónde sale cada cosa

| Capa | Fuente | Licencia |
|---|---|---|
| Calles, nombres, sentidos, parques, canchas y parte de las cebras | [OpenStreetMap](https://www.openstreetmap.org/copyright), © sus colaboradores | ODbL |
| 107.402 edificios: planta y número de pisos (× 3,2 m) | [Base catastral de Palmira 2024](https://www.datos.gov.co/d/pj73-4r57) | CC BY-SA 4.0 |
| Relieve, bosques y agua | Cartografía 1:10.000 del [IGAC](https://www.igac.gov.co/) (curvas de nivel interpoladas) | Datos abiertos IGAC |
| Cruces con semáforo | [Semaforización en Palmira](https://www.datos.gov.co/d/6hkg-wtby) | Datos abiertos |
| Comercios | OpenStreetMap y [Overture Maps](https://docs.overturemaps.org/attribution/) (2026-12) | ODbL / CDLA-Permissive 2.0 |
| Cordilleras | [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Mapzen, AWS) | Ver atribución |

### Qué es real y qué es inferido

- **Real:** trazado y nombres de las calles, huella y altura de los edificios, forma del terreno, cruces con semáforo, parques, comercios con nombre.
- **Inferido por reglas:** posición exacta de farolas y postes de semáforo (en el andén de cada cruce), carros estacionados, señales de PARE, muchas cebras, buena parte de los árboles, y el color y las ventanas de cada fachada.
- **Modelado a mano mirando fotos:** la Catedral, el Parque Bolívar y sus victorias, la torre de la Alcaldía, la Estación del Ferrocarril, los Bomberos y el arco y el obelisco del Parque La Factoría. Las medidas son aproximadas. La tribuna y las torres del estadio y el avión del Bosque Municipal no tuvieron foto de referencia.
- **Fotos de referencia** (no se incluyen en el juego): [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Palmira,_Valle_del_Cauca), de C arango, Martinduquea y Diego Carrejo Murillo, entre otros.
- El modelo de terreno de 5 m del IGAC no estuvo disponible (sus servidores fallaron o pidieron credencial), por eso el relieve viene de las curvas de nivel.

Los datos derivados de `datos/` conservan la licencia de su fuente (ODbL para OpenStreetMap, CC BY-SA 4.0 para el catastro). Personajes e historias son ficción. Los sonidos se sintetizan en el navegador; no hay grabaciones.

## Desarrollo

```
npm run servir      # http://localhost:8123
```

`herramientas/1-edificios.mjs`, `2-ciudad.mjs` y `3-horizonte.mjs` convierten los datos de origen en los archivos de `datos/`. `4-personas.mjs` esculpe las personas y `5-postes.mjs` saca de la calzada los postes que el inventario ubica en ella (se ejecuta después de `2-ciudad.mjs`).

Librerías: [three.js](https://threejs.org/) (MIT) y [earcut](https://github.com/mapbox/earcut) (ISC).
