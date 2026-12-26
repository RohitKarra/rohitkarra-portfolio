'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Play, RotateCcw, Terminal } from 'lucide-react';
import { RUNBOOK_LAB } from '@/data/portfolio';

export function RunbookLab() {
  const [activeId, setActiveId] = useState(RUNBOOK_LAB[0].id);
  const [visibleCount, setVisibleCount] = useState(RUNBOOK_LAB[0].lines.length);

  const current = RUNBOOK_LAB.find((r) => r.id === activeId) ?? RUNBOOK_LAB[0];

  useEffect(() => {
    setVisibleCount(1);
    const timers: number[] = [];
    current.lines.forEach((_, idx) => {
      if (idx === 0) return;
      const id = window.setTimeout(() => setVisibleCount(idx + 1), idx * 320);
      timers.push(id);
    });
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [activeId, current.lines]);

  const replay = () => {
    setVisibleCount(0);
    current.lines.forEach((_, idx) => {
      window.setTimeout(() => setVisibleCount(idx + 1), (idx + 1) * 280);
    });
  };

  return (
    <section id="lab" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow font-mono">LIVE EXECUTION TRACES</div>
            <h2 className="section-title">Interactive SRE Runbook Lab</h2>
          </div>
          <p className="section-desc">
            Select any verification suite to replay real gate checks, chaos failover outputs, and
            remediation traces from my repositories.
          </p>
        </div>

        <div className="lab-shell">
          <div className="lab-grid">
            <div className="lab-sidebar" role="tablist" aria-label="Select SRE runbook">
              {RUNBOOK_LAB.map((item) => {
                const selected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className="lab-tab"
                    onClick={() => setActiveId(item.id)}
                  >
                    <div
                      className="font-mono"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: '0.86rem',
                        fontWeight: 600,
                        color: selected ? 'var(--amber)' : 'var(--text-primary)',
                      }}
                    >
                      <Terminal size={14} />
                      {item.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      {item.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lab-terminal font-mono" aria-live="polite">
              <div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    paddingBottom: 14,
                    marginBottom: 16,
                    borderBottom: '1px solid rgba(255,255,255,0.09)',
                  }}
                >
                  <span style={{ color: '#f59e0b', fontSize: '0.82rem' }}>
                    $ {current.command}
                  </span>
                  <button
                    type="button"
                    onClick={replay}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '4px 10px',
                      borderRadius: 6,
                      border: '1px solid rgba(255,255,255,0.16)',
                      color: '#cbd5e1',
                      fontSize: '0.74rem',
                    }}
                  >
                    {visibleCount < current.lines.length ? <Play size={12} /> : <RotateCcw size={12} />}
                    Replay
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {current.lines.slice(0, visibleCount).map((line, i) => {
                    const color =
                      line.tone === 'ok'
                        ? '#34d399'
                        : line.tone === 'amber'
                        ? '#fbbf24'
                        : line.tone === 'err'
                        ? '#fb7185'
                        : '#94a3b8';
                    return (
                      <div key={i} style={{ display: 'flex', gap: 12 }}>
                        <span style={{ color, minWidth: 74, flexShrink: 0, fontWeight: 600 }}>
                          {line.prefix}
                        </span>
                        <span style={{ color: line.tone === 'muted' ? '#94a3b8' : '#e2e8f0' }}>
                          {line.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  marginTop: 22,
                  paddingTop: 14,
                  borderTop: '1px solid rgba(255,255,255,0.09)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <span
                  style={{
                    fontSize: '0.78rem',
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: 'rgba(16,185,129,0.16)',
                    border: '1px solid rgba(16,185,129,0.4)',
                    color: '#34d399',
                  }}
                >
                  {current.resultBadge}
                </span>

                <Link
                  href={`/projects/${current.projectSlug}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.82rem',
                    color: '#fbbf24',
                  }}
                >
                  Open full interactive drill
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
