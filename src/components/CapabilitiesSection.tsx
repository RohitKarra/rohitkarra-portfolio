import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CAPABILITY_PILLARS, SITE_CONFIG } from '@/data/portfolio';
import { GlyphScramble } from './GlyphScramble';

export function CapabilitiesSection() {
  return (
    <section id="about" className="gallery-section">
      <div className="container">
        <div className="about-spread">
          <div>
            <div className="section-label font-mono">
              <GlyphScramble text="03 / PROFILE & PHILOSOPHY" duration={680} />
            </div>
            <h2 className="section-h2" style={{ marginBottom: 24 }}>
              <GlyphScramble text="Built for failure," delay={80} duration={780} />
              <br />
              <GlyphScramble text="tuned for clarity." delay={220} duration={820} />
            </h2>

            <p
              style={{
                fontSize: '1.04rem',
                lineHeight: 1.72,
                color: 'var(--ink-secondary)',
                marginBottom: 18,
              }}
            >
              I&apos;m <strong style={{ color: 'var(--ink)' }}>{SITE_CONFIG.fullName}</strong>, a
              DevOps, Site Reliability, and Cloud Platform Engineer focused on making large-scale
              cloud infrastructure predictable under stress.
            </p>

            <p
              style={{
                fontSize: '1.04rem',
                lineHeight: 1.72,
                color: 'var(--ink-secondary)',
                marginBottom: 30,
              }}
            >
              My craft sits where systems engineering meets automation: proving multi-cloud failover
              before a regional outage happens, shifting autoscaling left with leading queue-depth
              signals, closing cloud security drift via reviewable GitOps PRs, and fixing real bugs
              upstream in Go and Rego across CNCF projects.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link href="/contact" className="btn-primary">
                <span>Start a Conversation</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="portrait-plate">
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SITE_CONFIG.avatarUrl}
                alt={SITE_CONFIG.fullName}
                width={92}
                height={92}
                className="portrait-img"
              />
              <div>
                <div
                  className="font-mono"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.72rem',
                    color: 'var(--cobalt)',
                    marginBottom: 4,
                  }}
                >
                  <span className="pulse-beacon" aria-hidden="true" />
                  AVAILABLE · SENIOR / STAFF SRE
                </div>
                <div
                  className="font-display"
                  style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '-0.02em' }}
                >
                  {SITE_CONFIG.fullName}
                </div>
                <div className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                  github.com/{SITE_CONFIG.githubHandle}
                </div>
              </div>
            </div>

            <div className="domain-grid">
              {CAPABILITY_PILLARS.map((pillar) => (
                <div key={pillar.code} className="domain-card">
                  <div
                    className="font-mono"
                    style={{ fontSize: '0.68rem', color: 'var(--cobalt)', marginBottom: 6 }}
                  >
                    {pillar.code}
                  </div>
                  <div style={{ fontSize: '0.94rem', fontWeight: 600, marginBottom: 8 }}>
                    {pillar.title}
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}>
                    {pillar.tools.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
