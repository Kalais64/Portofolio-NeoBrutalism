import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
const VoxelCity3D = lazy(() => import('./VoxelCity3D'));

export default function JakartaSkylineHero({ reducedMotion, ready = true }) {
  return (
    <section
      id="top"
      className="hero"
      aria-label="Introduction and Voxel Jakarta Skyline"
    >
      <div className="hero-sky" aria-hidden="true" />
      <div className="hero-stage">
        <Suspense fallback={null}>
          <VoxelCity3D reducedMotion={reducedMotion} />
        </Suspense>
        <img className="hero-avatar" src="/roblox-avatar.png" alt="" aria-hidden="true" width="720" height="720" />
      </div>
      <div className="hero-fade" aria-hidden="true" />

      <div className="container hero-content">
        <motion.div
          className="hero-eyebrow"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.5 }}
        >
          <span className="live-dot" aria-hidden="true" />
          <span>{PROFILE.location} • {PROFILE.coordinates}</span>
        </motion.div>

        <h1 className="hero-title hero-name" aria-label={PROFILE.name}>
          {PROFILE.name.split(' ').map((word, wi) => (
            <span key={word} className="name-word" aria-hidden="true">
              {[...word].map((ch, ci) => (
                <motion.span
                  key={ci}
                  className="name-char"
                  initial={reducedMotion ? false : { opacity: 0, y: -60, rotateX: 90 }}
                  animate={ready ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
                  transition={{ type: 'spring', stiffness: 380, damping: 18, delay: 0.1 + (wi * 5 + ci) * 0.05 }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-tagline"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          Building <span className="accent">3D Worlds</span>, Full-Stack Systems &amp; Creative Experiences.
        </motion.p>

        <motion.p
          className="hero-sub"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.75 }}
        >
          Roblox Map Builder &amp; Environment Architect behind <strong>2.7M+ visits</strong>, Full Stack Developer
          (Flutter, Firebase, ERP), and Information Systems undergraduate at President University (GPA 3.93/4.00).
        </motion.p>

        <motion.div
          className="hero-ctas"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.85 }}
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
