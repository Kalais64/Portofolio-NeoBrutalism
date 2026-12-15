import { motion } from 'framer-motion';
import { PROOF_METRICS } from '../data/portfolioData';

export default function ImpactSection({ reducedMotion }) {
  return (
    <section id="proof" className="section" aria-labelledby="proof-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-num">01 // VERIFIED IMPACT</div>
            <h2 id="proof-heading" className="section-title">
              Built for Scale, Measured in Numbers.
            </h2>
          </div>
          <p className="section-desc">
            Every project—from 2.3M-visit Roblox worlds to mobile ERP apps and 120-person creative operations—is
            tracked by concrete performance and delivery outcomes.
          </p>
        </div>

        <div className="proof-grid">
          {PROOF_METRICS.map((item, idx) => (
            <motion.article
              key={item.label}
              className={`proof-card ${item.accent}`}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
            >
              <div className="proof-value">{item.value}</div>
              <div className="proof-label">{item.label}</div>
              <p className="proof-detail">{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
