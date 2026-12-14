#!/bin/bash
# Uso: tools/paso.sh N salida.png [ancho] [alto] [extra-js]  — captura el paso N del recorrido con la cámara ya colocada
AQUI="$(cd "$(dirname "$0")/.." && pwd)"
N="$1"; OUT="$2"; W="${3:-1280}"; H="${4:-800}"; EXTRA="${5:-}"
"$AQUI/tools/captura.sh" "$OUT" "__demo.tourIr($N);var v=__demo.PASOS[$N].v;if(v)__demo.irA(v,0.01);$EXTRA" "$W" "$H" 9000
