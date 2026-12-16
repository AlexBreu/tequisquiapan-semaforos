#!/bin/bash
# Compila la maqueta: usa three y esbuild de ../demo-3d/node_modules (no se duplican dependencias)
cd "$(dirname "$0")"
export PATH="$HOME/.local/node/bin:$PATH"
NODE_PATH="$(cd ../demo-3d/node_modules && pwd)" ../demo-3d/node_modules/.bin/esbuild src/main.js --bundle --minify --target=es2019 --outfile=dist/app.js --legal-comments=none
ls -la dist/app.js
