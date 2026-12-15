import { motion } from 'framer-motion';
import { ENGINEERING_PROJECTS } from '../data/portfolioData';

export default function EngineeringSection({ reducedMotion }) {
  return (
    <section id="engineering" className="section" aria-labelledby="engineering-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-num">03 // SOFTWARE, FULL-STACK &amp; ERP</div>
            <h2 id="engineering-heading" className="section-title">
              Systems Engineering &amp; Enterprise Delivery.
            </h2>
          </div>
          <p className="section-desc">
            Bridging Information Systems (Epicor, SAP, Odoo) with full-stack mobile &amp; web execution—built for
            measurable operational gains.
          </p>
        </div>

        <div className="eng-grid">
          {ENGINEERING_PROJECTS.map((proj, idx) => (
            <motion.article
              key={proj.org}
              className="eng-card"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.06 }}
            >
              <div className="eng-top">
                <div>
                  <h3 className="eng-org">{proj.org}</h3>
                  <div className="eng-role">{proj.role}</div>
                </div>
                <span className="eng-period">{proj.period}</span>
              </div>

              <div className="chip-row">
                {proj.metrics.map((m) => (
                  <span key={m} className="chip metric">
                    {m}
                  </span>
                ))}
              </div>

              <ul className="eng-list">
                {proj.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="chip-row" style={{ marginTop: 'auto' }}>
                {proj.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
