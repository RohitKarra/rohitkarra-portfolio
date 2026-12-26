'use client';

import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '@/data/portfolio';

export function LanyardBadge3D() {
  const pendulumRef = useRef<HTMLDivElement | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    const el = pendulumRef.current;
    if (!el) return;

    let angle = 4;
    let velocity = 0;
    let tiltX = 0;
    let dragging = false;
    let startX = 0;
    let startAngle = 0;
    let raf = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      setInteracted(true);
      startX = e.clientX;
      startAngle = angle;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      angle = Math.max(-28, Math.min(28, startAngle - dx * 0.14));
      tiltX = Math.max(-14, Math.min(14, dx * 0.05));
    };

    const onUp = () => {
      dragging = false;
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!dragging) {
        const spring = -0.055 * angle;
        velocity = (velocity + spring) * 0.92;
        angle += velocity;
        tiltX *= 0.9;
      }
      el.style.transform = `rotateZ(${angle.toFixed(2)}deg) rotateY(${tiltX.toFixed(2)}deg)`;
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div className="lanyard-wrap">
      <div
        ref={pendulumRef}
        className="lanyard-pendulum"
        role="img"
        aria-label="Interactive lanyard ID badge for Rohith Reddy Karra, DevOps and SRE Engineer"
      >
        <div className="lanyard-strap" />
        <div className="lanyard-clip" />

        <div className="badge-card-3d" data-flipped={flipped ? 'true' : 'false'}>
          {/* Front face */}
          <div className="badge-face">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                className="font-mono"
                style={{ fontSize: '0.72rem', letterSpacing: '0.16em', color: 'var(--primary)' }}
              >
                SRE // PLATFORM
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.7rem',
                  padding: '3px 8px',
                  borderRadius: '999px',
                  border: '1px solid color-mix(in srgb, #22c55e 50%, transparent)',
                  color: '#22c55e',
                }}
              >
                ● ONLINE
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: '50%',
                  padding: 3,
                  background: 'linear-gradient(135deg, var(--accent), var(--accentWarm))',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SITE_CONFIG.avatarUrl}
                  alt={SITE_CONFIG.fullName}
                  width={106}
                  height={106}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    background: '#111',
                  }}
                />
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--textTitle)' }}>
                  {SITE_CONFIG.fullName}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--textLight)', marginTop: 4 }}>
                  DevOps · SRE · Cloud Platform
                </div>
              </div>
            </div>

            <div
              style={{
                borderTop: '1px solid var(--surfaceBorder)',
                paddingTop: 14,
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.75rem',
                color: 'var(--textLight)',
              }}
              className="font-mono"
            >
              <span>@{SITE_CONFIG.githubHandle}</span>
              <span>99.99% SLO</span>
            </div>
          </div>

          {/* Back face */}
          <div className="badge-face badge-face-back">
            <div>
              <div
                className="font-mono"
                style={{ fontSize: '0.72rem', letterSpacing: '0.16em', color: 'var(--primary)', marginBottom: 14 }}
              >
                ENGINEERING PROFILE
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid var(--surfaceBorder)' }}>
                  <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--textLight)' }}>
                    UPSTREAM OPEN SOURCE
                  </div>
                  <div style={{ fontSize: '0.92rem', color: 'var(--textTitle)', fontWeight: 600, marginTop: 2 }}>
                    10 PRs across 8 CNCF &amp; Sec Repos
                  </div>
                </div>

                <div style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid var(--surfaceBorder)' }}>
                  <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--textLight)' }}>
                    CORE FOCUS
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--textBody)', marginTop: 2 }}>
                    Multi-Cloud K8s · GitOps · Predictive HPA · CSPM · Perimeter Security
                  </div>
                </div>

                <div style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid var(--surfaceBorder)' }}>
                  <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--textLight)' }}>
                    LANGUAGES &amp; IAC
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--textBody)', marginTop: 2 }}>
                    Go · Python · Terraform · AWS CDK · OPA/Rego · Bash
                  </div>
                </div>
              </div>
            </div>

            <div
              className="font-mono"
              style={{
                borderTop: '1px solid var(--surfaceBorder)',
                paddingTop: 12,
                fontSize: '0.72rem',
                color: 'var(--textLight)',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>GITHUB.COM/ROHITKARRA</span>
              <span>ID #00938</span>
            </div>
          </div>
        </div>
      </div>

      <div className="badge-controls">
        <span style={{ opacity: interacted ? 0.45 : 1, transition: 'opacity 0.4s ease' }}>
          Drag badge to swing
        </span>
        <button
          type="button"
          className="badge-flip-btn"
          onClick={() => setFlipped((f) => !f)}
        >
          {flipped ? 'Show front' : 'Flip badge'}
        </button>
      </div>
    </div>
  );
}
