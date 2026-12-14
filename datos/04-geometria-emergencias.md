# Tequisquiapan, corredor MEX 120: geometría, emergencias y entorno

Fecha de análisis: 2026-12-14. Fuente: datos OSM (osm-semaforos.json y osm-calles-tramo.json, más una descarga completa con la API de OSM en un radio de ~2.5 km). OSM es colaborativo: todo lo de abajo es lo que el mapa dice, no lo que hay en campo. CSV: `cruces.csv` (misma carpeta).

**Método.** overpass-api.de respondió "queries permanently banned" (no lo eludí); los espejos fallaron o exigen lista blanca. Usé la API 0.6 de OSM (4 teselas de ~2.5 km, equivale a un volcado completo), Photon/Nominatim y el demo de OSRM para rutas (estimadas).

## 1. Lista definitiva de cruces y distancias

Distancias a lo largo del eje (calzada NB, centro a centro de cada cruce):

| # | Cruce | Dist. al anterior | Acumulada |
|---|---|---|---|
| 1 | Niños Héroes / H. Dunant | origen | 0 |
| 2 | V. Carranza / L. Cárdenas | 322 m | 322 |
| 3 | Juárez Poniente | 117 m | 439 |
| 4 | Lucio Blanco / Col. Militar | 220 m | 659 |
| 5 | Á. Obregón (5A) + Hacienda Grande (5B, +34 m) | 224 m | 883 |
| 6 | Entronque QRO 200 (4 nodos en 2 pares a 23 m) | 350 m desde 5A (339 al par S, 305 desde 5B) | ~1,233 |

El corredor de 1.2 km se confirma. El 3 está a 117 m del 2 (no ~110).

**Nodo 1205699931 (5B): es otra pata, no el mismo nodo.** Está 34 m al norte de los semáforos de Obregón, sobre la calzada NB únicamente, y controla la calle Hacienda Grande de la Asunción (pata oriente, 2 carriles). Obregón tiene pata solo al poniente. Son dos accesos desfasados: un cruce escalonado. Con 34 m entre líneas de alto (~5 vehículos de cola), conviene tratarlo como un solo complejo coordinado (5A+5B), pero confirmar en campo si comparten controlador.

## 2. Geometría por cruce (tags OSM)

**Calzadas.** La carretera es un par de vías oneway (NB al oriente, SB al poniente) con separación entre ejes de 10.6 m (cruce 1), 15.3, 14.5, 15.8, 14.5 y 18.6/18.1 m (cruce 6). Camellón, isleta, barrera o bordillo: NO ETIQUETADO. En cada cruce OSM modela un enlace corto de dos sentidos que atraviesa la separación, lo que indica abertura para giros y cruces vehiculares.

**Carriles por aproximación** (tag `lanes` + `turn:lanes`). Las cuñas de 3 carriles (izq|recto|recto) miden 67-95 m antes del alto:

| Cruce | NB | SB |
|---|---|---|
| 1 | 2 (sin turn:lanes) | 3 (cuña 67 m; 3 carriles desde el cruce 2) |
| 2 | 3 (inicia ~95 m antes) | 2 (recto\|recto) |
| 3 | 3 | 3 |
| 4 | 3 | 3 |
| 5A | 3 | 2 (sin turn:lanes) |
| 5B | 2 | sin semáforo |
| 6 | 3 en el par S; 2 en el N | 2 |

Carriles de salida: 2. La calidad de estos datos es incierta: `width=10` se repite en todo, también en vías de 2 y de 3 carriles, y no concuerda con la separación medida en el cruce 1.

**Velocidad.** MEX 120 está etiquetada a 50 km/h en todo el tramo urbano. Pasa a 80 km/h a ~84 m al sur del cruce 1 (SB) y ~81 m (NB), y a ~34 m al norte del cruce 6 en SB y ~28 m en NB. Es decir, la aproximación SB al entronque entra de 80 km/h a 50 km/h solo 34 m antes del primer alto (por tags; señalización real NO VERIFICADA). Al sur del cruce 1 hay `traffic_calming=bump` en ambas calzadas, a ~85-115 m. Laterales: 30 km/h (Niños Héroes 40, H. Dunant 20); conectores del cruce 6: 40 (EB) y 30 (WB).

**Tipo y laterales.**

1. **Cruce 1.** E: Calle Niños Héroes (2 carriles, dos sentidos). O: calle de servicio sin nombre ni carriles. H. Dunant entra por el E a ~45 m al norte, sin semáforo en OSM. Pemex a 59 m, Hotel Villa 12 a 62 m y terminal de autobuses a 132 m.
2. **Cruce 2.** Cruz. O: V. Carranza (1 carril; restricción OSM: desde el poniente solo giro a la derecha hacia SB). E: tramo corto a Av. L. Cárdenas.
3. **Cruce 3.** Cruz. O: Juárez Poniente solo como salida (oneway). E: par de sentidos únicos, 1 carril cada uno.
4. **Cruce 4.** Cruz. E: Col. Militar (2 carriles, dos sentidos). O: Lucio Blanco solo salida.
5. **Cruce 5.** 5A es T poniente (Obregón solo salida) y 5B es T oriente (ver arriba).
6. **Cruce 6.** QRO 200 cruza en **puente** (layer=1) sin semáforo. Los 4 semáforos regulan dos cruces a nivel de MEX 120 por conectores oneway de 2 carriles: EB al sur (nodos 0048/4579) y WB al norte (4581/4580), a 23 m entre sí. Todos los giros a la derecha tienen enlace libre de 1 carril a 30 km/h (sin semáforo). Los semáforos rigen los giros a la izquierda y el paso a través. Hay dos `tertiary_link` que parecen retornos en U (uno por lado). Cada calzada de MEX 120 pasa dos líneas de alto separadas por ~23 m.

**Ancho de cruce peatonal: ESTIMACIÓN, no medida.** Fórmula: separación entre ejes + (ancho NB + ancho SB)/2, con 3.3 m por carril (supuesto). Resultado, de calzada a calzada:

| Cruce | Ancho estimado |
|---|---|
| 1 | ~19 m |
| 2 | ~24 m |
| 3 | ~24 m |
| 4 | ~26 m |
| 5A | ~23 m |
| 5B (pata E) | ~7 m |
| 6 | ~27 m (par S), ~25 m (par N) |

Error probable ±3 m. Si hay refugio central no está etiquetado.

**Peatones: casi todo falta.**

- Ninguno de los 15 nodos de semáforo lleva `crossing=*`, `button_operated` ni dirección.
- Ninguna banqueta (`sidewalk`) etiquetada en MEX 120. Solo hay `sidewalk:both` en Niños Héroes oriente y en Mariano Matamoros.
- Un único paso peatonal: footway `crossing` (way 1011065674) con dos nodos `highway=crossing` sin tipo, a 113 m al sur del cruce 6 y ~220 m al norte del 5A. No está en un semáforo.
- Sin `lit`, acotamientos ni paradas de autobús etiquetadas.

## 3. Emergencias y entorno (radio ~2.5 km del corredor)

**Hallazgo principal: OSM casi no tiene servicios de emergencia aquí.** En todo el radio no hay `amenity=hospital`, `fire_station`, `police` ni `townhall`, ni Cruz Roja, tránsito o presidencia. Es un vacío del mapa, no prueba de que no existan.

Lo que sí hay en OSM:

- **Protección Civil Municipal** (relación 17644373, ~20.5143,-99.9025): ~680 m al SO del cruce 1, fuera del corredor.
- **Clínica sin nombre ni operador** (nodo 10888596797): a ~50 m al E del cruce 3. Urgencias NO VERIFICADO.

Fuentes externas, sin verificar y posiblemente desactualizadas:

- **Cruz Roja delegación Tequisquiapan.** Directorio Sección Amarilla: Henry Dunant 4 (la calle que entra a MEX 120 a 45 m al N del cruce 1). Posición exacta NO VERIFICADA.
- **"Hospital Tequisquiapan"** (privado, Ezequiel Montes 221, según Doctoralia): ubicación NO VERIFICADA.
- **Hospital IMSS en Tequisquiapan:** solo proyecto (Diario de Querétaro, mayo 2025), no existe aún.
- **Seguridad Pública y Tránsito, Bomberos Voluntarios:** existen según prensa; domicilio NO ENCONTRADO.

**Hospitales regionales** (en OSM, sobre MEX 120 al sur, a ~20-23 km):

- **IMSS HGZ 3 de San Juan del Río**, `emergency=yes`: 20.4 km desde la plaza, ~23 min.
- **Hospital General de SJR**: 23.2 km, ~27 min. Urgencias NO etiquetadas en OSM.
- **Cruz Roja y Bomberos de SJR** (20.388,-99.985): los más cercanos mapeados.
- **Hospital General de Cadereyta** (24/7 por tag): 29 km, ~35 min.
- Hospital en Ezequiel Montes: NO ENCONTRADO en OSM.

**Cruces que cruzaría una ambulancia** (OSRM, vehículo normal; ESTIMADO, sin considerar prioridad ni reglas de semáforo):

| Origen | Hacia SJR (sur) | Hacia el norte (Ezequiel Montes/Cadereyta) |
|---|---|---|
| Plaza / centro (proxy del municipio) | solo cruce 1 | cruces 2 a 6 (entra por Matamoros, entre 1 y 2) |
| Cruz Roja (Henry Dunant) | solo cruce 1 | los 6 |
| Clínica (cruce 3) | cruces 2 y 1 | 3 al 6 (inferido, no ruteado) |
| Protección Civil | ninguno (sale por el sur de la zona) | los 6 (inferido) |
| Hotel Real de TX / zona E del 5 | cruces 4, 3, 2 y 1 | 5B y 6 |
| Norte del corredor (>cruce 6) | los 6 | n/a |

Con rumbo sur, el cruce 1 es el cuello de botella común; con rumbo norte la ruta pasa por 5 o 6 cruces consecutivos.

**Accesos.** La 57D no está en el radio. Por OSRM: MEX 120 al SO hasta SJR (~15-20 km) para la 57D hacia México; hacia Querétaro, QRO 200 al O (cruce 6) y QRO 4 hasta la 57D (~47 km); Ezequiel Montes a ~17 km al N por MEX 120 (pasa los 6 cruces).

**Entorno cercano al corredor** (sensibles para fase peatonal):

- Escuelas (tag sin nombre): a 135 y 227 m al poniente del cruce 2, a 368 m y 520 m, y UAQ Campus Tequisquiapan a 564 m al SO del cruce 1.
- Guarderías (Mapo Kids, Castores) a ~500-530 m al E del cruce 5.
- Hoteles: Villa 12 (62 m del cruce 1), Real de TX (196 m del 5), Río Tequisquiapan (349 m), Best Western (470 m); capacidad NO ETIQUETADA.
- Gasolineras: Pemex en el cruce 1 (59 m) y Pemex ES 12523 a 1.8 km al N del cruce 6.
- Mercado Artesanal (787 m) y Plaza Tequisquiapan con parroquia (~690-710 m al E del cruce 3, por Juárez Poniente).

## 4. Verificación de que los cruces existen

- Los 15 nodos existen en OSM (primera versión entre 2011 y 2016; versión actual v3-v6). Los semáforos se renderizan en el mapa estándar de OSM (revisé 3 teselas z18: cruces 1, 5 y 6, con las patas y la escalonada 5A/5B tal como en los datos).
- **Límite de la verificación:** no pude ver imagen de campo ni Street View. 14 de 15 nodos fueron editados por última vez el 2025-10-25 (changeset 173772776, comentario "«… 2025 Update 7» (usuario del proyecto)", imagen Esri), y el 2025-12-07 hubo un arreglo de ways superpuestas en el cruce 2/3 (changeset 175612210). Esto sugiere que la geometría actual es edición reciente del propio equipo, no una verificación independiente. Recomiendo confirmar en campo: cruce escalonado 5A/5B, el número de carriles, los pasos peatonales y las limitaciones de giro.

## 5. Además FALTA

Fases, ciclos y coordinación semafórica; carriles de la pata O del cruce 1 y de Hacienda Grande; ancho real de calzadas; aforos.
