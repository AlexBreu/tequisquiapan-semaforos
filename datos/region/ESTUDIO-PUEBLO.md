# Tequisquiapan en grande: corredor y red de calles (datos duros)

*Propuesta ciudadana, no estudio oficial. © 2026 Alejandro Breunesse Sánchez · CC BY-NC-ND 4.0. Mapa © colaboradores de OpenStreetMap (ODbL).*

## 1. Qué es y qué no es

Este capítulo acompaña a la maqueta [Tequisquiapan en grande](index.html). Reúne dos cosas:

- **El corredor completo, solo dibujo:** la carretera MEX 120 desde San Nicolás, por Tequisquiapan, hasta Ezequiel Montes. No hay simulación de tránsito en este tramo; los 6 semáforos con simulación están en la [maqueta de semáforos](../demo-3d/) y en el [estudio](../estudio/).
- **Un análisis de todas las calles del pueblo** hecho con OpenStreetMap, y varias **propuestas conceptuales** (ciclovías candidatas, banquetas y cruces a atender, calmado de tránsito).

**No contiene aforos ni orígenes y destinos, ni anchos de calle medidos.** Por eso no afirma un «flujo perfecto» ni dice dónde cabe una ciclovía o una banqueta más ancha. Lo que sí hace es ordenar lo que se sabe y señalar qué hay que medir primero.

Cómo leer las etiquetas: **MEDIDO** = sale directo de OSM (conteos, longitudes, conectividad). **SEÑAL** = cálculo sobre OSM sin datos de tránsito. **PROPUESTA** = criterio de diseño aplicado a OSM, con supuestos.

## 2. Fuentes y fecha

- OpenStreetMap vía Overpass API, base del 2026-12-16. Se bajaron todas las vías `highway` de un recuadro de unos 9 × 9 km alrededor del pueblo, los destinos (escuelas, salud, mercados, terminal, parques, hoteles, deportivos, pasos peatonales y semáforos) y las vías primarias a terciarias, poblaciones, usos de suelo, edificios y agua entre San Nicolás y Ezequiel Montes.
- Para dibujar la mancha urbana de San Nicolás y Ezequiel Montes se bajaron además sus calles locales.
- Marco local: x = este, y = norte, en metros, con origen en el nodo `place=town` «Tequisquiapan».
- Las poblaciones que no tienen contornos de edificios en OSM (casi todo Ezequiel Montes) se muestran solo por su trama de calles. No se generó ninguna casa. El relieve es plano: la maqueta no usa elevación.

## 3. Corredor: distancias medidas sobre OSM

La ruta se trazó como el **camino más corto sobre el grafo de vías primarias a terciarias** de OSM entre las poblaciones, no a mano. Resultó ser la MEX 120 en 23,2 km de 23,4 km. La ruta pasa a 0 m de los semáforos.

| Tramo | Por la carretera | En línea recta |
|---|---|---|
| San Nicolás → semáforos | 7,3 km | – |
| semáforos → Ezequiel Montes | 16,1 km | – |
| San Nicolás → centro de Tequisquiapan | – | 7,1 km |
| centro de Tequisquiapan → Ezequiel Montes | – | 15,9 km |
| San Nicolás → Ezequiel Montes | 23,4 km | 21,4 km |

Distancias en orden de magnitud: San Nicolás queda a unos **7 km** del centro de Tequisquiapan y Ezequiel Montes a unos **16 km** (en línea recta). La carretera pasa a 701 m del centro del pueblo. El punto `place` de San Nicolás está a 214 m de la vía más cercana y el de Ezequiel Montes a 36 m; la ruta empieza y termina en esas vías.

## 4. Qué dicen las etiquetas de OSM sobre las calles del pueblo (MEDIDO)

Recorte de 3,6 km alrededor del centro: 1 938 tramos y 397 km de vías (todas las clases, incluidos caminos y andadores).

| Etiqueta | Tramos con ella | % de la longitud |
|---|---|---|
| name (nombre) | 856 | 50,7 % |
| width (ancho) | 126 | 16,8 % |
| lanes (carriles) | 163 | 20,1 % |
| maxspeed (velocidad máxima) | 155 | 19,7 % |
| surface (superficie) | 104 | 16,5 % |
| oneway (un sentido) | 212 | 15,1 % |
| sidewalk (banqueta, clave exacta) | 0 | 0,0 % |
| sidewalk:* o cycleway:* (variantes) | 2 (0,6 km) | 0,15 % |
| cycleway (clave exacta) / highway=cycleway | 0 / 0 | 0 % |
| lit (alumbrado) | 0 | 0,0 % |

Cobertura de ancho y velocidad por clase de vía (% de la longitud de la clase):

| Clase | km | Con ancho | Con velocidad máx. |
|---|---|---|---|
| residential | 233,2 | 2 % | 5 % |
| unclassified | 71,1 | 18 % | 18 % |
| primary | 24,1 | 100 % | 100 % |
| tertiary | 16,7 | 62 % | 80 % |
| track | 16,0 | 0 % | 0 % |
| secondary | 15,9 | 89 % | 89 % |
| service | 12,4 | 5 % | 8 % |
| path | 4,5 | 0 % | 0 % |
| footway | 1,4 | 0 % | 0 % |
| pedestrian | 1,1 | 15 % | 15 % |

**Consecuencia:** las calles locales (residenciales y sin clasificar) casi no traen ancho. Sin ancho no se puede decir dónde cabe una ciclovía confinada, una banqueta más ancha o un carril de estacionamiento que quitar. Los corredores propuestos se eligen por **continuidad y destinos** y quedan marcados **«requiere levantamiento de anchos»**. En OSM hay 42 tramos peatonales mapeados (2,5 km), y solo 2 pasos peatonales y 15 semáforos como nodos.

## 5. Estructura de la red (MEDIDO)

- Red para autos (primaria a residencial, sin servicio ni caminos) dentro de 3,2 km: 306 km, 4 119 tramos entre intersecciones.
- **Conectividad:** 100 % forma una sola red; islas desconectadas dentro del análisis: 0.
- **Callejones sin salida:** 382 extremos de calle local (largo medio del último tramo: 66 m). Pueden ser cierres reales o huecos de mapeo; no se separan sin recorrerlos.
- **Sentidos únicos:** 58,6 km con `oneway=yes`. 9 tramos (1,2 km) no tienen otra calle de sentido contrario a menos de 130 m: par roto o mapeo incompleto, a revisar en campo. **No se propone invertir ninguna calle**: harían falta aforos.
- **Carretera:** la MEX 120 pasa a 701 m del centro, tiene 24,1 km dentro del recorte y 134 calles desembocan en ella; la QRO 200 suma 15,9 km.
- **Destinos en OSM** (44): 15 hotel, 2 plaza, 8 parque, 1 comercio, 1 atractivo, 2 terminal, 1 salud, 3 mercado, 8 escuela, 3 deporte. La lista es incompleta.

## 6. Señal: centralidad de la red (SEÑAL, no aforo)

Se calculó cuántos de los caminos más cortos entre puntos de la red pasan por cada tramo (algoritmo de Brandes con 260 orígenes al azar, semilla fija). Los tramos con valor alto son los que quedan «en medio». **Esto no es flujo:** no usa población, empleo, destinos reales ni conteos. Sirve para decidir dónde conviene medir primero, no para decir dónde hay más tránsito.

## 7. Propuestas conceptuales con supuestos (PROPUESTA)

### 7.1 Ciclovías candidatas
- **Método:** caminos más cortos entre escuelas, salud, mercados, terminal, plaza, parques, hoteles y deportivos, con costo 1 en calles locales, 1,9 en terciarias y 6–8 en vías secundarias y primarias (se evitan, pero se pueden cruzar), y penalización a caminos de tierra. Cada destino se une al centro y a sus 2 vecinos más cercanos por la red.
- **Resultado:** 29,2 km candidatos, de los cuales 2,5 km sirven a 4 o más trayectos (troncales) y 4,5 km van por vía terciaria o mayor (requieren separación física o ruta alterna).
- **Límite principal:** solo el 22 % del trazo tiene ancho en OSM. **Requiere levantamiento de anchos** y de pendientes antes de hablar de tipo de ciclovía (carril confinado, ciclocalle, vía compartida).

### 7.2 Banquetas y cruces
- **Criterio:** prioridad a las calles a ≤220 m de escuelas, salud, mercados, terminal y plaza, más toda vía terciaria o mayor: 55,6 km.
- **Cruces a revisar:** 61 cruces de esas calles con vías mayores; 51 sin paso peatonal ni semáforo mapeado (a menos de 25 m) en OSM.
- **Límite:** al no existir etiquetas de banqueta, **el déficit real no se puede medir** con estos datos; esta capa solo prioriza dónde levantarlo. Que un cruce no aparezca como «paso peatonal» en OSM no prueba que no exista.

### 7.3 Calmado de tránsito
- **Criterio:** calles locales a ≤150 m de escuelas, salud y mercados, o a ≤350 m de la plaza: 12,7 km candidatos a 30 km/h con medidas físicas.
- **Norma verificada en este proyecto:** LGMSV art. 49-III: 30 km/h en entorno escolar en vías primarias; 20 km/h en hospitales. Para calles locales la cifra de 30 km/h es **propuesta**; hoy OSM trae 43 tramos con `maxspeed` ≤ 30.

### 7.4 La carretera dentro del pueblo
LGMSV art. 37: la vía federal o estatal que entra a zona urbana «deberá adaptar su vocación, velocidad y diseño» a quienes ahí habitan. La coordinación de los 6 semáforos es una pieza de esa adaptación; el estudio principal calcula esa parte.

## 8. Normas usadas (verificadas en [datos/03-leyes-normas.md](../datos/03-leyes-normas.md))

- LGMSV (DOF 17-may-2022; ref. 29-dic-2023): art. 6 (jerarquía: peatones, ciclistas, transporte público, mercancías, particulares), 35-V (intersecciones seguras «especialmente» para peatones), 37 (vía federal o estatal en zona urbana), 49-III (velocidades).
- **No verificadas aquí y por eso no citadas:** manuales de diseño de ciclovías y banquetas (por ejemplo, anchos mínimos o tipo de infraestructura según velocidad y volumen). Antes de diseñar hay que buscarlas y leerlas.
- Contraste ya señalado en el estudio: el Reglamento de Tequisquiapan (art. 48) fija 80 km/h en vías primarias y 60 en secundarias cuando no hay señal, y la LGMSV (49-III) 50 km/h en avenidas primarias.

## 9. Limitaciones

1. OSM es una captura voluntaria: falta información y hay errores de conexión. Todo lo «medido» es «según OSM».
2. Sin aforos ni origen-destino no hay flujo; la centralidad no lo sustituye.
3. Sin anchos no hay diseño: ni dónde cabe infraestructura ni de qué tipo.
4. Los destinos y los radios de influencia (150, 220 y 350 m) son criterios míos, no normas.
5. La centralidad usa una muestra de orígenes: el orden de las calles de valor medio puede cambiar con otra semilla.
6. El análisis cubre 3,2 km a la redonda; las colonias periféricas y las comunidades cercanas no están completas.
7. La jurisdicción (federal, estatal o municipal) de cada vía no está confirmada; cualquier cambio en la carretera exige autorización de quien corresponda.

## 10. Qué medir primero (petición de datos)

1. **Levantamiento de anchos** de calzada, banquetas y camellones en los corredores candidatos y en el entorno de escuelas, mercados y terminal.
2. **Conteos clasificados** (autos, bicis, peatones) por cuarto de hora en 8 o 10 puntos: los dos extremos de la carretera, la plaza, un cruce escolar y 2 calles de la troncal ciclista.
3. **Encuesta breve de origen-destino** a quien se mueve a pie y en bici hacia la plaza, el mercado y las escuelas.
4. **Constancia de jurisdicción** de la MEX 120 y de la QRO 200 en su paso urbano.

## 11. Reproducir

```
cd datos/region
bash bajar.sh                     # baja de Overpass (crudo/, no se publica)
python3 -I procesar_pueblo.py     # cobertura, red, centralidad, capas
python3 -I procesar_corredor.py   # ruta y capas del corredor
python3 -I unir_stats.py
python3 -I generar_estudio.py     # este capítulo y region/datos.html
cd ../../region && ./build.sh     # compila la maqueta
```
