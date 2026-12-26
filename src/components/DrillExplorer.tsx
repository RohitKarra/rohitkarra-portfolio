'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import type { DrillConfig } from '@/data/portfolio';

interface DrillExplorerProps {
  drill: DrillConfig;
}

export function DrillExplorer({ drill }: DrillExplorerProps) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const scenario = drill.scenarios[scenarioIdx];
  const step = scenario.steps[stepIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= scenario.steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2800);
    return () => window.clearInterval(timer);
  }, [playing, scenario.steps.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let phase = 0;

    const render = () => {
      raf = requestAnimationFrame(render);
      phase += 0.018;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle background grid
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.06)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 36) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 36) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      const nodeMap = new Map(
        drill.nodes.map((n) => [n.id, { ...n, px: (n.x / 100) * w, py: (n.y / 100) * h }])
      );

      // Draw edges
      drill.edges.forEach(([aId, bId]) => {
        const a = nodeMap.get(aId);
        const b = nodeMap.get(bId);
        if (!a || !b) return;

        const isFlow = step.flowPath?.some(([fa, fb]) => fa === aId && fb === bId);
        ctx.strokeStyle = isFlow ? 'rgba(0, 229, 255, 0.85)' : 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = isFlow ? 2.5 : 1.5;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();

        // Moving packet dot along active flow paths
        if (isFlow) {
          const t = phase % 1;
          const dx = a.px + (b.px - a.px) * t;
          const dy = a.py + (b.py - a.py) * t;
          ctx.fillStyle = '#00e5ff';
          ctx.beginPath();
          ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Draw nodes
      drill.nodes.forEach((n) => {
        const pt = nodeMap.get(n.id)!;
        const isFailed = step.failedNodes?.includes(n.id);
        const isActive = step.activeNodes.includes(n.id);

        const boxW = Math.min(168, Math.max(114, n.label.length * 7.8));
        const boxH = 38;
        const x = pt.px - boxW / 2;
        const y = pt.py - boxH / 2;

        ctx.beginPath();
        ctx.roundRect(x, y, boxW, boxH, 8);
        ctx.fillStyle = isFailed
          ? 'rgba(239, 68, 68, 0.22)'
          : isActive
          ? 'rgba(0, 229, 255, 0.16)'
          : 'rgba(18, 25, 32, 0.85)';
        ctx.fill();

        ctx.strokeStyle = isFailed
          ? '#ef4444'
          : isActive
          ? '#00e5ff'
          : 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = isActive || isFailed ? 2 : 1;
        ctx.stroke();

        ctx.fillStyle = isFailed ? '#fca5a5' : isActive ? '#ffffff' : '#94a3b8';
        ctx.font = '600 12px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(n.label, pt.px, pt.py);
      });

      ctx.restore();
    };

    render();
    return () => cancelAnimationFrame(raf);
  }, [drill, step]);

  const handleScenarioChange = (idx: number) => {
    setScenarioIdx(idx);
    setStepIdx(0);
    setPlaying(false);
  };

  const handlePlayToggle = () => {
    if (!playing && stepIdx >= scenario.steps.length - 1) {
      setStepIdx(0);
    }
    setPlaying((p) => !p);
  };

  return (
    <div className="drill-wrap">
      <div className="drill-tabs" role="group" aria-label="Select simulation scenario">
        {drill.scenarios.map((sc, i) => (
          <button
            key={sc.id}
            type="button"
            className="drill-tab"
            aria-pressed={scenarioIdx === i}
            onClick={() => handleScenarioChange(i)}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className="drill-controls">
        <button type="button" className="drill-play-btn" onClick={handlePlayToggle}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {playing ? <Pause size={14} /> : <Play size={14} />}
            {playing ? 'Pause' : 'Play drill'}
          </span>
        </button>

        <button
          type="button"
          className="drill-step-btn"
          aria-label="Previous step"
          disabled={stepIdx === 0}
          onClick={() => {
            setPlaying(false);
            setStepIdx((s) => Math.max(0, s - 1));
          }}
        >
          <ChevronLeft size={16} />
        </button>

        <button
          type="button"
          className="drill-step-btn"
          aria-label="Next step"
          disabled={stepIdx >= scenario.steps.length - 1}
          onClick={() => {
            setPlaying(false);
            setStepIdx((s) => Math.min(scenario.steps.length - 1, s + 1));
          }}
        >
          <ChevronRight size={16} />
        </button>

        <div className="drill-dots">
          {scenario.steps.map((st, idx) => (
            <button
              key={`${scenario.id}-${idx}`}
              type="button"
              className="drill-dot"
              data-on={idx === stepIdx ? 'true' : 'false'}
              aria-label={`Go to step ${idx + 1}: ${st.label}`}
              onClick={() => {
                setPlaying(false);
                setStepIdx(idx);
              }}
            />
          ))}
        </div>
      </div>

      <div className="drill-stage" role="img" aria-label={drill.ariaLabel}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>

      <div className="drill-panels">
        <div className="drill-panel" aria-live="polite">
          <span className="drill-panel-label font-mono">
            Step {stepIdx + 1}/{scenario.steps.length} · {step.label}
          </span>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--textTitle)', marginBottom: 8 }}>
            {step.title}
          </h3>
          <p style={{ fontSize: '0.94rem', lineHeight: 1.55, color: 'var(--textBody)' }}>
            {step.description}
          </p>
        </div>

        <div className="drill-panel">
          <span className="drill-panel-label font-mono">Verification Checks</span>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
            {step.checks.map((c, idx) => (
              <li
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  fontSize: '0.86rem',
                  color: 'var(--textBody)',
                }}
                className="font-mono"
              >
                {c.status === 'pass' && <CheckCircle2 size={16} color="#22c55e" style={{ flexShrink: 0, marginTop: 2 }} />}
                {c.status === 'warn' && <AlertTriangle size={16} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />}
                {c.status === 'fail' && <XCircle size={16} color="#ef4444" style={{ flexShrink: 0, marginTop: 2 }} />}
                {c.status === 'info' && <Info size={16} color="#00e5ff" style={{ flexShrink: 0, marginTop: 2 }} />}
                <span>{c.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ol className="drill-tiers" aria-label="Pipeline stage status">
        {drill.tiers.map((tier, idx) => {
          const status = step.tierStatuses[idx] || 'standby';
          return (
            <li key={tier} className="drill-tier" data-status={status}>
              <strong style={{ color: 'var(--textTitle)' }}>
                {idx + 1}. {tier}
              </strong>
              <span
                className="font-mono"
                style={{
                  textTransform: 'uppercase',
                  fontSize: '0.72rem',
                  color:
                    status === 'healthy'
                      ? '#22c55e'
                      : status === 'running'
                      ? 'var(--primary)'
                      : status === 'degraded'
                      ? '#f59e0b'
                      : status === 'blocked'
                      ? '#ef4444'
                      : 'var(--textLight)',
                }}
              >
                {status}
              </span>
            </li>
          );
        })}
      </ol>

      {step.verdict && (
        <p
          className="font-mono"
          style={{
            padding: '12px 16px',
            borderRadius: 8,
            border: '1px solid color-mix(in srgb, var(--primary) 40%, transparent)',
            background: 'color-mix(in srgb, var(--primary) 10%, transparent)',
            color: 'var(--textTitle)',
            fontSize: '0.88rem',
            marginBottom: 10,
          }}
        >
          {step.verdict}
        </p>
      )}

      <p style={{ fontSize: '0.82rem', color: 'var(--textLight)' }}>{drill.note}</p>
    </div>
  );
}
