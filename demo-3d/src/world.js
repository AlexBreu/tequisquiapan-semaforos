// Escena estática: carretera con su curva real, calles, manzanas y comercios sobre la trama de OpenStreetMap,
// paso superior de la QRO 200 con su traza real, puente peatonal y letrero.
// Lo real (OSM): línea central de la carretera, calles, puentes, agua, parques, escuelas, hoteles, súper, gasolinera, iglesia, clínica.
// Lo generado: las casas y los comercios (OSM casi no tiene edificios aquí) y los árboles. No son los edificios reales.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Lote } from "./geom.js";
import { GEO } from "./geo.js";
import { P, centro, normal, giro, distEje } from "./marco.js";
import { hayRama, cintaLateral, compartida } from "./lateral.js";
import { S, C6, BAHIAS, POCKET_LEN, STOP_BACK, LEFT_X, LATERALES, LAT_LEN, BRIDGE_S, rng32 } from "./sim.js";

export const Z = s => -s;                    // marco recto de la simulación: chainage (norte +) -> z

function pintar(g, hex) {
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  return g;
}
// acumulador con geometrías de three (se usa para modelos pequeños: ambulancia, postes, puente peatonal)
export class Acumulador {
  constructor() { this.l = []; }
  caja(w, h, d, x, y, z, hex, ry = 0, rx = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    if (rx) g.rotateX(rx);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z); return this.geo(g, hex);
  }
  geo(g, hex) { if (g.index) g = g.toNonIndexed(); this.l.push(pintar(g, hex)); return this; }
  malla(material, sombra = true) {
    const g = mergeGeometries(this.l, false);
    const m = new THREE.Mesh(g, material); m.castShadow = sombra; m.receiveShadow = true; return m;
  }
}
export const matEstatico = () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0.0, flatShading: true });
export const matMarca = () => new THREE.MeshBasicMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });

const ASF = 0x3b3f45, ASF2 = 0x43474d, ACERA = 0xbdb5a7, CURB = 0xd6d0c4, PASTO = 0x6f9242, ADOQ = 0x8f7e6a, CALLE = 0x4a4d52;
const PAL = [0xf2e3c3, 0xe9c46a, 0xe07a5f, 0xf4a261, 0xd8c3a5, 0xfffaf0, 0x9ccfe0, 0xb5c99a, 0xd9a5b3, 0xc97b63, 0xf6d8a0, 0xe8e0d0];
const TEJA = [0xb4573f, 0xa14a35, 0xc4684a];
const FACHADA = [0xd9423a, 0xf0b429, 0x2d7fb8, 0x2f9e6a, 0xe8734a, 0x8e5ba8];

function dentro(p, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
const centroide = poly => { let x = 0, z = 0; for (const p of poly) { x += p[0]; z += p[1]; } return [x / poly.length, z / poly.length]; };
function caja2d(poly) {                                    // rectángulo orientado (por el lado más largo)
  let mejor = null;
  for (let i = 0; i < poly.length - 1; i++) {
    const a = poly[i], b = poly[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1) continue;
    const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L;
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (const p of poly) { const u = p[0] * ux + p[1] * uz, v = -p[0] * uz + p[1] * ux; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const A = (u1 - u0) * (v1 - v0); if (!mejor || A < mejor.A) mejor = { A, ux, uz, u0, u1, v0, v1 };
  }
  if (!mejor) return null;
  const { ux, uz, u0, u1, v0, v1 } = mejor, cu = (u0 + u1) / 2, cv = (v0 + v1) / 2;
  return { x: cu * ux - cv * uz, z: cu * uz + cv * ux, w: u1 - u0, d: v1 - v0, ry: Math.atan2(-uz, ux) };
}

export function construirMundo() {
  const raiz = new THREE.Group();
  const rnd = rng32(7);
  const R = (a, b) => a + (b - a) * rnd();
  const elige = a => a[Math.floor(rnd() * a.length)];
  const AUD = [];                      // lo que se dibujó: cada cinta de calle (lateral o de OSM) con sus extremos, para tools/auditar-calles.mjs
  const suelo = new Lote(), via = new Lote(), marcas = new Lote(), edif = new Lote(), verde = new Lote(), tapa = new Lote();
  const SA = -210, SB = 1460;                               // tramo de carretera dibujado (m)

  // ---- rejilla de ocupación (celdas de 2 m) para que casas y árboles no pisen calles, la carretera ni los comercios
  const ocup = new Set();
  const ck = (X, Z) => Math.round(X / 2) * 100003 + Math.round(Z / 2);
  const marca = (X, Z, r) => { for (let a = -r; a <= r; a += 2) for (let b = -r; b <= r; b += 2) if (a * a + b * b <= r * r) ocup.add(ck(X + a, Z + b)); };
  const libre = (X, Z, r = 0) => { for (let a = -r; a <= r; a += 2) for (let b = -r; b <= r; b += 2) if (ocup.has(ck(X + a, Z + b))) return false; return true; };
  const ocupaPoli = (poly, margen = 0) => {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of poly) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }
    for (let X = x0 - margen; X <= x1 + margen; X += 2) for (let Zz = z0 - margen; Zz <= z1 + margen; Zz += 2) ocup.add(ck(X, Zz));
  };

  // ---- terreno
  const cz = centro(560);
  suelo.poligono([[cz[0] - 5000, cz[1] - 5000], [cz[0] + 5000, cz[1] - 5000], [cz[0] + 5000, cz[1] + 5000], [cz[0] - 5000, cz[1] + 5000]], -0.08, 0x9cab6a);
  const campos = [0x8fa05f, 0xb3a46a, 0x7c9a55, 0xc2b27a, 0x86a063, 0xa8a15f];
  const parcelas = [];
  for (let k = 0; k < 60; k++) {
    const a = R(0, Math.PI * 2), r = R(520, 1700), X = cz[0] + Math.cos(a) * r, Zz = cz[1] + Math.sin(a) * r * 0.9;
    const w = R(70, 240), d = R(60, 200), ry = R(0, Math.PI), col = campos[k % campos.length];
    if (distEje(X, Zz)[0] < 380) continue;
    const c = Math.cos(ry), s = Math.sin(ry), q = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(p => [X + p[0] * c + p[1] * s, Zz - p[0] * s + p[1] * c]);
    suelo.poligono(q, -0.07 + k * 0.0004, col); parcelas.push({ X, Zz, w, d, ry, col });
    if (k % 5 === 0) {                                      // viñedo: hileras de vid (ruta del vino y el queso)
      for (let u = -w / 2 + 3; u < w / 2 - 2; u += 3.2) { const a1 = [u, -d / 2 + 2], b1 = [u, d / 2 - 2]; const f = (p) => [X + p[0] * c + p[1] * s, Zz - p[0] * s + p[1] * c];
        verde.cinta([f(a1), f(b1)], 1.1, -0.04, 0x3f6a34); }
    }
  }

  // ---- carretera: calzadas, camellón con bahías de giro, banquetas
  const franja = (L, s0, s1, xa, xb, y, hex, paso = 4) => {
    const fa = typeof xa === "function" ? xa : () => xa, fb = typeof xb === "function" ? xb : () => xb;
    for (let s = s0; s < s1; s += paso) {
      const s2 = Math.min(s + paso, s1), s5 = (s + s2) / 2;
      const A = P(fa(s5), s), B = P(fb(s5), s), C = P(fb(s5), s2), D = P(fa(s5), s2);
      L.quad([A[0], y, A[1]], [D[0], y, D[1]], [C[0], y, C[1]], [B[0], y, B[1]], hex, true);
    }
  };
  const quadF = (L, xa, xb, sa, sb, y, hex) => {
    const A = P(xa, sa), B = P(xb, sa), C = P(xb, sb), D = P(xa, sb);
    L.quad([A[0], y, A[1]], [D[0], y, D[1]], [C[0], y, C[1]], [B[0], y, B[1]], hex, true);
  };
  const centros = [...S.slice(0, 5), 1233];
  const enApertura = s => { for (let c = 0; c < 5; c++) if (Math.abs(s - S[c]) < 7.5) return true; return s > 1212 && s < 1254; };
  const bahiasRango = [[], []];                              // [dir] -> [s0, s1] de cada bahía
  for (let d = 0; d < 2; d++) for (let c = 0; c < 6; c++) if (BAHIAS[d][c]) {
    const sc = c === 5 ? C6[d] : S[c], sSt = d === 0 ? sc - STOP_BACK : sc + STOP_BACK;
    bahiasRango[d].push(d === 0 ? [sSt - POCKET_LEN, sSt] : [sSt, sSt + POCKET_LEN]);
  }
  const hayBahia = (d, s) => bahiasRango[d].some(r => s >= r[0] - 2 && s <= r[1] + 2);
  franja(via, SA, SB, 3, 10, 0.07, ASF); franja(via, SA, SB, -10, -3, 0.07, ASF2);
  // camellón por tramos de 4 m con ancho según las bahías, e interrumpido en los cruces
  for (let s = SA; s < SB; s += 4) {
    const sm = s + 2; if (enApertura(sm)) { quadF(via, -3.2, 3.2, s, s + 4, 0.07, ASF); continue; }
    const xl = hayBahia(1, sm) ? -0.25 : -3.2, xr = hayBahia(0, sm) ? 0.25 : 3.2;
    quadF(via, xl, xr, s, s + 4, 0.2, CURB);
    if (xr - xl > 1.2) quadF(tapa, xl + 0.3, xr - 0.3, s, s + 4, 0.215, PASTO);
    if (hayBahia(0, sm)) quadF(via, 0.25, 3.0, s, s + 4, 0.07, ASF);
    if (hayBahia(1, sm)) quadF(via, -3.0, -0.25, s, s + 4, 0.07, ASF2);
  }
  franja(via, SA, SB, 10, 12.6, 0.12, ACERA); franja(via, SA, SB, -12.6, -10, 0.12, ACERA);
  franja(suelo, SA, SB, 12.6, 19.6, 0.05, 0x86a554); franja(suelo, SA, SB, -19.6, -12.6, 0.05, 0x86a554);
  // marcas
  for (const sg of [1, -1]) {
    for (let s = SA; s < SB; s += 9) if (!enApertura(s) && !enApertura(s + 3.6)) quadF(marcas, sg * 6.5 - 0.07, sg * 6.5 + 0.07, s, s + 3.6, 0.14, 0xf0efe8);
    for (let s = SA; s < SB; s += 4) {
      const sm = s + 2; if (enApertura(sm)) continue;
      const d = sg > 0 ? 0 : 1, conBahia = hayBahia(d, sm);
      quadF(marcas, sg * 3.1 - 0.07, sg * 3.1 + 0.07, s, s + 4, 0.14, conBahia ? 0xf0efe8 : 0xe8c43c);
      quadF(marcas, sg * 9.85 - 0.07, sg * 9.85 + 0.07, s, s + 4, 0.14, 0xf0efe8);
    }
  }
  // pasos de cebra, líneas de alto, refugios y flechas pintadas
  for (let c = 0; c < 5; c++) {
    for (const off of [-6, 6]) {
      for (let x = -9.4; x <= 9.4; x += 1.1) { if (Math.abs(x) < 3.0) continue; quadF(marcas, x - 0.275, x + 0.275, S[c] + off - 1.5, S[c] + off + 1.5, 0.155, 0xf5f3ea); }
      const p = P(0, S[c] + off);
      edif.caja(1.0, 0.36, 3.4, p[0], 0.07, p[1], 0xd0c8b8, giro(S[c] + off));
      quadF(marcas, -0.4, 0.4, S[c] + off - 1.5, S[c] + off + 1.5, 0.45, 0x9aa0a6);
    }
    quadF(marcas, 3.2, 10, S[c] - 9.4, S[c] - 8.95, 0.155, 0xf5f3ea); quadF(marcas, -10, -3.2, S[c] + 8.95, S[c] + 9.4, 0.155, 0xf5f3ea);
  }
  for (const sc of C6) { quadF(marcas, 3.2, 10, sc - 9.4, sc - 8.95, 0.155, 0xf5f3ea); quadF(marcas, -10, -3.2, sc + 8.95, sc + 9.4, 0.155, 0xf5f3ea); }
  for (let d = 0; d < 2; d++) for (let c = 0; c < 6; c++) if (BAHIAS[d][c]) {     // flecha pintada de vuelta a la izquierda en la bahía
    const sc = c === 5 ? C6[d] : S[c], sSt = d === 0 ? sc - STOP_BACK : sc + STOP_BACK, sg = d === 0 ? 1 : -1;
    const sA = sSt - sg * 14, sE = sA + sg * 2.4, x = sg * LEFT_X;
    quadF(marcas, x - 0.17, x + 0.17, Math.min(sA, sE), Math.max(sA, sE), 0.15, 0xf5f3ea);
    const ap = P(x - sg * 1.3, sE), b1 = P(x, sE - sg * 0.8), b2 = P(x, sE + sg * 0.8);
    marcas.tri([ap[0], 0.15, ap[1]], [b1[0], 0.15, b1[1]], [b2[0], 0.15, b2[1]], 0xf5f3ea, true);
  }

  // ---- calles laterales del simulador (tramos de 100 m perpendiculares a la carretera) y salidas sin semáforo
  const stubs = [];
  // desplaza una polilínea hacia un lado (d>0: a la izquierda del sentido de los puntos) para dibujar banquetas
  const desplaza = (pts, d) => pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; const tx = b[0] - a[0], tz = b[1] - a[1], l = Math.hypot(tx, tz) || 1; return [p[0] - tz / l * d, p[1] + tx / l * d]; });
  const lateral = (c, lado, sOff, semaforo, carriles = 1) => {
    // con dos carriles (conectores del entronque) estos van en s+1,75 y s+5,25: la cinta se centra en ellos (+3,5 m)
    const sg = lado === "E" ? 1 : -1, s = S[c] + sOff + (carriles === 2 ? sg * 3.5 : 0), off = sg * 1.75;
    const hayIn = hayRama(c, lado, "in"), hayOut = hayRama(c, lado, "out");
    if (!hayIn && !hayOut) {
      // sin calle real en OSM en ese lado: tramo recto y perpendicular de 100 m (como la simulación)
      // se muestrea cada 10 m con el marco curvo (P), igual que los autos: una cuerda recta se separaría de ellos donde la carretera se curva
      const linea = dz => { const q = []; for (let x = 10; x <= 10 + LAT_LEN + 1e-6; x += 10) q.push(P(sg * x, s + dz)); return q; };
      const pl = linea(0);
      for (let k = 1; k < pl.length; k++) stubs.push([pl[k - 1], pl[k], 5.0]);
      via.cinta(pl, 8.2, 0.065, ADOQ); AUD.push({ k: "lat", id: c + lado + "recta", pts: pl.map(q => [q[0], q[1]]), termina: false, w: 8.2 });
      for (const dz of [5.3, -5.3]) via.cinta(linea(dz), 2.0, 0.1, ACERA);
      for (let x = 0; x < LAT_LEN; x += 8) quadF(marcas, sg * (16 + x) - 1.5, sg * (16 + x) + 1.5, s - 0.06, s + 0.06, 0.14, 0xe8dfc9);
    } else {
      // calle(s) reales de OSM torcidas (cintaLateral): una sola calle si es de doble sentido, o una por cada vía de un solo sentido. Más allá de LARGO_CINTA m
      // (o donde empalma con otra calle) sigue la calle normal de OSM, que coincide exactamente con este trazo.
      const cuerpoL = k => k === "residential" || k === "living_street" || k === "pedestrian" || k === "unclassified" ? ADOQ : CALLE;      // mismo color que la calle de OSM que sigue
      const aceras = (pts, w, lados = [1, -1]) => { for (const sgn of lados) via.cinta(desplaza(pts, sgn * (w / 2 + 0.6)), 1.2, 0.07, ACERA); };
      // la cinta reemplaza a la calle de OSM en todo su largo salvo los últimos 6 m, donde ya reaparece la calle de OSM (misma traza y ancho: sin doble dibujo)
      const unir = (pts, w) => { for (let k = 1; k < pts.length - 2; k++) stubs.push([pts[k - 1], pts[k], w / 2 + 1.6]); };
      // lado exterior de una cinta respecto a otra (la banqueta interior caería dentro del pavimento de la vecina)
      const exterior = (a, b) => { const i = Math.floor(a.length / 2), p = a[i], q = a[Math.min(a.length - 1, i + 1)], t = [q[0] - p[0], q[1] - p[1]], n = [-t[1], t[0]], m = b[Math.min(i, b.length - 1)], v = [m[0] - p[0], m[1] - p[1]]; return n[0] * v[0] + n[1] * v[1] > 0 ? [-1] : [1]; };
      if (hayIn && hayOut && compartida(c, lado)) {
        const pi = cintaLateral(c, lado, "in", -(s + off)), po = cintaLateral(c, lado, "out", -(s - off));
        const cen = pi.map((q, k) => [(q[0] + po[k][0]) / 2, (q[1] + po[k][1]) / 2]); cen.termina = pi.termina; cen.w = pi.w;
        via.cinta(cen, Math.max(cen.w, 6), 0.065, cuerpoL(pi.k)); via.cinta(cen.slice(0, 4), Math.max(cen.w, 6), 0.135, cuerpoL(pi.k)); aceras(cen, Math.max(cen.w, 6)); unir(cen, Math.max(cen.w, 6));
        AUD.push({ k: "lat", id: c + lado + "ambos", pts: cen.map(q => [q[0], q[1]]), termina: !!cen.termina, w: Math.max(cen.w, 6) });
      } else {
        const par = {}; for (const tipo of ["in", "out"]) if (tipo === "in" ? hayIn : hayOut) par[tipo] = cintaLateral(c, lado, tipo, -(s + (tipo === "in" ? off : -off)));
        for (const tipo of ["in", "out"]) {
          const pts = par[tipo]; if (!pts) continue;
          via.cinta(pts, pts.w, 0.065, cuerpoL(pts.k)); via.cinta(pts.slice(0, 4), pts.w, 0.135, cuerpoL(pts.k)); aceras(pts, pts.w, par.in && par.out ? exterior(pts, par[tipo === "in" ? "out" : "in"]) : [1, -1]); unir(pts, pts.w);
          AUD.push({ k: "lat", id: c + lado + tipo, pts: pts.map(q => [q[0], q[1]]), termina: !!pts.termina, w: pts.w });
        }
      }
    }
    if (semaforo && hayIn) for (let k = -1; k <= 1; k++) quadF(marcas, sg * 14.5, sg * 15.1, s + off + k * 1.1 - 0.27, s + off + k * 1.1 + 0.27, 0.15, 0xf5f3ea);
    else if (semaforo) for (let k = -3; k <= 3; k++) quadF(marcas, sg * 14.5, sg * 15.1, s + k * 1.1 - 0.27, s + k * 1.1 + 0.27, 0.15, 0xf5f3ea);
  };
  for (const l of LATERALES) lateral(l.c, l.lado, l.sOff, true, l.carriles);
  // el cruce 1 (Niños Héroes) es un entronque en T: la calle llega solo por el oriente y del lado poniente no sigue (hay una plaza)
  for (const [c, sg] of [[2, -1], [3, -1], [4, -1]]) lateral(c, sg > 0 ? "E" : "W", 0, false);
  const cercaStub = (X, Zz) => { for (const [a, b, rr] of stubs) { const dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz, t = Math.max(0, Math.min(1, ((X - a[0]) * dx + (Z0(Zz) - a[1]) * dz) / L2)); if (Math.hypot(X - a[0] - t * dx, Zz - a[1] - t * dz) < rr) return true; } return false; };
  function Z0(v) { return v; }
  // reserva: carretera + banquetas + áreas verdes junto a ella, y los tramos laterales
  for (let s = SA; s < SB; s += 3) for (let x = -23; x <= 23; x += 2) { const p = P(x, s); ocup.add(ck(p[0], p[1])); }
  for (const [a, b] of stubs) for (let t = 0; t <= 1; t += 0.02) marca(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 7);

  // ---- calles reales de OSM
  const clases = { residential: 1, service: 1, tertiary: 1, unclassified: 1, living_street: 1, secondary: 1, pedestrian: 1, track: 1, tertiary_link: 1, primary_link: 1 };
  const calleSamples = []; const callesOc = new Set();      // celdas donde llega una calle (los árboles de borde no se plantan ahí)
  for (const c of GEO.calles) {
    if (!clases[c.k]) continue;
    // remuestrea cada 5 m
    const pts = [];
    for (let i = 0; i < c.p.length - 1; i++) {
      const a = c.p[i], b = c.p[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), cerca = Math.min(distEje(a[0], a[1])[0], distEje(b[0], b[1])[0], distEje((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)[0]) < 130, n = Math.max(1, Math.ceil(L / (cerca ? 1 : 5)));      // fino (1 m) cerca de la carretera: las calles llegan hasta el borde sin huecos
      for (let k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
    }
    pts.push(c.p[c.p.length - 1]);
    // las vías `service` son accesos de autos a gasolineras, plazas y estacionamientos: asfalto, sin casas a los lados
    const cuerpo = c.k === "residential" || c.k === "living_street" || c.k === "pedestrian" || c.k === "unclassified" ? ADOQ : c.k === "track" ? 0xb9a57e : CALLE;
    let run = [], iniRun = 0, ip = 0;
    const vaciar = () => { if (run.length >= 2) { via.cinta(run, c.w, 0.065, cuerpo); AUD.push({ k: "osm", id: GEO.calles.indexOf(c), kind: c.k, w: c.w, pts: run.map(q => [q[0], q[1]]), realIni: iniRun === 0, realFin: ip >= pts.length }); if (c.k === "residential" || c.k === "tertiary" || c.k === "unclassified") { const izq = [], der = []; for (let i = 0; i < run.length; i++) { const a = run[Math.max(0, i - 1)], b = run[Math.min(run.length - 1, i + 1)]; let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const o = c.w / 2 + 0.6; izq.push([run[i][0] + dz * o, run[i][1] - dx * o]); der.push([run[i][0] - dz * o, run[i][1] + dx * o]); } via.cinta(izq, 1.2, 0.07, ACERA); via.cinta(der, 1.2, 0.07, ACERA); } } run = []; };
    for (const p of pts) {
      const near = distEje(p[0], p[1])[0] < 12.8 || cercaStub(p[0], p[1]);   // las calles llegan hasta el borde de la calzada dibujada (medio ancho ~12 m)
      if (near) { vaciar(); iniRun = ip + 1; } else run.push(p);
      ip++;
      if (!near && c.k !== "primary_link" && c.k !== "tertiary_link" && c.k !== "track" && c.k !== "service") calleSamples.push({ p, w: c.w });
    }
    vaciar();
    // boca: la banqueta (y 0,12) corre continua frente a la carretera y taparía la entrada de la calle; se pavimenta el rebaje de cada calle que llega a la calzada
    if (c.k !== "track" && c.k !== "primary_link" && c.k !== "tertiary_link") for (const dir of [1, -1]) {
      const q = dir === 1 ? pts : pts.slice().reverse(), dd = q.map(p => distEje(p[0], p[1])[0]);
      if (dd[0] > 15 || dd[0] < 3) continue;
      let i = 0; while (i < q.length && dd[i] < 9.9) i++;
      if (i >= q.length) continue;
      const boca = [q[Math.max(0, i - 1)]]; let j = i;
      while (j < q.length && dd[j] < 16.5) boca.push(q[j++]);
      if (j < q.length) boca.push(q[j]);
      if (boca.length >= 3 && dd[Math.min(q.length - 1, j)] > dd[i] + 2) { via.cinta(boca, c.w, 0.135, cuerpo); AUD.push({ k: "boca", id: GEO.calles.indexOf(c), pts: boca.map(p => [p[0], p[1]]), w: c.w }); }
    }
    if (c.k !== "tertiary_link" && c.k !== "primary_link") for (const p of pts) { marca(p[0], p[1], c.w / 2 + 1.0); for (let a = -6; a <= 6; a += 2) for (let b = -6; b <= 6; b += 2) if (a * a + b * b <= 36) callesOc.add(ck(p[0] + a, p[1] + b)); }
  }
  for (const a of GEO.agua) { suelo.cinta(a.p, a.k === "canal" ? 4 : 3, -0.02, 0x5a8fb5); for (const p of a.p) marca(p[0], p[1], 5); }

  // ---- áreas y puntos de interés reales de OSM
  const arboles = [];
  const arbol = (X, Zz, esc = 1) => {
    verde.cilindro(0.2 * esc, 2.4 * esc, X, 0, Zz, 0x6b4a32, 5);
    const col = rnd() < 0.1 ? 0x8b5fbf : elige([0x4f8a3a, 0x5d9a43, 0x3f7a3a, 0x72a84a, 0x66963f]);
    verde.esfera(2.1 * esc, X, 3.6 * esc, Zz, col, 0.85);
    if (rnd() < 0.5) verde.esfera(1.4 * esc, X + R(-0.9, 0.9), 4.7 * esc, Zz + R(-0.9, 0.9), col, 0.9);
  };
  const enPoli = (poly, n, fn) => { const b = caja2d(poly); if (!b) return; let hechos = 0, int = 0; while (hechos < n && int++ < n * 20) { const X = R(-b.w / 2, b.w / 2), Zz = R(-b.d / 2, b.d / 2), c = Math.cos(b.ry), s = Math.sin(b.ry); const p = [b.x + X * c + Zz * s, b.z - X * s + Zz * c]; if (dentro(p, poly)) { fn(p); hechos++; } } };
  // plaza del lado poniente del cruce 1: Niños Héroes llega solo por el oriente y del otro lado sigue una plaza (referencia: foto aérea de Alex; forma y tamaño aproximados)
  {
    const [Xp, Zp] = P(-33, S[0] - 3), Rp = 16, anillo = [];
    for (let k = 0; k < 24; k++) { const an = (k / 24) * Math.PI * 2; anillo.push([Xp + Math.cos(an) * Rp, Zp + Math.sin(an) * Rp]); }
    suelo.poligono(anillo, 0.05, 0xc9bfa8);
    edif.cilindro(3.4, 0.45, Xp, 0.05, Zp, 0xd9d3c3, 14); edif.cilindro(2.7, 0.2, Xp, 0.5, Zp, 0x9fb7a0, 14);
    for (let k = 0; k < 8; k++) { const an = (k / 8) * Math.PI * 2 + 0.2; arbol(Xp + Math.cos(an) * 11, Zp + Math.sin(an) * 11, 1.1); edif.caja(1.8, 0.45, 0.5, Xp + Math.cos(an + 0.2) * 7.5, 0, Zp + Math.sin(an + 0.2) * 7.5, 0x7a5a3e, -an); }
    marca(Xp, Zp, Rp + 2);
  }
  const tinaco = (X, y, Zz) => { edif.cilindro(0.65, 1.25, X, y + 0.35, Zz, 0xf2f2ee, 8); edif.caja(1.0, 0.35, 1.0, X, y, Zz, 0x9a9a94); };
  const hoteles = [];
  for (const a of GEO.areas) {
    const poly = a.p.slice(0, -1); if (poly.length < 3) continue;
    const k = a.k, cen = centroide(poly), bx = caja2d(poly);
    if (distEje(cen[0], cen[1])[0] < 22 && k !== "mall") { ocupaPoli(poly, 2); }
    switch (k) {
      case "park": suelo.poligono(poly, 0.0, 0x6fa04a); enPoli(poly, 14, p => arbol(p[0], p[1], R(0.9, 1.4))); ocupaPoli(poly, 2); break;
      case "cemetery": suelo.poligono(poly, 0.0, 0x9aa57a); enPoli(poly, 90, p => edif.caja(0.9, R(0.5, 1.2), 2, p[0], 0, p[1], elige([0xf0ede4, 0xc9c4b8, 0xe7dfc9]), bx ? bx.ry : 0)); ocupaPoli(poly, 2);
        for (let i = 0; i < poly.length; i++) { const p0 = poly[i], p1 = poly[(i + 1) % poly.length]; via.cinta([p0, p1], 0.5, 0.01, 0xe8e0d0); } break;
      case "churchyard": suelo.poligono(poly, 0.0, 0xc9bfa8); ocupaPoli(poly, 2); break;
      case "school": suelo.poligono(poly, 0.0, 0xc9c5b8); if (bx) { for (const dz of [-0.28, 0.28]) edif.caja(Math.min(bx.w * 0.7, 40), 4.2, 8, bx.x + dz * bx.d * Math.sin(bx.ry), 0, bx.z + dz * bx.d * Math.cos(bx.ry), 0xf3e6b8, bx.ry); edif.caja(Math.min(bx.w * 0.7, 40), 0.5, 8.6, bx.x, 4.2, bx.z, 0xc4583c, bx.ry); } ocupaPoli(poly, 3); break;
      case "swimming_pool": suelo.poligono(poly, 0.03, 0x4aa3d8); ocupaPoli(poly, 2); break;
      case "pitch": suelo.poligono(poly, 0.02, 0x5f9e45); ocupaPoli(poly, 2); break;
      case "track": suelo.poligono(poly, 0.02, 0xb5653f); ocupaPoli(poly, 2); break;
      case "sports_centre": suelo.poligono(poly, 0.02, 0x9aa89a); ocupaPoli(poly, 2); break;
      case "parking": suelo.poligono(poly, 0.04, 0x50555b); ocupaPoli(poly, 2); break;
      case "fuel": {   // gasolinera: marquesina, bombas y tienda
        suelo.poligono(poly, 0.03, 0xaaa9a3); if (bx) {
          const rx = bx.ry, c = Math.cos(rx), s = Math.sin(rx), q = (u, v) => [bx.x + u * c + v * s, bx.z - u * s + v * c];
          const cp = q(0, 0); edif.caja(14, 0.5, 8, cp[0], 4.5, cp[1], 0xe8e8e2, rx); edif.caja(14.2, 0.35, 8.2, cp[0], 4.2, cp[1], 0xd93a2b, rx);
          for (const [u, v] of [[-6, -3], [6, -3], [-6, 3], [6, 3]]) { const p = q(u, v); edif.caja(0.35, 4.5, 0.35, p[0], 0, p[1], 0xd7d7d0); }
          for (const u of [-3.5, 3.5]) { const p = q(u, 0); edif.caja(0.8, 1.5, 0.5, p[0], 0, p[1], 0xd93a2b, rx); }
          const tp = q(0, -bx.d / 2 + 3); edif.caja(10, 3.6, 5, tp[0], 0, tp[1], 0xf4efe2, rx);
        } ocupaPoli(poly, 3); break; }
      case "mall": case "department_store": {
        const h = k === "mall" ? 8 : 7; edif.prisma(poly, 0, h, elige([0xe8dfcb, 0xd9cdb4, 0xe6c9a0]), 0x8a8780); if (bx) edif.caja(bx.w * 0.5, 1.4, 0.4, bx.x, h - 2.6, bx.z, elige(FACHADA), bx.ry);
        ocupaPoli(poly, 8); break; }
      case "church": { edif.prisma(poly, 0, 9, 0xe8dcc3, 0x7d4a3a); if (bx) { const c = Math.cos(bx.ry), s = Math.sin(bx.ry), p = [bx.x + (bx.w / 2) * c, bx.z - (bx.w / 2) * s]; edif.caja(4, 17, 4, p[0], 0, p[1], 0xe0d3b4, bx.ry); edif.piramide(4.6, 4, 4.6, p[0], 17, p[1], 0xa14a35, bx.ry); edif.caja(0.3, 2.2, 0.3, p[0], 21, p[1], 0xd9d3c3); edif.caja(1.4, 0.3, 0.3, p[0], 22, p[1], 0xd9d3c3); } ocupaPoli(poly, 4); break; }
      case "place_of_worship": edif.prisma(poly, 0, 6, 0xe8dcc3, 0x8d5a46); ocupaPoli(poly, 3); break;
      case "university": edif.prisma(poly, 0, 8, 0xe5d8bf, 0x9a948a); ocupaPoli(poly, 4); break;
      case "hotel": edif.prisma(poly, 0, 7.5, 0xf2e3c3, 0xb4573f); hoteles.push(cen); ocupaPoli(poly, 3); break;
      case "grandstand": edif.prisma(poly, 0, 4, 0xcfcac0, 0x8c8a85); ocupaPoli(poly, 2); break;
      case "edificio": edif.prisma(poly, 0, R(3.5, 5.5), elige(PAL), 0xcfc7b6); ocupaPoli(poly, 2); break;
      default: break;
    }
  }
  // puntos de interés: casitas y rótulos en su sitio
  for (const q of GEO.pois) {
    const [X, Zz] = q.p; if (distEje(X, Zz)[0] < 24 || cercaStub(X, Zz)) continue;
    const tipo = q.k, ry = giro(distEje(X, Zz)[1]) + (Math.round(R(0, 3)) * Math.PI) / 2 * 0;
    const base = (w, d, h, col, fasc) => { edif.caja(w, h, d, X, 0, Zz, col, ry); edif.caja(w + 0.5, 0.45, d + 0.5, X, h, Zz, 0xd8d0c0, ry); if (fasc) edif.caja(w * 0.8, 0.9, 0.3, X, h - 1.3, Zz, fasc, ry); marca(X, Zz, Math.max(w, d) / 2 + 3); };
    if (tipo === "clinic") { base(12, 16, 5, 0xf4f4ee, 0x3a8fd0); edif.caja(2.4, 2.4, 0.2, X, 2.2, Zz, 0xffffff, ry); edif.caja(0.7, 2.0, 0.25, X, 2.4, Zz, 0xd93a2b, ry); edif.caja(2.0, 0.7, 0.25, X, 3.05, Zz, 0xd93a2b, ry); }
    else if (tipo === "hotel") { base(14, 20, 8, 0xf2e3c3, 0xb4573f); edif.piramide(12, 2.4, 18, X, 8.45, Zz, elige(TEJA), ry); }
    else if (tipo === "supermarket") base(26, 38, 6.5, 0xe8e2d2, 0xd93a2b);
    else if (tipo === "restaurant") { base(9, 12, 4.4, elige(PAL), 0xf0b429); }
    else if (tipo === "cheese") base(8, 10, 4.2, 0xf6e7b0, 0xf0b429);
    else if (tipo === "pharmacy") base(8, 11, 4.4, 0xf4f4ee, 0x2f9e6a);
    else if (tipo === "bank") base(11, 14, 5, 0xd9d6cf, 0x2d5fa8);
    else if (tipo === "convenience") base(7, 9, 3.8, 0xe8e0d0, 0xd93a2b);
    else if (tipo === "bus_station") { edif.caja(14, 0.3, 4, X, 3.2, Zz, 0xc9c3b4, ry); for (const u of [-6, 6]) edif.caja(0.3, 3.2, 0.3, X + u, 0, Zz, 0x777777, ry); marca(X, Zz, 8); }
    else if (tipo === "fountain") { edif.cilindro(2.6, 0.7, X, 0, Zz, 0xd9d3c3, 12); edif.cilindro(0.5, 2, X, 0.7, Zz, 0xd9d3c3, 8); marca(X, Zz, 5); }
    else if (tipo === "attraction") { edif.caja(2, 6, 2, X, 0, Zz, 0xd9d3c3, ry); marca(X, Zz, 4); }
    else if (tipo === "place_of_worship") base(8, 12, 6, 0xe8dcc3, 0x8d5a46);
  }

  // ---- paso superior de la QRO 200 sobre el entronque (traza real de OSM)
  const puen = new Lote();
  {
    const ce = centro(1233);
    const dk = GEO.puentes.filter(b => b.p.some(p => Math.hypot(p[0] - ce[0], p[1] - ce[1]) < 160)).slice(0, 2);
    if (dk.length === 2) {
      const a0 = dk[0].p, b0 = dk[1].p;
      const bb = (Math.hypot(a0[0][0] - b0[0][0], a0[0][1] - b0[0][1]) < Math.hypot(a0[0][0] - b0[b0.length - 1][0], a0[0][1] - b0[b0.length - 1][1])) ? b0 : b0.slice().reverse();
      const A = a0[0], B = a0[a0.length - 1], A2 = bb[0], B2 = bb[bb.length - 1];
      const mA = [(A[0] + A2[0]) / 2, (A[1] + A2[1]) / 2], mB = [(B[0] + B2[0]) / 2, (B[1] + B2[1]) / 2];
      const L = Math.hypot(mB[0] - mA[0], mB[1] - mA[1]), ux = (mB[0] - mA[0]) / L, uz = (mB[1] - mA[1]) / L;
      raiz.userData.paso = { c: [(mA[0] + mB[0]) / 2, (mA[1] + mB[1]) / 2], u: [ux, uz], L };
      const H = 8.2, T = 1.3, RAMPA = 115, ANCHO = 14.5;
      const linea = [];                                      // muestras [X, Z, altura, sólido]
      for (let d = -RAMPA; d <= L + RAMPA; d += 5) {
        const h = d < 0 ? H * (1 + d / RAMPA) : d > L ? H * (1 - (d - L) / RAMPA) : H;
        linea.push([mA[0] + ux * d, mA[1] + uz * d, Math.max(0, h), d < 0 || d > L]);
      }
      const bordes = (off) => linea.map(p => [p[0] + uz * off, p[1] - ux * off]);
      const IZ = bordes(ANCHO / 2), DE = bordes(-ANCHO / 2);
      const HORM = 0xb0aea6, HORM2 = 0x8f8d86;
      for (let i = 0; i < linea.length - 1; i++) {
        const h0 = linea[i][2], h1 = linea[i + 1][2], s0 = linea[i][3] ? 0 : h0 - T, s1 = linea[i + 1][3] ? 0 : h1 - T;
        puen.quad([IZ[i][0], h0, IZ[i][1]], [IZ[i + 1][0], h1, IZ[i + 1][1]], [DE[i + 1][0], h1, DE[i + 1][1]], [DE[i][0], h0, DE[i][1]], 0x3d4046);          // calzada
        puen.quad([IZ[i][0], s0, IZ[i][1]], [IZ[i + 1][0], s1, IZ[i + 1][1]], [IZ[i + 1][0], h1, IZ[i + 1][1]], [IZ[i][0], h0, IZ[i][1]], HORM);               // costado
        puen.quad([DE[i][0], s0, DE[i][1]], [DE[i][0], h0, DE[i][1]], [DE[i + 1][0], h1, DE[i + 1][1]], [DE[i + 1][0], s1, DE[i + 1][1]], HORM);
        if (!linea[i][3] && !linea[i + 1][3]) puen.quad([IZ[i][0], s0, IZ[i][1]], [DE[i][0], s0, DE[i][1]], [DE[i + 1][0], s1, DE[i + 1][1]], [IZ[i + 1][0], s1, IZ[i + 1][1]], HORM2);   // fondo
        // pretiles
        for (const [E, sg] of [[IZ, 1], [DE, -1]]) {
          const o0 = [E[i][0] - sg * uz * 0.3, E[i][1] + sg * ux * 0.3], o1 = [E[i + 1][0] - sg * uz * 0.3, E[i + 1][1] + sg * ux * 0.3];
          puen.quad([E[i][0], h0, E[i][1]], [E[i + 1][0], h1, E[i + 1][1]], [E[i + 1][0], h1 + 0.95, E[i + 1][1]], [E[i][0], h0 + 0.95, E[i][1]], 0xcfccc2);
          puen.quad([E[i][0], h0 + 0.95, E[i][1]], [E[i + 1][0], h1 + 0.95, E[i + 1][1]], [o1[0], h1 + 0.95, o1[1]], [o0[0], h0 + 0.95, o0[1]], 0xe0ddd2);
          puen.quad([o0[0], h0, o0[1]], [o1[0], h1, o1[1]], [o1[0], h1 + 0.95, o1[1]], [o0[0], h0 + 0.95, o0[1]], 0xcfccc2);
        }
        { const m0 = [(IZ[i][0] + DE[i][0]) / 2, (IZ[i][1] + DE[i][1]) / 2], m1 = [(IZ[i + 1][0] + DE[i + 1][0]) / 2, (IZ[i + 1][1] + DE[i + 1][1]) / 2];
          marcas.quad([m0[0] - uz * 0.08, h0 + 0.06, m0[1] + ux * 0.08], [m1[0] - uz * 0.08, h1 + 0.06, m1[1] + ux * 0.08], [m1[0] + uz * 0.08, h1 + 0.06, m1[1] - ux * 0.08], [m0[0] + uz * 0.08, h0 + 0.06, m0[1] - ux * 0.08], 0xe8c43c, true); }
      }
      // pilas bajo el tablero (a los lados de la carretera) y estribos
      const dC = ((ce[0] - mA[0]) * ux + (ce[1] - mA[1]) * uz);
      for (const dd of [dC - 24, dC + 24, dC - 12, dC + 12]) for (const off of [-4.5, 0, 4.5]) { const px = mA[0] + ux * dd + uz * off, pz = mA[1] + uz * dd - ux * off; puen.caja(2.2, H - T, 2.2, px, 0, pz, 0xa9a79f, Math.atan2(-uz, ux)); }
      for (const dd of [dC - 24, dC + 24]) { const px = mA[0] + ux * dd, pz = mA[1] + uz * dd; puen.caja(3, 1.0, ANCHO - 1, px, H - T - 1.0, pz, 0x9b9a96, Math.atan2(-uz, ux)); }
      // reserva en el suelo: rampas y tablero
      for (const p of linea) marca(p[0], p[1], 14);
    }
  }

  // ---- casas y comercios generados sobre las calles reales
  let nCasas = 0; const MAX = 4200;
  const casa = (X, Zz, w, d, ry, comercial, lejos) => {
    if (comercial) {
      const h = R(4.6, 7.2), col = elige(PAL);
      edif.caja(w, h, d, X, 0, Zz, col, ry); edif.caja(w + 0.5, 0.5, d + 0.5, X, h, Zz, 0xd8d0c0, ry);
      if (!lejos) { const c = Math.cos(ry), s = Math.sin(ry); const fx = X - s * (d / 2 + 0.2) * 0, fz = Zz; edif.caja(w * 0.86, 1.1, 0.35, fx + (-s) * 0 + 0, h - 1.4, fz, elige(FACHADA), ry); void c; void s; }
      return h;
    }
    const pisos = rnd() < 0.22 ? 2 : 1, h = pisos * 3.1 + R(0, 0.5), col = elige(PAL);
    edif.caja(w, h, d, X, 0, Zz, col, ry);
    if (rnd() < 0.34 && !lejos) edif.dosAguas(w + 0.6, 1.7, d + 0.8, X, h, Zz, elige(TEJA), ry + Math.PI / 2 * 0);
    else {
      edif.caja(w + 0.4, 0.45, d + 0.4, X, h, Zz, 0xdcd4c6, ry);
      if (!lejos && rnd() < 0.55) { const c = Math.cos(ry), s = Math.sin(ry), u = R(-w / 4, w / 4), v = R(-d / 4, d / 4); tinaco(X + u * c + v * s, h + 0.45, Zz - u * s + v * c); }
    }
    return h;
  };
  const colocar = (X, Zz, w, d, ry, comercial, lejos) => {
    const r = Math.max(w, d) / 2;
    if (!libre(X, Zz, Math.min(r * 0.6, 5))) return false;
    casa(X, Zz, w, d, ry, comercial, lejos); marca(X, Zz, r * 0.7); nCasas++;
    if (!lejos && rnd() < 0.5) { const t = [X + R(-r, r), Zz + R(-r, r)]; if (libre(t[0], t[1], 0)) { arbol(t[0], t[1], R(0.8, 1.3)); } }
    return true;
  };
  // 1) a lo largo de las calles reales
  for (const c of GEO.calles) {
    if (!["residential", "tertiary", "unclassified", "living_street"].includes(c.k)) continue;   // no a lo largo de los accesos (service)
    for (let i = 0; i < c.p.length - 1 && nCasas < MAX; i++) {
      const a = c.p[i], b = c.p[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 6) continue;
      const tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L, nx = -tz, nz = tx, ry = Math.atan2(-tz, tx);
      for (const lado of [1, -1]) {
        let u = R(2, 6);
        while (u < L - 6 && nCasas < MAX) {
          const w = R(7.5, 13), d = R(8, 13), off = c.w / 2 + 2.6 + d / 2;
          const X = a[0] + tx * (u + w / 2) + nx * lado * off, Zz = a[1] + tz * (u + w / 2) + nz * lado * off;
          const de = distEje(X, Zz)[0];
          if (de > 24 && !cercaStub(X, Zz) && rnd() < 0.9) {
            const comercial = de < 150 && rnd() < 0.3, lejos = de > 330;
            colocar(X, Zz, w, d, ry, comercial, lejos);
          }
          u += w + R(0.8, 3.5);
        }
      }
    }
  }
  // 2) frente de la carretera: comercios y casas a ambos lados
  for (const sg of [1, -1]) {
    let s = SA + R(0, 20);
    while (s < SB && nCasas < MAX + 600) {
      const w = R(11, 26), d = R(11, 20), x = sg * (23.5 + d / 2), ps = P(x, s + w / 2);
      // evita las calles laterales
      let choca = false; for (const [a, b] of stubs) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (Math.hypot(m[0] - ps[0], m[1] - ps[1]) < 70 && cercaStubDist(ps, a, b) < 14 + w / 2) choca = true; }
      function cercaStubDist(p, a, b) { const dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L2)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dz); }
      if (!choca && rnd() < 0.82) { colocar(ps[0], ps[1], d, w, giro(s + w / 2), rnd() < 0.65, false); }
      s += w + R(2, 9);
    }
  }
  // 3) árboles: bordes de la carretera, camellón y patios sueltos
  for (let s = SA; s < SB; s += R(11, 16)) {
    if (s > 1205 && s < 1262) continue;
    let ok = true; for (const c of S) if (Math.abs(s - c) < 16) ok = false;
    if (!ok) continue;
    if (!hayBahia(0, s) && !hayBahia(1, s)) { const p = P(0, s); arbol(p[0], p[1], 0.75); }
    for (const sg of [1, -1]) if (rnd() < 0.8) { const p = P(sg * 14.8, s + R(-3, 3)); if (!cercaStub(p[0], p[1]) && !callesOc.has(ck(p[0], p[1]))) arbol(p[0], p[1], R(0.9, 1.2)); }
  }
  for (let k = 0; k < 900; k++) {
    const a = R(0, Math.PI * 2), r = R(30, 900), X = cz[0] + Math.cos(a) * r * 0.9, Zz = cz[1] + Math.sin(a) * r * 1.5;
    if (libre(X, Zz, 3) && distEje(X, Zz)[0] > 26) { arbol(X, Zz, R(0.8, 1.5)); marca(X, Zz, 3); }
  }
  // postes de alta tensión: la línea que cruza el valle
  // (OSM tiene miles de torres sueltas en la región; aquí solo un tramo ilustrativo lejos de la vista principal)

  // ---- puente peatonal actual (ubicación aproximada, por confirmar): se construye en el marco recto y se coloca sobre la curva
  const puente = new THREE.Group(); puente.name = "puente";
  {
    const pb = new Acumulador();
    const H = 6.2, ACERO = 0x6e7d8c, AMAR = 0xe3b63a;
    pb.caja(33, 0.35, 2.6, 0, H, Z(BRIDGE_S), ACERO);
    pb.caja(33, 1.1, 0.12, 0, H + 0.7, Z(BRIDGE_S) + 1.3, AMAR); pb.caja(33, 1.1, 0.12, 0, H + 0.7, Z(BRIDGE_S) - 1.3, AMAR);
    for (const x of [-11.2, 0, 11.2]) pb.caja(0.9, H, 0.9, x, H / 2, Z(BRIDGE_S), ACERO);
    for (const sg of [1, -1]) {
      const dz = 72, Lr = Math.hypot(dz, H), ang = -Math.atan2(H, dz), czr = Z(BRIDGE_S + 36);
      const g1 = new THREE.BoxGeometry(2.6, 0.3, Lr); g1.rotateX(ang); g1.translate(sg * 16, H / 2, czr); pb.geo(g1, ACERO);
      for (const d of [-1.3, 1.3]) { const g2 = new THREE.BoxGeometry(0.12, 1.1, Lr); g2.rotateX(ang); g2.translate(sg * 16 + d, H / 2 + 0.7, czr); pb.geo(g2, AMAR); }
      for (let k = 0; k <= 8; k++) pb.caja(0.5, H * (1 - k / 8) * 0.95, 0.5, sg * 16, H * (1 - k / 8) / 2 * 0.95, Z(BRIDGE_S + 72 * k / 8), ACERO);
      pb.caja(2.6, 0.3, 4, sg * 16, H, Z(BRIDGE_S), ACERO);
    }
    puente.add(pb.malla(matEstatico()));
  }
  const pivote = new THREE.Group(), interno = new THREE.Group();
  { const p = P(0, BRIDGE_S); pivote.position.set(p[0], 0, p[1]); pivote.rotation.y = giro(BRIDGE_S); interno.position.z = BRIDGE_S; interno.add(puente); pivote.add(interno); }
  raiz.add(pivote);

  // ---- letrero de bienvenida
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 128;
  const cx = cv.getContext("2d");
  cx.fillStyle = "#2b5d3a"; cx.fillRect(0, 0, 512, 128); cx.strokeStyle = "#f3efe2"; cx.lineWidth = 6; cx.strokeRect(8, 8, 496, 112);
  cx.fillStyle = "#f3efe2"; cx.font = "700 46px 'Barlow Semi Condensed', Arial Narrow, sans-serif"; cx.textAlign = "center";
  cx.fillText("TEQUISQUIAPAN", 256, 62); cx.font = "500 26px 'IBM Plex Sans', Arial, sans-serif"; cx.fillText("Bienvenidos", 256, 100);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  const letrero = new THREE.Mesh(new THREE.PlaneGeometry(16, 4), new THREE.MeshBasicMaterial({ map: tx }));
  { const p = P(24, 1020); letrero.position.set(p[0], 6.2, p[1]); letrero.rotation.y = giro(1020) - 0.5;
    const pat = new Lote(); for (const dz of [-7, 7]) { const q = P(24, 1020 + dz * 0.8); pat.caja(0.4, 6, 0.4, q[0], 0, q[1], 0x555555); } raiz.add(pat.malla(matEstatico())); }
  raiz.add(letrero);

  const mat = matEstatico();
  const dos = matEstatico(); dos.side = THREE.DoubleSide;
  raiz.add(suelo.malla(mat, false), via.malla(mat, false), tapa.malla(mat, false), marcas.malla(matMarca(), false, false), edif.malla(mat), verde.malla(mat), puen.malla(dos));
  raiz.userData.auditoria = AUD; raiz.userData.matPuente = dos;
  raiz.userData.stats = { casas: nCasas, tris: [suelo, via, marcas, edif, verde, puen].reduce((a, l) => a + l.tris, 0) };
  return raiz;
}

// cielo degradado y lomas lejanas
export function ambiente(escena, hora = "tarde") {
  const cv = document.createElement("canvas"); cv.width = 8; cv.height = 256;
  const cx = cv.getContext("2d");
  const g = cx.createLinearGradient(0, 0, 0, 256);
  if (hora === "dia") { g.addColorStop(0, "#5f98d4"); g.addColorStop(0.62, "#b9d8ee"); g.addColorStop(1, "#f1e8d4"); }
  else { g.addColorStop(0, "#2d3f75"); g.addColorStop(0.35, "#7b82b3"); g.addColorStop(0.6, "#e9a98a"); g.addColorStop(0.78, "#f6cf93"); g.addColorStop(1, "#f6d9a8"); }
  cx.fillStyle = g; cx.fillRect(0, 0, 8, 256);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  escena.background = tex;
  escena.fog = new THREE.FogExp2(hora === "dia" ? 0xcfdfe9 : 0xe3b99a, 0.00055);
  const hemi = new THREE.HemisphereLight(hora === "dia" ? 0xbfd9ff : 0xb4b9e6, 0x8a7a55, 0.95); escena.add(hemi);
  const sol = new THREE.DirectionalLight(hora === "dia" ? 0xfff2d8 : 0xffc98a, 2.1);
  sol.position.set(-260, 210, -380); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); const sc = sol.shadow.camera; sc.left = -170; sc.right = 170; sc.top = 170; sc.bottom = -170; sc.near = 10; sc.far = 900;
  sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.6;
  escena.add(sol, sol.target);
  // lomas
  const lomas = new Lote(), r = rng32(11), c0 = centro(560);
  for (let k = 0; k < 20; k++) {
    const a = (k / 20) * Math.PI * 2 + r() * 0.2, rad = 2300 + r() * 600, rr = 260 + r() * 220;
    lomas.esfera(rr, c0[0] + Math.cos(a) * rad, -20, c0[1] + Math.sin(a) * rad, [0x7f8fa9, 0x8a9aae, 0x76876a][k % 3], 0.36 + r() * 0.2);
  }
  const m = lomas.malla(new THREE.MeshLambertMaterial({ vertexColors: true, fog: true }), false); m.receiveShadow = false;
  escena.add(m);
  return sol;
}
