import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { CREATIVE_HIGHLIGHTS } from '../data/portfolioData';

export default function CreativeSection({ reducedMotion }) {
  return (
    <section id="creative" className="section" aria-labelledby="creative-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-num">04 // CREATIVE — EVENT &amp; PHOTOGRAPHY</div>
            <h2 id="creative-heading" className="section-title">
              Visual Direction &amp; Large-Scale Operations.
            </h2>
          </div>
          <p className="section-desc">
            Beyond code and 3D worlds, I lead event production and photography teams—combining visual storytelling
            with structured SOPs and vendor management.
          </p>
        </div>

        <motion.div
          className="creative-banner"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--coral)', fontWeight: 700, letterSpacing: '0.1em', marginBottom: 8 }}>
              <Camera size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} aria-hidden="true" />
              {CREATIVE_HIGHLIGHTS.period}
            </div>
            <h3 className="display" style={{ fontSize: '1.65rem', margin: '0 0 8px 0' }}>
              {CREATIVE_HIGHLIGHTS.role}
            </h3>
            <p style={{ margin: '0 0 12px 0', color: 'var(--ink-2)', fontSize: '0.94rem', lineHeight: 1.6 }}>
              <strong>{CREATIVE_HIGHLIGHTS.organization}</strong> — Directed operations, creative coverage, and
              cross-functional SOPs across campus-wide events, driving measurable efficiency and budget savings.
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
        </motion.div>

        <div className="creative-slots">
          {CREATIVE_HIGHLIGHTS.slots.map((slot, idx) => (
            <motion.article
              key={slot.id}
              className="creative-slot"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <span className="slot-tag">
                {slot.id} // {slot.tag}
              </span>
              <h3 className="slot-title">{slot.title}</h3>
              <p className="slot-desc">{slot.description}</p>
              <span className="slot-status">{slot.status}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
