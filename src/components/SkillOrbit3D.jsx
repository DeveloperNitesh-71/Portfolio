import { useEffect, useMemo, useRef, useState } from 'react';
import { Move3d } from 'lucide-react';
import { ORBIT_CORE_SKILLS } from '../data/portfolio.js';

const ORBIT_FILTERS = [
  { key: 'core', label: 'Core Stack' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend & Tools' },
  { key: 'cloud', label: 'DB & Cloud' },
];

export default function SkillOrbit3D({ skills }) {
  const [group, setGroup] = useState('core');
  const panelRef = useRef(null);
  const tagRefs = useRef([]);

  const allTagged = useMemo(
    () =>
      skills.flatMap((cat) =>
        cat.tags.map((name) => ({
          name,
          color: cat.accent,
          group: cat.orbitGroup,
        }))
      ),
    [skills]
  );

  const visibleTags = useMemo(() => {
    if (group === 'core') {
      const coreSet = new Set(ORBIT_CORE_SKILLS);
      return allTagged.filter((item) => coreSet.has(item.name));
    }
    return allTagged.filter((item) => item.group === group);
  }, [allTagged, group]);

  const baseCoords = useMemo(
    () =>
      visibleTags.map((_, i) => {
        const phi = Math.acos(-1 + (2 * i + 1) / visibleTags.length);
        const theta = Math.sqrt(visibleTags.length * Math.PI) * phi;
        return {
          x: Math.cos(theta) * Math.sin(phi),
          y: Math.sin(theta) * Math.sin(phi),
          z: Math.cos(phi),
        };
      }),
    [visibleTags]
  );

  useEffect(() => {
    const container = panelRef.current;
    if (!container) return;

    let rotX = 0.25;
    let rotY = 0;
    let velX = 0.0024;
    let velY = 0.0054;
    let isDragging = false;
    let isHovered = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;

    const getRadius = () => {
      const rect = container.getBoundingClientRect();
      return Math.min(rect.width, rect.height) * 0.365 || 140;
    };

    const render = () => {
      rafId = requestAnimationFrame(render);
      const radius = getRadius();

      if (!isDragging) {
        const targetSpeed = isHovered ? 0.14 : 1;
        rotY += velY * targetSpeed;
        rotX += velX * targetSpeed;
        velY += (0.0048 - velY) * 0.025;
        velX += (0.0016 - velX) * 0.025;
      }

      const sinX = Math.sin(rotX);
      const cosX = Math.cos(rotX);
      const sinY = Math.sin(rotY);
      const cosY = Math.cos(rotY);

      for (let i = 0; i < baseCoords.length; i++) {
        const el = tagRefs.current[i];
        if (!el) continue;
        const n = baseCoords[i];

        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;

        const scale = (z2 + 1.9) / 2.9;
        const tx = x1 * radius;
        const ty = y2 * radius;
        const alpha = Math.max(0.22, Math.min(1, (z2 + 1.25) / 2.25));

        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(0.7 + scale * 0.36).toFixed(3)})`;
        el.style.opacity = alpha.toFixed(2);
        el.style.zIndex = String(Math.round((z2 + 2) * 100));
        el.style.filter = z2 < -0.35 ? 'blur(0.75px)' : 'none';
      }
    };

    const onPointerDown = (e) => {
      if (e.target.closest('.orbit-filters')) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
      container.classList.add('is-dragging');
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY += dx * 0.008;
      rotX -= dy * 0.008;
      velY = dx * 0.004;
      velX = -dy * 0.004;
    };

    const onPointerUp = () => {
      isDragging = false;
      container.classList.remove('is-dragging');
    };

    const onEnter = () => {
      isHovered = true;
    };

    const onLeave = () => {
      isHovered = false;
      isDragging = false;
      container.classList.remove('is-dragging');
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerenter', onEnter);
    container.addEventListener('pointerleave', onLeave);
    render();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerenter', onEnter);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, [baseCoords]);

  return (
    <div ref={panelRef} className="orbit-panel gs-reveal" data-cursor="Drag">
      <div className="orbit-filters" role="tablist" aria-label="Filter 3D skill sphere">
        {ORBIT_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            role="tab"
            aria-selected={group === f.key}
            className={`orbit-filter-btn ${group === f.key ? 'is-active' : ''}`}
            onClick={() => setGroup(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="orbit-stage">
        {visibleTags.map((item, i) => (
          <span
            key={`${group}-${item.name}`}
            ref={(el) => {
              tagRefs.current[i] = el;
            }}
            className="orbit-tag"
            style={{ '--tag-color': item.color }}
          >
            {item.name}
          </span>
        ))}
        <div className="orbit-core">
          <span>NP</span>
        </div>
      </div>

      <div className="orbit-hint">
        <Move3d size={14} />
        <span>Drag to orbit 3D skills • {allTagged.length} total</span>
      </div>
    </div>
  );
}
