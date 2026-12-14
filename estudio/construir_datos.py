#!/usr/bin/env python3
"""Reduce ../calculo/resultados.json a lo que usa la página y lo escribe en datos.js (const DATOS = {...})."""
import json
from pathlib import Path
R = json.loads((Path(__file__).resolve().parent.parent / "calculo" / "resultados.json").read_text(encoding="utf-8"))
f = lambda x, n=1: None if x is None else round(float(x), n)
casos = {}
for k, c in R["casos"].items():
    casos[k] = dict(
        C=c["C"], sat=c["saturado"], X=c["peorX"], q=c["q_pico"], qo=c["q_opuesto"], ql=c["q_lateral"], off=c["offsets"],
        cr=[dict(Gm=f(r["Gm"]), Gl=f(r["Gl"]), Xm=f(r["Xm"], 2), Xl=f(r["Xl"], 2), Xi=f(r["Xi"], 2), dm=f(r["dm"]), dl=f(r["dl"]),
                 gp=f(r["g_ped"]), L=f(r["L"]), cola=int(r["cola95_m"]), ep=f(r["espera_ped_media"]), epx=f(r["espera_ped_max"]),
                 epx2=f(r["espera_ped_max_sin_escalonar"]), y1=r["y1"], ar1=r["ar1"], y2=r["y2"], ar2=r["ar2"]) for r in c["cruces"]],
        coord=c["prog"]["coord"], azar=c["prog"]["azar"])
def amb(d):
    out = {}
    for ruta, v in d.items():
        out[ruta] = dict(bajo=v["ahorro_bajo"], alto=v["ahorro_alto"], pre=v["con_preempcion"]["media"])
    return out
PU = json.loads((Path(__file__).resolve().parent.parent / "calculo" / "puente.json").read_text(encoding="utf-8"))
D = dict(
    puente=PU, cruces=R["cruces"], casos=casos, umbral=R["umbral_saturacion_q_pico"], tope=R["umbral_vs_tope_peaton"],
    donde=R["donde_estas"], amb_semana=amb(R["ambulancia_semana"]), amb_feria=amb(R["ambulancia_feria"]),
    benef=R["beneficio_ilustrativo"], valor=R["valor_1s_por_semaforo_MXN_ano"], contraste=R["contraste_visitantes"],
    izq={k: dict(C=v["C"], sat=v["saturado"], X=v["X"], Xi=round(v["Xi"], 2)) for k, v in R["sens_izquierdas"].items()},
    amarillos=R["amarillos_extremos"], validacion=R["validacion"], v6=R["cruce6_variante"], umbv=R["umbral_variantes"])
Path(__file__).with_name("datos.js").write_text("const DATOS = " + json.dumps(D, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
print("datos.js", len(json.dumps(D)), "bytes")
