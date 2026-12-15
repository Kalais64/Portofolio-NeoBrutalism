import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// ---------------------------------------------------------------------------
// Roblox-style Javanese Joglo house in a paved courtyard.
// Every static part (boxes + hip-roof frustums) is baked into ONE merged,
// vertex-colored mesh → a single draw call. Clouds are one InstancedMesh.
// ---------------------------------------------------------------------------

function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const C = {
  roofA: '#b9572c',
  roofB: '#a84d27',
  roofEdge: '#7e3a1f',
  fascia: '#3a2416',
  wood: '#7a4a2a',
  woodDark: '#4e2f1b',
  gold: '#d9b45a',
  cream: '#efe6c4',
  black: '#1b1b1b',
  interior: '#141414',
  stone: '#2a2a2a',
  floor: '#d8d3c8',
  floorDark: '#bdb6a8',
  paveA: '#cfc9bd',
  paveB: '#bfb8aa',
  brickA: '#b26a4b',
  brickB: '#9f5b3f',
  grass: '#5cb85a',
  grassDark: '#4aa449',
  leafA: '#3f9a45',
  leafB: '#56b04f',
  trunk: '#6b4a2f',
  pot: '#1f7a45',
  wall: '#f3f1ea',
  horn: '#2b2b2b',
  silver: '#c9c9c9',
};

function buildGeometry() {
  const rand = mulberry32(19);
  const geos = [];
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const col = new THREE.Color();
  const unit = new THREE.BoxGeometry(1, 1, 1);

  const push = (geo, color) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.deleteAttribute('uv');
    col.set(color);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = col.r;
      arr[i * 3 + 1] = col.g;
      arr[i * 3 + 2] = col.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    geos.push(g);
  };

  // box from min corner (x, y, z) with size; optional rotation around its center
  const box = (x, y, z, sx, sy, sz, color, rx = 0, ry = 0, rz = 0) => {
    q.setFromEuler(e.set(rx, ry, rz));
    m.compose(new THREE.Vector3(x + sx / 2, y + sy / 2, z + sz / 2), q, new THREE.Vector3(sx, sy, sz));
    push(unit.clone().applyMatrix4(m), color);
  };

  // hip-roof frustum centered on (cx, cz), base at y0
  const hip = (cx, y0, cz, bw, bd, tw, td, h, color) => {
    const g = new THREE.BoxGeometry(1, 1, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const top = p.getY(i) > 0;
      p.setXYZ(i, Math.sign(p.getX(i)) * (top ? tw : bw) / 2, top ? h : 0, Math.sign(p.getZ(i)) * (top ? td : bd) / 2);
    }
    g.computeVertexNormals();
    g.translate(cx, y0, cz);
    push(g, color);
  };

  // tiered roof made of thin slices so it reads as rows of tiles
  const tier = (y0, bw, bd, tw, td, h, slices) => {
    for (let s = 0; s < slices; s++) {
      const a = s / slices;
      const b = (s + 1) / slices;
      const lerp = (u, v, t) => u + (v - u) * t;
      hip(0, y0 + h * a, 0, lerp(bw, tw, a), lerp(bd, td, a), lerp(bw, tw, b), lerp(bd, td, b), h / slices + 0.02, s % 2 ? C.roofB : C.roofA);
    }
  };

  const horn = (x, y, z, ax, az) => {
    // curled corner ornament: two short blocks bending outward + up
    box(x - 0.15, y, z - 0.15, 0.3, 0.7, 0.3, C.horn, az * 0.6, 0, -ax * 0.6);
    box(x - 0.12 + ax * 0.35, y + 0.55, z - 0.12 + az * 0.35, 0.24, 0.55, 0.24, C.horn, az * 1.1, 0, -ax * 1.1);
  };

  // ---------------- ground ----------------
  box(-90, -1, -70, 180, 1, 140, C.grass);
  for (let i = 0; i < 26; i++) {
    const w = 3 + rand() * 6;
    const x = -80 + rand() * 160;
    const z = -60 + rand() * 120;
    if (Math.abs(x) < 30 && z > -20 && z < 22) continue;
    box(x, 0, z, w, 0.06, w * (0.6 + rand() * 0.6), C.grassDark);
  }
  // courtyard paving
  for (let x = -26; x < 26; x += 2) {
    for (let z = -16; z < 22; z += 2) {
      const path = Math.abs(x + 1) < 5 && z > 8;
      const alt = ((x + z) / 2) % 2 === 0;
      const c = path ? (alt ? C.brickA : C.brickB) : alt ? C.paveA : C.paveB;
      box(x + 0.04, 0, z + 0.04, 1.92, 0.12, 1.92, c);
    }
  }

  // ---------------- plinth + floor ----------------
  box(-13, 0, -8.5, 26, 0.9, 17, C.stone);
  box(-12.8, 0.9, -8.3, 25.6, 0.08, 16.6, C.floor);
  box(-9, 0.98, -5, 18, 0.02, 10, C.floorDark);
  box(-3.5, 0, 8.5, 7, 0.45, 1.1, C.stone); // front step

  // ---------------- columns ----------------
  const colTop = 4.7;
  const column = (x, z, top = colTop, s = 0.5) => {
    box(x - 0.4, 0.98, z - 0.4, 0.8, 0.35, 0.8, C.black); // umpak base stone
    box(x - s / 2, 1.33, z - s / 2, s, top - 1.33, s, C.wood);
    box(x - s / 2 - 0.05, top - 0.5, z - s / 2 - 0.05, s + 0.1, 0.15, s + 0.1, C.gold);
  };
  const xs = [-11.8, -7.6, -3.1, 3.1, 7.6, 11.8];
  xs.forEach((x) => {
    column(x, 7.3);
    column(x, -7.3);
  });
  [-2.4, 2.4].forEach((z) => {
    column(-11.8, z);
    column(11.8, z);
  });
  // soko guru — the 4 tall inner pillars that carry the tall roof
  [-3, 3].forEach((x) => [-2.2, 2.2].forEach((z) => column(x, z, 8.2, 0.7)));

  // ---------------- walls ----------------
  box(-11.8, 0.98, -7.3, 23.6, colTop - 0.98, 0.3, C.interior); // dark back interior
  box(-11.8, 0.98, -7.3, 0.25, colTop - 0.98, 14.6, C.interior);
  box(11.55, 0.98, -7.3, 0.25, colTop - 0.98, 14.6, C.interior);
  box(-2.2, 0.98, -1.5, 4.4, 3.4, 0.2, C.woodDark); // inner gebyok door frame
  box(-1.6, 0.98, -1.35, 3.2, 3.0, 0.1, C.interior);

  // front + side half-walls: black base, cream lattice, dark rails
  const panel = (x0, x1, z, axis = 'x') => {
    const len = x1 - x0;
    const put = (a, y, b, la, h, lb, c) =>
      axis === 'x' ? box(a, y, b, la, h, lb, c) : box(b, y, a, lb, h, la, c);
    put(x0, 0.98, z - 0.15, len, 0.9, 0.3, C.black);
    put(x0, 1.88, z - 0.1, len, 1.0, 0.2, C.cream);
    for (let a = x0 + 0.45; a < x1 - 0.2; a += 0.55) put(a, 1.98, z - 0.14, 0.08, 0.8, 0.28, C.woodDark);
    put(x0, 1.88, z - 0.16, len, 0.1, 0.32, C.woodDark);
    put(x0, 2.84, z - 0.16, len, 0.12, 0.32, C.woodDark);
  };
  panel(-11.55, -7.85, 7.3);
  panel(-7.35, -3.35, 7.3);
  panel(3.35, 7.35, 7.3);
  panel(7.85, 11.55, 7.3);
  panel(-7.05, -2.65, -11.8, 'z');
  panel(2.65, 7.05, -11.8, 'z');
  panel(-7.05, -2.65, 11.8, 'z');
  panel(2.65, 7.05, 11.8, 'z');

  // ---------------- roof ----------------
  box(-13.6, colTop, -9.1, 27.2, 0.35, 18.2, C.woodDark); // eave ceiling beam
  tier(colTop + 0.3, 31, 21.5, 26.5, 17.4, 1.0, 3); // penitih (lowest skirt)
  box(-13.4, colTop + 1.25, -8.85, 26.8, 0.35, 17.7, C.fascia);
  box(-15.5, colTop + 0.3, -10.75, 31, 0.18, 21.5, C.roofEdge); // eave lip
  tier(colTop + 1.6, 27.4, 18.3, 17.6, 10.2, 2.1, 5); // penanggap
  box(-7.2, colTop + 3.55, -4.3, 14.4, 0.6, 8.6, C.fascia); // gap band under brunjung
  tier(colTop + 3.4, 14.6, 9.4, 3.2, 0.7, 7.6, 14); // brunjung — the tall steep crown
  const ridgeY = colTop + 11;
  box(-1.8, ridgeY, -0.4, 3.6, 0.35, 0.8, C.roofEdge);
  // mustaka ornament on the ridge
  box(-0.45, ridgeY + 0.35, -0.2, 0.9, 0.9, 0.4, C.silver);
  box(-0.25, ridgeY + 1.25, -0.12, 0.5, 0.5, 0.24, C.silver, 0, 0, Math.PI / 4);
  box(-1.45, ridgeY + 0.35, -0.06, 0.12, 1.9, 0.12, C.silver);
  box(1.33, ridgeY + 0.35, -0.06, 0.12, 1.9, 0.12, C.silver);
  horn(-1.75, ridgeY + 0.3, 0, -1, 0);
  horn(1.75, ridgeY + 0.3, 0, 1, 0);
  // horns at the eave corners
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => horn(15.3 * sx, colTop + 0.4, 10.6 * sz, sx, sz)));

  // ---------------- plants ----------------
  const palm = (x, z, s = 1) => {
    box(x - 0.55 * s, 0.12, z - 0.55 * s, 1.1 * s, 1.0 * s, 1.1 * s, C.pot);
    box(x - 0.12, 1.1 * s, z - 0.12, 0.24, 1.6 * s, 0.24, C.trunk);
    const top = 1.1 * s + 1.6 * s;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + rand();
      const len = (1.6 + rand() * 0.6) * s;
      const cx = x + Math.cos(a) * len * 0.45;
      const cz = z + Math.sin(a) * len * 0.45;
      box(cx - len / 2, top - 0.2, cz - 0.15, len, 0.12, 0.45 * s, i % 2 ? C.leafA : C.leafB, 0, -a, -0.45 - rand() * 0.3);
    }
  };
  palm(-14.6, 9.6, 1.2);
  palm(14.6, 9.6, 1.2);
  palm(-9.6, 10.2);
  palm(9.6, 10.2);
  palm(-15.5, -6);
  palm(15.5, -6);

  const tree = (x, z, s) => {
    box(x - 0.5 * s, 0, z - 0.5 * s, 1 * s, 3.2 * s, 1 * s, C.trunk);
    box(x - 2.2 * s, 2.8 * s, z - 2.2 * s, 4.4 * s, 3 * s, 4.4 * s, rand() < 0.5 ? C.leafA : C.leafB);
    box(x - 1.5 * s, 5.8 * s, z - 1.5 * s, 3 * s, 1.8 * s, 3 * s, C.leafB);
    if (rand() < 0.6) box(x + 0.6 * s, 4 * s, z - 2.6 * s, 2 * s, 2 * s, 2 * s, C.leafA);
  };
  for (let x = -70; x <= 70; x += 6 + rand() * 6) {
    const z = -26 - rand() * 18;
    if (Math.abs(x) < 9 && z > -30) continue;
    tree(x, z, 0.9 + rand() * 0.8);
  }
  tree(-34, 4, 1.2);
  tree(38, -2, 1.35);
  tree(-46, 18, 1.1);
  tree(50, 14, 1.0);

  // ---------------- side pavilions (white walls, limasan roofs) ----------------
  const pavilion = (cx, cz, w, d) => {
    box(cx - w / 2, 0, cz - d / 2, w, 0.5, d, C.stone);
    box(cx - w / 2 + 0.4, 0.5, cz - d / 2 + 0.4, w - 0.8, 2.6, d - 0.8, C.wall);
    for (let x = cx - w / 2 + 1.2; x < cx + w / 2 - 1.2; x += 2.2) box(x, 1.2, cz + d / 2 - 0.42, 1.2, 1.2, 0.06, C.interior);
    hip(cx, 3.1, cz, w + 1.6, d + 1.6, w * 0.45, 0.6, 2.4, C.roofA);
  };
  pavilion(-28, -10, 11, 6);
  pavilion(29, -12, 9, 6);

  const merged = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());
  unit.dispose();
  return merged;
}

export default function VoxelJoglo3D({ reducedMotion }) {
  const hostRef = useRef(null);
  const reducedRef = useRef(reducedMotion);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog('#eef6f0', 110, 230);

    const world = new THREE.Mesh(buildGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true }));
    scene.add(world);

    // Blocky Roblox clouds
    const rand = mulberry32(5);
    const clouds = Array.from({ length: 7 }, () => ({
      x: rand() * 240 - 120,
      y: 34 + rand() * 18,
      z: -70 - rand() * 40,
      w: 12 + rand() * 16,
      v: 0.8 + rand() * 0.9,
    }));
    const cloudMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.55, fog: false }),
      clouds.length * 3
    );
    scene.add(cloudMesh);

    scene.add(new THREE.HemisphereLight('#ffffff', '#6f8f6a', 1.35));
    const sun = new THREE.DirectionalLight('#fff4e0', 1.6);
    sun.position.set(-40, 60, 50);
    scene.add(sun);
    const fill = new THREE.DirectionalLight('#dff5e6', 0.35);
    fill.position.set(50, 20, -30);
    scene.add(fill);

    const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 400);
    const frame = { dist: 80, ty: 6, elev: 0.22, base: -0.32 };
    let mouseX = 0;
    let mouseY = 0;

    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.aspect = aspect;
      const wide = !window.matchMedia('(max-width: 960px)').matches;
      const halfV = Math.tan(THREE.MathUtils.degToRad(15));
      // world width that should span the screen; house sits on the right on desktop
      const W = wide ? 90 : 58;
      frame.dist = Math.max(W / 2 / (halfV * aspect), wide ? 60 : 58);
      frame.ty = wide ? 10.5 : 5.5;
      if (wide) camera.setViewOffset(w, h, -w * 0.17, -h * 0.07, w, h);
      else camera.clearViewOffset();
      camera.updateProjectionMatrix();
    };

    const m = new THREE.Matrix4();
    const placeClouds = (t) => {
      clouds.forEach((c, i) => {
        const x = ((c.x + c.v * t + 150) % 300) - 150;
        m.makeScale(c.w, 2.4, 7).setPosition(x, c.y, c.z);
        cloudMesh.setMatrixAt(i * 3, m);
        m.makeScale(c.w * 0.55, 2.2, 6).setPosition(x - c.w * 0.1, c.y + 2.2, c.z);
        cloudMesh.setMatrixAt(i * 3 + 1, m);
        m.makeScale(c.w * 0.3, 1.8, 5).setPosition(x + c.w * 0.2, c.y + 3.6, c.z);
        cloudMesh.setMatrixAt(i * 3 + 2, m);
      });
      cloudMesh.instanceMatrix.needsUpdate = true;
    };

    const placeCamera = (t) => {
      const sway = reducedRef.current ? 0 : Math.sin(t * 0.12) * 0.16;
      const a = frame.base + sway + mouseX * 0.06;
      const el = frame.elev - mouseY * 0.03;
      const d = frame.dist;
      camera.position.set(Math.sin(a) * Math.cos(el) * d, frame.ty + Math.sin(el) * d, Math.cos(a) * Math.cos(el) * d);
      camera.lookAt(0, frame.ty, 0);
    };

    resize();
    placeClouds(0);
    placeCamera(0);
    renderer.render(scene, camera);

    let raf = 0;
    let visible = true;
    let simT = 0;
    const clock = new THREE.Clock();
    const loop = () => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(clock.getDelta(), 0.1);
      if (!reducedRef.current) simT += dt;
      placeClouds(simT);
      placeCamera(simT);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf) {
        clock.getDelta();
        raf = requestAnimationFrame(loop);
      }
    };
    start();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(host);
    const onVis = () => !document.hidden && start();
    document.addEventListener('visibilitychange', onVis);
    const ro = new ResizeObserver(() => {
      resize();
      placeCamera(simT);
      renderer.render(scene, camera);
    });
    ro.observe(host);
    const onMove = (ev) => {
      const r = host.getBoundingClientRect();
      mouseX = ((ev.clientX - r.left) / r.width) * 2 - 1;
      mouseY = ((ev.clientY - r.top) / r.height) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      scene.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="voxel-city-3d" aria-hidden="true" />;
}
