import { motion } from 'framer-motion';
import { PROOF_METRICS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function ImpactSection({ reducedMotion }) {
  return (
    <section id="proof" className="section" aria-labelledby="proof-heading">
      <div className="container">
        <SectionHeader
          num="01 // VERIFIED IMPACT"
          id="proof-heading"
          title="Built for Scale, Measured in Numbers."
          desc="Every project—from 2.3M-visit Roblox worlds to mobile ERP apps and 120-person creative operations—is tracked by concrete performance and delivery outcomes."
        />

        <div className="proof-grid">
          {PROOF_METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              className="card-wrap"
              initial={reducedMotion ? false : { opacity: 0, y: 36, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 260, damping: 22, delay: (idx % 3) * 0.07 }}
            >
              <article className={`proof-card ${item.accent}`}>
                <div className="proof-value">{item.value}</div>
                <div className="proof-label">{item.label}</div>
                <p className="proof-detail">{item.detail}</p>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
