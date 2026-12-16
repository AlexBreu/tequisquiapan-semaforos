#!/usr/bin/env python3
"""Corredor San Nicolás – Tequisquiapan – Ezequiel Montes (SOLO DIBUJO, sin simulación) con datos de OpenStreetMap (ODbL).

Entrada : crudo/corr_*.json, crudo/loc_*.json, ../osm-semaforos.json
Salida  : ../../region/data/corredor.json, ruta.json (cifras)
Uso     : python3 -I procesar_corredor.py
La ruta se traza SOBRE las vías highway de OSM (camino más corto sobre el grafo de vías primarias a terciarias),
no se dibuja a mano. Las distancias se miden sobre el mismo marco local que la maqueta del pueblo.
"""
import json, math, heapq, collections, os

AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.join(AQUI, "..", "..", "region", "data")
LAT0, LON0 = 20.5226, -99.8915
KX, KY = 111320 * math.cos(math.radians(LAT0)), 110574

def proy(lat, lon): return ((lon - LON0) * KX, (lat - LAT0) * KY)
def dist(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])
def dp(pts, tol):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; dx, dy = b[0] - a[0], b[1] - a[1]; n = math.hypot(dx, dy) or 1e-9
    mx, mi = -1, 0
    for i in range(1, len(pts) - 1):
        d = abs((pts[i][0] - a[0]) * dy - (pts[i][1] - a[1]) * dx) / n
        if d > mx: mx, mi = d, i
    if mx > tol: return dp(pts[:mi + 1], tol)[:-1] + dp(pts[mi:], tol)
    return [a, b]
def r1(p): return [round(p[0]), round(p[1])]
def poli(pts, tol): return [r1(p) for p in dp(pts, tol)]
def d_seg(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]; L = dx * dx + dy * dy
    t = 0 if L == 0 else max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L))
    return math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy)), t
def d_polilinea(p, pts):
    mejor, ch, acum = 1e18, 0, 0
    for a, b in zip(pts, pts[1:]):
        d, t = d_seg(p, a, b)
        if d < mejor: mejor, ch = d, acum + t * dist(a, b)
        acum += dist(a, b)
    return mejor, ch

V = json.load(open(os.path.join(AQUI, "crudo/corr_vias.json")))["elements"]
PL = json.load(open(os.path.join(AQUI, "crudo/corr_places.json")))["elements"]
URB = json.load(open(os.path.join(AQUI, "crudo/corr_urbano.json")))["elements"]
AGUA = json.load(open(os.path.join(AQUI, "crudo/corr_agua.json")))["elements"]
SEM = json.load(open(os.path.join(AQUI, "../osm-semaforos.json")))["elements"]

lugares = {e["tags"]["name"]: proy(e["lat"], e["lon"]) for e in PL if e["tags"].get("name") in ("San Nicolás", "Tequisquiapan", "Ezequiel Montes")}
semaforos = [proy(e["lat"], e["lon"]) for e in SEM]
sem_c = (sum(p[0] for p in semaforos) / len(semaforos), sum(p[1] for p in semaforos) / len(semaforos))

# ---- grafo (no dirigido) de vías primarias a terciarias
ways = []
for w in V:
    pts = [proy(p["lat"], p["lon"]) for p in w["geometry"]]
    keys = [(round(p["lat"] * 1e7), round(p["lon"] * 1e7)) for p in w["geometry"]]
    ways.append((w, pts, keys))
nodo_xy, adj = {}, collections.defaultdict(list)
for wi, (w, pts, keys) in enumerate(ways):
    for k, p in zip(keys, pts): nodo_xy[k] = p
    for i in range(len(keys) - 1):
        L = dist(pts[i], pts[i + 1])
        adj[keys[i]].append((keys[i + 1], L, wi, i)); adj[keys[i + 1]].append((keys[i], L, wi, i))

def cercano(p):
    return min(nodo_xy, key=lambda k: dist(nodo_xy[k], p))
def dijk(src, dst, extra=None):
    dd = {src: 0.0}; prev = {}; q = [(0.0, src)]; hecho = set()
    while q:
        d, v = heapq.heappop(q)
        if v in hecho: continue
        hecho.add(v)
        if v == dst: break
        for (u, L, wi, i) in adj[v]:
            hw = ways[wi][0]["tags"]["highway"]
            c = L * (1.0 if hw.startswith(("primary", "secondary")) else 1.15)   # ligera preferencia por troncales
            nd = d + c
            if u not in dd or nd < dd[u]: dd[u] = nd; prev[u] = (v, wi, i); heapq.heappush(q, (nd, u))
    cam, v = [], dst
    while v in prev: cam.append((v, prev[v])); v = prev[v][0]
    cam.reverse()
    return [src] + [c[0] for c in cam], [c[1][1] for c in cam]

k_sn, k_em, k_sem = cercano(lugares["San Nicolás"]), cercano(lugares["Ezequiel Montes"]), cercano(sem_c)
d_sn_nodo, d_em_nodo = dist(nodo_xy[k_sn], lugares["San Nicolás"]), dist(nodo_xy[k_em], lugares["Ezequiel Montes"])

def armar(tramos):
    nodos, wids = [], []
    for a, b in tramos:
        n, w_ = dijk(a, b); nodos += n if not nodos else n[1:]; wids += w_
    return nodos, wids
rutaA, widA = armar([(k_sn, k_em)])
rutaB, widB = armar([(k_sn, k_sem), (k_sem, k_em)])
def pts_de(ruta): return [nodo_xy[k] for k in ruta]
def long_(p): return sum(dist(a, b) for a, b in zip(p, p[1:]))
pA, pB = pts_de(rutaA), pts_de(rutaB)
min_sem_A = min(d_polilinea(s, pA)[0] for s in semaforos)
print("ruta A directa  : %.2f km, pasa a %.0f m de los semáforos más cercanos" % (long_(pA) / 1000, min_sem_A))
print("ruta B por semáforos: %.2f km" % (long_(pB) / 1000))
ruta = pA if min_sem_A < 60 else pB       # si el camino más corto ya pasa por los semáforos, se usa
usada = "A" if min_sem_A < 60 else "B"
wids = widA if usada == "A" else widB
claves = rutaA if usada == "A" else rutaB
refs = []
for wi in wids:
    t = ways[wi][0]["tags"]; r = t.get("ref") or t.get("name") or t["highway"]
    if not refs or refs[-1][0] != r: refs.append([r, 0.0])
# kilómetros por ref
refs_km = collections.OrderedDict()
for a, b, wi in zip(claves, claves[1:], wids):
    t = ways[wi][0]["tags"]; r = t.get("ref") or t.get("name") or t["highway"]
    refs_km[r] = refs_km.get(r, 0) + dist(nodo_xy[a], nodo_xy[b]) / 1000

# ---- distancias de cada población a la ruta y kilometraje a lo largo
medidas = {}
for nombre, p in lugares.items():
    d, ch = d_polilinea(p, ruta)
    medidas[nombre] = {"distancia_a_la_ruta_m": round(d), "km_desde_san_nicolas": round(ch / 1000, 2)}
medidas["semaforos_centroide"] = {"distancia_a_la_ruta_m": round(d_polilinea(sem_c, ruta)[0]), "km_desde_san_nicolas": round(d_polilinea(sem_c, ruta)[1] / 1000, 2)}
rectas = {"San Nicolás → centro de Tequisquiapan": round(dist(lugares["San Nicolás"], lugares["Tequisquiapan"]) / 1000, 2),
          "centro de Tequisquiapan → Ezequiel Montes": round(dist(lugares["Tequisquiapan"], lugares["Ezequiel Montes"]) / 1000, 2),
          "San Nicolás → Ezequiel Montes": round(dist(lugares["San Nicolás"], lugares["Ezequiel Montes"]) / 1000, 2)}
total = long_(ruta) / 1000
sn_cent, cent_em = None, None
# por la ruta: San Nicolás → semáforos → Ezequiel Montes
ch_sem = medidas["semaforos_centroide"]["km_desde_san_nicolas"]
resumen = {"ruta_usada": usada, "ruta_km": round(total, 2), "ruta_A_km": round(long_(pA) / 1000, 2), "ruta_B_km": round(long_(pB) / 1000, 2),
           "pasa_a_m_de_semaforos": round(min_sem_A), "refs_km": {k: round(v, 2) for k, v in refs_km.items()},
           "lugares": medidas, "recta_km": rectas,
           "por_ruta_km": {"San Nicolás → semáforos": round(ch_sem, 2), "semáforos → Ezequiel Montes": round(total - ch_sem, 2)},
           "ancla_san_nicolas_m": round(d_sn_nodo), "ancla_ezequiel_m": round(d_em_nodo)}
json.dump(resumen, open(os.path.join(AQUI, "ruta.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps(resumen, ensure_ascii=False, indent=1))

# ---- capas para dibujar
CL = {"primary": 0, "primary_link": 0, "secondary": 1, "secondary_link": 1, "tertiary": 2, "tertiary_link": 2}
vias = []
for w, pts, keys in ways:
    t = w["tags"]
    vias.append({"c": CL.get(t["highway"], 2), "r": t.get("ref", ""), "p": poli(pts, 5)})
def locales(nombre):
    out = []
    for w in json.load(open(os.path.join(AQUI, "crudo/loc_%s.json" % nombre)))["elements"]:
        pts = [proy(p["lat"], p["lon"]) for p in w["geometry"]]
        out.append({"c": 2 if w["tags"]["highway"] in ("tertiary", "secondary", "primary") else 3, "p": poli(pts, 3)})
    return out
def poligonos(clases, cmax=500):
    o = []
    for w in URB:
        t = w["tags"]
        k = "edif" if "building" in t else t.get("landuse")
        if k not in clases: continue
        pts = [proy(p["lat"], p["lon"]) for p in w["geometry"]]
        if len(pts) >= 4: o.append({"k": k, "p": poli(pts, 2)})
    return o[:cmax]
agua = []
for w in AGUA:
    pts = [proy(p["lat"], p["lon"]) for p in w["geometry"]]
    agua.append({"t": w["tags"].get("waterway") or "agua", "p": poli(pts, 6)})
lugares_out = []
for e in PL:
    t = e["tags"]
    if t.get("name") in ("San Nicolás", "Tequisquiapan", "Ezequiel Montes", "Cadereyta de Montes", "Bordo Blanco", "La Trinidad", "Fuentezuelas", "La Laja", "San José de la Laja", "Santillán", "Villa Progreso", "La Valla", "La Llave", "La Tortuga", "Boxasní", "Sombrerete", "La Higuera", "Las Adelitas", "El Ciervo", "Santa Rosa de Lima (Santa Rosa Poblado)", "Los Benitos"):
        lugares_out.append({"n": t["name"].split(" (")[0], "k": t.get("place"), "p": r1(proy(e["lat"], e["lon"])), "pob": t.get("population", "")})
datos = {"origen": {"lat": LAT0, "lon": LON0}, "vias": vias, "ruta": [r1(p) for p in dp(ruta, 3)],
         "locales": {"San Nicolás": locales("sannicolas"), "Ezequiel Montes": locales("ezequiel")},
         "edif": poligonos({"edif"}, 400), "uso": poligonos({"residential", "commercial", "industrial", "retail"}), "agua": agua,
         "lugares": lugares_out, "semaforos": [r1(s) for s in semaforos]}
json.dump(datos, open(os.path.join(SALIDA, "corredor.json"), "w"), separators=(",", ":"))
print("corredor.json", os.path.getsize(os.path.join(SALIDA, "corredor.json")), "bytes")
