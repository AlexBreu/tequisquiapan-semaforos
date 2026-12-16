// Auditoría de las calles DIBUJADAS (no de OSM contra sí mismo):  node tools/auditar-calles.mjs
//  1) cada extremo de una cinta de calle debe tocar el borde de la calzada, otra calle o ser un fin de calle real de OSM;
//  2) dos cintas no corren encimadas (a menos de 3 m por más de 10 m);
//  3) una cinta lateral que se corta mientras su calle de OSM sigue debe empalmar con esa calle de OSM.
// Sale con código 1 si algo falla.
const noop = new Proxy(function () {}, { get: () => noop, apply: () => noop, set: () => true });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => noop, style: {} }) };
const { construirMundo } = await import("../src/world.js");
const { GEO } = await import("../src/geo.js");
const { distEje } = await import("../src/marco.js");
const { LATERALES, BAHIAS, ACCESOS } = await import("../src/sim.js");
const { writeFileSync } = await import("node:fs");
const raiz = construirMundo(), A = raiz.userData.auditoria;
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function dPunto(p, pts) { let m = 1e9; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz, t = L2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L2)) : 0; m = Math.min(m, Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dz)); } return m; }
// grado de cada extremo de una calle de OSM: ¿otra calle de OSM empieza o acaba ahí (a menos de 1.5 m)?
const ext = []; GEO.calles.forEach((c, i) => { ext.push([i, 0, c.p[0]], [i, 1, c.p[c.p.length - 1]]); });
const gradoOSM = (i, fin) => { const q = GEO.calles[i].p[fin ? GEO.calles[i].p.length - 1 : 0]; let g = 0; for (const [j, , r] of ext) if (j !== i && dist(q, r) < 1.5) g++; for (let j = 0; j < GEO.calles.length; j++) if (j !== i) { const p = GEO.calles[j].p; if (dPunto(q, p) < 1.0) g++; } return g; };
const fallos = [], filas = [], avisos = [], preguntas = [];
const calzada = p => distEje(p[0], p[1])[0];
// 1) extremos
const largo = a => a.pts.reduce((s, q, i, r) => i ? s + dist(q, r[i - 1]) : 0, 0);
for (const [n, a] of A.entries()) {
  if (a.k === "boca") continue;                                               // los rebajes de banqueta van encima de su calle a propósito (se revisan abajo)
  if (a.k === "osm" && largo(a) < 12) continue;                                // enlaces de un par de metros dentro del cruce
  for (const fin of [0, 1]) {
    const p = fin ? a.pts[a.pts.length - 1] : a.pts[0];
    const otras = A.filter((b, m) => m !== n && dPunto(p, b.pts) < (b.w || 6) / 2 + 2.5).length;      // toca otra calle: a menos de su medio ancho + 2,5 m (banqueta)
    const aCalzada = calzada(p) < 12.8 + 2.5;
    const realFin = a.k === "osm" ? (fin ? a.realFin : a.realIni) : false;
    let tipo, ok;
    if (aCalzada) { tipo = "calzada"; ok = true; }
    else if (otras) { tipo = "empalma"; ok = true; }
    else if (realFin) { const g = gradoOSM(a.id, fin === 1 && true); tipo = g ? "fin de OSM con otra calle sin dibujar" : "calle sin salida en OSM"; ok = !g; }
    else { tipo = a.k === "lat" ? "cinta lateral termina en el aire" : "calle de OSM cortada en el aire"; ok = false; }
    if (!ok && a.id.endsWith("recta")) { preguntas.push(`${a.id.slice(0, 2)}: la simulación tiene aproximación pero OSM no tiene calle conectada; se dibuja un tramo recto de 100 m (su extremo cae a ${calzada(p).toFixed(0)} m del eje)`); ok = true; }
    if (!ok) { let dm = 1e9, qm = null; for (const [m, b2] of A.entries()) if (m !== n) { const d = dPunto(p, b2.pts); if (d < dm) { dm = d; qm = b2; } } fallos.push(`extremo ${fin ? "final" : "inicial"} de ${a.k} ${a.id} (${a.kind || ""}, ${a.realIni !== undefined ? (fin ? (a.realFin ? "fin real" : "corte") : (a.realIni ? "inicio real" : "corte")) : ""}) en (${p[0].toFixed(0)},${p[1].toFixed(0)}), a ${calzada(p).toFixed(0)} m del eje, otra cinta a ${dm.toFixed(1)} m (${qm ? qm.k + " " + qm.id : "-"}): ${tipo}`); }
    if (a.k === "lat") filas.push(`  ${a.id} ${fin ? "fin" : "ini"}: ${tipo}`);
  }
}
// 2) cintas encimadas
for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) {
  const a = A[i], b = A[j]; if (a.k === "boca" || b.k === "boca") continue;
  if (a.k === "lat" && b.k === "lat" && a.id.slice(0, 2) === b.id.slice(0, 2)) { /* los dos carriles de una misma calle van a ±1.75 m a propósito */ }
  let largo = 0, ult = null, n = 0;
  for (const p of a.pts) { if (dPunto(p, b.pts) < 3 && calzada(p) > 15) { n++; if (ult) largo += dist(p, ult); ult = p; } else ult = null; }
  if (largo > 10 && !(a.k === "lat" && b.k === "lat" && a.id.slice(0, 2) === b.id.slice(0, 2))) (a.k === "osm" && b.k === "osm" ? avisos : fallos).push(`encimadas ${a.k} ${a.id} y ${b.k} ${b.id}: ${largo.toFixed(0)} m a menos de 3 m${a.k === "osm" && b.k === "osm" ? " (dos vías de OSM casi encimadas: dato de OSM)" : ""}`);
}
// 3) cinta lateral que se corta pero su calle sigue
for (const a of A.filter(x => x.k === "lat" && !x.termina && !x.id.endsWith("recta"))) {
  const p = a.pts[a.pts.length - 1];
  const hay = A.some(b => b.k === "osm" && dPunto(p, b.pts) < 4);
  if (!hay) fallos.push(`cinta lateral ${a.id} se corta a ${Math.round(a.pts.reduce((s, q, i, r) => i ? s + dist(q, r[i - 1]) : 0, 0))} m y no empalma con la calle de OSM que sigue`);
}
if (avisos.length) { console.log("AVISOS de datos de OSM (no fallan):"); for (const f of avisos) console.log("  * " + f); }
// tabla por cruce y lado
const NOM = ["1 Niños Héroes", "2 V. Carranza", "3 Juárez Pte.", "4 Lucio Blanco", "5 Á. Obregón", "6 entronque QRO 200"];
const filasT = [];
for (let c = 0; c < 6; c++) for (const lado of ["W", "E"]) {
  const sim = LATERALES.filter(l => l.c === c && l.lado === lado), e = c < 5 ? GEO.lat[c + lado] : null;
  const bahiaSale = c < 5 && ((BAHIAS[0][c] && lado === "W") || (BAHIAS[1][c] && lado === "E"));      // la bahía del sentido norte gira al poniente y la del sur al oriente
  const cintas = A.filter(x => x.k === "lat" && x.id.startsWith(c + lado)).map(x => x.id.slice(2)).join("+") || "-";
  const movs = sim.length ? sim.map(l => (l.mov ? l.mov.map(m => m[0] + (m[1] < 1 ? " " + Math.round(m[1] * 100) + "%" : "")).join("/") : "derecho") + " ×" + l.carriles).join(" ; ") : "-";
  let obs = [];
  if (sim.length && !e && c < 5) obs.push("OSM no conecta una calle aquí");
  if (!sim.length && e) obs.push("OSM tiene calle pero la simulación no tiene aproximación");
  if (e && !e.in) obs.push("OSM: solo salida"); if (e && !e.out) obs.push("OSM: solo entrada");
  if (e && e.uno) obs.push("OSM: calle de un solo sentido");
  if (bahiaSale && !(e && e.out)) obs.push("la bahía de izquierda sale aquí pero OSM no tiene calle de salida");
  if (c === 1 && lado === "W") obs.push("fusionada por testimonio: OSM la trae como dos vías de un solo sentido (418878645 y 1444792118)");
  if (e && e.inv) obs.push("los autos llegan por " + e.inv.length + " ramas de la calle que empalma (reparto parejo: supuesto)");
  if (c === 5) obs.push("entronque con rampas: sin calle de OSM equivalente (conectores simulados)");
  filasT.push(`| ${NOM[c]} ${lado === "W" ? "poniente" : "oriente"} | ${movs} | ${e ? (e.in ? "entra" : "") + (e.in && e.out ? "/" : "") + (e.out ? "sale" : "") + (e.uno ? " (1 sentido)" : " (2 sentidos)") : "ninguna"} | ${cintas} | ${obs.join("; ") || "ok"} |`);
}
const md = "# Auditoría de las calles laterales (generada por tools/auditar-calles.mjs)\n\n| Cruce y lado | Simulación (giros ×carriles) | OSM | Dibujo | Observaciones |\n|---|---|---|---|---|\n" + filasT.join("\n") + "\n";
writeFileSync(new URL("../../datos/auditoria-calles.md", import.meta.url), md);
console.log(md);
if (preguntas.length) { console.log("PREGUNTAS PARA ALEX (no fallan):"); for (const f of [...new Set(preguntas)]) console.log("  ? " + f); }
// 4) autos por calle: cada auto lateral (y los que salen de la bahía de izquierda) debe ir sobre una calle dibujada o sobre la carretera
const { Sim } = await import("../src/sim.js");
const { poseLateral } = await import("../src/lateral.js");
const { aMundo } = await import("../src/marco.js");
const fuera_ = {}; const conteo = {}; let fuera = 0, total = 0; const ejemplos = [];
for (const esc of ["semana", "finde", "feria"]) {
  for (const prop of [true, false]) {      // propuesta y referencia
  const sim = new Sim({ escenario: esc, coordinar: prop, semilla: 20261214, deteccion: prop, peaton: false });
  for (let t = 0; t < 900; t += 1) {
    sim.paso(1);
    for (const L of sim.lanes) if (L.tipo === "lat" || L.tipo === "izq" || L.tipo === "acc") for (const c of L.cars) {
      const [x, z, r] = sim.pose(L, c.u, c);
      const w = poseLateral(L, x, z, c) || [...aMundo(x + (c.xoff || 0), z, r)];
      const clave = L.tipo === "acc" ? `acceso s=${Math.round(ACCESOS[L.acc].s)} ${L.modo === "ent" ? "entra" : "sale"}` : L.tipo === "lat" ? `${L.c + 1}${L.lado} ${c.mov ? "→" + c.mov : "derecho"}${c.via != null ? " vía" + c.via : ""}` : `bahía ${L.c + 1}`;
      conteo[clave] = (conteo[clave] || 0) + 1; total++;
      let ok = calzada(w) < 12.8;
      if (!ok) for (const b of A) if (dPunto(w, b.pts) < (b.w || 6) / 2 + 0.3) { ok = true; break; }      // el centro del auto dentro de la calle (borde incluido, 0,3 m)
      if (!ok && (L.c === 5)) { preguntas.push(`entronque 6 (${clave}): los autos de ese movimiento circulan fuera de toda calle dibujada; el entronque con la QRO 200 no tiene calles de OSM equivalentes`); ok = true; }
      if (!ok) { fuera++; const porClave = (fuera_[clave] = (fuera_[clave] || 0) + 1); if (ejemplos.length < 6 && porClave < 3) { let dm = 1e9, qm = ""; for (const b of A) { const d = dPunto(w, b.pts); if (d < dm) { dm = d; qm = b.k + " " + b.id; } } ejemplos.push(`${esc} t=${t} ${clave} en (${w[0].toFixed(0)},${w[1].toFixed(0)}), ${calzada(w).toFixed(0)} m del eje, calle más cercana a ${dm.toFixed(1)} m (${qm})`); } }
    }
  }
}
}
console.log("\nAutos laterales vistos (muestras 1 s, 3 escenarios):"); for (const k of Object.keys(conteo).sort()) console.log("  " + k.padEnd(22) + conteo[k]);
console.log(`autos fuera de toda calle dibujada: ${fuera} de ${total}`, JSON.stringify(fuera_));
if (fuera) console.log("  ejemplos: " + ejemplos.join("\n            "));
if (fuera > 0) fallos.push(`${fuera} muestras de autos (${(100 * fuera / total).toFixed(1)} %) fuera de toda calle dibujada; ejemplos: ${ejemplos.join("; ")}`);
// 4b) accesos del lado este: la boca de cada acceso debe tener su rebaje de banqueta pavimentado, y su línea de alto debe caer sobre calle dibujada
{
  const sim = new Sim({ escenario: "semana", coordinar: true });
  const bocas = A.filter(x => x.k === "boca");
  for (const o of sim.acc) for (const [modo, L] of [["entra", o.ent], ["sale", o.sal]]) {
    if (!L) continue;
    const u = modo === "entra" ? L.stopU : (L.path.find(q => q[0] >= 13.4) || L.path[L.path.length - 1])[2], [x, z, r] = sim.pose(L, u, null), w = aMundo(x, z, r);
    const conBoca = bocas.some(b => dPunto(w, b.pts) < b.w / 2 + 0.3), enCalle = A.some(b => b.k !== "boca" && dPunto(w, b.pts) < (b.w || 6) / 2 + 0.3);
    if (!conBoca && !enCalle) fallos.push(`acceso s=${Math.round(o.a.s)} ${modo}: su línea de alto no cae sobre ninguna calle ni rebaje dibujado`);
    if (!conBoca) fallos.push(`acceso s=${Math.round(o.a.s)} ${modo}: sin rebaje de banqueta pavimentado en la boca`);
  }
  console.log("\naccesos del lado este: " + sim.acc.length + " (con rebaje: " + sim.acc.filter(o => (o.ent || o.sal)).length + ")");
}
// 5) continuidad: recorre cada carril lateral y de bahía de 0,25 en 0,25 m con todas sus variantes (giro, rama de llegada, rama de salida); no debe haber saltos ni giros bruscos
{
  const sim = new Sim({ escenario: "semana", coordinar: true, semilla: 20261214 });
  const { nVariantes } = await import("../src/lateral.js");
  let peorPaso = 0, peorGiro = 0, donde = "", dondeG = "", n = 0;
  for (const L of sim.lanes) {
    if (L.tipo !== "lat" && L.tipo !== "izq" && L.tipo !== "acc") continue;
    const l = L.tipo === "lat" ? LATERALES[L.idx] : null;
    const movs = L.movs ? Object.keys(L.movs) : [undefined], vias = l && nVariantes(l.c, l.lado) ? [...Array(nVariantes(l.c, l.lado)).keys()] : [null];
    for (const mov of movs) for (const via of vias) for (const r2 of [0.01, 0.51, 0.99]) for (const seq of L.tipo === "izq" ? [0, 1, 2, 3] : [0]) {
      const car = { mov, via, r2: L.tipo === "lat" ? r2 : undefined, seq: L.tipo === "izq" ? seq : undefined, dir: L.dir };
      let prev = null;
      for (let u = 0; u <= L.len; u += 0.25) {
        const [x, z, r] = sim.pose(L, u, car), w = poseLateral(L, x, z, car) || [...aMundo(x, z, r)];
        if (prev) {
          const paso = dist(w, prev), dr = Math.abs(((w[2] - prev[2] + Math.PI * 3) % (2 * Math.PI)) - Math.PI);
          if (paso > peorPaso) { peorPaso = paso; donde = `${L.tipo} ${L.tipo === "acc" ? "acceso " + Math.round(ACCESOS[L.acc].s) + " " + L.modo : "c" + (L.c + 1) + (L.lado || "")} ${mov || ""} via${via} u=${u}`; }
          if (dr > peorGiro) { peorGiro = dr; dondeG = `${L.tipo} ${L.tipo === "acc" ? "acceso " + Math.round(ACCESOS[L.acc].s) + " " + L.modo : "c" + (L.c + 1) + (L.lado || "")} ${mov || ""} via${via} u=${u}`; }
        }
        prev = w; n++;
      }
    }
  }
  console.log(`\ncontinuidad: ${n} poses; paso máximo por 0,25 m de avance = ${peorPaso.toFixed(2)} m (${donde}); giro máximo por paso = ${(peorGiro * 180 / Math.PI).toFixed(0)}° (${dondeG})`);
  if (peorPaso > 0.6) fallos.push(`salto de posición de ${peorPaso.toFixed(2)} m en ${donde}`);
  if (peorGiro > 0.45) fallos.push(`giro brusco de ${(peorGiro * 180 / Math.PI).toFixed(0)}° entre poses vecinas en ${dondeG}`);
}
console.log("cintas dibujadas: " + A.length + " (laterales " + A.filter(x => x.k === "lat").length + ")");
console.log(filas.join("\n"));
if (fallos.length) { console.log("\nFALLAS (" + fallos.length + "):"); for (const f of fallos) console.log("  - " + f); process.exit(1); }
console.log("\nOK: todas las calles dibujadas empalman");
