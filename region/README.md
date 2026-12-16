# Tequisquiapan en grande

Maqueta 3D ligera (Three.js) con dos partes. **Propuesta ciudadana con datos de OpenStreetMap, no un estudio oficial.**

- **Corredor completo, solo dibujo:** la MEX 120 de San Nicolás a Ezequiel Montes (23,4 km), trazada como camino más corto sobre las vías de OSM. Sin autos ni simulación y con relieve plano. Los 6 semáforos con simulación están en [`../demo-3d/`](../demo-3d/).
- **Todas las calles del pueblo:** cobertura de etiquetas de OSM, conectividad, callejones, sentidos únicos, destinos, una señal de centralidad y propuestas conceptuales (ciclovías candidatas, banquetas y cruces a atender, calmado de tránsito).

Página: <https://alexbreu.github.io/tequisquiapan-semaforos/region/> · Datos duros: [`datos.html`](datos.html) y [`../datos/region/ESTUDIO-PUEBLO.md`](../datos/region/ESTUDIO-PUEBLO.md).

## Lo que NO hace
- No hay aforos ni orígenes-destino: **no afirma un «flujo perfecto»**. La centralidad es solo una señal.
- OSM casi no trae anchos, banquetas ni ciclovías: **no dice dónde cabe** una ciclovía o una banqueta más ancha. Los corredores se eligen por continuidad y destinos y quedan «requiere levantamiento de anchos».
- Todo lo propuesto es «propuesta conceptual con supuestos». Las cifras de diseño de ciclovías y banquetas no están verificadas en este proyecto y no se citan.

## Cómo se construye
```
cd datos/region
bash bajar.sh && python3 -I procesar_pueblo.py && python3 -I procesar_corredor.py \
  && python3 -I unir_stats.py && python3 -I generar_estudio.py
cd ../../region && ./build.sh        # usa three y esbuild de ../demo-3d/node_modules
```
Los datos que usa la página (`data/*.json`) se incrustan en `dist/app.js` (≈ 0,96 MB sin comprimir); no hay peticiones a terceros ni fuentes externas.

## Capturas de prueba
`tools/captura.sh salida.png "js" [ancho] [alto] [ms]` (con `WRAP=390x844` para marco móvil). Escapa `&`, `|` y `\` del JS; si aparece el cuadro rojo de error, la captura no sirve.

## Licencia
© 2026 Alejandro Breunesse Sánchez · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es). Mapa © colaboradores de OpenStreetMap, ODbL. Three.js: MIT (ver `AVISOS-DE-TERCEROS.md` de la raíz).
