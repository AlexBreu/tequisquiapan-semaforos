#!/usr/bin/env python3
"""Puente peatonal junto al cruce 2: rodeo con rampas y comparación de reemplazos.

Lee resultados.json (hay que correr antes calculo.py). Escribe puente.json.
Etiquetas: [DATO] fuente abierta, [NORMA], [SUPUESTO] puesto por el autor, [ESTIMACION] del ciudadano que propone.
Todo lo del puente (ubicación, tamaño) viene de una imagen de un mapa que NO es OpenStreetMap: está por confirmar en campo.
"""
import json, math
from pathlib import Path

AQUI = Path(__file__).resolve().parent
R = json.loads((AQUI / "resultados.json").read_text(encoding="utf-8"))

H_ALTURAS = [6.0, 7.0]            # [SUPUESTO] elevación a salvar: gálibo 5.5 m preferible (Manual SCT 2018) + ~0.5-1.5 m de estructura
PENDIENTES = {"5 %": 0.05, "6 %": 0.06, "8.33 %": 1 / 12}   # NOM-004-SEDATU-2023 §8.1.6 (5 %, máx. 6 %); ADA 1:12
DESCANSO = 1.5                    # [NORMA] NOM-004: descansos de 1.50 m, tramos de máx. 20 m entre descansos
TRAMO_MAX = 20.0
CLARO = 33.0                      # [SUPUESTO] tablero sobre las dos calzadas + camellón + banquetas
APROX = 24.0                      # [SUPUESTO] caminata del cruce al pie de cada rampa (la imagen las muestra junto al cruce)
ANCHO_CRUCE = 24.0                # [ESTIMACION OSM] cruce 2
V_NORMA = 0.80                    # [NORMA] velocidad de proyecto peatonal
V_ADULTO = 1.10                   # [SUPUESTO] velocidad habitual de un adulto en rampa (se sustituye con medición)


def rampa(h, s):
    horiz = h / s
    descansos = max(0, math.ceil(horiz / TRAMO_MAX) - 1) * DESCANSO
    return horiz + descansos


out = {"rampas": [], "a_nivel": {}, "opcion_cruce_aparte": {}, "opcion_en_cruce2": {}}
for h in H_ALTURAS:
    for nombre, s in PENDIENTES.items():
        r = rampa(h, s)
        total = 2 * r + CLARO + 2 * APROX
        out["rampas"].append(dict(h=h, pendiente=nombre, rampa_m=round(r), recorrido_m=round(total),
                                  t_norma_s=round(total / V_NORMA), t_adulto_s=round(total / V_ADULTO)))

# cruce a nivel con fase peatonal en el cruce 2 (índice 1): espera y cruce, por escenario
for k in ("semana", "finde", "feria"):
    c = R["casos"][f"{k}|medio|dos"]["cruces"][1]
    cuna = R["casos"][f"{k}|medio|una"]["cruces"][1]
    cnin = R["casos"][f"{k}|medio|ninguno"]
    cruzar = ANCHO_CRUCE / V_ADULTO
    out["a_nivel"][k] = dict(espera_media_s=c["espera_ped_media"], espera_max_escalonada_s=c["espera_ped_max"],
                             espera_max_sin_escalonar_s=c["espera_ped_max_sin_escalonar"], cruzar_s=round(cruzar),
                             t_total_medio_s=round(c["espera_ped_media"] + cruzar),
                             t_total_peor_s=round(c["espera_ped_max_sin_escalonar"] + cruzar))
    d2 = R["casos"][f"{k}|medio|dos"]; d0 = R["casos"][f"{k}|medio|ninguno"]; d1 = R["casos"][f"{k}|medio|una"]
    out["opcion_en_cruce2"][k] = dict(
        ciclo_sin=d0["C"], ciclo_dos=d2["C"], ciclo_una=d1["C"],
        Xpeor_sin=d0["peorX"], Xpeor_dos=d2["peorX"], Xpeor_una=d1["peorX"],
        cola_cruce2_sin=d0["cruces"][1]["cola95_m"], cola_cruce2_dos=d2["cruces"][1]["cola95_m"], cola_cruce2_una=d1["cruces"][1]["cola95_m"],
        cola_cruce3_sin=d0["cruces"][2]["cola95_m"], cola_cruce3_dos=d2["cruces"][2]["cola95_m"], cola_cruce3_una=d1["cruces"][2]["cola95_m"],
        g_ped=d2["cruces"][1]["g_ped"], Xm_cruce2_dos=d2["cruces"][1]["Xm"])

# razón de tiempos puente / nivel (Londres, Moore y Older 1965: citada de segunda mano en el informe 06)
rz = {}
for fila in out["rampas"]:
    if fila["h"] != 6.0: continue
    for k, a in out["a_nivel"].items():
        rz[f'{fila["pendiente"]}|{k}'] = round(fila["t_adulto_s"] / a["t_total_medio_s"], 1)
out["razon_tiempo_puente_nivel"] = rz

# opción: cruce peatonal a demanda aparte, en el sitio del puente (a d m del cruce 2)
g = out["opcion_en_cruce2"]["semana"]["g_ped"]
y2, ar2 = 3.0, 3.6
bloqueo = g + y2 + ar2            # s de rojo para la carretera por cada llamada (supuesto: avance + despeje + amarillo + todo-rojo)
base = {k: out["opcion_en_cruce2"][k]["Xm_cruce2_dos"] for k in ("semana", "finde", "feria")}   # saturación de la carretera en el cruce 2
for d in (30, 45, 60):
    fila = {}
    for k in ("semana", "finde", "feria"):
        cola = R["casos"][f"{k}|medio|dos"]["cruces"][1]["cola95_m"]
        fila[k] = dict(cola_cruce2_m=cola, la_cola_rebasa=bool(cola > d))
    out["opcion_cruce_aparte"][f"d{d}"] = fila
out["bloqueo_por_llamada_s"] = round(bloqueo, 1)
out["llamadas"] = {}
for n in (10, 20, 40):
    share = n * bloqueo / 3600
    out["llamadas"][str(n)] = dict(porcentaje_rojo=round(share * 100, 1),
                                   X_semana=round(base["semana"] / (1 - share), 2), X_finde=round(base["finde"] / (1 - share), 2), X_feria=round(base["feria"] / (1 - share), 2))
(AQUI / "puente.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
print(json.dumps(out, ensure_ascii=False, indent=1)[:6000])
