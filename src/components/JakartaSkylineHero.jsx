import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, FileText, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import VoxelSkyline from './VoxelSkyline';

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
      aria-label="Introduction and Voxel Jakarta Skyline"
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

      {/* Voxel Jakarta Skyline — 3 parallax layers of block-built towers */}
      <div className="skyline-stage" aria-hidden="true">
        <motion.div className="skyline-layer" style={{ y: farY, x: farX }}>
          <VoxelSkyline layer="far" animate={!reducedMotion} baseDelay={0.1} />
        </motion.div>
        <motion.div className="skyline-layer" style={{ y: midY, x: midX }}>
          <VoxelSkyline layer="mid" animate={!reducedMotion} baseDelay={0.25} />
        </motion.div>
        <motion.div className="skyline-layer" style={{ y: nearY, x: nearX }}>
          <VoxelSkyline layer="near" animate={!reducedMotion} baseDelay={0.4} />
          <svg className="skyline-svg voxel-road" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice">
            <line x1="0" y1="346" x2="1440" y2="346" stroke="rgba(245,158,11,0.75)" strokeWidth="4" strokeDasharray="12 12" className="traffic-line" />
            <line x1="0" y1="354" x2="1440" y2="354" stroke="rgba(59,130,246,0.65)" strokeWidth="4" strokeDasharray="12 12" className="traffic-line reverse" />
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
