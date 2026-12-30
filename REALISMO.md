# Las cinco capas de realismo

## 1. Luz y arte
- Luz de sol y cielo según la hora; los reflejos salen del mismo cielo (IBL generado, sin HDRI de terceros).
- Curva ACES, exposición automática y color sobrio: la saturación baja más en los tonos ya intensos (`src/post.js`).
- Regla contra el plástico, en `MATE` de `src/materiales.js`: la rugosidad de lo que es mate varía con la mugre y nunca baja de 0,30; el metal no pasa de 0,85.
- Sombra de contacto bajo carros y personas en todas las calidades; oclusión de pantalla en alta y ultra.

## 2. Materiales
- `parche()` es el shader base. Los mapas del mundo van en una sola textura: normal en RG, claridad en B y rugosidad en A.
- `tx2()` mezcla dos muestras giradas y de distinta escala para que asfalto y andenes no se repitan a la vista.
- `uMoj` moja todo a la vez: charcos y reflejo en el piso, ropa más oscura, piel y pintura más lisas.
- Texturas propias: ver [activos/LEEME.md](activos/LEEME.md).

## 3. Vehículos (`src/conduccion.js`)
- **Carro:** dos ejes con límite de agarre, peso que pasa adelante al frenar y atrás al acelerar, freno de mano que suelta la cola y contravolante suave.
- **Moto:** el manubrio pide inclinación y la inclinación hace girar. Frenar en plena curva quita ángulo.
- Cinco marchas; el eléctrico no tiene caja. El sonido y el tablero usan la misma marcha.
- Cada rueda lee la altura del piso; la carrocería va aparte sobre un resorte con amortiguador (`postura` en `src/simula.js`). El choque usa una caja, no la malla.
- El tráfico y la policía usan un modelo más barato.

## 4. Personas
- Estados: caminar, detenerse, esquivar, huir, caer, levantarse. Los brazos y la cabeza pasan de un gesto a otro en 0,38 s.
- Miran al carro que casi los golpea, al que pasa rápido o a quien tienen cerca. A alta velocidad, no todos alcanzan a esquivar.
- La ropa cambia según la zona: parque, centro, campus y barrio (`ropaZona` en `src/gente.js`).
- Importación de `.glb` con retargeting por nombre de hueso (`src/activos.js`).

## 5. Rendimiento (`src/presupuesto.js`)

| Calidad | Llamadas de dibujo | Triángulos por cuadro |
|---|---|---|
| Mínima | 300 | 1,2 M |
| Baja | 340 | 1,6 M |
| Media | 620 | 2,8 M |
| Alta | 900 | 4,2 M |
| Ultra | 1.300 | 7,0 M |

- La ciudad se carga por bloques alrededor del jugador, y lo repetido se dibuja por instancias.
- Personas con tres niveles de detalle (4,5 m y 16 m, 17 huesos). Los carros pierden bajos y vidrios desde 55 m, y no se dibujan detrás de la cámara.
- Si un cuadro se pasa del techo, esas distancias se acortan solas. Si aun así va lento, baja la calidad.
- La tecla P muestra el consumo frente al techo.
