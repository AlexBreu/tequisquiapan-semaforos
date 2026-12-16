#!/usr/bin/env python3
"""Análisis de la red vial de TODO Tequisquiapan con datos de OpenStreetMap (ODbL).

Entrada : crudo/pueblo_vias.json, crudo/pueblo_poi.json (bajar.sh)
Salida  : ../../region/data/pueblo.json (geometría y capas para la maqueta)
          cobertura.json, analisis.json (cifras para el estudio)

Convención de honestidad (se repite en la página):
  MEDIDO     = sale directo de OSM (conteos, longitudes, etiquetas, conectividad).
  SEÑAL      = cálculo sobre OSM sin datos de tránsito (centralidad de la red).
  PROPUESTA  = criterio de diseño aplicado a OSM; NO sabe anchos ni aforos.
Uso: python3 -I procesar_pueblo.py
"""
import json, math, heapq, random, collections, os, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.join(AQUI, "..", "..", "region", "data")
os.makedirs(SALIDA, exist_ok=True)

LAT0, LON0 = 20.5226, -99.8915           # place=town "Tequisquiapan" en OSM
KX, KY = 111320 * math.cos(math.radians(LAT0)), 110574
R_PUEBLO = 3600.0                         # m: recorte para la maqueta y el análisis
R_ANALISIS = 3200.0

def proy(p):
    return ((p["lon"] - LON0) * KX, (p["lat"] - LAT0) * KY)

def clave(p):
    return (round(p["lat"] * 1e7), round(p["lon"] * 1e7))

def dist(a, b):
    return math.hypot(a[0] - b[0], a[1] - b[1])

def largo(pts):
    return sum(dist(a, b) for a, b in zip(pts, pts[1:]))

def largo_en(pts, R):
    """Largo de los segmentos cuyo punto medio cae a <= R del centro (recorte por segmento, no por vía completa)."""
    t = 0.0
    for a, b in zip(pts, pts[1:]):
        m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
        if math.hypot(m[0], m[1]) <= R:
            t += dist(a, b)
    return t

def dp(pts, tol):
    """Douglas-Peucker."""
    if len(pts) < 3:
        return pts
    a, b = pts[0], pts[-1]
    dx, dy = b[0] - a[0], b[1] - a[1]
    n = math.hypot(dx, dy) or 1e-9
    mx, mi = -1, 0
    for i in range(1, len(pts) - 1):
        d = abs((pts[i][0] - a[0]) * dy - (pts[i][1] - a[1]) * dx) / n
        if d > mx:
            mx, mi = d, i
    if mx > tol:
        return dp(pts[:mi + 1], tol)[:-1] + dp(pts[mi:], tol)
    return [a, b]

def d_seg(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    L = dx * dx + dy * dy
    t = 0 if L == 0 else max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L))
    return math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy))

# ------------------------------------------------------------------ lectura
vias = json.load(open(os.path.join(AQUI, "crudo/pueblo_vias.json")))["elements"]
poi = json.load(open(os.path.join(AQUI, "crudo/pueblo_poi.json")))["elements"]

MOTOR = {"primary", "primary_link", "secondary", "secondary_link", "tertiary", "tertiary_link",
         "unclassified", "residential", "living_street"}
JERARQ = {"primary": 0, "primary_link": 0, "secondary": 1, "secondary_link": 1, "tertiary": 2, "tertiary_link": 2,
          "unclassified": 3, "residential": 3, "living_street": 3}

W = []
for w in vias:
    t = w["tags"]
    pts = [proy(p) for p in w["geometry"]]
    keys = [clave(p) for p in w["geometry"]]
    W.append({"id": w["id"], "hw": t["highway"], "t": t, "pts": pts, "keys": keys,
              "L": largo(pts), "c": min(dist(p, (0, 0)) for p in pts)})
    W[-1]["Lc"] = largo_en(pts, R_PUEBLO)      # largo dentro del recorte de la maqueta
    W[-1]["La"] = largo_en(pts, R_ANALISIS)    # largo dentro del radio de análisis

# ------------------------------------------------------------------ 1) cobertura de etiquetas (TODO el recorte del pueblo)
dentro = [w for w in W if w["Lc"] > 1]
def cobertura(lista, etiq):
    tot = sum(w["Lc"] for w in lista) or 1
    out = {}
    for k in etiq:
        con = [w for w in lista if k in w["t"]]
        out[k] = {"tramos": len(con), "pct_tramos": round(100 * len(con) / max(1, len(lista)), 1),
                  "km": round(sum(w["Lc"] for w in con) / 1000, 1), "pct_long": round(100 * sum(w["Lc"] for w in con) / tot, 1)}
    return out
ETIQ = ["name", "width", "lanes", "oneway", "sidewalk", "cycleway", "surface", "maxspeed", "lit", "bridge"]
cov = {"radio_m": R_PUEBLO, "n_tramos": len(dentro), "km_total": round(sum(w["Lc"] for w in dentro) / 1000, 1),
       "por_clase": {}, "global": cobertura(dentro, ETIQ)}
for hw in sorted({w["hw"] for w in dentro}):
    lst = [w for w in dentro if w["hw"] == hw]
    cov["por_clase"][hw] = {"n": len(lst), "km": round(sum(w["Lc"] for w in lst) / 1000, 1),
                            **{k: v["pct_long"] for k, v in cobertura(lst, ["width", "lanes", "surface", "maxspeed", "oneway"]).items()}}
_v = [w for w in dentro if any(k.startswith("sidewalk") or k.startswith("cycleway") for k in w["t"])]
cov["variantes_sidewalk_cycleway"] = {"tramos": len(_v), "km": round(sum(w["Lc"] for w in _v) / 1000, 2), "claves": sorted({k for w in _v for k in w["t"] if k.startswith(("sidewalk", "cycleway"))}), "pct_long": round(100 * sum(w["Lc"] for w in _v) / sum(w["Lc"] for w in dentro), 2)}
cov["highway_cycleway_n"] = sum(1 for w in dentro if w["hw"] == "cycleway")
_wv = collections.Counter(w["t"]["width"] for w in dentro if "width" in w["t"])
cov["width_valores"] = {"vias_con_width": sum(_wv.values()), "valor_10": _wv.get("10", 0) + _wv.get("10.0", 0), "valor_6": _wv.get("6", 0) + _wv.get("6.0", 0), "otros": [(k, v) for k, v in _wv.most_common() if k not in ("10", "10.0", "6", "6.0")][:8]}
cov["oneway_yes_tramos"] = sum(1 for w in dentro if w["t"].get("oneway") == "yes")
cov["oneway_no_tramos"] = sum(1 for w in dentro if w["t"].get("oneway") == "no")
cov["footway_pedestrian_km"] = round(sum(w["Lc"] for w in dentro if w["hw"] in ("footway", "pedestrian")) / 1000, 2)
_loc = [w for w in dentro if w["hw"] in ("residential", "unclassified", "living_street")]
cov["locales"] = {"km": round(sum(w["Lc"] for w in _loc) / 1000, 1), "n": len(_loc), **{k: v["pct_long"] for k, v in cobertura(_loc, ["width", "lanes", "surface", "maxspeed", "oneway", "name"]).items()}}
cov["footway_pedestrian_n"] = sum(1 for w in dentro if w["hw"] in ("footway", "pedestrian"))
cov["maxspeed_valores"] = collections.Counter(w["t"].get("maxspeed") for w in dentro if "maxspeed" in w["t"]).most_common()
cov["superficie_valores"] = collections.Counter(w["t"].get("surface") for w in dentro if "surface" in w["t"]).most_common()
json.dump(cov, open(os.path.join(AQUI, "cobertura.json"), "w"), ensure_ascii=False, indent=1)

# ------------------------------------------------------------------ 2) grafo vial (motorizado, sin service/track)
mot = [w for w in W if w["hw"] in MOTOR and w["c"] <= R_PUEBLO + 600]
cuenta = collections.Counter()
for w in mot:
    for k in set(w["keys"]):
        cuenta[k] += 1
    cuenta[w["keys"][0]] += 1; cuenta[w["keys"][-1]] += 1   # extremos cuentan como nodo
coord = {}
for w in mot:
    for k, p in zip(w["keys"], w["pts"]):
        coord[k] = p
# aristas: tramos entre nodos de intersección/extremo
ar = []          # (u, v, L, pts, way)
for w in mot:
    ini = 0
    for i in range(1, len(w["keys"])):
        if cuenta[w["keys"][i]] >= 2 or i == len(w["keys"]) - 1:
            pts = w["pts"][ini:i + 1]
            if len(pts) >= 2 and w["keys"][ini] != w["keys"][i]:
                ar.append((w["keys"][ini], w["keys"][i], largo(pts), pts, w))
            elif len(pts) >= 2:      # lazo: se conserva como arista propia sin conectar
                ar.append((w["keys"][ini], w["keys"][i], largo(pts), pts, w))
            ini = i
adj = collections.defaultdict(list)
for i, (u, v, L, pts, w) in enumerate(ar):
    adj[u].append((v, i)); adj[v].append((u, i))

# componentes
padre = {}
def raiz(x):
    while padre.setdefault(x, x) != x:
        padre[x] = padre[padre[x]]; x = padre[x]
    return x
for u, v, *_ in ar:
    padre[raiz(u)] = raiz(v)
comp = collections.defaultdict(lambda: [0.0, 0, 1e9])
for u, v, L, pts, w in ar:
    r = raiz(u); comp[r][0] += L; comp[r][1] += 1; comp[r][2] = min(comp[r][2], min(dist(p, (0, 0)) for p in pts))
principal = max(comp, key=lambda r: comp[r][0])
islas = []
for r, (L, n, cmin) in comp.items():
    if r != principal and cmin <= R_ANALISIS and L >= 60:
        islas.append(r)
isl_ar = [i for i, (u, v, *_) in enumerate(ar) if raiz(u) in islas]

# callejones sin salida: nodos grado 1 en la componente principal, lejos del borde del recorte
def borde(p):
    return dist(p, (0, 0)) > R_PUEBLO - 150
sin_salida = []
for k, lst in adj.items():
    if len(lst) == 1 and raiz(k) == principal and dist(coord[k], (0, 0)) <= R_ANALISIS:
        i = lst[0][1]; w = ar[i][4]
        if w["hw"] in ("residential", "unclassified", "living_street", "tertiary"):
            sin_salida.append((coord[k], w["hw"], ar[i][2]))

# extremos que quedan a menos de 12 m de OTRA calle para autos sin tocarla: posibles huecos de mapeo
seg_idx = collections.defaultdict(list)
for w in mot:
    for a_, b_ in zip(w["pts"], w["pts"][1:]):
        for gx in range(int(min(a_[0], b_[0]) // 40), int(max(a_[0], b_[0]) // 40) + 1):
            for gy in range(int(min(a_[1], b_[1]) // 40), int(max(a_[1], b_[1]) // 40) + 1):
                seg_idx[(gx, gy)].append((a_, b_, w["id"]))
def a_otra_calle(p, id_propio, R=12.0):
    mejor = 1e9
    for gx in range(int((p[0] - R) // 40), int((p[0] + R) // 40) + 1):
        for gy in range(int((p[1] - R) // 40), int((p[1] + R) // 40) + 1):
            for a_, b_, wid in seg_idx.get((gx, gy), []):
                if wid != id_propio:
                    mejor = min(mejor, d_seg(p, a_, b_))
    return mejor
sin_salida_cerca = 0
for k, lst in adj.items():
    if len(lst) == 1 and raiz(k) == principal and dist(coord[k], (0, 0)) <= R_ANALISIS:
        w_ = ar[lst[0][1]][4]
        if w_["hw"] in ("residential", "unclassified", "living_street", "tertiary") and a_otra_calle(coord[k], w_["id"]) < 12:
            sin_salida_cerca += 1

# ------------------------------------------------------------------ 3) centralidad (señal, no aforo): Brandes muestreado
nodos = [k for k in adj if raiz(k) == principal and dist(coord[k], (0, 0)) <= R_ANALISIS + 300]
nodos_set = set(nodos)
random.seed(7)
fuentes = random.sample(nodos, min(260, len(nodos)))
cb = collections.Counter()
def costo_arista(i):
    return ar[i][2]
for s in fuentes:
    dd = {s: 0.0}; sigma = {s: 1}; pred = collections.defaultdict(list); orden = []; q = [(0.0, s)]; hecho = set()
    while q:
        d, v = heapq.heappop(q)
        if v in hecho:
            continue
        hecho.add(v); orden.append(v)
        for (u, i) in adj[v]:
            if u not in nodos_set:
                continue
            nd = d + costo_arista(i)
            if u not in dd or nd < dd[u] - 1e-9:
                dd[u] = nd; sigma[u] = sigma[v]; pred[u] = [(v, i)]; heapq.heappush(q, (nd, u))
            elif abs(nd - dd[u]) < 1e-9:
                sigma[u] += sigma[v]; pred[u].append((v, i))
    delta = collections.defaultdict(float)
    for w_ in reversed(orden):
        for (v, i) in pred[w_]:
            c = sigma[v] / sigma[w_] * (1 + delta[w_])
            cb[i] += c; delta[v] += c
cvals = sorted(v for v in cb.values())
def cuantil_c(i):
    v = cb.get(i, 0)
    if not cvals:
        return 0
    # posición relativa 0..1 entre las aristas con valor > 0
    lo, hi = 0, len(cvals)
    while lo < hi:
        m = (lo + hi) // 2
        if cvals[m] < v: lo = m + 1
        else: hi = m
    return lo / len(cvals)

# ------------------------------------------------------------------ 4) destinos
def centro(e):
    return (e["lon"], e["lat"]) if "lon" in e else (e["center"]["lon"], e["center"]["lat"])
destinos = []
def agregar(tipo, e, nombre=None, peso=1):
    lon, lat = centro(e)
    p = proy({"lat": lat, "lon": lon})
    if dist(p, (0, 0)) <= R_PUEBLO:
        destinos.append({"tipo": tipo, "nombre": nombre or e["tags"].get("name", ""), "p": p, "peso": peso})
for e in poi:
    t = e["tags"]
    a, tu, le, sh = t.get("amenity"), t.get("tourism"), t.get("leisure"), t.get("shop")
    if a in ("school", "kindergarten"): agregar("escuela", e)
    elif a in ("college", "university"): agregar("escuela", e)
    elif a in ("hospital", "clinic"): agregar("salud", e)
    elif a == "marketplace": agregar("mercado", e)
    elif a == "bus_station": agregar("terminal", e)
    elif a == "place_of_worship" and "Parroquia" in t.get("name", ""): agregar("plaza", e, "Parroquia / centro")
    elif tu in ("hotel", "hostel", "guest_house"): agregar("hotel", e, "Hostal" if tu == "hostel" else None)   # un hostal figura con apellidos de personas: se omite el nombre
    elif le == "park": agregar("parque", e)
    elif le == "sports_centre": agregar("deporte", e)
    elif tu == "attraction" and t.get("name") in ("Letras TEQUIS",): agregar("atractivo", e)
    elif sh == "supermarket": agregar("comercio", e)

# un mismo lugar puede estar mapeado dos veces (punto y contorno): se conserva uno por tipo a menos de 50 m
_vistos = []
for d in sorted(destinos, key=lambda d: (not d["nombre"], d["nombre"])):
    if any(o["tipo"] == d["tipo"] and dist(o["p"], d["p"]) < 50 for o in _vistos): continue
    _vistos.append(d)
destinos = _vistos

# anclaje a nodos del grafo (preferir calles locales o terciarias)
nodo_xy = {k: coord[k] for k in nodos}
def nodo_cercano(p):
    mejor, md = None, 1e18
    for k, q in nodo_xy.items():
        d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2
        if d < md: mejor, md = k, d
    return mejor, math.sqrt(md)
for d in destinos:
    d["nodo"], d["d_nodo"] = nodo_cercano(d["p"])
centro_nodo, _ = nodo_cercano((0, 0))

# ------------------------------------------------------------------ 5) red ciclista candidata (PROPUESTA, sin anchos)
def mult(w):
    hw = w["hw"]; ms = w["t"].get("maxspeed")
    try: ms = int(ms)
    except Exception: ms = None
    base = {"living_street": 0.9, "residential": 1.0, "unclassified": 1.1, "tertiary": 1.9, "tertiary_link": 1.9,
            "secondary": 6.0, "secondary_link": 6.0, "primary": 8.0, "primary_link": 8.0}.get(hw, 3)
    if ms and ms > 40 and hw in ("residential", "unclassified"): base *= 1.5
    if w["t"].get("surface") in ("dirt", "unpaved", "ground", "sand", "gravel"): base *= 2.0
    return base
def dijkstra(src, mult_fn):
    dd = {src: 0.0}; prev = {}; q = [(0.0, src)]; hecho = set()
    while q:
        d, v = heapq.heappop(q)
        if v in hecho: continue
        hecho.add(v)
        for (u, i) in adj[v]:
            if u not in nodos_set: continue
            nd = d + ar[i][2] * mult_fn(ar[i][4])
            if u not in dd or nd < dd[u]:
                dd[u] = nd; prev[u] = (v, i); heapq.heappush(q, (nd, u))
    return dd, prev
def camino(prev, dst):
    out = []
    while dst in prev:
        v, i = prev[dst]; out.append(i); dst = v
    return out
dest_ciclo = [d for d in destinos if d["tipo"] in ("escuela", "salud", "mercado", "terminal", "plaza", "parque", "hotel", "deporte", "atractivo")]
uso = collections.Counter()
dd0, pv0 = dijkstra(centro_nodo, mult)
# cada destino al centro
for d in dest_ciclo:
    for i in camino(pv0, d["nodo"]):
        uso[i] += 1
# cada destino con sus 2 vecinos más cercanos por red (cierra anillos)
for d in dest_ciclo:
    dd, pv = dijkstra(d["nodo"], mult)
    vec = sorted((dd.get(o["nodo"], 1e18), j) for j, o in enumerate(dest_ciclo) if o is not d)[:2]
    for c, j in vec:
        if c < 1e17:
            for i in camino(pv, dest_ciclo[j]["nodo"]):
                uso[i] += 0.5
ciclo = {}
for i, n in uso.items():
    ciclo[i] = n
km_ciclo = sum(ar[i][2] for i in ciclo) / 1000
km_ciclo_troncal = sum(ar[i][2] for i, n in ciclo.items() if n >= 4) / 1000
km_ciclo_mayor = sum(ar[i][2] for i in ciclo if ar[i][4]["hw"] in ("primary", "primary_link", "secondary", "secondary_link", "tertiary", "tertiary_link")) / 1000
km_ciclo_con_ancho = sum(ar[i][2] for i in ciclo if "width" in ar[i][4]["t"]) / 1000
_mex_i = [i for i in ciclo if ar[i][4]["t"].get("ref") == "MEX 120"]
_pad = {}
def _r(x):
    while _pad.setdefault(x, x) != x:
        _pad[x] = _pad[_pad[x]]; x = _pad[x]
    return x
for i in _mex_i: _pad[_r(ar[i][0])] = _r(ar[i][1])
_run = collections.Counter()
for i in _mex_i: _run[_r(ar[i][0])] += ar[i][2]
km_ciclo_mex = sum(ar[i][2] for i in _mex_i) / 1000
tramo_mex_max = max(_run.values()) if _run else 0
km_ciclo_sec_prim = sum(ar[i][2] for i in ciclo if ar[i][4]["hw"] in ("primary", "primary_link", "secondary", "secondary_link")) / 1000

# ------------------------------------------------------------------ 6) banquetas / cruces a atender (PROPUESTA de prioridad)
prio_pts = [d["p"] for d in destinos if d["tipo"] in ("escuela", "salud", "mercado", "terminal", "plaza")]
def cerca(pts, centros, r):
    m = pts[len(pts) // 2]
    return any(dist(m, c) <= r for c in centros)
banq = []
for i, (u, v, L, pts, w) in enumerate(ar):
    if dist(pts[len(pts) // 2], (0, 0)) > R_ANALISIS: continue
    if w["hw"] in ("primary", "primary_link", "secondary", "secondary_link", "tertiary", "tertiary_link") or cerca(pts, prio_pts, 220):
        banq.append(i)
km_banq = sum(ar[i][2] for i in banq) / 1000
def _cl(i):
    hw = ar[i][4]["hw"]
    return "primaria" if hw.startswith("primary") else "secundaria" if hw.startswith("secondary") else "terciaria" if hw.startswith("tertiary") else "local_cerca_de_destinos"
desglose_banq = collections.Counter()
for i in banq: desglose_banq[_cl(i)] += ar[i][2] / 1000
# cruces: nodos donde una calle del tramo ciclista/banqueta se encuentra con vía de mayor jerarquía (>= terciaria)
mayor = ("primary", "primary_link", "secondary", "secondary_link", "tertiary", "tertiary_link")
nodos_mayor = collections.defaultdict(set)
for i, (u, v, L, pts, w) in enumerate(ar):
    nodos_mayor[u].add(i); nodos_mayor[v].add(i)
cruces = []
prio = set(banq) | set(ciclo)
for k, idx in nodos_mayor.items():
    if k not in coord or dist(coord[k], (0, 0)) > R_ANALISIS: continue
    hay_mayor = any(ar[i][4]["hw"] in mayor for i in idx)
    hay_local = any(ar[i][4]["hw"] not in mayor and i in prio for i in idx)
    if hay_mayor and hay_local:
        cruces.append(coord[k])
# cruces/señales ya mapeados
cruces_osm = [proy({"lat": e["lat"], "lon": e["lon"]}) for e in poi if e.get("tags", {}).get("highway") == "crossing"]
semaforos_osm = [proy({"lat": e["lat"], "lon": e["lon"]}) for e in poi if e.get("tags", {}).get("highway") == "traffic_signals"]
cruces_crudos = len(cruces)
_g = []
for c in cruces:
    for g_ in _g:
        if dist(c, g_[0]) < 30: break
    else:
        _g.append([c])
cruces = [g_[0] for g_ in _g]                       # una intersección con dos calzadas cuenta una vez
cruces_sin = [c for c in cruces if all(dist(c, o) > 25 for o in cruces_osm + semaforos_osm)]

# ------------------------------------------------------------------ 7) calmado de tránsito (PROPUESTA)
cal_centros = [d["p"] for d in destinos if d["tipo"] in ("escuela", "salud", "mercado")]
plaza_xy = [d["p"] for d in destinos if d["tipo"] == "plaza"] or [(0, 0)]
cal = []
for i, (u, v, L, pts, w) in enumerate(ar):
    if w["hw"] not in ("residential", "unclassified", "living_street"): continue
    m = pts[len(pts) // 2]
    if dist(m, (0, 0)) > R_ANALISIS: continue
    if any(dist(m, c) <= 150 for c in cal_centros) or any(dist(m, c) <= 350 for c in plaza_xy):
        cal.append(i)
km_cal = sum(ar[i][2] for i in cal) / 1000
vel30 = sum(1 for w in dentro if w["t"].get("maxspeed") in ("30", "20", "15", "10"))
# ------------------------------------------------------------------ 8) sentidos únicos y pares (MEDIDO + PROPUESTA de revisión)
uni = [w for w in dentro if w["t"].get("oneway") == "yes" and w["hw"] in MOTOR and w["hw"] not in ("primary", "primary_link", "secondary_link", "tertiary_link") and w["La"] > 1]
def rumbo(a, b):
    return math.atan2(b[1] - a[1], b[0] - a[0])
muestras = []
for w in uni:
    pts = w["pts"]
    for a, b in zip(pts, pts[1:]):
        m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
        muestras.append((m, rumbo(a, b), w["id"]))
sin_par_ids = set()
for w in uni:
    # una calle de un solo sentido «tiene par» si otra de un solo sentido, en sentido opuesto, corre a < 130 m
    pts = w["pts"]; encontrado = 0; total = 0
    for a, b in zip(pts, pts[1:]):
        m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); h = rumbo(a, b); total += 1
        for (m2, h2, id2) in muestras:
            if id2 == w["id"]: continue
            if dist(m, m2) < 130:
                dh = abs((h - h2 + math.pi) % (2 * math.pi) - math.pi)
                if dh > 2.5:
                    encontrado += 1; break
    if w["L"] > 60 and total and encontrado / total < 0.3 and w["hw"] not in ("primary", "primary_link", "secondary_link", "tertiary_link", "secondary"):
        sin_par_ids.add(w["id"])
km_uni = sum(w["La"] for w in uni) / 1000
km_sin_par = sum(w["La"] for w in uni if w["id"] in sin_par_ids) / 1000

# ------------------------------------------------------------------ 9) paso de la carretera por el pueblo
mex = [w for w in W if w["t"].get("ref") == "MEX 120" and w["Lc"] > 1]
qro = [w for w in W if w["t"].get("ref") == "QRO 200" and w["Lc"] > 1]
mex_ids = {w["id"] for w in mex}
mex_k = {}
for w in mex:
    for k, p in zip(w["keys"], w["pts"]):
        mex_k[k] = p
cruces_calle = []
CALLES = ("residential", "unclassified", "living_street", "tertiary", "secondary")
for w in W:
    if w["id"] in mex_ids or w["hw"] not in CALLES: continue     # service y enlaces NO cuentan (son accesos, no calles)
    for k, p in zip(w["keys"], w["pts"]):
        if k in mex_k and dist(p, (0, 0)) <= R_PUEBLO:
            cruces_calle.append(p)
# una intersección con dos calzadas aparece dos veces: se agrupa a 30 m
grupos = []
for p in cruces_calle:
    for g in grupos:
        if dist(p, g[0]) < 30: break
    else:
        grupos.append([p])
km_mex_suma = sum(w["Lc"] for w in mex) / 1000
km_mex_eje = (sum(w["Lc"] for w in mex if w["t"].get("oneway") != "yes") + sum(w["Lc"] for w in mex if w["t"].get("oneway") == "yes") / 2) / 1000
carretera = {"mex120_km_suma_de_calzadas_en_recorte": round(km_mex_suma, 1), "mex120_km_eje_aprox_en_recorte": round(km_mex_eje, 1),
             "qro200_km_en_recorte": round(sum(w["Lc"] for w in qro) / 1000, 1),
             "cruces_con_calles_sin_servicio": len(grupos), "semaforos_osm_total": len(semaforos_osm),
             "distancia_centro_a_mex120_m": round(min(dist(p, (0, 0)) for w in mex for p in w["pts"]))}

# ------------------------------------------------------------------ exportar capas
def r1(p): return [round(p[0]), round(p[1])]
def clip(pts): return pts
def poli(pts, tol=2.0):
    return [r1(p) for p in dp(pts, tol)]
CL = {"primary": 0, "primary_link": 0, "secondary": 1, "secondary_link": 1, "tertiary": 2, "tertiary_link": 2,
      "unclassified": 3, "residential": 3, "living_street": 3, "service": 4, "track": 5, "path": 6, "footway": 6, "pedestrian": 6}
base = []
for w in W:
    if w["c"] > R_PUEBLO + 200 or w["hw"] not in CL: continue
    if len(w["pts"]) < 2: continue
    bandera = 0
    if w["t"].get("oneway") == "yes": bandera |= 1
    if w["id"] in sin_par_ids: bandera |= 2
    if w["hw"] in ("footway", "pedestrian"): bandera |= 4
    ref = {"MEX 120": 1, "QRO 200": 2}.get(w["t"].get("ref"), 0)
    o = {"c": CL[w["hw"]], "f": bandera, "p": poli(w["pts"], 2.0)}
    if ref: o["r"] = ref
    base.append(o)
def capa_ar(idx, extra=None):
    out = []
    for i in idx:
        o = {"p": poli(ar[i][3], 2.0)}
        if extra: o.update(extra(i))
        out.append(o)
    return out
# centralidad solo para las aristas del grafo
cent = []
for i in range(len(ar)):
    if dist(ar[i][3][len(ar[i][3]) // 2], (0, 0)) <= R_ANALISIS and cb.get(i, 0) > 0:
        cent.append({"p": poli(ar[i][3], 2.0), "q": round(cuantil_c(i), 3)})
dest_out = [{"t": d["tipo"], "n": d["nombre"], "p": r1(d["p"])} for d in destinos]
datos = {
    "origen": {"lat": LAT0, "lon": LON0}, "radio": R_PUEBLO,
    "vias": base,
    "cent": cent,
    "ciclo": [{"p": poli(ar[i][3], 2.0), "n": ciclo[i], "g": 1 if ar[i][4]["hw"] in mayor else 0} for i in ciclo],
    "banq": capa_ar(banq),
    "cruces": [r1(c) for c in cruces_sin],
    "cal": capa_ar(cal),
    "sinsalida": [r1(p) for p, hw, L in sin_salida],
    "islas": capa_ar(isl_ar),
    "destinos": dest_out,
    "semaforos": [r1(s) for s in semaforos_osm],
}
json.dump(datos, open(os.path.join(SALIDA, "pueblo.json"), "w"), separators=(",", ":"))
tam = os.path.getsize(os.path.join(SALIDA, "pueblo.json"))

an = {
    "radio_analisis_m": R_ANALISIS,
    "red": {"aristas_todo_el_grafo": len(ar), "aristas_en_radio": sum(1 for a in ar if dist(a[3][len(a[3]) // 2], (0, 0)) <= R_ANALISIS), "nodos": len(adj), "km_motorizada_recorte": round(sum(a[2] for a in ar if dist(a[3][len(a[3]) // 2], (0, 0)) <= R_ANALISIS) / 1000, 1),
            "componentes_total": len(comp), "islas_en_analisis": len(islas), "islas_km": round(sum(comp[r][0] for r in islas) / 1000, 2),
            "pct_componente_principal": round(100 * comp[principal][0] / sum(c[0] for c in comp.values()), 1)},
    "sin_salida": {"n": len(sin_salida), "a_menos_de_12m_de_otra_calle": sin_salida_cerca, "km_medio": round(sum(s[2] for s in sin_salida) / max(1, len(sin_salida))), "por_clase": collections.Counter(s[1] for s in sin_salida)},
    "centralidad": {"fuentes_muestreadas": len(fuentes), "aristas_con_valor": len(cent)},
    "destinos": collections.Counter(d["tipo"] for d in destinos),
    "ciclo": {"km_candidata": round(km_ciclo, 1), "km_troncal_uso_ge_4": round(km_ciclo_troncal, 1), "km_en_via_terciaria_o_mayor": round(km_ciclo_mayor, 1), "km_en_secundaria_o_primaria": round(km_ciclo_sec_prim, 1), "km_sobre_mex120": round(km_ciclo_mex, 2), "tramo_continuo_mex120_m": round(tramo_mex_max),
              "km_con_etiqueta_width": round(km_ciclo_con_ancho, 2), "pct_con_ancho": round(100 * km_ciclo_con_ancho / max(0.01, km_ciclo), 1)},
    "banquetas": {"km_prioritarios": round(km_banq, 1), "cruces_a_revisar": len(cruces), "cruces_nodos_sin_agrupar": cruces_crudos, "cruces_sin_paso_ni_semaforo_en_osm": len(cruces_sin), "desglose_km": {k: round(v, 1) for k, v in desglose_banq.items()},
                  "cruces_mapeados_osm": len(cruces_osm), "semaforos_mapeados_osm": len(semaforos_osm)},
    "calmado": {"km_calles_locales_en_zona": round(km_cal, 1), "tramos_con_maxspeed_30_o_menos": vel30},
    "sentidos": {"km_oneway_yes": round(km_uni, 1), "km_sin_par_cercano": round(km_sin_par, 1), "n_sin_par": len(sin_par_ids)},
    "carretera": carretera,
    "bytes_pueblo_json": tam,
}
json.dump(an, open(os.path.join(AQUI, "analisis.json"), "w"), ensure_ascii=False, indent=1, default=lambda o: dict(o) if isinstance(o, collections.Counter) else str(o))
print(json.dumps(an, ensure_ascii=False, indent=1, default=lambda o: dict(o) if isinstance(o, collections.Counter) else str(o)))
print("cobertura global:", {k: v["pct_long"] for k, v in cov["global"].items()})
