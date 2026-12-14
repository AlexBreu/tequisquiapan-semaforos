#!/usr/bin/env python3
"""Inserta datos.js en plantilla.html y escribe index.html (una sola página)."""
from pathlib import Path
d = Path(__file__).resolve().parent
t = (d / "plantilla.html").read_text(encoding="utf-8")
datos = (d / "datos.js").read_text(encoding="utf-8")
assert "/*DATOS*/" in t
(d / "index.html").write_text(t.replace("/*DATOS*/", datos), encoding="utf-8")
print("index.html", len(t) + len(datos))
