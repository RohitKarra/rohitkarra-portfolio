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
        phase += 0.016;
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
      const cobalt = isDark ? '#2dd4bf' : '#0d9488';
      const red = isDark ? '#f43f5e' : '#e11d48';

      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const nodeMap = new Map(
        drill.nodes.map((n) => [n.id, { ...n, px: (n.x / 100) * w, py: (n.y / 100) * h }])
      );

      drill.edges.forEach(([aId, bId]) => {
        const a = nodeMap.get(aId);
        const b = nodeMap.get(bId);
        if (!a || !b) return;

        const isFlow = step.flowPath?.some(([fa, fb]) => fa === aId && fb === bId);
        ctx.strokeStyle = isFlow
          ? cobalt
          : isDark
          ? 'rgba(242,239,233,0.14)'
          : 'rgba(17,18,21,0.14)';
        ctx.lineWidth = isFlow ? 2.2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();

        if (isFlow && !prefersReduced) {
          const t = phase % 1;
          const dx = a.px + (b.px - a.px) * t;
          const dy = a.py + (b.py - a.py) * t;
          ctx.fillStyle = cobalt;
          ctx.beginPath();
          ctx.arc(dx, dy, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      drill.nodes.forEach((n) => {
        const pt = nodeMap.get(n.id)!;
        const isFailed = step.failedNodes?.includes(n.id);
        const isActive = step.activeNodes.includes(n.id);

        const boxW = Math.min(172, Math.max(116, n.label.length * 7.8));
        const boxH = 36;
        const x = pt.px - boxW / 2;
        const y = pt.py - boxH / 2;

        ctx.beginPath();
        ctx.roundRect(x, y, boxW, boxH, 9);
        ctx.fillStyle = isFailed
          ? 'rgba(244, 63, 94, 0.16)'
          : isActive
          ? isDark
            ? '#161923'
            : '#ffffff'
          : isDark
          ? '#101217'
          : '#f3efe7';
        ctx.fill();

        ctx.strokeStyle = isFailed
          ? red
          : isActive
          ? cobalt
          : isDark
          ? 'rgba(242,239,233,0.16)'
          : 'rgba(17,18,21,0.16)';
        ctx.lineWidth = isActive || isFailed ? 1.6 : 1;
        ctx.stroke();

        ctx.fillStyle = isFailed
          ? isDark
            ? '#fda4af'
            : '#be123c'
          : isActive
          ? isDark
            ? '#f2efe9'
            : '#111215'
          : '#7a7a7e';
        ctx.font = '600 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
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
    <div className="showcase-plate">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div className="filter-bar" role="group" aria-label="Select drill scenario">
          {drill.scenarios.map((sc, i) => (
            <button
              key={sc.id}
              type="button"
              className="filter-tab font-mono"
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
            className="btn-primary"
            style={{ height: 34, padding: '0 14px', fontSize: '0.78rem' }}
            onClick={handlePlayToggle}
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
            <span>{playing ? 'Pause' : 'Play drill'}</span>
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            style={{ border: '1px solid var(--border)', opacity: stepIdx === 0 ? 0.35 : 1 }}
            aria-label="Previous step"
            disabled={stepIdx === 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
          >
            <ChevronLeft size={15} />
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            style={{
              border: '1px solid var(--border)',
              opacity: stepIdx >= scenario.steps.length - 1 ? 0.35 : 1,
            }}
            aria-label="Next step"
            disabled={stepIdx >= scenario.steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(scenario.steps.length - 1, s + 1));
            }}
          >
            <ChevronRight size={15} />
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
              fontSize: '0.72rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--cobalt)',
              marginBottom: 6,
            }}
          >
            Step {stepIdx + 1}/{scenario.steps.length} · {step.label}
          </div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 6 }}>
            {step.title}
          </h3>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--ink-secondary)' }}>
            {step.description}
          </p>
        </div>

        <div className="drill-panel">
          <div
            className="font-mono"
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--ink-muted)',
              marginBottom: 8,
            }}
          >
            Verification Checks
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
                  fontSize: '0.79rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                {c.status === 'pass' && (
                  <CheckCircle2 size={14} color="var(--signal-green)" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                {c.status === 'warn' && (
                  <AlertTriangle size={14} color="var(--signal-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                {c.status === 'fail' && (
                  <XCircle size={14} color="var(--signal-red)" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                {c.status === 'info' && (
                  <Info size={14} color="var(--cobalt)" style={{ flexShrink: 0, marginTop: 2 }} />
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
              <strong style={{ fontWeight: 600 }}>
                {idx + 1}. {tier}
              </strong>
              <span
                className="font-mono"
                style={{
                  textTransform: 'uppercase',
                  fontSize: '0.68rem',
                  color:
                    status === 'healthy'
                      ? 'var(--signal-green)'
                      : status === 'running'
                      ? 'var(--cobalt)'
                      : status === 'blocked'
                      ? 'var(--signal-red)'
                      : 'var(--ink-muted)',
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
            borderRadius: 10,
            border: '1px solid var(--cobalt-border)',
            background: 'var(--cobalt-soft)',
            fontSize: '0.82rem',
            marginBottom: 10,
          }}
        >
          {step.verdict}
        </p>
      )}

      <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{drill.note}</p>
    </div>
  );
}
