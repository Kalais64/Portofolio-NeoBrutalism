import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { CREATIVE_HIGHLIGHTS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import Gallery from './Gallery';
import PortfolioDeck from './PortfolioDeck';

export default function CreativeSection({ reducedMotion }) {
  return (
    <section id="creative" className="section" aria-labelledby="creative-heading">
      <div className="container">
        <SectionHeader
          num="03 // CREATIVE — EVENT & PHOTOGRAPHY"
          id="creative-heading"
          title="Visual Direction & Large-Scale Operations."
          desc="Beyond code and 3D worlds, I lead event production and photography teams. Swipe through the shots below, or flip open the full creative portfolio."
        />

        <motion.div
          className="reveal-wrap"
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="creative-banner">
            <div>
              <div className="mono creative-period">
                <Camera size={14} aria-hidden="true" />
                {CREATIVE_HIGHLIGHTS.period}
              </div>
              <h3 className="display creative-role">{CREATIVE_HIGHLIGHTS.role}</h3>
              <p className="creative-org">
                <strong>{CREATIVE_HIGHLIGHTS.organization}</strong> — Directed operations, creative coverage, and
                cross-functional SOPs across campus-wide events.
              </p>
            </div>
            <div className="creative-metrics">
              {CREATIVE_HIGHLIGHTS.metrics.map((m) => (
                <div key={m.label} className="creative-stat">
                  <div className="creative-stat-val">{m.value}</div>
                  <div className="creative-stat-lbl">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="reveal-wrap"
          initial={reducedMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Gallery reducedMotion={reducedMotion} />
        </motion.div>

        <motion.div
          className="reveal-wrap"
          initial={reducedMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <PortfolioDeck />
        </motion.div>
      </div>
    </section>
  );
}
