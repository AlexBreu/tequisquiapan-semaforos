#!/usr/bin/env python3
"""Reduce un recorte de OpenStreetMap (API 0.6, bbox -99.904,20.514,-99.893,20.534) a lo que usa la maqueta.

Uso:  python3 tools/preparar_osm.py mapa.osm
  (mapa.osm = https://api.openstreetmap.org/api/0.6/map?bbox=-99.9040,20.5140,-99.8930,20.5340)
Escribe ../datos/osm-escenografia.json y src/geo.js.

Qué conserva: la línea central de la carretera (reparametrizada para que los 6 cruces caigan en las
distancias del estudio), calles, puentes, áreas y puntos de interés SIN nombre, teléfono, sitio web ni marca.
Casi no hay edificios en OSM en esta zona (~9): las casas de la maqueta se generan sobre la trama real.
Datos © colaboradores de OpenStreetMap, ODbL 1.0.
"""
import json, math, sys, xml.etree.ElementTree as ET
from pathlib import Path

AQUI = Path(__file__).resolve().parent.parent
LAT0, LON0 = 20.51863, -99.89791                   # cruce 1
KX, KY = 111320 * math.cos(math.radians(LAT0)), 110574
S_SIM = [0, 322, 439, 659, 883, 1233]               # distancia de cada cruce al 1 (estudio)

root = ET.parse(sys.argv[1]).getroot()
nodes = {n.get("id"): (float(n.get("lat")), float(n.get("lon"))) for n in root.findall("node")}
tags_n = {n.get("id"): {t.get("k"): t.get("v") for t in n.findall("tag")} for n in root.findall("node")}
def xy(i):
    la, lo = nodes[i]; return ((lo - LON0) * KX, (la - LAT0) * KY)          # este, norte (m)
def W(p): return (round(p[0], 1), round(-p[1], 1))                           # mundo: X este, Z = -norte
ways = {}
for w in root.findall("way"):
    ways[w.get("id")] = ({t.get("k"): t.get("v") for t in w.findall("tag")}, [n.get("ref") for n in w.findall("nd")])

def dp(pts, eps):
    if len(pts) < 3: return pts
    (ax, ay), (bx, by) = pts[0], pts[-1]; dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy) or 1e-9
    k, dm = 0, -1
    for i in range(1, len(pts) - 1):
        d = abs(dy * (pts[i][0] - ax) - dx * (pts[i][1] - ay)) / L
        if d > dm: dm, k = d, i
    if dm <= eps: return [pts[0], pts[-1]]
    return dp(pts[:k + 1], eps)[:-1] + dp(pts[k:], eps)

# ---------------------------------------------------------------- línea central de la carretera
NAME = "Carretera San Juan del Río - Xilitla"
car = [(i, nd) for i, (tg, nd) in ways.items() if tg.get("name") == NAME]
NB, SB = [], []
for i, nd in car: (NB if xy(nd[-1])[1] > xy(nd[0])[1] else SB).append((i, nd))
def cadena(L):
    por_ini = {nd[0]: nd for i, nd in L}; fines = {nd[-1] for i, nd in L}
    cur = [nd[0] for i, nd in L if nd[0] not in fines][0]; out = []
    while cur in por_ini:
        nd = por_ini[cur]; out += nd if not out else nd[1:]; cur = nd[-1]
    return [xy(n) for n in out]
nb, sb = cadena(NB), cadena(SB)
def cercano(poly, p):
    mejor = (1e18, None)
    for a, b in zip(poly, poly[1:]):
        dx, dy = b[0] - a[0], b[1] - a[1]; L2 = dx * dx + dy * dy
        t = max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2)) if L2 else 0
        q = (a[0] + t * dx, a[1] + t * dy); d = math.hypot(p[0] - q[0], p[1] - q[1])
        if d < mejor[0]: mejor = (d, q)
    return mejor
mid = []
for p in nb:
    d, q = cercano(sb, p); mid.append(((p[0] + q[0]) / 2, (p[1] + q[1]) / 2))
# suaviza (media móvil corta) conservando los extremos
sm = [mid[0]] + [((mid[i - 1][0] + 2 * mid[i][0] + mid[i + 1][0]) / 4, (mid[i - 1][1] + 2 * mid[i][1] + mid[i + 1][1]) / 4) for i in range(1, len(mid) - 1)] + [mid[-1]]
arc = [0.0]
for a, b in zip(sm, sm[1:]): arc.append(arc[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
def en_arco(a):                                                              # punto de la línea a la distancia a
    a = max(0, min(arc[-1], a)); k = 1
    while k < len(arc) - 1 and arc[k] < a: k += 1
    t = (a - arc[k - 1]) / max(arc[k] - arc[k - 1], 1e-9)
    return (sm[k - 1][0] + t * (sm[k][0] - sm[k - 1][0]), sm[k - 1][1] + t * (sm[k][1] - sm[k - 1][1]))
# centros reales de los cruces (promedio de sus nodos de semáforo)
sig = json.loads((AQUI.parent / "datos" / "osm-semaforos.json").read_text(encoding="utf-8"))
grupos = {0: ["1205699878", "1205700015"], 1: ["3259088447", "3259088448"], 2: ["3259089263", "4191087992"],
          3: ["3259089338", "3259089339"], 4: ["3259089666", "3259089667"], 5: ["2148234579", "2148234580", "2148234581", "1205700048"]}
arcos = []
for c in range(6):
    pts = [xy(n) for n in grupos[c]]; cx, cy = sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)
    k = min(range(len(sm)), key=lambda j: math.hypot(sm[j][0] - cx, sm[j][1] - cy)); arcos.append(arc[k])
# s de la maqueta -> arco: lineal por tramos entre cruces; fuera del tramo, pendiente 1
def s_a_arco(s):
    if s <= S_SIM[0]: return arcos[0] + (s - S_SIM[0])
    if s >= S_SIM[-1]: return arcos[-1] + (s - S_SIM[-1])
    for k in range(5):
        if s <= S_SIM[k + 1]: return arcos[k] + (s - S_SIM[k]) * (arcos[k + 1] - arcos[k]) / (S_SIM[k + 1] - S_SIM[k])
DS, S0, S1 = 4, -300, 1560
cl = [W(en_arco(s_a_arco(s))) for s in range(S0, S1 + 1, DS)]
print("arcos de los cruces:", [round(a - arcos[0]) for a in arcos], " (estudio:", S_SIM, ")")

# ---------------------------------------------------------------- proyección al marco de la carretera (para descartar lo que cae encima)
def dist_eje(X, Z):
    m = 1e18
    for k in range(0, len(cl), 2):
        d = math.hypot(cl[k][0] - X, cl[k][1] - Z)
        if d < m: m = d
    return m

# ---------------------------------------------------------------- calles
CLASE = {"residential": 6.0, "service": 4.6, "tertiary": 8.0, "secondary": 9.0, "unclassified": 6.5, "living_street": 5.0,
         "track": 3.2, "pedestrian": 4.0, "tertiary_link": 5.5, "primary_link": 5.5, "primary": 8.0, "path": 2.0, "footway": 1.6}
calles = []
for i, (tg, nd) in ways.items():
    hw = tg.get("highway")
    if hw not in CLASE or tg.get("name") == NAME or tg.get("bridge"): continue
    pts = [xy(n) for n in nd]
    if hw in ("footway", "path") and tg.get("footway") not in ("crossing", None): continue
    if not any(dist_eje(*W(p)) < 700 for p in pts[::max(1, len(pts) // 4)]): continue
    pts = dp(pts, 1.2)
    calles.append(dict(k=hw, w=CLASE[hw], p=[list(W(p)) for p in pts], u=1 if tg.get("oneway") == "yes" else 0))
# ---------------------------------------------------------------- puentes (QRO 200 sobre la carretera)
puentes = []
for i, (tg, nd) in ways.items():
    if tg.get("bridge") and tg.get("highway"):
        puentes.append(dict(k=tg.get("highway"), p=[list(W(xy(n))) for n in nd]))
# la vía completa de la QRO 200 en cada sentido (para dibujar las rampas de acceso con la misma traza)
qro = []
for i, (tg, nd) in ways.items():
    if tg.get("ref") == "QRO 200" and tg.get("highway") == "secondary" and tg.get("name") == "Querétaro-Tequisquiapan":
        qro.append(dict(id=i, br=1 if tg.get("bridge") else 0, p=[list(W(xy(n))) for n in nd]))
# ---------------------------------------------------------------- áreas, puntos y agua
INTERES = ("building", "leisure", "amenity", "landuse", "shop", "tourism", "power", "natural")
areas = []
for i, (tg, nd) in ways.items():
    if len(nd) > 3 and nd[0] == nd[-1] and any(k in tg for k in INTERES):
        kind = next((tg[k] for k in ("shop", "tourism", "amenity", "leisure", "landuse") if k in tg), "edificio")
        if tg.get("building") == "church": kind = "church"
        if tg.get("building") == "grandstand": kind = "grandstand"
        pts = [xy(n) for n in nd]
        areas.append(dict(k=kind, p=[list(W(p)) for p in dp(pts, 1.0)]))
pois = []
for i, tg in tags_n.items():
    for k in ("amenity", "shop", "tourism"):
        if k in tg and tg[k] in ("hotel", "restaurant", "bank", "pharmacy", "supermarket", "fuel", "cheese", "mall", "convenience", "bus_station",
                                 "clinic", "childcare", "fountain", "attraction", "place_of_worship", "school", "department_store", "hospital"):
            pois.append(dict(k=tg[k], p=list(W(xy(i))))); break
agua = []
for i, (tg, nd) in ways.items():
    if tg.get("waterway") in ("stream", "canal", "drain", "river"):
        agua.append(dict(k=tg["waterway"], p=[list(W(p)) for p in dp([xy(n) for n in nd], 1.5)]))

out = dict(cl=dict(s0=S0, ds=DS, p=[list(p) for p in cl]), calles=calles, puentes=puentes, qro=qro, areas=areas, pois=pois, agua=agua,
           fuente="© colaboradores de OpenStreetMap (ODbL 1.0), recorte del 14-dic-2026; sin nombres ni datos de contacto")
(AQUI.parent / "datos" / "osm-escenografia.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
(AQUI / "src" / "geo.js").write_text("// GENERADO por tools/preparar_osm.py. Datos © colaboradores de OpenStreetMap (ODbL 1.0).\nexport const GEO = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
print("calles", len(calles), "puentes", len(puentes), "qro", len(qro), "areas", len(areas), "pois", len(pois), "agua", len(agua), "centro", len(cl))
