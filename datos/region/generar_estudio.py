#!/usr/bin/env python3
"""Genera ESTUDIO-PUEBLO.md y ../../region/datos.html («Datos duros») a partir de cobertura.json, analisis.json y ruta.json.
Todas las cifras salen de los JSON; el texto solo las acomoda. Uso: python3 -I generar_estudio.py"""
import json, os, re, html

A = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(A, "..", "..", "region")
cob = json.load(open(os.path.join(A, "cobertura.json")))
an = json.load(open(os.path.join(A, "analisis.json")))
ru = json.load(open(os.path.join(A, "ruta.json")))
base_ts = json.load(open(os.path.join(A, "crudo/pueblo_vias.json")))["osm3s"]["timestamp_osm_base"][:10]

def f(n, d=0):
    from decimal import Decimal, ROUND_HALF_UP
    q = Decimal(str(n)).quantize(Decimal(1) if d == 0 else Decimal("1." + "0" * d), rounding=ROUND_HALF_UP)
    txt = f"{q:,.{d}f}"
    return txt.replace(",", "§").replace(".", ",").replace("§", " ")
g = cob["global"]; cl = cob["por_clase"]
sv = cob["variantes_sidewalk_cycleway"]
dest = an["destinos"]
loc = cob["locales"]
ciclo, banq, cal, sent, car, red = an["ciclo"], an["banquetas"], an["calmado"], an["sentidos"], an["carretera"], an["red"]
rl = ru["lugares"]; rk = ru["recta_km"]

MD = f"""# Tequisquiapan en grande: corredor y red de calles (datos duros)

*Propuesta ciudadana, no estudio oficial. © 2026 Alejandro Breunesse Sánchez · CC BY-NC-ND 4.0. Mapa © colaboradores de OpenStreetMap (ODbL).*

## 1. Qué es y qué no es

Este capítulo acompaña a la maqueta [Tequisquiapan en grande](https://alexbreu.github.io/tequisquiapan-semaforos/region/). Reúne dos cosas:

- **El corredor completo, solo dibujo:** la carretera MEX 120 desde San Nicolás, por Tequisquiapan, hasta Ezequiel Montes. No hay simulación de tránsito en este tramo; los 6 semáforos con simulación están en la [maqueta de semáforos](https://alexbreu.github.io/tequisquiapan-semaforos/demo-3d/) y en el [estudio](https://alexbreu.github.io/tequisquiapan-semaforos/estudio/).
- **Un análisis de todas las calles del pueblo** hecho con OpenStreetMap, y varias **propuestas conceptuales** (ciclovías candidatas, banquetas y cruces a atender, calmado de tránsito).

**No contiene aforos ni orígenes y destinos, ni anchos de calle medidos.** Por eso no afirma un «flujo perfecto» ni dice dónde cabe una ciclovía o una banqueta más ancha. Lo que sí hace es ordenar lo que se sabe y señalar qué hay que medir primero.

Cómo leer las etiquetas: **MEDIDO** = sale directo de OSM (conteos, longitudes, conectividad). **SEÑAL** = cálculo sobre OSM sin datos de tránsito. **PROPUESTA** = criterio de diseño aplicado a OSM, con supuestos.

## 2. Fuentes y fecha

- OpenStreetMap vía Overpass API, base del {base_ts}. Se bajaron todas las vías `highway` de un recuadro de unos 9 × 9 km alrededor del pueblo, los destinos (escuelas, salud, mercados, terminal, parques, hoteles, deportivos, pasos peatonales y semáforos) y las vías primarias a terciarias, poblaciones, usos de suelo, edificios y agua entre San Nicolás y Ezequiel Montes.
- Para dibujar la mancha urbana de San Nicolás y Ezequiel Montes se bajaron además sus calles locales.
- Marco local: x = este, y = norte, en metros, con origen en el nodo `place=town` «Tequisquiapan».
- Las poblaciones que no tienen contornos de edificios en OSM (casi todo Ezequiel Montes) se muestran solo por su trama de calles. No se generó ninguna casa. El relieve es plano: la maqueta no usa elevación.

## 3. Corredor: distancias medidas sobre OSM

La ruta se trazó como el **camino más corto sobre el grafo de vías primarias a terciarias** de OSM entre las poblaciones, no a mano. Resultó ser la MEX 120 en {f(ru["refs_km"].get("MEX 120", 0), 1)} km de {f(ru["ruta_km"], 1)} km. La ruta pasa a {f(ru["pasa_a_m_de_semaforos"])} m de los semáforos.

| Tramo | Por la carretera | En línea recta |
|---|---|---|
| San Nicolás → semáforos | {f(ru["por_ruta_km"]["San Nicolás → semáforos"], 1)} km | – |
| semáforos → Ezequiel Montes | {f(ru["por_ruta_km"]["semáforos → Ezequiel Montes"], 1)} km | – |
| San Nicolás → centro de Tequisquiapan | – | {f(rk["San Nicolás → centro de Tequisquiapan"], 1)} km |
| centro de Tequisquiapan → Ezequiel Montes | – | {f(rk["centro de Tequisquiapan → Ezequiel Montes"], 1)} km |
| San Nicolás → Ezequiel Montes | {f(ru["ruta_km"], 1)} km | {f(rk["San Nicolás → Ezequiel Montes"], 1)} km |

Distancias en orden de magnitud: San Nicolás queda a unos **7 km** del centro de Tequisquiapan y Ezequiel Montes a unos **16 km** (en línea recta). La carretera pasa a {f(car["distancia_centro_a_mex120_m"])} m del centro del pueblo. El punto `place` de San Nicolás está a {f(ru["ancla_san_nicolas_m"])} m de la vía más cercana y el de Ezequiel Montes a {f(ru["ancla_ezequiel_m"])} m; la ruta empieza y termina en esas vías.

## 4. Qué dicen las etiquetas de OSM sobre las calles del pueblo (MEDIDO)

Recorte de {f(cob["radio_m"] / 1000, 1)} km alrededor del centro: {f(cob["n_tramos"])} tramos y {f(cob["km_total"])} km de vías (todas las clases, incluidos caminos y andadores). Las longitudes se recortan por segmento: solo cuenta lo que cae dentro del radio.

**Lo que importa para ciclovías y banquetas son las calles locales** (residential, unclassified, living_street: {f(loc["km"], 1)} km, {f(loc["n"])} tramos): solo el **{f(loc["width"], 1)} %** de su longitud trae ancho, {f(loc["lanes"], 1)} % carriles, {f(loc["maxspeed"], 1)} % velocidad máxima y {f(loc["surface"], 1)} % superficie. En el total de vías el ancho llega a {f(g["width"]["pct_long"], 1)} %, pero casi todo es carretera y caminos.

| Etiqueta | Tramos con ella | % de la longitud |
|---|---|---|
| name (nombre) | {f(g["name"]["tramos"])} | {f(g["name"]["pct_long"], 1)} % |
| width (ancho) | {f(g["width"]["tramos"])} | {f(g["width"]["pct_long"], 1)} % |
| lanes (carriles) | {f(g["lanes"]["tramos"])} | {f(g["lanes"]["pct_long"], 1)} % |
| maxspeed (velocidad máxima) | {f(g["maxspeed"]["tramos"])} | {f(g["maxspeed"]["pct_long"], 1)} % |
| surface (superficie) | {f(g["surface"]["tramos"])} | {f(g["surface"]["pct_long"], 1)} % |
| oneway (un sentido) | {f(g["oneway"]["tramos"])} | {f(g["oneway"]["pct_long"], 1)} % |
| sidewalk (banqueta, clave exacta) | {f(g["sidewalk"]["tramos"])} | {f(g["sidewalk"]["pct_long"], 1)} % |
| sidewalk:* o cycleway:* (variantes) | {f(sv["tramos"])} ({f(sv["km"], 1)} km) | {f(sv["pct_long"], 2)} % |
| cycleway (clave exacta) / highway=cycleway | {f(g["cycleway"]["tramos"])} / {f(cob["highway_cycleway_n"])} | 0 % |
| lit (alumbrado) | {f(g["lit"]["tramos"])} | {f(g["lit"]["pct_long"], 1)} % |

Cobertura de ancho y velocidad por clase de vía (% de la longitud de la clase):

| Clase | km | Con ancho | Con velocidad máx. |
|---|---|---|---|
""" + "\n".join(f"| {k} | {f(v['km'], 1)} | {f(v['width'])} % | {f(v['maxspeed'])} % |" for k, v in sorted(cl.items(), key=lambda kv: -kv[1]["km"]) if v["km"] >= 1) + f"""

**Consecuencia:** las calles locales casi no traen ancho. Sin ancho no se puede decir dónde cabe una ciclovía confinada, una banqueta más ancha o un carril de estacionamiento que quitar. Los corredores propuestos se eligen por **continuidad y destinos** y quedan marcados **«requiere levantamiento de anchos»**. En OSM hay {f(cob["footway_pedestrian_n"])} tramos peatonales mapeados ({f(cob["footway_pedestrian_km"], 1)} km), y solo {f(an["banquetas"]["cruces_mapeados_osm"])} pasos peatonales y {f(an["banquetas"]["semaforos_mapeados_osm"])} semáforos como nodos.

## 5. Estructura de la red (MEDIDO)

- Red para autos (primaria a residencial, sin servicio ni caminos) dentro de {f(an["radio_analisis_m"] / 1000, 1)} km: {f(red["km_motorizada_recorte"])} km, {f(red["aristas"])} tramos entre intersecciones.
- **Conectividad:** {f(red["pct_componente_principal"])} % forma una sola red; islas desconectadas dentro del análisis: {f(red["islas_en_analisis"])}.
- **Callejones sin salida:** {f(an["sin_salida"]["n"])} extremos de calle local que no conectan con otra calle para autos en OSM (largo medio del último tramo: {f(an["sin_salida"]["km_medio"])} m). No cuenta caminos, andadores ni accesos de servicio. De ellos, {f(an["sin_salida"]["a_menos_de_12m_de_otra_calle"])} quedan a menos de 12 m de otra calle sin tocarla (probable hueco de mapeo); el resto pueden ser cierres reales. La conectividad se calcula por coordenadas compartidas, así que una calle que cruza a otra sin nodo común no se toma por conectada.
- **Sentidos únicos:** {f(sent["km_oneway_yes"], 1)} km con `oneway=yes` (sin contar las vías primarias ni los enlaces; recortado por segmento). {f(sent["n_sin_par"])} tramos ({f(sent["km_sin_par_cercano"], 1)} km) no tienen otra calle de sentido contrario a menos de 130 m: par roto o mapeo incompleto, a revisar en campo. **No se propone invertir ninguna calle**: harían falta aforos.
- **Carretera:** la MEX 120 pasa a {f(car["distancia_centro_a_mex120_m"])} m del centro. Dentro del recorte tiene unos {f(car["mex120_km_eje_aprox_en_recorte"], 1)} km de eje ({f(car["mex120_km_suma_de_calzadas_en_recorte"], 1)} km sumando sus dos calzadas) y {f(car["cruces_con_calles_sin_servicio"])} cruces con calles (residenciales, sin clasificar, terciarias y secundarias; **sin contar accesos de servicio**; las dos calzadas de un mismo cruce se cuentan una vez). La QRO 200 suma {f(car["qro200_km_en_recorte"], 1)} km.
- **Destinos en OSM** ({f(sum(dest.values()))}): """ + ", ".join(f"{v} {k}" for k, v in dest.items()) + f""". La lista es incompleta.

## 6. Señal: centralidad de la red (SEÑAL, no aforo)

Se calculó cuántos de los caminos más cortos entre puntos de la red pasan por cada tramo (algoritmo de Brandes con {f(an["centralidad"]["fuentes_muestreadas"])} orígenes al azar, semilla fija). Los tramos con valor alto son los que quedan «en medio». **Esto no es flujo:** no usa población, empleo, destinos reales ni conteos. Sirve para decidir dónde conviene medir primero, no para decir dónde hay más tránsito.

## 7. Propuestas conceptuales con supuestos (PROPUESTA)

### 7.1 Ciclovías candidatas
- **Método:** caminos más cortos entre escuelas, salud, mercados, terminal, plaza, parques, hoteles y deportivos, con costo 1 en calles locales, 1,9 en terciarias y 6–8 en vías secundarias y primarias (se evitan, pero se pueden cruzar), y penalización a caminos de tierra. Cada destino se une al centro y a sus 2 vecinos más cercanos por la red.
- **Resultado:** {f(ciclo["km_candidata"], 1)} km candidatos, de los cuales {f(ciclo["km_troncal_uso_ge_4"], 1)} km sirven a 4 o más trayectos (troncales). {f(ciclo["km_en_via_terciaria_o_mayor"], 1)} km van por vía terciaria o mayor (requieren separación física o ruta alterna), y de ellos {f(ciclo["km_en_secundaria_o_primaria"], 1)} km por vías secundarias o primarias, a las que el trazo solo recurre para cruzar.
- **Límite principal:** solo el {f(ciclo["pct_con_ancho"])} % del trazo tiene ancho en OSM. **Requiere levantamiento de anchos** y de pendientes antes de hablar de tipo de ciclovía (carril confinado, ciclocalle, vía compartida).

### 7.2 Banquetas y cruces
- **Criterio:** prioridad a las calles a ≤220 m de escuelas, salud, mercados, terminal y plaza, más toda vía terciaria o mayor: {f(banq["km_prioritarios"], 1)} km.
- **Cruces a revisar:** {f(banq["cruces_a_revisar"])} cruces de esas calles con vías mayores; {f(banq["cruces_sin_paso_ni_semaforo_en_osm"])} sin paso peatonal ni semáforo mapeado (a menos de 25 m) en OSM.
- **Límite:** al no existir etiquetas de banqueta, **el déficit real no se puede medir** con estos datos; esta capa solo prioriza dónde levantarlo. Que un cruce no aparezca como «paso peatonal» en OSM no prueba que no exista.

### 7.3 Calmado de tránsito
- **Criterio:** calles locales a ≤150 m de escuelas, salud y mercados, o a ≤350 m de la plaza: {f(cal["km_calles_locales_en_zona"], 1)} km. Los radios son criterio mío, no norma.
- **La ley ya fija las velocidades.** LGMSV art. 49-III (texto leído en el PDF del DOF, ref. 29-dic-2023): inciso a) 20 km/h en zonas de hospitales, asilos, albergues y casas hogar; b) 20 km/h en zonas y entornos escolares en vías secundarias y calles terciarias (hasta 30 km/h en vías primarias y carreteras); c) **30 km/h en calles secundarias y calles terciarias**; d) 50 km/h en avenidas primarias sin acceso controlado. Art. 35-VI (pacificación): el diseño geométrico debe considerar una velocidad de diseño de **30 km/h máxima** para calles secundarias y terciarias, y enumera medidas físicas (ampliar banquetas, reducir secciones de carril, mobiliario, pavimentos especiales, desviar el eje de la trayectoria, dispositivos de reducción de velocidad).
- **Supuesto de interpretación:** la ley no define en su texto qué es una calle «secundaria» o «terciaria». Aquí se asume que las calles locales (OSM `residential`, `unclassified`) son las «terciarias». Hay que confirmarlo con el reglamento o la clasificación vial local.
- **Qué muestra la capa:** dónde esos 30 y 20 km/h tendrían que verse con diseño, no solo con letreros. Hoy OSM trae {f(cal["tramos_con_maxspeed_30_o_menos"])} tramos con `maxspeed` ≤ 30.
- **Contraste:** el Reglamento de Tequisquiapan (art. 48) fija 80 km/h en vías primarias y 60 en secundarias cuando no hay señal, y la LGMSV 49-III fija 50 y 30 km/h. Tampoco se resuelve aquí.

### 7.4 La carretera dentro del pueblo
LGMSV art. 37: la vía federal o estatal que entra a zona urbana «deberá adaptar su vocación, velocidad y diseño» a quienes ahí habitan. La coordinación de los 6 semáforos es una pieza de esa adaptación; el estudio principal calcula esa parte.

## 8. Normas usadas (leídas en el texto de la ley; ver también [datos/03-leyes-normas.md](https://github.com/AlexBreu/tequisquiapan-semaforos/blob/main/datos/03-leyes-normas.md))

- LGMSV (DOF 17-may-2022; ref. 29-dic-2023): art. 6 (jerarquía: peatones, ciclistas, transporte público, mercancías, particulares), 35-V (intersecciones seguras «especialmente» para peatones), 35-VI (pacificación: velocidad de diseño de 30 km/h máx. en calles secundarias y terciarias), 37 (vía federal o estatal en zona urbana), 49-III (velocidades, ver 7.3).
- **No verificadas aquí y por eso no citadas:** manuales de diseño de ciclovías y banquetas (por ejemplo, anchos mínimos o tipo de infraestructura según velocidad y volumen). Antes de diseñar hay que buscarlas y leerlas.
- **Nota para el estudio principal:** su resumen del art. 49-III menciona 30 km/h en entorno escolar de vías primarias y 20 km/h en hospitales, pero el texto completo del inciso b) fija 20 km/h en entornos escolares de vías secundarias y calles terciarias, y el inciso c) 30 km/h en calles secundarias y terciarias. Conviene actualizar ese resumen.

## 9. Limitaciones

1. OSM es una captura voluntaria: falta información y hay errores de conexión. Todo lo «medido» es «según OSM».
2. Sin aforos ni origen-destino no hay flujo; la centralidad no lo sustituye.
3. Sin anchos no hay diseño: ni dónde cabe infraestructura ni de qué tipo.
4. Los destinos y los radios de influencia (150, 220 y 350 m) son criterios míos, no normas.
5. La centralidad usa una muestra de orígenes: el orden de las calles de valor medio puede cambiar con otra semilla.
6. El análisis cubre {f(an["radio_analisis_m"] / 1000, 1)} km a la redonda; las colonias periféricas y las comunidades cercanas no están completas.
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
"""

open(os.path.join(A, "ESTUDIO-PUEBLO.md"), "w", encoding="utf-8").write(MD)

# ---------------------------------------------------------------- md -> html (mínimo, suficiente para este documento)
def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"(?<![\*\w])\*(?!\s)(.+?)(?<!\s)\*(?![\*\w])", r"<i>\1</i>", t)
    t = re.sub(r"`(.+?)`", r"<code>\1</code>", t)
    t = re.sub(r"\[(.+?)\]\((.+?)\)", lambda m: f'<a href="{m.group(2).replace("https://alexbreu.github.io/tequisquiapan-semaforos/region/", "index.html").replace("https://alexbreu.github.io/tequisquiapan-semaforos/", "../")}">{m.group(1)}</a>', t)
    return t
out, lines, i = [], MD.split("\n"), 0
while i < len(lines):
    ln = lines[i]
    if ln.startswith("```"):
        j = i + 1; blk = []
        while not lines[j].startswith("```"): blk.append(lines[j]); j += 1
        out.append("<pre>" + html.escape("\n".join(blk)) + "</pre>"); i = j + 1; continue
    if ln.startswith("### "): out.append(f"<h3>{inline(ln[4:])}</h3>")
    elif ln.startswith("## "): out.append(f"<h2>{inline(ln[3:])}</h2>")
    elif ln.startswith("# "): out.append(f"<h1>{inline(ln[2:])}</h1>")
    elif ln.startswith("|"):
        rows = []
        while i < len(lines) and lines[i].startswith("|"): rows.append(lines[i]); i += 1
        cells = [[c.strip() for c in r.strip("|").split("|")] for r in rows if not re.match(r"^\|[\s\-|]+\|$", r)]
        t = "<table><thead><tr>" + "".join(f"<th>{inline(c)}</th>" for c in cells[0]) + "</tr></thead><tbody>"
        for r in cells[1:]: t += "<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>"
        out.append(t + "</tbody></table>"); continue
    elif re.match(r"^(- |\d+\. )", ln):
        tag = "ul" if ln.startswith("- ") else "ol"; items = []
        while i < len(lines) and re.match(r"^(- |\d+\. )", lines[i]):
            items.append(re.sub(r"^(- |\d+\. )", "", lines[i])); i += 1
        out.append(f"<{tag}>" + "".join(f"<li>{inline(x)}</li>" for x in items) + f"</{tag}>"); continue
    elif ln.strip(): out.append(f"<p>{inline(ln)}</p>")
    i += 1
PAG = """<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Datos duros · Tequisquiapan en grande</title>
<style>
body{margin:0;background:#0b1119;color:#e1e8f0;font:15px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}
main{max-width:860px;margin:0 auto;padding:24px 18px 60px}
h1{font:700 30px/1.1 'Arial Narrow','Roboto Condensed',Arial,sans-serif;margin:8px 0 6px}
h2{font:700 21px 'Arial Narrow','Roboto Condensed',Arial,sans-serif;color:#45d6ff;margin:30px 0 6px;border-top:1px solid rgba(255,255,255,.12);padding-top:14px}
h3{font:700 16px 'Arial Narrow','Roboto Condensed',Arial,sans-serif;color:#b7c8da;margin:18px 0 4px}
a{color:#45d6ff} code{background:rgba(255,255,255,.08);padding:1px 5px;border-radius:4px;font-size:13px}
table{border-collapse:collapse;width:100%;margin:10px 0;font-size:13.5px}
th,td{border-bottom:1px solid rgba(255,255,255,.12);padding:5px 8px;text-align:left} th{color:#9fb0c3;font-weight:600}
pre{background:#111c28;padding:12px;border-radius:8px;overflow:auto;font-size:12.5px}
nav{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:8px} nav a{border:1px solid rgba(255,255,255,.15);border-radius:8px;padding:6px 10px;text-decoration:none;font-size:13px}
footer{margin-top:34px;font-size:12px;color:#8da0b5}
@media (max-width:600px){table{font-size:12.5px} th,td{padding:4px 5px}}
</style></head><body><main>
<nav><a href="index.html">← Maqueta 3D</a><a href="../demo-3d/">Semáforos 3D</a><a href="../estudio/">Estudio de los semáforos</a></nav>
""" + "\n".join(out) + """
<footer>© 2026 Alejandro Breunesse Sánchez · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es" rel="license">CC BY-NC-ND 4.0</a> (uso no comercial, sin obras derivadas). Mapa © colaboradores de OpenStreetMap, licencia ODbL.</footer>
</main></body></html>
"""
open(os.path.join(R, "datos.html"), "w", encoding="utf-8").write(PAG)
print("ESTUDIO-PUEBLO.md", len(MD), "chars; datos.html", len(PAG))
