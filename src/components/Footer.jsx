import { ArrowUp } from 'lucide-react';
import MagneticButton from './MagneticButton.jsx';
import { PROFILE } from '../data/portfolio.js';

export default function Footer({ onBackToTop }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">{PROFILE.copyright}</div>

        <div className="footer-right">
          <div className="footer-socials">
            {PROFILE.socials.map((s) => (
              <a
                key={s.footerLabel}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.footerLabel}
              </a>
            ))}
          </div>

          <MagneticButton
            as="button"
            type="button"
            strength={0.3}
            className="back-to-top"
            aria-label="Back to top"
            data-cursor="Top"
            onClick={onBackToTop}
          >
            <ArrowUp size={16} />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
