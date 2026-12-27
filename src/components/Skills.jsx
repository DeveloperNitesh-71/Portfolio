import { Cloud, Cpu, Database, Layers, Server, Terminal } from 'lucide-react';
import SkillOrbit3D from './SkillOrbit3D.jsx';
import TiltCard from './TiltCard.jsx';
import { SKILLS } from '../data/portfolio.js';

const SKILL_ICONS = {
  layers: Layers,
  cpu: Cpu,
  server: Server,
  database: Database,
  cloud: Cloud,
  terminal: Terminal,
};

export default function Skills() {
  const totalSkills = SKILLS.reduce((sum, cat) => sum + cat.tags.length, 0);

  return (
    <section id="skills">
      <div className="container">
        <div className="skills-top">
          <div className="skills-copy gs-reveal">
            <div className="section-label">Tech Stack</div>
            <h2>
              My <em>Skills</em>
            </h2>
            <p className="skills-lead">
              <strong>{totalSkills} technologies</strong> across{' '}
              <span className="lead-accent">{SKILLS.length} full-stack domains</span> —
              from interactive 3D frontends to APIs, databases, and cloud deployment.
            </p>

            <div className="skills-legend">
              {SKILLS.map((cat) => (
                <div
                  key={cat.id}
                  className="legend-pill"
                  style={{ '--legend-accent': cat.accent }}
                >
                  <span className="legend-dot" />
                  <span>{cat.title.replace('// ', '')}</span>
                  <span className="legend-count">{cat.tags.length}</span>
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
