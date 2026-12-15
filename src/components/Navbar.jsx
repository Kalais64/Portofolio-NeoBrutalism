import { useEffect, useState } from 'react';
import { FileDown, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Navbar({ reducedMotion, onToggleMotion }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="Kalas Yuoko Home">
          <span className="brand-mark" aria-hidden="true">
            KY
          </span>
          <span>KALAS YUOKO</span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            <li><a href="#proof">01 Proof</a></li>
            <li><a href="#worlds">02 Worlds</a></li>
            <li><a href="#engineering">03 Engineering</a></li>
            <li><a href="#creative">04 Creative</a></li>
            <li><a href="#contact">05 Contact</a></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="motion-btn"
            onClick={onToggleMotion}
            aria-pressed={!reducedMotion}
            title="Toggle animations for accessibility"
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>{reducedMotion ? 'Motion: Off' : 'Motion: On'}</span>
          </button>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta"
          >
            <FileDown size={14} aria-hidden="true" />
            <span>CV PDF</span>
          </a>
        </div>
      </div>
    </header>
  );
}
