import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

// Voxel towers that stack block by block as the loader fills.
const S = 14;
const D = 7;
const HEIGHTS = [3, 5, 8, 6, 4];
const CUBES = [];
const maxH = Math.max(...HEIGHTS);
for (let r = 0; r < maxH; r++) {
  HEIGHTS.forEach((h, col) => {
    if (r < h) CUBES.push({ x: 40 + col * (S + 20), y: 142 - (r + 1) * S, gold: col === 2 && r === h - 1 });
  });
}

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1350;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <motion.div
      className="loader-overlay"
      role="status"
      aria-live="polite"
      aria-label="Loading Kalas Yuoko Portfolio"
      initial={{ y: 0, opacity: 1 }}
      exit={{ y: '-100%', opacity: 0.95 }}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="loader-top mono">
        <span>KALAS YUOKO // PORTFOLIO</span>
        <button type="button" className="loader-skip mono" onClick={onComplete}>
          Skip →
        </button>
      </div>

      <div className="loader-center">
        <svg className="loader-towers" viewBox="0 0 240 150" fill="none" aria-hidden="true">
          <line x1="12" y1="142" x2="228" y2="142" stroke="#1d2b53" strokeWidth="1" />
          {CUBES.map((c, i) => {
            const placed = progress >= ((i + 1) / CUBES.length) * 96;
            const { x, y } = c;
            return (
              <g key={i} className={`voxel-cube${placed ? '' : ' pending'}`}>
                <rect x={x} y={y} width={S} height={S} fill={c.gold ? '#ffc23d' : (i % 3 === 0 ? '#ff8a7a' : i % 3 === 1 ? '#6fdcbf' : '#8db4ff')} stroke="#1d2b53" strokeWidth="1" />
                <polygon points={`${x},${y} ${x + D},${y - D} ${x + S + D},${y - D} ${x + S},${y}`} fill={c.gold ? '#ffe08a' : '#ffffff'} />
                <polygon points={`${x + S},${y} ${x + S + D},${y - D} ${x + S + D},${y + S - D} ${x + S},${y + S}`} fill={c.gold ? '#d69a00' : '#1d2b53'} />
              </g>
            );
          })}
        </svg>

        <div className="loader-percent mono">{String(progress).padStart(2, '0')}%</div>

        <div className="loader-bar-track" aria-hidden="true">
          <div className="loader-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="loader-caption mono">
          {progress < 45
            ? 'PLACING VOXELS...'
            : progress < 85
            ? 'LOADING WORLDS & ENGINEERING SPECS...'
            : 'READY'}
        </div>
      </div>

      <div className="loader-bottom mono">
        <span>{PROFILE.coordinates}</span>
        <span>CIKARANG / JAKARTA, ID</span>
      </div>
    </motion.div>
  );
}
