'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from 'lucide-react';
import type { DrillConfig } from '@/data/portfolio';
import { useTheme } from './ThemeProvider';

interface DrillExplorerProps {
  drill: DrillConfig;
}

export function DrillExplorer({ drill }: DrillExplorerProps) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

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
    }, 2600);
    return () => window.clearInterval(timer);
  }, [playing, scenario.steps.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let phase = 0;

    const render = () => {
      if (!prefersReduced) {
        raf = requestAnimationFrame(render);
        phase += 0.015;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (
        canvas.width !== Math.round(rect.width * dpr) ||
        canvas.height !== Math.round(rect.height * dpr)
      ) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
      }

      const isDark = themeRef.current === 'dark';

      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const nodeMap = new Map(
        drill.nodes.map((n) => [n.id, { ...n, px: (n.x / 100) * w, py: (n.y / 100) * h }])
      );

      // Edges
      drill.edges.forEach(([aId, bId]) => {
        const a = nodeMap.get(aId);
        const b = nodeMap.get(bId);
        if (!a || !b) return;

        const isFlow = step.flowPath?.some(([fa, fb]) => fa === aId && fb === bId);
        ctx.strokeStyle = isFlow
          ? isDark
            ? 'rgba(16, 185, 129, 0.8)'
            : 'rgba(5, 150, 105, 0.8)'
          : isDark
          ? 'rgba(63, 63, 70, 0.65)'
          : 'rgba(212, 212, 216, 0.9)';
        ctx.lineWidth = isFlow ? 1.8 : 1.1;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();

        if (isFlow && !prefersReduced) {
          const t = phase % 1;
          const dx = a.px + (b.px - a.px) * t;
          const dy = a.py + (b.py - a.py) * t;
          ctx.fillStyle = isDark ? '#10b981' : '#059669';
          ctx.beginPath();
          ctx.arc(dx, dy, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Nodes
      drill.nodes.forEach((n) => {
        const pt = nodeMap.get(n.id)!;
        const isFailed = step.failedNodes?.includes(n.id);
        const isActive = step.activeNodes.includes(n.id);

        const boxW = Math.min(168, Math.max(114, n.label.length * 7.6));
        const boxH = 34;
        const x = pt.px - boxW / 2;
        const y = pt.py - boxH / 2;

        ctx.beginPath();
        ctx.roundRect(x, y, boxW, boxH, 6);
        ctx.fillStyle = isFailed
          ? isDark
            ? 'rgba(239, 68, 68, 0.14)'
            : 'rgba(220, 38, 38, 0.08)'
          : isActive
          ? isDark
            ? '#18181b'
            : '#ffffff'
          : isDark
          ? '#111113'
          : '#f4f4f5';
        ctx.fill();

        ctx.strokeStyle = isFailed
          ? '#ef4444'
          : isActive
          ? isDark
            ? '#10b981'
            : '#059669'
          : isDark
          ? '#27272a'
          : '#d4d4d8';
        ctx.lineWidth = isActive || isFailed ? 1.5 : 1;
        ctx.stroke();

        ctx.fillStyle = isFailed
          ? isDark
            ? '#fca5a5'
            : '#b91c1c'
          : isActive
          ? isDark
            ? '#f4f4f5'
            : '#09090b'
          : '#71717a';
        ctx.font = '500 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(n.label, pt.px, pt.py);
      });

      ctx.restore();
    };

    render();
    return () => cancelAnimationFrame(raf);
  }, [drill, step, theme]);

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
    <div className="surface-panel" style={{ padding: 20 }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div className="tab-strip" role="group" aria-label="Select simulation scenario">
          {drill.scenarios.map((sc, i) => (
            <button
              key={sc.id}
              type="button"
              className="tab-btn font-mono"
              aria-pressed={scenarioIdx === i}
              onClick={() => handleScenarioChange(i)}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            className="btn-solid"
            style={{ height: 30, padding: '0 12px', fontSize: '0.76rem' }}
            onClick={handlePlayToggle}
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            className="nav-icon-btn"
            style={{ borderColor: 'var(--border)', opacity: stepIdx === 0 ? 0.35 : 1 }}
            aria-label="Previous step"
            disabled={stepIdx === 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
          >
            <ChevronLeft size={14} />
          </button>

          <button
            type="button"
            className="nav-icon-btn"
            style={{
              borderColor: 'var(--border)',
              opacity: stepIdx >= scenario.steps.length - 1 ? 0.35 : 1,
            }}
            aria-label="Next step"
            disabled={stepIdx >= scenario.steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(scenario.steps.length - 1, s + 1));
            }}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="drill-stage" role="img" aria-label={drill.ariaLabel}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>

      <div className="drill-panels">
        <div className="drill-panel" aria-live="polite">
          <div
            className="font-mono"
            style={{
              fontSize: '0.71rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: 6,
            }}
          >
            Step {stepIdx + 1}/{scenario.steps.length} · {step.label}
          </div>
          <h3
            style={{
              fontSize: '0.98rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: 6,
            }}
          >
            {step.title}
          </h3>
          <p style={{ fontSize: '0.86rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
            {step.description}
          </p>
        </div>

        <div className="drill-panel">
          <div
            className="font-mono"
            style={{
              fontSize: '0.71rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: 8,
            }}
          >
            Checks
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {step.checks.map((c, idx) => (
              <li
                key={idx}
                className="font-mono"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {c.status === 'pass' && (
                  <CheckCircle2 size={14} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                {c.status === 'warn' && (
                  <AlertTriangle size={14} color="var(--warn)" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                {c.status === 'fail' && (
                  <XCircle size={14} color="var(--danger)" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                {c.status === 'info' && (
                  <Info size={14} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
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
              <strong style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                {idx + 1}. {tier}
              </strong>
              <span
                className="font-mono"
                style={{
                  textTransform: 'uppercase',
                  fontSize: '0.68rem',
                  color:
                    status === 'healthy'
                      ? 'var(--accent)'
                      : status === 'blocked'
                      ? 'var(--danger)'
                      : status === 'degraded'
                      ? 'var(--warn)'
                      : 'var(--text-muted)',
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
            padding: '10px 14px',
            borderRadius: 7,
            border: '1px solid var(--accent-border)',
            background: 'var(--accent-soft)',
            color: 'var(--text-primary)',
            fontSize: '0.8rem',
            marginBottom: 10,
          }}
        >
          {step.verdict}
        </p>
      )}

      <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{drill.note}</p>
    </div>
  );
}
