# Semáforos de Tequisquiapan: propuesta ciudadana + maqueta 3D

Estudio y maqueta interactiva de los **6 cruces semaforizados** de la carretera de acceso norte de Tequisquiapan, Querétaro (MEX-120, 1.23 km): coordinación con onda verde, detección, botón peatonal, prioridad a ambulancias y un cruce peatonal a nivel junto a V. Carranza, donde hoy hay un puente peatonal.

**Ver en línea:** <https://alexbreu.github.io/tequisquiapan-semaforos/>

| | |
|---|---|
| ![Comparar antes y después](demo-3d/capturas/02-comparar-antes-despues.png) | ![Ambulancia y capa de ingeniería](demo-3d/capturas/03-ambulancia-y-capa-de-ingenieria.png) |

> **Lectura honesta.** Esto es una propuesta de un ciudadano, no un documento oficial ni un estudio firmado por un perito.
> No hay aforos ni tiempos actuales de los semáforos del tramo: las cifras son **escenarios con supuestos marcados**, y el estudio dice qué medición cambiaría cada una.
> El tramo es de la red federal (SICT); no se encontró convenio con el municipio, así que quién autoriza los cambios está **sin confirmar**.

## Qué hay

| Carpeta | Contenido |
|---|---|
| [`demo-3d/`](demo-3d/) | Maqueta en Three.js: geometría real de los 6 cruces, simulación de tráfico (IDM), controladores con fases, detección por lazos y cámaras, reloj común entre controladores, botón peatonal, preempción para ambulancia, puente retirable, pantalla dividida «referencia contra propuesta», diagrama espacio-tiempo y recorrido guiado. |
| [`estudio/`](estudio/) | Página del estudio (HTML de un solo archivo) y sus fuentes: `plantilla.html`, `construir_datos.py`, `armar.py`. |
| [`calculo/`](calculo/) | `calculo.py` (ciclo, verdes, saturación, colas, onda verde, ambulancias, costos) y `puente.py` (rodeo del puente y costo de capacidad de cada alternativa). Escriben `resultados.json` y `puente.json`. |
| [`datos/`](datos/) | Seis informes de investigación con fuentes y nivel de certeza (tránsito y jurisdicción, turismo y población, leyes y normas, geometría y emergencias, costos y fórmulas, puente peatonal), más las consultas a OpenStreetMap. |

## Lo que dice el cálculo, en corto

- Entre semana, con 1 050 veh/h por sentido, un ciclo común de **70 s** deja los cruces 1 a 5 en saturación 0.55 y el entronque con la QRO 200 en 0.72.
- El corredor se satura cerca de **1 600 a 1 700 veh/h** por sentido. Una fase protegida de izquierda lo baja a 1 250. El fin de semana (1 500) queda en 0.89 y la feria (2 150) se satura con cualquier plan de tiempo fijo.
- La preempción para ambulancias ahorra poco en la ruta más probable (2 a 8 s en el cruce 1) y más solo si cruza los 6 cruces; por eso va en la fase 4, después de coordinar y proteger al peatón.
- **Puente peatonal.** Un puente accesible exige de unos 230 a 380 m de recorrido (según elevación y pendiente), entre 4.8 y 7.6 veces el tiempo de cruzar a nivel. La NOM-004-SEDATU-2023 pide pasos a nivel donde hay semáforo, pero habla de *construir*, no de *retirar*. La propuesta es abrir primero una fase peatonal con botón y refugio, **contar** cuántos usan hoy el puente y solo entonces decidir con la SICT si se retira. Una fase peatonal dentro del cruce 2 cuesta unos 5 s de ciclo entre semana; un semáforo aparte en el sitio del puente quedaría dentro de la cola.

## Qué es dato, qué es supuesto y qué es ilustración

- **Dato:** semáforos y calles de OpenStreetMap, normas y leyes citadas con artículo, cifras públicas de turismo y tránsito.
- **Supuesto:** flujos por escenario, 8 % de vueltas a la izquierda, tope de espera peatonal de 60 s, velocidad de progresión de 45 km/h, ubicación y altura del puente (tomadas de una imagen de mapa; falta una foto o una visita).
- **Ilustración:** en la maqueta, los lazos, las cámaras, los mensajes entre controladores, el botón y la ambulancia muestran la *lógica* de control. La «referencia» es el mismo plan con desfases al azar y sin detección, peatón ni preempción; **no es el estado actual**.

## Correrlo

```bash
# maqueta 3D (se abre desde cualquier servidor estático o directo desde el archivo)
cd demo-3d
npm install
npm run build        # genera dist/app.js
npm test             # 30 comprobaciones del simulador
python3 -m http.server 8000   # abrir http://localhost:8000/

# estudio (necesita Python 3 y numpy)
cd calculo && python3 calculo.py && python3 puente.py    # ~1 min
cd ../demo-3d && python3 tools/exportar_planes.py        # actualiza los planes de la maqueta
cd ../estudio && python3 construir_datos.py && python3 armar.py
```

## Datos y atribución

- Datos de OpenStreetMap en `datos/`: © colaboradores de OpenStreetMap, [ODbL](https://opendatacommons.org/licenses/odbl/1-0/).
- Este repositorio todavía no declara una licencia de uso para el código ni para el texto.
- Esta propuesta no usa escudos, logotipos ni membretes de ninguna dependencia y no habla en nombre de ninguna.
