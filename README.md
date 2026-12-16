# Semáforos de Tequisquiapan: propuesta ciudadana + maqueta 3D

Estudio y maqueta interactiva de los **6 cruces semaforizados** de la carretera de acceso norte de Tequisquiapan, Querétaro (MEX-120, 1.23 km): coordinación con onda verde, detección, botón peatonal, prioridad a ambulancias y un cruce peatonal a nivel junto a V. Carranza, donde hoy hay un puente peatonal.

**Ver en línea:** <https://alexbreu.github.io/tequisquiapan-semaforos/>

| | |
|---|---|
| ![La curva del primer cruce y las calles reales](demo-3d/capturas/01-curva-y-escenografia.png) | ![Flecha de izquierda, lazos y cámaras](demo-3d/capturas/03-flecha-de-izquierda-y-lazos.png) |
| ![Comparar antes y después](demo-3d/capturas/02-comparar-antes-despues.png) | ![Paso superior de la QRO 200 sobre el entronque](demo-3d/capturas/04-paso-superior-qro200.png) |

> **Lectura honesta.** Esto es una propuesta de un ciudadano, no un documento oficial ni un estudio firmado por un perito.
> No hay aforos ni tiempos actuales de los semáforos del tramo: las cifras son **escenarios con supuestos marcados**, y el estudio dice qué medición cambiaría cada una.
> El tramo es de la red federal (SICT); no se encontró convenio con el municipio, así que quién autoriza los cambios está **sin confirmar**.

## Qué hay

| Carpeta | Contenido |
|---|---|
| [`demo-3d/`](demo-3d/) | Maqueta en Three.js sobre la geometría de OpenStreetMap (la curva de la carretera, las calles, el paso superior de la QRO 200): simulación de tráfico (IDM), bahías y flecha de vuelta a la izquierda, controladores con fases, detección por lazos y cámaras, reloj común entre controladores, botón peatonal, preempción para ambulancia, puente retirable, pantalla dividida «referencia contra propuesta», modo «Tu trayecto» (un mismo auto cruza los 6 semáforos con y sin la propuesta, con cámara que lo sigue, en entre semana, fin de semana o feria), diagrama espacio-tiempo y un recorrido guiado que arranca solo (20 pasos en pantalla grande y 14 en celular, donde se omiten el puente, el botón peatonal, el refugio, el entronque y el antes/después). |
| [`estudio/`](estudio/) | Página del estudio (HTML de un solo archivo) y sus fuentes: `plantilla.html`, `construir_datos.py`, `armar.py`. |
| [`calculo/`](calculo/) | `calculo.py` (ciclo, verdes, saturación, colas, onda verde, ambulancias, costos) y `puente.py` (rodeo del puente y costo de capacidad de cada alternativa). Escriben `resultados.json` y `puente.json`. |
| [`datos/`](datos/) | Seis informes de investigación con fuentes y nivel de certeza (tránsito y jurisdicción, turismo y población, leyes y normas, geometría y emergencias, costos y fórmulas, puente peatonal), más las consultas a OpenStreetMap. |

## Lo que dice el cálculo, en corto

La base es **flecha de izquierda protegida** en las bahías que marca OpenStreetMap (norte y sur a la vez, al inicio del ciclo). Es el dicho de un ciudadano y **está por confirmar** con un cronómetro; las izquierdas permitidas quedan como sensibilidad.

- Entre semana, con 1 050 veh/h por sentido, un ciclo común de **80 s** deja los cruces 1 a 5 en saturación 0.66 a 0.68 y el entronque con la QRO 200 en 0.85.
- **El fin de semana (1 500 veh/h) queda al límite con flechas:** cabe sin fase peatonal con un ciclo de 115 s (saturación 0.94) y se satura (1.11) con fase peatonal en dos etapas y un tope de espera de 60 s, que es un supuesto. Coincide con la fila que se reporta. La feria (2 150) llega a 1.6. Con las izquierdas permitidas el fin de semana quedaría en 0.89.
- **Inicio anticipado del verde de paso** (solo en la maqueta, el cálculo del estudio no lo incluye): si solo un sentido pide flecha de izquierda, la recibe junto con su verde de paso y el otro sentido arranca después. Medido con la versión anterior de la maqueta (antes de simular las calles laterales), con los mismos autos: entre semana el trayecto al norte bajaba de ~191 a ~173 s y el fin de semana de ~383 a ~257 s. Con la versión actual (propuesta completa contra referencia, 10 trayectos por sentido, mismos autos, con las calles laterales y los accesos del lado este simulados; volúmenes supuestos): entre semana ~163 s contra ~236 s al norte y ~199 contra ~294 al sur (la propuesta gana 10 de 10 en los dos sentidos); en fin de semana al sur ~253 contra ~363 (10 de 10), mientras que al norte el corredor está al límite: de 10 trayectos terminan 8 en 25 min simulados, ~350 contra ~381 s y la propuesta gana 4 de esos 8; en feria al sur ~280 contra ~316 (gana 9 de 10) y al norte la red se satura (terminan 3 de 10; la propuesta gana 2 de esos 3). Se puede apagar en el panel («Verde de paso con la flecha»).
- El corredor se satura cerca de **1 250 veh/h** por sentido con flecha (1 450 sin proteger al peatón; 1 600 con izquierdas permitidas; 1 100 si gira 15 %).
- La preempción para ambulancias ahorra poco en la ruta más probable (3 a 15 s en el cruce 1) y más solo si cruza los 6 cruces; por eso va en la fase 4, después de coordinar y proteger al peatón.
- **Puente peatonal.** Un puente accesible exige de unos 230 a 380 m de recorrido (según elevación y pendiente), entre 4.8 y 7.1 veces el tiempo de cruzar a nivel (con espera escalonada ideal, un supuesto). La NOM-004-SEDATU-2023 pide pasos a nivel donde hay semáforo, pero habla de *construir*, no de *retirar*. La propuesta es abrir primero una fase peatonal con botón y refugio, **contar** cuántos usan hoy el puente y solo entonces decidir con la SICT si se retira. Una fase peatonal dentro del cruce 2 no cuesta ciclo entre semana (de 85 a 80 s), pero el fin de semana pasa la saturación de 0.94 a 1.11; un semáforo aparte en el sitio del puente quedaría dentro de la cola.

## Qué es dato, qué es supuesto y qué es ilustración

- **Dato:** semáforos y calles de OpenStreetMap, normas y leyes citadas con artículo, cifras públicas de turismo y tránsito.
- **Supuesto:** flujos por escenario, 8 % de vueltas a la izquierda, tope de espera peatonal de 60 s, velocidad de progresión de 45 km/h, ubicación y altura del puente (tomadas de una imagen de mapa; falta una foto o una visita), y que cada bahía de izquierda tenga flecha en el orden descrito.
- **Generado, no real:** las casas, los comercios y los árboles de la maqueta. OpenStreetMap casi no tiene contornos de edificios en esta zona, así que se generan sobre las calles reales (los hoteles, el súper, la gasolinera, las escuelas y la iglesia sí están en su lugar, pero con forma genérica).
- **Ilustración:** en la maqueta, los lazos, las cámaras, los mensajes entre controladores, el botón y la ambulancia muestran la *lógica* de control. Las calles laterales de cada semáforo (una por cada carril real de OSM, torcidas solo en el dibujo para entrar como en el mapa) **sí están simuladas**; en V. Carranza el poniente es una sola calle de doble sentido (OpenStreetMap la trae como dos vías de un solo sentido; la fusionamos en el dibujo por testimonio) y sus autos giran al norte o al sur, y el oriente llega por Lázaro Cárdenas, del norte o del sur (mitad y mitad, supuesto), y solo se incorpora al norte. Los **accesos del lado este** sin semáforo (diez calles y accesos de servicio de OSM que desembocan en la calzada norte, `GEO.acc`: siete con entrada y nueve con salida) también están simulados: derecha-adentro y derecha-afuera, con aceptación de hueco en el carril exterior (cortesía tras 30 s). Que la calzada norte tenga camellón continuo es un supuesto tomado del dibujo; los volúmenes (20 a 40 veh/h de entrada por acceso entre semana, hasta 32 a 64 en feria, y salidas del mismo orden) son un **supuesto** sin aforo, y las cifras de trayecto dependen de ellos, y la auditoría revisa que cada uno tenga su rebaje de banqueta pavimentado. Los autos de las demás calles (unos 170) son **relleno decorativo**: no están simulados ni cuentan en ninguna medida. Las proporciones de giro y el flujo del oriente de V. Carranza son supuestos sin medir. La «referencia» es el mismo plan con desfases sorteados (el sorteo más cercano al promedio de 24, para no depender de una tirada rara) y sin detección, peatón ni preempción; **no es el estado actual**.

## Correrlo

```bash
# maqueta 3D (se abre desde cualquier servidor estático o directo desde el archivo)
cd demo-3d
npm install
npm run build        # genera dist/app.js
npm test             # 40 comprobaciones: tiempos del estudio, bahías y flecha, curva de la carretera
python3 -m http.server 8000   # abrir http://localhost:8000/

# estudio (necesita Python 3 y numpy)
cd calculo && python3 calculo.py && python3 puente.py    # ~1 min
cd ../demo-3d && python3 tools/exportar_planes.py        # actualiza los planes de la maqueta
cd ../estudio && python3 construir_datos.py && python3 armar.py

# paisaje: la línea de la carretera, calles y paso superior salen de un recorte de OpenStreetMap
# (API 0.6 /map, bbox del tramo; sin datos personales) -> demo-3d/src/geo.js y datos/osm-escenografia.json
cd ../demo-3d && python3 tools/preparar_osm.py mapa.osm
```

## Datos y atribución

- Datos de OpenStreetMap en `datos/`: © colaboradores de OpenStreetMap, [ODbL](https://opendatacommons.org/licenses/odbl/1-0/).
- **Licencia:** © 2026 Alejandro Breunesse Sánchez, [CC BY-NC-ND 4.0](LICENSE): se puede compartir completo y con crédito, sin fines comerciales y sin modificarlo. Para otros usos, pide permiso abriendo un issue. No protege las ideas generales, solo esta obra. Material de terceros en [AVISOS-DE-TERCEROS.md](AVISOS-DE-TERCEROS.md).
- Esta propuesta no usa escudos, logotipos ni membretes de ninguna dependencia y no habla en nombre de ninguna.

## Auditoría de las calles

`node demo-3d/tools/auditar-calles.mjs` revisa **lo que se dibuja** (no OpenStreetMap contra sí mismo): que cada extremo de cada calle toque la calzada, otra calle o sea un fin real; que no haya cintas encimadas; que cada auto lateral vaya sobre una calle dibujada; y escribe `datos/auditoria-calles.md`, una tabla por cruce y lado con lo que tiene la simulación, lo que tiene OpenStreetMap y las diferencias. Lo que no puede comprobar: que la calle dibujada sea la real (solo que empalma con el mapa) y los giros de los cruces 3 a 6.
