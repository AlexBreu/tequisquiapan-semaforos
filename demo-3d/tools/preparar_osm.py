#!/usr/bin/env python3
"""Reduce un recorte de OpenStreetMap (API 0.6, bbox -99.904,20.514,-99.893,20.534) a lo que usa la maqueta.

Uso:  python3 tools/preparar_osm.py mapa.osm
  (mapa.osm = https://api.openstreetmap.org/api/0.6/map?bbox=-99.9040,20.5140,-99.8930,20.5340)
Escribe ../datos/osm-escenografia.json y src/geo.js.

Qué conserva: la línea central de la carretera (reparametrizada, con los cruces proyectados sobre ella, para que los 6 caigan en las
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

# ---------------------------------------------------------------- FUSIONES por testimonio
# En OSM V. Carranza al poniente del cruce 2 son DOS vías de un solo sentido (418878645 entra, 1444792118 sale), separadas hasta ~11 m. Alex (2026-12-15)
# dice que en la realidad es UNA calle de doble sentido. Solo en el DIBUJO y la simulación se fusionan en su línea media (OSM sigue con dos vías).
FUSIONES = [("418878645", "1444792118")]
def _pt_cercano(p, pts):
    m = (1e18, None)
    for a_, b_ in zip(pts, pts[1:]):
        dx, dy = b_[0] - a_[0], b_[1] - a_[1]; L2 = dx * dx + dy * dy
        t = max(0, min(1, ((p[0] - a_[0]) * dx + (p[1] - a_[1]) * dy) / L2)) if L2 else 0
        q = (a_[0] + t * dx, a_[1] + t * dy); d = math.hypot(p[0] - q[0], p[1] - q[1])
        if d < m[0]: m = (d, q)
    return m[1]
for ia, ib in FUSIONES:
    if ia not in ways or ib not in ways: continue
    ta, na = ways[ia]; tb, nb = ways[ib]
    A = [xy(n) for n in na]; B = [xy(n) for n in nb]
    mid = []
    for q in A:
        r_ = _pt_cercano(q, B); mid.append(((q[0] + r_[0]) / 2, (q[1] + r_[1]) / 2))
    ids = []
    for k, (x_, y_) in enumerate(mid):
        nid = "f%s_%d" % (ia, k); nodes[nid] = (LAT0 + y_ / KY, LON0 + x_ / KX); ids.append(nid)
    ways["f" + ia] = ({"highway": ta.get("highway", "residential"), "name": ta.get("name"), "oneway": "no"}, ids)
    del ways[ia]; del ways[ib]
    print("fusionadas", ia, "+", ib, "->", len(ids), "puntos")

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
    # arco del punto de la línea MÁS CERCANO (proyección sobre el segmento, no el vértice más cercano: la línea tiene vértices cada decenas de metros)
    mejor = (1e18, 0.0)
    for j in range(len(sm) - 1):
        ax_, ay_ = sm[j]; bx_, by_ = sm[j + 1]; dx_, dy_ = bx_ - ax_, by_ - ay_; L2 = dx_ * dx_ + dy_ * dy_
        t_ = max(0, min(1, ((cx - ax_) * dx_ + (cy - ay_) * dy_) / L2)) if L2 else 0
        d_ = math.hypot(cx - ax_ - t_ * dx_, cy - ay_ - t_ * dy_)
        if d_ < mejor[0]: mejor = (d_, arc[j] + t_ * math.sqrt(L2))
    arcos.append(mejor[1])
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
ways_por_nodo = {}
for wid_, (tg_, nd_) in ways.items():
    for n_ in set(nd_): ways_por_nodo.setdefault(n_, []).append((wid_, (tg_, nd_)))
calles = []; ids_calles = []
for i, (tg, nd) in ways.items():
    hw = tg.get("highway")
    if hw not in CLASE or tg.get("name") == NAME or tg.get("bridge"): continue
    pts = [xy(n) for n in nd]
    if hw in ("footway", "path") and tg.get("footway") not in ("crossing", None): continue
    if not any(dist_eje(*W(p)) < 700 for p in pts[::max(1, len(pts) // 4)]): continue
    pts = dp(pts, 1.2)
    calles.append(dict(k=hw, w=CLASE[hw], p=[list(W(p)) for p in pts], u=1 if tg.get("oneway") == "yes" else 0)); ids_calles.append((i, tg.get("name") or "(sin nombre)"))
# ---------------------------------------------------------------- calles que casi llegan a la carretera
# En OSM varias calles de los cruces 1 a 5 terminan antes de tocar la calzada (6 a 25 m). Solo en el DIBUJO se prolongan hasta el borde
# para que no floten; no cambia el mapa ni el estudio. Se listan en datos/osm-calles-sin-conectar.txt para corregirlas en OSM.
EDGE = 11.7                                                                  # medio ancho de la calzada dibujada (m)
def proy(p):
    mejor = (1e18, 0, None)
    for i in range(len(cl) - 1):
        a, b = cl[i], cl[i + 1]; dx, dz = b[0] - a[0], b[1] - a[1]; L2 = dx * dx + dz * dz
        t = max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L2)) if L2 else 0
        q = (a[0] + t * dx, a[1] + t * dz); d = math.hypot(p[0] - q[0], p[1] - q[1])
        if d < mejor[0]: mejor = (d, S0 + DS * (i + t), q)
    return mejor
prolongadas = []; lista = []
for c, (wid, wnom) in zip(calles, ids_calles):
    if c["k"] in ("footway", "path"): continue          # los accesos (service) SÍ se prolongan hasta la calzada: es por donde los autos entran y salen de la carretera
    for fin in (0, -1):
        pts_ = c["p"]; e = pts_[fin]; v = pts_[fin - 1] if fin == 0 else pts_[-2]
        if fin == 0: v = pts_[1]
        d0, s0, q = proy(e)
        cr = next((k for k in range(5) if abs(s0 - S_SIM[k]) < 45), 9) if -100 < s0 < 1170 else None   # 9 = entre cruces
        if cr is None or not (EDGE + 1.0 < d0 <= EDGE + 30): continue
        ux, uz = e[0] - v[0], e[1] - v[1]; n = math.hypot(ux, uz)
        if n < 1e-6: continue
        ux, uz = ux / n, uz / n
        hx, hz = q[0] - e[0], q[1] - e[1]; hn = math.hypot(hx, hz) or 1
        if (ux * hx + uz * hz) / hn < 0.5: continue                          # no apunta hacia la carretera: es un fondo de saco
        t = 0.0
        while t < 40 and proy((e[0] + ux * t, e[1] + uz * t))[0] > EDGE - 1.0: t += 0.5
        pts_[fin if fin == -1 else 0] = [round(e[0] + ux * t, 1), round(e[1] + uz * t, 1)]
        prolongadas.append((cr + 1, round(s0), round(d0 - EDGE, 1), c["k"]))
        lista.append((round(s0), wid, wnom, c["k"], round(d0 - EDGE, 1)))
print("calles prolongadas hasta la calzada:", len(prolongadas))
(AQUI.parent / "datos" / "osm-calles-sin-conectar.txt").write_text(
    "Calles de OpenStreetMap cuyo extremo queda cerca de la carretera pero a MÁS de 1 m de la calzada.\n"
    "En el dibujo de la maqueta se prolongan hasta el borde; en OSM conviene unirlas al nodo de la calzada si de verdad se conectan.\n"
    "Columnas: metros desde el cruce 1 | vía (openstreetmap.org/way/ID) | nombre | tipo | hueco aprox. al borde dibujado (m)\n"
    + "\n".join("%5d  way/%s  %s  %s  %.1f m" % (a, b, c, d, e) for a, b, c, d, e in sorted(lista)) + "\n", encoding="utf-8")
# ---------------------------------------------------------------- calles laterales de cada cruce: trazo REAL (entra / sale)
# La simulación corre sus autos laterales en línea recta y perpendicular a la carretera; en el DIBUJO esa recta se tuerce para seguir la calle real de OSM
# (con su sentido: una calle de un solo sentido solo entra o solo sale). Cada entrada: {"in": [[x,z]..], "out": [[x,z]..], "uno": 1 si es de un solo sentido}
CALLE_LAT = ("residential", "tertiary", "unclassified", "living_street")
STOP_X = 13.5                                                                # = LAT_STOP_X de sim.js: línea de alto de las calles laterales
def proy_lado(p):
    mejor = (1e18, 0, None, 0)
    for i in range(len(cl) - 1):
        a, b = cl[i], cl[i + 1]; dx, dz = b[0] - a[0], b[1] - a[1]; L2 = dx * dx + dz * dz
        t = max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L2)) if L2 else 0
        q = (a[0] + t * dx, a[1] + t * dz); d = math.hypot(p[0] - q[0], p[1] - q[1])
        if d < mejor[0]: mejor = (d, S0 + DS * (i + t), q, 1 if (dx * (p[1] - q[1]) - dz * (p[0] - q[0])) > 0 else -1)
    return mejor
def desde_alto(pts_, maxlen=160):
    """recorta la polilínea (ya orientada hacia afuera de la carretera) para que empiece a STOP_X del eje y mide hasta maxlen."""
    k = 0
    while k < len(pts_) and proy_lado(pts_[k])[0] < STOP_X: k += 1
    if k >= len(pts_): return None
    if k > 0:
        d0, d1 = proy_lado(pts_[k - 1])[0], proy_lado(pts_[k])[0]; f = (STOP_X - d0) / max(d1 - d0, 1e-6)
        ini = (pts_[k - 1][0] + f * (pts_[k][0] - pts_[k - 1][0]), pts_[k - 1][1] + f * (pts_[k][1] - pts_[k - 1][1]))
        pts_ = [ini] + pts_[k:]
    out_ = [pts_[0]]; L = 0
    for a_, b_ in zip(pts_, pts_[1:]):
        L += math.hypot(b_[0] - a_[0], b_[1] - a_[1]); out_.append(b_)
        if L >= maxlen: break
    out_ = dp(out_, 0.8)
    return [[round(q[0], 1), round(q[1], 1)] for q in out_] if len(out_) >= 2 else None
lat = {}
for c in range(5):
    for sg, lado in ((1, "E"), (-1, "W")):
        cand = []
        for i, (tg, nd) in ways.items():
            if tg.get("highway") not in CALLE_LAT or tg.get("name") == NAME or tg.get("bridge"): continue
            pts_all = [W(xy(n)) for n in nd]
            for fin in (0, -1):
                m = pts_all[0] if fin == 0 else pts_all[-1]
                d0, s0, q, side = proy_lado(m)
                pts_ = pts_all if fin == 0 else pts_all[::-1]                  # del borde de la carretera hacia afuera
                lejos = next((p_ for p_ in pts_ if proy_lado(p_)[0] >= STOP_X), None)
                if lejos is not None: side = proy_lado(lejos)[3]              # el lado lo da un punto ya fuera de la calzada (un enlace puede acabar pasado el eje)
                if d0 > 20 or side != sg or abs(s0 - S_SIM[c]) > 30: continue
                Ltot = sum(math.hypot(b_[0] - a_[0], b_[1] - a_[1]) for a_, b_ in zip(pts_, pts_[1:]))
                if Ltot < 18: continue                                          # enlaces de un par de metros dentro del cruce
                ow = tg.get("oneway")
                if ow in (None, "no"): rol = "ambos"
                else:
                    hacia = (fin == -1) if ow == "yes" else (fin == 0)         # el sentido de la vía llega al borde de la carretera
                    rol = "entra" if hacia else "sale"
                cand.append((abs(s0 - S_SIM[c]), rol, i, pts_, Ltot, tg.get("highway")))
        def mejor(roles):
            ok = sorted([x for x in cand if x[1] in roles], key=lambda x: x[0])
            return ok[0] if ok else None
        e_in, e_out = mejor(("entra", "ambos")), mejor(("sale", "ambos"))
        if not e_in and not e_out: continue
        # si la calle de entrada es un enlace corto que empalma con otra calle (p. ej. V. Carranza oriente -> Lázaro Cárdenas), los autos vienen por esa otra
        # calle: se guardan las variantes «de la línea de alto, por el enlace y 60 m por la otra calle» (una por cada rama que se aleja de la carretera)
        def ramas(e_, llegada, largo_max=100):
            """si la calle `e_` es un enlace corto que empalma con otra calle, devuelve las variantes «de la línea de alto, por el enlace y largo_max m por la otra calle»
            (una por cada rama permitida). llegada=True: el auto viene por la rama hacia la unión; False: se va por ella desde la unión."""
            if not e_ or e_[4] >= 60: return None
            far = e_[3][-1]; J = next((n_ for n_ in ways_por_nodo if math.hypot(W(xy(n_))[0] - far[0], W(xy(n_))[1] - far[1]) < 0.6), None)
            if not J: return None
            res = []
            for wid, (tg2, nd2) in ways_por_nodo[J]:
                if wid == e_[2] or tg2.get("highway") not in CALLE_LAT + ("service",): continue
                for k_ in [k for k, n_ in enumerate(nd2) if n_ == J]:
                    for sentido in (1, -1):
                        ramaN = nd2[k_:] if sentido == 1 else nd2[:k_ + 1][::-1]
                        if len(ramaN) < 2: continue
                        pp = [W(xy(n_)) for n_ in ramaN]
                        if sum(math.hypot(q1[0] - q0[0], q1[1] - q0[1]) for q0, q1 in zip(pp, pp[1:])) < 15: continue          # ramas cortas (enlaces dentro del cruce)
                        # giros de más de ~125° (casi una vuelta en U) no son una maniobra real de llegada o salida: se descartan
                        lx, lz = e_[3][-1][0] - e_[3][-2][0], e_[3][-1][1] - e_[3][-2][1]; bx, bz = pp[1][0] - pp[0][0], pp[1][1] - pp[0][1]
                        cosg = (lx * bx + lz * bz) / ((math.hypot(lx, lz) * math.hypot(bx, bz)) or 1)
                        if cosg < math.cos(math.radians(125)): continue
                        ow = tg2.get("oneway")
                        # sentido=1: los nodos van de la unión hacia afuera. Llegada: el auto recorre la rama al revés (hacia la unión); salida: en el orden de los nodos
                        if llegada and (ow == "yes" and sentido == 1 or ow == "-1" and sentido == -1): continue
                        if not llegada and (ow == "yes" and sentido == -1 or ow == "-1" and sentido == 1): continue
                        rec = [pp[0]]; L_ = 0
                        for q0, q1 in zip(pp, pp[1:]):
                            L_ += math.hypot(q1[0] - q0[0], q1[1] - q0[1]); rec.append(q1)
                            if L_ >= largo_max: break
                        res.append(rec)
            if not res: return None
            base_ = desde_alto(e_[3], 400) or []
            return [[[round(q[0], 1), round(q[1], 1)] for q in dp(list(base_) + [list(q) for q in rec_[1:]], 0.8)] for rec_ in res]
        inv = ramas(e_in, True); outv = ramas(e_out, False)
        ent = {"in": desde_alto(e_in[3]) if e_in else None, "out": desde_alto(e_out[3]) if e_out else None,
               "uno": 1 if (e_in and e_in[1] == "entra") or (e_out and e_out[1] == "sale") else 0,
               "w": CLASE.get((e_in or e_out)[5], 6.0), "k": (e_in or e_out)[5], "Lin": round(e_in[4]) if e_in else 0}
        if inv: ent["inv"] = inv
        if outv: ent["outv"] = outv
        lat["%d%s" % (c, lado)] = ent
print("calles laterales con trazo real:", {k: (bool(v["in"]), bool(v["out"]), v["uno"], v["Lin"]) for k, v in sorted(lat.items())})
# ---------------------------------------------------------------- accesos del lado ESTE sin semáforo (calles y accesos de servicio que desembocan en la calzada norte)
# Solo derecha-adentro / derecha-afuera: la calzada norte está separada por camellón, así que un auto del acceso solo puede incorporarse hacia el norte
# y uno que sale de la carretera gira a la derecha. Cada entrada es {s, k, w, ent, sal}: polilíneas [x lateral, s] que PARTEN de la línea de alto (13,5 m del eje) hacia afuera.
ACC_CLASES = CALLE_LAT + ("service",)
DOM_MIN, DOM_MAX = -150 + 20, 1233 + 170 - 20
def _centro(s_):
    f = (min(max(s_, S0), S0 + DS * (len(cl) - 1)) - S0) / DS; i = min(len(cl) - 2, int(f)); t = f - i
    return (cl[i][0] + (cl[i + 1][0] - cl[i][0]) * t, cl[i][1] + (cl[i + 1][1] - cl[i][1]) * t)
def _rumbo(s_):
    h = DS * 1.5; a_, b_ = _centro(s_ - h), _centro(s_ + h); dx, dz = b_[0] - a_[0], b_[1] - a_[1]; n = math.hypot(dx, dz) or 1; return dx / n, dz / n
def a_marco(p):
    """punto del mundo -> [x lateral, s] del marco de la simulación, de modo que P(x, s) de marco.js (línea central + x por la normal SUAVIZADA) caiga justo en el punto:
    la proyección al segmento más cercano no basta lejos de la carretera, donde la normal suavizada difiere unos grados de la del segmento."""
    d_, s_, q_, sd_ = proy_lado(p); x_ = sd_ * d_
    for _ in range(6):
        c_ = _centro(s_); tx, tz = _rumbo(s_); nx, nz = -tz, tx
        vx, vz = p[0] - c_[0], p[1] - c_[1]
        x_ = vx * nx + vz * nz; s_ += vx * tx + vz * tz
    return [round(x_, 1), round(s_, 1)]
def densifica(pts_, paso=4.0):
    """puntos de la polilínea cada `paso` m: el marco (x lateral, s) es curvo, y un segmento largo recto en el mundo no es recto ahí"""
    o = [pts_[0]]
    for p0, p1 in zip(pts_, pts_[1:]):
        n = max(1, int(math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / paso))
        for k in range(1, n + 1): o.append((p0[0] + (p1[0] - p0[0]) * k / n, p0[1] + (p1[1] - p0[1]) * k / n))
    return o
cands = []
for i, (tg, nd) in ways.items():
    if tg.get("highway") not in ACC_CLASES or tg.get("name") == NAME or tg.get("bridge"): continue
    pts_all = [W(xy(n)) for n in nd]
    for fin in (0, -1):
        m = pts_all[0] if fin == 0 else pts_all[-1]
        d0, s0, q, side = proy_lado(m)
        if side != 1 or d0 > 16 or not (DOM_MIN < s0 < DOM_MAX): continue
        if min(abs(s0 - s_) for s_ in S_SIM) < 46: continue                  # los cruces con semáforo ya tienen su calle lateral simulada
        pts_ = pts_all if fin == 0 else pts_all[::-1]
        lejos = next((p_ for p_ in pts_ if proy_lado(p_)[0] >= STOP_X), None)
        if lejos is None or proy_lado(lejos)[3] != 1: continue
        tr = desde_alto(pts_, 90)
        if not tr: continue
        Lt = sum(math.hypot(b_[0] - a_[0], b_[1] - a_[1]) for a_, b_ in zip(tr, tr[1:]))
        if Lt < 12: continue
        ow = tg.get("oneway")
        rol = "ambos" if ow in (None, "no") else ("entra" if ((fin == -1) if ow == "yes" else (fin == 0)) else "sale")
        cands.append(dict(s=s0, rol=rol, k=tg["highway"], L=Lt, tr=tr, id=i))
cands.sort(key=lambda c_: c_["s"])
def desplaza_mundo(pts_, off):
    """desplaza la polilínea (en coordenadas del mundo) `off` m a la DERECHA de su sentido de avance (X este, Z sur: derecha = (-dz, dx))"""
    o = []
    for k, q in enumerate(pts_):
        a_, b_ = pts_[max(0, k - 1)], pts_[min(len(pts_) - 1, k + 1)]; dx, dz = b_[0] - a_[0], b_[1] - a_[1]; n = math.hypot(dx, dz) or 1
        o.append((q[0] - dz / n * off, q[1] + dx / n * off))
    return o
acc = []; grupo = []
def cierra_grupo():
    if not grupo: return
    def mej(roles):
        ok = sorted([g for g in grupo if g["rol"] in roles], key=lambda g: -g["L"]); return ok[0] if ok else None
    e_i, e_o = mej(("entra", "ambos")), mej(("sale", "ambos"))
    ref = e_i or e_o
    tr_i = densifica(e_i["tr"]) if e_i else None; tr_o = densifica(e_o["tr"]) if e_o else None
    if e_i is not None and e_i is e_o:
        # la misma calle de doble sentido: cada sentido va por su derecha (a w/4 del eje, como las laterales), no de frente por la misma línea
        off = min(1.75, CLASE.get(ref["k"], 6.0) / 4)
        tr_o = desplaza_mundo(tr_o, off); tr_i = desplaza_mundo(tr_i, -off)            # la polilínea va hacia afuera: el que ENTRA la recorre al revés, su derecha es la izquierda de ésta
    acc.append(dict(s=round(sum(g["s"] for g in grupo) / len(grupo), 1), k=ref["k"], w=CLASE.get(ref["k"], 6.0), way=ref["id"],
                    ent=[a_marco(q) for q in tr_i] if tr_i else None, sal=[a_marco(q) for q in tr_o] if tr_o else None))
for c_ in cands:
    if grupo and c_["s"] - grupo[-1]["s"] > 14: cierra_grupo(); grupo = []
    grupo.append(c_)
cierra_grupo()
print("accesos del lado este sin semáforo:", [(a_["s"], a_["k"], bool(a_["ent"]), bool(a_["sal"])) for a_ in acc])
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

out = dict(cl=dict(s0=S0, ds=DS, p=[list(p) for p in cl]), lat=lat, acc=acc, calles=calles, puentes=puentes, qro=qro, areas=areas, pois=pois, agua=agua,
           fuente="© colaboradores de OpenStreetMap (ODbL 1.0), recorte del 15-dic-2026; sin nombres ni datos de contacto")
(AQUI.parent / "datos" / "osm-escenografia.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
(AQUI / "src" / "geo.js").write_text("// GENERADO por tools/preparar_osm.py. Datos © colaboradores de OpenStreetMap (ODbL 1.0).\nexport const GEO = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
print("calles", len(calles), "puentes", len(puentes), "qro", len(qro), "areas", len(areas), "pois", len(pois), "agua", len(agua), "centro", len(cl))
