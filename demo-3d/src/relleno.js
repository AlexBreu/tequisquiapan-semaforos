// Tráfico de RELLENO: autos decorativos que van y vienen por las calles de OpenStreetMap y los accesos, para que la escena no se vea vacía.
// NO es la simulación: no tienen semáforos, no interactúan con la carretera y no cuentan en ninguna medida. Son los mismos en la referencia y en la propuesta.
import { GEO } from "./geo.js";
import { P } from "./marco.js";

const CLASES = new Set(["residential", "tertiary", "unclassified", "living_street", "service", "secondary"]);
const MARGEN = 14.5;                                 // los autos no pasan de aquí hacia la carretera: se «incorporan» y desaparecen antes de la banqueta
const rng = (a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(20261215);

let RUTAS = null;
export function rutasRelleno() {
  if (RUTAS) return RUTAS;
  const cl = GEO.cl.p;
  const dEje = (X, Z) => { let m = 1e18; for (let i = 0; i < cl.length; i += 1) { const d = (cl[i][0] - X) ** 2 + (cl[i][1] - Z) ** 2; if (d < m) m = d; } return Math.sqrt(m); };
  // las calles laterales de cada cruce YA tienen autos simulados (lateral.js / sim.js): el relleno no pasa por ahí para no encimarse
  const simuladas = [];
  for (const e of Object.values(GEO.lat || {})) for (const t of ["in", "out"]) if (e[t]) for (let i = 0; i < e[t].length - 1; i++) { const a = e[t][i], b = e[t][i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4)); for (let k = 0; k <= n; k++) simuladas.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); }
  // los accesos del lado este SIN semáforo también llevan autos simulados (GEO.acc, polilíneas [x lateral, s])
  for (const a of GEO.acc || []) for (const t of [a.ent, a.sal]) if (t) for (let i = 0; i < t.length - 1; i++) { const n = Math.max(1, Math.ceil(Math.hypot(t[i + 1][0] - t[i][0], t[i + 1][1] - t[i][1]) / 3)); for (let k = 0; k <= n; k++) simuladas.push(P(t[i][0] + (t[i + 1][0] - t[i][0]) * k / n, t[i][1] + (t[i + 1][1] - t[i][1]) * k / n)); }
  const enSimulada = (X, Z) => { for (const q of simuladas) if ((q[0] - X) ** 2 + (q[1] - Z) ** 2 < 49) return true; return false; };
  const tramos = [];
  for (const c of GEO.calles) {
    if (!CLASES.has(c.k)) continue;
    // muestras cada 3 m a lo largo de la calle
    const pts = [];
    for (let i = 0; i < c.p.length - 1; i++) {
      const a = c.p[i], b = c.p[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 3));
      for (let k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
    }
    pts.push(c.p[c.p.length - 1]);
    // tramos contiguos que quedan fuera de la zona de la carretera y a menos de 450 m de ella
    let run = [];
    const cierra = () => { if (run.length >= 10) tramos.push({ p: run, k: c.k, u: c.u }); run = []; };
    for (const p of pts) { const d = dEje(p[0], p[1]); if (d > MARGEN && d < 450 && !enSimulada(p[0], p[1])) run.push(p); else cierra(); }
    cierra();
  }
  RUTAS = [];
  for (const t of tramos) {
    const acum = [0]; for (let i = 1; i < t.p.length; i++) acum.push(acum[i - 1] + Math.hypot(t.p[i][0] - t.p[i - 1][0], t.p[i][1] - t.p[i - 1][1]));
    const L = acum[acum.length - 1]; if (L < 30) continue;
    const mid = t.p[Math.floor(t.p.length / 2)], dm = dEje(mid[0], mid[1]); if (dm > 320) continue;       // solo cerca de la carretera: ahí es donde se mira
    const n = Math.max(1, Math.min(3, Math.floor(L / (t.k === "service" ? 120 : 70))));
    for (let k = 0; k < n; k++) RUTAS.push({ p: t.p, acum, L, u: t.u, v: 3.5 + rng() * 4, fase: rng() * 2 * L, col: Math.floor(rng() * 8), lado: t.k === "service" ? 1.7 : 2.0 });
  }
  // máximo de autos de relleno
  RUTAS.sort(() => rng() - 0.5); RUTAS = RUTAS.slice(0, 170);
  return RUTAS;
}
// posición del auto r en el instante t: [X, Z, rumbo, escala]; ida y vuelta (o circuito si la calle es de un solo sentido); se encoge al llegar a los extremos
export function poseRelleno(r, t) {
  const L = r.L; let s = (r.fase + r.v * t) % (r.u ? L : 2 * L), dir = 1;
  if (!r.u && s > L) { s = 2 * L - s; dir = -1; }
  let i = 1; while (i < r.acum.length - 1 && r.acum[i] < s) i++;
  const a = r.p[i - 1], b = r.p[i], seg = Math.max(r.acum[i] - r.acum[i - 1], 1e-6), f = (s - r.acum[i - 1]) / seg;
  let dx = (b[0] - a[0]) / seg * dir, dz = (b[1] - a[1]) / seg * dir; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n;
  const X = a[0] + (b[0] - a[0]) * f + (-dz) * r.lado, Z = a[1] + (b[1] - a[1]) * f + dx * r.lado;
  const e = Math.min(s, L - s), esc = Math.max(0.001, Math.min(1, e / 5));
  return [X, Z, Math.atan2(-dx, -dz), esc];
}
