'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { HERO_CHIPS, SITE_CONFIG } from '@/data/portfolio';
import { DecoderText } from './DecoderText';

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [disciplineIndex, setDisciplineIndex] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDisciplineIndex((prev) => (prev + 1) % SITE_CONFIG.disciplines.length);
      setAnimKey((k) => k + 1);
    }, 4200);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      el.style.setProperty('--px', px.toFixed(3));
      el.style.setProperty('--py', py.toFixed(3));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const currentDiscipline = SITE_CONFIG.disciplines[disciplineIndex];

  return (
    <section
      ref={sectionRef}
      id="intro"
      className="hero-section"
      aria-labelledby="intro-title"
    >
      <ul className="hero-chips" aria-label="Core technologies">
        {HERO_CHIPS.map((chip) => (
          <li
            key={chip.label}
            className="hero-chip-slot"
            style={
              {
                '--x': chip.x,
                '--y': chip.y,
                '--chipDelay': chip.delay,
                '--depth': chip.depth,
              } as React.CSSProperties
            }
          >
            <Link href={chip.href} className="hero-chip">
              {chip.label}
              <span className="sr-only">, see related project</span>
            </Link>
          </li>
        ))}
      </ul>

      <header className="hero-text">
        <h1 id="intro-title" className="hero-name">
          <DecoderText text={SITE_CONFIG.name} delay={220} />
        </h1>
        <h2 className="hero-title">
          <span className="sr-only">
            Engineer + {SITE_CONFIG.disciplines.join(', ')}
          </span>
          <span className="hero-row" aria-hidden="true">
            <span className="hero-word" data-animating="true">
              Engineer
            </span>
            <span className="hero-line" />
          </span>
          <span className="hero-row" aria-hidden="true">
            <span
              key={animKey}
              className="hero-word"
              data-animating="true"
            >
              <span className="hero-plus">+</span>
              {currentDiscipline}
            </span>
          </span>
        </h2>
      </header>

      <a
        href="#project-1"
        className="scroll-indicator"
        style={{ opacity: scrolled ? 0 : 1, pointerEvents: scrolled ? 'none' : 'auto' }}
        aria-label="Scroll to projects"
      />
    </section>
  );
}
