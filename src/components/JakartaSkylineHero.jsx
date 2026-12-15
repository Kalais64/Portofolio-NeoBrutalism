import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, FileText, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function JakartaSkylineHero({ reducedMotion }) {
  const heroRef = useRef(null);
  const mouseX = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const farY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 48]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 26]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 10]);

  const farX = useTransform(smoothX, [-1, 1], reducedMotion ? [0, 0] : [-10, 10]);
  const midX = useTransform(smoothX, [-1, 1], reducedMotion ? [0, 0] : [-20, 20]);
  const nearX = useTransform(smoothX, [-1, 1], reducedMotion ? [0, 0] : [-32, 32]);

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const norm = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseX.set(norm);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero"
      onMouseMove={handleMouseMove}
      aria-label="Introduction and Jakarta Skyline"
    >
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-content">
        <motion.div
          className="hero-eyebrow"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="live-dot" aria-hidden="true" />
          <span>{PROFILE.location} • {PROFILE.coordinates}</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          Building <span className="accent">3D Worlds</span>, Full-Stack Systems &amp; Creative Experiences.
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
        >
          I’m <strong>Kalas Yuoko</strong> — Roblox Map Builder &amp; Environment Architect behind{' '}
          <strong>2.7M+ visits</strong>, Full Stack Developer (Flutter, Firebase, ERP), and Information Systems
          undergraduate at President University (GPA 3.93/4.00).
        </motion.p>

        <motion.div
          className="hero-ctas"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
        >
          <a href="#worlds" className="btn-primary">
            <Layers size={16} aria-hidden="true" />
            <span>Explore Selected Works</span>
            <ArrowDownRight size={16} aria-hidden="true" />
          </a>
          <a
            href={PROFILE.portfolioPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <FileText size={16} aria-hidden="true" />
            <span>Technical Portfolio PDF</span>
          </a>
          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <span>Download CV</span>
          </a>
        </motion.div>
      </div>

      {/* Grand Jakarta Skyline — Lightweight Multi-Layer Architectural SVG */}
      <div className="skyline-stage" aria-hidden="true">
        {/* Layer 1: Far Horizon + Monas Silhouette + Distant Towers */}
        <motion.div className="skyline-layer" style={{ y: farY, x: farX }}>
          <svg className="skyline-svg" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="farGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e293b" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#0b1220" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            {/* Subtle Monas Monument on left-center horizon */}
            <g fill="#1e293b" opacity="0.72">
              <polygon points="392,360 400,205 404,205 412,360" />
              <rect x="386" y="328" width="32" height="32" />
              <polygon points="398,205 402,190 406,205" fill="#f59e0b" opacity="0.85" />
            </g>
            {/* Far background skyline */}
            <path
              d="M0 360 V250 H55 V215 H95 V260 H145 V195 H198 V255 H250 V220 H315 V265 H455 V185 H515 V235 H585 V165 H640 V240 H735 V175 H795 V230 H880 V190 H945 V250 H1025 V178 H1085 V245 H1175 V205 H1245 V255 H1335 V210 H1440 V360 Z"
              fill="url(#farGrad)"
            />
          </svg>
        </motion.div>

        {/* Layer 2: Mid SCBD / Thamrin Iconic Skyscrapers */}
        <motion.div className="skyline-layer" style={{ y: midY, x: midX }}>
          <svg className="skyline-svg" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="midTower" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#17233a" />
                <stop offset="100%" stopColor="#090e1a" />
              </linearGradient>
              <pattern id="winGridAmber" width="12" height="14" patternUnits="userSpaceOnUse">
                <rect x="2" y="3" width="5" height="6" fill="#fbbf24" opacity="0.22" />
              </pattern>
              <pattern id="winGridBlue" width="10" height="12" patternUnits="userSpaceOnUse">
                <rect x="2" y="3" width="4" height="5" fill="#60a5fa" opacity="0.2" />
              </pattern>
            </defs>

            {/* Left SCBD Cluster */}
            <rect x="90" y="150" width="76" height="210" fill="url(#midTower)" stroke="rgba(148,163,184,0.18)" />
            <rect x="98" y="162" width="60" height="180" fill="url(#winGridBlue)" />

            {/* Wisma 46 Iconic Nib Tower */}
            <path d="M235 360 V135 L270 72 L305 135 V360 Z" fill="url(#midTower)" stroke="rgba(245,158,11,0.32)" strokeWidth="1.2" />
            <line x1="270" y1="42" x2="270" y2="72" stroke="#f59e0b" strokeWidth="1.5" />
            <circle cx="270" cy="42" r="2.6" fill="#ef4444" className="beacon-pulse" />
            <rect x="247" y="148" width="46" height="190" fill="url(#winGridAmber)" />

            {/* Center-Left Grand Supertall (Autograph / Thamrin Nine inspired) */}
            <rect x="520" y="64" width="96" height="296" fill="url(#midTower)" stroke="rgba(245,158,11,0.38)" strokeWidth="1.4" />
            <rect x="536" y="42" width="64" height="22" fill="#131e33" stroke="rgba(245,158,11,0.4)" />
            <line x1="568" y1="12" x2="568" y2="42" stroke="#fbbf24" strokeWidth="2" />
            <circle cx="568" cy="12" r="3" fill="#ef4444" className="beacon-pulse" />
            <rect x="532" y="78" width="72" height="260" fill="url(#winGridAmber)" />

            {/* Treasury Tower inspired stepped skyscraper */}
            <path d="M845 360 V110 H870 V84 H922 V110 H948 V360 Z" fill="url(#midTower)" stroke="rgba(96,165,250,0.32)" strokeWidth="1.2" />
            <rect x="860" y="122" width="72" height="220" fill="url(#winGridBlue)" />

            {/* Gama Tower inspired diagonal crown */}
            <path d="M1070 360 V106 L1158 70 V360 Z" fill="url(#midTower)" stroke="rgba(245,158,11,0.35)" strokeWidth="1.3" />
            <line x1="1158" y1="44" x2="1158" y2="70" stroke="#f59e0b" strokeWidth="1.5" />
            <circle cx="1158" cy="44" r="2.6" fill="#ef4444" className="beacon-pulse" />
            <rect x="1084" y="122" width="60" height="218" fill="url(#winGridAmber)" />

            {/* Far Right Tower */}
            <rect x="1260" y="142" width="92" height="218" fill="url(#midTower)" stroke="rgba(148,163,184,0.22)" />
            <rect x="1272" y="156" width="68" height="190" fill="url(#winGridBlue)" />
          </svg>
        </motion.div>

        {/* Layer 3: Foreground Grand Framing Towers + Jakarta Traffic Light Trails */}
        <motion.div className="skyline-layer" style={{ y: nearY, x: nearX }}>
          <svg className="skyline-svg" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="nearTower" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#05080f" />
              </linearGradient>
            </defs>
            {/* Foreground framing silhouettes */}
            <rect x="-10" y="190" width="94" height="170" fill="url(#nearTower)" stroke="rgba(245,158,11,0.22)" />
            <rect x="365" y="195" width="84" height="165" fill="url(#nearTower)" stroke="rgba(148,163,184,0.16)" />
            <rect x="665" y="156" width="112" height="204" fill="url(#nearTower)" stroke="rgba(245,158,11,0.3)" />
            {/* Glowing architectural vertical accent fins on hero centerpiece tower */}
            <line x1="686" y1="168" x2="686" y2="348" stroke="rgba(245,158,11,0.45)" strokeWidth="1.2" />
            <line x1="721" y1="168" x2="721" y2="348" stroke="rgba(59,130,246,0.45)" strokeWidth="1.2" />
            <line x1="756" y1="168" x2="756" y2="348" stroke="rgba(245,158,11,0.45)" strokeWidth="1.2" />

            <rect x="975" y="210" width="76" height="150" fill="url(#nearTower)" stroke="rgba(148,163,184,0.15)" />
            <rect x="1365" y="180" width="90" height="180" fill="url(#nearTower)" stroke="rgba(245,158,11,0.2)" />

            {/* Subtle Sudirman arterial light trails at the base */}
            <line x1="0" y1="344" x2="1440" y2="344" stroke="rgba(245,158,11,0.65)" strokeWidth="2" className="traffic-line" />
            <line x1="0" y1="352" x2="1440" y2="352" stroke="rgba(59,130,246,0.55)" strokeWidth="1.5" className="traffic-line reverse" />
          </svg>
        </motion.div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="hero-telemetry">
        <div className="container telemetry-grid">
          <div className="telemetry-item">
            <span className="telemetry-val">2,719,400+</span>
            <span className="telemetry-lbl">Verified Roblox Visits</span>
          </div>
          <div className="telemetry-item">
            <span className="telemetry-val">08 Worlds</span>
            <span className="telemetry-lbl">Shipped &amp; Active Builds</span>
          </div>
          <div className="telemetry-item">
            <span className="telemetry-val">3.93 / 4.00</span>
            <span className="telemetry-lbl">Information Systems GPA</span>
          </div>
          <div className="telemetry-item">
            <span className="telemetry-val">120+ Team</span>
            <span className="telemetry-lbl">Creative &amp; Tech Leadership</span>
          </div>
        </div>
      </div>
    </section>
  );
}
