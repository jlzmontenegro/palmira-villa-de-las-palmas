# Las Palmas

Mundo abierto en el navegador sobre Palmira, Valle del Cauca (Colombia). Calles, edificios y relieve salen de datos abiertos; el resto se genera por código. WebGL 2, sin instalación.

**Jugar:** https://jlzmontenegro.github.io/palmira-villa-de-las-palmas/

## Controles

| Tecla | Acción |
|---|---|
| WASD / flechas | Caminar o conducir |
| Ratón | Mirar |
| F | Subir o bajar de un vehículo |
| Mayús / Espacio | Correr (en moto o bicicleta, caballito) / saltar o freno de mano |
| Clic, clic derecho | Golpear o disparar, apuntar |
| Q, 1 a 8 | Cambiar de arma |
| 9 | Armas escondidas que hayas encontrado |
| R | Recargar; en el carro, cambiar o apagar la radio |
| X | Agacharse |
| V | Cubrirse en muros, carros y motos |
| B | Sacar el celular |
| T | Empezar turno (taxi, DiDi, motorratón o patrulla de policía o paseo en carroza) |
| E | Hablar, entrar, comprar, reintentar |
| H, C, M | Pito o campana del triciclo, cámara, mapa |
| P | Cuadros por segundo y consumo |

También se puede jugar con control de Xbox, PlayStation o genérico, por USB o Bluetooth (`src/mando.js`). La lista de botones está en Configuración → Control o mando.

En la dirección se puede fijar `?calidad=minima|baja|media|alta|ultra`, `&hora=18.2` y `&clima=sol|lluvia`.

En celular aparecen controles táctiles.

## Qué se puede hacer

- **Dos modos:** historia, que empieza con $ 0, y juego libre, con $ 50.000 y la ciudad abierta.
- **Historia:** 63 misiones en veinte capítulos. Se empieza con una sola; las demás se abren al avanzar.
- **Armas:** machete, pistola, subfusil, escopeta, fusil y granadas, con recarga, cobertura y chaleco. Contiene violencia; la sangre se puede apagar en el menú.
- **Armas escondidas:** raqueta matamosquitos, chancla, palo de guadua, cauchera, escopeta hechiza, lanzavoladores y una espada en la Catedral.
- **Interiores:** Catedral, Teatro Municipal, Alcaldía, bancos, estadio, hospital, colegios, universidades, oficinas públicas, minimarkets, casas, tiendas de armas, peluquerías, almacenes de ropa y zapatos, concesionarios y tiendas de «Todo a $ 5.000». Por dentro son inventados.
- **Noche y servicios:** discotecas, un bar en segundo piso, comidas rápidas, repuestos para moto, spa, estudios de tatuaje y consultorios de odontología, oftalmología y psicología. En las discotecas hay un número acrobático en la pista cada dos minutos. Todos tienen algo que hacer y aparecen en misiones.
- **Aeropuerto:** al noroccidente, con terminal, pista y un avión que despega y aterriza. Su forma y distancia están adaptadas al borde del mapa.
- **Tráfico aéreo:** de vez en cuando cruzan jets altos con una estela que se ensancha y se borra, y aviones más bajos con luces de noche.
- **Rampas:** siete pistas que pagan saltos, volteretas y giros. En el aire, S y W dan la voltereta; A y D, el giro.
- **Disparar al volante:** Z y X apuntan a los lados y G dispara.
- **Guerra de barrios:** ocho zonas que se conquistan, dan renta y hay que defender.
- **Alkimia Pub Bar:** segundo piso frente al Cárdenas, con balcón a la calle en vivo; de noche toca una banda distinta cada vez.
- **Expreso Pradera:** pasa por la carrera 1 y la calle 42 entre las 6 a. m. y las 10 p. m.
- **Triciclo de mazamorra:** se vende por los barrios tocando la campana. Cada parque tiene al menos un vendedor ambulante: mango biche, chontaduro, cholado, limonada, fruta, agua de coco o helado, con máximo dos puestos por parque.
- **Policía:** cinco estrellas. Los agentes se bajan a detenerte; desde la cuarta llega un helicóptero. Si te atrapan sales de la estación con multa y sin armas. Hay agentes a pie y patrullas; robar un vehículo a la vista los pone detrás de ti. El uniforme azul noche, las patrullas y las motos siguen fotos de 2024 a 2026 (`src/uniforme.js`).
- **Retenes:** los guardas piden papeles, multan e inmovilizan con grúa. El vehículo se recupera en los patios.
- **Vehículos:** motos y carros inspirados en los más comunes del país, con nombres propios y sin logotipos. Se abollan poco a poco y tumban placas y árboles.
- **Radio:** señal en vivo de Olímpica Stereo, Boom FM, Blu Radio, La Mega, Radio Tiempo y Radio Swiss Classic, cuatro emisoras propias (salsa, cumbia, dembow y Bach) y opción de apagarla.
- **Hospital y droguerías** para curarse.
- **Propiedades:** siete casas donde se guarda la partida y diecinueve negocios que producen, repartidos por la ciudad; la plata se recoge al pasar por el frente.
- **Prestamista:** al subirse a la moto verde se cobran cuotas por la ciudad.
- **Trabajos:** taxi, motorratón, conductor DiDi y domicilios y paseos de turistas en la carroza del Parque Bolívar.
- **Taller y sucesos en la calle.**

La partida se guarda en el navegador (`localStorage`). La historia, las bandas, los personajes, los deudores y los negocios en venta son ficción.

## De dónde sale cada cosa

| Capa | Fuente | Licencia |
|---|---|---|
| Calles, nombres, sentidos, parques, canchas y parte de las cebras | [OpenStreetMap](https://www.openstreetmap.org/copyright), © sus colaboradores | ODbL |
| 105.323 edificios (de 107.402 en el catastro, con frentes recortados donde invadían la calzada): planta y número de pisos (× 3,2 m) | [Base catastral de Palmira 2024](https://www.datos.gov.co/d/pj73-4r57) | CC BY-SA 4.0 |
| Relieve, bosques y agua | Cartografía 1:10.000 del [IGAC](https://www.igac.gov.co/) (curvas de nivel interpoladas) | Datos abiertos IGAC |
| Cruces con semáforo | [Semaforización en Palmira](https://www.datos.gov.co/d/6hkg-wtby) | Datos abiertos |
| Barrios | [Siniestros viales](https://www.datos.gov.co/d/sjpx-eqfp) (CC BY-SA 4.0) y [siembra de árboles](https://www.datos.gov.co/d/ixdm-x3wd) de la Alcaldía, solo barrio y coordenadas, y OpenStreetMap. Los límites son aproximados | Datos abiertos |
| Comercios | OpenStreetMap y [Overture Maps](https://docs.overturemaps.org/attribution/) (2026-12) | ODbL / CDLA-Permissive 2.0 |
| Cordilleras | [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Mapzen, AWS) | Ver atribución |

### Qué es real y qué es inferido

- **Real:** trazado y nombres de las calles, huella y altura de los edificios, forma del terreno, cruces con semáforo, parques, comercios con nombre.
- **Inferido por reglas:** posición exacta de farolas y postes de semáforo (en el andén de cada cruce), carros estacionados, señales de PARE, muchas cebras, buena parte de los árboles, y el color y las ventanas de cada fachada.
- **Modelado a mano mirando fotos:** la Catedral, el Parque Bolívar y sus victorias, la torre de la Alcaldía, la Estación del Ferrocarril, los Bomberos y el arco y el obelisco del Parque La Factoría. Las medidas son aproximadas. La tribuna y las torres del estadio y el avión del Bosque Municipal no tuvieron foto de referencia.
- **Carrera 28:** el Cárdenas Centro, el Liceo Femenino y la ciclovía se modelaron mirando fotos de calle de [Mapillary](https://www.mapillary.com) (CC BY-SA). No se copian imágenes.
- **Calle 31 y carreras 27 y 28:** los frentes del centro (pisos, color y franja del aviso) se anotan casa por casa en `src/frentes.js`, y la iglesia del Carmen está en `src/iglesias.js`. La iglesia de La Trinidad y la Casa de la Cultura están en `src/trinidad.js`. Los frentes salen de mirar fotos de Mapillary; las tres piezas modeladas, de mirar la calle y fotos públicas como referencia, sin copiar imágenes.
- **Avisos de los negocios:** en la carrera 19 llevan el nombre, los colores, la forma y el dibujo del oficio que se ven en las fotos de 2021 (`src/avisos.js` y `src/avisos-datos.js`, hechos con `herramientas/avisos/`). Sin logos de marcas; si el nombre no se lee en la foto, el aviso va sin letras.
- **Vías con frentes por ambos lados:** calles 19, 27, 28, 29, 30 y 47, calle 31, calle 42 (con su muro de colores, en `src/muro42.js`), calle 57, carreras 1, 18, 19, 27, 28, 32 y 35, el contorno del Parque Bolívar y la avenida de Las Mercedes. Los colores y pisos salen de mirar fotos de calle de Mapillary y Google Street View (2013 a 2026) o del catastro; dentro de algunas cuadras el reparto casa por casa es aproximado. No se copian imágenes.
- **Menú y carga:** las tomas en movimiento están en `src/recorrido.js`; las fotos de `fotos/` son capturas del propio juego en ese mismo encuadre.
- **Fachadas:** el estilo (zócalos, antejardines, balcones, calados, andenes) se definió mirando Google Street View solo como referencia visual. No se copiaron fotos ni datos, y cada casa sigue siendo inventada. Las imágenes disponibles eran de 2013 a 2019.
- **Fotos de referencia** (no se incluyen en el juego): [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Palmira,_Valle_del_Cauca), de C arango, Martinduquea y Diego Carrejo Murillo, entre otros.
- El modelo de terreno de 5 m del IGAC no estuvo disponible (sus servidores fallaron o pidieron credencial), por eso el relieve viene de las curvas de nivel.

`src/sonido.js` ubica cada sonido en el mundo: dirección para cada oído, distancia, muros de por medio y eco según la calle o el salón. Las voces mandan sobre la acción, la radio y el ambiente. En Configuración se elige si se escucha con audífonos o con parlantes.

Detrás de vitrinas y ventanas hay cuartos simulados en el shader de fachadas (`src/materiales.js`): paredes, piso, techo, mostradores, mesas, cortinas y gente que se mueve, sin sumar geometría. La gente que se ve adentro es la misma de la calle: al arrancar se fotografían los personajes de pie y caminando y el shader usa esas imágenes (`src/dentro.js`). Son interiores inventados; solo la fachada y el aviso salen de fotos.

La casa de la abuela (fachada en `src/casabuela.js`, interior en `src/abuela.js`, cuadros en `src/laminas.js`) tiene sala, comedor, cocina, patio de ropas, baño y dos alcobas, con paredes divisorias. La distribución y los cuadros son inventados.

Llanogrande (`src/llanogrande.js`), Unicentro y el Hospital Raúl Orejuela (`src/emblemas.js`), la Clínica Palma Real, La Cometa, la galería central y Expreso Palmira (`src/emblemas2.js`), y la Alcaldía, la antigua Alcaldía, el Teatro Materón, el Éxito de la calle 29, el Palacio de Justicia y el Coliseo cubierto (`src/emblemas3.js`), las iglesias San Pedro y San Pablo y San Cayetano, los Bomberos, el Cementerio Central, el Súper Inter de Sembrador Plaza, Villa de las Palmas, la entrada del Batallón Codazzi, el SENA, la Universidad Nacional, Univalle, el teatro del Coliseo de Ferias y el estadio (`src/emblemas4.js`), el Bosque Municipal (`src/bosque.js`), y la Universidad Santiago de Cali, la UNAD, Metro, Súper Marden, el centro comercial La Estrella y el Parque del Azúcar (`src/emblemas5.js`) están modelados a mano mirando fotos con fecha de 2020 en adelante. Lo que no se ve en esas fotos, como las fachadas traseras y la mercancía de las vitrinas, es aproximado.

Los datos derivados de `datos/` conservan la licencia de su fuente (ODbL para OpenStreetMap, CC BY-SA 4.0 para el catastro). Personajes e historias son ficción. Los sonidos se sintetizan en el navegador, salvo las grabaciones de `datos/sonidos.bin`, recortadas y normalizadas para el juego:

- Disparos: [Gunshot sounds](https://opengameart.org/content/gunshot-sounds), de Vincent Sevedge. La página los publica como CC0 y la nota del archivo como [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/); se da el crédito.
- Recargas (CC0): [Gun reload sounds](https://opengameart.org/content/gun-reload-sounds), [Handgun reload](https://opengameart.org/content/handgun-reload-sound-effect) y [Shotgun reload](https://opengameart.org/content/shotgun-reload-sound-effects).
- Motor de carro (CC0): [Racing car engine sound loops](https://opengameart.org/content/racing-car-engine-sound-loops).

Las emisoras en vivo llegan de la señal pública de cada una y dependen de ella.

## Realismo y modelos propios

[REALISMO.md](REALISMO.md) explica la luz, los materiales, la conducción, las personas y los límites de rendimiento. [activos/LEEME.md](activos/LEEME.md) explica cómo agregar vehículos, personas y texturas en `.glb` y `.webp`.

## Desarrollo

```
npm run servir      # http://localhost:8123
```

`herramientas/1-edificios.mjs`, `2-ciudad.mjs` y `3-horizonte.mjs` convierten los datos de origen en los archivos de `datos/`. `4-personas.mjs` esculpe las personas y `5-postes.mjs` saca de la calzada los postes que el inventario ubica en ella (se ejecuta después de `2-ciudad.mjs`). `6-edificios.mjs` quita 599 construcciones que quedaban atravesadas sobre calles abiertas, `7-frentes.mjs` recorta los frentes que invaden la calzada, `8-barrios.mjs` ubica los barrios y `9-letreros.mjs` vuelve a pegar los letreros a su pared. `10-esquinas.mjs` marca como fachada toda pared que da a una vía, para que los esquineros la tengan por ambos lados. `11-andenes.mjs` ensancha los andenes y retira las casas que los tapaban; se corre una sola vez, después de `10-esquinas.mjs`. `9-letreros.mjs` va siempre de último: pega cada letrero a su pared, por debajo del techo y por delante del balcón. `14-repetidos.mjs` marca los edificios que el mapa base trae dos veces y separa las paredes que caen en el mismo plano, para que no parpadeen; se corre después de cambiar edificios o fichas.

En `src/`, `pintas.js` dibuja los grafitis, `jets.js` el tráfico aéreo, `combate.js` lleva las armas y los enemigos, `misiones.js` la historia, `vida.js` las propiedades, tiendas y sucesos, `helicoptero.js` el helicóptero, `salas.js` e `interiores.js` los interiores, `barrio.js` la guerra de barrios y los puestos, `golpe.js` el quinto capítulo y el triciclo, y `ropa.js` la ropa y los cortes. `capitulos.js` lleva los capítulos nuevos, `conduccion.js` el manejo, `motos.js` los modelos de motos y carros, `danos.js` los daños, `golpes.js` lo que se dobla o cae, `retenes.js` y `ronda.js` la autoridad, `negocios.js` los concesionarios, `viajes.js` los pasajeros, `campus.js` los colegios e instituciones, `calle.js` frenadas y corrillos, `murales.js` los grafitis y murales, `locales.js` discotecas, comidas, spa, tatuajes y consultorios, `aeropuerto.js` el aeropuerto, `rampas.js` las pistas, `activos.js` los modelos propios y `presupuesto.js` los límites.

Tipografías: Sedgwick Ave Display, Anton y Barlow Semi Condensed, servidas por [Google Fonts](https://fonts.google.com/) (OFL).

Personas de cerca: ocho modelos y sus animaciones de [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (MIT, © 2020 Microsoft; licencia en [activos/personajes/LICENCIA-ROCKETBOX.md](activos/personajes/LICENCIA-ROCKETBOX.md)), convertidos a `.glb` con texturas de 1024 px y sin huesos faciales. `src/elenco.js` dice quién usa cada uno y `src/figuras.js` los mueve. De lejos se dibujan las personas esculpidas por código, con la misma ropa.

La abuela está armada con piezas de [MakeHuman](https://github.com/makehumancommunity/makehuman) (CC0; licencia en [activos/personajes/LICENCIA-MAKEHUMAN.md](activos/personajes/LICENCIA-MAKEHUMAN.md)).

Librerías: [three.js](https://threejs.org/) (MIT) y [earcut](https://github.com/mapbox/earcut) (ISC).

Antes de publicar corre `node herramientas/version.mjs`: marca cada módulo con su huella para que el navegador no mezcle archivos viejos con nuevos.
