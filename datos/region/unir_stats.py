#!/usr/bin/env python3
"""Une cobertura.json + analisis.json + ruta.json en region/data/stats.json (cifras que muestra la página)."""
import json, os
A = os.path.dirname(os.path.abspath(__file__))
out = {k: json.load(open(os.path.join(A, f + ".json"))) for k, f in (("cobertura", "cobertura"), ("analisis", "analisis"), ("ruta", "ruta"))}
json.dump(out, open(os.path.join(A, "..", "..", "region", "data", "stats.json"), "w"), ensure_ascii=False, separators=(",", ":"))
print("stats.json", os.path.getsize(os.path.join(A, "..", "..", "region", "data", "stats.json")), "bytes")
# los 6 cruces del estudio (datos/cruces.csv) en el marco local de la maqueta
import csv, math
LAT0, LON0 = 20.5226, -99.8915
KX, KY = 111320 * math.cos(math.radians(LAT0)), 110574
cr = []
for r in csv.DictReader(open(os.path.join(A, "..", "cruces.csv"), encoding="utf-8")):
    lat, lon = float(r["lat"]), float(r["lon"])
    cr.append({"id": r["id"], "n": r["nombre"], "p": [round((lon - LON0) * KX), round((lat - LAT0) * KY)]})
json.dump(cr, open(os.path.join(A, "..", "..", "region", "data", "cruces6.json"), "w"), ensure_ascii=False, separators=(",", ":"))
print(cr)
