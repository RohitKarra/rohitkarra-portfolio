'use client';

import { useEffect, useRef, useState } from 'react';

// Cinema / action-title glyph bank (Katakana + Kanji + geometric symbols)
const GLYPHS =
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン力光風空電道核極界零一二三四五六七八九';

interface GlyphScrambleProps {
  text: string;
  delay?: number;
  duration?: number;
  triggerOnView?: boolean;
  className?: string;
}

export function GlyphScramble({
  text,
  delay = 0,
  duration = 950,
  triggerOnView = true,
  className,
}: GlyphScrambleProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [started, setStarted] = useState(!triggerOnView);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!triggerOnView) {
      setStarted(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerOnView]);

  useEffect(() => {
    if (!started) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(text);
      return;
    }

    let raf = 0;
    const chars = text.split('');

    const timer = window.setTimeout(() => {
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out resolution curve so letters snap cleanly left-to-right
        const eased = 1 - Math.pow(1 - progress, 2.2);
        const resolvedCount = Math.floor(eased * chars.length);

        const next = chars
          .map((ch, idx) => {
            if (ch === ' ' || ch === '\n' || ch === '·' || ch === '/' || ch === '—') {
              return ch;
            }
            if (idx < resolvedCount) return ch;
            // Lead edge scrambles rapidly through CJK/Katakana glyphs
            if (idx < resolvedCount + 6) {
              const seed = Math.floor(elapsed / 38) + idx * 13;
              return GLYPHS[seed % GLYPHS.length];
            }
            const slowSeed = Math.floor(elapsed / 75) + idx * 7;
            return GLYPHS[slowSeed % GLYPHS.length];
          })
          .join('');

        setDisplay(next);

        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          setDisplay(text);
        }
      };

      raf = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [started, text, delay, duration]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
