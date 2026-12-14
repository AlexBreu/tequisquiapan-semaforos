import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { construirMundo, ambiente, Z } from "./world.js";
import { Sim, S, NOMBRES, BRIDGE_S, DOM0, DOM1 } from "./sim.js";
import { SimView } from "./simview.js";
import { PLANES } from "./plans.js";

const $ = id => document.getElementById(id);
const fmt = (x, d = 0) => Number(x).toFixed(d).replace(".", ",");
const movil = matchMedia("(max-width: 760px)").matches;

// ---------------------------------------------------------------- renderer y cámara
const canvas = $("lienzo");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, movil ? 1.5 : 2));
renderer.shadowMap.enabled = !movil; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const cam = new THREE.PerspectiveCamera(42, 1, 1.5, 7000);
const ctl = new OrbitControls(cam, canvas);
ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.maxPolarAngle = Math.PI * 0.49; ctl.minDistance = 8; ctl.maxDistance = 2600;
ctl.screenSpacePanning = false;

// ---------------------------------------------------------------- escenas y simulaciones
const mundo = construirMundo();
function nuevaEscena() {
  const e = new THREE.Scene(); const sol = ambiente(e, "tarde"); e.add(mundo.clone(true)); return { e, sol };
}
const OPC_REF = { coordinar: false, deteccion: false, preempcion: false, peaton: false, puente: true };
const OPC_PRO = { coordinar: true, deteccion: true, preempcion: true, peaton: true, puente: false };
const A = nuevaEscena(), B = nuevaEscena();
const simRef = new Sim(Object.assign({ escenario: "semana" }, OPC_REF));
const simPro = new Sim(Object.assign({ escenario: "semana" }, OPC_PRO));
const vRef = new SimView(A.e, simRef, mundo), vPro = new SimView(B.e, simPro, mundo);
const sims = [simRef, simPro];
simRef.avanzar(120); simPro.avanzar(120);                      // arranque con tránsito ya circulando

const est = { vista: "pro", velocidad: 1, ing: false, etiquetas: true, auto: false, esc: "semana", cruceSel: 2, pausa: false, tour: null, seguir: null };

// ---------------------------------------------------------------- cámaras
const VISTAS = {
  general: { p: [-95, 110, 150], t: [0, 0, -350], n: "Vista general" },
  todo: { p: [-70, 300, 330], t: [0, 0, -640], n: "Todo el tramo" },
  c2: { p: [-95, 42, -218], t: [0, 3, -300], n: "Cruce 2 y puente" },
  c3: { p: [75, 34, -330], t: [0, 2, -440], n: "Centro: cruces 2 y 3" },
  c6: { p: [120, 55, -1130], t: [0, 4, -1233], n: "Entronque QRO 200" },
  puente: { p: [-38, 20, -250], t: [0, 5, -285], n: "Puente peatonal" },
  poste: { p: [14, 8.5, -420], t: [-4, 1, -470], n: "Cámara del poste" },
};
let tween = null;
// en pantallas angostas (celular vertical) la cámara se aleja para que quepa el ancho de la calle
function proporcionVista() { const w = innerWidth, h = innerHeight; return (w < h && est.vista === "cmp") ? w / (h / 2) : w / h; }
function irA(v, seg = 2.4) {
  const d = typeof v === "string" ? VISTAS[v] : v;
  const t1 = new THREE.Vector3(...d.t), p1 = new THREE.Vector3(...d.p);
  const asp = proporcionVista(), f = asp < 1.3 ? Math.min(2.4, 1.3 / asp) : 1;
  if (f > 1) p1.sub(t1).multiplyScalar(f).add(t1);
  tween = { t: 0, dur: seg, p0: cam.position.clone(), t0: ctl.target.clone(), p1, t1 };
  est.seguir = null;
}
function aplicaTween(dt) {
  if (!tween) return;
  tween.t += dt; const k = Math.min(1, tween.t / tween.dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  cam.position.lerpVectors(tween.p0, tween.p1, e); ctl.target.lerpVectors(tween.t0, tween.t1, e);
  if (k >= 1) tween = null;
}
canvas.addEventListener("pointerdown", () => { tween = null; if (est.seguir) est.seguir = null; });
cam.position.set(...VISTAS.general.p); ctl.target.set(...VISTAS.general.t); ctl.update();
setTimeout(() => { if (innerWidth < innerHeight) irA("general", 0.01); }, 0);

// ---------------------------------------------------------------- UI
function chip(grupo, valor) { for (const b of document.querySelectorAll(`[data-g="${grupo}"]`)) b.classList.toggle("on", b.dataset.v === String(valor)); }
function tog(id, on) { $(id).classList.toggle("on", !!on); $(id).setAttribute("aria-pressed", on ? "true" : "false"); }

function fijarEscenario(k) {
  est.esc = k;
  for (const s of sims) { s.opts.escenario = k; if (!(s === simPro && est.auto)) s.cambiarPlan(k); }
  chip("esc", k); actualizaTextos();
}
function conmutar(opcion, valor) {
  const v = valor ?? !simPro.opts[opcion];
  simPro.opts[opcion] = v;
  if (opcion === "coordinar") simPro.reaplicar();
  tog("t-" + opcion, v);
  if (opcion === "puente") $("t-puente").textContent = v ? "Puente peatonal: se queda" : "Puente peatonal: se retira";
  if (!simPro.opts.peaton && opcion === "peaton") for (const c of simPro.ctrls) { c.pedCall = false; c.pedAct = false; }
}
function pulsarBoton(i = est.cruceSel - 1) {
  if (i === 5) { mensaje("El entronque con la QRO 200 no tiene cruce peatonal en el modelo."); return; }
  const s = vista() === "ref" ? simRef : simPro;
  if (!s.opts.peaton) mensaje("Sin fase peatonal: el peatón espera un hueco entre los autos.");
  s.nuevoPeaton(i);
}
const vista = () => est.vista;
function mensaje(t, ms = 3500) {
  const el = $("aviso"); el.textContent = t; el.classList.add("v"); clearTimeout(mensaje.h); mensaje.h = setTimeout(() => el.classList.remove("v"), ms);
}
function ambulancia(dir) {
  for (const s of sims) s.lanzarAmbulancia(dir);
  const s = est.vista === "ref" ? simRef : simPro;
  est.seguir = { dir, sim: s }; tween = null;
  mensaje("Ambulancia en camino " + (dir === 0 ? "hacia el norte" : "hacia el sur") + ". Arrastra la vista para soltar la cámara.", 5000);
}
function ponerVista(v) {
  est.vista = v; chip("vista", v);
  document.body.classList.toggle("comparar", v === "cmp"); onResize();
  actualizaTextos();
}
function actualizaTextos() {
  const p = PLANES[simPro.planKey];
  $("plan-info").textContent = `Plan activo: ${p.nombre} · ciclo ${p.C} s`;
  $("flujo-info").textContent = `Demanda simulada: ${fmt(PLANES[est.esc].qNB)} veh/h hacia el norte, ${fmt(PLANES[est.esc].qSB)} hacia el sur`;
}

// enlaces de la barra
for (const b of document.querySelectorAll("[data-g]")) b.addEventListener("click", () => {
  const g = b.dataset.g, v = b.dataset.v;
  if (g === "esc") fijarEscenario(v);
  if (g === "vista") ponerVista(v);
  if (g === "vel") { est.velocidad = +v; chip("vel", v); }
  if (g === "cam") irA(v);
  if (g === "cruce") { est.cruceSel = +v; chip("cruce", v); }
});
$("t-coordinar").onclick = () => conmutar("coordinar");
$("t-deteccion").onclick = () => conmutar("deteccion");
$("t-peaton").onclick = () => conmutar("peaton");
$("t-preempcion").onclick = () => conmutar("preempcion");
$("t-puente").onclick = () => conmutar("puente");
$("t-auto").onclick = () => { est.auto = !est.auto; simPro.opts.auto = est.auto; tog("t-auto", est.auto); if (!est.auto) simPro.cambiarPlan(est.esc); };
$("t-ing").onclick = () => { est.ing = !est.ing; tog("t-ing", est.ing); document.body.classList.toggle("ing", est.ing); };
$("t-etq").onclick = () => { est.etiquetas = !est.etiquetas; tog("t-etq", est.etiquetas); };
$("t-sombras").onclick = () => { renderer.shadowMap.enabled = !renderer.shadowMap.enabled; tog("t-sombras", renderer.shadowMap.enabled); for (const e of [A.e, B.e]) e.traverse(o => { if (o.material) o.material.needsUpdate = true; }); };
$("b-amb-n").onclick = () => ambulancia(0);
$("b-amb-s").onclick = () => ambulancia(1);
$("b-boton").onclick = () => pulsarBoton();
$("b-info").onclick = () => $("modal").classList.add("v");
$("modal-x").onclick = () => $("modal").classList.remove("v");
$("b-panel").onclick = () => document.body.classList.toggle("panel-cerrado");
$("b-pausa").onclick = () => { est.pausa = !est.pausa; $("b-pausa").textContent = est.pausa ? "▶" : "❚❚"; };
tog("t-coordinar", true); tog("t-deteccion", true); tog("t-peaton", true); tog("t-preempcion", true); tog("t-puente", false); tog("t-etq", true); tog("t-sombras", renderer.shadowMap.enabled);
$("t-puente").textContent = "Puente peatonal: se retira";
chip("esc", "semana"); chip("vista", "pro"); chip("vel", 1); chip("cruce", 2);
if (movil) document.body.classList.add("panel-cerrado");
actualizaTextos();

// ---------------------------------------------------------------- recorrido guiado
const PASOS = [
  { t: "El tramo", d: "Seis semáforos en 1,2 km de la carretera de acceso norte. Carranza y Juárez Poniente están a solo 117 m: sus colas se tocan, por eso deben decidir juntos.", v: "general", f() { fijarEscenario("semana"); est.ing = false; syncIng(); ponerVista("pro"); } },
  { t: "Detectan", d: "Lazos en el pavimento (rectángulos) y cámaras en los postes (conos) ven la fila, cuentan autos y cuándo la calle lateral queda vacía. Ilustración del equipo propuesto, no un resultado del cálculo.", v: "c3", f() { est.ing = true; syncIng(); } },
  { t: "Hablan entre sí", d: "El cruce 3 hace de reloj maestro y manda la hora a los demás en cada ciclo (esferas cian). Todos comparten el mismo ciclo y los desfases calculados en el estudio: así nace la onda verde.", v: "general", f() { est.ing = true; syncIng(); } },
  { t: "Deciden", d: "Cada controlador sigue el plan del estudio, pero si no hay nadie en la calle lateral salta esa fase y devuelve el verde a la carretera. Si la fila lateral se vacía, la termina antes.", v: "c3", f() { est.ing = true; syncIng(); } },
  { t: "Botón peatonal", d: "Al pulsar, la llamada se registra (luz azul), el controlador abre el avance peatonal dentro de la fase lateral y el refugio del camellón permite cruzar en dos etapas.", v: "c2", f() { est.ing = false; syncIng(); pulsarBoton(1); setTimeout(() => pulsarBoton(1), 4000); } },
  { t: "Sin puente", d: "El puente actual obliga a un recorrido de unos 200 m con rampas. Se retira y se cambia por esa fase peatonal a nivel. Retirarlo depende de la SICT y de un conteo previo de quién lo usa.", v: "puente", f() { conmutar("puente", false); } },
  { t: "Ambulancia", d: "El aviso viaja por la red y cada controlador abre el verde de la carretera antes de que llegue la ambulancia. Después recupera la coordinación en el siguiente ciclo.", v: "general", f() { est.ing = true; syncIng(); ambulancia(0); } },
  { t: "Antes y después", d: "Misma demanda y mismos autos en ambos lados. Izquierda: semáforos sin coordinar, sin detección ni prioridad (referencia, no es el estado actual). Derecha: la propuesta.", v: "c3", f() { est.ing = false; syncIng(); ponerVista("cmp"); } },
  { t: "Día de feria", d: "Con la demanda de un puente o feria el corredor se satura aun con los mejores tiempos (saturación 1,19 en el estudio). Ahí hace falta gestión de tráfico, no solo semáforos.", v: "general", f() { fijarEscenario("feria"); } },
];
function syncIng() { tog("t-ing", est.ing); document.body.classList.toggle("ing", est.ing); }
function tourIr(n) {
  if (n < 0 || n >= PASOS.length) { return tourSalir(); }
  est.tour = { n, t: 0 }; const p = PASOS[n];
  $("tour").classList.add("v"); $("tour-t").textContent = `${n + 1}/${PASOS.length} · ${p.t}`; $("tour-d").textContent = p.d;
  p.f(); irA(p.v, 2.8);
}
function tourSalir() { est.tour = null; $("tour").classList.remove("v"); }
$("b-tour").onclick = () => tourIr(0);
$("tour-sig").onclick = () => tourIr(est.tour.n + 1);
$("tour-ant").onclick = () => tourIr(Math.max(0, est.tour.n - 1));
$("tour-x").onclick = tourSalir;
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight" && est.tour) tourIr(est.tour.n + 1);
  if (e.key === "ArrowLeft" && est.tour) tourIr(Math.max(0, est.tour.n - 1));
  if (e.key === "Escape") { tourSalir(); $("modal").classList.remove("v"); }
  if (e.key === " ") { e.preventDefault(); $("b-pausa").click(); }
});

// ---------------------------------------------------------------- etiquetas 3D
const ETQ = [];
function etiqueta(texto, pos, clase = "") {
  const d = document.createElement("div"); d.className = "etq " + clase; d.textContent = texto; $("etqs").appendChild(d);
  ETQ.push({ d, pos: new THREE.Vector3(...pos), solo: clase });
}
NOMBRES.forEach((n, i) => etiqueta(`${i + 1} · ${n}`, [0, 15, Z(S[i])], "cruce"));
etiqueta("Puente peatonal actual (ubicación aproximada)", [0, 10, Z(BRIDGE_S)], "puente");
etiqueta("Controlador maestro", [18.5, 6, Z(S[2]) + 4], "ing");
etiqueta("Lazos y cámaras", [11, 9, Z(S[2] - 9)], "ing");
function proyectar(dest) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const cmp = est.vista === "cmp";
  for (const e of ETQ) {
    const ver = est.etiquetas && (e.solo !== "ing" || est.ing) && (e.solo !== "puente" || simRef.opts.puente && est.vista !== "pro" || simPro.opts.puente || est.vista === "ref");
    PROY.copy(e.pos).project(cam);
    const ok = ver && PROY.z < 1 && PROY.z > -1;
    e.d.style.display = ok ? "" : "none";
    if (!ok) continue;
    const ancho = cmp ? w / 2 : w;
    const x = (PROY.x * 0.5 + 0.5) * ancho, y = (-PROY.y * 0.5 + 0.5) * h;
    e.d.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
    e.d.style.opacity = Math.max(0.15, 1 - Math.max(0, PROY.z - 0.985) * 60);
  }
}
const PROY = new THREE.Vector3();

// ---------------------------------------------------------------- diagrama espacio-tiempo
const cv = $("diag"), cx = cv.getContext("2d");
function dibujaDiagrama(sim) {
  const dpr = Math.min(devicePixelRatio, 2), w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, w, h);
  const T = 160, t1 = sim.t + 8, t0 = t1 - T, pl = 28, pr = 6, pt = 20, pb = 14;
  const X = t => pl + (t - t0) / T * (w - pl - pr), Y = s => h - pb - (s + 20) / (1233 + 40) * (h - pt - pb);
  cx.fillStyle = "rgba(10,16,24,.0)"; cx.fillRect(0, 0, w, h);
  // bandas del verde de la carretera por cruce
  sim.ctrls.forEach((c, i) => {
    const y = Y(i === 5 ? 1233 : S[i]);
    let h0 = c.hist.slice(); h0.push([sim.t + 1, c.estado === "MG" ? 1 : 0]);
    for (let k = 0; k < h0.length - 1; k++) {
      const a = Math.max(h0[k][0], t0), b = Math.min(h0[k + 1][0], t1); if (b <= a) continue;
      cx.fillStyle = h0[k][1] ? "rgba(40,224,106,.85)" : "rgba(220,60,50,.55)";
      cx.fillRect(X(a), y - 2.5, Math.max(1, X(b) - X(a)), 5);
    }
    cx.fillStyle = "#c8d3e0"; cx.font = "10px 'IBM Plex Mono', monospace"; cx.textAlign = "right"; cx.fillText(String(i + 1), pl - 6, y + 3.5);
  });
  // trayectorias muestreadas
  cx.lineWidth = 1;
  for (const z of sim.trazas) {
    if (z.pts.length < 2) continue;
    cx.strokeStyle = z.dir === 0 ? "rgba(255,255,255,.7)" : "rgba(130,190,255,.7)"; cx.beginPath();
    z.pts.forEach((p, k) => { const x = X(p[0]), y = Y(p[1]); if (k) cx.lineTo(x, y); else cx.moveTo(x, y); });
    cx.stroke();
  }
  for (const a of sim.ambs) if (a.tr && a.tr.length > 1) { cx.strokeStyle = "#ff3a2e"; cx.lineWidth = 2.4; cx.beginPath(); a.tr.forEach((p, k) => { const x = X(p[0]), y = Y(p[1]); if (k) cx.lineTo(x, y); else cx.moveTo(x, y); }); cx.stroke(); }
  if (sim.ultimaAmb && sim.t - sim.ultimaAmb.t < 100) { const a = sim.ultimaAmb; cx.strokeStyle = "rgba(255,58,46,.8)"; cx.lineWidth = 2.4; cx.beginPath(); a.tr.forEach((p, k) => { const x = X(p[0]), y = Y(p[1]); if (k) cx.lineTo(x, y); else cx.moveTo(x, y); }); cx.stroke(); }
  cx.fillStyle = "#9fb0c3"; cx.font = "10px 'IBM Plex Mono', monospace"; cx.textAlign = "left";
  cx.fillText("−160 s", pl, h - 3); cx.textAlign = "right"; cx.fillText("ahora", w - pr, h - 3);
  cx.strokeStyle = "rgba(255,255,255,.35)"; cx.beginPath(); cx.moveTo(X(sim.t), pt); cx.lineTo(X(sim.t), h - pb); cx.stroke();
}

// ---------------------------------------------------------------- panel de controlador y métricas
const cvC = $("anillo"), cxC = cvC.getContext("2d");
function dibujaControlador(sim) {
  const i = est.cruceSel - 1, ct = sim.ctrls[i], p = ct.plan, C = ct.C;
  const dpr = Math.min(devicePixelRatio, 2), w = cvC.clientWidth, h = cvC.clientHeight;
  if (cvC.width !== Math.round(w * dpr)) { cvC.width = Math.round(w * dpr); cvC.height = Math.round(h * dpr); }
  cxC.setTransform(dpr, 0, 0, dpr, 0, 0); cxC.clearRect(0, 0, w, h);
  const nL = ct.nLat, gl = p.Gl / nL;
  const segs = [["Verde carretera", p.Gm, "#28e06a"], ["Amarillo", p.y1, "#ffc21f"], ["Todo rojo", p.ar1, "#d03a30"]];
  for (let k = 0; k < nL; k++) segs.push([nL > 1 ? `Lateral ${k + 1}` : "Verde lateral", gl, "#5aa7ff"], ["Amar.", p.y2, "#ffc21f"], ["Todo rojo", p.ar2, "#d03a30"]);
  const x0 = 8, W = w - 16, yb = 26;
  let acc = 0;
  segs.forEach(([n, d, col]) => { cxC.fillStyle = col; cxC.globalAlpha = 0.9; cxC.fillRect(x0 + acc / C * W, yb, Math.max(1, d / C * W - 1), 22); cxC.globalAlpha = 1; acc += d; });
  // cabeza: posición actual dentro del ciclo del plan (origen = inicio del verde)
  const tau = (((sim.t - ct.off) % C) + C) % C;
  cxC.fillStyle = "#fff"; cxC.fillRect(x0 + tau / C * W - 1, yb - 8, 2.5, 38);
  cxC.fillStyle = "#9fb0c3"; cxC.font = "10px 'IBM Plex Mono', monospace"; cxC.textAlign = "left"; cxC.fillText(`0 s`, x0, 14); cxC.textAlign = "right"; cxC.fillText(`ciclo ${C} s`, x0 + W, 14);
  // fase peatonal
  if (i !== 5) {
    cxC.textAlign = "left"; cxC.fillStyle = "#9fb0c3"; cxC.fillText("Peatón: avance 7 s + intermitente (en el verde lateral)", x0, 70);
  }
  const estados = { MG: "verde carretera", MY: "amarillo carretera", MR: "todo rojo", LG: "verde lateral", LY: "amarillo lateral", LR: "todo rojo" };
  const ped = { DW: "ALTO", W: "AVANCE", F: "INTERMITENTE" }[ct.pedDisplay];
  $("ctl-estado").innerHTML = `<b>${NOMBRES[i]}</b><br>Estado: ${estados[ct.estado]} (${fmt(ct.tIn, 1)} s)<br>` +
    (i === 5 ? "Sin cruce peatonal en el entronque" : `Peatón: ${sim.opts.peaton ? ped : "sin fase"}${ct.pedCall ? " · llamada registrada" : ""}`) +
    `<br>Laterales saltados: ${ct.salto}${ct.preempt ? '<br><span class="rojo">PREEMPCIÓN ACTIVA</span>' : ""}`;
}
function metricas() {
  const a = simRef.stats(), b = simPro.stats();
  const fila = (n, x, y, d = 1, menorMejor = true, u = "", neutro = false) => {
    const dif = (x != null && y != null && x > 0) ? (y - x) / x * 100 : null;
    const cl = dif == null || neutro ? "" : (menorMejor ? dif < -2 : dif > 2) ? "bien" : (menorMejor ? dif > 2 : dif < -2) ? "mal" : "";
    return `<tr><td>${n}</td><td class="num">${x == null ? "–" : fmt(x, d) + u}</td><td class="num">${y == null ? "–" : fmt(y, d) + u}</td><td class="num ${cl}">${dif == null ? "" : (dif > 0 ? "+" : "") + fmt(dif, 0) + " %"}</td></tr>`;
  };
  const am = s => s.amb.length ? s.amb[s.amb.length - 1].t : null;
  $("met").innerHTML = "<tr><th></th><th class='num'>Ref.</th><th class='num'>Prop.</th><th class='num'>Δ</th></tr>" +
    fila("Demora por vehículo", a.demora, b.demora, 0, true, " s") + fila("Paradas por vehículo", a.paradas, b.paradas, 1) +
    fila("Pasan sin parar", a.sinParar * 100, b.sinParar * 100, 0, false, " %") +
    fila("Última ambulancia", am(a), am(b), 0, true, " s") +
    fila("Peatones que cruzan entre autos", a.expuestos, b.expuestos, 0) +
    fila("Peatones que suben al puente", a.puente, b.puente, 0, false, "", true) +
    fila("Peatón por el puente: tiempo total", a.tPuente, b.tPuente, 0, false, " s", true) +
    fila("Peatón a nivel: espera + cruce", a.tNivel, b.tNivel, 0, false, " s", true);
  const q = simPro.colas();
  $("colas").textContent = "Colas (m, sentido norte): " + q.map((c, i) => `${i + 1}: ${fmt(c[0], 0)}`).join(" · ");
  $("bit").innerHTML = simPro.bitacora.slice(0, 6).map(m => {
    const lab = m.tipo === "sync" ? "reloj" : m.tipo === "preempt" ? "prioridad" : m.tipo === "ped" ? "botón" : "plan";
    return `<li class="${m.tipo}"><span>${fmt(m.t, 0)} s</span> <b>${lab}</b> ${m.tipo === "ped" ? "cruce " + (m.de + 1) + ": " : m.tipo === "preempt" && m.de !== m.a ? "cruce " + (m.de + 1) + " → " + (m.a + 1) + ": " : m.tipo === "preempt" ? "cruce " + (m.de + 1) + ": " : ""}${m.texto}</li>`;
  }).join("");
  $("reloj").textContent = `${Math.floor(simPro.t / 60)}:${String(Math.floor(simPro.t % 60)).padStart(2, "0")}`;
}

// ---------------------------------------------------------------- bucle
function onResize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  document.body.classList.toggle("vert", w < h);
}
addEventListener("resize", onResize); onResize();
let ultimo = performance.now(), acum = 0, metT = 0, diagT = 0;
const camSeg = new THREE.Vector3();
function cuadro(ahora) {
  requestAnimationFrame(cuadro);
  const dtReal = Math.min(0.1, (ahora - ultimo) / 1000); ultimo = ahora;
  if (!est.pausa) {
    acum += dtReal * est.velocidad; let n = 0;
    while (acum >= 0.1 && n < 40) { simRef.paso(0.1); simPro.paso(0.1); acum -= 0.1; n++; }
    if (acum > 1) acum = 0;
  }
  aplicaTween(dtReal);
  // cámara que acompaña a la ambulancia
  if (est.seguir) {
    const s = est.seguir.sim, a = s.ambs[0];
    if (!a) { est.seguir = null; }
    else {
      const [x, z] = s.pose(s.main[a.dir][0], a.u);
      const sg = a.dir === 0 ? 1 : -1;
      camSeg.set(x - 18, 15, z + sg * 34); cam.position.lerp(camSeg, 0.08);
      ctl.target.lerp(new THREE.Vector3(x, 1.5, z - sg * 18), 0.12);
    }
  }
  ctl.update();
  // la luz con sombras acompaña al objetivo de la cámara
  for (const e of [A, B]) { e.sol.position.set(ctl.target.x - 260, 210, ctl.target.z - 380 + 380 * 0); e.sol.target.position.copy(ctl.target); e.sol.target.updateMatrixWorld(); }
  vRef.actualizar(simRef.t, dtReal, est.ing); vPro.actualizar(simPro.t, dtReal, est.ing);
  const w = renderer.domElement.width, h = renderer.domElement.height;
  if (est.vista === "cmp") {
    renderer.setScissorTest(true);
    if (w < h) {   // celular vertical: referencia arriba, propuesta abajo
      cam.aspect = w / (h / 2); cam.updateProjectionMatrix();
      renderer.setViewport(0, h / 2, w, h / 2); renderer.setScissor(0, h / 2, w, h / 2); renderer.render(A.e, cam);
      renderer.setViewport(0, 0, w, h / 2); renderer.setScissor(0, 0, w, h / 2); renderer.render(B.e, cam);
    } else {
      renderer.setViewport(0, 0, w / 2, h); renderer.setScissor(0, 0, w / 2, h); cam.aspect = w / 2 / h; cam.updateProjectionMatrix(); renderer.render(A.e, cam);
      renderer.setViewport(w / 2, 0, w / 2, h); renderer.setScissor(w / 2, 0, w / 2, h); renderer.render(B.e, cam);
    }
    renderer.setScissorTest(false);
  } else {
    renderer.setViewport(0, 0, w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
    renderer.render(est.vista === "ref" ? A.e : B.e, cam);
  }
  proyectar();
  metT += dtReal; diagT += dtReal;
  if (metT > 0.5) { metT = 0; metricas(); dibujaControlador(est.vista === "ref" ? simRef : simPro); }
  if (diagT > 0.1) { diagT = 0; dibujaDiagrama(est.vista === "ref" ? simRef : simPro); }
  if (est.tour) { est.tour.t += dtReal; $("tour-barra").style.width = Math.min(100, est.tour.t / 16 * 100) + "%"; if (est.tour.t > 16 && !est.pausa) tourIr(est.tour.n + 1); }
}
requestAnimationFrame(cuadro);
window.__demo = { simRef, simPro, est, irA, ponerVista, ambulancia, tourIr, fijarEscenario, conmutar, cam, ctl, pulsarBoton, refrescar() { metricas(); const s = est.vista === "ref" ? simRef : simPro; dibujaControlador(s); dibujaDiagrama(s); } };
