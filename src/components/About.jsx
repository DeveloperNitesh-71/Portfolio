import { useState } from 'react';
import { ChevronDown, Rocket, Target, Zap } from 'lucide-react';
import { ABOUT } from '../data/portfolio.js';

const HIGHLIGHT_ICONS = {
  rocket: Rocket,
  zap: Zap,
  target: Target,
};

export default function About() {
  const [showFullBio, setShowFullBio] = useState(false);

  return (
    <section id="about">
      <div className="container">
        <div className="about-top">
          <div className="about-copy gs-reveal">
            <div className="section-label">{ABOUT.label}</div>
            <h2>
              {ABOUT.headingBefore}
              <em>{ABOUT.headingAccent}</em>
              {ABOUT.headingAfter}
            </h2>

            {/* Punchy HR-friendly 2-line pitch */}
            <p className="about-lead">
              {ABOUT.lead.before}
              <strong>{ABOUT.lead.name}</strong>
              {ABOUT.lead.middle}
              <span className="lead-accent">{ABOUT.lead.role}</span>
              {ABOUT.lead.after}
            </p>

            {/* Compact visual growth timeline */}
            <div className="about-journey">
              {ABOUT.journey.map((step, idx) => (
                <div key={step.phase} className="journey-step">
                  <div className="journey-phase">
                    <span
                      className={`journey-dot ${idx === ABOUT.journey.length - 1 ? 'is-live' : ''}`}
                    />
                    <span>{step.phase}</span>
                  </div>
                  <div className="journey-label">{step.label}</div>
                  <div className="journey-note">{step.note}</div>
                </div>
              ))}
            </div>

            {/* Optional full bio toggle so zero original text is lost */}
            <button
              type="button"
              className={`bio-toggle ${showFullBio ? 'is-open' : ''}`}
              aria-expanded={showFullBio}
              onClick={() => setShowFullBio((prev) => !prev)}
            >
              <span>{showFullBio ? 'Hide full story' : 'Read full story'}</span>
              <ChevronDown size={15} />
            </button>

            <div className={`about-full-bio ${showFullBio ? 'is-open' : ''}`}>
              <div className="about-paragraphs">
                {ABOUT.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>

            <div className="about-stats">
              {ABOUT.stats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <div
                    className="stat-num"
                    data-target={stat.value}
                    data-suffix={stat.suffix}
                  >
                    0{stat.suffix}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side: 3 Scannable highlight cards */}
          <div className="about-highlights gs-reveal">
            {ABOUT.highlights.map((item) => {
              const Icon = HIGHLIGHT_ICONS[item.icon] || Rocket;
              return (
                <div
                  key={item.num}
                  className="highlight-card"
                  style={{ '--hl-accent': item.accent }}
                >
                  <div className="highlight-head">
                    <span className="highlight-icon">
                      <Icon size={16} />
                    </span>
                    <span className="highlight-title">{item.title}</span>
                    <span className="highlight-num">{item.num}</span>
                  </div>
                  <p>{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
