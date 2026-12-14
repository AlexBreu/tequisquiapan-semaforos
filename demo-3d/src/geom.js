// Emisor rápido de geometría con color por vértice y normales planas (para miles de casas, árboles y tiras de calle).
import * as THREE from "three";

const _c = new Map();
function rgb(hex) {
  let c = _c.get(hex);
  if (!c) { const k = new THREE.Color(hex); c = [k.r, k.g, k.b]; _c.set(hex, c); }
  return c;
}
const ICO = (() => {
  const g = new THREE.IcosahedronGeometry(1, 0).toNonIndexed(), p = g.attributes.position.array, out = [];
  for (let i = 0; i < p.length; i += 9) out.push([[p[i], p[i + 1], p[i + 2]], [p[i + 3], p[i + 4], p[i + 5]], [p[i + 6], p[i + 7], p[i + 8]]]);
  return out;
})();

export class Lote {
  constructor() { this.p = []; this.n = []; this.c = []; }
  // triángulo con normal plana; arriba = fuerza que la normal apunte a +Y
  tri(a, b, c, hex, arriba = false) {
    let ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (arriba && ny < 0) { const t = b; b = c; c = t; nx = -nx; ny = -ny; nz = -nz; }
    const L = Math.hypot(nx, ny, nz) || 1; nx /= L; ny /= L; nz /= L;
    const k = rgb(hex);
    for (const q of [a, b, c]) { this.p.push(q[0], q[1], q[2]); this.n.push(nx, ny, nz); this.c.push(k[0], k[1], k[2]); }
    return this;
  }
  quad(a, b, c, d, hex, arriba = false) { this.tri(a, b, c, hex, arriba); this.tri(a, c, d, hex, arriba); return this; }
  // caja con la base en yb, centrada en (x, z), girada ry
  caja(w, h, d, x, yb, z, hex, ry = 0) {
    const cs = Math.cos(ry), sn = Math.sin(ry), hw = w / 2, hd = d / 2;
    const P = (lx, ly, lz) => [x + lx * cs + lz * sn, yb + ly, z - lx * sn + lz * cs];
    const v = [P(-hw, 0, -hd), P(hw, 0, -hd), P(hw, 0, hd), P(-hw, 0, hd), P(-hw, h, -hd), P(hw, h, -hd), P(hw, h, hd), P(-hw, h, hd)];
    this.quad(v[4], v[7], v[6], v[5], hex);                  // arriba
    this.quad(v[0], v[1], v[2], v[3], hex);                  // abajo
    this.quad(v[0], v[4], v[5], v[1], hex); this.quad(v[1], v[5], v[6], v[2], hex);
    this.quad(v[2], v[6], v[7], v[3], hex); this.quad(v[3], v[7], v[4], v[0], hex);
    return this;
  }
  // pirámide de base rectangular (techo a cuatro aguas)
  piramide(w, h, d, x, yb, z, hex, ry = 0) {
    const cs = Math.cos(ry), sn = Math.sin(ry), hw = w / 2, hd = d / 2;
    const P = (lx, ly, lz) => [x + lx * cs + lz * sn, yb + ly, z - lx * sn + lz * cs];
    const a = P(-hw, 0, -hd), b = P(hw, 0, -hd), c = P(hw, 0, hd), e = P(-hw, 0, hd), t = P(0, h, 0);
    this.tri(a, t, b, hex); this.tri(b, t, c, hex); this.tri(c, t, e, hex); this.tri(e, t, a, hex);
    return this;
  }
  // techo a dos aguas con la cumbrera a lo largo del lado largo (local z)
  dosAguas(w, h, d, x, yb, z, hex, ry = 0) {
    const cs = Math.cos(ry), sn = Math.sin(ry), hw = w / 2, hd = d / 2;
    const P = (lx, ly, lz) => [x + lx * cs + lz * sn, yb + ly, z - lx * sn + lz * cs];
    const a = P(-hw, 0, -hd), b = P(hw, 0, -hd), c = P(hw, 0, hd), e = P(-hw, 0, hd), t0 = P(0, h, -hd), t1 = P(0, h, hd);
    this.quad(a, e, t1, t0, hex); this.quad(b, t0, t1, c, hex);
    this.tri(a, t0, b, hex); this.tri(e, c, t1, hex);
    return this;
  }
  cilindro(r, h, x, yb, z, hex, seg = 8) {
    for (let i = 0; i < seg; i++) {
      const a0 = i / seg * Math.PI * 2, a1 = (i + 1) / seg * Math.PI * 2;
      const p0 = [x + Math.cos(a0) * r, yb, z + Math.sin(a0) * r], p1 = [x + Math.cos(a1) * r, yb, z + Math.sin(a1) * r];
      const q0 = [p0[0], yb + h, p0[2]], q1 = [p1[0], yb + h, p1[2]];
      this.quad(p0, q0, q1, p1, hex); this.tri([x, yb + h, z], q1, q0, hex);
    }
    return this;
  }
  esfera(r, x, y, z, hex, sy = 1) {          // icosaedro plano (copa de árbol)
    for (const t of ICO) this.tri(...t.map(q => [x + q[0] * r, y + q[1] * r * sy, z + q[2] * r]), hex);
    return this;
  }
  // polígono plano (en XZ) a la altura y, normal hacia arriba
  poligono(pts, y, hex) {
    const idx = THREE.ShapeUtils.triangulateShape(pts.map(p => new THREE.Vector2(p[0], p[1])), []);
    for (const [i, j, k] of idx) this.tri([pts[i][0], y, pts[i][1]], [pts[j][0], y, pts[j][1]], [pts[k][0], y, pts[k][1]], hex, true);
    return this;
  }
  // prisma sobre un polígono: paredes de y0 a y1 y tapa
  prisma(pts, y0, y1, hexPared, hexTapa) {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      this.quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], hexPared);
    }
    return this.poligono(pts, y1, hexTapa ?? hexPared);
  }
  // cinta de ancho constante o variable a lo largo de una polilínea [X, Z]; ancho = w o (i)=>w
  cinta(pts, w, y, hex, desde = 0) {
    const n = pts.length; if (n < 2) return this;
    const L = [], R = [];
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      const hw = (typeof w === "function" ? w(i) : w) / 2;
      L.push([pts[i][0] + dz * hw, y, pts[i][1] - dx * hw]); R.push([pts[i][0] - dz * hw, y, pts[i][1] + dx * hw]);
    }
    for (let i = desde; i < n - 1; i++) { this.quad(L[i], L[i + 1], R[i + 1], R[i], hex, true); }
    return this;
  }
  geometria() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.p), 3));
    g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(this.n), 3));
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(this.c), 3));
    return g;
  }
  malla(material, sombra = true, recibe = true) {
    const m = new THREE.Mesh(this.geometria(), material); m.castShadow = sombra; m.receiveShadow = recibe; m.frustumCulled = false; return m;
  }
  get tris() { return this.p.length / 9; }
}
