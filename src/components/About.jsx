import { Cloud, Cpu, Database, Layers, Server, Terminal } from 'lucide-react';
import SkillOrbit3D from './SkillOrbit3D.jsx';
import TiltCard from './TiltCard.jsx';
import { ABOUT, SKILLS } from '../data/portfolio.js';

const SKILL_ICONS = {
  layers: Layers,
  cpu: Cpu,
  server: Server,
  database: Database,
  cloud: Cloud,
  terminal: Terminal,
};

export default function About() {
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

            <div className="about-paragraphs">
              {ABOUT.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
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

          <SkillOrbit3D skills={SKILLS} />
        </div>

        <div className="skills-grid">
          {SKILLS.map((cat) => {
            const Icon = SKILL_ICONS[cat.icon] || Layers;
            return (
              <TiltCard
                key={cat.id}
                className="skill-card gs-reveal"
                maxTilt={6}
                style={{ '--skill-accent': cat.accent }}
              >
                <div className="skill-card-head">
                  <div className="skill-cat-title">{cat.title}</div>
                  <div className="skill-icon-wrap">
                    <Icon size={16} />
                  </div>
                </div>
                <div className="skill-tags">
                  {cat.tags.map((tag) => (
                    <span key={tag} className="skill-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
