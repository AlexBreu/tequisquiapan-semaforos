import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { construirMundo, ambiente, Z } from "./world.js";
import { Sim, S, NOMBRES, BRIDGE_S, DOM0, DOM1 } from "./sim.js";
import { SimView } from "./simview.js";
import { aMundo3, giro } from "./marco.js";
import { PLANES } from "./plans.js";

const $ = id => document.getElementById(id);
const fmt = (x, d = 0) => Number(x).toFixed(d).replace(".", ",");
const movil = matchMedia("(max-width: 760px)").matches;

// ---------------------------------------------------------------- renderer y cámara
const canvas = $("lienzo");
// sin WebGL (navegador o equipo antiguo) la página no puede dibujar el 3D: se muestra una explicación y el enlace al estudio
{ const gl = document.createElement("canvas"); if (!(gl.getContext("webgl2") || gl.getContext("webgl"))) {
  document.body.innerHTML = '<div style="max-width:520px;margin:12vh auto;padding:0 20px;font:16px/1.5 system-ui,sans-serif;color:#e9eef5"><h1 style="font-size:22px">Este navegador no puede mostrar el 3D</h1><p>La maqueta necesita WebGL y aquí no está disponible. Prueba con otro navegador, o abre el estudio con los datos y los cálculos, que no lo necesita.</p><p><a style="color:#45d6ff" href="../estudio/">Abrir el estudio →</a></p><img alt="La curva del primer cruce en la maqueta" style="width:100%;border-radius:10px;margin-top:10px" src="capturas/01-curva-y-escenografia.png"></div>';
  document.body.style.background = "#0b1118"; throw new Error("WebGL no disponible");
} }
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
const OPC_REF = { coordinar: false, deteccion: false, preempcion: false, peaton: false, puente: true, anticipado: false };
const OPC_PRO = { coordinar: true, deteccion: true, preempcion: true, peaton: true, puente: true, anticipado: true };   // el recorrido empieza con el puente de hoy
const A = nuevaEscena(), B = nuevaEscena();
const simRef = new Sim(Object.assign({ escenario: "semana" }, OPC_REF));
const simPro = new Sim(Object.assign({ escenario: "semana" }, OPC_PRO));
const vRef = new SimView(A.e, simRef, mundo), vPro = new SimView(B.e, simPro, mundo);
const sims = [simRef, simPro];
simRef.avanzar(120); simPro.avanzar(120);                      // arranque con tránsito ya circulando

const est = { vista: "pro", velocidad: 1, ing: false, etiquetas: true, auto: false, esc: "semana", cruceSel: 2, pausa: false, tour: null, seguir: null };

// ---------------------------------------------------------------- cámaras
// Vistas en el marco recto de la simulación (x lateral, z = -chainage); irA las apoya sobre la curva real
const VISTAS = {
  general: { p: [-110, 120, 120], t: [0, 0, -380], n: "Vista general", r: true, v: { p: [-40, 150, 260], t: [0, 0, -420] } },
  todo: { p: [-120, 330, 330], t: [0, 0, -640], n: "Todo el tramo", r: true, v: { p: [-30, 420, 560], t: [0, 0, -700] } },
  enlace: { p: [90, 95, -250], t: [0, 0, -540], n: "Enlace entre controladores", v: { p: [28, 105, -190], t: [0, 0, -500] } },
  c1: { p: [95, 34, 150], t: [0, 2, -10], n: "La curva del primer cruce" },
  c2: { p: [-95, 42, -218], t: [0, 3, -300], n: "Cruce 2 y puente" },
  c3: { p: [75, 34, -330], t: [0, 2, -440], n: "Centro: cruces 2 y 3", v: { p: [24, 28, -250], t: [0, 0, -420] } },
  antesdespues: { p: [75, 34, -330], t: [0, 2, -440], n: "Antes y después", v: { p: [16, 17, -284], t: [2, 0, -378] } },
  c6: { p: [120, 55, -1130], t: [0, 4, -1233], n: "Entronque QRO 200", v: { p: [58, 62, -1075], t: [0, 2, -1215] } },
  puente: { p: [-52, 22, -205], t: [0, 4, -255], n: "Puente peatonal", v: { p: [4, 24, -160], t: [0, 3, -282] } },
  poste: { p: [14, 8.5, -420], t: [-4, 1, -470], n: "Cámara del poste" },
  flecha: { p: [7, 5.2, -408], t: [1.75, 5.2, -430], n: "Flecha de izquierda" },
  boton: { p: [27, 5, -290], t: [12.4, 1.6, -314], n: "Botón peatonal" },
  refugio: { p: [-24, 8, -296], t: [0, 0.6, -316], n: "Refugio del camellón", v: { p: [-18, 13, -280], t: [0, 0, -318] } },
  lazos: { p: [26, 17, -392], t: [4, 1, -432], n: "Lazos y cámaras" },
  dosCruces: { p: [-85, 40, -300], t: [0, 2, -382], n: "Carranza y Juárez" },
};
// Vistas "rectas": el marco recto se apoya en la línea entre el cruce 1 y el 6, no en la curva (para las panorámicas)
const R0 = aMundo3(0, 0, 0), R1 = aMundo3(0, 0, -1233), RL = Math.hypot(R1[0] - R0[0], R1[2] - R0[2]);
const RT = [(R1[0] - R0[0]) / RL, (R1[2] - R0[2]) / RL];
const aRecta = d => new THREE.Vector3(R0[0] + RT[0] * -d[2] + -RT[1] * d[0], d[1], R0[2] + RT[1] * -d[2] + RT[0] * d[0]);
const aMundoV = (d, recta = false) => recta ? aRecta(d) : new THREE.Vector3(...aMundo3(d[0], d[1], d[2]));
let tween = null;
// en pantallas angostas (celular vertical) la cámara se aleja para que quepa el ancho de la calle
// VIS: alto (px CSS) de la zona del 3D que queda libre arriba de la tarjeta del recorrido en celular vertical
let VIS = innerHeight;
function proporcionVista() { const w = innerWidth, h = innerHeight; return (w < h && est.vista === "cmp") ? w / (VIS / 2) : (w < h ? w / VIS : w / h); }
function irA(v, seg = 2.4) {
  let d = typeof v === "string" ? VISTAS[v] : v;
  const asp = proporcionVista(), vert = innerWidth < innerHeight && d.v;          // en vertical, las panorámicas de todo el tramo usan su variante alargada
  const dd = vert ? Object.assign({}, d, d.v) : d;
  const t1 = aMundoV(dd.t, d.r), p1 = aMundoV(dd.p, d.r);
  const f = !vert && asp < 1.3 ? Math.min(2.4, 1.3 / asp) : 1;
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
cam.position.copy(aMundoV(VISTAS.todo.p, true)); ctl.target.copy(aMundoV(VISTAS.todo.t, true)); ctl.update();
setTimeout(() => irA("todo", 0.01), 0);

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
$("t-anticipado").onclick = () => conmutar("anticipado");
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
$("b-panel").onclick = () => { if (est.tour) tourLibre(); else document.body.classList.toggle("panel-cerrado"); };
$("b-pausa").onclick = () => { est.pausa = !est.pausa; $("b-pausa").textContent = est.pausa ? "▶" : "❚❚"; };
tog("t-coordinar", true); tog("t-deteccion", true); tog("t-peaton", true); tog("t-preempcion", true); tog("t-anticipado", true); tog("t-puente", true); tog("t-etq", true); tog("t-sombras", renderer.shadowMap.enabled);
$("t-puente").textContent = "Puente peatonal: se queda";
chip("esc", "semana"); chip("vista", "pro"); chip("vel", 1); chip("cruce", 2);
if (movil) document.body.classList.add("panel-cerrado");
actualizaTextos();

// ---------------------------------------------------------------- recorrido guiado
// Cada paso fija un estado completo (escenario, capa de ingeniería, vista, puente), así se puede ir y volver sin sorpresas.
function fijar(o = {}) {
  if ((o.esc || "semana") !== est.esc) fijarEscenario(o.esc || "semana");
  est.ing = !!o.ing; syncIng();
  const v = o.vista || "pro"; if (est.vista !== v) ponerVista(v);
  const pu = o.puente === undefined ? true : o.puente; if (simPro.opts.puente !== pu) conmutar("puente", pu);
}
const BOTON_Z = Z(S[1] - 6) + 1.9;
const PASOS_TODOS = [
  { t: "Bienvenido a Tequisquiapan", v: "todo", o: {},
    d: "Esta maqueta muestra una propuesta ciudadana para los 6 semáforos de la carretera de acceso norte (MEX-120). La curva, las calles y el paso superior vienen de OpenStreetMap. Las casas y los comercios se generan sobre esa trama: no son los reales. Dura unos 6 minutos; puedes saltarla cuando quieras." },
  { t: "El tramo: 6 semáforos en 1,2 km", v: "todo", o: {},
    d: "De sur a norte: Niños Héroes, V. Carranza, Juárez Poniente, Lucio Blanco, Á. Obregón y el entronque con la QRO 200. Carranza y Juárez están a solo 117 m: sus colas se tocan, por eso deben decidir juntos." },
  { t: "La curva del primer cruce", v: "c1", o: {}, marca: { pos: [0, 10, 55], txt: "Curva de unos 60°" },
    d: "Viniendo de San Juan del Río, la carretera gira antes del primer semáforo. Está dibujada con la geometría real del mapa. Este primer cruce es un entronque en T: Niños Héroes llega solo por el oriente y del otro lado sigue una plaza, no una calle. Según el mapa, aquí solo hay bahía de izquierda hacia el sur, y los autos de Niños Héroes giran a la derecha, hacia el norte. En los cruces 3 y 4 hay en los dos sentidos y en los demás, hacia el norte." },
  { t: "Cada cruce tiene flecha de izquierda", v: "flecha", o: {}, marca: { pos: [1.75, 7.4, -430], txt: "Flecha de izquierda" },
    d: "Por testimonio ciudadano (por confirmar con un cronómetro), el orden hoy es: flecha de izquierda del norte y del sur a la vez, rojo corto, verde de frente en los dos sentidos, todo rojo y, al final, la calle lateral. Las bahías vienen del mapa." },
  { t: "Piden la flecha con un lazo", v: "flecha", o: { ing: true }, marca: { pos: [1.75, 1.5, -426], txt: "Lazo de la bahía" },
    d: "Un lazo en el pavimento detecta que hay autos esperando para girar. Si la bahía está vacía, el controlador se salta la flecha y devuelve el verde a la carretera. Y si solo un sentido pide la flecha, la recibe junto con su verde de paso: ese sentido no se detiene, la flecha se quita en unos segundos y el otro sentido arranca después." },
  { t: "Lazos y cámaras", v: "lazos", o: { ing: true }, marca: { pos: [11, 9, -431], txt: "Cámara" },
    d: "Rectángulos azules: lazos de presencia y de conteo. Conos: el campo de visión de las cámaras de los postes. Ven la fila, cuentan autos y avisan cuándo la calle lateral queda vacía. Es una ilustración del equipo propuesto, no un resultado del cálculo." },
  { t: "Los semáforos se hablan", v: "enlace", o: { ing: true }, marca: { pos: [18.5, 6, -S[2] + 4], txt: "Reloj maestro (cruce 3)" },
    d: "Cada gabinete está enlazado por radio o fibra. El cruce 3 hace de reloj maestro y manda la hora a los demás en cada ciclo (esferas azules). Así comparten ciclo y desfases. Cuando uno decide algo importante, como una ambulancia, avisa a los demás." },
  { t: "La onda verde", v: "c3", o: {},
    d: "Los desfases del estudio hacen que un pelotón que sale con verde encuentre verde en el siguiente cruce. En el diagrama espacio-tiempo, las franjas verdes se desplazan de un cruce al siguiente y las líneas de los autos las siguen con menos paradas: en el mejor caso, cerca de 1 de cada 8 pasa sin detenerse. El ámbar es la flecha de izquierda." , diag: true },
  { t: "Cada cruce decide solo", v: "c3", o: { ing: true },
    d: "El controlador sigue el plan del estudio, pero si no hay nadie en la calle lateral salta esa fase y regresa el verde a la carretera. Si la fila lateral se vacía antes, la termina antes. Así nadie espera verde sin autos." },
  { t: "El puente de hoy", v: "puente", o: {}, marca: { pos: [0, 10, Z(BRIDGE_S)], txt: "Puente peatonal (ubicación aproximada)" },
    d: "Este puente queda del lado de San Juan del Río, antes de V. Carranza, y obliga a subir y bajar rampas. Con rampas accesibles, el estudio estima un recorrido de 234 a 379 m: de 4,8 a 7,1 veces el tiempo de cruzar a nivel (con una espera escalonada ideal, que es un supuesto). Según el autor, la parada del camión está del lado este, y muchos estudiantes cruzan por abajo, entre los autos, y se exponen (testimonio, sin medir). La ubicación es aproximada: falta una foto o medidas." },
  { t: "Sin puente, con fase peatonal", v: "puente", o: { puente: false },
    d: "Se retira el puente y se sustituye por una fase peatonal a nivel, con botón y refugio (los dos pasos siguientes). Así el cruce vuelve a ser corto y directo. Retirarlo depende de la SICT (la carretera es federal) y de un conteo previo de quién lo usa realmente." },
  { t: "El botón peatonal", v: "boton", o: { puente: false }, marca: { pos: [12.4, 2.2, BOTON_Z], txt: "Botón peatonal" },
    f() { pulsarBoton(1); setTimeout(() => pulsarBoton(1), 5000); },
    d: "Un peatón pulsa el botón: la luz azul indica que la llamada quedó registrada. El controlador la atiende en el siguiente cruce de fases, sin cortar el verde de golpe: avance peatonal, luego intermitente y después alto." },
  { t: "Cruzar en dos etapas", v: "refugio", o: { puente: false }, marca: { pos: [0, 2.6, -316], txt: "Refugio del camellón" },
    f() { pulsarBoton(1); setTimeout(() => pulsarBoton(1), 4000); },
    d: "El camellón sirve de refugio: el peatón cruza media calle, espera ahí protegido y termina en la siguiente ventana. Esto evita exponerse entre autos y mantiene corto el avance peatonal. El desfase entre las dos mitades aún hay que diseñarlo con el controlador." },
  { t: "Ambulancia: el aviso", v: "general", o: { ing: true, puente: false }, dur: 15, f() { ambulancia(0); },
    d: "La ambulancia sale con su equipo de aviso. Cada controlador recibe la señal y se prepara. La cámara la sigue: arrastra la vista cuando quieras soltarla. Las esferas rojas son el aviso viajando entre cruces." },
  { t: "Ambulancia: abren el paso", v: null, o: { ing: true, puente: false }, dur: 14,
    d: "Antes de que llegue, cada controlador termina su fase, da amarillo y todo rojo, y abre el verde de la carretera. Los autos del carril interior se orillan. Pasada la ambulancia, la coordinación se recupera en el siguiente ciclo." },
  { t: "El entronque con la QRO 200", v: "c6", o: { puente: false }, marca: { pos: "paso", txt: "Paso superior (QRO 200)" },
    d: "Aquí el paso superior de la QRO 200 cruza por encima de la carretera, con la traza real del mapa. Abajo, el entronque tiene dos cruces a nivel a 23 m uno del otro y, según el mapa, bahía de izquierda hacia el norte. Es el cruce más cargado y el que fija el ciclo del corredor. Un testimonio habla de flechas también en los conectores; la maqueta no las dibuja." },
  { t: "Antes y después", v: "antesdespues", o: { vista: "cmp", puente: false },
    d: "Misma demanda y mismos autos en ambos lados. Referencia (arriba o izquierda): semáforos sin coordinar, sin detección ni prioridad; no es el estado actual, que no se ha medido. Propuesta (abajo o derecha): onda verde, lazos y prioridad." },
  { t: "Fin de semana", v: "general", o: { esc: "finde", puente: false },
    d: "Con flecha de izquierda, el fin de semana queda al límite. Sin fase peatonal cabe con un ciclo largo, de 115 s (saturación 0,94). Con fase peatonal en dos etapas y un tope de 60 s de espera (un supuesto), se satura: 1,11, y la fila crece. Con un tope de 90 s cabe con el mismo ciclo (0,94). Cuánta espera se tolera al peatón decide el resultado." },
  { t: "Día de feria o puente", v: "todo", o: { esc: "feria", puente: false },
    d: "Con la demanda de una feria o un puente largo la saturación sube a 1,6. Ahí los semáforos no bastan: hace falta gestión de tránsito, que este estudio no analiza." },
  { t: "Ahora te toca a ti", v: "general", o: { puente: false }, final: true,
    d: "Recorre la carretera en «Tu trayecto»: un mismo auto con y sin la propuesta. O prueba el botón peatonal, manda una ambulancia, cambia la demanda o compara antes y después. Todo vive en el panel. Los números del estudio y los supuestos están en el estudio completo.",
    dm: "Recorre la carretera en «Trayecto»: un mismo auto con y sin la propuesta, en entre semana, fin de semana o feria. Los números del estudio y sus supuestos están en «Estudio»." },
];
// en celular se omiten los pasos que no caben bien en pantalla vertical (a petición de Alex) y dos conservan el encuadre sin desplazar
const OMITIR_MOVIL = ["El puente de hoy", "Sin puente, con fase peatonal", "El botón peatonal", "Cruzar en dos etapas", "El entronque con la QRO 200", "Antes y después"];
for (const p of PASOS_TODOS) if (["La curva del primer cruce", "Piden la flecha con un lazo"].includes(p.t)) p.sinDespl = true;
const PASOS = PASOS_TODOS.filter(p => !(movil && OMITIR_MOVIL.includes(p.t)));
function syncIng() { tog("t-ing", est.ing); document.body.classList.toggle("ing", est.ing); }
const durPaso = p => p.dur || Math.max(10, Math.min(22, p.d.length / 16 + 3));
function tourIr(n) {
  if (n < 0 || n >= PASOS.length) return tourSalir();
  const p = PASOS[n];
  est.tour = { n, t: 0, dur: durPaso(p), pausa: est.tour ? est.tour.pausa : false };
  document.body.classList.add("en-tour"); $("tour").classList.add("v");
  $("tour-t").textContent = `${n + 1}/${PASOS.length} · ${p.t}`; $("tour-d").textContent = (movil && p.dm) || p.d;
  $("tour-sig").textContent = p.final ? "Explorar" : "Siguiente →";
  $("tour-pausa").textContent = est.tour.pausa ? "▶" : "❚❚";
  document.body.classList.toggle("final", !!p.final);
  document.body.classList.toggle("diag", !!p.diag);
  est.seguir = null;
  fijar(p.o);
  if (p.v) irA(p.v, 2.8); else if (!est.seguir) { /* sigue a la ambulancia */ }
  if (p.f) p.f();
  if (!p.v) { const s = est.vista === "ref" ? simRef : simPro; if (s.ambs.length) est.seguir = { dir: s.ambs[0].dir, sim: s }; }
}
function tourSalir() {
  est.tour = null; $("tour").classList.remove("v"); document.body.classList.remove("en-tour", "final", "diag");
  if (movil) document.body.classList.add("panel-cerrado");
}
function tourLibre() { tourSalir(); document.body.classList.remove("panel-cerrado"); }
$("b-tour").onclick = () => tourIr(0);
$("tour-sig").onclick = () => { if (est.tour.n >= PASOS.length - 1) tourLibre(); else tourIr(est.tour.n + 1); };
$("tour-ant").onclick = () => tourIr(Math.max(0, est.tour.n - 1));
$("tour-x").onclick = tourSalir;
$("tour-libre").onclick = tourLibre;
$("tour-pausa").onclick = () => { est.tour.pausa = !est.tour.pausa; $("tour-pausa").textContent = est.tour.pausa ? "▶" : "❚❚"; };
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight" && est.tour) tourIr(est.tour.n + 1);
  if (e.key === "ArrowLeft" && est.tour) tourIr(Math.max(0, est.tour.n - 1));
  if (e.key === "Escape") { tourSalir(); if (TR.on) trayectoSalir(); $("modal").classList.remove("v"); }
  if (e.key === " ") { e.preventDefault(); $("b-pausa").click(); }
});

// ---------------------------------------------------------------- etiquetas 3D
const ETQ = [];
function etiqueta(texto, pos, clase = "") {
  const d = document.createElement("div"); d.className = "etq " + clase; d.textContent = texto; $("etqs").appendChild(d);
  ETQ.push({ d, pos: aMundoV(pos), solo: clase });
  return ETQ[ETQ.length - 1];
}
NOMBRES.forEach((n, i) => etiqueta(`${i + 1} · ${n}`, [0, 15, Z(S[i])], "cruce"));
etiqueta("Puente peatonal actual (ubicación aproximada)", [0, 10, Z(BRIDGE_S)], "puente");
etiqueta("Controlador maestro", [18.5, 6, Z(S[2]) + 4], "ing");
etiqueta("Lazos y cámaras", [11, 9, Z(S[2] - 9)], "ing");
PASOS.forEach((p, n) => {
  if (!p.marca) return;
  let pos = p.marca.pos;
  const e = etiqueta(p.marca.txt, pos === "paso" ? [0, 0, 0] : pos, "co");
  e.paso = n;
  if (pos === "paso") { const q = mundo.userData.paso; if (q) e.pos.set(q.c[0], 15, q.c[1]); }
});
function proyectar(dest) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const cmp = est.vista === "cmp";
  for (const e of ETQ) {
    const ver = e.solo === "co" ? (est.tour && est.tour.n === e.paso) : est.etiquetas && !(est.tour && (movil || e.solo !== "cruce")) && (e.solo !== "ing" || est.ing) && (e.solo !== "puente" || simRef.opts.puente && est.vista !== "pro" || simPro.opts.puente || est.vista === "ref");
    PROY.copy(e.pos).project(cam);
    if (e.solo !== "co" && cam.position.distanceTo(e.pos) > 650 && est.vista !== "ref") { e.d.style.display = "none"; continue; }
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
      cx.fillStyle = h0[k][1] === 2 ? "rgba(255,159,67,.9)" : h0[k][1] ? "rgba(40,224,106,.85)" : "rgba(220,60,50,.55)";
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
  if (ct.tieneBahia && p.Gi > 0) segs.push(["Flecha izq.", p.Gi, "#ff9f43"], ["Amar.", p.y1, "#ffc21f"], ["Todo rojo", p.ar1, "#d03a30"]);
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
  const estados = { MG: "verde carretera", MY: "amarillo carretera", MR: "todo rojo", LG: "verde lateral", LY: "amarillo lateral", LR: "todo rojo", AG: "flecha de izquierda", AY: "amarillo de la flecha", AR: "todo rojo" };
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

// ---------------------------------------------------------------- tu trayecto
// Un mismo auto (misma llegada, largo y velocidad libre) cruza los 6 semáforos en la referencia y en la propuesta; la cámara lo sigue en cada lado.
const TR = { on: false, fase: "elige", d: 0, vel: 2, velAntes: 1, hist: [], t: 0, ref: { pos: new THREE.Vector3(), tgt: new THREE.Vector3(), ini: false }, pro: { pos: new THREE.Vector3(), tgt: new THREE.Vector3(), ini: false } };
const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const paradas = n => n + (n === 1 ? " parada" : " paradas");
function trayPanel(t, d, botones) {
  $("tray-t").textContent = t; $("tray-d").textContent = d;
  $("tray-f").innerHTML = botones.map(b => b.br ? '<span class="br"></span>' : `<button class="btn ${b.p ? "princ " : ""}sel" data-tr="${b.a}">${b.t}</button>`).join("");
  $("tray").classList.add("v");
}
function trayectoAbrir() {
  if (est.tour) tourSalir();
  if (!TR.on) TR.velAntes = est.velocidad;
  TR.on = true; TR.fase = "elige";
  document.body.classList.add("trayecto"); document.body.classList.remove("tr-activo");
  trayMenu();
}
const ESC_NOMBRE = { semana: "Entre semana", finde: "Fin de semana", feria: "Feria o puente" };
function trayMenu() {
  const vert = innerWidth < innerHeight;
  trayPanel("Tu trayecto", vert ? "El mismo auto cruza los 6 semáforos sin coordinar (arriba) y con la propuesta (abajo). Elige cuándo y desde dónde sales." : "Un auto cruza los 6 semáforos y lo ves a la vez con semáforos sin coordinar (izquierda) y con la propuesta (derecha): mismo auto, misma llegada. Elige cuándo y desde dónde sales.",
    [...Object.entries(ESC_NOMBRE).map(([k, t]) => ({ a: "e:" + k, t, p: est.esc === k })), { br: 1 },
     { a: "n", t: "🚗 San Juan del Río → Tequisquiapan" }, { a: "s", t: "🚗 Tequisquiapan → San Juan del Río" }, { br: 1 }, { a: "x", t: "Salir" }]);
}
function trayectoIniciar(d) {
  TR.d = d; TR.fase = "corre"; TR.t = 0; document.body.classList.remove("tr-res");
  for (const s of sims) s.seguirViaje(d, 2);
  ponerVista("cmp"); ctl.enabled = false; tween = null; est.seguir = null; est.pausa = false; est.velocidad = TR.vel;
  TR.ref.ini = TR.pro.ini = false;
  document.body.classList.add("tr-activo"); for (const v of [vRef, vPro]) v.escalaBrillo(0.5); puenteVidrio(true);
  trayPanel("En camino", innerWidth < innerHeight ? "El cono amarillo es tu auto, el mismo en los dos lados." : "El cono amarillo marca tu auto. Es el mismo en los dos lados: sale al mismo tiempo y va a la misma velocidad libre.",
    [{ a: "vel", t: "Velocidad ×" + TR.vel }, { a: "x", t: "Salir" }]);
}
// el paso superior de la QRO 200 queda a media transparencia mientras sigues al auto: si no, tapa la cámara cuando pasa por debajo
function puenteVidrio(on) { const m = mundo.userData.matPuente; if (!m) return; m.transparent = on; m.opacity = on ? 0.22 : 1; m.depthWrite = !on; m.needsUpdate = true; }
function trayectoSalir() {
  TR.on = false; TR.fase = "elige";
  document.body.classList.remove("trayecto", "tr-activo", "tr-res"); $("tray").classList.remove("v"); for (const v of [vRef, vPro]) v.escalaBrillo(1); puenteVidrio(false);
  ctl.enabled = true; est.velocidad = TR.velAntes; chip("vel", est.velocidad);
  for (const s of sims) { s.tray = null; s.trayObj = null; }
  ponerVista("pro"); irA("general", 1.5);
  if (movil) document.body.classList.add("panel-cerrado");
}
function trayectoResultado() {
  const a = simRef.tray, b = simPro.tray, libre = simRef.main[TR.d][0].len / a.v0;
  const tA = a.fin - a.t0, tB = b.fin - b.t0, ahorro = tA - tB;
  TR.hist.push(ahorro);
  const prom = TR.hist.reduce((x, y) => x + y, 0) / TR.hist.length;
  const txt = `${ESC_NOMBRE[est.esc]}. Sin ningún semáforo: ${mmss(libre)}. Referencia: ${mmss(tA)} (${paradas(a.paradas)}). Propuesta: ${mmss(tB)} (${paradas(b.paradas)}). `
    + (ahorro >= 1 ? `Con la propuesta llegas ${Math.round(ahorro)} s antes. ` : ahorro <= -1 ? `Esta vez la propuesta tardó ${Math.round(-ahorro)} s más. ` : "Esta vez llegan casi juntos. ")
    + `Un solo auto no es un promedio: cambia con cada llegada.` + (TR.hist.length > 1 ? ` Promedio de tus ${TR.hist.length} trayectos: ${prom >= 0 ? "la propuesta llega" : "la propuesta tarda"} ${Math.abs(Math.round(prom))} s ${prom >= 0 ? "antes" : "más"}.` : "")
    + (est.esc === "feria" ? " En feria el corredor ya está saturado con o sin propuesta: ahí los semáforos solos no bastan." : "")
    + ` La referencia son semáforos sin coordinar ni detectar, con desfases sorteados (el sorteo más cercano al promedio de 24): no es el estado actual de Tequisquiapan.`;
  document.body.classList.add("tr-res");
  trayPanel("Llegaste", txt, [{ a: "otro", t: "Otro trayecto", p: 1 }, { a: "cambia", t: "Cambiar de sentido" }, { a: "x", t: "Salir" }]);
}
$("tray-f").onclick = e => {
  const a = e.target.closest("[data-tr]"); if (!a) return;
  const k = a.dataset.tr;
  if (k.startsWith("e:")) { fijarEscenario(k.slice(2)); trayMenu(); }
  else if (k === "n") trayectoIniciar(0); else if (k === "s") trayectoIniciar(1);
  else if (k === "otro") trayectoIniciar(TR.d);
  else if (k === "cambia") trayectoIniciar(1 - TR.d);
  else if (k === "vel") { TR.vel = TR.vel === 1 ? 2 : TR.vel === 2 ? 4 : TR.vel === 4 ? 8 : 1; est.velocidad = TR.vel; a.textContent = "Velocidad ×" + TR.vel; }
  else if (k === "x") trayectoSalir();
};
$("b-tray").onclick = trayectoAbrir; $("tour-tray").onclick = trayectoAbrir;
function hudTray(sim, el) {
  const c = sim.tray;
  if (!c || !c.lane) { el.textContent = "Esperando que salga…"; return; }
  const fin = c.fin !== undefined, t = (fin ? c.fin : sim.t) - c.t0;
  el.innerHTML = `${fin ? "✔" : "⏱"} ${mmss(t)} · ${paradas(c.paradas)}${fin ? "" : ` <small>${Math.min(99, Math.round(100 * c.u / c.lane.len))} %</small>`}`;
}
// cámara que persigue al auto: 17 m atrás, 6,5 m arriba, mirando 18 m adelante
function persigue(P, vista, dt) {
  const pt = vista.poseTray(), c = vista.sim.tray;
  if (!pt) {
    if (!P.ini) { const e = TR.d === 0 ? [6, 11, -DOM0 + 36] : [-6, 11, -DOM1 - 36], m = TR.d === 0 ? [0, 1.5, -DOM0 - 24] : [0, 1.5, -DOM1 + 24]; P.pos.copy(aMundoV(e)); P.tgt.copy(aMundoV(m)); P.ini = true; }
    return;
  }
  if (c.fin !== undefined && P.ini) return;
  const fx = -Math.sin(pt.rot), fz = -Math.cos(pt.rot);
  // más alto y más atrás que antes: así no queda dentro de un cabezal de semáforo ni detrás de un auto o del puente; en celular vertical, aún más (la mitad de pantalla es angosta)
  const alto = innerWidth < innerHeight ? [23, 12.5, 15] : [19, 9, 17];
  const dp = new THREE.Vector3(pt.X - fx * alto[0], alto[1], pt.Z - fz * alto[0]), dt2 = new THREE.Vector3(pt.X + fx * alto[2], 0.6, pt.Z + fz * alto[2]);
  if (!P.ini || P.pos.distanceTo(dp) > 120) { P.pos.copy(dp); P.tgt.copy(dt2); P.ini = true; }
  else { P.pos.lerp(dp, 1 - Math.exp(-dt * 4)); P.tgt.lerp(dt2, 1 - Math.exp(-dt * 7)); }
}
function trayectoTick(dt) {
  if (!TR.on || TR.fase === "elige") return;
  persigue(TR.ref, vRef, dt); persigue(TR.pro, vPro, dt);
  ctl.target.copy(TR.pro.tgt);
  TR.t += dt;
  if (TR.t > 0.2) {
    TR.t = 0; hudTray(simRef, $("tr-a")); hudTray(simPro, $("tr-b"));
    if (TR.fase === "corre" && simRef.tray && simPro.tray && simRef.tray.fin !== undefined && simPro.tray.fin !== undefined) { TR.fase = "listo"; trayectoResultado(); }
  }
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
function tick(dtReal) {
  if (!est.pausa) {
    acum += dtReal * est.velocidad; let n = 0;
    while (acum >= 0.1 && n < 40) { simRef.paso(0.1); simPro.paso(0.1); acum -= 0.1; n++; }
    if (acum > 1) acum = 0;
  }
  aplicaTween(dtReal);
  trayectoTick(dtReal);
  // cámara que acompaña a la ambulancia
  if (est.seguir) {
    const s = est.seguir.sim, a = s.ambs[0];
    if (!a) { est.seguir = null; }
    else {
      const [x, z] = s.pose(s.main[a.dir][0], a.u);
      const sg = a.dir === 0 ? 1 : -1;
      camSeg.copy(aMundoV([x - 18, 15, z + sg * 34])); cam.position.lerp(camSeg, 0.08);
      ctl.target.lerp(aMundoV([x, 1.5, z - sg * 18]), 0.12);
    }
  }
  ctl.update();
  // la luz con sombras acompaña al objetivo de la cámara
  for (const e of [A, B]) { e.sol.position.set(ctl.target.x - 260, 210, ctl.target.z - 380 + 380 * 0); e.sol.target.position.copy(ctl.target); e.sol.target.updateMatrixWorld(); }
  if (est.tour) {
    const tr = est.tour, ultimo = PASOS[tr.n].final;
    if (!tr.pausa && !est.pausa && !ultimo) tr.t += dtReal;
    $("tour-barra").style.width = (ultimo ? 100 : Math.min(100, tr.t / tr.dur * 100)) + "%";
    if (tr.t > tr.dur && !ultimo) tourIr(tr.n + 1);
  }
}
const camTray = P => { if (TR.on && TR.fase !== "elige" && P.ini) { cam.position.copy(P.pos); cam.lookAt(P.tgt); } };   // en «tu trayecto» cada mitad tiene su propia cámara
function cuadro(ahora) {
  requestAnimationFrame(cuadro);
  const dtReal = Math.min(0.1, (ahora - ultimo) / 1000); ultimo = ahora;
  tick(dtReal);
  vRef.actualizar(simRef.t, dtReal, false); vPro.actualizar(simPro.t, dtReal, est.ing || TR.on);   // la referencia no tiene lazos, cámaras ni enlace: la capa solo va en la propuesta (y siempre en «Tu trayecto»)
  const w = renderer.domElement.width, h = renderer.domElement.height, vert = w < h, dpr = h / innerHeight;
  let vis = h;
  const tarjeta = est.tour ? $("tour") : TR.on ? $("tray") : null;
  if (vert && tarjeta) vis = Math.max(h * 0.3, Math.min(h, tarjeta.getBoundingClientRect().top * dpr - 8 * dpr));   // sobre la tarjeta del recorrido o del trayecto
  VIS = vis / dpr; document.body.style.setProperty("--vis", VIS + "px");
  if (est.vista === "cmp") {
    renderer.setScissorTest(true); cam.clearViewOffset();
    if (w < h) {   // celular vertical: referencia arriba, propuesta abajo, las dos sobre la tarjeta
      const ph = vis / 2; cam.aspect = w / ph; cam.updateProjectionMatrix();
      renderer.setViewport(0, h - ph, w, ph); renderer.setScissor(0, h - ph, w, ph); camTray(TR.ref); renderer.render(A.e, cam);
      renderer.setViewport(0, h - 2 * ph, w, ph); renderer.setScissor(0, h - 2 * ph, w, ph); camTray(TR.pro); renderer.render(B.e, cam);
    } else {
      renderer.setViewport(0, 0, w / 2, h); renderer.setScissor(0, 0, w / 2, h); cam.aspect = w / 2 / h; cam.updateProjectionMatrix(); camTray(TR.ref); renderer.render(A.e, cam);
      renderer.setViewport(w / 2, 0, w / 2, h); renderer.setScissor(w / 2, 0, w / 2, h); camTray(TR.pro); renderer.render(B.e, cam);
    }
    renderer.setScissorTest(false);
  } else {
    renderer.setViewport(0, 0, w, h); cam.aspect = w / h;
    if (vert && vis < h - 2 && !(est.tour && PASOS[est.tour.n].sinDespl)) cam.setViewOffset(w, h, 0, (h - vis) / 2, w, h); else cam.clearViewOffset();   // el objetivo queda centrado en la zona libre
    cam.updateProjectionMatrix();
    renderer.render(est.vista === "ref" ? A.e : B.e, cam);
  }
  proyectar();
  metT += dtReal; diagT += dtReal;
  if (metT > 0.5) { metT = 0; metricas(); dibujaControlador(est.vista === "ref" ? simRef : simPro); }
  if (diagT > 0.1) { diagT = 0; dibujaDiagrama(est.vista === "ref" ? simRef : simPro); }
}
requestAnimationFrame(cuadro);
if (!/[?&]libre/.test(location.search)) setTimeout(() => tourIr(0), 900);
function correr(seg, dt = 0.1) { for (let t = 0; t < seg; t += dt) tick(dt); }
window.__demo = { TR, trayectoAbrir, trayectoIniciar, trayectoSalir, correr, stats: mundo.userData.stats, PASOS, tourLibre, tourSalir, simRef, simPro, est, irA, ponerVista, ambulancia, tourIr, fijarEscenario, conmutar, cam, ctl, pulsarBoton, refrescar() { metricas(); const s = est.vista === "ref" ? simRef : simPro; dibujaControlador(s); dibujaDiagrama(s); } };
