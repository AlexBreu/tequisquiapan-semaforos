// Parte dinámica de una simulación: vehículos, peatones, semáforos, ambulancia, puente y capa de ingeniería.
import * as THREE from "three";
import { Acumulador, Z } from "./world.js";
import { S, DOM0, DOM1, C6, LATERALES, LAT_LEN, LAT_STOP_X, LANE_X, STOP_BACK, BAHIAS, LEFT_X } from "./sim.js";
import { aMundo, aMundo3, P, giro } from "./marco.js";
import { rutasRelleno, poseRelleno } from "./relleno.js";
import { poseLateral } from "./lateral.js";

const SC = [S[0], S[1], S[2], S[3], S[4], 1233];             // centro de cada cruce (m)

const COLORES = [0xf2f0ea, 0xb9bfc7, 0x2d3036, 0xb8362d, 0x2f5f9e, 0xd8c7a0, 0x3f6b4b, 0xd98a2b];
const PROY = new THREE.Vector3();

function geoAuto() {
  const A = new Acumulador();
  A.caja(1.85, 0.62, 4.5, 0, 0.62, 0, 0xffffff);               // carrocería
  A.caja(1.62, 0.56, 2.3, 0, 1.18, 0.35, 0xffffff);            // cabina
  A.caja(1.66, 0.4, 2.0, 0, 1.2, 0.35, 0x1b2733);              // vidrios
  A.caja(1.86, 0.18, 4.52, 0, 0.36, 0, 0x4a4a4a);              // faldón
  for (const x of [-0.92, 0.92]) for (const z of [-1.4, 1.4]) A.caja(0.18, 0.62, 0.62, x, 0.31, z, 0x0e0e0e);   // llantas
  return A.l.length ? merge(A) : null;
}
function geoBus() {
  const A = new Acumulador();
  A.caja(2.5, 2.7, 9, 0, 1.75, 0, 0xffffff);
  A.caja(2.52, 0.9, 8.4, 0, 2.2, 0, 0x1b2733);
  A.caja(2.52, 0.3, 9.02, 0, 0.55, 0, 0x555555);
  for (const x of [-1.2, 1.2]) for (const z of [-3, 3]) A.caja(0.3, 0.9, 0.9, x, 0.45, z, 0x0e0e0e);
  return merge(A);
}
function geoLuces() {
  const A = new Acumulador();
  for (const x of [-0.7, 0.7]) { A.caja(0.34, 0.16, 0.08, x, 0.74, -2.27, 0xfff1c4); A.caja(0.34, 0.16, 0.08, x, 0.74, 2.27, 0xc0201c); }
  return merge(A);
}
function geoPeaton() {
  const A = new Acumulador();
  const c = new THREE.CylinderGeometry(0.2, 0.24, 1.05, 6); c.translate(0, 0.55, 0); A.geo(c, 0xffffff);
  const h = new THREE.SphereGeometry(0.17, 6, 5); h.translate(0, 1.32, 0); A.geo(h, 0xe0b48a);
  return merge(A);
}
function merge(A) { return A.malla(new THREE.MeshBasicMaterial()).geometry; }

const matCuerpo = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.25 });
const matLuz = new THREE.MeshBasicMaterial({ vertexColors: true });

const FLECHA = (() => {                                       // flecha hacia la izquierda del conductor (apunta a -x local)
  const f = new THREE.Shape();
  f.moveTo(-0.17, 0); f.lineTo(-0.03, 0.13); f.lineTo(-0.03, 0.055); f.lineTo(0.15, 0.055); f.lineTo(0.15, -0.055); f.lineTo(-0.03, -0.055); f.lineTo(-0.03, -0.13); f.closePath();
  return new THREE.ShapeGeometry(f);
})();
function lampara(color, flecha = false) {
  return new THREE.Mesh(flecha ? FLECHA : new THREE.CircleGeometry(0.16, 14), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
}
function brillo(color) {
  const cv = document.createElement("canvas"); cv.width = cv.height = 64;
  const x = cv.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(cv);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  sp.scale.set(2.6, 2.6, 1); return sp;
}
const ROJO = 0xff3a2e, AMAR = 0xffc21f, VERDE = 0x28e06a;
const APAG = { R: 0x3a0f0c, Y: 0x3a2d08, G: 0x0c2d18 };

export class SimView {
  constructor(escena, sim, mundo) {
    this.escena = escena; this.sim = sim; this.mundo = mundo;
    this.grupo = new THREE.Group(); escena.add(this.grupo);
    // ---- vehículos instanciados
    this.autos = new THREE.InstancedMesh(geoAuto(), matCuerpo, 1000); this.autos.castShadow = true;
    this.buses = new THREE.InstancedMesh(geoBus(), matCuerpo, 120); this.buses.castShadow = true;
    this.luces = new THREE.InstancedMesh(geoLuces(), matLuz, 1000);
    this.lucesB = new THREE.InstancedMesh(geoLuces(), matLuz, 120);
    this.peat = new THREE.InstancedMesh(geoPeaton(), matCuerpo, 160);
    for (const m of [this.autos, this.buses, this.luces, this.lucesB, this.peat]) { m.frustumCulled = false; m.count = 0; this.grupo.add(m); }
    this.freno = new THREE.InstancedMesh(new THREE.BoxGeometry(1.5, 0.22, 0.12), new THREE.MeshBasicMaterial({ color: 0xff2a1c }), 700);
    this.freno.count = 0; this.freno.frustumCulled = false; this.grupo.add(this.freno);
    // marcador del auto que se sigue en el modo «tu trayecto»: un cono amarillo y un haz de luz
    this.marca = new THREE.Group();
    const mAm = new THREE.MeshBasicMaterial({ color: 0xffd23f, depthTest: false, transparent: true, opacity: 0.95 });
    const cono = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.4, 4), mAm); cono.rotation.x = Math.PI; cono.position.y = 4.6; cono.renderOrder = 20;
    const haz = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.6, 6), new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0.45, depthTest: false })); haz.position.y = 2.4; haz.renderOrder = 19;
    this.marca.add(cono, haz); this.marca.visible = false; this.marca.frustumCulled = false; this.grupo.add(this.marca);
    const cols = COLORES.map(c => new THREE.Color(c));
    this.cols = cols;
    this.tmp = new THREE.Object3D(); this.c3 = new THREE.Color();
    this.pivotes = SC.map(sc => this.pivote(sc, this.grupo));
    this.construirSemaforos();
    this.construirAmbulancias();
    this.construirIngenieria();
    this.k = { puente: sim.opts.puente ? 1 : 0 };
  }
  // grupo que conserva las coordenadas del marco recto (x lateral, z = -s) pero apoyado sobre la curva real en el cruce de chainage sc
  pivote(sc, padre) {
    const o = new THREE.Group(), i = new THREE.Group(), p = P(0, sc);
    o.position.set(p[0], 0, p[1]); o.rotation.y = giro(sc); i.position.z = sc; o.add(i); padre.add(o);
    return i;
  }
  // ------------------------------------------------------------------ semáforos
  cabezal(x, y, z, ry, tipo) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry;
    const n = tipo === "P" ? 2 : 3;
    const caja = new THREE.Mesh(new THREE.BoxGeometry(0.42, n === 3 ? 1.25 : 0.85, 0.36), new THREE.MeshStandardMaterial({ color: 0x1c1f23, roughness: 0.7 }));
    caja.castShadow = true; g.add(caja);
    const lamps = [], glows = [];
    const cols = tipo === "P" ? ["R", "G"] : ["R", "Y", "G"];
    cols.forEach((c, i) => {
      const l = lampara(APAG[c], tipo === "A"); l.position.set(0, (n === 3 ? 0.4 : 0.22) - i * (n === 3 ? 0.4 : 0.44), 0.19); g.add(l);
      const gl = brillo(c === "R" ? ROJO : c === "Y" ? AMAR : VERDE); gl.position.copy(l.position); gl.position.z += 0.08; gl.visible = false; g.add(gl);
      lamps.push(l); glows.push(gl);
    });
    // visera
    const vis = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.3), caja.material); vis.position.set(0, (n === 3 ? 0.66 : 0.46), 0.2); g.add(vis);
    g.userData = { lamps, glows, tipo };
    return g;
  }
  construirSemaforos() {
    this.heads = [];              // { g, c, cab, tipo }
    const postes = SC.map(() => new Acumulador());
    const add = (g, c, cab, tipo) => { this.pivotes[c].add(g); this.heads.push({ g, c, cab, tipo }); };
    for (let i = 0; i < 6; i++) {
      const poste = postes[i];
      const pares = i === 5 ? C6 : [S[i]];
      pares.forEach((sc, ip) => {
        // NB: poste al este, mástil hacia el camellón; las cabezas miran al sur (al tránsito que llega)
        const sN = sc - STOP_BACK, sS = sc + STOP_BACK;
        const bahN = BAHIAS[0][i] && (i < 5 || ip === 0), bahS = BAHIAS[1][i] && (i < 5 || ip === 1);
        const largoN = bahN ? 12.6 : 8.4, largoS = bahS ? 12.6 : 8.4;
        poste.caja(0.3, 7, 0.3, 11.7, 3.5, Z(sN) + 1.6, 0x4b4f55);
        poste.caja(largoN, 0.22, 0.22, 11.7 - largoN / 2, 6.6, Z(sN) + 1.6, 0x4b4f55);
        for (const x of LANE_X) add(this.cabezal(x, 5.9, Z(sN) + 1.55, 0, "V"), i, "M0", "V");
        add(this.cabezal(11.4, 3.3, Z(sN) + 1.2, 0, "V"), i, "M0", "V");
        if (bahN) add(this.cabezal(LEFT_X, 5.9, Z(sN) + 1.55, 0, "A"), i, "A0", "A");
        poste.caja(0.3, 7, 0.3, -11.7, 3.5, Z(sS) - 1.6, 0x4b4f55);
        poste.caja(largoS, 0.22, 0.22, -11.7 + largoS / 2, 6.6, Z(sS) - 1.6, 0x4b4f55);
        for (const x of LANE_X) add(this.cabezal(-x, 5.9, Z(sS) - 1.55, Math.PI, "V"), i, "M1", "V");
        add(this.cabezal(-11.4, 3.3, Z(sS) - 1.2, Math.PI, "V"), i, "M1", "V");
        if (bahS) add(this.cabezal(-LEFT_X, 5.9, Z(sS) - 1.55, Math.PI, "A"), i, "A1", "A");
      });
    }
    for (const [idx, l] of LATERALES.entries()) {
      const sg = l.lado === "E" ? 1 : -1, s = S[l.c] + l.sOff;
      const z = Z(s) + (sg > 0 ? -6.2 : 6.2);
      postes[l.c].caja(0.3, 5, 0.3, sg * 14.6, 2.5, z, 0x4b4f55);
      add(this.cabezal(sg * 14.5, 4.4, z, sg > 0 ? Math.PI / 2 : -Math.PI / 2, "V"), l.c, "L" + l.fase, "V");
    }
    // semáforos peatonales y botones (cruces 1-5)
    this.botones = [];
    for (let i = 0; i < 5; i++) for (const off of [-6, 6]) for (const sg of [1, -1]) {
      const z = Z(S[i] + off) + 1.9;
      postes[i].caja(0.16, 3, 0.16, sg * 12.4, 1.5, z, 0x5a5f66);
      add(this.cabezal(sg * 12.4, 2.7, z, sg > 0 ? -Math.PI / 2 : Math.PI / 2, "P"), i, "P", "P");
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.12), new THREE.MeshStandardMaterial({ color: 0xcfc7b0, emissive: 0x000000 }));
      b.position.set(sg * 12.4, 1.15, z + 0.0); this.pivotes[i].add(b);
      this.botones.push({ m: b, c: i });
    }
    postes.forEach((po, i) => this.pivotes[i].add(po.malla(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }))));
  }
  escalaBrillo(k) { for (const h of this.heads) for (const g of h.g.userData.glows) g.scale.set(2.6 * k, 2.6 * k, 1); }
  actualizarSemaforos(t) {
    const sim = this.sim, parp = (Math.floor(t * 2) % 2) === 0;
    for (const h of this.heads) {
      const ct = sim.ctrls[h.c];
      const u = h.g.userData;
      let on;
      if (h.tipo === "P") {
        const d = ct.pedDisplay;
        on = d === "W" ? "G" : d === "F" ? (parp ? "R" : "") : "R";
        if (!sim.opts.peaton) on = "R";
      } else on = ct.cabezal(h.cab[0], h.cab.length > 1 ? +h.cab[1] : 0);
      const cs = u.tipo === "P" ? ["R", "G"] : ["R", "Y", "G"];
      cs.forEach((c, i) => {
        const prende = on === c;
        u.lamps[i].material.color.setHex(prende ? (c === "R" ? ROJO : c === "Y" ? AMAR : VERDE) : APAG[c]);
        u.glows[i].visible = prende;
      });
    }
    for (const b of this.botones) {
      const ct = sim.ctrls[b.c];
      b.m.material.emissive.setHex(ct.pedCall && sim.opts.peaton ? (parp ? 0x3aa0ff : 0x104a80) : 0x000000);
    }
  }
  // ------------------------------------------------------------------ ambulancias
  construirAmbulancias() {
    this.ambM = [];
    for (let k = 0; k < 4; k++) {
      const g = new THREE.Group();
      const A = new Acumulador();
      A.caja(2.3, 1.5, 6.2, 0, 1.25, 0, 0xf6f6f2); A.caja(2.32, 0.4, 6.22, 0, 1.0, 0, 0xc63030); A.caja(2.0, 0.7, 1.6, 0, 1.75, -2.3, 0x1b2733); A.caja(2.0, 0.2, 6, 0, 2.1, 0, 0xe7e7e0);
      for (const x of [-1.1, 1.1]) for (const z of [-1.9, 1.9]) A.caja(0.25, 0.8, 0.8, x, 0.4, z, 0x0e0e0e);
      g.add(A.malla(matCuerpo));
      const rl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.22, 0.4), new THREE.MeshBasicMaterial({ color: 0xff2020 })); rl.position.set(-0.55, 2.3, -1.9);
      const al = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.22, 0.4), new THREE.MeshBasicMaterial({ color: 0x2a60ff })); al.position.set(0.55, 2.3, -1.9);
      const gl1 = brillo(0xff2020); gl1.position.copy(rl.position); gl1.scale.set(7, 7, 1);
      const gl2 = brillo(0x3a70ff); gl2.position.copy(al.position); gl2.scale.set(7, 7, 1);
      g.add(rl, al, gl1, gl2); g.visible = false; g.userData = { rl, al, gl1, gl2 };
      this.grupo.add(g); this.ambM.push(g);
    }
  }
  // ------------------------------------------------------------------ capa de ingeniería
  construirIngenieria() {
    const G = this.ing = new THREE.Group(); G.visible = false; this.grupo.add(G);
    this.ingP = SC.map(sc => this.pivote(sc, G));
    this.lazos = [];     // { malla, lane, u0, u1 }
    const planoG = new THREE.PlaneGeometry(1, 1); planoG.rotateX(-Math.PI / 2);
    const bordeG = new THREE.EdgesGeometry(planoG);
    const rect = (L, u0, u1, ancho = 3.0) => {
      const m = new THREE.Mesh(planoG, new THREE.MeshBasicMaterial({ color: 0x45d6ff, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
      const [x0, z0] = this.sim.pose(L, (u0 + u1) / 2), [X, Zw, ry] = aMundo(x0, z0, 0);
      m.position.set(X, 0.2, Zw); m.rotation.y = ry;
      if (L.tipo === "main" || L.tipo === "izq") m.scale.set(ancho, 1, u1 - u0); else m.scale.set(u1 - u0, 1, ancho);
      G.add(m); this.lazos.push({ m, L, u0, u1, ocupado: false });
      const borde = new THREE.LineSegments(bordeG, new THREE.LineBasicMaterial({ color: 0x9be9ff }));
      borde.position.copy(m.position); borde.position.y = 0.22; borde.rotation.y = ry; borde.scale.copy(m.scale); G.add(borde);
    };
    for (const d of [0, 1]) for (const L of this.sim.main[d]) for (const st of L.stops) {
      rect(L, st.u - 6.5, st.u - 1.5);      // lazo de presencia en la línea de alto
      rect(L, st.u - 58, st.u - 55);        // lazo avanzado: cuenta y mide velocidad
    }
    for (const d of [0, 1]) for (const L of this.sim.izqLane[d]) if (L) rect(L, L.stopU - 6.5, L.stopU - 1.5, 2.4);     // lazo de la bahía: pide la flecha
    for (const ls of this.sim.lat) for (const L of ls) rect(L, L.stopU - 6.5, L.stopU - 1.5);
    // cámaras con su campo de visión (dentro del pivote de su cruce)
    this.camaras = [];
    const cono = (c, x, y, z, dirx, dirz, largo, ang, hex = 0x45d6ff) => {
      const rad = Math.tan(ang) * largo;
      const g = new THREE.ConeGeometry(rad, largo, 18, 1, true); g.translate(0, -largo / 2, 0);   // punta arriba
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }));
      m.position.set(x, y, z);
      const dest = new THREE.Vector3(dirx * largo, -y, dirz * largo * 1.0).normalize();
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dest);
      this.ingP[c].add(m);
      const cam = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.3, 0.6), new THREE.MeshStandardMaterial({ color: 0x24303a, emissive: 0x0a6a8a }));
      cam.position.set(x, y, z); cam.lookAt(x + dirx, y - 1, z + dirz); this.ingP[c].add(cam);
      this.camaras.push({ m, cam, base: 0.2 });
      return m;
    };
    for (let i = 0; i < 6; i++) {
      const pares = i === 5 ? C6 : [S[i]];
      for (const sc of pares) {
        cono(i, 11.4, 6.8, Z(sc - STOP_BACK) + 1.6, 0, 1, 42, 0.3);            // NB: mira al sur, hacia el tránsito que llega
        cono(i, -11.4, 6.8, Z(sc + STOP_BACK) - 1.6, 0, -1, 42, 0.3);
      }
    }
    for (const l of LATERALES) {
      const sg = l.lado === "E" ? 1 : -1, s = S[l.c] + l.sOff;
      cono(l.c, sg * 14.5, 5.2, Z(s) + (sg > 0 ? -6.2 : 6.2), sg, 0, 36, 0.28, 0xffb347);
    }
    // zonas de espera peatonal (cámara/radar en la esquina)
    this.zonasPeat = [];
    for (let i = 0; i < 5; i++) for (const sg of [1, -1]) {
      const m = new THREE.Mesh(new THREE.CircleGeometry(5.5, 28), new THREE.MeshBasicMaterial({ color: 0x5cf29a, transparent: true, opacity: 0.18, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
      m.rotation.x = -Math.PI / 2; m.position.set(sg * 14.5, 0.27, Z(S[i] - 6)); this.ingP[i].add(m); this.zonasPeat.push({ m, c: i });
    }
    // gabinetes de control y enlace de comunicación
    this.gab = [];
    for (let i = 0; i < 6; i++) {
      const sc = SC[i];
      const g = new THREE.Group(); g.position.set(18.5, 0, Z(sc) + 4);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.7, 0.7), new THREE.MeshStandardMaterial({ color: 0x4b5967, roughness: 0.6 }));
      cab.position.y = 0.85; g.add(cab);
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), new THREE.MeshBasicMaterial({ color: 0x28e06a })); led.position.set(0, 1.45, -0.38); g.add(led);
      const antena = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 5), new THREE.MeshBasicMaterial({ color: 0x9aa7b3 })); antena.position.set(0.3, 2.8, 0); g.add(antena);
      this.ingP[i].add(g);
      this.gab.push({ g, led, pos: new THREE.Vector3(...aMundo3(18.5, 3.9, Z(sc) + 4)), base: new THREE.Vector3(...aMundo3(14.5, 0.4, Z(sc) + 4)), ring: null });
    }
    const pts = this.gab.map(x => x.pos);
    const geoL = new THREE.BufferGeometry().setFromPoints(pts);
    const enlace = new THREE.Line(geoL, new THREE.LineDashedMaterial({ color: 0x45d6ff, dashSize: 4, gapSize: 3, transparent: true, opacity: 0.8 }));
    enlace.computeLineDistances(); G.add(enlace);
    this.paq = [];
    for (let k = 0; k < 40; k++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 8), new THREE.MeshBasicMaterial({ color: 0x45d6ff, transparent: true, opacity: 0.95 }));
      m.visible = false; G.add(m); this.paq.push({ m, vivo: false });
    }
    this.anillos = [];
    for (let k = 0; k < 12; k++) {
      const m = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.0, 40), new THREE.MeshBasicMaterial({ color: 0xff4a3d, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.visible = false; G.add(m); this.anillos.push({ m, vivo: false });
    }
    // franja de aviso que acompaña a la ambulancia (330 m al frente): una cinta que sigue la curva
    const N = 26, g = new THREE.BufferGeometry(), idx = [];
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 2 * 3), 3));
    for (let i = 0; i < N - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    g.setIndex(idx);
    this.zonaAmb = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xff4a3d, transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
    this.zonaAmb.frustumCulled = false; this.zonaAmb.visible = false; G.add(this.zonaAmb);
  }
  // posición y rumbo en el mundo del auto que se sigue (o null si todavía no entra al tramo)
  poseTray() {
    const c = this.sim.tray;
    if (!c || !c.lane) return null;
    const [x0, z0, rot0] = this.sim.pose(c.lane, c.u, c);
    const [X, Z, rot] = poseLateral(c.lane, x0, z0, c) || aMundo(x0 + (c.xoff || 0), z0, rot0);
    return { X, Z, rot };
  }
  // ------------------------------------------------------------------ cuadro a cuadro
  actualizar(t, dtReal, ingenieria) {
    const sim = this.sim, tmp = this.tmp;
    let na = 0, nb = 0, nf = 0;
    const ambs = sim.ambs;
    for (const L of sim.lanes) {
      for (const c of L.cars) {
        const [x0, z0, rot0] = sim.pose(L, c.u, c);
        let x = x0 + (c.xoff || 0), z = z0;
        // ceden el paso a la ambulancia: el carril interior se corre hacia afuera
        let tgt = 0;
        if (L.tipo === "main" && L.k === 0) for (const a of ambs) if (a.dir === L.dir && a.u < c.u + 8 && c.u - a.u < 90) tgt = 1.35;
        c.sh = (c.sh || 0) + (tgt - (c.sh || 0)) * Math.min(1, dtReal * 3);
        if (c.sh > 0.01) x += (L.dir === 0 ? 1 : -1) * c.sh;
        const wl = poseLateral(L, x, z, c), [Xw, Zw, rot] = wl || aMundo(x, z, rot0);      // las calles laterales se tuercen al trazo real de OSM
        tmp.position.set(Xw, 0.14, Zw); tmp.rotation.set(0, rot, 0); tmp.updateMatrix();
        if (c.len > 6) {
          if (nb < 120) { this.buses.setMatrixAt(nb, tmp.matrix); this.lucesB.setMatrixAt(nb, tmp.matrix); this.buses.setColorAt(nb, this.cols[(c.col + 3) % 8]); nb++; }
        } else if (na < 1000) {
          this.autos.setMatrixAt(na, tmp.matrix); this.luces.setMatrixAt(na, tmp.matrix); this.autos.setColorAt(na, this.cols[c.col]); na++;
          if (c.acc < -1.0 && c.v > 0.3 || (c.v < 0.5 && c.v >= 0)) {
            if (nf < 700) { tmp.position.set(Xw, 0.14, Zw); tmp.rotation.set(0, rot, 0); tmp.translateY(0.75); tmp.translateZ(2.3); tmp.updateMatrix(); this.freno.setMatrixAt(nf++, tmp.matrix); }
          }
        }
      }
    }
    // autos de relleno por las calles laterales y los accesos (decoración, no simulados)
    for (const r of rutasRelleno()) {
      if (na >= 1000) break;
      const [Xr, Zr, rotr, esc] = poseRelleno(r, t);
      tmp.position.set(Xr, 0.14, Zr); tmp.rotation.set(0, rotr, 0); tmp.scale.set(esc, esc, esc); tmp.updateMatrix(); tmp.scale.set(1, 1, 1);
      this.autos.setMatrixAt(na, tmp.matrix); this.luces.setMatrixAt(na, tmp.matrix); this.autos.setColorAt(na, this.cols[r.col]); na++;
    }
    this.autos.count = this.luces.count = na; this.buses.count = this.lucesB.count = nb; this.freno.count = nf;
    const pt = this.poseTray();
    if (pt && sim.tray.fin === undefined) { this.marca.position.set(pt.X, 0, pt.Z); this.marca.rotation.y += dtReal * 2; this.marca.visible = true; } else this.marca.visible = false;
    for (const m of [this.autos, this.luces, this.buses, this.lucesB, this.freno]) m.instanceMatrix.needsUpdate = true;
    if (this.autos.instanceColor) this.autos.instanceColor.needsUpdate = true;
    if (this.buses.instanceColor) this.buses.instanceColor.needsUpdate = true;
    // peatones
    let np = 0;
    for (const p of sim.peds) {
      if (np >= 160) break;
      const z = Z(p.s ?? S[p.c]);
      const [Xp, Zp, rp] = aMundo(p.x, z, (p.estado === "puente" ? Math.PI : (p.desde === "W" ? -Math.PI / 2 : Math.PI / 2)));
      tmp.position.set(Xp, (p.y || 0) + (p.estado === "cruza" || p.estado === "refugio" ? 0.14 : 0.26), Zp);
      tmp.rotation.set(0, rp, 0);
      tmp.updateMatrix(); this.peat.setMatrixAt(np, tmp.matrix);
      this.c3.setHex(p.estado === "cruza" && !sim.opts.peaton ? 0xff5a3c : [0xe8e2d4, 0x7aa6d6, 0xd6845a, 0x8fbf7a, 0xc9a0dc][p.id % 5]);
      this.peat.setColorAt(np, this.c3); np++;
    }
    this.peat.count = np; this.peat.instanceMatrix.needsUpdate = true; if (this.peat.instanceColor) this.peat.instanceColor.needsUpdate = true;
    // ambulancias
    this.ambM.forEach((g, k) => {
      const a = ambs[k];
      g.visible = !!a;
      if (!a) return;
      const L = sim.main[a.dir][0];
      const [x, z, rot0] = sim.pose(L, a.u), [Xa, Za, rota] = aMundo(x + (a.dir === 0 ? -1.4 : 1.4), z, rot0);
      g.position.set(Xa, 0.14, Za); g.rotation.y = rota;
      const par = Math.floor(t * 5) % 2 === 0;
      g.userData.rl.visible = par; g.userData.gl1.visible = par; g.userData.al.visible = !par; g.userData.gl2.visible = !par;
    });
    this.actualizarSemaforos(t);
    // puente: se hunde cuando se retira
    const pb = this.escena.getObjectByName("puente");
    if (pb) {
      const obj = sim.opts.puente ? 1 : 0;
      this.k.puente += (obj - this.k.puente) * Math.min(1, dtReal * 1.6);
      pb.visible = this.k.puente > 0.02;
      pb.position.y = -(1 - this.k.puente) * 9; pb.scale.y = 0.2 + 0.8 * this.k.puente;
    }
    // capa de ingeniería
    this.ing.visible = ingenieria;
    if (ingenieria) this.actualizarIngenieria(t, dtReal);
  }
  actualizarIngenieria(t, dtReal) {
    const sim = this.sim;
    // lazos: ocupados si hay un vehículo encima
    for (const lz of this.lazos) {
      let oc = false;
      for (const c of lz.L.cars) if (c.u > lz.u0 && c.u - c.len < lz.u1) { oc = true; break; }
      if (oc !== lz.ocupado) { lz.ocupado = oc; lz.m.material.color.setHex(oc ? 0xffd84a : 0x45d6ff); lz.m.material.opacity = oc ? 0.9 : 0.55; }
    }
    for (const c of this.camaras) c.m.material.opacity = c.base + 0.03 * Math.sin(t * 4);
    // ejemplo de LED del gabinete por estado
    this.gab.forEach((g, i) => {
      const ct = sim.ctrls[i];
      const col = ct.preempt ? 0xff3a2e : ct.estado === "MG" ? 0x28e06a : ct.estado[0] === "L" ? 0xffc21f : 0xffe36a;
      g.led.material.color.setHex(col);
    });
    // zonas peatonales: se encienden con llamada
    for (const z of this.zonasPeat) z.m.material.opacity = sim.ctrls[z.c].pedCall ? 0.42 : 0.14;
    // mensajes por la red: paquetes que viajan entre controladores
    for (const m of sim.msgs) {
      if (m.de === m.a) {
        const r = this.anillos.find(x => !x.vivo); if (!r) continue;
        const c = this.gab[m.de].base; r.vivo = true; r.t = 0; r.m.visible = true; r.m.position.set(c.x, 0.4, c.z);
        r.m.material.color.setHex(m.tipo === "preempt" ? 0xff4a3d : m.tipo === "ped" ? 0x5cf29a : 0xb58cff);
      } else {
        const p = this.paq.find(x => !x.vivo); if (!p) continue;
        p.vivo = true; p.t = 0; p.de = m.de; p.a = m.a; p.m.visible = true;
        p.m.material.color.setHex(m.tipo === "preempt" ? 0xff4a3d : m.tipo === "plan" ? 0xb58cff : 0x45d6ff);
        p.dur = 1.1 + Math.abs(m.de - m.a) * 0.18;
      }
    }
    sim.msgs.length = 0;
    for (const p of this.paq) if (p.vivo) {
      p.t += dtReal; const k = Math.min(1, p.t / p.dur);
      p.m.position.lerpVectors(this.gab[p.de].pos, this.gab[p.a].pos, k); p.m.position.y += Math.sin(k * Math.PI) * 6;
      if (k >= 1) { p.vivo = false; p.m.visible = false; }
    }
    for (const r of this.anillos) if (r.vivo) {
      r.t += dtReal; const k = r.t / 1.4; r.m.scale.setScalar(1 + k * 14); r.m.material.opacity = 0.9 * (1 - k);
      if (k >= 1) { r.vivo = false; r.m.visible = false; }
    }
    // franja de aviso que acompaña a la ambulancia (330 m al frente), siguiendo la curva
    const a = sim.ambs[0];
    this.zonaAmb.visible = !!a && sim.opts.preempcion;
    if (a) {
      const L = sim.main[a.dir][0], s0 = -sim.pose(L, a.u)[1], s1 = -sim.pose(L, a.u + 330)[1];
      const [xa, xb] = a.dir === 0 ? [3, 10] : [-10, -3], pos = this.zonaAmb.geometry.attributes.position, N = pos.count / 2;
      for (let i = 0; i < N; i++) {
        const sx = s0 + (s1 - s0) * i / (N - 1), A = P(xa, sx), B = P(xb, sx);
        pos.setXYZ(i * 2, A[0], 0.3, A[1]); pos.setXYZ(i * 2 + 1, B[0], 0.3, B[1]);
      }
      pos.needsUpdate = true;
    }
  }
}
