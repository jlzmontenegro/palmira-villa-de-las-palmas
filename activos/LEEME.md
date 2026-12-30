# Cómo meter modelos y texturas propias

El juego genera todo por código. Si un modelo o una textura aparece en `manifiesto.json`, reemplaza lo generado; si falla o no está, el juego sigue con lo suyo.

Usa solo archivos tuyos o con licencia que permita publicarlos, sin logotipos de marcas.

## Carpetas

```
activos/
  manifiesto.json
  materiales/<nombre>/<nombre>_BaseColor.webp
                      <nombre>_Normal.webp      (OpenGL, Y hacia arriba)
                      <nombre>_Roughness.webp
                      <nombre>_AO.webp
  vehiculos/<tipo>.glb
  personajes/<nombre>.glb
  animaciones/<nombre>.glb
```

Nombres de material del mundo: `asfalto`, `anden`, `tierra`, `ladrillo`, `teja`. Solo `BaseColor` es obligatorio, y aporta el detalle claro y oscuro: el tono lo pone el juego para que cada cuadra varíe. Esas superficies nunca son metálicas, por eso no llevan mapa Metallic. En los `.glb` sí se usan los cinco mapas.

## Manifiesto

```json
{
  "materiales": {"asfalto": {"lado": 1024, "ext": "webp", "media": 135}},
  "vehiculos": [{"tipo": "sedan", "archivo": "vehiculos/sedan.glb", "giro": 0}],
  "personajes": [{"tipo": "joven", "archivo": "personajes/joven1.glb", "alto": 1.74,
                  "velocidad": {"caminar": 1.4, "correr": 4.6}}],
  "animaciones": [{"archivo": "animaciones/base.glb",
                   "nombres": {"Idle": "quieto", "Walk": "caminar", "Run": "correr", "Talk": "conversar"}}]
}
```

- **Vehículos:** frente hacia +Z, piso en Y = 0. Las ruedas son nodos aparte: `rueda_di`, `rueda_dd`, `rueda_ti`, `rueda_td`. En las motos, el nodo `horquilla` gira con el manubrio. El cuerpo de choque es siempre el del juego, no la malla.
- **Tipos de vehículo:** los de `TIPOS` en `src/vehiculos.js` (`sedan`, `hatch`, `logan`, `cross`, `elec`, `lujo`, `pulso`, `ct`…).
- **Tipos de persona:** `joven`, `gorra`, `estud`, `vecino`, `senor`, `mujer`, `flaca`, `senora`, `chica`. Con varios modelos del mismo tipo, se reparten.
- **Esqueleto:** nombres de Mixamo, con o sin el prefijo `mixamorig`. De las animaciones compartidas solo se copian los giros, así cada cuerpo conserva sus proporciones.
- **Texturas del `.glb`:** KTX2/Basis o WebP, y mallas con Meshopt si se quiere.

## Nombres de material dentro del `.glb`

| Si el nombre contiene | Se convierte en |
|---|---|
| `pintura`, `paint` | Pintura automotriz con barniz; toma el color del vehículo |
| `vidrio`, `glass` | Vidrio oscuro y liso |
| `llanta`, `caucho`, `tire` | Caucho mate |
| `piel`, `skin` | Piel con luz suave en los bordes |
| `metal`, `cromo`, `rin` | Conserva su metalness |
| Cualquier otro | Mate, con metalness máximo de 0,1 |

## Límites

| | Triángulos | Textura | Huesos | Materiales |
|---|---|---|---|---|
| Protagonista | 45.000 | 2048 | 75 | 4 |
| Persona cercana (hasta 8) | 15.000 | 1024 | 55 | 2 |
| Vehículo cercano (hasta 6) | 30.000 | 1024 | | 8 |

Al pasarse, la consola del navegador avisa con el nombre del archivo.
El protagonista todavía no se puede reemplazar por un `.glb`.
