import { Fragment } from 'react';
import { motion } from 'framer-motion';

const ease = [0.2, 0.8, 0.2, 1];

// Section intro: label slides in, title words pop up one by one, description fades.
export default function SectionHeader({ num, id, title, desc }) {
  const words = title.split(' ');
  return (
    <div className="section-header">
      <div>
        <motion.div
          className="section-num"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease }}
        >
          {num}
        </motion.div>
        <motion.h2
          id={id}
          className="section-title"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ staggerChildren: 0.06 }}
        >
          {words.map((w, i) => (
            <Fragment key={i}>
              <span className="word-mask">
                <motion.span
                  className="word"
                  variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: '0%', rotate: 0 } }}
                  transition={{ duration: 0.55, ease }}
                >
                  {w}
                </motion.span>
              </span>
              {i < words.length - 1 && ' '}
            </Fragment>
          ))}
        </motion.h2>
      </div>
      {desc && (
        <motion.p
          className="section-desc"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.2, ease }}
        >
          {desc}
        </motion.p>
      )}
    </div>
  );
}
