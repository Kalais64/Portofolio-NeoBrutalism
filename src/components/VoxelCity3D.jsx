import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Voxel Jakarta at dusk: Sudirman-style skyline (a nib-spired, glass-crowned
// centerpiece tower, gold-crowned twin towers, glowing hotels), a road with
// moving traffic, and a dense red-roof kampung in the foreground.
// All geometry is unit cubes in a handful of InstancedMeshes.
//   solid = lit by scene lights (walls, roofs, trees)
//   glow  = unlit, self-colored (windows, crowns, street lights)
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

const WARM = ['#ffcf7a', '#ffb347', '#ffe3a8', '#ffc061'];
const COOL = ['#cfe6ff', '#e6f3ff'];

function buildScene() {
  const rand = mulberry32(46);
  const pick = (a) => a[Math.floor(rand() * a.length)];
  const solid = [];
  const glow = [];
  const beacons = [];
  const cube = (list, x, y, z, color, sx = 1, sy = 1, sz = 1) =>
    list.push({ x: x + sx / 2, y: y + sy / 2, z: z + sz / 2, sx, sy, sz, color });

  // Generic voxel tower: hollow perimeter shell, floor bands, random lit windows.
  const tower = ({ x, z, w, d, h, wall, glass = '#6f86b8', lit = 0.3, warm = true, band = 3, y0 = 0 }) => {
    const band2 = new THREE.Color(wall).multiplyScalar(0.82).getStyle();
    for (let y = y0; y < y0 + h; y++) {
      for (let i = 0; i < w; i++) {
        for (let k = 0; k < d; k++) {
          const edge = i === 0 || k === 0 || i === w - 1 || k === d - 1;
          if (!edge) continue;
          const corner = (i === 0 || i === w - 1) && (k === 0 || k === d - 1);
          if (corner || (y - y0) % band === band - 1) cube(solid, x + i, y, z + k, corner ? wall : band2);
          else if (rand() < lit) cube(glow, x + i, y, z + k, pick(warm ? WARM : COOL));
          else cube(solid, x + i, y, z + k, glass);
        }
      }
    }
    cube(solid, x, y0 + h, z, band2, w, 0.4, d); // roof slab
    return y0 + h + 0.4;
  };

  const beacon = (x, y, z) => beacons.push({ x, y, z, sx: 0.35, sy: 0.35, sz: 0.35, color: '#ff3b3b' });

  const crownSpire = (x, z, w, d, top) => {
    // stepped gold crown + thin spire (twin towers on the left)
    cube(glow, x, top, z, '#ffd36b', w, 1, d);
    cube(glow, x + 0.5, top + 1, z + 0.5, '#ffe7a3', w - 1, 1, d - 1);
    const cx = x + w / 2;
    const cz = z + d / 2;
    [0.8, 0.6, 0.45, 0.3, 0.2].forEach((s, n) => cube(glow, cx - s / 2, top + 2 + n * 1.3, cz - s / 2, '#fff1c4', s, 1.3, s));
    beacon(cx - 0.17, top + 8.6, cz - 0.17);
  };

  const crownDome = (x, z, w, d, top) => {
    cube(glow, x + 0.25, top, z + 0.25, '#ffb347', w - 0.5, 1, d - 0.5);
    cube(glow, x + 0.75, top + 1, z + 0.75, '#ffcf7a', w - 1.5, 0.9, d - 1.5);
    cube(glow, x + w / 2 - 0.3, top + 1.9, z + d / 2 - 0.3, '#ffe3a8', 0.6, 1.4, 0.6);
  };

  const crownCap = (x, z, w, d, top) => {
    cube(glow, x, top, z, '#ffd9a0', w, 0.6, d);
    cube(solid, x + 0.5, top + 0.6, z + 0.5, '#9aa3c0', w - 1, 1, d - 1);
    beacon(x + w / 2 - 0.17, top + 1.7, z + d / 2 - 0.17);
  };

  // --- far background haze towers (cheap: one box + a few lights) --------
  for (let x = -110; x < 110; x += 4 + rand() * 5) {
    const h = 8 + rand() * 20;
    const w = 3 + rand() * 3;
    const z = -40 - rand() * 14;
    cube(solid, x, 0, z, pick(['#4f5c8c', '#58669a', '#4a557f']), w, h, 3);
    for (let n = 0; n < 6; n++) {
      if (rand() < 0.6) cube(glow, x + rand() * (w - 0.6), rand() * (h - 1), z + 3, pick(WARM), 0.6, 0.6, 0.05);
    }
  }

  // --- main skyline -------------------------------------------------------
  const sky = [
    { x: -76, z: -10, w: 4, d: 4, h: 14, wall: '#c9c4d6', lit: 0.25 },
    { x: -68, z: -16, w: 5, d: 4, h: 20, wall: '#b8bfd6', glass: '#5d76ad', lit: 0.2, crown: 'cap' },
    { x: -60, z: -6, w: 3, d: 3, h: 30, wall: '#ece6ee', glass: '#8a93b8', lit: 0.35, crown: 'spire' },
    { x: -53, z: -6, w: 3, d: 3, h: 30, wall: '#ece6ee', glass: '#8a93b8', lit: 0.35, crown: 'spire' },
    { x: -63, z: 0, w: 7, d: 4, h: 17, wall: '#f1eef4', glass: '#9aa1bf', lit: 0.3 },
    { x: -46, z: -12, w: 4, d: 4, h: 24, wall: '#a9b4d4', glass: '#4f6fae', lit: 0.15, warm: false },
    { x: -41, z: -3, w: 4, d: 4, h: 31, wall: '#8fa2cf', glass: '#3f64ad', lit: 0.18, warm: false, crown: 'cap' },
    { x: -35, z: 1, w: 3, d: 3, h: 18, wall: '#dcd3c6', lit: 0.4 },
    { x: -29, z: -6, w: 5, d: 4, h: 36, wall: '#d9c8b4', glass: '#7a6a63', lit: 0.45, band: 2, crown: 'cap' },
    { x: -21, z: -14, w: 4, d: 4, h: 22, wall: '#b7bdd8', lit: 0.2 },
    { x: -15, z: -8, w: 3, d: 3, h: 29, wall: '#c8c3cf', glass: '#6a79a8', lit: 0.3, crown: 'dome' },
    { x: -9, z: -1, w: 4, d: 4, h: 21, wall: '#cfc9d6', lit: 0.35 },
    { x: 1, z: -14, w: 4, d: 3, h: 24, wall: '#aab3d2', lit: 0.2 },
    { x: 22, z: -11, w: 5, d: 4, h: 27, wall: '#cbb79f', glass: '#806e66', lit: 0.5, band: 2, crown: 'cap' },
    { x: 27, z: -2, w: 8, d: 5, h: 25, wall: '#e8c38e', glass: '#a5794d', lit: 0.75, band: 2 },
    { x: 36, z: -6, w: 5, d: 4, h: 30, wall: '#e2b67f', glass: '#9a6d45', lit: 0.65, band: 2, crown: 'cap' },
    { x: 42, z: -13, w: 3, d: 3, h: 23, wall: '#9fb0d6', glass: '#4c6dad', lit: 0.25, crown: 'dome' },
    { x: 47, z: -3, w: 4, d: 4, h: 17, wall: '#d6cfc6', lit: 0.4 },
    { x: 53, z: -8, w: 4, d: 4, h: 33, wall: '#cdb59b', glass: '#6c5d58', lit: 0.45, crown: 'cap' },
    { x: 59, z: -8, w: 4, d: 4, h: 33, wall: '#cdb59b', glass: '#6c5d58', lit: 0.45, crown: 'cap' },
    { x: 66, z: -15, w: 4, d: 3, h: 20, wall: '#b4bad4', lit: 0.25 },
    { x: 72, z: -6, w: 5, d: 4, h: 15, wall: '#d8d1cb', lit: 0.35 },
  ];
  sky.forEach((b) => {
    const top = tower(b);
    if (b.crown === 'spire') crownSpire(b.x, b.z, b.w, b.d, top);
    if (b.crown === 'dome') crownDome(b.x, b.z, b.w, b.d, top);
    if (b.crown === 'cap') crownCap(b.x, b.z, b.w, b.d, top);
  });
  // low-rise fillers between towers
  for (let x = -80; x < 80; x += 2 + rand() * 3) {
    if (rand() < 0.45) continue;
    tower({ x: Math.floor(x), z: 3 + Math.floor(rand() * 2), w: 2 + Math.floor(rand() * 2), d: 2, h: 3 + Math.floor(rand() * 6), wall: pick(['#d6cfc6', '#c9c2d6', '#e1d8cc']), lit: 0.35, band: 2 });
  }

  // --- centerpiece: nib-spired glass-crowned tower ------------------------
  {
    const x = 11;
    const z = -4;
    tower({ x, z, w: 6, d: 5, h: 40, wall: '#e9dfcf', glass: '#bfb5a6', lit: 0.12, warm: true, band: 2 });
    const glassLayers = [
      [0, 0, 6, 5, 40, 5],
      [0.5, 0.5, 5, 4, 45, 4],
      [1, 1, 4, 3, 49, 3],
      [1.5, 1.2, 3, 2.6, 52, 3],
    ];
    glassLayers.forEach(([ox, oz, w, d, y0, h]) => {
      const nw = Math.ceil(w);
      const nd = Math.ceil(d);
      for (let y = y0; y < y0 + h; y++) {
        const row = (y - y0) % 2 === 0 ? '#45b8f0' : '#2e93d6';
        for (let i = 0; i < nw; i++) {
          for (let k = 0; k < nd; k++) {
            const edge = i === 0 || k === 0 || i === nw - 1 || k === nd - 1;
            if (!edge) continue;
            cube(glow, x + ox + i * (w / nw), y, z + oz + k * (d / nd), rand() < 0.15 ? '#8fe0ff' : row, w / nw, 1, d / nd);
          }
        }
      }
    });
    // the nib: tapering stack on the right side of the crown
    const nx = x + 3.6;
    const nz = z + 2.1;
    const sizes = [1.4, 1.25, 1.1, 0.95, 0.85, 0.75, 0.65, 0.55, 0.45, 0.38, 0.3, 0.24];
    sizes.forEach((s, n) => cube(solid, nx - s / 2, 55 + n * 1.45, nz - s / 2, n % 2 ? '#dfe6f2' : '#f4f6fb', s, 1.45, s));
    beacon(nx - 0.17, 55 + sizes.length * 1.45, nz - 0.17);
  }

  // --- ground, road, street lights ----------------------------------------
  cube(solid, -140, -1, -70, '#2c3446', 280, 1, 180);
  cube(solid, -140, -0.98, 5, '#262a38', 280, 1, 4); // road
  for (let x = -138; x < 140; x += 4) cube(glow, x, 0.03, 6.95, '#f7e7b0', 1.8, 0.04, 0.1); // lane dashes
  for (let x = -130; x < 130; x += 9) {
    cube(solid, x, 0, 9.2, '#3a3f52', 0.2, 3.2, 0.2);
    cube(glow, x - 0.2, 3.2, 9, '#ffd68a', 0.6, 0.3, 0.6);
  }

  // --- foreground kampung: red roofs, white walls, trees ------------------
  const ROOF = ['#c2553f', '#b34a3a', '#d06a4b', '#9c3f35', '#c96f3c'];
  const WALL = ['#e9e3d8', '#d9d2c6', '#f2eee6', '#cfc8d6', '#e3d6c3'];
  for (let z = 11; z < 78; z += 3.2 + rand() * 0.8) {
    for (let x = -120; x < 120; x += 3 + rand() * 1.6) {
      const r = rand();
      const jx = x + (rand() - 0.5) * 0.8;
      const jz = z + (rand() - 0.5) * 0.8;
      if (r < 0.22) {
        const g = pick(['#2f5a3e', '#3c6b47', '#2a4f3a', '#45764d']);
        const s = 1.6 + rand() * 1.4;
        cube(solid, jx + s / 2 - 0.2, 0, jz + s / 2 - 0.2, '#4a3528', 0.4, 1.2, 0.4);
        cube(solid, jx, 1.1, jz, g, s, s * 0.9, s);
        if (rand() < 0.5) cube(solid, jx + s * 0.2, 1.1 + s * 0.9, jz + s * 0.2, g, s * 0.6, s * 0.5, s * 0.6);
        continue;
      }
      if (r < 0.27) continue;
      const w = 2 + Math.floor(rand() * 2);
      const d = 2;
      const h = rand() < 0.3 ? 2 : 1;
      cube(solid, jx, 0, jz, pick(WALL), w, h * 1.2, d);
      const roof = pick(ROOF);
      cube(solid, jx - 0.15, h * 1.2, jz - 0.15, roof, w + 0.3, 0.5, d + 0.3);
      cube(solid, jx + 0.2, h * 1.2 + 0.5, jz + 0.5, new THREE.Color(roof).multiplyScalar(0.85).getStyle(), w - 0.4, 0.45, d - 1);
      if (rand() < 0.35) cube(glow, jx + 0.4 + rand() * (w - 1.2), 0.3, jz + d, pick(WARM), 0.5, 0.45, 0.06);
      if (h === 2 && rand() < 0.4) cube(glow, jx + 0.4, 1.5, jz + d, pick(WARM), 0.5, 0.4, 0.06);
    }
  }

  // small mosque, front-left
  {
    const x = -34;
    const z = 50;
    cube(solid, x, 0, z, '#f1eef4', 5, 2.2, 5);
    cube(solid, x + 0.6, 2.2, z + 0.6, '#f6f4f8', 3.8, 1, 3.8);
    cube(solid, x + 1.1, 3.2, z + 1.1, '#f6f4f8', 2.8, 0.9, 2.8);
    cube(solid, x + 1.6, 4.1, z + 1.6, '#f6f4f8', 1.8, 0.7, 1.8);
    cube(glow, x + 2.3, 4.8, z + 2.3, '#ffe3a8', 0.4, 0.9, 0.4);
    cube(solid, x + 5.6, 0, z + 0.4, '#eceaf1', 0.8, 7, 0.8);
    cube(glow, x + 5.5, 7, z + 0.3, '#ffe3a8', 1, 0.5, 1);
    cube(glow, x + 1.5, 0.6, z + 5, '#ffcf7a', 2, 1, 0.06);
  }

  return { solid, glow, beacons };
}

function instanced(list, material) {
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, Math.max(1, list.length));
  const m = new THREE.Matrix4();
  const c = new THREE.Color();
  list.forEach((b, i) => {
    m.makeScale(b.sx, b.sy, b.sz).setPosition(b.x, b.y, b.z);
    mesh.setMatrixAt(i, m);
    mesh.setColorAt(i, c.set(b.color));
  });
  return mesh;
}

export default function VoxelCity3D({ reducedMotion }) {
  const hostRef = useRef(null);
  const reducedRef = useRef(reducedMotion);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog('#6c6fb8', 120, 260);

    const { solid, glow, beacons } = buildScene();
    scene.add(instanced(solid, new THREE.MeshLambertMaterial()));
    scene.add(instanced(glow, new THREE.MeshBasicMaterial({ fog: false })));
    const beaconMesh = instanced(beacons, new THREE.MeshBasicMaterial({ fog: false }));
    scene.add(beaconMesh);

    // Traffic: car bodies + head/tail lights
    const rand = mulberry32(7);
    const cars = Array.from({ length: 26 }, (_, i) => ({
      dir: i % 2 ? 1 : -1,
      pos: rand() * 260 - 130,
      speed: 9 + rand() * 7,
      color: ['#1f2433', '#3b4256', '#7a2e2e', '#d9d9e3', '#2c4a7a'][i % 5],
    }));
    const bodyMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial(), cars.length);
    const lightMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ fog: false }), cars.length * 2);
    const col = new THREE.Color();
    cars.forEach((car, i) => {
      bodyMesh.setColorAt(i, col.set(car.color));
      lightMesh.setColorAt(i * 2, col.set('#fff6d8'));
      lightMesh.setColorAt(i * 2 + 1, col.set('#ff3b3b'));
    });
    scene.add(bodyMesh, lightMesh);

    // Dusk clouds: flat translucent voxel slabs far behind the skyline
    const clouds = Array.from({ length: 6 }, () => ({
      x: rand() * 320 - 160,
      y: 80 + rand() * 40,
      z: -120 - rand() * 40,
      w: 30 + rand() * 40,
      v: 0.6 + rand() * 0.8,
    }));
    const cloudMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ color: '#5a62a8', transparent: true, opacity: 0.35, fog: false }),
      clouds.length * 2
    );
    scene.add(cloudMesh);

    // Lights: cool dusk ambient + warm low sunset key from the front-left
    scene.add(new THREE.HemisphereLight('#a7b4ff', '#3b2e45', 1.15));
    const key = new THREE.DirectionalLight('#ffc89a', 1.25);
    key.position.set(-60, 40, 80);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#7f8cff', 0.6);
    rim.position.set(50, 30, -60);
    scene.add(rim);

    const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 500);
    const frame = { dist: 150, cx: 0, ty: 30, camY: 26 };
    let mouseX = 0;
    let mouseY = 0;

    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.aspect = aspect;
      const wide = !window.matchMedia('(max-width: 960px)').matches;
      const W = wide ? 168 : 112; // world width to fit across the screen
      const halfV = Math.tan(THREE.MathUtils.degToRad(15));
      const dist = W / 2 / (halfV * aspect);
      const halfH = dist * halfV;
      frame.dist = dist;
      frame.cx = wide ? -16 : 12;
      // Skyline base sits ~30% up from the bottom so the kampung fills the foreground.
      frame.ty = halfH * 0.4;
      frame.camY = frame.ty + 20; // elevated viewpoint, looking slightly down
      camera.updateProjectionMatrix();
    };

    const m = new THREE.Matrix4();

    const placeDynamic = (t) => {
      cars.forEach((car, i) => {
        let x = car.pos + car.dir * car.speed * t;
        x = ((((x + 130) % 260) + 260) % 260) - 130;
        const z = car.dir > 0 ? 7.6 : 5.9;
        m.makeScale(1.8, 0.7, 0.9).setPosition(x, 0.4, z);
        bodyMesh.setMatrixAt(i, m);
        m.makeScale(0.12, 0.25, 0.7).setPosition(x + car.dir * 0.95, 0.4, z);
        lightMesh.setMatrixAt(i * 2, m);
        m.makeScale(0.12, 0.25, 0.7).setPosition(x - car.dir * 0.95, 0.4, z);
        lightMesh.setMatrixAt(i * 2 + 1, m);
      });
      bodyMesh.instanceMatrix.needsUpdate = true;
      lightMesh.instanceMatrix.needsUpdate = true;

      clouds.forEach((c, i) => {
        const x = ((c.x + c.v * t + 200) % 400) - 200;
        m.makeScale(c.w, 3, 10).setPosition(x, c.y, c.z);
        cloudMesh.setMatrixAt(i * 2, m);
        m.makeScale(c.w * 0.55, 2.4, 8).setPosition(x + c.w * 0.15, c.y + 2.6, c.z + 1);
        cloudMesh.setMatrixAt(i * 2 + 1, m);
      });
      cloudMesh.instanceMatrix.needsUpdate = true;

      beaconMesh.visible = reducedRef.current || Math.floor(t * 1.2) % 2 === 0;
    };

    const placeCamera = (t) => {
      const sway = reducedRef.current ? 0 : Math.sin(t * 0.07) * 7;
      camera.position.set(frame.cx + sway + mouseX * 6, frame.camY - mouseY * 3, frame.dist);
      camera.lookAt(frame.cx + sway * 0.4, frame.ty, 0);
    };

    resize();
    placeDynamic(0);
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
      placeDynamic(simT);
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
    const onMove = (e) => {
      const r = host.getBoundingClientRect();
      mouseX = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouseY = ((e.clientY - r.top) / r.height) * 2 - 1;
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
