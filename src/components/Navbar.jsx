import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import MagneticButton from './MagneticButton.jsx';
import { PROFILE } from '../data/portfolio.js';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onNavigate, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(y / max);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
        aria-hidden="true"
      />

      <nav
        className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}
        aria-label="Primary Navigation"
      >
        <MagneticButton
          href="#hero"
          className="nav-logo"
          strength={0.18}
          onClick={(e) => handleLinkClick(e, 'hero')}
        >
          {PROFILE.brand}
          <span>.</span>
        </MagneticButton>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? 'is-active' : ''}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <MagneticButton
            href="#contact"
            className="nav-cta"
            strength={0.22}
            data-cursor="Hire"
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            <span>Hire Me</span>
            <ArrowUpRight size={14} />
          </MagneticButton>

          <button
            type="button"
            className="nav-menu-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={18} />
          </button>
        </div>
      </nav>

      <div
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="mobile-drawer-close"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          <X size={20} />
        </button>

        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleLinkClick(e, item.id)}
          >
            {item.label}
          </a>
        ))}

        <a
          href="#contact"
          className="btn-primary"
          onClick={(e) => handleLinkClick(e, 'contact')}
        >
          Hire Me →
        </a>
      </div>
    </>
  );
}
