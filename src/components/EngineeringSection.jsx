import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import { ENGINEERING_PROJECTS, TECHNICAL_PIPELINE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import Modal from './Modal';

export default function EngineeringSection({ reducedMotion }) {
  const [openId, setOpenId] = useState(null);
  const [show, setShow] = useState(false);
  const open = ENGINEERING_PROJECTS.find((p) => p.id === openId);

  return (
    <section id="engineering" className="section" aria-labelledby="engineering-heading">
      <div className="container">
        <SectionHeader
          num="03 // SOFTWARE, FULL-STACK & ERP"
          id="engineering-heading"
          title="Systems Engineering & Enterprise Delivery."
          desc="Information Systems (Epicor, SAP, Odoo) meets full-stack mobile & web execution. Tap a project for the full story and source."
        />

        <div className="eng-grid">
          {ENGINEERING_PROJECTS.map((proj, idx) => (
            <motion.div
              key={proj.id}
              className="card-wrap"
              initial={reducedMotion ? false : { opacity: 0, y: 40, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <article className="eng-card">
                <button
                  type="button"
                  className="card-hit"
                  onClick={() => {
                    setOpenId(proj.id);
                    setShow(true);
                  }}
                  aria-label={`View details: ${proj.org}`}
                />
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

                <p className="eng-summary">{proj.highlights[0]}</p>

                <div className="card-foot">
                  <span className="card-more">
                    View details <ArrowRight size={14} aria-hidden="true" />
                  </span>
                  {proj.sourceUrl && (
                    <a href={proj.sourceUrl} target="_blank" rel="noopener noreferrer" className="card-ext">
                      <FolderGit2 size={13} aria-hidden="true" /> Source
                    </a>
                  )}
                </div>
              </article>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="pipeline-box toolkit"
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <h3>Full-Stack, Scripting &amp; ERP Systems</h3>
          {TECHNICAL_PIPELINE.engineering.map((row) => (
            <div key={row.key} className="pipe-row">
              <span className="pipe-k">{row.key}</span>
              <span className="pipe-v">{row.value}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <Modal open={show && !!open} onClose={() => setShow(false)} label={open?.org ?? 'Project details'}>
        {open && (
          <div className="detail detail-text-only">
            <div className="detail-body">
              <div className="detail-kicker mono">
                {open.period} • {open.location}
              </div>
              <h3 className="detail-title">{open.org}</h3>
              <div className="eng-role">{open.role}</div>
              <div className="chip-row">
                {open.metrics.map((m) => (
                  <span key={m} className="chip metric">
                    {m}
                  </span>
                ))}
              </div>
              <h4 className="detail-sub">Highlights</h4>
              <ul className="detail-list">
                {open.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <h4 className="detail-sub">Stack</h4>
              <div className="chip-row">
                {open.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
              {open.sourceUrl && (
                <div className="detail-actions">
                  <a href={open.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <FolderGit2 size={15} aria-hidden="true" />
                    <span>View Source on GitHub</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
