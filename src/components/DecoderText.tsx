'use client';

import { useEffect, useState } from 'react';

const GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01';

interface DecoderTextProps {
  text: string;
  start?: boolean;
  delay?: number;
  className?: string;
}

export function DecoderText({ text, start = true, delay = 0, className }: DecoderTextProps) {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (!start) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setOutput(text);
      return;
    }

    let frame = 0;
    let raf = 0;
    const timer = window.setTimeout(() => {
      const chars = text.split('');
      const totalFrames = chars.length * 3 + 12;

      const step = () => {
        frame++;
        const resolvedCount = Math.floor(frame / 3);
        const next = chars
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < resolvedCount) return ch;
            return GLYPHS[(idx * 7 + frame * 3) % GLYPHS.length];
          })
          .join('');
        setOutput(next);

        if (frame < totalFrames) {
          raf = requestAnimationFrame(step);
        } else {
          setOutput(text);
        }
      };

      raf = requestAnimationFrame(step);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [text, start, delay]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{output}</span>
    </span>
  );
}
