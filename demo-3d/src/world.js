// Escena estática: carretera, calles laterales, edificios, árboles, puente peatonal, paso superior de la QRO 200.
// Geometría tomada del estudio (distancias entre cruces); los edificios y árboles son relleno decorativo.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { S, LATERALES, LAT_LEN, BRIDGE_S, C6, rng32 } from "./sim.js";

export const Z = s => -s;                    // chainage (norte +) -> z del mundo

function pintar(g, hex) {
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  return g;
}
export class Acumulador {
  constructor() { this.l = []; }
  caja(w, h, d, x, y, z, hex, ry = 0, rx = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    if (rx) g.rotateX(rx);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z); return this.geo(g, hex);
  }
  geo(g, hex) { if (g.index) g = g.toNonIndexed(); this.l.push(pintar(g, hex)); return this; }
  malla(material, sombra = true) {
    const g = mergeGeometries(this.l, false);
    const m = new THREE.Mesh(g, material); m.castShadow = sombra; m.receiveShadow = true; return m;
  }
}

export const matEstatico = () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0.0, flatShading: true });
export const matMarca = () => new THREE.MeshBasicMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });

function plano(w, d, x, y, z, hex, A) {      // marca plana sobre el pavimento
  const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); g.translate(x, y, z); A.geo(g, hex);
}

export function construirMundo(opts = {}) {
  const raiz = new THREE.Group();
  const rnd = rng32(7);
  const R = (a, b) => a + (b - a) * rnd();
  const piso = new Acumulador(), marcas = new Acumulador(), edif = new Acumulador(), arboles = new Acumulador();
  const S0 = -170, S1 = 1233 + 190;                      // extremos del tramo dibujado
  const largo = S1 - S0, zc = Z((S0 + S1) / 2);

  // ---- terreno
  piso.caja(6000, 0.4, 6000, 0, -0.25, zc, 0x9cab6a);                   // pasto/campo
  for (let k = 0; k < 26; k++) {                                          // parcelas de campo y huertas
    const w = R(60, 220), d = R(60, 220), x = (rnd() < 0.5 ? -1 : 1) * R(130, 900), z = Z(R(-300, 1600));
    piso.caja(w, 0.06, d, x, -0.02 + k * 0.001, z, [0x8fa05f, 0xb3a46a, 0x7c9a55, 0xc2b27a, 0x86a063][k % 5]);
  }
  // ---- calzadas y camellón
  const ASF = 0x3b3f45, ASF2 = 0x43474d, ACERA = 0xbdb5a7, PASTO = 0x6f9242, CURB = 0xd6d0c4;
  piso.caja(7, 0.14, largo, 6.5, 0.07, zc, ASF);            // NB
  piso.caja(7, 0.14, largo, -6.5, 0.07, zc, ASF2);          // SB
  piso.caja(6.4, 0.3, largo, 0, 0.15, zc, CURB);            // camellón
  piso.caja(5.4, 0.12, largo, 0, 0.33, zc, PASTO);
  piso.caja(2.6, 0.26, largo, 11.4, 0.13, zc, ACERA);       // banquetas
  piso.caja(2.6, 0.26, largo, -11.4, 0.13, zc, ACERA);
  // franjas verdes tras la banqueta
  piso.caja(7, 0.2, largo, 16.2, 0.1, zc, 0x86a554);
  piso.caja(7, 0.2, largo, -16.2, 0.1, zc, 0x86a554);
  // marcas longitudinales: raya de carril discontinua, bordes
  for (const sg of [1, -1]) {
    for (let s = S0; s < S1; s += 9) plano(0.14, 3.6, sg * 6.5, 0.15, Z(s + 1.8), 0xf0efe8, marcas);
    plano(0.14, largo, sg * 3.15, 0.15, zc, 0xe8c43c, marcas);
    plano(0.14, largo, sg * 9.85, 0.15, zc, 0xf0efe8, marcas);
  }

  // ---- calles laterales y pasos de cebra
  const ADOQ = 0x8f7e6a;
  for (const [idx, l] of LATERALES.entries()) {
    const s = S[l.c] + l.sOff, sg = l.lado === "E" ? 1 : -1;
    piso.caja(LAT_LEN, 0.13, 8.2, sg * (10 + LAT_LEN / 2), 0.065, Z(s), ADOQ);
    piso.caja(LAT_LEN, 0.2, 2.2, sg * (10 + LAT_LEN / 2), 0.1, Z(s + 5.3), ACERA);
    piso.caja(LAT_LEN, 0.2, 2.2, sg * (10 + LAT_LEN / 2), 0.1, Z(s - 5.3), ACERA);
    for (let x = 0; x < LAT_LEN; x += 8) plano(3, 0.12, sg * (16 + x), 0.14, Z(s), 0xe8dfc9, marcas);
    // cebra lateral
    for (let k = -3; k <= 3; k++) plano(0.5, 3, sg * 14.8, 0.14, Z(s + k * 1.1), 0xf5f3ea, marcas);
  }
  // calles laterales sin semáforo (salidas): contexto visual
  for (const [c, sg] of [[0, -1], [2, -1], [3, -1], [4, -1], [1, 1]]) {
    const s = S[c];
    piso.caja(LAT_LEN, 0.13, 8.2, sg * (10 + LAT_LEN / 2), 0.065, Z(s), ADOQ);
    piso.caja(LAT_LEN, 0.2, 2.2, sg * (10 + LAT_LEN / 2), 0.1, Z(s + 5.3), ACERA);
    piso.caja(LAT_LEN, 0.2, 2.2, sg * (10 + LAT_LEN / 2), 0.1, Z(s - 5.3), ACERA);
  }
  // pasos peatonales en la carretera (cruces 1-5), uno a cada lado de la calle lateral
  for (let c = 0; c < 5; c++) {
    for (const off of [-6, 6]) {
      for (let x = -9.4; x <= 9.4; x += 1.1) if (Math.abs(x) > 3.3 || true) {
        if (Math.abs(x) < 3.2) continue;       // el camellón es refugio, sin cebra sobre el pasto
        plano(0.55, 3, x, 0.155, Z(S[c] + off), 0xf5f3ea, marcas);
      }
      piso.caja(3.4, 0.2, 3.4, 0, 0.45, Z(S[c] + off), 0xd0c8b8);        // isla refugio en el camellón
      plano(3.2, 3.2, 0, 0.56, Z(S[c] + off), 0x9aa0a6, marcas);
    }
    // líneas de alto
    plano(7, 0.45, 6.5, 0.15, Z(S[c] - 9), 0xf5f3ea, marcas);
    plano(7, 0.45, -6.5, 0.15, Z(S[c] + 9), 0xf5f3ea, marcas);
  }
  for (const sc of C6) {
    plano(7, 0.45, 6.5, 0.15, Z(sc - 9), 0xf5f3ea, marcas);
    plano(7, 0.45, -6.5, 0.15, Z(sc + 9), 0xf5f3ea, marcas);
  }

  // ---- edificios (relleno decorativo)
  const PAL = [0xe9d5a8, 0xd9a066, 0xcf6f55, 0xf1e8d6, 0xe6c15c, 0xc98e8a, 0xb9c8a4, 0xe3b98f];
  const TECHO = [0xa8503a, 0x8e4a38, 0x6f6a66, 0xb2623f];
  function casa(x, z, w, d, h, sg) {
    const col = PAL[Math.floor(rnd() * PAL.length)];
    edif.caja(w, h, d, x, h / 2, z, col);
    if (rnd() < 0.6) {                      // techo a dos aguas
      const t = new THREE.CylinderGeometry(0.01, 1, 1, 4, 1);    // pirámide base cuadrada
      t.rotateY(Math.PI / 4); t.scale(w * 0.76, 2.2, d * 0.76); t.translate(x, h + 1.1, z);
      edif.geo(t, TECHO[Math.floor(rnd() * TECHO.length)]);
    } else edif.caja(w + 0.4, 0.5, d + 0.4, x, h + 0.25, z, 0xdcd4c6);     // pretil
  }
  const ocupado = (s, x) => {
    // evita calles laterales y el paso superior
    for (const l of LATERALES) {
      const sg = l.lado === "E" ? 1 : -1;
      if (x * sg > 0 && Math.abs(s - (S[l.c] + l.sOff)) < 9) return true;
    }
    for (const c of [0, 1, 2, 3, 4]) if (Math.abs(s - S[c]) < 9) return true;
    if (Math.abs(s - 1233) < 30) return true;
    return false;
  };
  for (const sg of [1, -1]) {
    for (let fila = 0; fila < 3; fila++) {
      let s = S0 + R(0, 20);
      while (s < S1) {
        const w = R(10, 24), d = R(9, 16), h = R(4.5, fila === 0 ? 8 : 11);
        const x = sg * (22 + fila * 22 + R(0, 4) + d / 2);
        if (!ocupado(s + w / 2, x) && !ocupado(s, x) && !ocupado(s + w, x) && rnd() < (fila === 0 ? 0.86 : 0.7))
          casa(x, Z(s + w / 2), d, w, h, sg);
        s += w + R(1.5, 7);
      }
    }
  }
  // casas a lo largo de las calles laterales
  for (const l of LATERALES.concat([{ c: 0, lado: "W", sOff: 0 }, { c: 2, lado: "W", sOff: 0 }, { c: 3, lado: "W", sOff: 0 }, { c: 4, lado: "W", sOff: 0 }, { c: 1, lado: "E", sOff: 0 }])) {
    const sg = l.lado === "E" ? 1 : -1, s0 = S[l.c] + (l.sOff || 0);
    for (const lado of [1, -1]) {
      let x = 20 + R(0, 6);
      while (x < LAT_LEN + 10) {
        const w = R(9, 17), h = R(4, 7.5);
        casa(sg * (x + w / 2), Z(s0 + lado * (10.5 + R(0, 1.5) + 4)), w, 8, h, sg);
        x += w + R(1, 5);
      }
    }
  }

  // ---- árboles (camellón, banquetas y patios)
  function arbol(x, z, esc = 1) {
    const tr = new THREE.CylinderGeometry(0.22 * esc, 0.3 * esc, 2.6 * esc, 5); tr.translate(x, 1.3 * esc, z);
    arboles.geo(tr, 0x6b4a32);
    const verde = [0x4f8a3a, 0x5d9a43, 0x3f7a3a, 0x72a84a, 0x8b5fbf][Math.floor(rnd() * (rnd() < 0.12 ? 5 : 4))];  // algunas jacarandas
    const cp = new THREE.IcosahedronGeometry(2.2 * esc, 0); cp.scale(1, 0.85, 1); cp.translate(x, 3.7 * esc, z);
    arboles.geo(cp, verde);
    if (rnd() < 0.6) { const c2 = new THREE.IcosahedronGeometry(1.5 * esc, 0); c2.translate(x + R(-1, 1), 4.9 * esc, z + R(-1, 1)); arboles.geo(c2, verde); }
  }
  for (let s = S0; s < S1; s += R(11, 16)) {
    if (Math.abs(s - 1233) < 22) continue;
    let libre = true; for (const c of S) if (Math.abs(s - c) < 15) libre = false;
    if (libre) arbol(0, Z(s), 0.8);
    if (libre && rnd() < 0.8) arbol(13.6, Z(s + R(-3, 3)), R(0.9, 1.2));
    if (libre && rnd() < 0.8) arbol(-13.6, Z(s + R(-3, 3)), R(0.9, 1.2));
  }
  for (let k = 0; k < 220; k++) {                      // arbolado disperso en patios y campo
    const x = (rnd() < 0.5 ? -1 : 1) * R(20, 200), s = R(S0, S1);
    if (!ocupado(s, x)) arbol(x, Z(s), R(0.8, 1.6));
  }

  // ---- paso superior de la QRO 200 (decorativo) sobre el entronque
  const pas = new Acumulador();
  pas.caja(340, 1.3, 14, 0, 8.2, Z(1233), 0x9b9a96);
  pas.caja(340, 1.0, 0.5, 0, 9.2, Z(1233) + 7, 0xbbb8b0); pas.caja(340, 1.0, 0.5, 0, 9.2, Z(1233) - 7, 0xbbb8b0);
  for (const x of [-15.5, 0, 15.5]) pas.caja(2, 7.7, 5, x, 3.85, Z(1233), 0xa9a79f);
  for (const sg of [1, -1]) {                         // terraplenes de acceso
    const w = new THREE.BoxGeometry(150, 1.3, 14); w.rotateZ(sg * Math.atan2(8.2, 150)); w.translate(sg * (170 + 75 * Math.cos(Math.atan2(8.2, 150))), 4.1, Z(1233));
    pas.geo(w, 0x9b9a96);
  }
  raiz.add(pas.malla(matEstatico()));

  // ---- puente peatonal actual (ubicación aproximada, por confirmar) ----
  const puente = new THREE.Group();
  const pb = new Acumulador();
  const H = 6.2, ACERO = 0x6e7d8c, AMAR = 0xe3b63a;
  pb.caja(33, 0.35, 2.6, 0, H, Z(BRIDGE_S), ACERO);
  pb.caja(33, 1.1, 0.12, 0, H + 0.7, Z(BRIDGE_S) + 1.3, AMAR); pb.caja(33, 1.1, 0.12, 0, H + 0.7, Z(BRIDGE_S) - 1.3, AMAR);
  for (const x of [-11.2, 0, 11.2]) pb.caja(0.9, H, 0.9, x, H / 2, Z(BRIDGE_S), ACERO);
  for (const sg of [1, -1]) {
    const dz = 72, L = Math.hypot(dz, H), ang = -Math.atan2(H, dz);
    const cz = Z(BRIDGE_S + 36);
    const g1 = new THREE.BoxGeometry(2.6, 0.3, L); g1.rotateX(ang); g1.translate(sg * 16, H / 2, cz); pb.geo(g1, ACERO);
    for (const d of [-1.3, 1.3]) { const g2 = new THREE.BoxGeometry(0.12, 1.1, L); g2.rotateX(ang); g2.translate(sg * 16 + d, H / 2 + 0.7, cz); pb.geo(g2, AMAR); }
    for (let k = 0; k <= 8; k++) pb.caja(0.5, H * (1 - k / 8) * 0.95, 0.5, sg * 16, H * (1 - k / 8) / 2 * 0.95, Z(BRIDGE_S + 72 * k / 8) + 0, ACERO);
    // rellano del tablero a la rampa
    pb.caja(2.6, 0.3, 4, sg * 16, H, Z(BRIDGE_S) - 0, ACERO);
  }
  puente.name = "puente";
  puente.add(pb.malla(matEstatico()));
  raiz.add(puente);

  // ---- letrero de bienvenida
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 128;
  const cx = cv.getContext("2d");
  cx.fillStyle = "#2b5d3a"; cx.fillRect(0, 0, 512, 128); cx.strokeStyle = "#f3efe2"; cx.lineWidth = 6; cx.strokeRect(8, 8, 496, 112);
  cx.fillStyle = "#f3efe2"; cx.font = "700 46px 'Barlow Semi Condensed', Arial Narrow, sans-serif"; cx.textAlign = "center";
  cx.fillText("TEQUISQUIAPAN", 256, 62); cx.font = "500 26px 'IBM Plex Sans', Arial, sans-serif"; cx.fillText("Bienvenidos", 256, 100);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  const letrero = new THREE.Mesh(new THREE.PlaneGeometry(16, 4), new THREE.MeshBasicMaterial({ map: tx }));
  letrero.position.set(20, 6.2, Z(1100)); letrero.rotation.y = -Math.PI / 2 + 0.25 + Math.PI;
  const pat = new Acumulador(); pat.caja(0.4, 6, 0.4, 20, 3, Z(1100) - 7, 0x555555); pat.caja(0.4, 6, 0.4, 20, 3, Z(1100) + 7, 0x555555);
  raiz.add(pat.malla(matEstatico()), letrero);

  raiz.add(piso.malla(matEstatico(), false), marcas.malla(matMarca(), false), edif.malla(matEstatico()), arboles.malla(matEstatico()));
  return raiz;
}

// cielo degradado y lomas lejanas
export function ambiente(escena, hora = "tarde") {
  const cv = document.createElement("canvas"); cv.width = 8; cv.height = 256;
  const cx = cv.getContext("2d");
  const g = cx.createLinearGradient(0, 0, 0, 256);
  if (hora === "dia") { g.addColorStop(0, "#5f98d4"); g.addColorStop(0.62, "#b9d8ee"); g.addColorStop(1, "#f1e8d4"); }
  else { g.addColorStop(0, "#2d3f75"); g.addColorStop(0.35, "#7b82b3"); g.addColorStop(0.6, "#e9a98a"); g.addColorStop(0.78, "#f6cf93"); g.addColorStop(1, "#f6d9a8"); }
  cx.fillStyle = g; cx.fillRect(0, 0, 8, 256);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  escena.background = tex;
  escena.fog = new THREE.FogExp2(hora === "dia" ? 0xcfdfe9 : 0xe3b99a, 0.00055);
  const hemi = new THREE.HemisphereLight(hora === "dia" ? 0xbfd9ff : 0xb4b9e6, 0x8a7a55, 0.95); escena.add(hemi);
  const sol = new THREE.DirectionalLight(hora === "dia" ? 0xfff2d8 : 0xffc98a, 2.1);
  sol.position.set(-260, 210, -380); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); const sc = sol.shadow.camera; sc.left = -170; sc.right = 170; sc.top = 170; sc.bottom = -170; sc.near = 10; sc.far = 900;
  sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.6;
  escena.add(sol, sol.target);
  // lomas
  const lomas = new Acumulador(), r = rng32(11);
  for (let k = 0; k < 18; k++) {
    const a = (k / 18) * Math.PI * 2 + r() * 0.2, rad = 2300 + r() * 600;
    const g = new THREE.IcosahedronGeometry(260 + r() * 220, 1); g.scale(1, 0.36 + r() * 0.2, 1);
    g.translate(Math.cos(a) * rad, -20, -600 + Math.sin(a) * rad);
    lomas.geo(g, [0x7f8fa9, 0x8a9aae, 0x76876a][k % 3]);
  }
  const m = lomas.malla(new THREE.MeshLambertMaterial({ vertexColors: true, fog: true }), false); m.receiveShadow = false;
  escena.add(m);
  return sol;
}
