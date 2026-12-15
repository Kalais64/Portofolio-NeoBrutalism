import { ArrowUpRight, FileDown, Mail, Phone } from 'lucide-react';
import { PROFILE, TECHNICAL_PIPELINE } from '../data/portfolioData';

export default function FooterContact() {
  return (
    <footer id="contact" className="section dark-band" style={{ borderBottom: 'none', paddingBottom: 40 }}>
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-num">05 // TECHNICAL PIPELINE &amp; CONTACT</div>
            <h2 className="section-title">Production Stack &amp; Direct Reach.</h2>
          </div>
          <p className="section-desc">
            Open for internships, Roblox map-building commissions, full-stack projects, and creative collaborations.
          </p>
        </div>

        <div className="pipeline-grid">
          <div className="pipeline-box">
            <h3>Map Building &amp; Roblox Studio Pipeline</h3>
            {TECHNICAL_PIPELINE.mapBuilding.map((row) => (
              <div key={row.key} className="pipe-row">
                <span className="pipe-k">{row.key}</span>
                <span className="pipe-v">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="pipeline-box">
            <h3>Full-Stack, Scripting &amp; ERP Systems</h3>
            {TECHNICAL_PIPELINE.engineering.map((row) => (
              <div key={row.key} className="pipe-row">
                <span className="pipe-k">{row.key}</span>
                <span className="pipe-v">{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-card">
          <div>
            <h2>Let’s build something worth exploring.</h2>
            <p>
              Based in {PROFILE.location} ({PROFILE.university} — {PROFILE.degree}, GPA {PROFILE.gpa}). Reach out
              directly or grab my latest CV &amp; technical portfolio PDFs.
            </p>
          </div>

          <div className="contact-links">
            <a href={`mailto:${PROFILE.email}`} className="btn-primary">
              <Mail size={15} aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="btn-secondary">
              <Phone size={15} aria-hidden="true" />
              <span>{PROFILE.phone}</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <span>LinkedIn</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <span>GitHub</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <FileDown size={15} aria-hidden="true" />
              <span>CV PDF</span>
            </a>
            <a href={PROFILE.portfolioPdfUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <FileDown size={15} aria-hidden="true" />
              <span>Portfolio PDF</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {PROFILE.name} — JAKARTA / CIKARANG</span>
          <span>ACCESSIBLE • LIGHTWEIGHT • BUILT WITH REACT + VITE</span>
        </div>
      </div>
    </footer>
  );
}
