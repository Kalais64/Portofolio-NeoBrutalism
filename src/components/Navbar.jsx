import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FileDown, Menu, Sparkles, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import PixelCat from './PixelCat';

const LINKS = [
  { id: 'proof', label: 'Proof' },
  { id: 'worlds', label: 'Worlds' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'creative', label: 'Creative' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ reducedMotion, onToggleMotion }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className={`navbar ${scrolled || menuOpen ? 'scrolled' : ''}`}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="Kalas Yuoko Home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <PixelCat size={30} />
          </span>
          <span>KALAS YUOKO</span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            {LINKS.map((l, i) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={active === l.id ? 'active' : ''}>
                  <span className="nav-num">0{i + 1}</span> {l.label}
                  {active === l.id && <motion.span layoutId="nav-underline" className="nav-underline" />}
                </a>
              </li>
            ))}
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

          <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer" className="nav-cta">
            <FileDown size={14} aria-hidden="true" />
            <span>CV PDF</span>
          </a>

          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            {LINKS.map((l, i) => (
              <motion.a
                key={l.id}
                href={`#${l.id}`}
                className={active === l.id ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i }}
              >
                <span className="nav-num">0{i + 1}</span> {l.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
