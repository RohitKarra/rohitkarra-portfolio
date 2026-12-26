'use client';

import { useState } from 'react';
import { ExternalLink, GitPullRequest } from 'lucide-react';
import { OPEN_SOURCE_PRS, type OpenSourcePR } from '@/data/portfolio';

const CATEGORIES: ('All' | OpenSourcePR['category'])[] = [
  'All',
  'GitOps',
  'Observability',
  'Policy & Security',
  'Control Plane',
];

export function OpenSourceWall() {
  const [cat, setCat] = useState<'All' | OpenSourcePR['category']>('All');

  const prs = cat === 'All' ? OPEN_SOURCE_PRS : OPEN_SOURCE_PRS.filter((p) => p.category === cat);

  return (
    <section id="open-source" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow font-mono">UPSTREAM ENGINEERING</div>
            <h2 className="section-title">CNCF &amp; Cloud-Native Contributions</h2>
          </div>

          <div className="pill-row" role="group" aria-label="Filter open-source contributions">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className="filter-pill"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c}
                {c !== 'All' && ` (${OPEN_SOURCE_PRS.filter((p) => p.category === c).length})`}
              </button>
            ))}
          </div>
        </div>

        <div className="oss-list">
          {prs.map((pr) => (
            <a
              key={`${pr.repo}-${pr.number}`}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="oss-card"
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 10,
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      fontSize: '0.8rem',
                      color: 'var(--emerald)',
                      fontWeight: 600,
                    }}
                  >
                    <GitPullRequest size={15} />
                    {pr.repo} #{pr.number}
                  </span>
                  <ExternalLink size={14} color="var(--text-muted)" />
                </div>

                <h3
                  style={{
                    fontSize: '0.98rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    lineHeight: 1.4,
                    marginBottom: 8,
                  }}
                >
                  {pr.title}
                </h3>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {pr.summary}
                </p>
              </div>

              <div
                className="font-mono"
                style={{
                  marginTop: 14,
                  paddingTop: 10,
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.73rem',
                  color: 'var(--text-muted)',
                }}
              >
                <span>{pr.category}</span>
                <span>{pr.date}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
