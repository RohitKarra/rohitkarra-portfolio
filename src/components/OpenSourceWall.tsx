'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { OPEN_SOURCE_PRS, type OpenSourcePR } from '@/data/portfolio';
import { GlyphScramble } from './GlyphScramble';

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
    <section id="open-source" className="gallery-section">
      <div className="container">
        <div className="section-intro">
          <div>
            <div className="section-label font-mono">
              <GlyphScramble text="02 / UPSTREAM OPEN SOURCE" duration={680} />
            </div>
            <h2 className="section-h2">
              <GlyphScramble text="CNCF & Cloud-Native PRs" delay={120} duration={850} />
            </h2>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter open-source contributions">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className="filter-tab font-mono"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c}
                {c !== 'All' && ` (${OPEN_SOURCE_PRS.filter((p) => p.category === c).length})`}
              </button>
            ))}
          </div>
        </div>

        <div className="oss-ledger">
          {prs.map((pr) => (
            <a
              key={`${pr.repo}-${pr.number}`}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="oss-item"
            >
              <div className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--cobalt)' }}>
                <span>{pr.repo}</span>
                <span style={{ color: 'var(--ink-muted)', marginLeft: 6 }}>#{pr.number}</span>
              </div>

              <div>
                <div style={{ fontSize: '0.98rem', fontWeight: 600, color: 'var(--ink)' }}>
                  {pr.title}
                </div>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--ink-secondary)',
                    marginTop: 5,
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
                  gap: 10,
                  fontSize: '0.73rem',
                  color: 'var(--ink-muted)',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>{pr.category}</span>
                <ArrowUpRight size={15} className="oss-arrow" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
