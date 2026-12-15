import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import JakartaSkylineHero from './components/JakartaSkylineHero';
import ImpactSection from './components/ImpactSection';
import RobloxWorldsSection from './components/RobloxWorldsSection';
import EngineeringSection from './components/EngineeringSection';
import CreativeSection from './components/CreativeSection';
import FooterContact from './components/FooterContact';

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <Navbar
        reducedMotion={reducedMotion}
        onToggleMotion={() => setReducedMotion((prev) => !prev)}
      />

      <main id="main-content">
        <JakartaSkylineHero reducedMotion={reducedMotion} ready={!loading} />
        <ImpactSection reducedMotion={reducedMotion} />
        <RobloxWorldsSection reducedMotion={reducedMotion} />
        <EngineeringSection reducedMotion={reducedMotion} />
        <CreativeSection reducedMotion={reducedMotion} />
      </main>

      <FooterContact />
    </MotionConfig>
  );
}
