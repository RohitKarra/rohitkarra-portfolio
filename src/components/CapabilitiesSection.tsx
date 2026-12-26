import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { CAPABILITY_PILLARS, SITE_CONFIG } from '@/data/portfolio';

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow font-mono">ENGINEERING STACK &amp; PRINCIPLES</div>
            <h2 className="section-title">How I Build Reliable Systems</h2>
          </div>
          <p className="section-desc">
            Measure first, codify guardrails into CI, remove manual toil, and rehearse failure modes
            until recovery is routine.
          </p>
        </div>

        <div className="pillars-grid">
          {CAPABILITY_PILLARS.map((pillar) => (
            <div key={pillar.code} className="pillar-card">
              <div
                className="font-mono"
                style={{ fontSize: '0.75rem', color: 'var(--amber)', marginBottom: 10 }}
              >
                {pillar.code}
              </div>
              <h3
                style={{
                  fontSize: '1.22rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: 10,
                }}
              >
                {pillar.title}
              </h3>
              <p
                style={{
                  fontSize: '0.94rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: 18,
                }}
              >
                {pillar.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {pillar.tools.map((tool) => (
                  <span key={tool} className="tag-chip font-mono">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="profile-banner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SITE_CONFIG.avatarUrl}
            alt={SITE_CONFIG.fullName}
            width={88}
            height={88}
            style={{
              width: 88,
              height: 88,
              borderRadius: 16,
              border: '1px solid var(--amber-border)',
              objectFit: 'cover',
              background: '#0d1117',
            }}
          />

          <div>
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.74rem',
                color: 'var(--emerald)',
                marginBottom: 8,
              }}
            >
              <span className="status-dot" />
              OPEN TO DEVOPS · SRE · CLOUD PLATFORM ROLES
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 6 }}>
              {SITE_CONFIG.fullName}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: 620 }}>
              Focused on Kubernetes reliability, multi-cloud IaC, observability, and cloud security
              automation. Let’s talk if you’re scaling critical infrastructure or building resilient
              developer platforms.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link href="/contact" className="btn-primary">
              <Mail size={16} />
              <span>Contact Me</span>
            </Link>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
