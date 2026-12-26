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
    <div>
      <div
        className="tab-strip"
        role="group"
        aria-label="Filter pull requests by domain"
        style={{ marginBottom: 16 }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className="tab-btn font-mono"
            aria-pressed={selected === cat}
            onClick={() => setSelected(cat)}
          >
            {cat}
            {cat !== 'All' && ` (${OPEN_SOURCE_PRS.filter((p) => p.category === cat).length})`}
          </button>
        ))}
      </div>

      <div className="row-list">
        {filtered.map((pr) => (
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
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 4 }}>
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
  );
}
