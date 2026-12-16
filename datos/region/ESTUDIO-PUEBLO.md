# Tequisquiapan en grande: corredor y red de calles (datos duros)

*Propuesta ciudadana, no estudio oficial. © 2026 Alejandro Breunesse Sánchez · CC BY-NC-ND 4.0. Mapa © colaboradores de OpenStreetMap (ODbL).*

## 1. Qué es y qué no es

Este capítulo acompaña a la maqueta [Tequisquiapan en grande](https://alexbreu.github.io/tequisquiapan-semaforos/region/). Reúne dos cosas:

- **El corredor completo, solo dibujo:** la carretera MEX 120 desde San Nicolás, por Tequisquiapan, hasta Ezequiel Montes. No hay simulación de tránsito en este tramo; los 6 semáforos con simulación están en la [maqueta de semáforos](https://alexbreu.github.io/tequisquiapan-semaforos/demo-3d/) y en el [estudio](https://alexbreu.github.io/tequisquiapan-semaforos/estudio/).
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

Recorte de 3,6 km alrededor del centro: 1 932 tramos y 356 km de vías (todas las clases, incluidos caminos y andadores). Las longitudes se recortan por segmento: solo cuenta lo que cae dentro del radio.

**Lo que importa para ciclovías y banquetas son las calles locales** (residential, unclassified, living_street: 286,0 km, 1 609 tramos): solo el **3,8 %** de su longitud trae ancho, 7,4 % carriles, 6,6 % velocidad máxima y 7,4 % superficie. En el total de vías el ancho llega a 11,8 %, pero casi todo es carretera y caminos.

| Etiqueta | Tramos con ella | % de la longitud |
|---|---|---|
| name (nombre) | 855 | 50,7 % |
| width (ancho) | 125 | 11,8 % |
| lanes (carriles) | 162 | 15,5 % |
| maxspeed (velocidad máxima) | 154 | 15,0 % |
| surface (superficie) | 103 | 11,6 % |
| oneway (la clave; 209 tramos dicen `yes` y 3 `no`) | 212 | 13,8 % |
| sidewalk (banqueta, clave exacta) | 0 | 0,0 % |
| sidewalk:* o cycleway:* (variantes) | 2 (0,6 km) | 0,17 % |
| cycleway (clave exacta) / highway=cycleway | 0 / 0 | 0 % |
| lit (alumbrado) | 0 | 0,0 % |

Cobertura de ancho y velocidad por clase de vía (% de la longitud de la clase):

| Clase | km | Con ancho | Con velocidad máx. |
|---|---|---|---|
| residential | 228,7 | 2 % | 5 % |
| unclassified | 57,1 | 11 % | 12 % |
| tertiary | 16,2 | 61 % | 79 % |
| primary | 13,2 | 100 % | 100 % |
| service | 12,4 | 5 % | 8 % |
| track | 12,0 | 0 % | 0 % |
| secondary | 9,1 | 80 % | 80 % |
| path | 4,5 | 0 % | 0 % |
| footway | 1,4 | 0 % | 0 % |
| pedestrian | 1,1 | 15 % | 15 % |

**Los anchos que hay parecen valores por defecto:** de 125 vías con `width` en el recorte, 90 valen exactamente 10 m y 21 exactamente 6 m, lo que apunta a valores puestos por costumbre y no a mediciones.

**Consecuencia:** las calles locales casi no traen ancho. Sin ancho no se puede decir dónde cabe una ciclovía confinada, una banqueta más ancha o un carril de estacionamiento que quitar. Los corredores propuestos se eligen por **continuidad y destinos** y quedan marcados **«requiere levantamiento de anchos»**. En OSM hay 42 tramos peatonales mapeados (2,5 km), y solo 2 pasos peatonales y 15 semáforos como nodos.

## 5. Estructura de la red (MEDIDO)

- Red para autos (primaria a residencial, sin servicio ni caminos) dentro de 3,2 km: 306 km. El grafo completo del recuadro tiene 4 119 aristas (tramos entre intersecciones); dentro de ese radio hay 3 795. Aquí «tramo» es un trozo de vía OSM y «arista» un trozo entre dos intersecciones.
- **Conectividad:** 100 % forma una sola red; islas desconectadas dentro del análisis: 0.
- **Callejones sin salida:** 382 extremos de calle local que no conectan con otra calle para autos en OSM (largo medio del último tramo: 66 m). No cuenta caminos, andadores ni accesos de servicio. De ellos, 26 quedan a menos de 12 m de otra calle sin tocarla (**SEÑAL**: umbral mío; probable hueco de mapeo); el resto pueden ser cierres reales. La conectividad se calcula por coordenadas compartidas, así que una calle que cruza a otra sin nodo común no se toma por conectada.
- **Sentidos únicos:** 34,1 km con `oneway=yes` (sin contar las vías primarias ni los enlaces; recortado por segmento). 10 tramos (1,3 km) no tienen otra calle de sentido contrario a menos de 130 m (**SEÑAL**: umbral mío, no medición): par roto o mapeo incompleto, a revisar en campo. **No se propone invertir ninguna calle**: harían falta aforos.
- **Carretera:** la MEX 120 pasa a 701 m del centro. Dentro del recorte tiene unos 6,6 km de eje (13,2 km sumando sus dos calzadas) y 43 cruces con calles (residenciales, sin clasificar, terciarias y secundarias; **sin contar accesos de servicio**; las dos calzadas de un mismo cruce se cuentan una vez). La QRO 200 suma 9,1 km.
- **Destinos en OSM** (39): 13 hotel, 1 comercio, 3 deporte, 8 escuela, 1 atractivo, 2 mercado, 7 parque, 1 plaza, 2 terminal, 1 salud. La lista es incompleta.

## 6. Señal: centralidad de la red (SEÑAL, no aforo)

Se calculó cuántos de los caminos más cortos entre puntos de la red pasan por cada tramo (algoritmo de Brandes con 260 orígenes al azar, semilla fija). Los tramos con valor alto son los que quedan «en medio». **Esto no es flujo:** no usa población, empleo, destinos reales ni conteos. Sirve para decidir dónde conviene medir primero, no para decir dónde hay más tránsito.

## 7. Propuestas conceptuales con supuestos (PROPUESTA)

### 7.1 Ciclovías candidatas
- **Método:** caminos más cortos entre escuelas, salud, mercados, terminal, plaza, parques, hoteles y deportivos, con costo 1 en calles locales, 1,9 en terciarias y 6–8 en vías secundarias y primarias (se evitan, pero se pueden cruzar), y penalización a caminos de tierra. Cada destino se une al centro y a sus 2 vecinos más cercanos por la red.
- **Resultado:** 29,4 km candidatos, de los cuales 2,5 km tienen peso ≥ 4 (troncales; cada destino aporta 1 al trayecto hacia el centro y 0,5 a cada uno de sus 2 vecinos). 4,5 km van por vía terciaria o mayor, donde habría que definir el tratamiento; 0,6 km van por vías secundarias o primarias, y 0,6 km van sobre la MEX 120, incluido un tramo continuo de unos 410 m.
- **Límite principal:** solo el 22 % del trazo tiene ancho en OSM. **Requiere levantamiento de anchos** y de pendientes antes de hablar de tipo de ciclovía (carril confinado, ciclocalle, vía compartida).

### 7.2 Banquetas y cruces
- **Criterio:** prioridad a las calles a ≤220 m de escuelas, salud, mercados, terminal y plaza, más toda vía terciaria o mayor: 55,5 km. De ellos, 12,7 km son MEX 120 y otras primarias (sumando las dos calzadas), 8,0 km secundarias, 15,8 km terciarias y solo 19,0 km son calles locales a ≤220 m de destinos sensibles.
- **Cruces a revisar:** 45 nodos de cruce entre calles de las capas de banquetas y de ciclovías y vías terciarias o mayores, agrupados a 30 m para que las dos calzadas de la MEX 120 cuenten una vez (60 sin agrupar); 41 sin paso peatonal ni semáforo mapeado (a menos de 25 m) en OSM.
- **Límite:** al no existir etiquetas de banqueta, **el déficit real no se puede medir** con estos datos; esta capa solo prioriza dónde levantarlo. Que un cruce no aparezca como «paso peatonal» en OSM no prueba que no exista.

### 7.3 Calmado de tránsito
- **Criterio:** calles locales a ≤150 m de escuelas, salud y mercados, o a ≤350 m de la plaza: 12,6 km. Los radios son criterio mío, no norma.
- **Lo que ordena la ley.** LGMSV art. 49: la Federación, los estados y los municipios «deberán incluir en sus reglamentos de tránsito» como medidas mínimas (III): a) 20 km/h en zonas de hospitales, asilos, albergues y casas hogar; b) 20 km/h en zonas y entornos escolares en vías secundarias y calles terciarias (hasta 30 km/h en vías primarias y carreteras); c) **30 km/h en calles secundarias y calles terciarias**; d) 50 km/h en avenidas primarias sin acceso controlado. Los incisos a) y b) se adicionaron en el DOF del 08-05-2023 (el texto consultado incluye la reforma de 29-dic-2023). La ley manda que los reglamentos lo adopten; no fija por sí sola el límite en la calle. Art. 35-VI (pacificación): el diseño geométrico debe considerar una velocidad de diseño de **30 km/h máxima** para calles secundarias y terciarias, y enumera medidas físicas (ampliar banquetas, reducir secciones de carril, mobiliario, pavimentos especiales, desviar el eje de la trayectoria, dispositivos de reducción de velocidad).
- **Supuesto de interpretación:** el texto de la LGMSV no define «secundaria» ni «terciaria» (art. 3). La NOM-004-SEDATU-2023 sí (4.61.3): la vía terciaria tiene «un carácter estrictamente local» (también «vía local») y su tabla 7 da 30 km/h como límite. Aquí se asume que las calles locales (OSM `residential`, `living_street`) son las «terciarias». Las `unclassified` podrían ser colectoras (secundarias) y no se separaron. Falta confirmarlo con la clasificación vial local. (Esta definición la leí en el PDF de la NOM publicado por PAOT; no es el texto del DOF.)
- **Qué muestra la capa:** dónde esos 30 y 20 km/h tendrían que verse con diseño, no solo con letreros. Hoy OSM trae 43 tramos con `maxspeed` ≤ 30.
- **Contraste:** el Reglamento de Tequisquiapan, según se cita en el estudio principal (art. 48: 80 km/h en primarias y 60 en secundarias sin señal), **no está verificado aquí** y parece no estar armonizado con los 50 y 30 km/h del art. 49-III. Tampoco se resuelve aquí.

### 7.4 La carretera dentro del pueblo
LGMSV art. 37 (4.º párrafo): la vía federal o estatal que entra a zona urbana «deberá adaptar su vocación, velocidad y diseño» a quienes ahí habitan. La coordinación de los 6 semáforos es una pieza de esa adaptación; el estudio principal calcula esa parte.

## 8. Normas usadas (leídas en el texto de la ley; ver también [datos/03-leyes-normas.md](https://github.com/AlexBreu/tequisquiapan-semaforos/blob/main/datos/03-leyes-normas.md))

- LGMSV (DOF 17-may-2022; texto consultado con reforma de 29-dic-2023): art. 6 (jerarquía: peatones, ciclistas, transporte público, mercancías, particulares), 35-V (intersecciones seguras «especialmente» para peatones), 35-VI (pacificación: velocidad de diseño de 30 km/h máx. en calles secundarias y terciarias), 37 (vía federal o estatal en zona urbana), 49-III (velocidades mínimas que deben incluir los reglamentos, ver 7.3; incisos a y b: DOF 08-05-2023), y NOM-004-SEDATU-2023 4.61.3 y tabla 7 (definición de vía terciaria).
- **No verificadas aquí y por eso no citadas:** manuales de diseño de ciclovías y banquetas (por ejemplo, anchos mínimos o tipo de infraestructura según velocidad y volumen). Antes de diseñar hay que buscarlas y leerlas.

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
