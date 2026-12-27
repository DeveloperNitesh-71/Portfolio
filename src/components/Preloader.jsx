import { useEffect, useState } from 'react';
import gsap from 'gsap';

const STATUS_STAGES = [
  { max: 30, text: 'Booting WebGL engine' },
  { max: 65, text: 'Syncing 3D shaders' },
  { max: 96, text: 'Mounting full-stack core' },
  { max: 101, text: 'Ready.' },
];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    document.body.classList.add('is-loading');
    const state = { val: 0 };

    const tween = gsap.to(state, {
      val: 100,
      duration: 1.15,
      ease: 'power2.inOut',
      onUpdate: () => setProgress(Math.round(state.val)),
      onComplete: () => {
        setDone(true);
        document.body.classList.remove('is-loading');
        onComplete?.();
        window.setTimeout(() => setUnmounted(true), 820);
      },
    });

    return () => {
      tween.kill();
      document.body.classList.remove('is-loading');
    };
  }, [onComplete]);

  if (unmounted) return null;

  const statusText =
    STATUS_STAGES.find((s) => progress < s.max)?.text || 'Ready.';
  const padded = String(progress).padStart(3, '0');

  return (
    <div className={`preloader ${done ? 'is-done' : ''}`} aria-hidden="true">
      <div className="preloader-curtain top" />
      <div className="preloader-curtain bottom" />

      <div className="preloader-glow glow-a" />
      <div className="preloader-glow glow-b" />

      <div className="preloader-inner">
        <div className="preloader-emblem">
          <div className="preloader-ring outer" />
          <div className="preloader-ring inner" />
          <div className="preloader-brand">
            NP<span>.</span>
          </div>
        </div>

        <div className="preloader-counter">
          <span>{padded}</span>
          <small>%</small>
        </div>

        <div className="preloader-track">
          <div className="preloader-bar" style={{ width: `${progress}%` }} />
        </div>

        <div className="preloader-meta">
          <span className="preloader-status">
            <i />
            {statusText}
          </span>
          <span className="preloader-role">Full Stack • 3D</span>
        </div>
      </div>
    </div>
  );
}
