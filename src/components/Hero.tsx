'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/data/portfolio';
import { GlyphScramble } from './GlyphScramble';

const ROTATING_SPECIALTIES = [
  'MULTI-CLOUD KUBERNETES',
  'SITE RELIABILITY ENGINEERING',
  'PREDICTIVE AUTOSCALING',
  'CLOUD SECURITY & DEVSECOPS',
  'UPSTREAM CNCF INFRASTRUCTURE',
];

export function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % ROTATING_SPECIALTIES.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="intro" className="hero-stage">
      <div className="container">
        <div className="hero-kicker font-mono">
          <span className="pulse-beacon" aria-hidden="true" />
          <GlyphScramble
            text="DEVOPS · SITE RELIABILITY · CLOUD PLATFORM ENGINEERING"
            delay={80}
            duration={900}
            triggerOnView={false}
          />
        </div>

        <div className="hero-layout">
          <div>
            <h1 className="hero-monument">
              <GlyphScramble text="ROHITH" delay={140} duration={820} triggerOnView={false} />
              <br />
              <span className="hero-monument-accent">
                <GlyphScramble text="KARRA" delay={300} duration={860} triggerOnView={false} />
              </span>
            </h1>

            <div
              className="font-mono"
              style={{
                marginTop: 22,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 'clamp(0.86rem, 1.3vw, 1.02rem)',
                letterSpacing: '0.12em',
                color: 'var(--cobalt)',
              }}
            >
              <span aria-hidden="true" style={{ opacity: 0.6 }}>
                +
              </span>
              <GlyphScramble
                key={idx}
                text={ROTATING_SPECIALTIES[idx]}
                delay={0}
                duration={760}
                triggerOnView={false}
              />
            </div>
          </div>

          <div className="hero-companion">
            <p className="hero-statement">
              Designing self-healing multi-cloud Kubernetes platforms, predictive autoscaling
              gates, and automated security loops—where failover and compliance are proven in CI
              before production ever feels them.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a href="#work" className="btn-primary">
                <span>Selected Work</span>
                <ArrowDownRight size={17} />
              </a>
              <Link href="/contact" className="btn-ghost">
                <span>Get in Touch</span>
                <ArrowUpRight size={16} />
              </Link>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <span>GitHub</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>

        <div className="hero-metrics-inline">
          <div>
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(1.5rem, 2.4vw, 2rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
              }}
            >
              607.5 ms
            </div>
            <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginTop: 2 }}>
              MULTI-CLOUD FAILOVER P99 · 0 LOST WRITES
            </div>
          </div>

          <div>
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(1.5rem, 2.4vw, 2rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
              }}
            >
              −98.6%
            </div>
            <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginTop: 2 }}>
              HTTP 504 TIMEOUTS UNDER 100K USER SURGE
            </div>
          </div>

          <div>
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(1.5rem, 2.4vw, 2rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
              }}
            >
              10 PRs
            </div>
            <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginTop: 2 }}>
              UPSTREAM CNCF · ARGO · CROSSPLANE · OTEL
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
