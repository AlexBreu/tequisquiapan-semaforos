#!/bin/bash
# Uso: tools/hoja.sh salida.png img1 img2 ...  — junta capturas de 390x844 en una hoja de contacto (a la mitad de tamaño)
OUT="$1"; shift
H="<!DOCTYPE html><body style='margin:0;background:#111;display:flex;gap:6px;zoom:.5'>"
for f in "$@"; do H="$H<div style='width:390px;height:844px;overflow:hidden;flex:none'><img src='file://$(wslpath -w "$f" | sed 's|\\|/|g')' style='display:block'></div>"; done
printf '%s' "$H" > /tmp/claude-1000/s/333250397491/scratchpad/osm/hoja.html
N=$#; W=$(( N * 198 + 10 ))
"/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=$W,436 --virtual-time-budget=4000 --screenshot="$(wslpath -w "$OUT")" "file://$(wslpath -w /tmp/claude-1000/s/333250397491/scratchpad/osm/hoja.html | sed 's|\\|/|g')" >/dev/null 2>&1
