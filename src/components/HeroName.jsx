import { useEffect, useRef, useState } from 'react';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$*';

export default function HeroName({ firstName = 'Nitesh', lastName = 'Pal' }) {
  const wrapRef = useRef(null);
  const echoFirstRef = useRef(null);
  const echoLastRef = useRef(null);
  const [firstLetters, setFirstLetters] = useState(firstName.split(''));

  // Opposite-direction 3D depth parallax for the hollow stroke echo layer
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;

    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;

      if (echoFirstRef.current) {
        echoFirstRef.current.style.transform = `translate3d(${(-cx * 14).toFixed(1)}px, ${(-cy * 10).toFixed(1)}px, 0)`;
      }
      if (echoLastRef.current) {
        echoLastRef.current.style.transform = `translate3d(${(cx * 18).toFixed(1)}px, ${(cy * 11).toFixed(1)}px, 0)`;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  // Subtle single-letter cyber decode glitch when hovering a letter of the first name
  const triggerScramble = (index) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targetChar = firstName[index];
    let frame = 0;
    const maxFrames = 7;

    const interval = window.setInterval(() => {
      frame += 1;
      setFirstLetters((prev) => {
        const next = [...prev];
        next[index] =
          frame >= maxFrames
            ? targetChar
            : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        return next;
      });
      if (frame >= maxFrames) window.clearInterval(interval);
    }, 38);
  };

  return (
    <h1
      ref={wrapRef}
      className="hero-title hero-name-art hero-stagger"
      aria-label={`${firstName} ${lastName}`}
    >
      {/* First Name Row — solid grotesque front + hollow parallax echo */}
      <span className="name-row name-row-first" aria-hidden="true">
        <span ref={echoFirstRef} className="name-echo name-echo-first">
          {firstName}
        </span>
        <span className="name-main">
          {firstLetters.map((char, idx) => (
            <span
              key={idx}
              className="name-char"
              onPointerEnter={() => triggerScramble(idx)}
            >
              {char}
            </span>
          ))}
        </span>
      </span>

      {/* Second Name Row — liquid aurora italic serif + offset architectural echo + accent brackets */}
      <span className="name-row name-row-last" aria-hidden="true">
        <span ref={echoLastRef} className="name-echo name-echo-last">
          {lastName}
        </span>
        <span className="name-accent-wrap">
          <span className="name-bracket left">&lt;</span>
          <span className="name-accent">
            {lastName.split('').map((char, idx) => (
              <span key={idx} className="name-char-accent">
                {char}
              </span>
            ))}
          </span>
          <span className="name-bracket right">/&gt;</span>
        </span>
      </span>
    </h1>
  );
}
