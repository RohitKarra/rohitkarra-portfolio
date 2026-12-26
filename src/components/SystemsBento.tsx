'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';

const DOMAINS: ('All' | ProjectItem['domain'])[] = [
  'All',
  'Resiliency & GitOps',
  'Autoscaling',
  'Security & CSPM',
  'Open Source',
];

function SystemBlueprintSVG({ kind }: { kind: ProjectItem['blueprintKind'] }) {
  if (kind === 'multicloud') {
    return (
      <svg viewBox="0 0 460 200" width="100%" height="auto" aria-hidden="true">
        <rect x="160" y="12" width="140" height="34" rx="8" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" strokeWidth="1.4" />
        <text x="230" y="33" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="monospace">Global L7 LB</text>

        <path d="M195 46 L112 86" stroke="#f59e0b" strokeWidth="1.6" />
        <path d="M265 46 L348 86" stroke="#10b981" strokeWidth="1.6" strokeDasharray="5 4" />

        <rect x="26" y="86" width="172" height="58" rx="10" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.55)" strokeWidth="1.2" />
        <text x="112" y="109" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700" fontFamily="monospace">AWS EKS · us-east-1</text>
        <text x="112" y="129" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="10" fontFamily="monospace">Redis Primary · Flux CD</text>

        <rect x="262" y="86" width="172" height="58" rx="10" fill="rgba(16,185,129,0.09)" stroke="rgba(16,185,129,0.55)" strokeWidth="1.2" />
        <text x="348" y="109" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="monospace">GCP GKE · us-central1</text>
        <text x="348" y="129" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="10" fontFamily="monospace">Geo-Replica (~25ms)</text>

        <path d="M198 115 L262 115" stroke="#10b981" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="230" y="108" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="monospace">SYNC</text>

        <rect x="116" y="162" width="228" height="28" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(148,163,184,0.35)" />
        <text x="230" y="180" textAnchor="middle" fill="currentColor" opacity="0.82" fontSize="10" fontFamily="monospace">OPA / Rego CI Gate · 21/21 PASS</text>
      </svg>
    );
  }

  if (kind === 'surge') {
    return (
      <svg viewBox="0 0 420 140" width="100%" height="auto" aria-hidden="true">
        <line x1="24" y1="118" x2="396" y2="118" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
        <path
          d="M28 114 C96 112, 128 24, 200 26 C272 28, 300 104, 392 108"
          fill="none"
          stroke="#f43f5e"
          strokeWidth="2.4"
        />
        <path
          d="M28 115 C106 113, 148 94, 210 100 C270 106, 326 112, 392 114"
          fill="none"
          stroke="#10b981"
          strokeWidth="2.6"
        />
        <text x="34" y="24" fill="#f43f5e" fontSize="10" fontFamily="monospace">Reactive CPU HPA: 13.72% errors</text>
        <text x="34" y="42" fill="#10b981" fontSize="10" fontFamily="monospace">Predictive KEDA: 0.25% (−98.6% 504s)</text>
      </svg>
    );
  }

  if (kind === 'cspm') {
    return (
      <svg viewBox="0 0 420 140" width="100%" height="auto" aria-hidden="true">
        <rect x="16" y="42" width="104" height="54" rx="8" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" />
        <text x="68" y="65" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="700" fontFamily="monospace">AWS + GCP</text>
        <text x="68" y="82" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="9" fontFamily="monospace">CIS v1.5 Scan</text>

        <path d="M120 69 L156 69" stroke="#f59e0b" strokeWidth="1.5" />

        <rect x="156" y="42" width="110" height="54" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(148,163,184,0.45)" />
        <text x="211" y="65" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700" fontFamily="monospace">FastAPI + Hook</text>
        <text x="211" y="82" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="9" fontFamily="monospace">SHA-12 Findings</text>

        <path d="M266 69 L302 69" stroke="#10b981" strokeWidth="1.5" />

        <rect x="302" y="42" width="102" height="54" rx="8" fill="rgba(16,185,129,0.1)" stroke="#10b981" />
        <text x="353" y="65" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">Terraform PR</text>
        <text x="353" y="82" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="9" fontFamily="monospace">Dry-Run Safe</text>
      </svg>
    );
  }

  if (kind === 'quarantine') {
    return (
      <svg viewBox="0 0 420 140" width="100%" height="auto" aria-hidden="true">
        <rect x="14" y="48" width="90" height="44" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(148,163,184,0.4)" />
        <text x="59" y="74" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">STAGING S3</text>
        <path d="M104 70 L142 70" stroke="#f59e0b" strokeWidth="1.5" />

        <rect x="142" y="42" width="122" height="56" rx="8" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" />
        <text x="203" y="66" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="700" fontFamily="monospace">YARA + ClamAV</text>
        <text x="203" y="83" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="9" fontFamily="monospace">0.09 ms mean</text>

        <path d="M264 58 L302 36" stroke="#10b981" strokeWidth="1.5" />
        <path d="M264 82 L302 104" stroke="#f43f5e" strokeWidth="1.5" />

        <rect x="302" y="16" width="104" height="38" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" />
        <text x="354" y="39" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="monospace">CLEAN · HMAC</text>

        <rect x="302" y="86" width="104" height="38" rx="7" fill="rgba(244,63,94,0.14)" stroke="#f43f5e" />
        <text x="354" y="109" textAnchor="middle" fill="#f43f5e" fontSize="10" fontFamily="monospace">QUARANTINE</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 140" width="100%" height="auto" aria-hidden="true">
      {[
        { x: 18, y: 24, label: 'argo-rollouts', color: '#f59e0b' },
        { x: 152, y: 24, label: 'crossplane', color: '#10b981' },
        { x: 286, y: 24, label: 'fluxcd/kustomize', color: '#f59e0b' },
        { x: 18, y: 80, label: 'otel-contrib', color: '#10b981' },
        { x: 152, y: 80, label: 'opa/gatekeeper', color: '#f59e0b' },
        { x: 286, y: 80, label: 'kargo · pyrra · kics', color: '#10b981' },
      ].map((n) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y={n.y}
            width="118"
            height="38"
            rx="8"
            fill="rgba(255,255,255,0.03)"
            stroke={n.color}
            strokeOpacity="0.6"
          />
          <text x={n.x + 59} y={n.y + 23} textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function SystemsBento() {
  const [domain, setDomain] = useState<'All' | ProjectItem['domain']>('All');

  const items = domain === 'All' ? PROJECTS : PROJECTS.filter((p) => p.domain === domain);

  return (
    <section id="systems" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow font-mono">PRODUCTION-SHAPED ARCHITECTURES</div>
            <h2 className="section-title">Systems &amp; Blueprints</h2>
          </div>

          <div className="pill-row" role="group" aria-label="Filter projects by domain">
            {DOMAINS.map((d) => (
              <button
                key={d}
                type="button"
                className="filter-pill"
                aria-pressed={domain === d}
                onClick={() => setDomain(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="bento-grid">
          {items.map((project) => {
            const isFeatured = Boolean(project.featured && domain === 'All');
            return (
              <article
                key={project.slug}
                className="bento-card"
                data-featured={isFeatured ? 'true' : undefined}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                      marginBottom: 14,
                    }}
                  >
                    <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--amber)' }}>
                      {project.adrCode} · {project.domain.toUpperCase()}
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.75rem',
                        padding: '3px 10px',
                        borderRadius: 999,
                        border: '1px solid var(--emerald-border)',
                        background: 'var(--emerald-soft)',
                        color: 'var(--emerald)',
                        fontWeight: 600,
                      }}
                    >
                      {project.headlineMetric.value}
                    </span>
                  </div>

                  {!isFeatured && (
                    <div className="blueprint-box">
                      <SystemBlueprintSVG kind={project.blueprintKind} />
                    </div>
                  )}

                  <h3
                    style={{
                      fontSize: isFeatured ? '1.8rem' : '1.35rem',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      lineHeight: 1.2,
                      marginBottom: 12,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.65,
                      marginBottom: 18,
                    }}
                  >
                    {project.summary}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 22 }}>
                    {project.tags.map((t) => (
                      <span key={t} className="tag-chip font-mono">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                    <Link href={`/projects/${project.slug}`} className="btn-primary" style={{ height: 40, padding: '0 16px', fontSize: '0.86rem' }}>
                      <span>Inspect Architecture</span>
                      <ArrowUpRight size={15} />
                    </Link>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                        style={{ height: 40, padding: '0 14px', fontSize: '0.84rem' }}
                      >
                        <span>GitHub</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {isFeatured && (
                  <div className="blueprint-box">
                    <SystemBlueprintSVG kind={project.blueprintKind} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
