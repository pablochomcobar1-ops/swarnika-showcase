import { BufferAttribute, BufferGeometry } from "three";

/**
 * Round brilliant cut (simplified to 16 segments): table, crown, girdle, pavilion, culet.
 * Non-indexed with outward-facing flat normals, so every facet catches light separately.
 * Same profile as the ThreeRT hero render, so poster and live 3D match.
 */
export function brilliantGeometry(R = 1): BufferGeometry {
  const N = 16, h = Math.PI / N;
  type V = [number, number, number];
  const ring = (r: number, y: number, off: number): V[] =>
    Array.from({ length: N }, (_, i) => [Math.cos(i * 2 * h + off) * r * R, y * R, Math.sin(i * 2 * h + off) * r * R]);
  const T = ring(0.53, 0.16, h), G = ring(1, 0, 0), G2 = ring(1, -0.025, 0), P = ring(0.5, -0.45, h);
  const top: V = [0, 0.16 * R, 0], C: V = [0, -0.86 * R, 0];
  const tris: V[][] = [];
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    tris.push([top, T[i], T[j]], [G[i], G[j], T[i]], [T[i], G[j], T[j]], [G[i], G[j], G2[j]], [G[i], G2[j], G2[i]], [G2[i], G2[j], P[i]], [P[i], G2[j], P[j]], [P[i], P[j], C]);
  }
  const pos: number[] = [];
  for (const [a, b, c] of tris) {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const m = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3 + 0.25 * R, (a[2] + b[2] + c[2]) / 3];
    const outward = n[0] * m[0] + n[1] * m[1] + n[2] * m[2] > 0;
    for (const p of outward ? [a, b, c] : [a, c, b]) pos.push(...p);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  // trivial index (every facet keeps its own vertices, so normals stay flat); lets drei's
  // refraction material call toNonIndexed() without a console warning
  g.setIndex(Array.from({ length: pos.length / 3 }, (_, i) => i));
  g.computeVertexNormals();
  return g;
}
