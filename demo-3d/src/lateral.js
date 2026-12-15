// Calles laterales TORCIDAS solo en el dibujo. La simulación corre sus autos laterales en línea recta y perpendicular a la carretera (marco recto);
// aquí esa recta se dobla para seguir la calle real de OpenStreetMap (GEO.lat): una de entrada y una de salida en cada lado (si la calle es de un solo
// sentido, solo la que existe; si es de doble sentido, una sola línea con un carril por sentido a ±1,75 m).
// La posición en la línea de alto queda IGUAL que en el marco recto; el desfase respecto al trazo de OSM se reparte en los primeros FUSION m,
// de modo que más allá la calle coincide exactamente con la de OSM (y puede empalmar con ella sin escalones).
import { GEO } from "./geo.js";
import { aMundo } from "./marco.js";

export const STOP_X = 13.5;                         // = LAT_STOP_X de sim.js (se repite aquí para no depender de sim.js)
export const FUSION = 35;                           // m en los que el trazo pasa de la posición simulada a la de OSM
export const LARGO_CINTA = 50;                      // m que se dibujan como calle lateral; de ahí en adelante la dibuja el render normal de OSM
const CARRIL = 1.75;                                // distancia del carril al eje en una calle de doble sentido
const cache = {};
// v = variante de llegada (índice en GEO.lat[..].inv): la calle de entrada puede ser un enlace corto que empalma con otra calle, y los autos vienen por una de sus ramas
function rama(c, lado, tipo, v) {
  const lista = GEO.lat && GEO.lat[c + lado] && GEO.lat[c + lado][tipo === "in" ? "inv" : "outv"];
  const var_ = v != null && lista ? Math.min(v, lista.length - 1) : null;
  const k = c + lado + tipo + (var_ == null ? "" : "#" + var_); if (k in cache) return cache[k];
  const e = GEO.lat && GEO.lat[c + lado], pts = e && (var_ == null ? e[tipo] : lista[var_]);
  if (!pts) return (cache[k] = null);
  const acum = [0]; for (let i = 1; i < pts.length; i++) acum.push(acum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  // la mezcla hacia OSM debe terminar dentro del enlace base (en las variantes la polilínea sigue por otra calle: ahí ya no hay desfase que repartir)
  let baseL = acum[acum.length - 1]; if (var_ != null) { const b = e[tipo]; baseL = 0; for (let i = 1; i < b.length; i++) baseL += Math.hypot(b[i][0] - b[i - 1][0], b[i][1] - b[i - 1][1]); }
  return (cache[k] = { pts, acum, L: acum[acum.length - 1], par: !e.uno, w: e.w || 6, k: e.k, F: Math.max(6, Math.min(FUSION, baseL)) });
}
export const hayRama = (c, lado, tipo) => !!rama(c, lado, tipo);
export const anchoRama = (c, lado, tipo) => { const r = rama(c, lado, tipo); return r ? r.w : 6; };
export const compartida = (c, lado) => { const r = rama(c, lado, "in") || rama(c, lado, "out"); return !!(r && r.par); };
export const unSentido = (c, lado) => !!(GEO.lat && GEO.lat[c + lado] && GEO.lat[c + lado].uno);
export const largoEntrada = (c, lado, v) => { const r = rama(c, lado, "in", v); return r ? r.L : 0; };
export const nVariantes = (c, lado, tipo = "in") => { const l = GEO.lat && GEO.lat[c + lado] && GEO.lat[c + lado][tipo === "in" ? "inv" : "outv"]; return l ? l.length : 0; };
// rama de salida de un auto: sale de un número aleatorio propio del auto (r2) o, en los de la bahía de izquierda, de su número de llegada; igual en la referencia y en la propuesta
const ramaSalida = (car, n) => { if (!car || !n) return null; const h = car.r2 != null ? car.r2 : car.seq != null ? (((car.seq * 2654435761) + (car.dir | 0) * 40503) >>> 0) / 4294967296 : 0; return Math.min(n - 1, Math.floor(h * n)); };
// punto y rumbo unitario (alejándose de la carretera) a la distancia d desde la línea de alto; fuera de la polilínea se prolonga en línea recta
function sobre(r, d) {
  const n = r.pts.length;
  if (d <= 0 || d >= r.L) {
    const i = d <= 0 ? 0 : n - 1, j = d <= 0 ? 1 : n - 2, p = r.pts[i], q = r.pts[j];
    let tx = (p[0] - q[0]) * (d <= 0 ? -1 : 1), tz = (p[1] - q[1]) * (d <= 0 ? -1 : 1); const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
    const dd = d <= 0 ? d : d - r.L; return [p[0] + tx * dd, p[1] + tz * dd, tx, tz];
  }
  let k = 1; while (k < n - 1 && r.acum[k] < d) k++;
  const a = r.pts[k - 1], b = r.pts[k], seg = Math.max(r.acum[k] - r.acum[k - 1], 1e-6), f = (d - r.acum[k - 1]) / seg;
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, (b[0] - a[0]) / seg, (b[1] - a[1]) / seg];
}
// línea del carril: en una calle compartida, la línea media desplazada a la derecha del sentido de marcha ("in": hacia la carretera; "out": alejándose)
function carril(r, tipo, d) {
  const q = sobre(r, d);
  // rumbo suavizado (±3 m): en un vértice con giro brusco el desplazamiento del carril y el rumbo del auto cambian de forma gradual, no de golpe
  const a = sobre(r, d - 3), b = sobre(r, d + 3); let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
  if (!r.par) return [q[0], q[1], tx, tz];
  const o = tipo === "in" ? CARRIL : -CARRIL;                                // normal a la derecha del sentido de marcha en (X, Z) con Z hacia el sur
  return [q[0] + tz * o, q[1] - tx * o, tx, tz];
}
// posición en el mundo de un punto de la calle lateral: x = distancia lateral al eje en el marco recto (este +), z = su z en el marco recto,
// xa = x desde donde la calle se tuerce (la línea de alto, 13.5; o 16 donde termina la vuelta de la bahía). Devuelve [X, Z, rumbo] o null si no hay
// calle real de OSM en ese lado/sentido
export function ramaPos(c, lado, tipo, x, z, xa = STOP_X, v) {
  const r = rama(c, lado, tipo, v); if (!r) return null;
  const sg = lado === "E" ? 1 : -1, d0 = xa - STOP_X, d = Math.abs(x) - STOP_X;
  const base = aMundo(sg * xa, z, 0), ref = carril(r, tipo, d0), cur = carril(r, tipo, d);
  const w = Math.max(0, 1 - Math.max(0, d - d0) / r.F);                      // 1 en la línea de alto, 0 a F m (≤ FUSION y dentro del enlace base): ahí coincide con OSM
  const X = cur[0] + (base[0] - ref[0]) * w, Z = cur[1] + (base[1] - ref[1]) * w;
  // rumbo: el de la calle de OSM, mezclado con el del marco recto (perpendicular a la carretera) con el mismo peso w, para que no cambie de golpe en la línea de alto
  const rOsm = tipo === "in" ? Math.atan2(cur[2], cur[3]) : Math.atan2(-cur[2], -cur[3]);
  const rRecto = aMundo(sg * Math.abs(x), z, (tipo === "in") === (sg > 0) ? Math.PI / 2 : -Math.PI / 2)[2];
  let dr = rRecto - rOsm; dr = Math.atan2(Math.sin(dr), Math.cos(dr));
  return [X, Z, rOsm + w * dr];
}
// ¿está este auto en la parte torcida? Devuelve [X, Z, rumbo] o null. L = carril de la simulación, (x, z) = su pose en el marco recto
export function poseLateral(L, x, z, car) {
  if (L.tipo === "lat") {
    if (Math.abs(x) <= STOP_X + 0.01 || L.c > 4) return null;
    const lado = x > 0 ? "E" : "W", propio = (lado === "E") === (L.lado === "E");
    return propio ? ramaPos(L.c, lado, "in", x, z, STOP_X, car && car.via) : ramaPos(L.c, lado, "out", x, z, STOP_X, ramaSalida(car, nVariantes(L.c, lado, "out")));
  }
  if (L.tipo === "izq" && L.c <= 4 && Math.abs(x) >= 16) {
    const lado = x > 0 ? "E" : "W";
    return ramaPos(L.c, lado, "out", x, z, 16, ramaSalida(car, nVariantes(L.c, lado, "out")));
  }
  return null;
}
// puntos del mundo de la cinta de una calle lateral: del eje (recto) hasta la línea de alto y de ahí por el trazo real, LARGO_CINTA m o hasta donde acaba la calle.
// `central`: la línea media de una calle compartida (sin desplazar al carril)
export function cintaLateral(c, lado, tipo, z, central = false, paso = 3) {
  const sg = lado === "E" ? 1 : -1, r = rama(c, lado, tipo); if (!r) return null;
  const pts = [aMundo(sg * 9, z, 0).slice(0, 2), aMundo(sg * STOP_X, z, 0).slice(0, 2)];
  const lim = Math.min(LARGO_CINTA, r.L);
  for (let d = paso; d < lim + 1e-6; d += paso) { const q = ramaPos(c, lado, tipo, sg * (STOP_X + d), z); pts.push([q[0], q[1]]); }
  if (r.L < LARGO_CINTA - 1e-6) { const f = ramaPos(c, lado, tipo, sg * (STOP_X + r.L), z); pts.push([f[0], f[1]]); }
  pts.termina = r.L <= LARGO_CINTA;                  // la calle de OSM acaba aquí (empalma con otra): se deja dibujar la otra calle
  pts.w = r.w; pts.k = r.k;
  return pts;
}
