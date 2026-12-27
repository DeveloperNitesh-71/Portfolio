import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Cpu,
  FolderGit2,
  Home,
  Mail,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio.js';

const DOCK_ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'My Skills', icon: Cpu },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function Navbar({ onNavigate, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);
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

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    onNavigate(id);
  };

  // macOS dock magnification curve based on distance from hovered icon
  const getMagnifyStyle = (idx) => {
    if (hoveredIdx === null) return undefined;
    const dist = Math.abs(hoveredIdx - idx);
    if (dist === 0) return { transform: 'translateY(4px) scale(1.24)' };
    if (dist === 1) return { transform: 'translateY(2px) scale(1.1)' };
    return undefined;
  };

  return (
    <>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
        aria-hidden="true"
      />

      <header className="dock-shell">
        <nav
          className={`dock-nav ${scrolled ? 'is-scrolled' : ''}`}
          aria-label="Primary Navigation"
          onPointerLeave={() => setHoveredIdx(null)}
        >
          <a
            href="#hero"
            className="dock-brand"
            aria-label={PROFILE.fullName}
            data-cursor="Top"
            onClick={(e) => handleLinkClick(e, 'hero')}
          >
            {PROFILE.brand}
            <span>.</span>
          </a>

          <span className="dock-divider" aria-hidden="true" />

          <ul className="dock-list">
            {DOCK_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <li
                  key={item.id}
                  className="dock-item"
                  onPointerEnter={() => setHoveredIdx(idx)}
                >
                  <a
                    href={`#${item.id}`}
                    className={`dock-btn ${isActive ? 'is-active' : ''}`}
                    style={getMagnifyStyle(idx)}
                    aria-label={item.label}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    <Icon size={17} />
                    <span className="dock-dot" aria-hidden="true" />
                  </a>
                  <span className="dock-tooltip" role="tooltip">
                    {item.label}
                  </span>
                </li>
              );
            })}
          </ul>

          <span className="dock-divider" aria-hidden="true" />

          <a
            href="#contact"
            className="dock-cta"
            data-cursor="Hire"
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            <span className="dock-cta-text">Hire Me</span>
            <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>
    </>
  );
}
