// Sculpting with distance functions: shapes are blended, then meshed (surface nets).
import * as THREE from 'three';

export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
export const ball = (x, y, z, cx, cy, cz, r) => Math.hypot(x - cx, y - cy, z - cz) - r;
export const egg = (x, y, z, cx, cy, cz, rx, ry, rz) => {
  const px = (x - cx) / rx, py = (y - cy) / ry, pz = (z - cz) / rz, k = Math.hypot(px, py, pz);
  const g = Math.hypot(px / rx, py / ry, pz / rz);
  return g < 1e-6 ? -Math.min(rx, ry, rz) : k * (k - 1) / g;
};
export const rod = (x, y, z, ax, ay, az, bx, by, bz, ra, rb = ra) => {
  const dx = bx - ax, dy = by - ay, dz = bz - az;
  const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / (dx * dx + dy * dy + dz * dz)));
  return Math.hypot(x - ax - dx * t, y - ay - dy * t, z - az - dz * t) - (ra + (rb - ra) * t);
};

export function sculpt(f, lo, hi, step, paint) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / step) + 1), [nx, ny, nz] = n;
  const field = new Float32Array(nx * ny * nz), at = (i, j, k) => i + nx * (j + ny * k);
  // Sample in 4x4x4 blocks; a block far from the surface needs only one sample
  for (let K = 0; K < nz; K += 4) for (let J = 0; J < ny; J += 4) for (let I = 0; I < nx; I += 4) {
    const far = f(lo[0] + (I + 1.5) * step, lo[1] + (J + 1.5) * step, lo[2] + (K + 1.5) * step), skip = Math.abs(far) > step * 4.5;
    for (let k = K; k < Math.min(K + 4, nz); k++) for (let j = J; j < Math.min(J + 4, ny); j++) for (let i = I; i < Math.min(I + 4, nx); i++)
      field[at(i, j, k)] = skip ? far : f(lo[0] + i * step, lo[1] + j * step, lo[2] + k * step);
  }
  const cell = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [];
  const corners = [[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];
  const edges = [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    if (Math.abs(field[at(i, j, k)]) > step * 4) continue;
    const v = corners.map(c => field[at(i + c[0], j + c[1], k + c[2])]);
    let sx = 0, sy = 0, sz = 0, c = 0;
    for (const [a, b] of edges) if ((v[a] < 0) !== (v[b] < 0)) {
      const t = v[a] / (v[a] - v[b]), A = corners[a], B = corners[b];
      sx += A[0] + (B[0] - A[0]) * t; sy += A[1] + (B[1] - A[1]) * t; sz += A[2] + (B[2] - A[2]) * t; c++;
    }
    if (c) { cell[at(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + sx / c) * step, lo[1] + (j + sy / c) * step, lo[2] + (k + sz / c) * step); }
  }
  const quad = (a, b, c, d, flip) => { if (Math.min(a, b, c, d) < 0) return; flip ? idx.push(a, c, b, a, d, c) : idx.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = field[at(i, j, k)] < 0;
    if (s !== field[at(i + 1, j, k)] < 0) quad(cell[at(i, j - 1, k - 1)], cell[at(i, j, k - 1)], cell[at(i, j, k)], cell[at(i, j - 1, k)], !s);
    if (s !== field[at(i, j + 1, k)] < 0) quad(cell[at(i - 1, j, k - 1)], cell[at(i - 1, j, k)], cell[at(i, j, k)], cell[at(i, j, k - 1)], !s);
    if (s !== field[at(i, j, k + 1)] < 0) quad(cell[at(i - 1, j - 1, k)], cell[at(i, j - 1, k)], cell[at(i, j, k)], cell[at(i - 1, j, k)], !s);
  }
  const normal = [], uv = [], color = [], e = step * .6, col = new THREE.Color();
  for (let q = 0; q < pos.length; q += 3) {
    const x = pos[q], y = pos[q + 1], z = pos[q + 2];
    const a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, c) || 1;
    normal.push(a / l, b / l, c / l); uv.push(x * 3, y * 3);
    if (paint) { paint(col, x, y, z); color.push(col.r, col.g, col.b); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (paint) g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  g.setIndex(idx);
  return g;
}
