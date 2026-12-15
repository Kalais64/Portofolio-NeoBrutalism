import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import PixelCat from './PixelCat';

const whatsapp = `https://wa.me/${PROFILE.phone.replace(/\D/g, '')}`;

export default function FooterContact() {
  return (
    <footer id="contact" className="section dark-band contact-section">
      <div className="container">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 200, damping: 24 }}
        >
          <div>
            <div className="section-num">04 // CONTACT</div>
            <h2>Let’s work together.</h2>
            <p>Open for internships, Roblox map commissions, full-stack projects, and creative collaborations.</p>
          </div>

          <div className="contact-links">
            <a href={`mailto:${PROFILE.email}`} className="btn-primary">
              <Mail size={15} aria-hidden="true" />
              <span>Email me</span>
            </a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <span>LinkedIn</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <span>GitHub</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} — Cikarang, Indonesia
          </span>
          <span className="footer-made">
            <PixelCat size={18} /> Made block by block
          </span>
        </div>
      </div>
    </footer>
  );
}
