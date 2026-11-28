// Swarnika hero still: a brilliant-cut diamond inside two gold halos on sindoor velvet. Scene by Pablo Chomcobar for BSX Agency.
import { Scene, PerspectiveCamera, Mesh, PlaneGeometry, TorusGeometry, SphereGeometry, BufferGeometry, BufferAttribute, MeshStandardMaterial, MeshPhysicalMaterial, Color } from "@threert/scene";

function brilliant(R: number): BufferGeometry {
  const N = 16, h = Math.PI / N, y0 = 0;
  const ring = (r: number, y: number, off: number) => Array.from({ length: N }, (_, i) => [Math.cos(i * 2 * h + off) * r * R, y * R + y0, Math.sin(i * 2 * h + off) * r * R]);
  const T = ring(0.53, 0.16, h), G = ring(1, 0, 0), G2 = ring(1, -0.025, 0), P = ring(0.5, -0.45, h);
  const top = [0, 0.16 * R, 0], C = [0, -0.86 * R, 0];
  const tris: number[][][] = [];
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    tris.push([top, T[i], T[j]]);
    tris.push([G[i], G[j], T[i]]); tris.push([T[i], G[j], T[j]]);
    tris.push([G[i], G[j], G2[j]]); tris.push([G[i], G2[j], G2[i]]);
    tris.push([G2[i], G2[j], P[i]]); tris.push([P[i], G2[j], P[j]]);
    tris.push([P[i], P[j], C]);
  }
  const pos: number[] = [];
  for (const [a, b, c] of tris) {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const m = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3 + 0.25 * R, (a[2] + b[2] + c[2]) / 3];
    const out = n[0] * m[0] + n[1] * m[1] + n[2] * m[2] > 0;
    for (const p of out ? [a, b, c] : [a, c, b]) pos.push(...p);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.computeVertexNormals();
  return g;
}

function cyclorama(width: number, depth: number, radius: number, height: number, zBack: number): BufferGeometry {
  // profile in (z, y): floor toward camera, quarter-circle cove, wall up. Smooth normals.
  const prof: [number, number, number, number][] = []; // z, y, nz, ny
  for (let i = 0; i <= 8; i++) { const z = depth - (depth - (zBack + radius)) * (i / 8); prof.push([z, 0, 0, 1]); }
  for (let i = 1; i <= 24; i++) { const a = (i / 24) * (Math.PI / 2); prof.push([zBack + radius - Math.sin(a) * radius, radius - Math.cos(a) * radius, Math.sin(a), Math.cos(a)]); }
  for (let i = 1; i <= 6; i++) prof.push([zBack, radius + (height - radius) * (i / 6), 1, 0]);
  const pos: number[] = [], nor: number[] = [], idx: number[] = [];
  for (const [z, y, nz, ny] of prof) { pos.push(-width / 2, y, z, width / 2, y, z); nor.push(0, ny, nz, 0, ny, nz); }
  for (let i = 0; i < prof.length - 1; i++) { const a = i * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, c, b, b, c, d); }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute("normal", new BufferAttribute(new Float32Array(nor), 3));
  g.setIndex(idx);
  return g;
}

export default function build() {
  const scene = new Scene();
  scene.background = new Color(0x050302);

  const velvet = new MeshStandardMaterial({ name: "sindoor_velvet", color: 0x1e0709, roughness: 0.96 });
  scene.add(new Mesh(cyclorama(4, 1.5, 0.35, 2, -0.55), velvet));

  const gold = new MeshStandardMaterial({ name: "gold22k", color: new Color().setRGB(1.0, 0.78, 0.42), metalness: 1, roughness: 0.18 });
  const halo = new Mesh(new TorusGeometry(0.165, 0.0028, 24, 256), gold); halo.position.set(0, 0.24, -0.1); scene.add(halo);
  const halo2 = new Mesh(new TorusGeometry(0.184, 0.0012, 16, 256), gold); halo2.position.set(0, 0.24, -0.12); scene.add(halo2);

  const dia = new Mesh(brilliant(0.095), new MeshPhysicalMaterial({ name: "diamond", color: 0xffffff, metalness: 0, roughness: 0, transmission: 1, ior: 2.42, specularIntensity: 1 }));
  dia.position.set(0, 0.25, 0); dia.rotation.set(0.16, 0.35, -0.07); scene.add(dia);

  // softboxes (emissive cards are real lights and show up as reflections in the stone)
  const card = (w: number, h: number, nits: number, col: number, x: number, y: number, z: number, look: [number, number, number]) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshStandardMaterial({ name: "softbox", color: 0x000000, emissive: new Color(col), emissiveIntensity: nits }));
    m.position.set(x, y, z); m.lookAt(look[0], look[1], look[2]); scene.add(m);
  };
  card(0.36, 0.26, 620, 0xffe1b5, -0.55, 0.6, 0.45, [0, 0.25, 0]);   // warm key
  card(0.12, 0.6, 1400, 0xdfe7ff, 0.6, 0.3, 0.15, [0, 0.25, 0]); // cool strip rim
  card(0.6, 0.15, 500, 0xfff3dc, 0, 0.75, -0.1, [0, 0.25, 0]);      // top strip
  card(0.2, 0.2, 300, 0xc9a04e, 0.15, 0.02, 0.4, [0, 0.25, 0]);     // gold bounce from below

  card(0.6, 0.6, 10, 0x6e1c1f, -0.9, 0.3, 0.2, [0.2, 0.35, -0.45]);  // sindoor wash on the backdrop
  // big soft white bounce cards above and in front: brighten the stone's body like a studio light tent
  card(0.9, 0.5, 260, 0xfff6ea, 0, 0.95, 0.35, [0, 0.25, 0]);
  card(0.7, 0.4, 140, 0xfff2e0, 0, 0.45, 1.0, [0, 0.25, 0]);
  // spectral strips behind the camera: their reflections read as diamond 'fire'
  [0xff3b3b, 0xffb13b, 0x6bff8a, 0x3bb8ff, 0x9a5bff].forEach((col, k) => card(0.012, 0.12, 2400, col, -0.16 + k * 0.08, 0.42 + (k % 2) * 0.06, 0.85, [0, 0.25, 0]));
  // tiny strip lights = scintillation in the facets
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; card(0.03, 0.16, 3200, k % 3 ? 0xffffff : 0xffe2b0, Math.cos(a) * 0.32, 0.3 + Math.sin(a) * 0.22, 0.8, [0, 0.25, 0]); }
  // gold dust
  let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const dust = new SphereGeometry(0.0011, 8, 6);
  for (let i = 0; i < 70; i++) {
    const d = new Mesh(dust, new MeshStandardMaterial({ name: "dust", color: 0x000000, emissive: new Color(0xffd48a), emissiveIntensity: 40 + rnd() * 160 }));
    d.position.set((rnd() - 0.5) * 0.8, 0.08 + rnd() * 0.4, -0.35 + rnd() * 0.5); scene.add(d);
  }

  const camera = new PerspectiveCamera(30, 1, 0.01, 20);
  camera.position.set(0.0, 0.33, 0.66); camera.lookAt(0, 0.245, 0);
  camera.setManualExposure(5.2);
  scene.add(camera);
  return { scene, camera, options: { name: "swarnika-diamond" } };
}
