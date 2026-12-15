import { useMemo } from 'react';
import { motion } from 'framer-motion';

// Deterministic PRNG so the skyline is identical on every load.
function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LAYERS = {
  far: { size: 10, rows: [6, 16], seed: 7, front: '#1b2740', top: '#2c3d61', side: '#111a2c', lit: 0.08 },
  mid: { size: 12, rows: [6, 16], seed: 21, front: '#15203a', top: '#26395f', side: '#0b1325', lit: 0.14 },
  near: { size: 18, rows: [3, 8], seed: 42, front: '#0d1527', top: '#1d2c4a', side: '#060b17', lit: 0.1 },
};

// Hand-placed landmarks (column index in that layer's grid).
const LANDMARKS = {
  far: [],
  mid: [
    { type: 'spire', col: 46, w: 7, h: 20 },
    { type: 'nib', col: 20, w: 4, h: 15 },
    { type: 'step', col: 72, w: 6, h: 17 },
    { type: 'spire', col: 92, w: 5, h: 18 },
  ],
  near: [{ type: 'monas', col: 30 }],
};

function generate(name, width, height) {
  const L = LAYERS[name];
  const S = L.size;
  const rand = mulberry32(L.seed);
  const cols = Math.ceil(width / S) + 2;
  const marks = LANDMARKS[name];
  const blds = [];
  let c = -1;
  while (c < cols) {
    const w = 2 + Math.floor(rand() * 5);
    const mark = marks.find((m) => m.col >= c && m.col <= c + w);
    if (mark) {
      if (mark.type === 'monas') {
        blds.push({ col: mark.col - 2, w: 6, h: 2, monas: true });
        c = mark.col + 5;
      } else {
        blds.push({ col: mark.col, w: mark.w, h: mark.h, landmark: mark.type });
        c = mark.col + mark.w + 1;
      }
      continue;
    }
    const [lo, hi] = L.rows;
    const h = lo + Math.floor(rand() * (hi - lo));
    blds.push({ col: c, w, h });
    c += w + (rand() < 0.35 ? 1 : 0);
  }

  return blds.map((b, i) => {
    const x0 = b.col * S;
    const x1 = x0 + b.w * S;
    const yTop = height - b.h * S;
    const windows = [];
    if (!b.monas) {
      for (let r = 1; r < b.h; r++) {
        for (let k = 0; k < b.w; k++) {
          const v = rand();
          if (v < L.lit) windows.push({ x: x0 + k * S, y: yTop + r * S, warm: v < L.lit * 0.65 });
        }
      }
    }
    return { ...b, i, x0, x1, yTop, windows };
  });
}

const STONE = { front: '#64748b', top: '#cbd5e1', side: '#334155' };

function Cube({ x, y, S, d, colors }) {
  return (
    <g>
      <rect x={x} y={y} width={S} height={S} fill={colors.front} />
      <polygon points={`${x},${y} ${x + d},${y - d} ${x + S + d},${y - d} ${x + S},${y}`} fill={colors.top} />
      <polygon points={`${x + S},${y} ${x + S + d},${y - d} ${x + S + d},${y + S - d} ${x + S},${y + S}`} fill={colors.side} />
    </g>
  );
}

function Building({ b, S, d, L, height, animate, delay, pid }) {
  const tops = [];
  for (let k = 0; k < b.w; k++) {
    const x = b.x0 + k * S;
    tops.push(`${x},${b.yTop} ${x + d},${b.yTop - d} ${x + S + d},${b.yTop - d} ${x + S},${b.yTop}`);
  }
  const accent = b.landmark ? '#f59e0b' : null;
  const cx = b.x0 + Math.floor(b.w / 2) * S;

  return (
    <motion.g
      initial={animate ? { scaleY: 0 } : false}
      animate={{ scaleY: 1 }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.9, 0.3, 1.2] }}
      style={{ transformOrigin: `${b.x0}px ${height}px`, transformBox: 'view-box' }}
    >
      {/* right side face */}
      <polygon
        points={`${b.x1},${b.yTop} ${b.x1 + d},${b.yTop - d} ${b.x1 + d},${height - d} ${b.x1},${height}`}
        fill={L.side}
      />
      {/* front face (voxel grid pattern) */}
      <rect x={b.x0} y={b.yTop} width={b.x1 - b.x0} height={height - b.yTop} fill={`url(#${pid})`} />
      {tops.map((p, k) => (
        <polygon key={k} points={p} fill={L.top} stroke="rgba(255,255,255,0.06)" strokeWidth="0.6" />
      ))}
      {b.windows.map((w, k) => (
        <rect
          key={k}
          x={w.x + S * 0.2}
          y={w.y + S * 0.2}
          width={S * 0.6}
          height={S * 0.6}
          fill={w.warm ? '#fbbf24' : '#60a5fa'}
          opacity={w.warm ? 0.55 : 0.4}
        />
      ))}

      {b.landmark && (
        <>
          <rect x={b.x0} y={b.yTop} width={b.x1 - b.x0} height={height - b.yTop} fill="none" stroke={accent} strokeOpacity="0.35" />
          {b.landmark === 'nib' && (
            <>
              <Cube x={cx - S} y={b.yTop - S} S={S} d={d} colors={L} />
              <Cube x={cx} y={b.yTop - S} S={S} d={d} colors={L} />
              <Cube x={cx - S / 2} y={b.yTop - 2 * S} S={S} d={d} colors={L} />
            </>
          )}
          {b.landmark === 'step' && (
            <Cube x={b.x0 + S} y={b.yTop - S} S={S * (b.w - 2)} d={d} colors={L} />
          )}
          {(b.landmark === 'spire' || b.landmark === 'nib') && (
            <>
              <rect x={cx + S / 2 - 1} y={b.yTop - 5 * S} width="2" height={3 * S} fill={accent} />
              <rect x={cx + S / 2 - 3} y={b.yTop - 5 * S - 6} width="6" height="6" fill="#ef4444" className="beacon-pulse" />
            </>
          )}
        </>
      )}

      {b.monas && (
        <>
          {/* Monas: wide base + slim voxel obelisk + gold flame */}
          {Array.from({ length: 10 }).map((_, r) => (
            <Cube key={r} x={b.x0 + 2 * S} y={b.yTop - (r + 1) * S} S={S} d={d} colors={STONE} />
          ))}
          {Array.from({ length: 10 }).map((_, r) => (
            <Cube key={`b${r}`} x={b.x0 + 3 * S} y={b.yTop - (r + 1) * S} S={S} d={d} colors={STONE} />
          ))}
          <Cube x={b.x0 + 2.5 * S} y={b.yTop - 11 * S} S={S} d={d} colors={{ front: '#f59e0b', top: '#fde68a', side: '#b45309' }} />
          <Cube x={b.x0 + 2.75 * S} y={b.yTop - 12 * S} S={S * 0.5} d={d * 0.5} colors={{ front: '#fbbf24', top: '#fef3c7', side: '#d97706' }} />
        </>
      )}
    </motion.g>
  );
}

export default function VoxelSkyline({ layer = 'mid', width = 1440, height = 360, animate = true, baseDelay = 0 }) {
  const L = LAYERS[layer];
  const S = L.size;
  const d = S * 0.5;
  const pid = `voxel-${layer}`;
  const blds = useMemo(() => generate(layer, width, height), [layer, width, height]);

  return (
    <svg className="skyline-svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMax slice">
      <defs>
        <pattern id={pid} width={S} height={S} patternUnits="userSpaceOnUse">
          <rect width={S} height={S} fill={L.front} />
          <path d={`M0 ${S - 0.5} H${S - 0.5} V0`} stroke="rgba(0,0,0,0.35)" strokeWidth="1" fill="none" />
          <path d={`M0.5 ${S} V0.5 H${S}`} stroke="rgba(255,255,255,0.05)" strokeWidth="1" fill="none" />
        </pattern>
      </defs>
      {blds.map((b) => (
        <Building
          key={b.i}
          b={b}
          S={S}
          d={d}
          L={L}
          height={height}
          animate={animate}
          delay={baseDelay + (b.x0 / width) * 0.6}
          pid={pid}
        />
      ))}
    </svg>
  );
}
