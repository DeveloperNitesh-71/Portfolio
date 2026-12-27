import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton.jsx';
import SocialIcon from './SocialIcon.jsx';
import { PROFILE } from '../data/portfolio.js';

export default function Hero({ onNavigate }) {
  return (
    <section id="hero">
      <div className="hero-inner">
        <div className="hero-tag hero-stagger">
          <span className="status-dot" />
          <span>{PROFILE.status}</span>
        </div>

        <h1 className="hero-title hero-stagger">
          <span className="name-main">{PROFILE.firstName}</span>
          <span className="name-accent">{PROFILE.lastName}</span>
        </h1>

        <p className="hero-desc hero-stagger">{PROFILE.heroDescription}</p>

        <div className="hero-ctas hero-stagger">
          <MagneticButton
            href="#projects"
            className="btn-primary"
            strength={0.26}
            data-cursor="Work"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('projects');
            }}
          >
            <span>View My Work</span>
            <ArrowRight size={16} />
          </MagneticButton>

          <MagneticButton
            href="#contact"
            className="btn-secondary"
            strength={0.24}
            data-cursor="Talk"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
          >
            Get In Touch
          </MagneticButton>
        </div>

        <div className="hero-socials hero-stagger">
          {PROFILE.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
            >
              <SocialIcon name={s.icon} />
              <span>{s.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
