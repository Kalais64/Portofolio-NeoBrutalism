import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const variants = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0.4, scale: 0.96 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir) => ({ x: dir > 0 ? '-60%' : '60%', opacity: 0, scale: 0.96 }),
};

// One image at a time: slides in the travel direction, swipe/drag to change,
// blurred copy fills the frame behind portrait shots.
export default function SlideStage({ src, alt, index, dir, onPaginate, onOpen, className = '', blurFill = true }) {
  const dragged = useRef(false);
  return (
    <div className={`slide-stage ${className}`}>
      <AnimatePresence initial={false} custom={dir} mode="popLayout">
        <motion.div
          key={index}
          className="slide-frame"
          custom={dir}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ x: { type: 'spring', stiffness: 260, damping: 30 }, opacity: { duration: 0.25 } }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.5}
          onDragStart={() => {
            dragged.current = true;
          }}
          onDragEnd={(_, info) => {
            setTimeout(() => {
              dragged.current = false;
            }, 0);
            if (info.offset.x < -70 || info.velocity.x < -500) onPaginate(1);
            else if (info.offset.x > 70 || info.velocity.x > 500) onPaginate(-1);
          }}
        >
          {blurFill && <img className="slide-fill" src={src} alt="" aria-hidden="true" draggable="false" />}
          <img
            className="slide-img"
            src={src}
            alt={alt}
            draggable="false"
            onClick={() => !dragged.current && onOpen?.()}
            style={onOpen ? { cursor: 'zoom-in' } : undefined}
          />
        </motion.div>
      </AnimatePresence>

      <button type="button" className="slide-arrow prev" onClick={() => onPaginate(-1)} aria-label="Previous">
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <button type="button" className="slide-arrow next" onClick={() => onPaginate(1)} aria-label="Next">
        <ChevronRight size={22} aria-hidden="true" />
      </button>
    </div>
  );
}
