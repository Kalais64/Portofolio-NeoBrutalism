import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Maximize2, Pause, Play } from 'lucide-react';
import { GALLERY, GALLERY_CATEGORIES } from '../data/portfolioData';
import SlideStage from './SlideStage';
import Modal from './Modal';

const CAPTION = Object.fromEntries(GALLERY_CATEGORIES.map((c) => [c.key, c.caption]));
const TABS = [{ key: 'all', label: 'All' }, ...GALLERY_CATEGORIES];
const pad = (n) => String(n).padStart(2, '0');

export default function Gallery({ reducedMotion }) {
  const [cat, setCat] = useState('all');
  const [[index, dir], setSlide] = useState([0, 1]);
  const [playing, setPlaying] = useState(!reducedMotion);
  const [hover, setHover] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const rootRef = useRef(null);
  const thumbsRef = useRef(null);
  const inView = useInView(rootRef, { amount: 0.3 });

  const items = cat === 'all' ? GALLERY : GALLERY.filter((g) => g.category === cat);
  const current = items[index] ?? items[0];

  const paginate = (d) => setSlide(([i]) => [(i + d + items.length) % items.length, d]);
  const goTo = (i) => setSlide(([cur]) => [i, i >= cur ? 1 : -1]);
  const pickCat = (key) => {
    setCat(key);
    setSlide([0, 1]);
  };

  // Autoplay while visible, not hovered, and no lightbox open.
  useEffect(() => {
    if (!playing || hover || lightbox || !inView || reducedMotion) return undefined;
    const t = setInterval(() => setSlide(([i]) => [(i + 1) % items.length, 1]), 4500);
    return () => clearInterval(t);
  }, [playing, hover, lightbox, inView, reducedMotion, items.length]);

  // Keep the active thumbnail centred in the strip (without scrolling the page).
  useEffect(() => {
    const strip = thumbsRef.current;
    const el = strip?.children[index];
    if (!el) return;
    strip.scrollTo({ left: el.offsetLeft - strip.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' });
  }, [index, cat]);

  const alt = `${CAPTION[current.category]} — photo by Kalas Yuoko`;

  return (
    <div ref={rootRef} className="gallery" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="gallery-tabs" role="tablist" aria-label="Photo categories">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={cat === t.key}
            className={`filter-btn ${cat === t.key ? 'active' : ''}`}
            onClick={() => pickCat(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="gallery-main">
        <SlideStage
          src={current.src}
          alt={alt}
          index={`${cat}-${index}`}
          dir={dir}
          onPaginate={paginate}
          onOpen={() => setLightbox(true)}
        />
        <div className="gallery-bar">
          <motion.span key={current.category} className="gallery-caption" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
            {CAPTION[current.category]}
          </motion.span>
          <span className="gallery-count mono">
            {pad(index + 1)} / {pad(items.length)}
          </span>
          <div className="gallery-tools">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            >
              {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            </button>
            <button type="button" className="icon-btn" onClick={() => setLightbox(true)} aria-label="View fullscreen">
              <Maximize2 size={15} aria-hidden="true" />
            </button>
          </div>
          {playing && !hover && inView && !reducedMotion && (
            <motion.span
              key={`${cat}-${index}`}
              className="gallery-progress"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 4.5, ease: 'linear' }}
            />
          )}
        </div>
      </div>

      <div ref={thumbsRef} className="gallery-thumbs" aria-label="Thumbnails">
        {items.map((g, i) => (
          <button
            key={g.src}
            type="button"
            className={`gallery-thumb ${i === index ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
          >
            <img src={g.thumb} alt="" loading="lazy" draggable="false" />
          </button>
        ))}
      </div>

      <Modal
        open={lightbox}
        onClose={() => setLightbox(false)}
        label="Photo viewer"
        wide
        dark
        onKey={(e) => {
          if (e.key === 'ArrowRight') paginate(1);
          if (e.key === 'ArrowLeft') paginate(-1);
        }}
      >
        <SlideStage
          className="lightbox-stage"
          src={current.src}
          alt={alt}
          index={`lb-${cat}-${index}`}
          dir={dir}
          onPaginate={paginate}
          blurFill={false}
        />
        <div className="lightbox-bar">
          <span>{CAPTION[current.category]}</span>
          <span className="mono">
            {pad(index + 1)} / {pad(items.length)}
          </span>
        </div>
      </Modal>
    </div>
  );
}
