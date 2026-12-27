import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Preloader from './components/Preloader.jsx';
import Scene3D from './components/Scene3D.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ToastStack from './components/ToastStack.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const rootRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [toasts, setToasts] = useState([]);

  const pushToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type, visible: false }]);

    requestAnimationFrame(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, visible: true } : t))
      );
    });

    window.setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, visible: false } : t))
      );
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 360);
    }, 2800);
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Initialize Lenis smooth scrolling synced to GSAP
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Active nav section tracking + GSAP scroll choreography
  useEffect(() => {
    if (!ready) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      // Hero stagger entrance
      if (!reducedMotion) {
        gsap.from('.hero-stagger', {
          y: 30,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        // Section reveals
        gsap.utils.toArray('.gs-reveal').forEach((el) => {
          gsap.from(el, {
            y: 34,
            opacity: 0,
            duration: 0.82,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        // Staggered project cards
        gsap.from('#featuredGrid .project-card', {
          y: 40,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#featuredGrid',
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('#moreProjectsGrid .mini-card', {
          y: 28,
          opacity: 0,
          duration: 0.55,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#moreProjectsGrid',
            start: 'top 88%',
            once: true,
          },
        });

        // Animated stat counters
        document.querySelectorAll('.stat-num').forEach((el) => {
          const target = Number(el.getAttribute('data-target') || 0);
          const suffix = el.getAttribute('data-suffix') || '';
          const counter = { val: 0 };

          ScrollTrigger.create({
            trigger: el,
            start: 'top 88%',
            once: true,
            onEnter: () => {
              gsap.to(counter, {
                val: target,
                duration: 1.25,
                ease: 'power2.out',
                onUpdate: () => {
                  el.textContent = `${Math.round(counter.val)}${suffix}`;
                },
              });
            },
          });
        });
      }

      // Active navigation section spy
      ['hero', 'about', 'skills', 'projects', 'contact'].forEach((id) => {
        const sec = document.getElementById(id);
        if (!sec) return;
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: (self) => {
            if (self.isActive) setActiveSection(id);
          },
        });
      });
    }, rootRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [ready]);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  return (
    <div ref={rootRef}>
      <Preloader onComplete={handlePreloaderComplete} />
      <Scene3D />
      <CustomCursor />
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      <main>
        <Hero onNavigate={handleNavigate} />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Contact onToast={pushToast} />
      </main>

      <Footer onBackToTop={handleBackToTop} />
      <ToastStack toasts={toasts} />
    </div>
  );
}
