// Tequisquiapan en grande: corredor (solo dibujo) + análisis de las calles del pueblo.
// Todo sale de OpenStreetMap (ODbL). Marco local: x = este (m), y = norte (m), origen = place=town «Tequisquiapan».
// En el mundo 3D: X = x, Z = -y.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import pueblo from "../data/pueblo.json";
import corr from "../data/corredor.json";
import stats from "../data/stats.json";
import cruces6 from "../data/cruces6.json";

const $ = id => document.getElementById(id);
const fmt = (n, d = 0) => { const [e, f] = (Math.round(Number(n) * 10 ** d + 1e-7) / 10 ** d).toFixed(d).split("."); return e.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + (f ? "," + f : ""); };
const movil = matchMedia("(max-width:760px)").matches || /Mobi|Android/i.test(navigator.userAgent);

// ------------------------------------------------------------------ escena
const lienzo = $("lienzo");
const renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: !movil, powerPreference: "low-power" });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, movil ? 1.5 : 2));
renderer.setClearColor(0x0b1119);
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(42, 1, 8, 140000);
const ctl = new OrbitControls(cam, lienzo);
ctl.enableDamping = true; ctl.dampingFactor = 0.12; ctl.screenSpacePanning = false;
ctl.maxPolarAngle = 1.38; ctl.minDistance = 120; ctl.maxDistance = 60000;
let pedir = true;
ctl.addEventListener("change", () => { pedir = true; });

// suelo (no escribe profundidad: las capas planas se ordenan con renderOrder)
const suelo = new THREE.Mesh(new THREE.PlaneGeometry(400000, 400000).rotateX(-Math.PI / 2),
  new THREE.MeshBasicMaterial({ color: 0x111b27, depthWrite: false }));
suelo.renderOrder = -10; scene.add(suelo);

// ------------------------------------------------------------------ utilidades de geometría
const W3 = p => [p[0], -p[1]];
const mat = (color, o = {}) => new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: o.opacity ?? 1, vertexColors: !!o.vc });
// cinta de ancho constante a lo largo de cada polilínea. lineas: [{p:[[x,y]...]}]; ancho(l)->m; color(l)->THREE.Color (opcional)
let ZC = 1;   // en el modo pueblo, el ancho dibujado crece con la distancia de la cámara para que no queden cintas de menos de un píxel
function cinta(lineas, ancho, y = 0, color = null) {
  const pos = [], col = [], idx = []; let n = 0;
  for (const l of lineas) {
    const P = l.p; if (P.length < 2) continue;
    const w = ancho(l) * ZC / 2; if (!(w > 0)) continue;
    const c = color ? color(l) : null;
    for (let i = 0; i < P.length; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
      // normal promedio (miter simple): se acorta si el ángulo es cerrado
      let nx = -dy, ny = dx, k = 1;
      if (i > 0 && i < P.length - 1) {
        const d1x = P[i][0] - P[i - 1][0], d1y = P[i][1] - P[i - 1][1], d2x = P[i + 1][0] - P[i][0], d2y = P[i + 1][1] - P[i][1];
        const l1 = Math.hypot(d1x, d1y) || 1, l2 = Math.hypot(d2x, d2y) || 1;
        const cs = (d1x * d2x + d1y * d2y) / (l1 * l2); k = 1 / Math.max(0.55, Math.sqrt((1 + cs) / 2));
      }
      const [wx, wz] = W3(P[i]);
      pos.push(wx + nx * w * k, y, wz - ny * w * k, wx - nx * w * k, y, wz + ny * w * k);
      if (c) col.push(c.r, c.g, c.b, c.r, c.g, c.b);
      if (i > 0) { const j = n - 2; idx.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); }
      n += 2;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  if (color) g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}
function flechas(lineas, sep, tam, y, ancho = 1) {
  const pos = [];
  for (const l of lineas) {
    let falta = sep / 2;
    for (let i = 0; i < l.p.length - 1; i++) {
      const a = l.p[i], b = l.p[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!L) continue;
      const fx = (b[0] - a[0]) / L, fy = (b[1] - a[1]) / L; let t = falta;
      while (t < L) {
        const cx = a[0] + fx * t, cy = a[1] + fy * t, nx = -fy, ny = fx;
        const T = [cx + fx * tam, cy + fy * tam], A = [cx - fx * tam * .6 + nx * tam * .7 * ancho, cy - fy * tam * .6 + ny * tam * .7 * ancho], B = [cx - fx * tam * .6 - nx * tam * .7 * ancho, cy - fy * tam * .6 - ny * tam * .7 * ancho];
        for (const q of [T, A, B]) { const [x, z] = W3(q); pos.push(x, y, z); }
        t += sep;
      }
      falta = t - L;
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); return g;
}
function relleno(polis, y) {   // polígonos planos
  const gs = [];
  for (const o of polis) {
    if (o.p.length < 3) continue;
    const sh = new THREE.Shape(o.p.map(q => new THREE.Vector2(q[0], q[1])));
    gs.push(new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2).translate(0, y, 0));
  }
  return gs.length ? mergeGeometries(gs) : new THREE.BufferGeometry();
}
function bloques(polis, alto) {
  const gs = [];
  for (const o of polis) {
    if (o.p.length < 4) continue;
    const sh = new THREE.Shape(o.p.map(q => new THREE.Vector2(q[0], q[1])));
    gs.push(new THREE.ExtrudeGeometry(sh, { depth: alto, bevelEnabled: false }).rotateX(-Math.PI / 2));
  }
  return gs.length ? mergeGeometries(gs) : new THREE.BufferGeometry();
}
const COL = c => new THREE.Color(c);

// ------------------------------------------------------------------ capas
let modo = "corr";                      // "corr" | "pueblo"
const WS = () => modo === "corr" ? { mayor: 7, medio: 6, local: 3.2, bajo: 1 } : { mayor: 1, medio: 1, local: 1, bajo: 1 };
const escalaZoom = () => { const d = cam.position.distanceTo(ctl.target); return modo === "pueblo" ? Math.max(1, Math.min(2.8, Math.round(d / 2600 * 2.5) / 2.5)) : Math.max(0.22, Math.min(1, Math.round(d / 33000 * 8) / 8)); };
const capas = {};                       // id -> {grupo, activa, modos, construir(), badge, nombre, color, nota}
let orden = 0;
function def(id, o) {
  capas[id] = { id, activa: !!o.activa, grupo: new THREE.Group(), sucia: true, orden: orden++, ...o };
  capas[id].grupo.renderOrder = 10 + orden; scene.add(capas[id].grupo);
}
function malla(g, color, ord, opt = {}) {
  const m = new THREE.Mesh(g, mat(color, opt)); m.renderOrder = ord; m.frustumCulled = false; return m;
}
function limpiar(grupo) {
  for (const h of [...grupo.children]) { h.geometry?.dispose(); h.material?.dispose(); grupo.remove(h); }
}
const anchoVia = (c, ws) => [16 * ws.mayor, 12 * ws.medio, 9 * ws.medio, 6 * ws.local, 3.4 * ws.local, 3 * ws.local, 1.8 * ws.local][c] || 4;
const colVia = [0xe9d28a, 0xb9c6d6, 0x8a9bb0, 0x566679, 0x3a4756, 0x3a3a30, 0x5f9aa2];

// 1) base: red de calles
def("base", { activa: true, modos: ["corr", "pueblo"], oculta: true, construir(g) {
  const ws = WS();
  const cl = [];
  if (modo === "pueblo") {
    for (const l of pueblo.vias) cl.push(l);
  } else {
    for (const l of pueblo.vias) if (l.c <= 2) cl.push(l); else if (l.c === 3) cl.push(l);
    for (const l of corr.vias) cl.push({ c: l.c, p: l.p });
    for (const k of Object.keys(corr.locales)) for (const l of corr.locales[k]) cl.push(l);
  }
  // por clase, de abajo hacia arriba
  for (const c of [5, 6, 4, 3, 2, 1, 0]) {
    const L = cl.filter(l => l.c === c); if (!L.length) continue;
    g.add(malla(cinta(L, () => anchoVia(c, ws), 0), colVia[c], 20 + (6 - c)));
  }
} });

// 2) corredor: ruta, poblaciones, agua
def("ruta", { activa: true, modos: ["corr"], nombre: "Ruta trazada en OSM (MEX 120)", badge: "m", color: "#ffd36b",
  nota: () => `<b>Ruta:</b> ${fmt(stats.ruta.ruta_km, 1)} km sobre ${Object.entries(stats.ruta.refs_km).filter(e => e[1] > 1).map(e => e[0] + " (" + fmt(e[1], 1) + " km)").join(", ")}. Es el camino más corto entre San Nicolás y Ezequiel Montes sobre las vías primarias a terciarias de OSM, y pasa por los semáforos.`,
  construir(g) {
    const ws = WS();
    g.add(malla(cinta([{ p: corr.ruta }], () => 34 * ws.mayor / 7 * (modo === "corr" ? 5 : 1), 0), 0xffc21f, 40, { opacity: .55 }));
  } });
def("poblados", { activa: true, modos: ["corr"], nombre: "Contornos, bloques y agua de OSM", badge: "m", color: "#6a8fb6",
  nota: () => `<b>Poblaciones:</b> solo se dibujan las calles y los ${fmt(corr.edif.length)} edificios y ${fmt(corr.uso.length)} usos de suelo que OSM trae; Ezequiel Montes casi no tiene contornos capturados, así que se ve por su trama de calles. No se inventó ninguna casa.`,
  construir(g) {
    g.add(malla(relleno(corr.uso.filter(o => o.k === "residential"), 0.2), COL(0x24354a), 12, { opacity: .85 }));
    g.add(malla(relleno(corr.uso.filter(o => o.k !== "residential"), 0.2), COL(0x3a3350), 12, { opacity: .85 }));
    const ag = corr.agua.filter(a => a.t !== "agua");
    g.add(malla(cinta(ag, () => 28, 0.3), 0x2f6fb3, 15, { opacity: .85 }));
    const eb = new THREE.Mesh(bloques(corr.edif, 7), new THREE.MeshBasicMaterial({ color: 0x66788f }));
    eb.renderOrder = 30; eb.frustumCulled = false; g.add(eb);
  } });

// 3) análisis del pueblo
const tc = c => { const t = Math.max(0, Math.min(1, c)); const a = COL(0x2f4a6b), b = COL(0xffd36b), r = COL(0xff4d3d); return t < .6 ? a.clone().lerp(b, t / .6) : b.clone().lerp(r, (t - .6) / .4); };
def("cent", { modos: ["pueblo"], nombre: "Centralidad de la red", badge: "s", color: "#ff7a4d",
  nota: () => `<b>Señal, no aforo:</b> qué calles quedan «en medio» de los caminos más cortos entre puntos de la red (muestra de ${stats.analisis.centralidad.fuentes_muestreadas} orígenes, radio ${fmt(stats.analisis.radio_analisis_m / 1000, 1)} km). No sabe cuánta gente maneja ni adónde va; sin aforos no se puede decir dónde hay más flujo.`,
  construir(g) {
    const L = pueblo.cent;
    g.add(malla(cinta(L, l => 4 + 10 * Math.pow(l.q, 2.4), 0.1, l => tc(Math.pow(l.q, 2.2))), 0xffffff, 50, { vc: true, opacity: .95 }));
  } });
def("sent", { modos: ["pueblo"], nombre: "Sentidos únicos y pares", badge: "m", color: "#4dd4ff",
  nota: () => `<span class="chip m">MEDIDO</span> ${fmt(stats.analisis.sentidos.km_oneway_yes, 1)} km de calles con un solo sentido en OSM (flechas; sin contar vías primarias ni enlaces). <span class="chip s">SEÑAL</span> En ámbar, ${stats.analisis.sentidos.n_sin_par} tramos (${fmt(stats.analisis.sentidos.km_sin_par_cercano, 1)} km) sin otra calle de sentido contrario a menos de 130 m (umbral mío): par roto o mapeo incompleto, a revisar en campo.`,
  construir(g) {
    const u = pueblo.vias.filter(l => (l.f & 1) && !(l.f & 2) && l.c >= 2), s = pueblo.vias.filter(l => l.f & 2);
    g.add(malla(cinta(u, () => 5, 0.1), 0x4dd4ff, 52, { opacity: .8 }));
    g.add(malla(cinta(s, () => 7, 0.12), 0xffb020, 53));
    g.add(malla(flechas([...u, ...s], 70, 8, 0.4), 0xffffff, 54, { opacity: .95 }));
  } });
def("callejon", { modos: ["pueblo"], nombre: "Callejones sin salida", badge: "m", color: "#ff6b6b",
  nota: () => `<span class="chip m">MEDIDO</span> ${fmt(stats.analisis.sin_salida.n)} extremos de calle local que no conectan con otra calle para autos en OSM (a ${fmt(stats.analisis.radio_analisis_m / 1000, 1)} km del centro o menos). No cuenta caminos, andadores ni accesos de servicio. Pueden ser calles cerradas reales o huecos de mapeo. <span class="chip s">SEÑAL</span> ${stats.analisis.sin_salida.a_menos_de_12m_de_otra_calle} quedan a menos de 12 m de otra calle sin tocarla (umbral mío): probable hueco. La conexión se calcula por coordenadas compartidas y así la red sale como una sola.`,
  construir(g) {
    const geo = new THREE.ConeGeometry(11, 34, 6).translate(0, 17, 0), im = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xff6b6b }), pueblo.sinsalida.length);
    const m = new THREE.Matrix4(); pueblo.sinsalida.forEach((p, i) => { const [x, z] = W3(p); m.makeTranslation(x, 0, z); im.setMatrixAt(i, m); });
    im.renderOrder = 60; im.frustumCulled = false; g.add(im);
  } });
def("ciclo", { modos: ["pueblo"], nombre: "Ciclovías candidatas", badge: "p", color: "#35e08a",
  nota: () => `<b>Propuesta conceptual con supuestos:</b> ${fmt(stats.analisis.ciclo.km_candidata, 1)} km de calles que conectan escuelas, salud, mercados, terminal, plaza, parques y hoteles buscando calles locales. <b>Requiere levantamiento de anchos:</b> solo ${fmt(stats.analisis.ciclo.pct_con_ancho)} % de este trazo tiene ancho en OSM, y de las vías con ancho ${fmt(stats.cobertura.width_valores.valor_10 + stats.cobertura.width_valores.valor_6)} de ${fmt(stats.cobertura.width_valores.vias_con_width)} valen exactamente 10 o 6 m (parecen valores por defecto, no medidos). Verde grueso: peso ≥4 (cada destino suma 1 al centro y 0,5 por cada vecino). Ámbar (${fmt(stats.analisis.ciclo.km_en_via_terciaria_o_mayor, 1)} km): va por vía terciaria o mayor, donde habría que definir el tratamiento; ${fmt(stats.analisis.ciclo.km_sobre_mex120, 1)} km van sobre la MEX 120, incluido un tramo continuo de unos ${fmt(stats.analisis.ciclo.tramo_continuo_mex120_m)} m.`,
  construir(g) {
    const a = pueblo.ciclo.filter(l => !l.g), b = pueblo.ciclo.filter(l => l.g);
    g.add(malla(cinta(a, l => l.n >= 4 ? 16 : 7, 0.1), 0x35e08a, 52, { opacity: .92 }));
    g.add(malla(cinta(b, () => 8, 0.12), 0xffb020, 53, { opacity: .95 }));
  } });
def("banq", { modos: ["pueblo"], nombre: "Banquetas y cruces a atender", badge: "p", color: "#5aa8ff",
  nota: () => `<b>Propuesta de prioridad:</b> ${fmt(stats.analisis.banquetas.km_prioritarios, 1)} km: ${fmt(stats.analisis.banquetas.desglose_km.primaria, 1)} km de MEX 120 (suma de sus dos calzadas), ${fmt(stats.analisis.banquetas.desglose_km.secundaria, 1)} de secundarias, ${fmt(stats.analisis.banquetas.desglose_km.terciaria, 1)} de terciarias y solo ${fmt(stats.analisis.banquetas.desglose_km.local_cerca_de_destinos, 1)} km de calles locales a ≤220 m de destinos sensibles. <b>OSM casi no trae etiquetas de banqueta</b> (${fmt(stats.cobertura.variantes_sidewalk_cycleway.pct_long, 2)} % de la longitud): el déficit real no se puede medir, hace falta levantarlo. Naranja: ${stats.analisis.banquetas.cruces_sin_paso_ni_semaforo_en_osm} de ${stats.analisis.banquetas.cruces_a_revisar} nodos de cruce (calles de estas capas y de la de ciclovías con vías terciarias o mayores, agrupados a 30 m) sin paso peatonal ni semáforo mapeado a menos de 25 m; OSM solo trae ${stats.analisis.banquetas.cruces_mapeados_osm} pasos peatonales.`,
  construir(g) {
    g.add(malla(cinta(pueblo.banq, () => 9, 0.1), 0x5aa8ff, 51, { opacity: .6 }));
    const geo = new THREE.CylinderGeometry(7, 7, 14, 10).translate(0, 7, 0), im = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xff8a2b }), pueblo.cruces.length);
    const m = new THREE.Matrix4(); pueblo.cruces.forEach((p, i) => { const [x, z] = W3(p); m.makeTranslation(x, 0, z); im.setMatrixAt(i, m); });
    im.renderOrder = 61; im.frustumCulled = false; g.add(im);
  } });
def("cal", { modos: ["pueblo"], nombre: "Calmado de tránsito", badge: "p", color: "#b58cff",
  nota: () => `<b>Propuesta conceptual con supuestos:</b> ${fmt(stats.analisis.calmado.km_calles_locales_en_zona, 1)} km de calles locales a ≤150 m de escuelas, salud y mercados o a ≤350 m de la plaza (radios míos). La LGMSV (art. 49) ordena que los reglamentos de tránsito de Federación, estados y municipios incluyan como medidas mínimas <b>30 km/h</b> en calles secundarias y terciarias y <b>20 km/h</b> en sus entornos escolares y en zonas de hospitales (49-III a–c; a y b adicionados en 2023), y el art. 35-VI pide diseñarlas a 30 km/h máx. El Reglamento local (art. 48: 80 y 60 km/h, <i>sin verificar</i>) parece no estar armonizado. Supuesto: «terciaria» = calle local según la NOM-004-SEDATU-2023 (4.61.3; la LGMSV no la define); las <code>unclassified</code> podrían ser colectoras. En OSM solo ${stats.analisis.calmado.tramos_con_maxspeed_30_o_menos} tramos traen maxspeed ≤30.`,
  construir(g) {
    g.add(malla(cinta(pueblo.cal, () => 8, 0.1), 0xb58cff, 52, { opacity: .85 }));
    const gs = [];
    for (const d of pueblo.destinos) {
      const r = d.t === "plaza" ? 350 : (d.t === "escuela" || d.t === "salud" || d.t === "mercado") ? 150 : 0; if (!r) continue;
      const [x, z] = W3(d.p); gs.push(new THREE.RingGeometry(r - 5, r, 48).rotateX(-Math.PI / 2).translate(x, 0.5, z));
    }
    if (gs.length) g.add(malla(mergeGeometries(gs), 0xb58cff, 55, { opacity: .8 }));
  } });
def("car", { modos: ["pueblo"], nombre: "La carretera en el pueblo", badge: "m", color: "#ffd36b",
  nota: () => `<span class="chip m">MEDIDO</span> la MEX 120 pasa a ${fmt(stats.analisis.carretera.distancia_centro_a_mex120_m)} m del centro: unos ${fmt(stats.analisis.carretera.mex120_km_eje_aprox_en_recorte, 1)} km de eje dentro del recorte (${fmt(stats.analisis.carretera.mex120_km_suma_de_calzadas_en_recorte, 1)} km sumando sus dos calzadas) y ${fmt(stats.analisis.carretera.cruces_con_calles_sin_servicio)} cruces con calles (sin contar accesos de servicio); la QRO 200 cruza de oriente a poniente (${fmt(stats.analisis.carretera.qro200_km_en_recorte, 1)} km). OSM trae ${stats.analisis.carretera.semaforos_osm_total} nodos de semáforo (los 6 cruces del estudio). LGMSV art. 37: la vía federal o estatal que se adentra en zona urbana «deberá adaptar su vocación, velocidad y diseño».`,
  construir(g) {
    const m = pueblo.vias.filter(l => l.r === 1), q = pueblo.vias.filter(l => l.r === 2);
    g.add(malla(cinta(m, () => 22, 0.1), 0xffc21f, 56, { opacity: .85 }));
    g.add(malla(cinta(q, () => 16, 0.1), 0xff7a4d, 56, { opacity: .85 }));
  } });
const TCOL = { escuela: 0xffd166, salud: 0xff6b6b, mercado: 0xff9f43, terminal: 0x4dd4ff, plaza: 0xffffff, hotel: 0xb8a5ff, parque: 0x52d273, deporte: 0x7bdff2, comercio: 0xc9ada7, atractivo: 0xf4a6ff };
const TNOM = { escuela: "Escuelas", salud: "Salud", mercado: "Mercados", terminal: "Terminal", plaza: "Plaza/centro", hotel: "Hoteles", parque: "Parques", deporte: "Deportivos", comercio: "Comercio", atractivo: "Atractivos" };
def("dest", { modos: ["pueblo"], nombre: "Destinos en OSM", badge: "m", color: "#ffd166",
  nota: () => `<b>Medido:</b> ${pueblo.destinos.length} destinos capturados en OSM: ${Object.entries(stats.analisis.destinos).map(e => e[1] + " " + (TNOM[e[0]] || e[0]).toLowerCase()).join(", ")}. La lista es incompleta; la ciclovía candidata se calculó entre ellos.`,
  construir(g) {
    for (const t of Object.keys(TCOL)) {
      const L = pueblo.destinos.filter(d => d.t === t); if (!L.length) continue;
      const alto = t === "hotel" ? 24 : 42, rad = t === "hotel" ? 6 : 9;
      const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(rad, rad * .6, alto, 8).translate(0, alto / 2, 0), new THREE.MeshBasicMaterial({ color: TCOL[t] }), L.length);
      const m = new THREE.Matrix4(); L.forEach((d, i) => { const [x, z] = W3(d.p); m.makeTranslation(x, 0, z); im.setMatrixAt(i, m); });
      im.renderOrder = 62; im.frustumCulled = false; g.add(im);
    }
  } });
def("sem", { activa: true, modos: ["corr", "pueblo"], nombre: "Los 6 semáforos del estudio", badge: "m", color: "#45d6ff",
  nota: () => `<b>Medido:</b> los 6 cruces con semáforos de la MEX 120 que se estudian y simulan en <a href="../demo-3d/">la maqueta de semáforos</a> (15 nodos de semáforo en OSM).`,
  construir(g) {
    const pts = cruces6.filter(c => c.id !== "5B");
    if (modo === "corr") {   // a escala de corredor los 6 puntos se funden: se dibuja el tramo con semáforos
      g.add(malla(cinta([{ p: pts.map(c => c.p) }], () => 130, 0.5), 0x45d6ff, 71, { opacity: .95 }));
      return;
    }
    const geo = new THREE.CylinderGeometry(9, 9, 90, 12).translate(0, 45, 0), im = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0x45d6ff }), pts.length);
    const m = new THREE.Matrix4(); pts.forEach((c, i) => { const [x, z] = W3(c.p); m.makeTranslation(x, 0, z); im.setMatrixAt(i, m); });
    im.renderOrder = 70; im.frustumCulled = false; g.add(im);
  } });

function reconstruir() {
  ZC = escalaZoom();
  for (const c of Object.values(capas)) {
    const vis = c.activa && c.modos.includes(modo);
    c.grupo.visible = vis;
    if (vis && c.sucia) { limpiar(c.grupo); c.construir(c.grupo); c.sucia = false; }
  }
  pedir = true;
}
function marcarSucias() { for (const c of Object.values(capas)) c.sucia = true; }
function chequeaEscala() { if (!tween && escalaZoom() !== ZC) { marcarSucias(); reconstruir(); } }
ctl.addEventListener("end", chequeaEscala);

// ------------------------------------------------------------------ etiquetas HTML
const etqs = $("etqs");
const L = [];       // {el, pos, modos, dmax, dmin}
function etq(txt, clase, p, modos, dmax = 1e9, dmin = 0) {
  const el = document.createElement("div"); el.className = "lb " + clase; el.innerHTML = txt; el.style.display = "none"; etqs.appendChild(el);
  const [x, z] = W3(p); L.push({ el, pos: new THREE.Vector3(x, 25, z), modos, dmax, dmin });
}
for (const l of corr.lugares) {
  const gr = ["Tequisquiapan", "San Nicolás", "Ezequiel Montes"].includes(l.n);
  if (!gr && l.k !== "town") etq(l.n, "s", l.p, ["corr"], 22000, 0);
  else etq(l.n + (l.pob ? ` <i>${fmt(l.pob)} hab. (2010)</i>` : ""), gr ? "g" : "m", l.p, ["corr"]);
}
etq("MEX 120 · 6 semáforos", "sem", [cruces6[3].p[0] + 120, cruces6[3].p[1]], ["corr"], 26000);
for (const c of cruces6.filter(c => c.id !== "5B")) etq(c.id.replace(/\D/g, "") ? `<i>${c.id}</i>` : "", "sem s", c.p, ["pueblo"], 1800);
for (const d of pueblo.destinos) {
  if (!d.n) continue;
  const alta = ["plaza", "mercado", "terminal", "salud", "escuela"].includes(d.t);
  etq(d.n.replace("Universidad Autonoma de Querétaro Campus Tequisquiapan", "UAQ Tequisquiapan"), "s", d.p, ["pueblo"], alta ? 5200 : 1700);
}
function ubicarEtq() {
  const w = innerWidth, h = innerHeight; let usado = 0;
  for (const e of L) {
    let ok = e.modos.includes(modo) && !(modo === "pueblo" && !capas.dest.activa && e.dmax < 3000 && !e.el.classList.contains("sem"));
    if (modo === "corr" && e.el.classList.contains("sem") && !capas.sem.activa) ok = false;
    if (ok) {
      const d = cam.position.distanceTo(e.pos); if (d > e.dmax || d < e.dmin) ok = false;
      else {
        const v = e.pos.clone().project(cam);
        if (v.z > 1 || Math.abs(v.x) > 1.05 || Math.abs(v.y) > 1.05) ok = false;
        else { e.el.style.transform = `translate(${(v.x * .5 + .5) * w}px,${(-v.y * .5 + .5) * h}px) translate(-50%,-100%)`; usado++; }
      }
    }
    e.el.style.display = ok ? "block" : "none";
  }
}

// ------------------------------------------------------------------ cámara y recorrido
let tween = null;
const esf = (t, d, az, pol) => new THREE.Vector3(t[0] + d * Math.sin(pol) * Math.sin(az), d * Math.cos(pol), t[1] + d * Math.sin(pol) * Math.cos(az));
function irA(v, seg = 1.6) {
  const vert = cam.aspect < 0.8, k = vert ? 1.75 : 1;   // en vertical la banda visible es angosta: se aleja la cámara y se sube el objetivo para librar la tarjeta
  const t = new THREE.Vector3(v.t[0], 0, -v.t[1]), p = esf([t.x, t.z], v.d * k, v.az ?? 0, v.pol ?? 0.95);
  { const c = Math.cos(v.az ?? 0), sn = Math.sin(v.az ?? 0), q = (vert ? 0.2 : (v.d > 20000 ? 0.16 : 0.07)) * v.d * k; t.x += sn * q; t.z += c * q; p.x += sn * q; p.z += c * q; }
  if (!seg) { tween = null; cam.position.copy(p); ctl.target.copy(t); ctl.update(); pedir = true; chequeaEscala(); return; }
  tween = { p0: cam.position.clone(), t0: ctl.target.clone(), p1: p, t1: t, s: 0, dur: seg };
}
const VISTAS = {
  corr: { t: [-1900, 5600], d: 33000, az: -0.35, pol: 0.85 },
  semaforos: { t: [-760, 200], d: 3600, az: 2.5, pol: 0.82 },
  pueblo: { t: [-250, 150], d: 5600, az: 0.0, pol: 0.82 },
  centro: { t: [-300, 80], d: 3000, az: 0.35, pol: 0.9 },
  carretera: { t: [-760, 150], d: 4200, az: 1.1, pol: 0.88 },
};
function ponerModo(m) {
  if (m === modo) return;
  modo = m; marcarSucias(); reconstruir(); armarPanel();
  $("m-corr").classList.toggle("on", m === "corr"); $("m-pueblo").classList.toggle("on", m === "pueblo");
  ctl.maxDistance = m === "corr" ? 60000 : 12000; ctl.minDistance = m === "corr" ? 800 : 120;
}
const act = ids => { for (const c of Object.values(capas)) if (!c.oculta && c.id !== "sem") c.activa = ids.includes(c.id) || (modo === "corr" && (c.id === "ruta" || c.id === "poblados")); capas.sem.activa = true; marcarSucias(); reconstruir(); armarPanel(); };
const PASOS = [
  { t: "Tequisquiapan en grande", m: "corr", v: "corr", capas: ["ruta", "poblados"],
    d: () => `La carretera <b>MEX 120</b> de <b>San Nicolás</b> a <b>Ezequiel Montes</b>, trazada sobre las vías de OpenStreetMap: <b>${fmt(stats.ruta.ruta_km, 1)} km</b>. Aquí <b>solo hay dibujo</b>: sin autos y con relieve plano. Los 6 semáforos con simulación están en la otra maqueta.` },
  { t: "Dónde están los 6 semáforos", m: "corr", v: "semaforos", capas: ["ruta", "poblados"],
    d: () => `Siguiendo la carretera, los semáforos quedan a <b>${fmt(stats.ruta.por_ruta_km["San Nicolás → semáforos"], 1)} km</b> de San Nicolás y a <b>${fmt(stats.ruta.por_ruta_km["semáforos → Ezequiel Montes"], 1)} km</b> de Ezequiel Montes. En línea recta, el centro de Tequisquiapan está a ${fmt(stats.ruta.recta_km["San Nicolás → centro de Tequisquiapan"], 1)} km de San Nicolás y a ${fmt(stats.ruta.recta_km["centro de Tequisquiapan → Ezequiel Montes"], 1)} km de Ezequiel Montes.` },
  { t: "Lo que OpenStreetMap sabe de las calles", m: "pueblo", v: "pueblo", capas: [],
    d: () => `Se bajaron <b>todas</b> las vías del pueblo: ${fmt(stats.cobertura.km_total)} km en ${fmt(stats.cobertura.radio_m / 1000, 1)} km a la redonda, de los que ${fmt(stats.cobertura.locales.km)} km son calles locales. En esas calles solo el <b>${fmt(stats.cobertura.locales.width)} %</b> de la longitud trae ancho y el ${fmt(stats.cobertura.locales.maxspeed)} % velocidad máxima; en todas las vías juntas (con la carretera) el ${fmt(stats.cobertura.global.width.pct_long)} %, y de las vías con ancho ${fmt(stats.cobertura.width_valores.valor_10 + stats.cobertura.width_valores.valor_6)} de ${fmt(stats.cobertura.width_valores.vias_con_width)} valen exactamente 10 o 6 m (parecen valores por defecto). Banquetas: <b>casi nada</b> (${fmt(stats.cobertura.variantes_sidewalk_cycleway.pct_long, 2)} % de la longitud trae alguna etiqueta) y <b>0 ciclovías</b>. Por eso esta maqueta <b>no dice dónde cabe</b> una ciclovía o una banqueta más ancha: eso exige medir en la calle.` },
  { t: "Una señal: qué calles quedan en medio", m: "pueblo", v: "pueblo", capas: ["cent"],
    d: () => `Colores del azul al rojo: qué tanto cae cada calle en los caminos más cortos de la red. Es una <b>señal de apoyo, no un aforo</b>: no sabe cuántos autos, bicis o peatones hay. Sin conteos ni orígenes y destinos <b>no se puede afirmar un «flujo perfecto»</b>, solo señalar dónde medir primero.` },
  { t: "Destinos que conectar", m: "pueblo", v: "centro", capas: ["dest"],
    d: () => `Lo que OSM tiene mapeado: ${Object.entries(stats.analisis.destinos).filter(e => ["escuela", "salud", "mercado", "terminal", "plaza", "parque", "hotel"].includes(e[0])).map(e => e[1] + " " + (TNOM[e[0]] || e[0]).toLowerCase()).join(", ")}. La lista es incompleta. La red ciclista y las banquetas se piensan <b>desde estos puntos</b>, no desde el ancho de las calles.` },
  { t: "Ciclovías candidatas", m: "pueblo", v: "centro", capas: ["ciclo", "dest"],
    d: () => `<b>Propuesta conceptual con supuestos:</b> ${fmt(stats.analisis.ciclo.km_candidata, 1)} km que buscan calles locales. En verde grueso, los tramos con más peso (cada destino suma 1 al centro y 0,5 por cada vecino); en ámbar (${fmt(stats.analisis.ciclo.km_en_via_terciaria_o_mayor, 1)} km), los que van por vía terciaria o mayor, donde habría que definir el tratamiento: ${fmt(stats.analisis.ciclo.km_sobre_mex120, 1)} km van sobre la MEX 120, incluido un tramo continuo de unos ${fmt(stats.analisis.ciclo.tramo_continuo_mex120_m)} m. <b>Requiere levantamiento de anchos</b>: solo el ${fmt(stats.analisis.ciclo.pct_con_ancho)} % del trazo trae ancho en OSM. LGMSV art. 6 pone a los ciclistas por encima del transporte privado.` },
  { t: "Banquetas y cruces", m: "pueblo", v: "centro", capas: ["banq"],
    d: () => `<b>Propuesta de prioridad:</b> ${fmt(stats.analisis.banquetas.km_prioritarios)} km, de los que solo ${fmt(stats.analisis.banquetas.desglose_km.local_cerca_de_destinos)} km son calles locales junto a escuelas, salud, mercados, terminal y plaza; el resto son vías terciarias o mayores (incluye las dos calzadas de la MEX 120). Los puntos naranjas son ${stats.analisis.banquetas.cruces_sin_paso_ni_semaforo_en_osm} de ${stats.analisis.banquetas.cruces_a_revisar} nodos de cruce con vías mayores sin paso peatonal ni semáforo en OSM (solo hay ${stats.analisis.banquetas.cruces_mapeados_osm} pasos mapeados: puede ser mapeo incompleto). LGMSV 35-V: intersecciones seguras «especialmente» para peatones.` },
  { t: "Calmado de tránsito", m: "pueblo", v: "centro", capas: ["cal", "dest"],
    d: () => `<b>Propuesta conceptual con supuestos:</b> ${fmt(stats.analisis.calmado.km_calles_locales_en_zona, 1)} km de calles locales junto a escuelas, salud, mercados y la plaza. La LGMSV (art. 49-III) ordena que los reglamentos incluyan 30 km/h en calles secundarias y terciarias y 20 km/h en sus entornos escolares y en zonas de hospitales, y el art. 35-VI pide diseñarlas a 30 km/h: aquí se ve dónde harían falta medidas físicas. Supuesto: las calles locales son las «terciarias» (NOM-004-SEDATU-2023, 4.61.3). El Reglamento local (art. 48: 80 y 60 km/h) está <i>sin verificar</i>.` },
  { t: "Sentidos y callejones", m: "pueblo", v: "pueblo", capas: ["sent", "callejon"],
    d: () => `<span class="chip m">MEDIDO</span> ${fmt(stats.analisis.sentidos.km_oneway_yes)} km de calles de un solo sentido (flechas; sin contar vías primarias ni enlaces) y ${fmt(stats.analisis.sin_salida.n)} extremos sin conexión. <span class="chip s">SEÑAL</span> Los tramos ámbar son sentidos únicos sin par a menos de 130 m (umbral mío). No se propone invertir ninguna calle sin aforos: esto señala <b>qué revisar en campo</b>.` },
  { t: "La carretera dentro del pueblo", m: "pueblo", v: "carretera", capas: ["car"],
    d: () => `La MEX 120 pasa a ${fmt(stats.analisis.carretera.distancia_centro_a_mex120_m)} m del centro y tiene ${fmt(stats.analisis.carretera.cruces_con_calles_sin_servicio)} cruces con calles dentro del recorte (sin contar accesos de servicio). LGMSV art. 37: la vía federal o estatal que se adentra en zona urbana «deberá adaptar su vocación, velocidad y diseño». Su tramo con semáforos se simula en la <a href="../demo-3d/">maqueta de semáforos</a>.` },
  { t: "Qué falta y qué sigue", m: "pueblo", v: "pueblo", capas: ["ciclo", "banq", "cal"], final: true,
    d: () => `Para pasar de concepto a diseño faltan: <b>levantamiento de anchos y banquetas</b>, <b>aforos y encuesta de origen-destino</b> (peatones, bicis, autos), y la autorización de quien tenga jurisdicción en cada vía. Las cifras, el método y los límites están en «Datos duros».` },
];
let paso = -1;
function tourIr(n) {
  paso = Math.max(0, Math.min(PASOS.length - 1, n));
  const p = PASOS[paso];
  document.body.classList.add("tour"); document.body.classList.toggle("final", !!p.final);
  ponerModo(p.m); act(p.capas); irA(VISTAS[p.v], 1.8);
  $("tour-t").textContent = `${paso + 1}/${PASOS.length} · ${p.t}`; $("tour-d").innerHTML = p.d();
  $("tour-barra").firstElementChild.style.width = ((paso + 1) / PASOS.length * 100) + "%";
  $("tour-ant").style.visibility = paso ? "visible" : "hidden";
}
function tourLibre() { document.body.classList.remove("tour"); pedir = true; armarPanel(); }
$("tour-sig").onclick = () => tourIr(paso + 1);
$("tour-ant").onclick = () => tourIr(paso - 1);
$("tour-libre").onclick = tourLibre;
$("b-tour").onclick = () => tourIr(0);

// ------------------------------------------------------------------ panel de capas
function armarPanel() {
  const cont = $("capas"); cont.innerHTML = "";
  const lista = Object.values(capas).filter(c => !c.oculta && c.modos.includes(modo));
  for (const c of lista) {
    const b = document.createElement("button");
    b.className = "btn cap" + (c.activa ? " on" : "");
    b.innerHTML = `<span class="sw" style="background:${c.color}"></span><span class="tx">${c.nombre}</span><span class="ins ${c.badge}">${{ m: "MEDIDO", s: "SEÑAL", p: "PROPUESTA" }[c.badge]}</span>`;
    b.onclick = () => { c.activa = !c.activa; reconstruir(); armarPanel(); };
    cont.appendChild(b);
  }
  $("notas").innerHTML = lista.filter(c => c.activa).map(c => `<p>${c.nota()}</p>`).join("") || `<p>Enciende una capa para ver qué significa.</p>`;
}
$("m-corr").onclick = () => { ponerModo("corr"); irA(VISTAS.corr); };
$("m-pueblo").onclick = () => { ponerModo("pueblo"); irA(VISTAS.pueblo); };
$("b-capas").onclick = () => { document.body.classList.toggle("capas"); };
$("panel-x").onclick = () => document.body.classList.remove("capas");
$("b-info").onclick = () => $("modal").classList.add("v");
$("modal-x").onclick = () => $("modal").classList.remove("v");
$("modal").onclick = e => { if (e.target === $("modal")) $("modal").classList.remove("v"); };
addEventListener("keydown", e => { if (e.key === "Escape") $("modal").classList.remove("v"); });

// ------------------------------------------------------------------ bucle
function onResize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); pedir = true;
}
addEventListener("resize", onResize); onResize();
let ult = performance.now();
function cuadro(t) {
  requestAnimationFrame(cuadro);
  const dt = Math.min(0.1, (t - ult) / 1000); ult = t;
  if (tween) {
    tween.s += dt; const k = Math.min(1, tween.s / tween.dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    cam.position.lerpVectors(tween.p0, tween.p1, e); ctl.target.lerpVectors(tween.t0, tween.t1, e);
    if (k >= 1) { tween = null; chequeaEscala(); } pedir = true;
  }
  if (ctl.update()) pedir = true;
  if (!pedir) return;
  pedir = false; renderer.render(scene, cam); ubicarEtq();
}
reconstruir(); armarPanel();
$("m-corr").classList.add("on");
irA(VISTAS.corr, 0);
tourIr(0);
requestAnimationFrame(cuadro);
window.__reg = { irA, tourIr, tourLibre, ponerModo, act, capas, cam, ctl, scene, renderer, VISTAS, PASOS, get modo() { return modo; }, refrescar() { pedir = true; } };
