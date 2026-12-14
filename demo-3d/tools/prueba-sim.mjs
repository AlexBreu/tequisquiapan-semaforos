// Pruebas del motor (sin gráficos):  node tools/prueba-sim.mjs
import { Sim, S } from "../src/sim.js";
import { PLANES } from "../src/plans.js";
let fallos = 0;
const ok = (c, m) => { console.log((c ? "OK   " : "FALLA ") + m); if (!c) fallos++; };

// 1) los intervalos de cada cruce suman C
for (const [k, p] of Object.entries(PLANES)) for (const [i, r] of p.cr.entries()) {
  const n = i === 5 ? 2 : 1;
  ok(Math.abs(r.Gm + r.y1 + r.ar1 + r.Gl + n * (r.y2 + r.ar2) - p.C) < 0.25, `plan ${k} cruce ${i + 1}: intervalos suman C=${p.C}`);
}
// 2) convención del desfase: réplica de sim_lote (vehículo libre a 45 km/h) = valores del estudio
function progresion(plan, offs, sentido) {
  const C = plan.C, v = 45 / 3.6, idx = sentido === "NB" ? [0, 1, 2, 3, 4, 5] : [5, 4, 3, 2, 1, 0];
  let dem = 0, n = 0;
  for (let t0 = 0; t0 < C; t0 += 0.5) {
    let t = t0, prev = null, d = 0;
    for (const i of idx) {
      if (prev !== null) t += Math.abs(S[i] - S[prev]) / v;
      const fase = (((t - offs[i]) % C) + C) % C;
      if (fase >= plan.cr[i].Gm) { const e = C - fase; t += e; d += e; }
      prev = i;
    }
    dem += d; n++;
  }
  return dem / n;
}
const pl = PLANES.semana;
const dn = progresion(pl, pl.off, "NB"), ds = progresion(pl, pl.off, "SB");
console.log("   progresión semana NB/SB:", dn.toFixed(1), ds.toFixed(1), " estudio:", pl.prog.coord.NB.demora, pl.prog.coord.SB.demora);
ok(Math.abs(dn - pl.prog.coord.NB.demora) < 0.6 && Math.abs(ds - pl.prog.coord.SB.demora) < 0.6, "réplica de sim_lote coincide con el estudio");

// 3) la simulación corre y la coordinación reduce paradas frente a la referencia sin coordinar
function corrida(esc, opc, seg) {
  const s = new Sim(Object.assign({ escenario: esc }, opc));
  s.avanzar(seg);
  return s;
}
for (const esc of ["semana", "finde", "feria"]) {
  const ref = corrida(esc, { coordinar: false, deteccion: false, preempcion: false, peaton: false }, 1500);
  const pro = corrida(esc, {}, 1500);
  const a = ref.stats(), b = pro.stats();
  console.log(`   ${esc}: referencia demora ${a.demora.toFixed(1)} s, paradas ${a.paradas.toFixed(2)}, sin parar ${(a.sinParar * 100).toFixed(0)}% (n=${a.n}) | propuesta ${b.demora.toFixed(1)} s, ${b.paradas.toFixed(2)}, ${(b.sinParar * 100).toFixed(0)}% (n=${b.n})`);
  ok(a.n > 100 && b.n > 100, `${esc}: salen vehículos`);
  ok(b.paradas < a.paradas, `${esc}: la propuesta para menos que la referencia`);
}
// 4) no hay solapes ni posiciones inválidas
{
  const s = new Sim({ escenario: "finde" });
  let solapes = 0, nan = 0;
  for (let k = 0; k < 9000; k++) {
    s.paso(0.1);
    if (k % 10 === 0) for (const L of s.lanes) for (let n = 1; n < L.cars.length; n++) {
      const a = L.cars[n - 1], b = L.cars[n];
      if (!(a.u - a.len - b.u > -0.5)) solapes++;
      if (!isFinite(b.u) || !isFinite(b.v)) nan++;
    }
  }
  ok(solapes === 0, `sin solapes de vehículos (${solapes})`);
  ok(nan === 0, "sin NaN");
}
// 5) ambulancia: con preempción tarda menos que sin ella
for (const esc of ["semana", "finde"]) {
  const tiempos = {};
  for (const pre of [false, true]) {
    const s = new Sim({ escenario: esc, preempcion: pre });
    s.avanzar(300);
    const res = [];
    for (let rep = 0; rep < 6; rep++) {
      s.lanzarAmbulancia(rep % 2);
      s.avanzar(170);
    }
    tiempos[pre] = s.M.amb.map(a => a.t);
  }
  const m = a => a.reduce((x, y) => x + y, 0) / a.length;
  console.log(`   ${esc} ambulancia sin preempción: ${m(tiempos[false]).toFixed(1)} s | con: ${m(tiempos[true]).toFixed(1)} s`, tiempos[false].map(x => x.toFixed(0)).join(","), "|", tiempos[true].map(x => x.toFixed(0)).join(","));
  ok(tiempos[true].length === 6 && m(tiempos[true]) < m(tiempos[false]), `${esc}: la preempción acorta el trayecto`);
}
// 6) botón peatonal: el avance se activa y los peatones cruzan
{
  const s = new Sim({ escenario: "semana" });
  s.avanzar(1800);
  const st = s.stats();
  ok(st.nivel > 5, `peatones cruzaron en la fase peatonal (${st.nivel}), refugio ${st.refugio}`);
}
process.exit(fallos ? 1 : 0);
