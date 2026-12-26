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
    <div className="drill-wrap">
      <div className="drill-tabs" role="group" aria-label="Filter pull requests by domain">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className="drill-tab"
            aria-pressed={selected === cat}
            onClick={() => setSelected(cat)}
          >
            {cat}
            {cat !== 'All' &&
              ` (${OPEN_SOURCE_PRS.filter((p) => p.category === cat).length})`}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map((pr) => (
          <a
            key={`${pr.repo}-${pr.number}`}
            href={pr.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'block',
              padding: '18px 20px',
              borderRadius: 10,
              border: '1px solid var(--surfaceBorder)',
              background: 'color-mix(in srgb, var(--background) 70%, transparent)',
              transition: 'border-color 0.2s ease, transform 0.2s ease',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
                marginBottom: 8,
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <GitPullRequest size={16} color="var(--primary)" />
                <span className="font-mono" style={{ fontSize: '0.86rem', color: 'var(--primary)', fontWeight: 600 }}>
                  {pr.repo}
                </span>
                <span className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--textLight)' }}>
                  #{pr.number}
                </span>
              </div>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 10px',
                    borderRadius: 999,
                    border: '1px solid var(--surfaceBorder)',
                    color: 'var(--textLight)',
                  }}
                >
                  {pr.category}
                </span>
                <ExternalLink size={15} color="var(--textLight)" />
              </div>
            </div>

            <div style={{ fontSize: '1.02rem', fontWeight: 600, color: 'var(--textTitle)', marginBottom: 6 }}>
              {pr.title}
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.55, color: 'var(--textBody)' }}>
              {pr.summary}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
