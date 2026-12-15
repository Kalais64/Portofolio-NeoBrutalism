import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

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
        <svg
          className="loader-towers"
          viewBox="0 0 240 150"
          fill="none"
          aria-hidden="true"
        >
          {/* Baseline */}
          <line x1="12" y1="142" x2="228" y2="142" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
          {/* Rising Jakarta Skyline Wireframe */}
          <motion.rect
            x="28"
            y="78"
            width="24"
            height="64"
            stroke="#64748b"
            strokeWidth="1.2"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            style={{ transformOrigin: '40px 142px' }}
            transition={{ duration: 0.6, delay: 0.05 }}
          />
          {/* Wisma 46 inspired nib tower */}
          <motion.path
            d="M64 142 V54 L76 30 L88 54 V142 Z"
            stroke="#94a3b8"
            strokeWidth="1.3"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            style={{ transformOrigin: '76px 142px' }}
            transition={{ duration: 0.75, delay: 0.12 }}
          />
          {/* Center Grand Spire (Autograph / Thamrin Nine inspired) */}
          <motion.g
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            style={{ transformOrigin: '120px 142px' }}
            transition={{ duration: 0.9, delay: 0.18 }}
          >
            <rect x="102" y="28" width="36" height="114" stroke="#f59e0b" strokeWidth="1.6" fill="rgba(245,158,11,0.06)" />
            <line x1="120" y1="8" x2="120" y2="28" stroke="#f59e0b" strokeWidth="1.6" />
            <circle cx="120" cy="8" r="2.2" fill="#ef4444" />
            <line x1="110" y1="44" x2="130" y2="44" stroke="rgba(245,158,11,0.4)" strokeWidth="1" />
            <line x1="110" y1="62" x2="130" y2="62" stroke="rgba(245,158,11,0.4)" strokeWidth="1" />
            <line x1="110" y1="80" x2="130" y2="80" stroke="rgba(245,158,11,0.4)" strokeWidth="1" />
            <line x1="110" y1="98" x2="130" y2="98" stroke="rgba(245,158,11,0.4)" strokeWidth="1" />
          </motion.g>
          {/* Gama Tower inspired diagonal top */}
          <motion.path
            d="M150 142 V48 L178 36 V142 Z"
            stroke="#3b82f6"
            strokeWidth="1.3"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            style={{ transformOrigin: '164px 142px' }}
            transition={{ duration: 0.8, delay: 0.22 }}
          />
          <motion.rect
            x="188"
            y="70"
            width="24"
            height="72"
            stroke="#64748b"
            strokeWidth="1.2"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            style={{ transformOrigin: '200px 142px' }}
            transition={{ duration: 0.65, delay: 0.28 }}
          />
        </svg>

        <div className="loader-percent mono">{String(progress).padStart(2, '0')}%</div>

        <div className="loader-bar-track" aria-hidden="true">
          <div className="loader-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="loader-caption mono">
          {progress < 45
            ? 'ELEVATING JAKARTA SKYLINE...'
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
