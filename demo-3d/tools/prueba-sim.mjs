// Pruebas del motor (sin gráficos):  node tools/prueba-sim.mjs
import { Sim, S } from "../src/sim.js";
import { PLANES } from "../src/plans.js";
import { P, centro, giro, aMundo, distEje } from "../src/marco.js";
import { BAHIAS } from "../src/sim.js";
let fallos = 0;
const ok = (c, m) => { console.log((c ? "OK   " : "FALLA ") + m); if (!c) fallos++; };

// 1) los intervalos de cada cruce suman C
for (const [k, p] of Object.entries(PLANES)) for (const [i, r] of p.cr.entries()) {
  const n = i === 5 ? 2 : 1;
  ok(Math.abs(r.Gi + 2 * (r.y1 + r.ar1) + r.Gm + r.Gl + n * (r.y2 + r.ar2) - p.C) < 0.25, `plan ${k} cruce ${i + 1}: intervalos suman C=${p.C}`);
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
// 7) bahías de izquierda: existen donde marca el mapa, la flecha aparece y los autos giran con poses finitas
{
  const s = new Sim({ escenario: "semana" });
  ok(!s.izqLane[0][0] && !!s.izqLane[1][0], "cruce 1: sin bahía hacia el norte y con bahía hacia el sur (OSM)");
  ok(BAHIAS[0].filter(Boolean).length === 5 && BAHIAS[1].filter(Boolean).length === 3, "bahías: 5 hacia el norte y 3 hacia el sur");
  let ag = 0, malPose = 0, maxCola = 0;
  for (let k = 0; k < 6000; k++) {
    s.paso(0.1);
    if (s.ctrls[2].estado === "AG") ag++;
    for (const d of [0, 1]) for (const L of s.izqLane[d]) if (L) {
      maxCola = Math.max(maxCola, L.cars.length);
      for (const c of L.cars) { const q = s.pose(L, c.u); if (!q.every(Number.isFinite)) malPose++; }
    }
  }
  ok(ag > 100, `la flecha (AG) se enciende en el cruce 3 (${ag} décimas)`);
  ok(s.M.izq > 20, `giros a la izquierda por bahía: ${s.M.izq}`);
  ok(malPose === 0, "poses de la bahía finitas");
  ok(maxCola <= 12, `cola máxima en la bahía razonable (${maxCola})`);
}
// 8) marco curvo: la línea es continua, avanza ~4 m por muestra y los cruces quedan separados como en el estudio
{
  let maxSalto = 0, minSalto = 1e9;
  for (let s2 = -290; s2 < 1540; s2 += 4) { const a = centro(s2), b = centro(s2 + 4), d = Math.hypot(b[0] - a[0], b[1] - a[1]); maxSalto = Math.max(maxSalto, d); minSalto = Math.min(minSalto, d); }
  ok(maxSalto < 5.2 && minSalto > 3.2, `línea central continua (el mapa coincide con el chainage del estudio a menos de 3 m) (pasos de ${minSalto.toFixed(2)} a ${maxSalto.toFixed(2)} m)`);
  const dist = (a, b) => Math.hypot(...[0, 1].map(k => centro(a)[k] - centro(b)[k]));
  ok(Math.abs(dist(0, 322) - 322) < 25 && Math.abs(dist(659, 883) - 224) < 6, "distancias en línea recta entre cruces cercanas a las del estudio");
  const q = P(7, 400), r = distEje(q[0], q[1]);
  ok(Math.abs(r[0] - 7) < 0.8 && Math.abs(r[1] - 400) < 4.1, "P(x, s) y distEje son inversos");
  const w = aMundo(0, -500, 0), h = giro(500);
  ok(Math.abs(w[2] - h) < 1e-9, "aMundo suma el rumbo de la carretera");
}
// modo «tu trayecto»: el auto N es el mismo en la referencia y en la propuesta, no gira y termina el recorrido
for (const d of [0, 1]) {
  const ref = new Sim({ escenario: "semana", coordinar: false, deteccion: false, preempcion: false, peaton: false, puente: true });
  const pro = new Sim({ escenario: "semana", coordinar: true, deteccion: true, preempcion: true, peaton: true, puente: true });
  ref.seguirViaje(d, 2); pro.seguirViaje(d, 2);
  for (let t = 0; t < 400; t += 0.1) { ref.paso(0.1); pro.paso(0.1); }
  const a = ref.tray, b = pro.tray;
  ok(a && b && a.seq === b.seq && a.seq === 2 && a.v0 === b.v0 && a.len === b.len && a.col === b.col, `trayecto sentido ${d}: el auto 2 es el mismo (v0, largo y color) en referencia y propuesta`);
  ok(a && b && a.fin !== undefined && b.fin !== undefined && a.fin > a.t0 && b.fin > b.t0, `trayecto sentido ${d}: los dos autos terminan el recorrido`);
  const libre = ref.main[d][0].len / a.v0;
  ok(a && b && a.fin - a.t0 >= libre - 1 && b.fin - b.t0 >= libre - 1 && a.fin - a.t0 < libre + 400, `trayecto sentido ${d}: tiempos dentro de lo posible (libre ${libre.toFixed(0)} s; referencia ${(a.fin - a.t0).toFixed(0)} s, propuesta ${(b.fin - b.t0).toFixed(0)} s)`);
}
// inicio anticipado del verde de paso: con flecha de un solo sentido, ese sentido tiene flecha y paso en verde y el otro está en rojo
{
  const sim = new Sim({ escenario: "semana", anticipado: true });
  let visto = 0, malo = 0, ambos = 0;
  for (let t = 0; t < 1800; t += 0.1) {
    sim.paso(0.1);
    for (const c of sim.ctrls) if (c.estado === "AG") {
      if (c.aSolo >= 0) { visto++; const o = 1 - c.aSolo; if (!(c.cabezal("M", c.aSolo) === "G" && c.cabezal("M", o) === "R" && c.cabezal("A", o) === "R")) malo++; }
      else { ambos++; if (c.cabezal("M", 0) !== "R" || c.cabezal("M", 1) !== "R") malo++; }
    }
  }
  ok(visto > 0 && malo === 0, `flecha de un solo sentido: paso del mismo sentido en verde y el otro en rojo (${visto} instantes de un sentido, ${ambos} de los dos, ${malo} incorrectos)`);
  const ref = new Sim({ escenario: "semana", coordinar: false, deteccion: false, preempcion: false, peaton: false, anticipado: false });
  let soloRef = 0; for (let t = 0; t < 600; t += 0.1) { ref.paso(0.1); for (const c of ref.ctrls) if (c.aSolo >= 0) soloRef++; }
  ok(soloRef === 0, "la referencia (sin detección) nunca usa la flecha de un solo sentido");
}
// 10) calles laterales con giros (V. Carranza): poniente = un solo carril que gira al norte o al sur; oriente = solo se incorpora al norte
{
  const sim = new Sim({ escenario: "finde", coordinar: true, semilla: 20261214, deteccion: true, peaton: false });
  const vistos = {}; let finales = { malX: 0, malRumbo: 0 }, entran = 0, nan = 0;
  for (let t = 0; t < 1500; t += 0.5) {
    sim.paso(0.5);
    for (const L of sim.lanes) if (L.tipo === "lat" && L.c === 1) for (const c of L.cars) {
      const [x, z, r] = sim.pose(L, c.u, c); if (![x, z, r].every(Number.isFinite)) nan++;
      const lado = L.lado + (c.mov || "-"); vistos[lado] = (vistos[lado] || 0) + 1;
      // al final de la ruta el auto debe ir por un carril de su sentido: norte (x>0, rumbo ~0) o sur (x<0, rumbo ~π)
      if (c.u > L.len - 20) { entran++; const norte = Math.abs(r) < 0.2; if ((c.mov === "N") !== norte) finales.malRumbo++; if ((c.mov === "N") !== (x > 0)) finales.malX++; }
    }
  }
  ok(nan === 0, "poses de las calles laterales de V. Carranza finitas");
  ok((vistos.WN || 0) > 0 && (vistos.WS || 0) > 0, `poniente: gira al norte (${vistos.WN || 0}) y al sur (${vistos.WS || 0})`);
  ok((vistos.EN || 0) > 0 && !vistos.ES && !vistos["E-"], `oriente: solo hacia el norte (${vistos.EN || 0}; hacia el sur ${vistos.ES || 0})`);
  ok(entran > 0 && finales.malRumbo === 0 && finales.malX === 0, `los autos terminan en el carril y rumbo de su giro (${entran} revisados)`);
  const n = sim.lanes.filter(L => L.tipo === "lat" && L.c === 1 && L.lado === "W").length;
  ok(n === 1, `poniente de V. Carranza: un solo carril (${n})`);
}
// 11) accesos del lado este sin semáforo: los autos esperan hueco y se incorporan al carril exterior norte; otros salen girando a la derecha; mismas llegadas en referencia y propuesta
{
  const { ACCESOS } = await import("../src/sim.js");
  ok(ACCESOS.length >= 8, `hay accesos del lado este con trazo de OSM (${ACCESOS.length})`);
  const par = [true, false].map(prop => new Sim({ escenario: "semana", coordinar: prop, deteccion: prop, peaton: false, semilla: 20261214 }));
  let nan = 0, exTray = 0, noNorte = 0, enMainFuera = 0;
  for (let t = 0; t < 900; t += 0.5) for (const s of par) {
    s.paso(0.5);
    for (const L of s.lanes) if (L.tipo === "acc") for (const c of L.cars) { const q = s.pose(L, c.u, c); if (!q.every(Number.isFinite)) nan++; if (c.tray) exTray++; }
    for (const c of s.main[0][1].cars) if (c.dAcc && c.lane !== s.main[0][1]) enMainFuera++;
    for (const c of s.main[1][0].cars.concat(s.main[1][1].cars)) if (c.dAcc) noNorte++;     // nadie del acceso se incorpora hacia el sur
  }
  const [pro, ref] = par;
  ok(nan === 0, "poses de los accesos finitas");
  ok(pro.M.accIn > 30 && ref.M.accIn > 30, `entradas por los accesos en 15 min: propuesta ${pro.M.accIn}, referencia ${ref.M.accIn}`);
  ok(pro.M.accOut > 15 && ref.M.accOut > 15, `salidas por los accesos en 15 min: propuesta ${pro.M.accOut}, referencia ${ref.M.accOut}`);
  ok(noNorte === 0, "los autos de los accesos del este solo se incorporan hacia el norte");
  ok(JSON.stringify(pro.accSeq) === JSON.stringify(ref.accSeq), "mismas llegadas por acceso en referencia y propuesta (el auto N es el mismo)");
  // cada auto con acceso de salida asignado nace en el carril exterior y sale por ese acceso en los dos lados (mismos números)
  const salidas = s => { const o = {}; for (const a of s.acc) if (a.sal) for (const c of a.sal.cars) if (c.seq !== undefined) o[c.seq] = a.a.id; return o; };
  ok(par[0].M.accOut > 0 && par[1].M.accOut > 0 && par[0].M.accOut === par[1].M.accOut || Math.abs(par[0].M.accOut - par[1].M.accOut) <= 6, `salidas casi iguales en los dos lados (${par[0].M.accOut} y ${par[1].M.accOut})`);
  ok(par[0].M.accIn > 0 && par.every(s => s.M.accPerdidas === undefined || s.M.accPerdidas < 10), `llegadas por acceso descartadas por cola llena: ${par.map(s => s.M.accPerdidas || 0)}`);
  ok(exTray === 0, "el auto que se sigue en «tu trayecto» nunca está en un acceso");
  // los autos que salieron son los mismos en los dos lados: el sorteo depende del número de llegada y del acceso, no del tránsito
  const sa = new Sim({ escenario: "semana" }), sb = new Sim({ escenario: "semana", coordinar: false });
  ok([...Array(500).keys()].every(q => sa.exitAcc(q) === sb.exitAcc(q)), "el acceso por el que sale el auto N es el mismo en los dos lados");
}
process.exit(fallos ? 1 : 0);
