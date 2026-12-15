// Calles laterales TORCIDAS solo en el dibujo. La simulación corre sus autos laterales en línea recta y perpendicular a la carretera (marco recto);
// aquí esa recta se dobla para seguir la calle real de OpenStreetMap (GEO.lat): una de entrada y una de salida en cada lado (las de un solo sentido, una sola).
// La posición en la línea de alto queda IGUAL que en el marco recto; solo cambia el rumbo y el trazo más allá de esa línea.
import { GEO } from "./geo.js";
import { aMundo } from "./marco.js";

export const STOP_X = 13.5;                         // = LAT_STOP_X de sim.js (se repite aquí para no depender de sim.js)
const cache = {};
function rama(c, lado, tipo) {
  const k = c + lado + tipo; if (k in cache) return cache[k];
  const e = GEO.lat && GEO.lat[c + lado], pts = e && e[tipo];
  if (!pts) return (cache[k] = null);
  const acum = [0]; for (let i = 1; i < pts.length; i++) acum.push(acum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return (cache[k] = { pts, acum, L: acum[acum.length - 1] });
}
export const hayRama = (c, lado, tipo) => !!rama(c, lado, tipo);
export const unSentido = (c, lado) => !!(GEO.lat && GEO.lat[c + lado] && GEO.lat[c + lado].uno);
export const largoEntrada = (c, lado) => { const r = rama(c, lado, "in"); return r ? r.L : 0; };
// punto y rumbo (unitario, alejándose de la carretera) a la distancia d desde la línea de alto; fuera de la polilínea se prolonga en línea recta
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
// posición en el mundo de un punto de la calle lateral: x = distancia lateral al eje en el marco recto (con signo: este +), z = su z en el marco recto,
// xa = x desde donde la calle se tuerce (la línea de alto, 13.5; o 16 donde termina la vuelta de la bahía). Devuelve [X, Z, rumbo de un auto que va hacia
// la carretera (tipo "in") o alejándose (tipo "out")] o null si no hay calle real de OSM en ese lado
export function ramaPos(c, lado, tipo, x, z, xa = STOP_X) {
  const r = rama(c, lado, tipo); if (!r) return null;
  const sg = lado === "E" ? 1 : -1, d0 = xa - STOP_X, d = Math.abs(x) - STOP_X;
  const base = aMundo(sg * xa, z, 0), ref = sobre(r, d0), cur = sobre(r, d);
  const X = base[0] + cur[0] - ref[0], Z = base[1] + cur[1] - ref[1];
  const rot = tipo === "in" ? Math.atan2(cur[2], cur[3]) : Math.atan2(-cur[2], -cur[3]);
  return [X, Z, rot];
}
// ¿está este auto en la parte torcida? Devuelve [X, Z, rumbo] o null. L = carril de la simulación, (x, z) = su pose en el marco recto
export function poseLateral(L, x, z) {
  if (L.tipo === "lat") {
    if (Math.abs(x) <= STOP_X + 0.01 || L.c > 4) return null;
    const lado = x > 0 ? "E" : "W", propio = (lado === "E") === (L.lado === "E");
    return ramaPos(L.c, lado, propio ? "in" : "out", x, z);
  }
  if (L.tipo === "izq" && L.c <= 4 && Math.abs(x) >= 16) {
    const lado = x > 0 ? "E" : "W";
    return ramaPos(L.c, lado, "out", x, z, 16);
  }
  return null;
}
// puntos del mundo de una cinta de calle lateral para dibujarla: del eje de la carretera hasta la línea de alto (recto) y de ahí por el trazo real
export function cintaLateral(c, lado, tipo, z, largo = 90, paso = 3) {
  const sg = lado === "E" ? 1 : -1, pts = [aMundo(sg * 9, z, 0).slice(0, 2), aMundo(sg * STOP_X, z, 0).slice(0, 2)];
  const r = rama(c, lado, tipo); if (!r) return null;
  // la cinta termina donde termina la calle de OSM (p. ej. el enlace de V. Carranza oriente acaba en la calle Lázaro Cárdenas, que ya se dibuja aparte): no se prolonga en línea recta
  const lim = Math.min(largo, r.L);
  for (let d = paso; d < lim; d += paso) { const q = ramaPos(c, lado, tipo, sg * (STOP_X + d), z); pts.push([q[0], q[1]]); }
  const f = ramaPos(c, lado, tipo, sg * (STOP_X + lim), z); pts.push([f[0], f[1]]);
  pts.termina = r.L <= largo;                       // la calle de OSM acaba aquí (empalma con otra): se deja dibujar la otra calle
  return pts;
}
