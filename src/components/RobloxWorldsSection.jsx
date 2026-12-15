import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { ROBLOX_WORLDS, TECHNICAL_PIPELINE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import Modal from './Modal';

const count = (key) => ROBLOX_WORLDS.filter((w) => w.category.includes(key)).length;
const FILTERS = [
  { key: 'all', label: `All Work (${ROBLOX_WORLDS.length})` },
  { key: 'losi', label: `Losi Studio (${count('losi')})` },
  { key: 'onblox', label: `OnBlox Studios (${count('onblox')})` },
];

export default function RobloxWorldsSection({ reducedMotion }) {
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState(null);
  const [show, setShow] = useState(false);

  const visibleWorlds = filter === 'all' ? ROBLOX_WORLDS : ROBLOX_WORLDS.filter((w) => w.category.includes(filter));
  const open = ROBLOX_WORLDS.find((w) => w.id === openId);

  return (
    <section id="worlds" className="section dark-band" aria-labelledby="worlds-heading">
      <div className="container">
        <SectionHeader
          num="02 // ROBLOX WORLDS & MAP ARCHITECTURE"
          id="worlds-heading"
          title="Environments Built to Play & Perform."
          desc="Commercial releases, branded events, and horror/tycoon builds. Tap any world to see what I built."
        />

        <div className="filter-row" role="tablist" aria-label="Filter Roblox projects">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              className={`filter-btn ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div layout className="worlds-grid">
          <AnimatePresence mode="popLayout">
            {visibleWorlds.map((world, idx) => (
              <motion.div
                key={world.id}
                layout
                className="card-wrap"
                initial={reducedMotion ? false : { opacity: 0, y: 40, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <article className="world-card">
                  <button
                    type="button"
                    className="card-hit"
                    onClick={() => {
                      setOpenId(world.id);
                      setShow(true);
                    }}
                    aria-label={`View details: ${world.title}`}
                  />
                  <div className="world-media">
                    <img src={world.image} alt={`${world.title} — ${world.studio}`} loading="lazy" />
                    <div className="world-badges">
                      <span className="badge badge-studio">{world.studio}</span>
                      <span className="badge badge-status">{world.status}</span>
                    </div>
                  </div>

                  <div className="world-body">
                    <h3 className="world-title">{world.title}</h3>
                    <div className="world-role">{world.role}</div>
                    <div className="world-stats">
                      {world.stats.map((st) => (
                        <span key={st} className="stat-pill">
                          {st}
                        </span>
                      ))}
                    </div>
                    <p className="world-summary">{world.summary}</p>
                    <div className="card-foot">
                      <span className="card-more">
                        View details <ArrowRight size={14} aria-hidden="true" />
                      </span>
                      <a href={world.url} target="_blank" rel="noopener noreferrer" className="card-ext">
                        Play <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="pipeline-box toolkit"
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <h3>Map Building &amp; Roblox Studio Pipeline</h3>
          {TECHNICAL_PIPELINE.mapBuilding.map((row) => (
            <div key={row.key} className="pipe-row">
              <span className="pipe-k">{row.key}</span>
              <span className="pipe-v">{row.value}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <Modal open={show && !!open} onClose={() => setShow(false)} label={open?.title ?? 'Project details'}>
        {open && (
          <div className="detail">
            <div className="detail-media">
              <img src={open.image} alt={`${open.title} — ${open.studio}`} />
              <div className="world-badges">
                <span className="badge badge-studio">{open.studio}</span>
                <span className="badge badge-status">{open.status}</span>
              </div>
            </div>
            <div className="detail-body">
              <div className="detail-kicker mono">
                {open.id} • {open.role}
              </div>
              <h3 className="detail-title">{open.title}</h3>
              <div className="world-stats">
                {open.stats.map((st) => (
                  <span key={st} className="stat-pill">
                    {st}
                  </span>
                ))}
              </div>
              <p className="detail-text">{open.summary}</p>
              <h4 className="detail-sub">What I built</h4>
              <ul className="detail-list">
                {open.specs.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <div className="detail-actions">
                <a href={open.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <span>Open on Roblox</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
