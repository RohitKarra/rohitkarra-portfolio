import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITY_PILLARS, SITE_CONFIG } from '@/data/portfolio';

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="section-band">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-index font-mono">04 / CAPABILITIES &amp; PROFILE</div>
            <h2 className="section-heading">Core Infrastructure Domains</h2>
          </div>
          <p className="section-lead">
            Measure first, codify guardrails into CI, automate away operational toil, and rehearse
            failure modes until recovery is routine.
          </p>
        </div>

        <div className="pillars-grid">
          {CAPABILITY_PILLARS.map((pillar) => (
            <div key={pillar.code} className="pillar-cell">
              <div
                className="font-mono"
                style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 8 }}
              >
                {pillar.code}
              </div>
              <h3
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                  marginBottom: 8,
                }}
              >
                {pillar.title}
              </h3>
              <p
                style={{
                  fontSize: '0.88rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: 16,
                }}
              >
                {pillar.description}
              </p>
              <div className="tech-pills">
                {pillar.tools.map((tool) => (
                  <span key={tool} className="tech-pill font-mono">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="profile-strip">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SITE_CONFIG.avatarUrl}
            alt={SITE_CONFIG.fullName}
            width={64}
            height={64}
            style={{
              width: 64,
              height: 64,
              borderRadius: 10,
              border: '1px solid var(--border)',
              objectFit: 'cover',
              background: 'var(--bg)',
            }}
          />

          <div>
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                marginBottom: 5,
              }}
            >
              <span className="status-dot" aria-hidden="true" />
              OPEN TO SENIOR / STAFF DEVOPS, SRE &amp; PLATFORM ROLES
            </div>
            <div
              style={{
                fontSize: '1.08rem',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                marginBottom: 4,
              }}
            >
              {SITE_CONFIG.fullName}
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: 560 }}>
              Focused on Kubernetes reliability, multi-cloud IaC, observability, and cloud security
              automation. Reach out if you&apos;re scaling critical infrastructure or building resilient
              developer platforms.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Link href="/contact" className="btn-solid">
              <span>Contact</span>
            </Link>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
