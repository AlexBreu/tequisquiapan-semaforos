#!/usr/bin/env python3
"""Exporta los planes de semáforos del estudio (calculo/resultados.json) a src/plans.js para la demo 3D.

Todo número de tiempos (ciclo, verdes, amarillos, todo-rojo, desfases) sale del cálculo del estudio.
Lo que NO sale del estudio (lazos, cámaras, mensajes, botón, ambulancia) es ilustración.
"""
import json
from pathlib import Path

AQUI = Path(__file__).resolve().parent
R = json.loads((AQUI.parent.parent / "calculo" / "resultados.json").read_text(encoding="utf-8"))
ESC = R["entradas"]["ESC"]
LAT6_ANCLA = 280   # veh/h por conector del entronque, entre semana (calculo.py), x multiplicador del escenario

planes = {}
for k, e in ESC.items():
    c = R["casos"][f"{k}|medio|dos"]
    planes[k] = dict(
        nombre=e["nombre"], mult=e["mult"], D=e["D"],
        C=c["C"], saturado=bool(c["saturado"]), peorX=c["peorX"],
        qNB=c["q_pico"], qSB=round(c["q_opuesto"]), qLat=c["q_lateral"], qLat6=round(LAT6_ANCLA * e["mult"]),
        off=[int(o) for o in c["offsets"]],
        cr=[dict(Gi=r["Gi"], Gm=r["Gm"], y1=r["y1"], ar1=r["ar1"], Gl=r["Gl"], y2=r["y2"], ar2=r["ar2"], gped=r["g_ped"],
                 Xm=r["Xm"], Xl=r["Xl"], cola=r["cola95_m"]) for r in c["cruces"]],
        prog=c["prog"],
    )
salida = "// GENERADO por tools/exportar_planes.py desde calculo/resultados.json. No editar a mano.\nexport const PLANES = " + json.dumps(planes, ensure_ascii=False, separators=(",", ":")) + ";\n"
(AQUI.parent / "src" / "plans.js").write_text(salida, encoding="utf-8")
print("plans.js", len(salida), "bytes")
for k, p in planes.items():
    print(k, p["C"], p["off"], p["qNB"], p["qSB"], p["qLat"], p["qLat6"])
    for r in p["cr"]:
        assert abs(r["Gi"] + 2 * (r["y1"] + r["ar1"]) + r["Gm"] + r["Gl"] + r["y2"] * (2 if r is p["cr"][5] else 1) + r["ar2"] * (2 if r is p["cr"][5] else 1) - p["C"]) < 0.25, (k, r)
print("suma de intervalos (flecha izquierda + recto + lateral) = C en los 6 cruces: OK")
