import { useMemo } from 'react';
import { SKILLS } from '../data/portfolio.js';

export default function Marquee() {
  const items = useMemo(() => {
    const tags = SKILLS.flatMap((s) => s.tags);
    return [...tags, ...tags];
  }, []);

  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {items.map((tag, idx) => (
          <span key={`${tag}-${idx}`} className="marquee-item">
            {tag}
            <span className="marquee-sep" />
          </span>
        ))}
      </div>
    </div>
  );
}
