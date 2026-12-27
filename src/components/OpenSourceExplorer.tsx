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

export function OpenSourceExplorer() {
  const [selected, setSelected] = useState<'All' | OpenSourcePR['category']>('All');
  const filtered =
    selected === 'All'
      ? OPEN_SOURCE_PRS
      : OPEN_SOURCE_PRS.filter((pr) => pr.category === selected);

  return (
    <div className="showcase-plate">
      <div
        className="filter-bar"
        role="group"
        aria-label="Filter pull requests by domain"
        style={{ marginBottom: 20 }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className="filter-tab font-mono"
            aria-pressed={selected === cat}
            onClick={() => setSelected(cat)}
          >
            {cat}
            {cat !== 'All' && ` (${OPEN_SOURCE_PRS.filter((p) => p.category === cat).length})`}
          </button>
        ))}
      </div>

      <div className="oss-ledger">
        {filtered.map((pr) => (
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
              <div style={{ fontSize: '0.96rem', fontWeight: 600 }}>{pr.title}</div>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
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
                color: 'var(--ink-muted)',
                whiteSpace: 'nowrap',
              }}
            >
              <span>{pr.category}</span>
              <ArrowUpRight size={14} className="oss-arrow" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
