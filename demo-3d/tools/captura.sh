#!/bin/bash
# Uso: tools/captura.sh salida.png "js a ejecutar tras cargar" [ancho] [alto] [ms]
# Chrome de Windows sin ventana, con WebGL por software (SwiftShader).
AQUI="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$1"; JS="$2"; W="${3:-1280}"; H="${4:-800}"; MS="${5:-9000}"
JS="$(printf '%s' "$JS" | sed -e 's/[&|\\]/\\&/g')"   # escapa & | \ para que sed no los trate como especiales
sed "s|<script src=\"dist/app.js\"></script>|<script>window.onerror=function(m,s,l,c){document.body.insertAdjacentHTML('beforeend','<pre style=\\\"position:fixed;left:0;top:0;z-index:99;background:#000;color:#f66;font-size:11px;max-width:60%;white-space:pre-wrap\\\">'+m+' @'+l+':'+c+'</pre>')}</script><script src=\"../dist/app.js\"></script><script>setTimeout(function(){try{ $JS }catch(e){document.title='ERR '+e}},300)</script>|" "$AQUI/index.html" > "$AQUI/_preview/t.html"
# WRAP=390x844: mete la página en un iframe de ese tamaño (el Chrome sin ventana no baja de ~500 px de ancho)
PAG="$AQUI/_preview/t.html"
if [ -n "$WRAP" ]; then
  FW="${WRAP%x*}"; FH="${WRAP#*x}"
  printf '<!DOCTYPE html><body style="margin:0;background:#222"><iframe src="t.html" style="border:0;width:%spx;height:%spx"></iframe></body>' "$FW" "$FH" > "$AQUI/_preview/w.html"
  PAG="$AQUI/_preview/w.html"
fi
"/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist --enable-webgl \
  --hide-scrollbars --force-device-scale-factor=1 --window-size=$W,$H --virtual-time-budget=$MS \
  --screenshot="$(wslpath -w "$OUT")" "file://$(wslpath -w "$PAG" | sed 's|\\|/|g')" 2>&1 | grep -v -i "dbus\|gpu_\|ERROR:\|fontconfig" | head -5
