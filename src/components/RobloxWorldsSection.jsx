import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { ROBLOX_WORLDS } from '../data/portfolioData';

const FILTERS = [
  { key: 'all', label: 'All Worlds (8)' },
  { key: 'losi', label: 'Losi Studio (2)' },
  { key: 'onblox', label: 'OnBlox Studios (5)' },
  { key: 'wip', label: 'In Progress (3)' },
  { key: 'scripting', label: 'Map + LuaU Scripting (2)' },
];

export default function RobloxWorldsSection({ reducedMotion }) {
  const [filter, setFilter] = useState('all');

  const visibleWorlds =
    filter === 'all'
      ? ROBLOX_WORLDS
      : ROBLOX_WORLDS.filter((w) => w.category.includes(filter));

  return (
    <section id="worlds" className="section dark-band" aria-labelledby="worlds-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-num">02 // ROBLOX WORLDS &amp; MAP ARCHITECTURE</div>
            <h2 id="worlds-heading" className="section-title">
              Environments Built to Play &amp; Perform.
            </h2>
          </div>
          <p className="section-desc">
            Spatial flow, modular kitbashing, lighting atmosphere, and server-ready optimization across commercial
            releases, branded events, and horror/tycoon builds.
          </p>
        </div>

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

        <div className="worlds-grid">
          {visibleWorlds.map((world, idx) => (
            <motion.article
              key={world.id}
              className="world-card"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: (idx % 2) * 0.06 }}
            >
              <div className="world-media">
                <img src={world.image} alt={`${world.title} — ${world.studio}`} loading="lazy" />
                <div className="world-badges">
                  <span className="badge badge-studio">{world.studio}</span>
                  <span className="badge badge-status">{world.status}</span>
                </div>
              </div>

              <div className="world-body">
                <div className="world-meta-top">
                  <span>{world.id}</span>
                  <span>PLACE: {world.placeId}</span>
                </div>
                <h3 className="world-title">{world.title}</h3>
                <div className="world-role">{world.role}</div>

                <div className="world-stats">
                  {world.stats.map((st) => (
                    <span key={st} className="stat-pill">
                      {st}
                    </span>
                  ))}
                </div>

                <ul className="world-specs">
                  {world.specs.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>

                <a
                  href={world.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="world-link"
                >
                  <span>Open on Roblox</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
