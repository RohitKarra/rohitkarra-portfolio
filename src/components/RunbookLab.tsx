'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RUNBOOK_LAB } from '@/data/portfolio';

export function RunbookLab() {
  const [activeId, setActiveId] = useState(RUNBOOK_LAB[0].id);
  const current = RUNBOOK_LAB.find((r) => r.id === activeId) ?? RUNBOOK_LAB[0];

  return (
    <section id="verification" className="section-band">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-index font-mono">03 / VERIFICATION EVIDENCE</div>
            <h2 className="section-heading">Automated Gate &amp; Chaos Outputs</h2>
          </div>
          <p className="section-lead">
            Representative verification logs from each repository&apos;s chaos failover, load-gate,
            drift audit, and perimeter quarantine suites.
          </p>
        </div>

        <div className="surface-panel">
          <div className="verify-toolbar">
            <div className="tab-strip" role="tablist" aria-label="Select verification suite">
              {RUNBOOK_LAB.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.id === activeId}
                  className="tab-btn font-mono"
                  onClick={() => setActiveId(item.id)}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <span className="font-mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              {current.subtitle}
            </span>
          </div>

          <div className="verify-body font-mono">
            <div
              style={{
                color: 'var(--text-primary)',
                paddingBottom: 12,
                marginBottom: 12,
                borderBottom: '1px solid var(--border)',
              }}
            >
              <span style={{ color: 'var(--text-muted)', marginRight: 8 }}>$</span>
              {current.command}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {current.lines.map((line, i) => {
                const prefixColor =
                  line.tone === 'ok'
                    ? 'var(--accent)'
                    : line.tone === 'err'
                    ? 'var(--danger)'
                    : 'var(--text-muted)';
                return (
                  <div key={i} style={{ display: 'flex', gap: 14 }}>
                    <span style={{ color: prefixColor, minWidth: 72, flexShrink: 0 }}>
                      {line.prefix}
                    </span>
                    <span
                      style={{
                        color:
                          line.tone === 'muted' ? 'var(--text-muted)' : 'var(--text-secondary)',
                      }}
                    >
                      {line.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="verify-footer font-mono">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--accent)' }}>
              <span className="status-dot" aria-hidden="true" />
              {current.resultBadge}
            </span>

            <Link href={`/projects/${current.projectSlug}`} className="link-subtle">
              <span>Inspect Architecture &amp; Drill</span>
              <ArrowUpRight size={13} className="arrow-nudge" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
