'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
    <section id="open-source" className="section-band">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-index font-mono">02 / UPSTREAM OPEN SOURCE</div>
            <h2 className="section-heading">CNCF &amp; Cloud-Native Pull Requests</h2>
          </div>

          <div className="tab-strip" role="group" aria-label="Filter open-source contributions">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className="tab-btn font-mono"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c}
                {c !== 'All' && ` (${OPEN_SOURCE_PRS.filter((p) => p.category === c).length})`}
              </button>
            ))}
          </div>
        </div>

        <div className="row-list">
          {prs.map((pr) => (
            <a
              key={`${pr.repo}-${pr.number}`}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="oss-row"
            >
              <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                <span>{pr.repo}</span>
                <span style={{ color: 'var(--text-muted)', marginLeft: 6 }}>#{pr.number}</span>
              </div>

              <div>
                <div className="oss-title">{pr.title}</div>
                <p
                  style={{
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                    marginTop: 4,
                    lineHeight: 1.55,
                  }}
                >
                  {pr.summary}
                </p>
              </div>

              <div
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.73rem',
                  color: 'var(--text-muted)',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>{pr.category}</span>
                <span>·</span>
                <span>{pr.date}</span>
                <ArrowUpRight size={13} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
