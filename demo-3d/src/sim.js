// Motor de simulación (sin three.js): carretera de acceso norte de Tequisquiapan, 6 cruces.
//
// QUÉ ES: una maqueta didáctica. Los tiempos de los semáforos (ciclo, verdes, amarillos, todo-rojo,
// desfases) salen del estudio (src/plans.js). Todo lo demás (lazos, cámaras, comunicación entre
// controladores, botón peatonal, preempción, el puente) es ilustración de cómo funcionaría el equipo.
// No es una microsimulación calibrada ni sustituye una medición en campo.
import { PLANES } from "./plans.js";
import { hayRama, largoEntrada, nVariantes } from "./lateral.js";
import { GEO } from "./geo.js";

export const S = [0, 322, 439, 659, 883, 1233];            // distancia de cada cruce al cruce 1, m (OSM)
export const NOMBRES = ["Niños Héroes", "V. Carranza", "Juárez Pte.", "Lucio Blanco", "Á. Obregón", "Entronque QRO 200"];
export const DOM0 = -150, DOM1 = 1233 + 170;                 // tramo simulado (m)
export const C6 = [1233 - 11.5, 1233 + 11.5];                // entronque: par sur y par norte de cabezales
export const LAT_LEN = 100;                                  // largo de cada calle lateral dibujada (m)
export const LAT_STOP_X = 13.5;                              // línea de alto lateral, a esta distancia del eje (m)
export const LANE_X = [4.75, 8.25];                          // centro de carril: interior, exterior (hacia el este NB, oeste SB)
export const STOP_BACK = 9;                                  // línea de alto de la carretera antes del eje del cruce (m)
export const BRIDGE_S = S[1] - 12 - 72;                      // ubicación SUPUESTA del tablero (m desde el cruce 1): todo el puente queda del lado de San Juan del Río, sus rampas terminan 12 m antes de V. Carranza
export const WALK_MIN = 7;                                   // avance peatonal (NORMA, s)
export const G_MAIN_MIN = 15, G_LAT_MIN = 7, G_IZQ_MIN = 5;
const REF_OFF = { semana: [0, 19, 26, 55, 24, 28], finde: [0, 20, 28, 59, 25, 29], feria: [0, 20, 28, 59, 25, 29] };   // desfases de la referencia (ver calcOffsets); la feria usa los del fin de semana: mismo ciclo (85 s)
// Bahías de vuelta a la izquierda según OSM (turn:lanes = left|through|through). Índice = cruce 1..6.
// Cruce 1: solo el sentido sur (el norte, de San Juan hacia Tequisquiapan, tiene 2 carriles sin bahía).
export const BAHIAS = [[false, true, true, true, true, true], [true, false, true, true, false, false]];   // [NB, SB]
export const POCKET_LEN = 75;                                // largo de la bahía (OSM: cuñas de 67 a 95 m)
export const LEFT_X = 1.75;                                  // centro de la bahía respecto al eje (m)
export const P_IZQ_JOIN = 0.14;                              // fracción de los autos del carril interior que gira a la izquierda en un cruce con bahía
const LEFT_OUT = 60;                                         // tramo recto de salida por la calle lateral (m)
const centroBahia = (d, c) => (c === 5 ? C6[d] : S[c]);
// trayectoria de la vuelta (Bézier cuadrática) en (x, s): del alto, recto hasta la calle lateral y hacia afuera
function trayIzq(d, c) {
  const sc = centroBahia(d, c), sg = d === 0 ? 1 : -1;
  const s0 = d === 0 ? sc - STOP_BACK : sc + STOP_BACK, st = d === 0 ? sc + 1.75 : sc - 1.75;
  const P0 = [sg * LEFT_X, s0], P1 = [sg * LEFT_X, st], P2 = [-sg * 16, st];
  const pts = []; let L = 0;
  for (let k = 0; k <= 24; k++) {
    const t = k / 24, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), cc = t * t;
    const q = [a * P0[0] + b * P1[0] + cc * P2[0], a * P0[1] + b * P1[1] + cc * P2[1]];
    if (k) L += Math.hypot(q[0] - pts[k - 1][0], q[1] - pts[k - 1][1]);
    pts.push([q[0], q[1], L]);
  }
  return { P0, P2, pts, L, s0, st, sg };
}

// calles laterales que alimentan la carretera (lado, carriles, cruce)
export const LATERALES = [
  // mov = giros que se permiten desde esa calle, con su proporción (N = hacia el norte, S = hacia el sur); sin mov los autos siguen derecho y cruzan.
  // fr = fracción del flujo lateral del escenario que aporta esa calle.
  { c: 0, lado: "E", carriles: 1, fase: 0, sOff: 0, mov: [["N", 1]] },                          // entronque en T: Niños Héroes no sigue al poniente; todos giran a la derecha hacia el norte
  { c: 1, lado: "W", carriles: 1, fase: 0, sOff: 0, mov: [["N", 0.5], ["S", 0.5]] },           // V. Carranza poniente: UNA calle de doble sentido (por testimonio de Alex; OSM la trae como dos vías de un solo sentido), un carril de entrada; gira al norte (izquierda) o al sur (derecha). Proporción: SUPUESTO
  { c: 1, lado: "E", carriles: 1, fase: 0, sOff: 0, mov: [["N", 1]], fr: 0.5 },                // V. Carranza oriente: solo se incorpora hacia el norte (no hay giro hacia el sur). Flujo: SUPUESTO
  { c: 2, lado: "E", carriles: 1, fase: 0, sOff: 0 },
  { c: 3, lado: "E", carriles: 1, fase: 0, sOff: 0 },
  { c: 4, lado: "E", carriles: 1, fase: 0, sOff: 0 },
  { c: 5, lado: "W", carriles: 2, fase: 0, sOff: -11.5 },   // conector EB (par sur)
  { c: 5, lado: "E", carriles: 2, fase: 1, sOff: 11.5 },    // conector WB (par norte)
];

// trayectoria (x, s) de un giro desde la línea de alto de una calle lateral hasta un carril de la carretera: Bézier cuadrática y luego recto
//   m = "N" o "S" (sentido hacia el que se incorpora). Si el sentido queda del mismo lado de la calle es vuelta a la derecha y entra al carril exterior;
//   si queda del lado contrario es vuelta a la izquierda: cruza el sentido cercano y el camellón y entra al carril interior.
function rutaGiro(xs, s0, m) {
  const fin = m === "N" ? 1 : -1;                                              // N queda al este (+), S al oeste (−)
  const xe = (m === "N" ? 1 : -1) * (Math.sign(xs) === (m === "N" ? 1 : -1) ? LANE_X[1] : LANE_X[0]);
  const P0 = [xs, s0], P1 = [xe, s0], P2 = [xe, s0 + fin * Math.abs(xs - xe)], pts = []; let Lc = 0;
  for (let j = 0; j <= 20; j++) {
    const t = j / 20, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), cc = t * t;
    const q = [a * P0[0] + b * P1[0] + cc * P2[0], a * P0[1] + b * P1[1] + cc * P2[1]];
    if (j) Lc += Math.hypot(q[0] - pts[j - 1][0], q[1] - pts[j - 1][1]);
    pts.push([q[0], q[1], Lc]);
  }
  return { pts, L: Lc, fin };
}

// ---- ACCESOS del lado este sin semáforo (calles y accesos de servicio de OSM que desembocan en la calzada norte; GEO.acc, generado por preparar_osm.py).
// La calzada norte va separada por camellón: un auto del acceso solo puede incorporarse hacia el norte (derecha-adentro, al carril exterior) y uno que sale
// de la carretera gira a la derecha (derecha-afuera). Cada auto de un acceso espera un hueco en el carril exterior (aceptación de hueco).
// SUPUESTOS (no hay aforo): los volúmenes por acceso y que cada acceso con salida recibe tantos autos como los que entran (flujo neto casi igual).
export const Q_ACC = { service: 20, residential: 40, unclassified: 40, tertiary: 60, living_street: 20 };   // veh/h de entrada entre semana, por acceso
const XL = 8.25, XSTOP = 13.5;                     // carril exterior hacia el norte (= LANE_X[1]) y línea de alto
function bez(P0, P1, P2, n = 16) {
  const pts = []; let L = 0;
  for (let j = 0; j <= n; j++) {
    const t = j / n, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t, q = [a * P0[0] + b * P1[0] + c * P2[0], a * P0[1] + b * P1[1] + c * P2[1]];
    if (j) L += Math.hypot(q[0] - pts[j - 1][0], q[1] - pts[j - 1][1]);
    pts.push([q[0], q[1], L]);
  }
  return pts;
}
function acumula(pts) { let L = 0; return pts.map((q, i) => { if (i) L += Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]); return [q[0], q[1], L]; }); }
function dedup(pts) { const o = [pts[0]]; for (const q of pts.slice(1)) if (Math.hypot(q[0] - o[o.length - 1][0], q[1] - o[o.length - 1][1]) > 0.05) o.push(q); return o; }
// suaviza las esquinas de la polilínea (corte de esquinas de Chaikin; conserva el primer y el último punto): un auto no da una esquina de 80° en seco
function chaikin(pts, it = 3) {
  for (let k = 0; k < it && pts.length > 2; k++) {
    const o = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; o.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]], [0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]); }
    o.push(pts[pts.length - 1]); pts = o;
  }
  return pts;
}
export const ACCESOS = (GEO.acc || []).filter(a => a.s > DOM0 + 25 && a.s < DOM1 - 25).map((a, id) => {
  const r = { id, s: a.s, k: a.k, w: a.w, q: Q_ACC[a.k] ?? 20 };
  const unit = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
  // solo hay entrada/salida si la calle llega a la carretera con un ángulo que un auto puede tomar con un giro a la derecha de a lo más ~130° (una calle casi paralela y en sentido contrario exigiría una vuelta en U)
  // (si entrada y salida son la misma calle de doble sentido, preparar_osm.py ya desplazó cada sentido a su derecha, en el mundo)
  const calleEnt = a.ent && a.ent.length >= 2 ? chaikin(dedup(a.ent.slice().reverse())) : null, calleSal = a.sal && a.sal.length >= 2 ? chaikin(dedup(a.sal)) : null;
  const tgE = calleEnt && calleEnt.length >= 2 ? unit(calleEnt[calleEnt.length - 2], calleEnt[calleEnt.length - 1]) : null, tgS = calleSal && calleSal.length >= 2 ? unit(calleSal[0], calleSal[1]) : null;
  if (tgE && tgE[0] < -0.25 && tgE[1] >= -0.64) {
    // de la calle hacia la carretera: la polilínea de OSM invertida (llega a la línea de alto) + giro a la derecha hacia el norte
    const calle = calleEnt, P0 = calle[calle.length - 1], tg = tgE;
    let P1 = [XL, P0[1]];
    { const k = (XL - P0[0]) / tg[0]; P1 = [XL, P0[1] + tg[1] * k]; }
    const P2 = [XL, P1[1] + Math.max(6, Math.hypot(P1[0] - P0[0], P1[1] - P0[1]))];
    const g = bez(P0, P1, P2), todo = acumula(dedup([...calle, ...g.map(q => [q[0], q[1]])]));
    r.ent = { path: todo, len: todo[todo.length - 1][2], stopU: acumula(calle)[calle.length - 1][2], sMerge: P2[1], sStop: P0[1] };
  }
  if (tgS && tgS[0] > 0.25 && tgS[1] >= -0.64) {
    // de la carretera hacia la calle: se sale del carril exterior con un giro a la derecha y se sigue por la polilínea de OSM
    const calle = calleSal, P2 = calle[0], tg = tgS;
    let P1 = [XL, P2[1] - 6];
    { const k = (XL - P2[0]) / tg[0]; P1 = [XL, P2[1] + tg[1] * k]; }
    const P0 = [XL, P1[1] - Math.max(6, Math.hypot(P2[0] - P1[0], P2[1] - P1[1]))];
    const g = bez(P0, P1, P2), todo = acumula(dedup([...g.map(q => [q[0], q[1]]), ...calle]));
    r.sal = { path: todo, len: todo[todo.length - 1][2], sInicio: P0[1] };
  }
  return r;
}).filter(r => r.ent || r.sal);
ACCESOS.forEach((r, i) => { r.id = i; });

export function rng32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- semáforo (controlador de un cruce)
class Ctrl {
  constructor(sim, i) {
    this.sim = sim; this.i = i;
    this.nLat = i === 5 ? 2 : 1;
    this.estado = "MG"; this.tIn = 0; this.lat = 0; this.forceOff = 0;
    this.pedCall = false; this.pedAct = false;       // llamada y servicio peatonal vigente
    this.pedDisplay = "DW";                          // DW (alto), W (avance), F (intermitente)
    this.preempt = null;                             // { dir, desde, vence }
    this.latCall = [false, false]; this.vacio = [0, 0];
    this.servir = [false, false];                    // fases laterales que se atenderán en este ciclo
    this.salto = 0;                                  // ciclos de lateral saltados (para la pantalla)
    this.latLanes = [sim.latLane(i, 0), sim.latLane(i, 1)];
    this.izqCall = false; this.vacioIzq = 0;         // hay autos esperando la flecha izquierda
    this.izqCallD = [false, false]; this.vacioIzqD = [0, 0];   // lo mismo por sentido (0 norte, 1 sur)
    this.aSolo = -1;                                 // sentido que tiene la flecha él solo (con su verde de paso); -1 = flecha de los dos sentidos
    this.hist = [];
  }
  // segundos que faltan para el verde de la carretera (para saber si a un peatón le alcanza)
  tHastaVerde() {
    const p = this.plan, e = this.estado;
    if (e === "MG") return 0;
    if (e[0] === "A") return 1e3;                    // flecha izquierda: nadie cruza
    if (e === "MY") return p.y1 + p.ar1 + 1e3;
    if (e === "MR") return 1e3;
    if (e === "LG") return this.glFase() - this.tIn + p.y2 + p.ar2;
    if (e === "LY") return p.y2 - this.tIn + p.ar2;
    return p.ar2 - this.tIn;
  }
  get plan() { return this.sim.plan.cr[this.i]; }
  get tieneBahia() { return BAHIAS[0][this.i] || BAHIAS[1][this.i]; }
  get C() { return this.sim.plan.C; }
  get off() { return this.sim.offsets[this.i]; }
  glFase() { return this.plan.Gl / this.nLat; }
  // próximo instante de fin de verde de la carretera (ancla de coordinación) que deje al menos `min` de verde
  proximoForceOff(t, min) {
    const C = this.C, Gm = this.plan.Gm, off = this.off;
    let k = Math.ceil((t + min - Gm - off) / C);
    return off + k * C + Gm;
  }
  inicializar(t) {
    const C = this.C, p = this.plan, nL = this.nLat, gl = this.glFase();
    const seq = [["MG", p.Gm], ["MY", p.y1], ["MR", p.ar1]];
    for (let k = 0; k < nL; k++) seq.push(["LG", gl, k], ["LY", p.y2, k], ["LR", p.ar2, k]);
    if (this.tieneBahia && p.Gi > 0) seq.push(["AG", p.Gi], ["AY", p.y1], ["AR", p.ar1]);
    let tau = (((t - this.off) % C) + C) % C, acc = 0;
    for (const [e, d, k] of seq) {
      if (tau < acc + d) {
        this.estado = e; this.tIn = tau - acc; this.lat = k || 0;
        break;
      }
      acc += d;
    }
    this.hist.push([t - this.tIn, this.estado === "MG" ? 1 : this.estado === "AG" ? 2 : 0]);
    this.forceOff = this.estado === "MG" ? t - this.tIn + p.Gm : this.proximoForceOff(t, 0) ;
    this.servir = [true, true];
    if (this.estado === "LG") this.pedAct = this.sim.opts.peaton;
  }
  // después de la fase lateral (o de la carretera si no hay lateral): flecha izquierda si hace falta, y si no, verde de la carretera
  tras() {
    const o = this.sim.opts;
    if (!this.preempt && this.tieneBahia && this.plan.Gi > 0 && (!o.deteccion || this.izqCall)) {
      // si solo un sentido pide flecha, ese sentido la recibe junto con su verde de paso (inicio anticipado) y el otro espera su turno
      this.aSolo = (o.deteccion && o.anticipado && this.izqCallD[0] !== this.izqCallD[1]) ? (this.izqCallD[0] ? 0 : 1) : -1;
      this.irA("AG");
    } else this.irA("MG");
  }
  // semáforos que ve cada aproximación: "G","Y","R"
  cabezal(tipo, k) {
    const e = this.estado;
    if (tipo === "M") {   // k = sentido (0 norte, 1 sur)
      if (e === "MG") return "G"; if (e === "MY") return "Y";
      if (this.aSolo === k && (e === "AG" || e === "AY" || e === "AR")) return "G";   // el paso del sentido que tiene la flecha sigue en verde
      return "R";
    }
    if (tipo === "A") {   // k = sentido de la bahía
      if (this.aSolo >= 0 && this.aSolo !== k) return "R";
      return e === "AG" ? "G" : e === "AY" ? "Y" : "R";
    }
    return e === "LG" && this.lat === k ? "G" : e === "LY" && this.lat === k ? "Y" : "R";
  }
  llamarPeaton() {
    if (!this.sim.opts.peaton || this.i === 5) return false;
    if (!this.pedCall) { this.pedCall = true; this.sim.msg(this.i, this.i, "ped", "botón peatonal"); }
    return true;
  }
  solicitarPreempt(dir, t) {
    if (this.preempt) { this.preempt.vence = t + 6; return; }
    this.preempt = { dir, desde: t, vence: t + 6, ya: false };
    this.sim.msg(this.i, this.i, "preempt", "ambulancia " + (dir > 0 ? "↑" : "↓"));
  }
  paso(t, dt) {
    const sim = this.sim, o = sim.opts, p = this.plan;
    this.tIn += dt;
    // ---- detección lateral (cámara en el poste): hay vehículo esperando o llegando
    for (let k = 0; k < this.nLat; k++) {
      const ln = this.latLanes[k];
      let hay = false;
      for (const l of ln) for (const c of l.cars) if (c.u > l.stopU - 40 && c.u < l.stopU + 3) { hay = true; break; }
      this.latCall[k] = hay;
      this.vacio[k] = hay ? 0 : this.vacio[k] + dt;
    }
    // ---- detección de la bahía de izquierda (cámara/lazo): hay un auto esperando o llegando
    {
      let hay = false;
      for (const d of [0, 1]) { const L = sim.izqLane[d][this.i]; if (L) for (const c of L.cars) if (c.u > L.stopU - 40 && c.u < L.stopU + 3) { hay = true; break; } }
      this.izqCall = hay; this.vacioIzq = hay ? 0 : this.vacioIzq + dt;
      for (const d of [0, 1]) {
        const L = sim.izqLane[d][this.i]; let h = false;
        if (L) for (const c of L.cars) if (c.u > L.stopU - 40 && c.u < L.stopU + 3) { h = true; break; }
        this.izqCallD[d] = h; this.vacioIzqD[d] = h ? 0 : this.vacioIzqD[d] + dt;
      }
    }
    // ---- preempción
    if (this.preempt) {
      const pr = this.preempt;
      if (t > pr.vence) { this.preempt = null; this.recuperar(t); }
      else if (!o.preempcion) this.preempt = null;
    }
    const pr = this.preempt;
    switch (this.estado) {
      case "MG":
        if (pr) { this.forceOff = Math.max(this.forceOff, t + 4); break; }     // retiene el verde de la carretera
        if (t >= this.forceOff && this.tIn >= G_MAIN_MIN) {
          const hayLat = o.deteccion ? (this.latCall[0] || this.latCall[1] || this.pedCall || (this.tieneBahia && this.plan.Gi > 0 && this.izqCall)) : true;   // una flecha con autos esperando también cierra el verde de la carretera
          if (!hayLat) { this.forceOff = this.proximoForceOff(t + 1, 1); this.salto++; break; }
          this.servir = o.deteccion ? [this.latCall[0] || (this.nLat === 1 && this.pedCall), this.latCall[1]] : [true, true];
          this.irA("MY");
        }
        break;
      case "MY": if (this.tIn >= p.y1) this.irA("MR"); break;
      case "MR":
        if (this.tIn >= p.ar1) {
          if (pr) { this.irA("MG"); break; }
          let k = this.servir[0] ? 0 : (this.nLat > 1 && this.servir[1] ? 1 : -1);
          if (k < 0) this.tras(); else { this.lat = k; this.irA("LG"); }
        }
        break;
      case "LG": {
        const gl = this.glFase();
        const pedNec = this.pedAct ? Math.min(p.gped, gl) : 0;
        this.pedDisplay = !this.pedAct ? "DW" : this.tIn < WALK_MIN ? "W" : this.tIn < pedNec ? "F" : "DW";
        let fin = this.tIn >= gl;
        if (o.deteccion && !fin) {
          const minG = Math.max(G_LAT_MIN, pedNec);
          fin = this.tIn >= minG && this.vacio[this.lat] >= 2.5;
        }
        if (pr && this.tIn >= 3) fin = true;
        if (fin) this.irA("LY");
        break;
      }
      case "LY": if (this.tIn >= p.y2) this.irA("LR"); break;
      case "LR":
        if (this.tIn >= p.ar2) {
          const k = this.lat + 1;
          if (!pr && k < this.nLat && this.servir[k]) { this.lat = k; this.irA("LG"); }
          else this.tras();
        }
        break;
      case "AG": {
        let fin = this.tIn >= p.Gi;
        if (o.deteccion && !fin) fin = this.tIn >= G_IZQ_MIN && (this.aSolo >= 0 ? this.vacioIzqD[this.aSolo] : this.vacioIzq) >= 2.0;
        if (pr && this.tIn >= 2) fin = true;
        if (fin) this.irA("AY");
        break;
      }
      case "AY": if (this.tIn >= p.y1) this.irA("AR"); break;
      case "AR": if (this.tIn >= p.ar1) this.irA("MG"); break;
    }
    if (this.estado !== "LG") this.pedDisplay = "DW";
  }
  irA(e) {
    const o = this.sim.opts;
    this.estado = e; this.tIn = 0;
    this.hist.push([this.sim.t, e === "MG" ? 1 : e === "AG" ? 2 : 0]);
    if (this.hist.length > 500) this.hist.shift();
    if (e === "LG") {
      // la fase peatonal corre dentro del verde lateral: con botón, o siempre si el plan es fijo (recall)
      this.pedAct = !!(o.peaton && this.i !== 5 && (this.pedCall || !o.deteccion));
      if (this.pedAct) { this.pedCall = false; }
    }
    if (e === "MG") {
      this.aSolo = -1;
      this.forceOff = this.proximoForceOff(this.sim.t, G_MAIN_MIN);
      this.servir = [true, true];
    }
  }
  recuperar(t) {
    // al terminar la preempción: vuelve a la coordinación en el siguiente ancla
    if (this.estado === "MG") this.forceOff = this.proximoForceOff(t, G_MAIN_MIN);
    this.sim.msg(this.i, this.i, "sync", "recupera coordinación");
  }
}

// ---------------------------------------------------------------- simulación
export class Sim {
  constructor(opciones = {}) {
    this.opts = Object.assign({
      escenario: "semana", coordinar: true, deteccion: true, preempcion: true, peaton: true, puente: false, anticipado: true,
      semilla: 20261214, auto: false,
    }, opciones);
    this.t = 0;
    this.plan = PLANES[this.opts.escenario];
    this.planKey = this.opts.escenario;
    this.msgs = []; this.bitacora = [];
    this.rngA = [rng32(this.opts.semilla), rng32(this.opts.semilla + 1)];     // llegadas NB, SB
    this.seqDir = [0, 0]; this.trayObj = null; this.tray = null;              // modo «tu trayecto»: el auto número N de un sentido se sigue de punta a punta
    this.rngV = rng32(this.opts.semilla + 7);
    this.rngL = LATERALES.map((_, i) => rng32(this.opts.semilla + 100 + i));
    this.rngP = rng32(this.opts.semilla + 500);
    this.offsets = this.calcOffsets(this.planKey);
    this.lanes = []; this.armarCarriles();
    this.ctrls = []; for (let i = 0; i < 6; i++) this.ctrls.push(new Ctrl(this, i));
    for (const c of this.ctrls) c.inicializar(0);
    this.nextArr = [[0, 0], [0, 0]];
    this.pend = [[], []];
    this.latNext = LATERALES.map(() => 0);
    this.latSeq = LATERALES.map(() => 0); this.latPend = LATERALES.map(() => []);      // llegadas laterales: número de llegada y cola de las que no caben todavía
    this.rngAcc = ACCESOS.map((_, i) => rng32(this.opts.semilla + 700 + i)); this.accSeq = ACCESOS.map(() => 0); this.accPend = ACCESOS.map(() => []);
    this.accNext = ACCESOS.map((a, i) => a.ent ? this.expoAcc(i) : Infinity);
    for (let d = 0; d < 2; d++) this.nextArr[d] = this.expo(d, this.qDir(d));
    this.latNext = LATERALES.map((l, i) => this.expo(i + 2, this.qLat(i)));
    this.ambs = []; this.peds = []; this.pedNext = [0, 0, 0, 0, 0, 0];
    this.pedNext = this.pedNext.map((_, i) => this.expoPed(i));
    this.id = 1;
    // métricas
    this.M = { n: 0, demora: [], paradas: [], sinParar: [], porDir: [[], []], amb: [], pedEsperas: [], pedTPuente: [], pedTNivel: [], pedExpuestos: 0, pedPuente: 0, pedNivel: 0, pedRefugio: 0, salidas: 0, latDemora: [], izq: 0 };
    this.conteo = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]];
    this.ventana = [];       // llegadas NB al cruce 1 (detección de plan)
    this.planDesde = 0; this.cicloN = -1;
    this.trazas = [];      // trayectorias muestreadas (t, s) para el diagrama espacio-tiempo
    this.nTraza = 0;
  }
  // al activar/desactivar la coordinación en marcha: recalcula desfases y reancla los controladores
  reaplicar() {
    this.offsets = this.calcOffsets(this.planKey);
    for (const c of this.ctrls) if (c.estado === "MG") c.forceOff = c.proximoForceOff(this.t, G_MAIN_MIN);
  }
  // desfases: coordinados (los del estudio) o, en la referencia sin coordinar, un sorteo al azar REPRESENTATIVO.
  // Un solo sorteo cualquiera puede salir muy bueno o muy malo en un sentido (el sorteo que se usaba antes daba +50 % de demora
  // hacia el norte, a más de 2 desviaciones del promedio). Se tomó el sorteo más cercano al promedio de 24 sorteos en AMBOS
  // sentidos (cifras medidas ANTES de simular las calles laterales y los accesos del este; las demoras actuales están en el README).
  calcOffsets(key) {
    const pl = PLANES[key];
    if (this.opts.coordinar) return pl.off.slice();
    return (REF_OFF[key] || REF_OFF.finde).slice();
  }
  msg(de, a, tipo, texto) {
    this.msgs.push({ de, a, tipo, texto, t: this.t });
    if (tipo !== "sync" || texto) {
      this.bitacora.unshift({ t: this.t, de, a, tipo, texto });
      if (this.bitacora.length > 12) this.bitacora.pop();
    }
  }
  expo(stream, q) {
    const r = stream < 2 ? this.rngA[stream] : this.rngL[stream - 2];
    return this.t - Math.log(1 - r()) / Math.max(q / 3600, 1e-6);
  }
  qAcc(i) { return ACCESOS[i].q * (this.esc.qLat / 250); }      // SUPUESTO: crece con el escenario igual que las calles laterales
  expoAcc(i) { return this.t - Math.log(1 - this.rngAcc[i]()) / Math.max(this.qAcc(i) / 3600, 1e-6); }
  expoPed(i) {
    const lam = this.lamPed(i) / 3600;
    return this.t - Math.log(1 - this.rngP()) / Math.max(lam, 1e-6);
  }
  lamPed(i) {
    if (i === 5) return 0;
    const e = this.opts.escenario;
    const base = e === "feria" ? 55 : e === "finde" ? 38 : 20;     // SUPUESTO: no hay aforo peatonal
    return i === 1 ? base * 2.2 : base;
  }
  get esc() { return PLANES[this.opts.escenario]; }
  qDir(d) { return d === 0 ? this.esc.qNB : this.esc.qSB; }
  qLat(i) { const l = LATERALES[i]; return (l.c === 5 ? this.esc.qLat6 : this.esc.qLat) * (l.fr ?? 1); }
  // dónde aparecen los autos de una calle lateral: a lo más 90 m de la línea de alto, o el largo de la calle real si es más corta
  iniLateral(l, via) { const u0 = LAT_LEN - LAT_STOP_X; return hayRama(l.c, l.lado, "in") ? u0 - Math.min(u0, Math.max(25, largoEntrada(l.c, l.lado, via))) : 0; }
  // mitad y mitad entre las ramas de llegada (SUPUESTO: no hay aforo de cuántos vienen de cada lado)
  pickVia(l, r) { const n = nVariantes(l.c, l.lado); return n ? Math.min(n - 1, Math.floor(r * n)) : null; }
  pickMov(l, r) { if (!l.mov) return null; let a = 0; for (const [m, p] of l.mov) { a += p; if (r < a) return m; } return l.mov[l.mov.length - 1][0]; }
  armarCarriles() {
    // carriles principales: dir 0 = norte (NB), 1 = sur (SB); lane 0 = interior, 1 = exterior
    this.main = [[], []];
    for (let d = 0; d < 2; d++) for (let k = 0; k < 2; k++) {
      const len = DOM1 - DOM0;
      const L = { tipo: "main", dir: d, k, len, cars: [], stops: [], pedU: null };
      for (let i = 0; i < 6; i++) {
        const sl = i === 5 ? C6 : [S[i]];
        for (const sc of sl) {
          const s = d === 0 ? sc - STOP_BACK : sc + STOP_BACK;
          L.stops.push({ u: d === 0 ? s - DOM0 : DOM1 - s, c: i, cab: "M" + d, s });
        }
      }
      L.stops.sort((a, b) => a.u - b.u);
      L.bays = [];
      this.main[d].push(L); this.lanes.push(L);
    }
    // bahías de vuelta a la izquierda (u = 0 al inicio de la bahía)
    this.izqLane = [[null, null, null, null, null, null], [null, null, null, null, null, null]];
    for (let d = 0; d < 2; d++) for (let i = 0; i < 6; i++) {
      if (!BAHIAS[d][i]) continue;
      const tr = trayIzq(d, i), sc = centroBahia(d, i);
      const sStop = d === 0 ? sc - STOP_BACK : sc + STOP_BACK;
      const L = { tipo: "izq", dir: d, c: i, k: 0, tr, cars: [], stopU: POCKET_LEN, len: POCKET_LEN + tr.L + LEFT_OUT,
                  stops: [{ u: POCKET_LEN, c: i, cab: "A" + d, s: sStop }] };
      this.izqLane[d][i] = L; this.lanes.push(L);
      const uStart = d === 0 ? (sStop - POCKET_LEN) - DOM0 : DOM1 - (sStop + POCKET_LEN);   // dónde empieza la bahía en el carril interior
      this.main[d][0].bays.push({ c: i, uStart, lane: L });
    }
    // accesos del lado este sin semáforo: un carril de entrada (con giro e incorporación al carril exterior norte) y uno de salida
    this.acc = ACCESOS.map(a => {
      const o = { a, ent: null, sal: null };
      if (a.ent) { o.ent = { tipo: "acc", modo: "ent", acc: a.id, k: 0, path: a.ent.path, len: a.ent.len, cars: [], stops: [], stopU: a.ent.stopU, uM: a.ent.sMerge - DOM0 }; this.lanes.push(o.ent); }
      if (a.sal) { o.sal = { tipo: "acc", modo: "sal", acc: a.id, k: 0, path: a.sal.path, len: a.sal.len, cars: [], stops: [], uEx: a.sal.sInicio - DOM0 }; this.lanes.push(o.sal); }
      return o;
    });
    // laterales
    this.lat = LATERALES.map((l, idx) => {
      const ls = [];
      for (let k = 0; k < l.carriles; k++) {
        const L = { tipo: "lat", idx, c: l.c, lado: l.lado, k, len: 2 * LAT_LEN, cars: [], stopU: LAT_LEN - LAT_STOP_X,
                    stops: [{ u: LAT_LEN - LAT_STOP_X, c: l.c, cab: "L" + l.fase }] };
        if (l.mov) {
          const sgn = l.lado === "E" ? 1 : -1, s0 = S[l.c] + l.sOff + sgn * (1.75 + 3.5 * k);
          L.movs = {}; let Lmax = 0;
          for (const [m] of l.mov) { L.movs[m] = rutaGiro(sgn * LAT_STOP_X, s0, m); Lmax = Math.max(Lmax, L.movs[m].L); }
          L.len = (LAT_LEN - LAT_STOP_X) + Lmax + 45;
        }
        ls.push(L); this.lanes.push(L);
      }
      return ls;
    });
  }
  latLane(i, fase) {
    const out = [];
    LATERALES.forEach((l, idx) => { if (l.c === i && l.fase === fase) out.push(...this.lat[idx]); });
    return out;
  }
  // --- pose en el mundo (x este, z sur): devuelve [x, z, ángulo]
  pose(L, u, car) {
    if (L.tipo === "main") {
      const s = L.dir === 0 ? DOM0 + u : DOM1 - u;
      const x = (L.dir === 0 ? 1 : -1) * LANE_X[L.k];
      return [x, -s, L.dir === 0 ? 0 : Math.PI];
    }
    if (L.tipo === "acc") {
      const pts = L.path;
      if (u <= 0) { const q = pts[0], r = pts[1]; return [q[0], -q[1], Math.atan2(-(r[0] - q[0]), r[1] - q[1])]; }
      if (u >= L.len) { const q = pts[pts.length - 1], r = pts[pts.length - 2]; return [q[0], -q[1], Math.atan2(-(q[0] - r[0]), q[1] - r[1])]; }
      let k = 1; while (k < pts.length - 1 && pts[k][2] < u) k++;
      const p0 = pts[k - 1], p1 = pts[k], f = (u - p0[2]) / Math.max(p1[2] - p0[2], 1e-6);
      return [p0[0] + f * (p1[0] - p0[0]), -(p0[1] + f * (p1[1] - p0[1])), Math.atan2(-(p1[0] - p0[0]), p1[1] - p0[1])];
    }
    if (L.tipo === "izq") {
      const tr = L.tr, sg = tr.sg;
      if (u <= POCKET_LEN) return [sg * LEFT_X, -(tr.s0 - sg * (POCKET_LEN - u)), L.dir === 0 ? 0 : Math.PI];
      const a = u - POCKET_LEN;
      if (a <= tr.L) {
        let k = 1; while (k < tr.pts.length - 1 && tr.pts[k][2] < a) k++;
        const p0 = tr.pts[k - 1], p1 = tr.pts[k], f = (a - p0[2]) / Math.max(p1[2] - p0[2], 1e-6);
        const x = p0[0] + f * (p1[0] - p0[0]), s = p0[1] + f * (p1[1] - p0[1]);
        return [x, -s, Math.atan2(-(p1[0] - p0[0]), p1[1] - p0[1])];
      }
      // tramo recto hacia afuera por la calle lateral
      return [tr.P2[0] - sg * (a - tr.L), -tr.st, sg > 0 ? Math.PI / 2 : -Math.PI / 2];
    }
    if (L.movs) {
      const l0 = LATERALES[L.idx], sgn = l0.lado === "E" ? 1 : -1, g = L.movs[(car && car.mov) || Object.keys(L.movs)[0]];
      const u0 = LAT_LEN - LAT_STOP_X, s0 = S[L.c] + l0.sOff + sgn * (1.75 + 3.5 * L.k);
      if (u <= u0) return [sgn * (LAT_LEN - u), -s0, sgn > 0 ? Math.PI / 2 : -Math.PI / 2];
      const a = u - u0;
      if (a <= g.L) {
        let k = 1; while (k < g.pts.length - 1 && g.pts[k][2] < a) k++;
        const p0 = g.pts[k - 1], p1 = g.pts[k], f = (a - p0[2]) / Math.max(p1[2] - p0[2], 1e-6);
        return [p0[0] + f * (p1[0] - p0[0]), -(p0[1] + f * (p1[1] - p0[1])), Math.atan2(-(p1[0] - p0[0]), p1[1] - p0[1])];
      }
      const e = g.pts[g.pts.length - 1];
      return [e[0], -(e[1] + g.fin * (a - g.L)), g.fin > 0 ? 0 : Math.PI];
    }
    const l = LATERALES[L.idx];
    const s = S[l.c] + l.sOff;
    const off = (l.lado === "E" ? 1 : -1) * (1.75 + 3.5 * L.k);     // E→W circula por el lado norte; W→E por el sur
    if (l.lado === "E") return [LAT_LEN - u, -(s + off), Math.PI / 2];
    return [-LAT_LEN + u, -(s + off), -Math.PI / 2];
  }
  // ---------------------------------------------------------------- vehículos
  nuevoVehiculo(tipo) {
    const r = this.rngV;
    const lon = tipo === "amb" ? 6.2 : r() < 0.05 ? 9.0 : 4.5;
    const col = Math.floor(r() * 7);
    return { id: this.id++, u: 0, v: 0, len: lon, v0: tipo === "amb" ? 16.7 : 12.5 * (0.88 + 0.24 * r()), col, tipo,
             t0: this.t, paradas: 0, parado: false, desv: 0 };
  }
  spawnMain() {
    for (let d = 0; d < 2; d++) {
      while (this.t >= this.nextArr[d]) {
        const veh = this.nuevoVehiculo("car"); veh.dir = d;
        // largo, color y velocidad libre salen del número de llegada y no del generador compartido: así el auto N es el mismo en la referencia y en la propuesta
        veh.seq = this.seqDir[d]++;
        const rr = rng32((((this.opts.semilla | 0) + 1) * 2654435761 + d * 40503 + veh.seq * 2246822519) >>> 0);
        veh.len = rr() < 0.05 ? 9.0 : 4.5; veh.col = Math.floor(rr() * 7); veh.v0 = 12.5 * (0.88 + 0.24 * rr());
        if (this.trayObj && this.trayObj.d === d && veh.seq === this.trayObj.seq) { veh.len = 4.5; veh.tray = true; veh.noGira = true; this.tray = veh; this.trayObj = null; }
        veh.exitAt = d === 0 && !veh.tray && veh.len < 6 ? this.exitAcc(veh.seq) : -1;
        this.pend[d].push(veh);
        this.nextArr[d] = this.expo(d, this.qDir(d));
      }
      // intenta colocar vehículos pendientes en el carril con más espacio
      while (this.pend[d].length) {
        let mejor = null, esp = -1;
        for (const L of this.main[d]) {
          const lead = L.cars[L.cars.length - 1];
          const e = lead ? lead.u - lead.len : 1e9;
          if (e > esp) { esp = e; mejor = L; }
        }
        const veh = this.pend[d][0];
        if (d === 0 && veh.exitAt >= 0) { const L1 = this.main[0][1], l1 = L1.cars[L1.cars.length - 1], e1 = l1 ? l1.u - l1.len : 1e9; if (e1 >= 9) { mejor = L1; esp = e1; } }      // quien saldrá por un acceso de la derecha entra al carril exterior
        if (esp < 9) break;
        this.pend[d].shift();
        veh.u = 0; veh.v = Math.min(veh.v0 * 0.9, esp > 40 ? 99 : 6); veh.lane = mejor; veh.t0 = this.t;
        if ((this.nTraza++ % 9) === 0) { veh.traza = { dir: d, pts: [] }; this.trazas.push(veh.traza); }
        mejor.cars.push(veh);
      }
    }
    LATERALES.forEach((l, i) => {
      // llegadas: el largo, color, velocidad, carril, giro y rama salen del NÚMERO de llegada (no de un generador compartido), así el auto N de cada calle
      // es el mismo en la referencia y en la propuesta. Si no cabe, espera en una cola (hasta 40) en vez de perderse.
      while (this.t >= this.latNext[i]) {
        const seq = this.latSeq[i]++, rr = rng32((((this.opts.semilla | 0) + 1) * 2654435761 + (i + 11) * 40503 + seq * 2246822519) >>> 0);
        const a = { L: this.lat[i][Math.floor(rr() * this.lat[i].length)], mov: this.pickMov(l, rr()), r: rr(), len: rr() < 0.05 ? 9.0 : 4.5, col: Math.floor(rr() * 7), v0: 9.5 * (0.9 + 0.2 * rr()), t: this.t, r2: rr() };
        a.via = this.pickVia(l, a.r);
        if (this.latPend[i].length < 40) this.latPend[i].push(a);
        this.latNext[i] = this.expo(i + 2, this.qLat(i));
      }
      while (this.latPend[i].length) {
        const a = this.latPend[i][0], L = a.L, ini = this.iniLateral(l, a.via), lead = L.cars[L.cars.length - 1];
        if (lead && lead.u - lead.len <= ini + 9) break;
        this.latPend[i].shift();
        L.cars.push({ id: this.id++, u: ini, u0: ini, v: 6, len: a.len, v0: a.v0, col: a.col, tipo: "car", t0: a.t, paradas: 0, parado: false, desv: 0, mov: a.mov, via: a.via, r2: a.r2, lane: L, lat: true });
      }
    });
  }
  spawnAcc() {
    ACCESOS.forEach((a, i) => {
      if (!a.ent) return;
      // llegadas por número (como las laterales): el largo, color y velocidad salen del número de llegada, así el auto N es el mismo en la referencia y en la propuesta
      while (this.t >= this.accNext[i]) {
        const seq = this.accSeq[i]++, rr = rng32((((this.opts.semilla | 0) + 1) * 2654435761 + (i + 61) * 40503 + seq * 2246822519) >>> 0);
        const q = { len: rr() < 0.04 ? 9.0 : 4.5, col: Math.floor(rr() * 7), v0: 8 * (0.9 + 0.2 * rr()), vh: 12.5 * (0.88 + 0.24 * rr()), t: this.t };
        if (this.accPend[i].length < 8) this.accPend[i].push(q); else this.M.accPerdidas = (this.M.accPerdidas || 0) + 1;      // la cola de espera de un acceso es finita: se cuenta lo que no cabe
        this.accNext[i] = this.expoAcc(i);
      }
      const L = this.acc[i].ent;
      while (this.accPend[i].length) {
        const lead = L.cars[L.cars.length - 1];
        if (lead && lead.u - lead.len <= 10) break;
        const q = this.accPend[i].shift();
        L.cars.push({ id: this.id++, u: 0, v: 4, len: q.len, v0: q.v0, col: q.col, tipo: "car", t0: q.t, paradas: 0, parado: false, desv: 0, lane: L, dAcc: true, noGira: true, pasa: false, vh: q.vh });
      }
    });
  }
  // ¿cabe un auto en el carril exterior norte frente al acceso? (aceptación de hueco; si lleva más de 12 s esperando, acepta un hueco más corto)
  huecoAcc(L, c) {
    const M = this.main[0][1], uM = L.uM - 6;
    let lead = null, fol = null;
    for (const q of M.cars) { if (q.u > uM) lead = q; else { fol = q; break; } }
    const relaja = (c.espera || 0) > 12;
    // tras 30 s esperando, quien viene por la carretera deja entrar si el hueco simplemente cabe (un hueco abierto en la cola)
    if ((c.espera || 0) > 30 && (!lead || !fol || lead.u - lead.len - fol.u >= c.len + 3)) return true;
    const gL = lead ? lead.u - lead.len - (uM + 2.3) : 1e9;
    const gF = fol ? (uM - 2.3) - (fol.u + (relaja ? fol.v * 1.5 : fol.v * 4.0)) : 1e9;
    return gL >= (relaja ? 5 : 8) && gF >= (relaja ? 5 + 0.5 * (fol ? fol.v : 0) : 7);
  }
  fusionAcc(L, c) {
    const M = this.main[0][1];
    // lo más cerca posible del punto de incorporación que quepa detrás del líder; si el seguidor queda encima, el modelo de seguimiento lo hace frenar
    let u = L.uM, k = 0;
    while (k < M.cars.length && M.cars[k].u > u) k++;
    const ld = k > 0 ? M.cars[k - 1] : null, fl = M.cars[k];
    const maxU = ld ? ld.u - ld.len - 0.5 : Infinity, minU = fl ? fl.u + c.len + 0.3 : -Infinity;
    u = Math.min(u, maxU); if (u < minU && minU <= maxU) u = minU;       // si cabe entre los dos, se coloca donde quepa
    k = 0; while (k < M.cars.length && M.cars[k].u > u) k++;
    const fol = M.cars[k];
    if (fol && fol.u > u - c.len - 0.5) fol.v = Math.min(fol.v, Math.max(c.v, 2) * 0.8);
    c.lane = M; c.u = u; c.xoff = 0; c.t0 = this.t; c.pasa = true;
    c.v0 = c.vh || 12.5;                                      // ya en la carretera: velocidad libre de carretera (la de calle quedaba en ~29 km/h y formaba pelotones)
    if (u > S[0] - 60 - DOM0) c.contado = true;                // se incorpora después del lazo de conteo del cruce 1: no es una llegada a ese lazo
    M.cars.splice(k, 0, c);
    this.M.accIn = (this.M.accIn || 0) + 1;
    return true;
  }
  // el número de llegada decide, al nacer, si el auto saldrá por un acceso y por cuál (el primero cuyo sorteo cae); así es el MISMO auto en la referencia y en la propuesta
  // y se le da el carril exterior si cabe. P(salir por el acceso i) = q_i / qNB (veh/h de salida del acceso entre el flujo del sentido)
  exitAcc(seq) {
    for (const a of this.acc) {
      if (!a.sal) continue;
      const rr = rng32((((this.opts.semilla | 0) + 1) * 2654435761 + (a.a.id + 91) * 40503 + seq * 2246822519) >>> 0);
      if (rr() < this.qAcc(a.a.id) / this.qDir(0)) return a.a.id;
    }
    return -1;
  }
  // aceleración del modelo IDM con obstáculos (líder, semáforo, peatón)
  acel(L, c, lead) {
    const A = 1.5, B = 2.5, T = 1.4, S0 = 2.0, v0 = c.v0;
    let gap = 1e9, vl = c.v;
    if (lead) { gap = lead.u - lead.len - c.u; vl = lead.v; }
    // acceso sin semáforo: el auto se detiene en la línea de alto hasta que haya hueco en el carril exterior
    if (L.tipo === "acc" && L.modo === "ent" && !c.pasa) { const d = L.stopU - c.u; if (d > -0.5 && d < gap) { gap = Math.max(d, 0.1); vl = 0; } }
    // semáforos por delante
    for (const st of L.stops) {
      if (st.u < c.u + 0.01) continue;
      if (st.u - c.u > 140) break;
      const ct = this.ctrls[st.c];
      const cab = ct.cabezal(st.cab[0], st.cab.length > 1 ? +st.cab[1] : 0);
      if (cab === "G") continue;
      const d = st.u - c.u;
      if (cab === "Y" && d < c.v * c.v / (2 * 3.5)) continue;      // ya no alcanza a frenar: sigue
      if (d < gap) { gap = d; vl = 0; }
      break;
    }
    // peatón cruzando
    if (L.pedUs) for (const pu of L.pedUs) if (pu > c.u && pu - c.u < gap) { gap = pu - c.u - 1.5; vl = 0; }
    const dv = c.v - vl;
    const sStar = S0 + Math.max(0, c.v * T + (c.v * dv) / (2 * Math.sqrt(A * B)));
    let a = A * (1 - Math.pow(c.v / v0, 4) - Math.pow(sStar / Math.max(gap, 0.1), 2));
    return Math.max(a, -9);
  }
  moverCarril(L, dt) {
    const cars = L.cars;
    let pasan = null, salen = null;
    for (let n = 0; n < cars.length; n++) {
      const c = cars[n], lead = n > 0 ? cars[n - 1] : null;
      if (L.tipo === "acc" && L.modo === "ent" && !c.pasa && L.stopU - c.u < 4) { c.espera = (c.espera || 0) + dt; if (this.huecoAcc(L, c)) c.pasa = true; }
      const a = this.acel(L, c, lead);
      c.acc = a;
      c.v = Math.max(0, c.v + a * dt);
      c.u += c.v * dt;
      if (c.v < 0.5) { if (!c.parado) { c.parado = true; c.paradas++; } } else if (c.v > 2.5) c.parado = false;
      if (c.xoff) { c.xoff *= Math.pow(0.5, dt / 0.55); if (Math.abs(c.xoff) < 0.01) c.xoff = 0; }
      // sale por un acceso de la derecha (solo desde el carril exterior norte; el auto que se sigue en «tu trayecto» no sale)
      if (L.tipo === "main" && L.dir === 0 && L.k === 1 && c.seq !== undefined && !c.noGira && !c.tray && c.len < 6) for (const a of this.acc) {
        if (!a.sal) continue;
        if (c.u >= a.sal.uEx && c.u < a.sal.uEx + 14 && !(c.exDec && c.exDec[a.a.id])) { (c.exDec = c.exDec || {})[a.a.id] = true; if (c.exitAt === a.a.id) (salen = salen || []).push([c, a]); }
      }
      // el que va a girar a la izquierda se pasa a la bahía al llegar a su inicio
      if (L.bays && L.bays.length && c.len < 6 && c.tipo === "car" && !c.noGira) for (const b of L.bays) {
        if (c.u >= b.uStart && c.u < b.uStart + 12 && !(c.dec && c.dec[b.c])) {
          (c.dec = c.dec || {})[b.c] = true;
          if (this.rngV() < P_IZQ_JOIN) { (pasan = pasan || []).push([c, b]); }
        }
      }
    }
    if (pasan) for (const [c, b] of pasan) {
      const last = b.lane.cars[b.lane.cars.length - 1];
      if (last && last.u - last.len < 9) continue;                         // la bahía está llena: sigue de frente
      cars.splice(cars.indexOf(c), 1);
      c.xoff = (L.dir === 0 ? 1 : -1) * (LANE_X[0] - LEFT_X);
      c.u = Math.max(0, c.u - b.uStart); c.lane = b.lane; c.izq = true; c.nLeft = 1;
      b.lane.cars.push(c);
      this.M.izq++;
    }
    if (salen) for (const [c, a] of salen) {
      cars.splice(cars.indexOf(c), 1);
      c.u = Math.max(0, c.u - a.sal.uEx); c.lane = a.sal; c.dAcc = true; c.pasa = true; c.v0 = Math.min(c.v0, 9);      // en la calle del acceso va a velocidad de calle
      let i = 0; while (i < a.sal.cars.length && a.sal.cars[i].u > c.u) i++;
      a.sal.cars.splice(i, 0, c);
      this.M.accOut = (this.M.accOut || 0) + 1;
    }
    // salida
    while (cars.length && cars[0].u > L.len) {
      if (L.tipo === "acc" && L.modo === "ent") { if (!this.fusionAcc(L, cars[0])) break; cars.shift(); } else this.salida(L, cars.shift());
    }
  }
  // el auto N del sentido d, dentro de «adelante» llegadas, es el que se sigue en el modo «tu trayecto»
  seguirViaje(d, adelante = 2) { this.tray = null; this.trayObj = { d, seq: this.seqDir[d] + adelante }; }
  salida(L, c) {
    if (L.tipo === "main") c.fin = this.t;
    const T = this.t - c.t0;
    if (L.tipo === "izq" || L.tipo === "acc") return;
    if (c.dAcc) return;                // los autos que entraron por un acceso no cuentan en las demoras del recorrido completo
    if (L.tipo === "main") {
      const demora = Math.max(0, T - (L.len - 0) / c.v0);
      this.M.demora.push(demora); this.M.paradas.push(c.paradas); this.M.sinParar.push(c.paradas === 0 ? 1 : 0);
      this.M.porDir[L.dir].push(demora);
      if (this.M.demora.length > 300) { this.M.demora.shift(); this.M.paradas.shift(); this.M.sinParar.shift(); }
      if (this.M.porDir[L.dir].length > 200) this.M.porDir[L.dir].shift();
      this.M.salidas++;
    } else {
      this.M.latDemora.push(Math.max(0, T - (L.len - (c.u0 || 0)) / c.v0));
      if (this.M.latDemora.length > 200) this.M.latDemora.shift();
    }
  }
  // ---------------------------------------------------------------- ambulancia
  lanzarAmbulancia(dir) {
    const a = this.nuevoVehiculo("amb");
    a.dir = dir; a.u = 0; a.v = 14; a.t0 = this.t; a.sigue = true; a.cruzados = [];
    this.ambs.push(a);
    this.msg(0, 0, "preempt", "ambulancia en camino " + (dir === 0 ? "↑ norte" : "↓ sur"));
    return a;
  }
  ambPos(a) { const s = a.dir === 0 ? DOM0 + a.u : DOM1 - a.u; return s; }
  pasoAmb(a, dt) {
    const L = this.main[a.dir][0];
    const o = this.opts;
    let vd = 16.7;
    if (o.preempcion) {
      for (const st of L.stops) {
        const d = st.u - a.u;
        if (d < -2 || d > 330) continue;
        const ct = this.ctrls[st.c];
        if (d / Math.max(a.v, 8) < 22) {
          if (!ct.preempt) {
            const prev = a.dir === 0 ? st.c - 1 : st.c + 1;
            if (prev >= 0 && prev <= 5 && prev !== st.c) this.msg(prev, st.c, "preempt", "aviso por la red");
          }
          ct.solicitarPreempt(a.dir === 0 ? 1 : -1, this.t);
        }
      }
    }
    for (const st of L.stops) {
      if (st.u < a.u - 2) continue;
      const d = st.u - a.u;
      if (d > 130) break;
      const ct = this.ctrls[st.c];
      const cab = ct.cabezal("M", a.dir);
      if (cab !== "G" && !(o.preempcion && ct.preempt)) {
        // sin preempción: se acerca despacio y cruza con precaución
        if (d < 40) vd = Math.min(vd, 3.2 + 0.18 * Math.max(0, d - 8));
        break;
      }
      if (cab !== "G" && o.preempcion && ct.preempt) { if (d < 25) vd = Math.min(vd, 7); break; }
    }
    const acc = vd > a.v ? 2.2 : -4;
    a.v = Math.max(0.5, a.v + Math.sign(vd - a.v) * Math.min(Math.abs(vd - a.v), Math.abs(acc) * dt));
    a.u += a.v * dt;
    // al pasar la línea, libera la preempción del cruce correspondiente
    for (const st of L.stops) {
      if (a.u > st.u + 3 && !a.cruzados.includes(st.u)) {
        a.cruzados.push(st.u);
        const ct = this.ctrls[st.c];
        if (ct.preempt && a.cruzados.length) { ct.preempt.vence = Math.min(ct.preempt.vence, this.t + 1.5); }
      }
    }
    if (a.u > L.len) {
      this.M.amb.push({ t: this.t - a.t0, dir: a.dir });
      this.ultimaAmb = { tr: a.tr || [], dir: a.dir, t: this.t };
      this.ambs.splice(this.ambs.indexOf(a), 1);
    }
  }
  // ---------------------------------------------------------------- peatones
  // un peatón quiere cruzar en el cruce i; con puente (i=1) algunos lo usan
  nuevoPeaton(i, forzar) {
    const r = this.rngP;
    const desde = r() < 0.5 ? "W" : "E";
    const v = 0.85 + 0.5 * r() + (r() < 0.12 ? -0.25 : 0);
    const usaPuente = i === 1 && this.opts.puente && r() < PUENTE_USO;
    const p = { id: this.id++, c: i, desde, v: Math.max(0.6, v), x: desde === "W" ? -13 : 13, estado: "espera", t0: this.t, puente: usaPuente, ruta: null, k: 0, y: 0, dist: 0 };
    if (usaPuente) {
      const sg = desde === "W" ? -1 : 1;
      // ruta: del cruce al inicio de la rampa (norte), rampa arriba, tablero, rampa abajo, regreso al cruce del otro lado
      p.ruta = [
        [sg * 16, S[1], 0], [sg * 16, BRIDGE_S + 72, 0], [sg * 16, BRIDGE_S, 6.2], [-sg * 16, BRIDGE_S, 6.2], [-sg * 16, BRIDGE_S + 72, 0], [-sg * 16, S[1], 0],
      ];
      p.estado = "puente"; p.x = sg * 16; p.s = S[1]; p.seg = 0; p.v = Math.min(p.v, 1.05);
      this.M.pedPuente++;
    } else {
      p.s = S[i] + (r() < 0.5 ? -6 : 6);
      if (this.opts.peaton) this.ctrls[i].llamarPeaton();
    }
    this.peds.push(p);
    return p;
  }
  pasoPeatones(dt) {
    for (const d of [0, 1]) for (const L of this.main[d]) L.pedUs = [];
    for (let i = 0; i < 6; i++) {
      if (this.t >= this.pedNext[i]) { this.nuevoPeaton(i); this.pedNext[i] = this.expoPed(i); }
    }
    for (const p of this.peds) {
      const ct = this.ctrls[p.c];
      if (p.estado === "puente") {
        const a = p.ruta[p.seg], b = p.ruta[p.seg + 1];
        if (!b) { p.estado = "fin"; this.M.pedTPuente.push(this.t - p.t0); continue; }
        const dx = b[0] - (p.x), ds = b[1] - p.s, dy = b[2] - p.y;
        const dl = Math.hypot(dx, ds);
        const paso = p.v * dt * (dy > 0.01 ? 0.9 : 1);
        if (dl <= paso) { p.x = b[0]; p.s = b[1]; p.y = b[2]; p.seg++; }
        else { p.x += dx / dl * paso; p.s += ds / dl * paso; p.y = a[2] + (b[2] - a[2]) * (1 - Math.hypot(b[0] - p.x, b[1] - p.s) / Math.hypot(b[0] - a[0], b[1] - a[1])); }
        continue;
      }
      const dir = p.desde === "W" ? 1 : -1;
      if (p.estado === "espera") {
        if (this.opts.peaton) {
          // sirve el semáforo peatonal: avanza solo durante el AVANCE (WALK)
          if (ct.pedDisplay === "W" && 13 / p.v + 1 <= ct.tHastaVerde()) { p.estado = "cruza"; p.t1 = this.t; this.M.pedNivel++; }
        } else {
          // sin fase peatonal: cruza por la brecha que encuentre, entre los autos
          if (this.t - p.t0 > 4 && this.huecoPeaton(p)) { p.estado = "cruza"; p.t1 = this.t; this.M.pedExpuestos++; this.M.pedNivel++; }
        }
      } else if (p.estado === "cruza" || p.estado === "refugio") {
        if (p.estado === "refugio") {
          if (ct.pedDisplay === "W" && 13 / p.v + 1 <= ct.tHastaVerde()) p.estado = "cruza";
          else { ct.llamarPeaton(); this.bloquear(p); }   // en el refugio vuelve a pedir el verde: antes esperaba sin llamada y se quedaba varado minutos
          continue;
        }
        const x1 = p.x + dir * p.v * dt;
        // al llegar al camellón, si ya no hay avance (intermitente/alto), espera en el refugio
        const cruzandoCamellon = (p.x * dir < 0 && x1 * dir >= 0);
        if (this.opts.peaton && cruzandoCamellon && (13 / p.v + 1 > ct.tHastaVerde() || ct.pedDisplay === "DW" && ct.estado !== "LG" && ct.estado !== "LY" && ct.estado !== "LR")) { p.estado = "refugio"; p.xRef = p.x; this.M.pedRefugio++; continue; }
        p.x = x1;
        this.bloquear(p);
        if (p.x * dir > 13) { p.estado = "fin"; this.M.pedEsperas.push(this.t - p.t0); this.M.pedTNivel.push(this.t - p.t0); }
      }
    }
    this.peds = this.peds.filter(p => p.estado !== "fin");
    for (const k of ["pedEsperas", "pedTPuente", "pedTNivel"]) if (this.M[k].length > 120) this.M[k].splice(0, this.M[k].length - 120);
  }
  huecoPeaton(p) {
    // hay hueco si ningún auto está a menos de ~5.5 s del cruce en los carriles que debe atravesar
    for (const d of [0, 1]) for (const L of this.main[d]) {
      const sCruce = p.s;
      const uC = d === 0 ? sCruce - DOM0 : DOM1 - sCruce;
      for (const c of L.cars) { const dist = uC - c.u; if (dist > -6 && dist < c.v * 5.5 + 6) return false; }
    }
    return true;
  }
  bloquear(p) {
    for (const d of [0, 1]) for (const L of this.main[d]) {
      const xl = (d === 0 ? 1 : -1) * LANE_X[L.k];
      const uC = d === 0 ? p.s - DOM0 : DOM1 - p.s;
      if (Math.abs(p.x - xl) < 2.4) L.pedUs.push(uC);
    }
  }
  // ---------------------------------------------------------------- escenario y selección de plan
  fijarEscenario(key, forzarPlan) {
    this.opts.escenario = key;
    if (forzarPlan || !this.opts.auto) this.cambiarPlan(key);
  }
  cambiarPlan(key) {
    if (key === this.planKey) return;
    this.planKey = key; this.plan = PLANES[key];
    this.offsets = this.calcOffsets(key);
    for (const c of this.ctrls) {
      if (c.estado === "MG") c.forceOff = c.proximoForceOff(this.t, G_MAIN_MIN);
    }
    this.planDesde = this.t;
    this.msg(0, 5, "plan", "plan «" + this.plan.nombre + "»");
  }
  detectarPlan() {
    // los lazos del cruce 1 cuentan vehículos; con la ventana de 3 min se proyecta el flujo horario
    const w = this.ventana.filter(t => t > this.t - 180);
    this.ventana = w;
    if (this.t - this.planDesde < 150) return;
    const q = w.length * 20;                                  // veh/h en el sentido norte (3 min x 20)
    let obj = this.planKey;
    if (this.planKey === "semana" && q > 1300) obj = q > 1800 ? "feria" : "finde";
    else if (this.planKey === "finde") { if (q > 1850) obj = "feria"; else if (q < 1200) obj = "semana"; }
    else if (this.planKey === "feria" && q < 1700) obj = q < 1200 ? "semana" : "finde";
    if (obj !== this.planKey) this.cambiarPlan(obj);
  }
  // ---------------------------------------------------------------- paso principal
  paso(dt) {
    this.t += dt;
    this.spawnMain(); this.spawnAcc();
    // reloj maestro: el controlador del cruce 3 difunde la hora común al inicio de cada ciclo
    const cyc = Math.floor(this.t / this.plan.C);
    if (cyc !== this.cicloN) {
      this.cicloN = cyc;
      if (this.opts.coordinar) for (let j = 0; j < 6; j++) if (j !== 2) this.msg(2, j, "sync", "");
    }
    for (const c of this.ctrls) c.paso(this.t, dt);
    for (const L of this.lanes) this.moverCarril(L, dt);
    for (const a of this.ambs.slice()) this.pasoAmb(a, dt);
    this.pasoPeatones(dt);
    if (Math.abs(this.t * 10 % 10) < 1) {                // cada ~1 s se guarda un punto de las trayectorias muestreadas
      for (const d of [0, 1]) for (const L of this.main[d]) for (const c of L.cars) if (c.traza) c.traza.pts.push([this.t, d === 0 ? DOM0 + c.u : DOM1 - c.u]);
      for (const a of this.ambs) { a.tr = a.tr || []; a.tr.push([this.t, a.dir === 0 ? DOM0 + a.u : DOM1 - a.u]); }
      while (this.trazas.length && this.trazas[0].pts.length && this.trazas[0].pts[this.trazas[0].pts.length - 1][0] < this.t - 220) this.trazas.shift();
    }
    // lazos de conteo en el cruce 1 (NB) y 6 (SB) para detección de plan y estadística
    for (let d = 0; d < 2; d++) for (const L of this.main[d]) for (const c of L.cars) {
      const uLazo = d === 0 ? (S[0] - 60 - DOM0) : (DOM1 - (S[5] + 60));
      if (!c.contado && c.u >= uLazo) { c.contado = true; this.conteo[0][d]++; if (d === 0) this.ventana.push(this.t); }
    }
    if (this.opts.auto && Math.floor(this.t * 10) % 20 === 0) this.detectarPlan();
  }
  avanzar(segundos) {
    const n = Math.round(segundos / 0.1);
    for (let k = 0; k < n; k++) this.paso(0.1);
  }
  // ---------------------------------------------------------------- lecturas para pantalla y pruebas
  stats() {
    const m = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
    const M = this.M;
    return {
      demora: m(M.demora), paradas: m(M.paradas), sinParar: m(M.sinParar), n: M.salidas,
      demoraNB: m(M.porDir[0]), demoraSB: m(M.porDir[1]), lat: m(M.latDemora),
      amb: M.amb.slice(), pedEspera: m(M.pedEsperas), tPuente: M.pedTPuente.length ? m(M.pedTPuente) : null, tNivel: M.pedTNivel.length ? m(M.pedTNivel) : null, expuestos: M.pedExpuestos, puente: M.pedPuente, nivel: M.pedNivel, refugio: M.pedRefugio, izq: M.izq,
    };
  }
  // cola (vehículos detenidos) por aproximación principal en sentido norte y sur, en metros
  colas() {
    const out = [];
    for (let i = 0; i < 6; i++) {
      const r = [0, 0];
      for (let d = 0; d < 2; d++) {
        const stopS = i === 5 ? (d === 0 ? C6[0] - STOP_BACK : C6[1] + STOP_BACK) : (d === 0 ? S[i] - STOP_BACK : S[i] + STOP_BACK);
        const uS = d === 0 ? stopS - DOM0 : DOM1 - stopS;
        let n = 0;
        for (const L of this.main[d]) for (const c of L.cars) if (c.v < 2.5 && c.u < uS + 1 && c.u > uS - 160) n++;
        r[d] = n * 7 / 2;                                    // vehículos x 7 m / 2 carriles
      }
      out.push(r);
    }
    return out;
  }
}

export const PUENTE_USO = 0.35;   // SUPUESTO ilustrativo (fracción que sube al puente); se sustituye con el aforo
