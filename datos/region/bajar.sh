#!/bin/bash
# Baja de Overpass los datos de la región (OSM, ODbL). Uso: bash bajar.sh
# Resultado: crudo/*.json (no se publican; se procesan con procesar.py)
mkdir -p crudo; cd crudo
q() { # nombre consulta
  for i in 1 2 3 4 5; do
    for S in https://overpass-api.de/api/interpreter https://overpass.kumi.systems/api/interpreter; do
      curl -s --max-time 120 -A "tequisquiapan-estudio/1.0" --data-urlencode "data=$2" $S -o $1.json
      python3 -c "import json,sys;json.load(open('$1.json'))" 2>/dev/null && return 0
      sleep $((i*5))
    done
  done; echo "FALLO $1"; return 1
}
# pueblo: todas las vías con etiquetas y geometría
q pueblo_vias '[out:json][timeout:100];way["highway"](20.485,-99.935,20.565,-99.845);out tags geom;'
# destinos (puntos y contornos) del pueblo
q pueblo_poi '[out:json][timeout:100];(nwr["amenity"~"school|kindergarten|college|university|hospital|clinic|marketplace|bus_station|townhall|place_of_worship|police|fire_station|pharmacy|bank|library|community_centre"](20.485,-99.935,20.565,-99.845);nwr["tourism"~"hotel|hostel|guest_house|museum|attraction|information"](20.485,-99.935,20.565,-99.845);nwr["leisure"~"park|pitch|sports_centre|playground|garden"](20.485,-99.935,20.565,-99.845);nwr["shop"~"supermarket|mall|convenience"](20.485,-99.935,20.565,-99.845);nwr["public_transport"](20.485,-99.935,20.565,-99.845);nwr["highway"~"bus_stop|crossing|traffic_signals"](20.485,-99.935,20.565,-99.845););out center tags;'
# corredor: carreteras principales (trunk..tertiary) entre San Nicolás y Ezequiel Montes
q corr_vias '[out:json][timeout:110];way["highway"~"^(motorway|trunk|primary|secondary|tertiary)(_link)?$"](20.44,-99.97,20.70,-99.84);out tags geom;'
# poblaciones y áreas urbanas
q corr_places '[out:json][timeout:60];node["place"~"city|town|village|hamlet"](20.44,-100.00,20.72,-99.80);out body;'
q corr_urbano '[out:json][timeout:100];(way["landuse"~"residential|commercial|industrial|retail"](20.44,-99.97,20.70,-99.84);way["building"](20.44,-99.97,20.70,-99.84););out tags geom;'
q corr_agua '[out:json][timeout:60];(way["waterway"~"river|stream|canal"](20.44,-99.97,20.70,-99.84);way["natural"="water"](20.44,-99.97,20.70,-99.84););out tags geom;'
ls -la
# calles de las poblaciones del corredor (solo para dibujar la mancha urbana)
for n in "sannicolas 20.462,-99.955,20.492,-99.920" "ezequiel 20.645,-99.925,20.690,-99.872"; do set -- $n
  q loc_$1 "[out:json][timeout:80];way[\"highway\"~\"^(residential|unclassified|living_street|tertiary|secondary|primary|service)\$\"]($2);out tags geom;"
done
