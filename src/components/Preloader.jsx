import { useEffect, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    document.body.classList.add('is-loading');
    const state = { val: 0 };

    const tween = gsap.to(state, {
      val: 100,
      duration: 0.7,
      ease: 'power2.inOut',
      onUpdate: () => setProgress(Math.round(state.val)),
      onComplete: () => {
        setDone(true);
        document.body.classList.remove('is-loading');
        onComplete?.();
        window.setTimeout(() => setUnmounted(true), 680);
      },
    });

    return () => {
      tween.kill();
      document.body.classList.remove('is-loading');
    };
  }, [onComplete]);

  if (unmounted) return null;

  return (
    <div className={`preloader ${done ? 'is-done' : ''}`} aria-hidden="true">
      <div className="preloader-inner">
        <div className="preloader-brand">
          NP<span>.</span>
        </div>
        <div className="preloader-meta">
          <span>Initializing 3D Experience</span>
          <span>{progress}%</span>
        </div>
        <div className="preloader-track">
          <div className="preloader-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
