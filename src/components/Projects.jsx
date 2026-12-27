import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code2, Globe } from 'lucide-react';
import ProjectPreview from './ProjectPreview.jsx';
import TiltCard from './TiltCard.jsx';
import { FEATURED_PROJECTS, MORE_PROJECTS } from '../data/portfolio.js';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const sectionRef = useRef(null);
  const isFirstRender = useRef(true);

  const filterOptions = useMemo(() => {
    const all = [...FEATURED_PROJECTS, ...MORE_PROJECTS];
    return [
      { key: 'all', label: 'All Projects', count: all.length },
      { key: 'featured', label: 'Featured', count: FEATURED_PROJECTS.length },
      { key: 'apps', label: 'Apps & Systems', count: all.filter((p) => p.category === 'apps').length },
      { key: 'business', label: 'Business Sites', count: all.filter((p) => p.category === 'business').length },
      { key: 'ui', label: 'UI & Clones', count: all.filter((p) => p.category === 'ui').length },
    ];
  }, []);

  const visibleFeatured = useMemo(
    () =>
      FEATURED_PROJECTS.filter(
        (p) =>
          activeFilter === 'all' ||
          activeFilter === 'featured' ||
          p.category === activeFilter
      ),
    [activeFilter]
  );

  const visibleMore = useMemo(
    () =>
      MORE_PROJECTS.filter(
        (p) =>
          activeFilter === 'all' ||
          (activeFilter !== 'featured' && p.category === activeFilter)
      ),
    [activeFilter]
  );

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card, .mini-card',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.04,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <section id="projects" ref={sectionRef}>
      <div className="container">
        <div className="projects-header gs-reveal">
          <div>
            <div className="section-label">Featured Work</div>
            <h2>
              Selected <em>Projects</em>
            </h2>
          </div>
          <p className="projects-subtitle">
            20+ projects built with vanilla HTML, CSS &amp; JavaScript.
          </p>
        </div>

        <div className="filter-bar gs-reveal" role="tablist" aria-label="Filter projects">
          {filterOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              role="tab"
              aria-selected={activeFilter === opt.key}
              className={`filter-btn ${activeFilter === opt.key ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(opt.key)}
            >
              <span>{opt.label}</span>
              <span className="count">({opt.count})</span>
            </button>
          ))}
        </div>

        {visibleFeatured.length > 0 && (
          <div className="projects-grid" id="featuredGrid">
            {visibleFeatured.map((p) => (
              <TiltCard
                key={p.id}
                as="article"
                maxTilt={5}
                className={`project-card ${p.featured ? 'featured' : ''}`}
                style={{ '--proj-accent': p.accent }}
              >
                <div className="project-preview-wrap">
                  <ProjectPreview theme={p.theme} />
                </div>

                <div className="project-body">
                  <div className="project-meta-row">
                    <span className="project-num">{p.num}</span>
                  </div>

                  <h3 className="project-name">
                    {p.name === 'Blossom Basket E-Commerce' ? (
                      <>
                        Blossom Basket
                        <br />
                        E-Commerce
                      </>
                    ) : (
                      p.name
                    )}
                  </h3>

                  <p className="project-desc">{p.description}</p>

                  <div className="project-tech">
                    {p.tech.map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-link"
                      data-cursor="Live"
                    >
                      <Globe size={14} />
                      <span>{p.liveLabel}</span>
                      <ArrowUpRight size={14} />
                    </a>

                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proj-link ghost"
                        data-cursor="Code"
                      >
                        <Code2 size={14} />
                        <span>{p.githubLabel}</span>
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        )}

        {visibleMore.length > 0 && (
          <div
            className="more-projects-wrap"
            style={visibleFeatured.length === 0 ? { marginTop: 0 } : undefined}
          >
            <div className="section-label gs-reveal">More Projects</div>
            <div className="more-projects-grid" id="moreProjectsGrid">
              {visibleMore.map((p) => (
                <TiltCard key={p.id} as="article" maxTilt={7} className="mini-card">
                  <div>
                    <div className="mini-card-top">
                      <span className="mini-card-num">{p.num}</span>
                      <span className="mini-card-tag">{p.tag}</span>
                    </div>
                    <h4 className="mini-card-name">{p.name}</h4>
                  </div>
                  <div className="mini-card-links">
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mini-link"
                      data-cursor="Live"
                    >
                      <span>Live</span>
                      <ArrowUpRight size={13} />
                    </a>
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mini-link"
                        data-cursor="Code"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
