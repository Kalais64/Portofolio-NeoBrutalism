import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { CREATIVE_PORTFOLIO } from '../data/portfolioData';
import SlideStage from './SlideStage';
import Modal from './Modal';

const pad = (n) => String(n).padStart(2, '0');

// Flip through the creative portfolio right on the page — no download needed.
export default function PortfolioDeck() {
  const pages = CREATIVE_PORTFOLIO.pages;
  const [[index, dir], setSlide] = useState([0, 1]);
  const [full, setFull] = useState(false);
  const paginate = (d) => setSlide(([i]) => [(i + d + pages.length) % pages.length, d]);
  const goTo = (i) => setSlide(([cur]) => [i, i >= cur ? 1 : -1]);
  const alt = `${CREATIVE_PORTFOLIO.title} — page ${index + 1}`;

  return (
    <div className="deck">
      <div className="deck-head">
        <div>
          <div className="deck-kicker mono">CREATIVE PORTFOLIO</div>
          <h3 className="deck-title">{CREATIVE_PORTFOLIO.title}</h3>
        </div>
        <button type="button" className="btn-secondary" onClick={() => setFull(true)}>
          <Maximize2 size={15} aria-hidden="true" />
          <span>Fullscreen</span>
        </button>
      </div>

      <SlideStage
        className="deck-stage"
        src={pages[index]}
        alt={alt}
        index={index}
        dir={dir}
        onPaginate={paginate}
        onOpen={() => setFull(true)}
        blurFill={false}
      />

      <div className="deck-foot">
        <div className="deck-dots" role="tablist" aria-label="Portfolio pages">
          {pages.map((p, i) => (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Page ${i + 1}`}
              className={`deck-dot ${i === index ? 'active' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <span className="mono deck-count">
          PAGE {pad(index + 1)} / {pad(pages.length)}
        </span>
      </div>

      <Modal
        open={full}
        onClose={() => setFull(false)}
        label="Creative portfolio viewer"
        wide
        dark
        onKey={(e) => {
          if (e.key === 'ArrowRight') paginate(1);
          if (e.key === 'ArrowLeft') paginate(-1);
        }}
      >
        <SlideStage
          className="lightbox-stage"
          src={pages[index]}
          alt={alt}
          index={`full-${index}`}
          dir={dir}
          onPaginate={paginate}
          blurFill={false}
        />
        <div className="lightbox-bar">
          <span>{CREATIVE_PORTFOLIO.title}</span>
          <span className="mono">
            {pad(index + 1)} / {pad(pages.length)}
          </span>
        </div>
      </Modal>
    </div>
  );
}
