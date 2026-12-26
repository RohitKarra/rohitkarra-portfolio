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
    }, 2700);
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
      if (
        canvas.width !== Math.round(rect.width * dpr) ||
        canvas.height !== Math.round(rect.height * dpr)
      ) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      const nodeMap = new Map(
        drill.nodes.map((n) => [n.id, { ...n, px: (n.x / 100) * w, py: (n.y / 100) * h }])
      );

      drill.edges.forEach(([aId, bId]) => {
        const a = nodeMap.get(aId);
        const b = nodeMap.get(bId);
        if (!a || !b) return;

        const isFlow = step.flowPath?.some(([fa, fb]) => fa === aId && fb === bId);
        ctx.strokeStyle = isFlow ? 'rgba(245, 158, 11, 0.85)' : 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = isFlow ? 2.4 : 1.4;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();

        if (isFlow) {
          const t = phase % 1;
          const dx = a.px + (b.px - a.px) * t;
          const dy = a.py + (b.py - a.py) * t;
          ctx.fillStyle = '#10b981';
          ctx.beginPath();
          ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      drill.nodes.forEach((n) => {
        const pt = nodeMap.get(n.id)!;
        const isFailed = step.failedNodes?.includes(n.id);
        const isActive = step.activeNodes.includes(n.id);

        const boxW = Math.min(172, Math.max(116, n.label.length * 7.8));
        const boxH = 38;
        const x = pt.px - boxW / 2;
        const y = pt.py - boxH / 2;

        ctx.beginPath();
        ctx.roundRect(x, y, boxW, boxH, 9);
        ctx.fillStyle = isFailed
          ? 'rgba(244, 63, 94, 0.22)'
          : isActive
          ? 'rgba(245, 158, 11, 0.14)'
          : 'rgba(17, 22, 31, 0.88)';
        ctx.fill();

        ctx.strokeStyle = isFailed
          ? '#f43f5e'
          : isActive
          ? '#f59e0b'
          : 'rgba(148, 163, 184, 0.32)';
        ctx.lineWidth = isActive || isFailed ? 2 : 1;
        ctx.stroke();

        ctx.fillStyle = isFailed ? '#fda4af' : isActive ? '#f8fafc' : '#94a3b8';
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
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 14,
          marginBottom: 18,
        }}
      >
        <div className="pill-row" role="group" aria-label="Select drill scenario">
          {drill.scenarios.map((sc, i) => (
            <button
              key={sc.id}
              type="button"
              className="filter-pill"
              aria-pressed={scenarioIdx === i}
              onClick={() => handleScenarioChange(i)}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className="btn-primary"
            style={{ height: 34, padding: '0 14px', fontSize: '0.8rem', borderRadius: 8 }}
            onClick={handlePlayToggle}
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
            <span>{playing ? 'Pause' : 'Play drill'}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            style={{ width: 34, height: 34, opacity: stepIdx === 0 ? 0.35 : 1 }}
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
            className="icon-btn"
            style={{
              width: 34,
              height: 34,
              opacity: stepIdx >= scenario.steps.length - 1 ? 0.35 : 1,
            }}
            aria-label="Next step"
            disabled={stepIdx >= scenario.steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(scenario.steps.length - 1, s + 1));
            }}
          >
            <ChevronRight size={16} />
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
              fontSize: '0.73rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--amber)',
              marginBottom: 8,
            }}
          >
            Step {stepIdx + 1}/{scenario.steps.length} · {step.label}
          </div>
          <h3 style={{ fontSize: '1.08rem', color: 'var(--text-primary)', marginBottom: 8 }}>
            {step.title}
          </h3>
          <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
            {step.description}
          </p>
        </div>

        <div className="drill-panel">
          <div
            className="font-mono"
            style={{
              fontSize: '0.73rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--emerald)',
              marginBottom: 8,
            }}
          >
            Automated Verification Checks
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
            {step.checks.map((c, idx) => (
              <li
                key={idx}
                className="font-mono"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {c.status === 'pass' && (
                  <CheckCircle2 size={15} color="#10b981" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                {c.status === 'warn' && (
                  <AlertTriangle size={15} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                {c.status === 'fail' && (
                  <XCircle size={15} color="#f43f5e" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                {c.status === 'info' && (
                  <Info size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: 2 }} />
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
              <strong style={{ color: 'var(--text-primary)' }}>
                {idx + 1}. {tier}
              </strong>
              <span
                className="font-mono"
                style={{
                  textTransform: 'uppercase',
                  fontSize: '0.7rem',
                  color:
                    status === 'healthy'
                      ? 'var(--emerald)'
                      : status === 'running' || status === 'degraded'
                      ? 'var(--amber)'
                      : status === 'blocked'
                      ? 'var(--rose)'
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
            padding: '12px 16px',
            borderRadius: 10,
            border: '1px solid var(--emerald-border)',
            background: 'var(--emerald-soft)',
            color: 'var(--text-primary)',
            fontSize: '0.84rem',
            marginBottom: 10,
          }}
        >
          {step.verdict}
        </p>
      )}

      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{drill.note}</p>
    </div>
  );
}
