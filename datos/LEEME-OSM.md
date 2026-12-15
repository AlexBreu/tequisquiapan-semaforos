# Datos de OpenStreetMap

`osm-semaforos.json` y `osm-calles-tramo.json` contienen datos de © colaboradores de OpenStreetMap,
disponibles bajo la [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
Se consultaron el 14 de diciembre de 2026; `osm-escenografia.json` se regeneró el 15 de diciembre de 2026 con las correcciones de calles del autor. El mapa cambia: los semáforos del tramo se dibujaron en 2025
y no se comprobaron en campo. Los informes `01` a `06` son notas de investigación con sus fuentes y su nivel de certeza.

`osm-calles-sin-conectar.txt` lista las calles que en OSM terminan cerca de la carretera pero sin tocarla. La maqueta las prolonga en el dibujo; si de verdad se conectan, conviene unirlas al nodo de la calzada en OSM.

**Fusión por testimonio.** En OpenStreetMap V. Carranza al poniente del cruce 2 son dos vías de un solo sentido (way/418878645 entra, way/1444792118 sale), separadas hasta ~11 m. El autor afirma que en la realidad es una sola calle de doble sentido, así que `demo-3d/tools/preparar_osm.py` (lista `FUSIONES`) las une en su línea media solo para el dibujo y la simulación. OSM no se modificó y esa fusión no es una verificación.

`auditoria-calles.md` lo genera `demo-3d/tools/auditar-calles.mjs`: una tabla por cruce y lado con lo que simula la maqueta, lo que tiene OSM y las diferencias.

