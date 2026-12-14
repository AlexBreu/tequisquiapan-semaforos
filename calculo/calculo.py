#!/usr/bin/env python3
"""
Cálculo reproducible: semáforos de la carretera de acceso norte de Tequisquiapan.

Todo lo que alimenta el documento sale de este archivo:   python3 calculo.py   (necesita numpy)
Escribe resultados.json (para la página) y resumen.md (para revisar).

REGLAS DE HONESTIDAD
 - Cada entrada lleva su etiqueta: [DATO] verificado en fuente abierta, [NORMA] valor de norma,
   [PRÁCTICA] práctica internacional (México no fija el valor), [SUPUESTO] lo puse yo.
 - No existe el cronometraje actual de los semáforos ni aforos en el tramo: NO se calcula
   "% de mejora respecto de hoy". Se calcula (a) qué ciclo/verdes necesita cada escenario,
   (b) cuándo se satura, (c) cuánto cuesta cada segundo de demora, y (d) una tabla "si hoy
   el ciclo fuera X, la diferencia sería Y" para sustituir con el cronómetro.
"""
import json, math
from pathlib import Path
import numpy as np

OUT = Path(__file__).resolve().parent
rng = np.random.default_rng(20261214)

# ------------------------------------------------------------------ ENTRADAS
# Cruces de sur a norte. (id, nombre, distancia acumulada m, ancho de cruce est. m, separación calzadas m)
# Fuente: datos/cruces.csv (geometría de OSM; anchos = ESTIMACIÓN ±3 m)
CRUCES = [
    ("1", "Niños Héroes / H. Dunant",         0,    19, 10.6),
    ("2", "V. Carranza / L. Cárdenas",      322,    24, 15.3),
    ("3", "Juárez Poniente",                439,    24, 14.5),
    ("4", "Lucio Blanco / Col. Militar",    659,    26, 15.8),
    ("5", "Á. Obregón / Hacienda Grande",   883,    23, 14.5),
    ("6", "Entronque QRO 200",             1233,    27, 18.6),
]
N = len(CRUCES)
X = np.array([c[2] for c in CRUCES], float)
W = np.array([c[3] for c in CRUCES], float)

TDPA = 23000          # [DATO] SICT Datos Viales 2025 (año 2024): 22,377 (norte) y 23,832 (sur), ambos sentidos
K_HORA = 0.09         # [DATO, def. no verificada] K' 0.089-0.093 en MEX-120 norte
S_BASE = 1750         # [PRÁCTICA] veh/h/carril; HCM sugiere 1,750 para poblaciones <250 mil (sin abrir el HCM)
F_ADJ = 0.95          # [SUPUESTO] ajuste por vueltas y carril compartido
N_THR_MAIN = 2        # [DATO OSM] 2 carriles de paso por sentido (el 3.º es de vuelta izq.)
N_THR_MINOR = 1       # [SUPUESTO] 1 carril de entrada en la calle lateral
V_MAIN = 50 / 3.6     # [DATO OSM] 50 km/h etiquetados en la carretera en los cruces
V_MINOR = 30 / 3.6    # [DATO OSM] 30-40 km/h en calles laterales
A_DEC = 3.05          # [PRÁCTICA ITE] 10 ft/s²
T_REAC = 1.0          # [PRÁCTICA ITE] s
L_VEH = 6.0           # [PRÁCTICA ITE] 20 ft
W_MINOR = 8.0         # [SUPUESTO] ancho de la calle lateral
V_PED = 0.80          # [NORMA] NOM-034-SCT2/SEDATU-2022 y Manual SICT-SEDATU 2024
WALK_MIN = 7.0        # [NORMA] avance peatonal mínimo 7 s
G_MAIN_MIN = 15.0     # [SUPUESTO] verde mínimo carretera
G_MINOR_MIN = 10.0    # [SUPUESTO] verde mínimo calle lateral
T_AN = 0.25           # [PRÁCTICA HCM] periodo de análisis 15 min
K_PRE = 0.5           # [PRÁCTICA HCM] factor de tiempo fijo
SAT_LIM = 0.95
C_MIN, C_MAX = 40, 120  # [SUPUESTO] rango práctico de ciclo

# Escenarios de demanda. mult = multiplicador sobre el TDPA (SUPUESTO, ver contraste visitantes);
# D = reparto direccional del sentido pico (0.506 [DATO] entre semana; 0.55 y 0.65 [SUPUESTO])
ESC = {
    "semana": dict(nombre="Entre semana, hora pico",          mult=1.0, D=0.506, lat={"bajo": 100, "medio": 250, "alto": 400}),
    "finde":  dict(nombre="Fin de semana normal",             mult=1.3, D=0.55,  lat={"bajo": 150, "medio": 300, "alto": 500}),
    "feria":  dict(nombre="Feria o puente: éxodo del domingo", mult=1.6, D=0.65,  lat={"bajo": 150, "medio": 400, "alto": 600}),
}
# Demanda de entrada por la calle lateral (veh/h por cruce) [SUPUESTO]: se declara por escenario en ESC["lat"].
LATERAL = {"bajo": 100, "medio": 250, "alto": 400}   # solo para etiquetar
PED_MODOS = {
    "ninguno":  "Sin fase peatonal protegida (solo para ver el costo de proteger)",
    "dos":      "Peatón en 2 etapas (con refugio en el camellón)",
    "una":      "Peatón en 1 etapa (cruce completo)",
}

VOT = {"bajo": 36, "medio": 61, "alto": 63}   # MXN/h: IMT Notas 201 por segunda mano (León) e IMCO 2026 (proxy Querétaro)
PORC_DIA_CON_COLA = 0.5                         # [SUPUESTO] parte del tránsito diario que viaja en horas donde la demora importa


# ------------------------------------------------------------------ MODELO DE UN CRUCE
# Los cruces 1 y 6 reciben tránsito que viene de zona de 80 km/h (OSM: límite 80 a 34-84 m del alto): el
# amarillo se calcula con esa velocidad, salvo que se alargue la zona de 50 (propuesta del plan).
V_APROX = [80 / 3.6, 50 / 3.6, 50 / 3.6, 50 / 3.6, 50 / 3.6, 80 / 3.6]
IZQ_BASE = "protegida"   # [TESTIMONIO, POR CONFIRMAR] hoy los semáforos de la carretera tienen flecha de izquierda: izquierdas juntas, luego rectos
P_IZQ = 0.08           # [SUPUESTO] fracción de la aproximación que da vuelta a la izquierda (se varía 0.05-0.15)
PED_ESPERA_MAX = 60.0  # [SUPUESTO] espera máxima tolerable de un peatón (s); más allá se cruza en rojo
TC_IZQ, TF_IZQ = 4.1, 2.2   # [PRÁCTICA HCM, valores típicos, no abiertos en esta sesión] brecha crítica y de seguimiento
CARR6 = 2             # [DATO OSM, CSV] carriles de entrada de cada conector del entronque (si fuera 1, ver variante)
LAT6_ANCLA = 280      # cruce 6, POR CONECTOR, entre semana: 12,237 (TDPA QRO-200) x K' 0.076 / 2 conectores x 60 % que no usa el enlace libre; x multiplicador del escenario


def tiempos_fijos(i, v_aprox=None):
    """Amarillos y todo-rojo (forma ITE). México no fija valores (ver datos/03)."""
    v = V_APROX[i] if v_aprox is None else v_aprox
    y1 = round(T_REAC + v / (2 * A_DEC), 1)                          # amarillo de la carretera
    ar1 = round((W_MINOR + L_VEH) / v, 1)                            # todo-rojo tras la carretera
    y2 = max(3.0, round(T_REAC + V_MINOR / (2 * A_DEC), 1))         # amarillo de la lateral
    ar2 = round((W[i] + L_VEH) / V_MINOR, 1)                         # todo-rojo tras la lateral (cruza todo el ancho)
    return y1, ar1, y2, ar2


def demora_hcm(C, g, q, cap):
    """Demora de control (s/veh): uniforme d1 + incremental d2 (HCM, tiempo fijo, aislado)."""
    X_ = q / cap if cap > 0 else 9.9
    d1 = 0.5 * C * (1 - g / C) ** 2 / (1 - min(1.0, X_) * g / C)
    d2 = 900 * T_AN * ((X_ - 1) + math.sqrt((X_ - 1) ** 2 + 8 * K_PRE * X_ / (cap * T_AN)))
    return d1 + d2, X_


def cap_izq_permitida(q_frente, g, C):
    """Capacidad de la vuelta izquierda permitida frente a un flujo opuesto q_frente (Harders/brechas), veh/h."""
    if q_frente <= 0:
        return 3600 / TF_IZQ
    cap_verde = q_frente * math.exp(-q_frente * TC_IZQ / 3600) / (1 - math.exp(-q_frente * TF_IZQ / 3600))
    return cap_verde * g / C + 2 * 3600 / C     # + 2 vehículos por ciclo que salen al final del verde


def evaluar(i, C, q_main, q_lat, ped, q_opp=None, p_izq=P_IZQ, izq=IZQ_BASE, q_lat6=None, fases6=2, carriles6=CARR6):
    """Un cruce: carretera (pico) + lateral(es) + peatón + vueltas izquierdas."""
    if q_opp is None:
        q_opp = q_main * 0.49 / 0.51
    y1, ar1, y2, ar2 = tiempos_fijos(i)
    # cruce 6: la demanda de los conectores se ancla en ~280 veh/h x multiplicador (no sigue al selector lateral)
    ql = q_lat6 if (i == 5 and q_lat6 is not None) else q_lat
    fases_lat = fases6 if i == 5 else 1         # cruce 6: dos conectores a 23 m; 2 fases en serie o 1 si corren juntos
    L = y1 + ar1 + fases_lat * (y2 + ar2)       # l = e => tiempo perdido = amarillo + todo-rojo
    s_m = S_BASE * N_THR_MAIN * F_ADJ
    s_l = S_BASE * N_THR_MINOR * F_ADJ
    # cruce 6: ql es la demanda de CADA conector y cada conector tiene `carriles6` carriles de entrada (CSV de OSM: 2)
    s_lg = S_BASE * (carriles6 if i == 5 else N_THR_MINOR) * F_ADJ
    ym, yl = q_main / s_m, ql / s_lg
    # vueltas izquierdas: las del sentido opuesto enfrentan el flujo pico
    qL_op = p_izq * q_opp
    g_izq = 0.0
    yL = 0.0
    if izq == "protegida":
        yL = p_izq * max(q_main, q_opp) / s_l
        L += y1 + ar1
        g_izq_min = 6.0
    Y_lat = yl * fases_lat          # fases laterales en serie suman sus razones de flujo
    Y = ym + Y_lat + yL
    g_tot = C - L
    g_web_l = g_tot * Y_lat / Y if Y > 0 else G_MINOR_MIN
    g_web_i = g_tot * yL / Y if (Y > 0 and izq == "protegida") else 0.0
    if ped == "ninguno" or i == 5:
        # cruce 6: no hay cruce peatonal en el entronque (OSM: el único paso está 113 m al sur); no se promueve uno
        g_ped = 0.0
    else:
        Wp = W[i] if ped == "una" else W[i] / 2
        m_ite = WALK_MIN + Wp / V_PED - y2 - ar2          # avance 7 s + despeje a 0.8 m/s, descontando amarillo y todo-rojo
        m_mx = Wp / V_PED + 5 - y2                         # Manual SICT-SEDATU 2024: tVP = TmínC + 5 - ámbar (TmínC = Wp/0.8)
        g_ped = max(m_ite, m_mx)
    if i == 5:
        g_l = max(g_web_l, fases_lat * G_MINOR_MIN)
        g_ped_fase = g_l / 2
    else:
        # el tope de espera peatonal obliga a dar a la lateral al menos C - tope de verde (no vuelve inviable el ciclo)
        g_tope = (C - PED_ESPERA_MAX) if ped != "ninguno" else 0.0
        g_l = max(g_web_l, g_ped, G_MINOR_MIN, g_tope)
        g_ped_fase = g_l
    g_i = max(g_web_i, g_izq_min) if izq == "protegida" else 0.0
    g_m = g_tot - g_l - g_i
    ok_verde = g_m >= G_MAIN_MIN
    g_m_ef = max(g_m, 0.1)
    cap_m = s_m * g_m_ef / C
    g_l_fase = g_l / fases_lat      # verde de cada fase lateral (cruce 6: uno por conector)
    cap_l = s_lg * g_l_fase / C
    d_m, X_m = demora_hcm(C, g_m_ef, q_main, cap_m)
    d_l, X_l = demora_hcm(C, g_l_fase, ql, cap_l)
    r_ped = C - g_ped_fase
    if i == 5:
        r_ped = 0.0   # sin peatón en el cruce 6
    if izq == "protegida":
        X_i = (p_izq * max(q_main, q_opp)) / (s_l * g_i / C) if g_i > 0 else 9.9
    else:
        cap_i = cap_izq_permitida(q_main, g_m_ef, C)      # las izquierdas del sentido opuesto enfrentan el flujo pico
        X_i = qL_op / cap_i
    # fondo de cola de la aproximación pico: Qmax = q*r/(1 - q/s), más el 95 % de aleatoriedad, más desbordamiento
    arr_rojo = q_main * (C - g_m_ef) / 3600
    Qd = arr_rojo / max(1 - q_main / s_m, 0.05)
    desb = max(0.0, (q_main - cap_m) * T_AN)
    cola95 = Qd + 1.645 * math.sqrt(max(Qd, 0.1)) + desb
    ped_ok = (ped == "ninguno") or (i == 5) or (r_ped <= PED_ESPERA_MAX)
    return dict(C=C, y1=y1, ar1=ar1, y2=y2, ar2=ar2, L=round(L, 1), Gm=round(g_m, 1), Gl=round(g_l, 1), Gi=round(g_i, 1),
                g_ped=round(g_ped, 1), Xm=round(X_m, 3), Xl=round(X_l, 3), Xi=round(X_i, 3), dm=round(d_m, 1), dl=round(d_l, 1),
                espera_ped_media=round(r_ped ** 2 / (2 * C), 1) if ped != "ninguno" else None,
                espera_ped_max=round(r_ped, 1) if ped != "ninguno" else None,
                espera_ped_max_sin_escalonar=round(2 * r_ped, 1) if ped == "dos" else None,
                cola95_veh=round(cola95, 1), cola95_m=round(cola95 * 7.0 / N_THR_MAIN, 0),
                cap_main=round(cap_m), factible=bool(ok_verde),
                ok=bool(ok_verde and X_m <= SAT_LIM and X_l <= SAT_LIM and X_i <= SAT_LIM and ped_ok))


def costo(r, q_main, q_lat):
    return q_main * r["dm"] + q_lat * r["dl"]


def mejor_ciclo_comun(q_main, q_lat, ped, q_opp=None, p_izq=P_IZQ, izq=IZQ_BASE, q_lat6=None, fases6=2, carriles6=CARR6):
    """Un solo ciclo para los 6 cruces (necesario para coordinar)."""
    opciones = []
    for C in range(C_MIN, C_MAX + 1, 5):
        rs = [evaluar(i, C, q_main, q_lat, ped, q_opp, p_izq, izq, q_lat6, fases6, carriles6) for i in range(N)]
        todos_ok = all(r["ok"] for r in rs)
        tot = sum(costo(r, q_main, q_lat) for r in rs)
        peor = max(max(r["Xm"], r["Xl"], r["Xi"]) for r in rs)
        opciones.append((todos_ok, tot, peor, C, rs))
    buenos = [o for o in opciones if o[0]]
    sel = min(buenos, key=lambda o: o[1]) if buenos else min(opciones, key=lambda o: o[2])
    return dict(C=sel[3], saturado=not sel[0], cruces=sel[4], peorX=round(sel[2], 3))


# ------------------------------------------------------------------ ONDA VERDE
DT = 0.5


def sim_lote(offs, C, G, v, sentido):
    """
    Vehículo de flujo libre (sin colas) que sale a un instante uniforme del ciclo y espera en rojo.
    offs: (K, N) inicio del verde de la carretera en cada cruce. Devuelve demora media (s), paradas
    medias y fracción que no para, para cada uno de los K juegos de desfases.
    """
    K = offs.shape[0]
    t0 = np.arange(0, C, DT)
    idx = list(range(N)) if sentido == "NB" else list(range(N - 1, -1, -1))
    t = np.broadcast_to(t0, (K, len(t0))).copy()
    demora = np.zeros_like(t)
    paradas = np.zeros_like(t)
    prev = None
    for i in idx:
        if prev is not None:
            t = t + abs(X[i] - X[prev]) / v
        fase = (t - offs[:, i][:, None]) % C
        rojo = fase >= G[i]
        esp = np.where(rojo, C - fase, 0.0)
        t = t + esp
        demora += esp
        paradas += rojo
        prev = i
    return demora.mean(1), paradas.mean(1), (paradas == 0).mean(1)


def optimizar_offsets(C, G, v, w_nb, w_sb, restarts=12, sweeps=5):
    """Minimiza la demora ponderada de progresión (NB*w_nb + SB*w_sb) por descenso por coordenadas."""
    cands = np.arange(0, C, 1.0)
    best, best_j = None, 1e9
    for _ in range(restarts):
        off = rng.uniform(0, C, N).round()
        off[0] = 0
        for _s in range(sweeps):
            for i in range(1, N):
                M = np.tile(off, (len(cands), 1))
                M[:, i] = cands
                dn, _p, _l = sim_lote(M, C, G, v, "NB")
                ds, _p, _l = sim_lote(M, C, G, v, "SB")
                off[i] = cands[int(np.argmin(w_nb * dn + w_sb * ds))]
        dn, _p, _l = sim_lote(off[None, :], C, G, v, "NB")
        ds, _p, _l = sim_lote(off[None, :], C, G, v, "SB")
        j = float(w_nb * dn[0] + w_sb * ds[0])
        if j < best_j:
            best, best_j = off.copy(), j
    return best


def prog_stats(off, C, G, v):
    out = {}
    for s in ("NB", "SB"):
        d, p, l = sim_lote(off[None, :], C, G, v, s)
        out[s] = dict(demora=round(float(d[0]), 1), paradas=round(float(p[0]), 2), sin_parar=round(float(l[0]), 3))
    return out


def prog_azar(C, G, v, n=600):
    offs = rng.uniform(0, C, (n, N))
    out = {}
    for s in ("NB", "SB"):
        d, p, l = sim_lote(offs, C, G, v, s)
        out[s] = dict(demora=round(float(d.mean()), 1), paradas=round(float(p.mean()), 2), sin_parar=round(float(l.mean()), 3))
    return out


# ------------------------------------------------------------------ AMBULANCIA
def ambulancia(C, G, off, q_main, rutas, v_amb=60 / 3.6, costo_cruce_rojo=6.0, n=4000):
    """Promedia los dos sentidos (la mitad de las salidas van hacia el norte y la mitad hacia el sur)."""
    a = _amb(C, G, off, q_main, rutas, v_amb, costo_cruce_rojo, n // 2)
    b = _amb(C, G, off, q_main, list(reversed(rutas)), v_amb, costo_cruce_rojo, n // 2)
    out = {}
    for k in a:
        out[k] = dict(media=round((a[k]["media"] + b[k]["media"]) / 2, 1), p90=round(max(a[k]["p90"], b[k]["p90"]), 1))
    out["por_sentido_ahorro_bajo"] = dict(sentido_1_a_6=a["ahorro_bajo"]["media"], sentido_6_a_1=b["ahorro_bajo"]["media"])
    out["por_sentido_ahorro_alto"] = dict(sentido_1_a_6=a["ahorro_alto"]["media"], sentido_6_a_1=b["ahorro_alto"]["media"])
    return out


def _amb(C, G, off, q_main, rutas, v_amb, costo_cruce_rojo, n):
    """
    Tiempo perdido en semáforos por una ambulancia que va de sur a norte por los cruces de `rutas`.
    Dos referencias sin preempción (México SÍ permite pasar en rojo a emergencias: RTCPJF 118, 165-167;
    Reglamento Tequisquiapan 50 y 53):
      a) 'espera': se detiene, espera verde y desahoga la cola de su carril (límite alto)
      b) 'cruza en rojo': frena, mira y cruza: costo fijo de `costo_cruce_rojo` s por semáforo en rojo (límite bajo)
    Con preempción: residual 1 s por semáforo que estaba en rojo (el detector avisa ~300 m antes).
    """
    res_espera, res_rojo, res_pre = [], [], []
    h = 3600 / (S_BASE * F_ADJ)           # 2.17 s entre vehículos en cola
    for _ in range(n):
        t = rng.uniform(0, 3600)           # instante de salida (fase aleatoria del ciclo)
        te = tr = tp = 0.0
        tt_e = tt_r = t
        prev = None
        for i in rutas:
            if prev is not None:
                d = abs(X[i] - X[prev]) / v_amb
                tt_e += d; tt_r += d
            prev = i
            for modo in ("e", "r"):
                tc = tt_e if modo == "e" else tt_r
                fase = (tc - off[i]) % C
                if fase >= G[i]:
                    if modo == "e":
                        tiempo_rojo = fase - G[i]
                        cola_carril = (q_main / N_THR_MAIN) * tiempo_rojo / 3600
                        w = (C - fase) + cola_carril * h
                        tt_e += w; te += w
                    else:
                        tt_r += costo_cruce_rojo; tr += costo_cruce_rojo
        # preempción: 1 s por semáforo que habría estado en rojo en la referencia 'rojo'
        tp = 0.0
        tc = t; prev = None
        for i in rutas:
            if prev is not None:
                tc += abs(X[i] - X[prev]) / v_amb
            prev = i
            if ((tc - off[i]) % C) >= G[i]:
                tp += 1.0
        res_espera.append(te); res_rojo.append(tr); res_pre.append(tp)
    f = lambda a: dict(media=round(float(np.mean(a)), 1), p90=round(float(np.percentile(a, 90)), 1))
    ahorro_alto = np.array(res_espera) - np.array(res_pre)
    ahorro_bajo = np.array(res_rojo) - np.array(res_pre)
    return dict(sin_preempcion_espera=f(res_espera), sin_preempcion_cruza_rojo=f(res_rojo),
                con_preempcion=f(res_pre), ahorro_bajo=f(ahorro_bajo), ahorro_alto=f(ahorro_alto))


# ------------------------------------------------------------------ CORRIDA
def correr():
    R = {"entradas": {}, "cruces": [dict(id=c[0], nombre=c[1], x=c[2], ancho=c[3], sep=c[4]) for c in CRUCES]}
    R["entradas"] = dict(TDPA=TDPA, K=K_HORA, S_BASE=S_BASE, F_ADJ=F_ADJ, V_PED=V_PED, WALK_MIN=WALK_MIN,
                         V_MAIN_kmh=50, V_PROG_kmh=45, LATERAL=LATERAL, ESC=ESC, VOT=VOT)

    # --- 1. validaciones a mano (se imprimen y se guardan)
    y1, ar1, y2, ar2 = tiempos_fijos(1)
    chk = dict(amarillo_carretera_s=y1, todo_rojo_tras_carretera_s=ar1, amarillo_lateral_s=y2,
               todo_rojo_tras_lateral_cruce2_s=ar2)
    # Webster a mano para un caso simple: y1+ar1+y2+ar2 = L ; Y = 0.30 ; C = (1.5L+5)/(1-Y)
    L_ = y1 + ar1 + y2 + ar2
    chk["Webster_a_mano_Y0.30_s"] = round((1.5 * L_ + 5) / (1 - 0.30), 1)
    r_t = evaluar(1, 90, 1050, 250, "dos", 1020)
    chk["caso_90s_demora_main_s"] = r_t["dm"]
    # prueba de coherencia del HCM: con X<<1 y g/C=0.5, d1 ~ 0.5*C*0.25/(1-0.5*X*... ) ; se verifica a mano abajo
    d_ref, _ = demora_hcm(90, 45, 100, 3000)   # X=0.033 -> d1 ~ 0.5*90*0.25/(1-0.0167)=11.4
    chk["HCM_d1_X0.033_C90_g45_s"] = round(d_ref, 1)
    R["validacion"] = chk

    # --- 2. contraste visitantes -> vehículos adicionales (SUPUESTOS declarados)
    cont = []
    for vis in (25000, 50000):
        for occ, auto, corr in ((3.0, 0.70, 0.60), (3.5, 0.50, 0.40), (2.5, 0.85, 0.80)):
            veh_dia = vis * auto / occ
            viajes = veh_dia * 2          # ida y vuelta el mismo día
            en_corr = viajes * corr
            cont.append(dict(visitantes_dia=vis, ocup=occ, pct_auto=auto, pct_corredor=corr,
                             viajes_extra_dia=round(en_corr), pct_sobre_TDPA=round(100 * en_corr / TDPA)))
    R["contraste_visitantes"] = cont

    # --- 3. escenarios x lateral x modo peatonal
    casos = {}
    for ek, e in ESC.items():
        q2 = TDPA * K_HORA * e["mult"]
        qp = round(q2 * e["D"] / 50) * 50
        qo = qp * (1 - e["D"]) / e["D"]
        for lk, lv in LATERAL.items():
            ql = e["lat"][lk]
            for pk in PED_MODOS:
                com = mejor_ciclo_comun(qp, ql, pk, qo, q_lat6=LAT6_ANCLA * e["mult"])
                C = com["C"]
                Gm = np.array([r["Gm"] for r in com["cruces"]])
                vprog = 45 / 3.6
                w_nb, w_sb = qp / (qp + qo), qo / (qp + qo)   # sentido pico = NB (sur->norte) por convención
                off = optimizar_offsets(C, Gm, vprog, w_nb, w_sb)
                casos[f"{ek}|{lk}|{pk}"] = dict(
                    q_pico=qp, q_opuesto=round(qo), q_lateral=round(ql), C=C, saturado=com["saturado"], peorX=com["peorX"],
                    cruces=com["cruces"], offsets=[int(o) for o in off],
                    prog=dict(coord=prog_stats(off, C, Gm, vprog), azar=prog_azar(C, Gm, vprog)))
    R["casos"] = casos

    # --- 4. malla de demanda para la página (ciclo común y verdes), q sentido pico x lateral x modo peatonal
    malla = {}
    for qp in range(800, 2651, 50):
        for lat in range(100, 601, 50):
            for pk in PED_MODOS:
                com = mejor_ciclo_comun(qp, lat, pk, qp * 0.45 / 0.55, q_lat6=LAT6_ANCLA * qp / 1050)
                cr = com["cruces"]
                malla[f"{qp}|{lat}|{pk}"] = dict(
                    C=com["C"], sat=com["saturado"], X=com["peorX"],
                    Gm=[round(float(r["Gm"])) for r in cr], Gl=[round(float(r["Gl"])) for r in cr],
                    dm=round(float(np.mean([r["dm"] for r in cr])), 1),
                    cola=int(max(r["cola95_m"] for r in cr)),
                    ep=None if pk == "ninguno" else round(float(np.mean([r["espera_ped_media"] for r in cr])), 1),
                    epx=None if pk == "ninguno" else round(float(np.max([r["espera_ped_max"] for r in cr])), 1))
    R["malla"] = malla

    # --- 5. umbral de saturación (ciclo común) por demanda lateral y modo peatonal
    umb = {}
    for lat in (100, 250, 400):
        umb[str(lat)] = {}
        for pk in PED_MODOS:
            ult = None
            for qp in range(400, 3400, 50):
                if mejor_ciclo_comun(qp, lat, pk, qp * 0.45 / 0.55, q_lat6=LAT6_ANCLA * qp / 1050)["saturado"]:
                    break
                ult = qp
            umb[str(lat)][pk] = ult
    R["umbral_saturacion_q_pico"] = umb

    # --- 5b. el umbral depende del tope de espera peatonal (SUPUESTO): se muestra con tres valores
    global PED_ESPERA_MAX
    guardado = PED_ESPERA_MAX
    tope = {}
    for cap in (60.0, 90.0, 1e9):
        PED_ESPERA_MAX = cap
        tope[str(int(cap)) if cap < 1e8 else "sin_tope"] = {}
        for pk in ("dos", "una"):
            ult = None
            for qp in range(400, 3400, 50):
                if mejor_ciclo_comun(qp, 250, pk, qp * 0.45 / 0.55, q_lat6=LAT6_ANCLA * qp / 1050)["saturado"]:
                    break
                ult = qp
            tope[str(int(cap)) if cap < 1e8 else "sin_tope"][pk] = ult
    PED_ESPERA_MAX = guardado
    R["umbral_vs_tope_peaton"] = tope

    # --- 5c. variantes del umbral (peatón en dos etapas, tope 60 s, lateral 250)
    var = {}
    for nombre, kw in (("base", {}), ("izq_permitida", {"izq": "permitida"}), ("cruce6_una_fase", {"fases6": 1}), ("izq_protegida_8", {"izq": "protegida"}), ("izq_protegida_15", {"izq": "protegida", "p_izq": 0.15})):
        ult = None
        for qp in range(400, 3400, 50):
            if mejor_ciclo_comun(qp, 250, "dos", qp * 0.45 / 0.55, q_lat6=LAT6_ANCLA * qp / 1050, **kw)["saturado"]:
                break
            ult = qp
        var[nombre] = ult
    R["umbral_variantes"] = var

    # --- 6. ciclo y capacidad vs ciclo (cruce 3, el más cargado de peatón), para el gráfico
    curva = {}
    for pk in PED_MODOS:
        pts = []
        for C in range(40, 131, 5):
            r = evaluar(2, C, 1500, 300, pk, 1500 * 0.45 / 0.55)
            pts.append(dict(C=C, cap=r["cap_main"], Gm=r["Gm"], Gl=r["Gl"], Xm=r["Xm"], dm=r["dm"], factible=r["factible"]))
        curva[pk] = pts
    R["curva_cruce3_finde"] = curva

    # --- 7. "dónde estás": demora de la carretera según ciclo y % de verde (para sustituir con el cronómetro)
    ref = {}
    for ek in ESC:
        e = ESC[ek]
        qp = round(TDPA * K_HORA * e["mult"] * e["D"] / 50) * 50
        prop = casos[f"{ek}|medio|dos"]["cruces"]
        prop_d = float(np.mean([r["dm"] for r in prop]))
        tabla = []
        for C in (60, 90, 120):
            fila = []
            for share in (0.4, 0.5, 0.6, 0.7):
                ds, xs = [], []
                for i in range(N):
                    y1_, ar1_, y2_, ar2_ = tiempos_fijos(i)
                    L_ = y1_ + ar1_ + y2_ + ar2_
                    g = (C - L_) * share
                    cap = S_BASE * N_THR_MAIN * F_ADJ * g / C
                    d, X_ = demora_hcm(C, g, qp, cap)
                    ds.append(d); xs.append(X_)
                fila.append(dict(verde_pct=int(share * 100), demora=round(float(np.mean(ds)), 1), X=round(float(np.mean(xs)), 2)))
            tabla.append(dict(ciclo=C, celdas=fila))
        ref[ek] = dict(q_pico=qp, demora_propuesta_media=round(prop_d, 1), C_propuesto=casos[f"{ek}|medio|dos"]["C"], tabla=tabla)
    R["donde_estas"] = ref

    # --- 7b. sensibilidad: vueltas a la izquierda (permitida o protegida) y espera peatonal
    sens = {}
    for ek, e in ESC.items():
        qp = round(TDPA * K_HORA * e["mult"] * e["D"] / 50) * 50
        qo = qp * (1 - e["D"]) / e["D"]
        ql = e["lat"]["medio"]
        for pk in ("dos",):
            for p in (0.05, 0.08, 0.15):
                for izq in ("permitida", "protegida"):
                    com = mejor_ciclo_comun(qp, ql, pk, qo, p, izq, q_lat6=LAT6_ANCLA * e["mult"])
                    sens[f"{ek}|{pk}|{int(p*100)}|{izq}"] = dict(
                        C=com["C"], saturado=com["saturado"], X=com["peorX"],
                        Xi=max(r["Xi"] for r in com["cruces"]), Gm=[float(r["Gm"]) for r in com["cruces"]])
    R["sens_izquierdas"] = sens
    # variante del cruce 6: los dos conectores corren en una sola fase lateral (si no hay conflicto entre ellos)
    v6 = {}
    for ek, e in ESC.items():
        qp = round(TDPA * K_HORA * e["mult"] * e["D"] / 50) * 50
        qo = qp * (1 - e["D"]) / e["D"]
        for f6, c6 in ((1, 2), (2, 2), (2, 1), (1, 1)):     # (fases laterales, carriles por conector)
            com = mejor_ciclo_comun(qp, e["lat"]["medio"], "dos", qo, q_lat6=LAT6_ANCLA * e["mult"], fases6=f6, carriles6=c6)
            r6 = com["cruces"][5]
            v6[f"{ek}|{f6}" + ("" if c6 == 2 else "|c1")] = dict(C=com["C"], saturado=com["saturado"], X=com["peorX"],
                                    X6=r6["Xm"], Xl6=r6["Xl"], X15=max(r["Xm"] for r in com["cruces"][:5]),
                                    Gm6=r6["Gm"], Gl6=r6["Gl"])
    R["cruce6_variante"] = v6
    # amarillo en los extremos: con 80 km/h y con la zona de 50 alargada
    R["amarillos_extremos"] = dict(
        cruce1_con_80=tiempos_fijos(0)[:2], cruce1_con_50=tiempos_fijos(0, 50 / 3.6)[:2],
        cruce6_con_80=tiempos_fijos(5)[:2], cruce6_con_50=tiempos_fijos(5, 50 / 3.6)[:2])

    # --- 8. dinero: valor de 1 s de demora por vehículo por semáforo
    n_anual = TDPA * 365
    val = {}
    for vk, v in VOT.items():
        val[vk] = round(n_anual * PORC_DIA_CON_COLA / 3600 * v)
    R["valor_1s_por_semaforo_MXN_ano"] = val
    ben = []
    for d0 in (15, 25, 40):
        for red in (0.10, 0.15, 0.30):
            seg = d0 * red
            bajo = seg * N * val["bajo"]
            alto = seg * N * val["alto"]
            ben.append(dict(demora_hoy=d0, reduccion=red, seg_ahorrados=round(seg, 1),
                            ahorro_anual_MXN_bajo=round(bajo), ahorro_anual_MXN_alto=round(alto)))
    R["beneficio_ilustrativo"] = ben

    # --- 9. ambulancia, con los offsets del caso de entre semana (ped dos etapas, lateral medio)
    amb = {}
    base = casos["semana|medio|dos"]
    off = np.array(base["offsets"], float)
    C = base["C"]
    Gm = np.array([r["Gm"] for r in base["cruces"]])
    rutas = {"recorrido completo (cruces 1-6)": list(range(6)),
             "desde la clínica (cruces 2-1)": [1, 0],
             "mitad sur (1-3)": [0, 1, 2],
             "centro (2-3)": [1, 2],
             "solo cruce 1": [0]}
    for nombre, idx in rutas.items():
        amb[nombre] = ambulancia(C, Gm, off, base["q_pico"], idx)
    R["ambulancia_semana"] = amb
    off_f = np.array(casos["feria|medio|dos"]["offsets"], float)
    Cf = casos["feria|medio|dos"]["C"]
    Gf = np.array([r["Gm"] for r in casos["feria|medio|dos"]["cruces"]])
    R["ambulancia_feria"] = {"recorrido completo (cruces 1-6)": ambulancia(Cf, Gf, off_f, casos["feria|medio|dos"]["q_pico"], list(range(6)))}

    return R


def resumen(R):
    L = []
    L.append("# Resumen del cálculo (generado por calculo.py)\n")
    L.append("## Validación a mano\n" + json.dumps(R["validacion"], ensure_ascii=False, indent=1))
    L.append("\n## Contraste visitantes -> vehículos extra por día (% sobre TDPA)\n")
    for c in R["contraste_visitantes"]:
        L.append(f"- {c['visitantes_dia']:,} visitantes/día, {c['ocup']} ocup., {int(c['pct_auto']*100)}% auto, {int(c['pct_corredor']*100)}% corredor -> +{c['pct_sobre_TDPA']}%")
    L.append("\n## Escenarios (lateral medio)\n")
    for ek in ESC:
        for pk in PED_MODOS:
            c = R["casos"][f"{ek}|medio|{pk}"]
            L.append(f"- {ek}/{pk}: q_pico={c['q_pico']} C={c['C']} saturado={c['saturado']} peorX={c['peorX']} "
                     f"Gm={[float(r['Gm']) for r in c['cruces']]} Gl={[float(r['Gl']) for r in c['cruces']]} "
                     f"offsets={c['offsets']}")
            L.append(f"    prog coord={c['prog']['coord']}  azar={c['prog']['azar']}")
            L.append(f"    cola95_m={[float(r['cola95_m']) for r in c['cruces']]}  espera_ped_media={[r['espera_ped_media'] for r in c['cruces']]}")
    L.append("\n## Umbral de saturación (q sentido pico, veh/h)\n" + json.dumps(R["umbral_saturacion_q_pico"]))
    L.append("\n## Dónde estás (ciclo x % verde)\n" + json.dumps(R["donde_estas"], ensure_ascii=False))
    L.append("\n## Valor de 1 s por semáforo (MXN/año)\n" + json.dumps(R["valor_1s_por_semaforo_MXN_ano"]))
    L.append("\n## Ambulancia (semana)\n" + json.dumps(R["ambulancia_semana"], ensure_ascii=False, indent=1))
    L.append("\n## Ambulancia (feria)\n" + json.dumps(R["ambulancia_feria"], ensure_ascii=False, indent=1))
    return "\n".join(L)


if __name__ == "__main__":
    R = correr()
    (OUT / "resultados.json").write_text(json.dumps(R, ensure_ascii=False))
    (OUT / "resumen.md").write_text(resumen(R))
    print(resumen(R))
