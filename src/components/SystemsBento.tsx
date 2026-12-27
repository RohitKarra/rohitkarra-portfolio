'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import { LiveProjectViz } from './LiveProjectViz';
import { GlyphScramble } from './GlyphScramble';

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
    <section id="work" className="gallery-section">
      <div className="container">
        <div className="section-intro">
          <div>
            <div className="section-label font-mono">
              <GlyphScramble text="01 / SELECTED WORK" duration={680} />
            </div>
            <h2 className="section-h2">
              <GlyphScramble text="Production-Shaped Systems" delay={120} duration={850} />
            </h2>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects by domain">
            {DOMAINS.map((d) => (
              <button
                key={d}
                type="button"
                className="filter-tab font-mono"
                aria-pressed={domain === d}
                onClick={() => setDomain(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="plate-stack">
          {items.map((project, index) => (
            <article key={project.slug} className="showcase-plate">
              <div className="plate-meta-bar font-mono">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: 'var(--cobalt)', fontWeight: 600 }}>
                    0{index + 1} / 0{items.length}
                  </span>
                  <span style={{ color: 'var(--ink-muted)' }}>{project.adrCode}</span>
                  <span style={{ color: 'var(--ink-secondary)' }}>
                    {project.domain.toUpperCase()}
                  </span>
                </div>

                <span
                  style={{
                    color: 'var(--ink)',
                    padding: '4px 11px',
                    borderRadius: 999,
                    border: '1px solid var(--cobalt-border)',
                    background: 'var(--cobalt-soft)',
                    fontWeight: 500,
                  }}
                >
                  {project.headlineMetric.value} · {project.headlineMetric.label}
                </span>
              </div>

              <div className="plate-grid">
                <div>
                  <h3 className="plate-title">{project.title}</h3>
                  <p className="plate-summary">{project.summary}</p>

                  <div className="tag-row">
                    {project.tags.map((t) => (
                      <span key={t} className="tag-item font-mono">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="btn-primary"
                      style={{ height: 42, padding: '0 18px', fontSize: '0.84rem' }}
                    >
                      <span>Case Study &amp; Drill</span>
                      <ArrowRight size={15} />
                    </Link>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost"
                        style={{ height: 42, padding: '0 16px', fontSize: '0.84rem' }}
                      >
                        <span>Source</span>
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>

                <LiveProjectViz kind={project.blueprintKind} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
