import { useEffect, useRef } from 'react';

const TRAIL_LENGTH = 26;

export default function CustomCursor() {
  const canvasRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const isTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      !window.matchMedia('(hover: hover)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch) {
      document.body.classList.add('is-touch');
      return;
    }

    const canvas = canvasRef.current;
    const badge = badgeRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const target = { x: width / 2, y: height / 2 };
    const prev = { x: target.x, y: target.y };
    const points = Array.from({ length: TRAIL_LENGTH }, () => ({
      x: target.x,
      y: target.y,
    }));
    const sparks = [];

    let isVisible = false;
    let isHovering = false;
    let hoverScale = 1;
    let currentLabel = '';
    let rafId = 0;

    const spawnSpark = (x, y, vx, vy, burst = false) => {
      const angle = Math.atan2(vy, vx) + (Math.random() - 0.5) * (burst ? Math.PI * 2 : 1.8);
      const speed = burst ? 1.4 + Math.random() * 3.4 : 0.4 + Math.random() * 1.4;
      const isLime = Math.random() > 0.45;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: burst ? 0.028 + Math.random() * 0.02 : 0.036 + Math.random() * 0.025,
        size: burst ? 1.6 + Math.random() * 2.2 : 1.1 + Math.random() * 1.6,
        color: isLime ? '168, 255, 62' : '0, 229, 255',
      });
      if (sparks.length > 70) sparks.shift();
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!isVisible) {
        isVisible = true;
        for (let i = 0; i < points.length; i++) {
          points[i].x = target.x;
          points[i].y = target.y;
        }
        prev.x = target.x;
        prev.y = target.y;
      }

      if (!reducedMotion) {
        const dx = target.x - prev.x;
        const dy = target.y - prev.y;
        const speed = Math.hypot(dx, dy);
        if (speed > 4) {
          spawnSpark(target.x, target.y, -dx * 0.25, -dy * 0.25, false);
        }
      }
      prev.x = target.x;
      prev.y = target.y;
    };

    const onDown = () => {
      if (reducedMotion || !isVisible) return;
      for (let i = 0; i < 10; i++) {
        spawnSpark(target.x, target.y, 1, 0, true);
      }
    };

    const onOver = (e) => {
      const el = e.target.closest('[data-cursor], a, button, input, textarea');
      if (!el) {
        isHovering = false;
        currentLabel = '';
        if (badge) badge.classList.remove('is-visible');
        return;
      }
      isHovering = true;
      const nextLabel = el.getAttribute('data-cursor') || '';
      currentLabel = nextLabel;
      if (badge) {
        if (nextLabel) {
          badge.textContent = nextLabel;
          badge.classList.add('is-visible');
        } else {
          badge.classList.remove('is-visible');
        }
      }
    };

    const onLeave = () => {
      isVisible = false;
      if (badge) badge.classList.remove('is-visible');
    };

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, width, height);
      if (!isVisible && sparks.length === 0) return;

      // Update comet spine
      points[0].x += (target.x - points[0].x) * 0.55;
      points[0].y += (target.y - points[0].y) * 0.55;
      for (let i = 1; i < points.length; i++) {
        const follow = reducedMotion ? 0.55 : 0.42;
        points[i].x += (points[i - 1].x - points[i].x) * follow;
        points[i].y += (points[i - 1].y - points[i].y) * follow;
      }

      hoverScale += ((isHovering ? 1.85 : 1) - hoverScale) * 0.16;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Draw tapered glowing plasma trail
      if (isVisible) {
        for (let i = 0; i < points.length - 1; i++) {
          const p0 = points[i];
          const p1 = points[i + 1];
          const t = 1 - i / (points.length - 1); // 1 at head -> 0 at tail

          // Blend Cyan (#00e5ff) -> Lime (#a8ff3e) along the tail
          const r = Math.round(0 + (1 - t) * 168);
          const g = Math.round(229 + (1 - t) * 26);
          const b = Math.round(255 - (1 - t) * 193);

          // Soft outer plasma bloom
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(t * t * 0.34).toFixed(3)})`;
          ctx.lineWidth = (t * 14 + 2) * (isHovering ? 1.25 : 1);
          ctx.lineCap = 'round';
          ctx.stroke();

          // Bright inner core ribbon
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(${Math.min(255, r + 90)}, ${Math.min(255, g + 26)}, ${Math.min(255, b + 80)}, ${(t * t * 0.78).toFixed(3)})`;
          ctx.lineWidth = t * 4.6 + 0.6;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      // Update & draw spark embers
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${(s.life * 0.9).toFixed(3)})`;
        ctx.fill();
      }

      // Draw luminous comet head + hover halo
      if (isVisible) {
        const hx = points[0].x;
        const hy = points[0].y;

        const glowRadius = 26 * hoverScale;
        const grad = ctx.createRadialGradient(hx, hy, 0, hx, hy, glowRadius);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        grad.addColorStop(0.18, 'rgba(0, 229, 255, 0.85)');
        grad.addColorStop(0.48, 'rgba(168, 255, 62, 0.28)');
        grad.addColorStop(1, 'rgba(0, 229, 255, 0)');
        ctx.beginPath();
        ctx.arc(hx, hy, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Crisp ring when hovering interactive element
        if (hoverScale > 1.08) {
          ctx.beginPath();
          ctx.arc(hx, hy, 14 * hoverScale * 0.85, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(168, 255, 62, ${(Math.min(1, (hoverScale - 1) * 0.95)).toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }

        // Solid hot white nucleus
        ctx.beginPath();
        ctx.arc(hx, hy, isHovering ? 3.2 : 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      }

      ctx.restore();

      // Update floating contextual pill badge
      if (badge && currentLabel) {
        badge.style.transform = `translate3d(${(points[0].x + 20).toFixed(1)}px, ${(points[0].y + 18).toFixed(1)}px, 0)`;
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="comet-cursor-canvas" aria-hidden="true" />
      <span ref={badgeRef} className="comet-cursor-badge" aria-hidden="true" />
    </>
  );
}
