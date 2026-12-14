// Marco de la carretera: convierte (x lateral, s a lo largo) a coordenadas del mundo siguiendo la línea central real de OSM.
// La simulación trabaja en un marco recto (x este, z = -s); aquí se dobla para que siga la curva real del primer cruce.
import { GEO } from "./geo.js";

const { s0: CS0, ds: CDS, p: CP } = GEO.cl;
const N = CP.length;
const sMin = CS0, sMax = CS0 + CDS * (N - 1);

function idx(s) {
  const f = (Math.min(Math.max(s, sMin), sMax) - CS0) / CDS, i = Math.min(N - 2, Math.floor(f));
  return [i, f - i];
}
// punto de la línea central en la distancia s (la línea cubre de -300 a 1560 m; fuera se prolonga en línea recta)
export function centro(s) {
  if (s < sMin || s > sMax) {
    const e = s < sMin ? 0 : N - 1, q = CP[e], r = CP[s < sMin ? 1 : N - 2], L = Math.hypot(q[0] - r[0], q[1] - r[1]) || 1;
    const d = Math.abs(s - (s < sMin ? sMin : sMax));
    return [q[0] + (q[0] - r[0]) / L * d, q[1] + (q[1] - r[1]) / L * d];
  }
  const [i, t] = idx(s), a = CP[i], b = CP[i + 1];
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
// rumbo unitario en el sentido de s creciente (norte), en (X, Z)
export function rumbo(s) {
  const h = CDS * 1.5, a = centro(s - h), b = centro(s + h), dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1;
  return [dx / L, dz / L];
}
// normal a la derecha del sentido de marcha (este si se va al norte)
export function normal(s) { const [tx, tz] = rumbo(s); return [-tz, tx]; }
// ángulo de giro (rotation.y) de un objeto que mira en el sentido de s creciente
export function giro(s) { const [tx, tz] = rumbo(s); return Math.atan2(-tx, -tz); }
// (x lateral, s) -> [X, Z]
export function P(x, s) { const c = centro(s), n = normal(s); return [c[0] + x * n[0], c[1] + x * n[1]]; }
// del marco recto de la simulación (x, z = -s, rot) al mundo: [X, Z, rot]
export function aMundo(x, z, rot = 0) {
  const s = -z, p = P(x, s);
  return [p[0], p[1], rot + giro(s)];
}
// vector (x, y, z) del marco recto -> THREE-friendly [X, y, Z]
export function aMundo3(x, y, z) { const q = aMundo(x, z); return [q[0], y, q[1]]; }
// distancia mínima del punto del mundo a la línea central, y la s del punto más cercano
export function distEje(X, Z) {
  let m = 1e18, k0 = 0;
  for (let k = 0; k < N; k++) { const d = (CP[k][0] - X) ** 2 + (CP[k][1] - Z) ** 2; if (d < m) { m = d; k0 = k; } }
  return [Math.sqrt(m), CS0 + k0 * CDS];
}
export const S_MIN = sMin, S_MAX = sMax;
