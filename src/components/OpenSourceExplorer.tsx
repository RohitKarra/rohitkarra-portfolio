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

export function OpenSourceExplorer() {
  const [selected, setSelected] = useState<'All' | OpenSourcePR['category']>('All');

  const filtered =
    selected === 'All'
      ? OPEN_SOURCE_PRS
      : OPEN_SOURCE_PRS.filter((pr) => pr.category === selected);

  return (
    <div>
      <div
        className="pill-row"
        role="group"
        aria-label="Filter pull requests by domain"
        style={{ marginBottom: 20 }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className="filter-pill"
            aria-pressed={selected === cat}
            onClick={() => setSelected(cat)}
          >
            {cat}
            {cat !== 'All' && ` (${OPEN_SOURCE_PRS.filter((p) => p.category === cat).length})`}
          </button>
        ))}
      </div>

      <div className="oss-list">
        {filtered.map((pr) => (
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

              <div
                style={{
                  fontSize: '0.98rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  marginBottom: 8,
                }}
              >
                {pr.title}
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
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
  );
}
