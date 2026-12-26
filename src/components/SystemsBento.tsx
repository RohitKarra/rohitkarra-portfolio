'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';

const DOMAINS: ('All' | ProjectItem['domain'])[] = [
  'All',
  'Resiliency & GitOps',
  'Autoscaling',
  'Security & CSPM',
  'Open Source',
];

export function SystemsBento() {
  const [domain, setDomain] = useState<'All' | ProjectItem['domain']>('All');

  const items = domain === 'All' ? PROJECTS : PROJECTS.filter((p) => p.domain === domain);

  return (
    <section id="systems" className="section-band">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-index font-mono">01 / SYSTEMS &amp; BLUEPRINTS</div>
            <h2 className="section-heading">Selected Engineering Work</h2>
          </div>

          <div className="tab-strip" role="group" aria-label="Filter projects by domain">
            {DOMAINS.map((d) => (
              <button
                key={d}
                type="button"
                className="tab-btn font-mono"
                aria-pressed={domain === d}
                onClick={() => setDomain(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="row-list">
          {items.map((project) => (
            <article key={project.slug} className="timeline-row">
              <div className="row-meta-col font-mono">
                <span style={{ fontSize: '0.78rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                  {project.adrCode}
                </span>
                <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  {project.domain}
                </span>
                <span
                  style={{
                    fontSize: '0.76rem',
                    color: 'var(--accent)',
                    marginTop: 6,
                  }}
                >
                  {project.headlineMetric.value}
                </span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {project.headlineMetric.label}
                </span>
              </div>

              <div>
                <Link href={`/projects/${project.slug}`} className="row-title-link">
                  <span>{project.title}</span>
                  <ArrowUpRight size={16} className="arrow-nudge" />
                </Link>

                <p className="row-summary">{project.summary}</p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                  }}
                >
                  <div className="tech-pills">
                    {project.tags.map((t) => (
                      <span key={t} className="tech-pill font-mono">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
                    <Link href={`/projects/${project.slug}`} className="link-subtle font-mono">
                      <span>Case Study</span>
                      <ArrowUpRight size={13} className="arrow-nudge" />
                    </Link>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-subtle font-mono"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={13} className="arrow-nudge" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
