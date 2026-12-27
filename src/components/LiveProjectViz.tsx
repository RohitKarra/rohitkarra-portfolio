'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, RefreshCw, ShieldAlert, Zap } from 'lucide-react';
import type { ProjectItem } from '@/data/portfolio';
import { useTheme } from './ThemeProvider';

interface LiveProjectVizProps {
  kind: ProjectItem['blueprintKind'];
}

export function LiveProjectViz({ kind }: LiveProjectVizProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  // Interactive per-visualization simulation toggle
  const [altState, setAltState] = useState(false);
  const altRef = useRef(altState);
  altRef.current = altState;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let t = 0;

    const render = () => {
      if (!prefersReduced) {
        raf = requestAnimationFrame(render);
        t += 0.016;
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
      const ink = isDark ? '#f2efe9' : '#111215';
      const muted = isDark ? 'rgba(242,239,233,0.42)' : 'rgba(17,18,21,0.42)';
      const lineSubtle = isDark ? 'rgba(242,239,233,0.12)' : 'rgba(17,18,21,0.12)';
      const cobalt = isDark ? '#5b86ff' : '#1f4bff';
      const green = isDark ? '#22c55e' : '#15803d';
      const red = isDark ? '#f43f5e' : '#e11d48';
      const active = altRef.current;

      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle architectural coordinate ticks
      ctx.strokeStyle = lineSubtle;
      ctx.lineWidth = 1;
      for (let x = 36; x < w; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      if (kind === 'multicloud') {
        const glb = { x: w * 0.5, y: h * 0.2 };
        const eks = { x: w * 0.24, y: h * 0.68 };
        const gke = { x: w * 0.76, y: h * 0.68 };

        // Traffic streams
        const drawCurve = (
          a: { x: number; y: number },
          b: { x: number; y: number },
          color: string,
          flowing: boolean,
          speed = 0.55
        ) => {
          const cx = (a.x + b.x) / 2;
          const cy = Math.min(a.y, b.y) + Math.abs(a.y - b.y) * 0.15;
          ctx.strokeStyle = flowing ? color : lineSubtle;
          ctx.lineWidth = flowing ? 2 : 1.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(cx, cy, b.x, b.y);
          ctx.stroke();

          if (flowing) {
            for (let i = 0; i < 4; i++) {
              const u = (t * speed + i * 0.25) % 1;
              const px = (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * cx + u * u * b.x;
              const py = (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * cy + u * u * b.y;
              ctx.fillStyle = color;
              ctx.beginPath();
              ctx.arc(px, py, 3.6, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        };

        drawCurve(glb, eks, cobalt, !active, 0.55);
        drawCurve(glb, gke, green, active, 0.72);

        // Redis geo-replication dashed link
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = active ? green : cobalt;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(eks.x + 56, eks.y);
        ctx.lineTo(gke.x - 56, gke.y);
        ctx.stroke();
        ctx.setLineDash([]);

        if (!active) {
          const u = (t * 0.45) % 1;
          const rx = eks.x + 56 + (gke.x - eks.x - 112) * u;
          ctx.fillStyle = green;
          ctx.beginPath();
          ctx.arc(rx, eks.y, 3, 0, Math.PI * 2);
          ctx.fill();
        }

        const drawNode = (
          pt: { x: number; y: number },
          title: string,
          sub: string,
          stroke: string
        ) => {
          const bw = 136;
          const bh = 50;
          ctx.beginPath();
          ctx.roundRect(pt.x - bw / 2, pt.y - bh / 2, bw, bh, 10);
          ctx.fillStyle = isDark ? 'rgba(14,16,21,0.92)' : 'rgba(255,253,249,0.94)';
          ctx.fill();
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = ink;
          ctx.font = '600 11px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(title, pt.x, pt.y - 4);
          ctx.fillStyle = muted;
          ctx.font = '400 10px ui-monospace, monospace';
          ctx.fillText(sub, pt.x, pt.y + 13);
        };

        drawNode(glb, 'GLOBAL L7 LB', active ? '100% → GCP GKE' : '100% → AWS EKS', cobalt);
        drawNode(
          eks,
          'AWS EKS',
          active ? 'FAULTED · FENCED' : 'PRIMARY · HEALTHY',
          active ? red : cobalt
        );
        drawNode(
          gke,
          'GCP GKE',
          active ? 'PROMOTED · 607.5ms' : 'STANDBY · ~25ms',
          active ? green : lineSubtle
        );
      } else if (kind === 'surge') {
        const padX = 28;
        const padY = 28;
        const plotW = w - padX * 2;
        const plotH = h - padY * 2;

        // Baseline axis
        ctx.strokeStyle = lineSubtle;
        ctx.beginPath();
        ctx.moveTo(padX, h - padY);
        ctx.lineTo(w - padX, h - padY);
        ctx.stroke();

        // Reactive CPU curve (red)
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const u = i / 80;
          const x = padX + u * plotW;
          const bump = Math.exp(-Math.pow((u - 0.42) / 0.16, 2)) * 0.78;
          const ripple = Math.sin(u * 26 - t * 3.2) * 0.025;
          const y = h - padY - Math.max(0.03, bump + ripple) * plotH;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = active ? red : 'rgba(244,63,94,0.28)';
        ctx.lineWidth = active ? 2.8 : 1.4;
        ctx.stroke();

        // Predictive KEDA curve (cobalt)
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const u = i / 80;
          const x = padX + u * plotW;
          const bump = Math.exp(-Math.pow((u - 0.34) / 0.14, 2)) * 0.14;
          const ripple = Math.sin(u * 22 - t * 2.6) * 0.014;
          const y = h - padY - Math.max(0.03, bump + ripple) * plotH;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = !active ? cobalt : 'rgba(91,134,255,0.32)';
        ctx.lineWidth = !active ? 2.8 : 1.4;
        ctx.stroke();

        // Live scanning cursor
        const scanU = (t * 0.22) % 1;
        const sx = padX + scanU * plotW;
        ctx.strokeStyle = lineSubtle;
        ctx.beginPath();
        ctx.moveTo(sx, padY);
        ctx.lineTo(sx, h - padY);
        ctx.stroke();

        ctx.fillStyle = active ? red : cobalt;
        ctx.font = '600 11px ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.fillText(
          active
            ? 'REACTIVE CPU HPA · 13.72% ERRORS · 738,973 HTTP 504s'
            : 'PREDICTIVE KEDA · 0.25% ERRORS · −98.6% HTTP 504s',
          padX,
          padY + 6
        );
      } else if (kind === 'cspm') {
        const cx = w * 0.5;
        const cy = h * 0.52;
        const maxR = Math.min(w, h) * 0.38;

        // Radar rings
        [0.36, 0.68, 1].forEach((s) => {
          ctx.beginPath();
          ctx.arc(cx, cy, maxR * s, 0, Math.PI * 2);
          ctx.strokeStyle = lineSubtle;
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        // Rotating sweep beam
        const angle = t * 1.1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, maxR, angle - 0.45, angle);
        ctx.closePath();
        ctx.fillStyle = active ? 'rgba(244,63,94,0.14)' : 'rgba(91,134,255,0.16)';
        ctx.fill();

        // Resource nodes around orbit
        const nodes = [
          { a: 0.4, r: 0.72, label: 'S3-ACL', drifted: active },
          { a: 1.7, r: 0.85, label: 'IAM-*', drifted: false },
          { a: 2.9, r: 0.62, label: 'GCS-KMS', drifted: false },
          { a: 4.3, r: 0.88, label: 'K8S-HOOK', drifted: false },
          { a: 5.4, r: 0.55, label: 'FLUX-PR', drifted: false },
        ];
        nodes.forEach((n) => {
          const nx = cx + Math.cos(n.a) * maxR * n.r;
          const ny = cy + Math.sin(n.a) * maxR * n.r;
          ctx.fillStyle = n.drifted ? red : green;
          ctx.beginPath();
          ctx.arc(nx, ny, n.drifted ? 6 : 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = ink;
          ctx.font = '500 10px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(n.label, nx, ny - 10);
        });

        ctx.fillStyle = active ? red : green;
        ctx.font = '600 11px ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.fillText(
          active ? 'DRIFT DETECTED → DRAFT TERRAFORM PR QUEUED' : 'POSTURE RECONCILED · CIS v1.5 + K8S WEBHOOK',
          20,
          24
        );
      } else if (kind === 'quarantine') {
        const yMid = h * 0.52;
        const xStage = w * 0.16;
        const xScan = w * 0.5;
        const xClean = w * 0.84;
        const yClean = h * 0.28;
        const yQuar = h * 0.76;

        // Pipelines
        ctx.strokeStyle = lineSubtle;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(xStage, yMid);
        ctx.lineTo(xScan, yMid);
        ctx.lineTo(xClean, yClean);
        ctx.moveTo(xScan, yMid);
        ctx.lineTo(xClean, yQuar);
        ctx.stroke();

        // Moving payload packets
        for (let i = 0; i < 5; i++) {
          const u = (t * 0.42 + i * 0.2) % 1;
          const malicious = active && i % 2 === 0;
          let px = xStage;
          let py = yMid;
          if (u < 0.5) {
            const k = u * 2;
            px = xStage + (xScan - xStage) * k;
          } else {
            const k = (u - 0.5) * 2;
            px = xScan + (xClean - xScan) * k;
            py = yMid + ((malicious ? yQuar : yClean) - yMid) * k;
          }
          ctx.fillStyle = malicious ? red : u > 0.5 ? green : cobalt;
          ctx.beginPath();
          ctx.arc(px, py, malicious ? 5.2 : 4, 0, Math.PI * 2);
          ctx.fill();
        }

        const pill = (x: number, y: number, label: string, color: string) => {
          const bw = 112;
          const bh = 34;
          ctx.beginPath();
          ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, 8);
          ctx.fillStyle = isDark ? '#111318' : '#faf7f2';
          ctx.fill();
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.fillStyle = ink;
          ctx.font = '600 10.5px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(label, x, y + 4);
        };

        pill(xStage, yMid, 'STAGING S3', cobalt);
        pill(xScan, yMid, 'YARA+CLAMAV', active ? red : cobalt);
        pill(xClean, yClean, 'HMAC CLEAN', green);
        pill(xClean, yQuar, 'QUARANTINE', active ? red : lineSubtle);
      } else {
        // Open Source CNCF Constellation
        const repos = [
          'argo-rollouts',
          'crossplane',
          'fluxcd',
          'otel-contrib',
          'gatekeeper',
          'kargo',
          'pyrra',
          'kics',
        ];
        const cx = w * 0.5;
        const cy = h * 0.52;
        const rx = w * 0.34;
        const ry = h * 0.33;

        const pts = repos.map((name, i) => {
          const a = (i / repos.length) * Math.PI * 2 + t * (active ? 0.38 : 0.14);
          return { name, x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
        });

        // Hub connections
        pts.forEach((p, i) => {
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(91,134,255,0.38)' : lineSubtle;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        });

        // Center hub
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.fillStyle = cobalt;
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 10px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('10 PRs', cx, cy + 3);

        pts.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = ink;
          ctx.fill();
          ctx.fillStyle = ink;
          ctx.font = '500 10.5px ui-monospace, monospace';
          ctx.fillText(p.name, p.x, p.y - 10);
        });
      }

      ctx.restore();
    };

    render();
    return () => cancelAnimationFrame(raf);
  }, [kind, theme]);

  const meta = {
    multicloud: {
      title: altState ? 'SIMULATION · GCP GKE ACTIVE' : 'LIVE TOPOLOGY · AWS EKS ACTIVE',
      btn: altState ? 'Restore AWS EKS' : 'Simulate Failover',
      icon: altState ? <RefreshCw size={12} /> : <Zap size={12} />,
    },
    surge: {
      title: altState ? 'OSCILLOSCOPE · REACTIVE CPU HPA' : 'OSCILLOSCOPE · PREDICTIVE KEDA',
      btn: altState ? 'Switch to KEDA' : 'Compare Reactive CPU',
      icon: <Play size={12} />,
    },
    cspm: {
      title: altState ? 'POSTURE RADAR · DRIFT ALERT' : 'POSTURE RADAR · RECONCILED',
      btn: altState ? 'Merge Fix PR' : 'Inject S3 Drift',
      icon: <ShieldAlert size={12} />,
    },
    quarantine: {
      title: altState ? 'INGRESS PIPELINE · EICAR FLAGGED' : 'INGRESS PIPELINE · 2,596 FILES/S',
      btn: altState ? 'Clear Threat' : 'Inject EICAR',
      icon: <ShieldAlert size={12} />,
    },
    opensource: {
      title: 'UPSTREAM GRAPH · 8 CNCF & SEC REPOS',
      btn: altState ? 'Slow Orbit' : 'Boost Orbit',
      icon: <RefreshCw size={12} />,
    },
  }[kind];

  return (
    <div className="viz-frame">
      <div className="viz-header font-mono">
        <span>{meta.title}</span>
        <button
          type="button"
          className="viz-action-btn"
          onClick={() => setAltState((v) => !v)}
        >
          {meta.icon}
          <span>{meta.btn}</span>
        </button>
      </div>
      <div className="viz-canvas-box">
        <canvas
          ref={canvasRef}
          style={{ width: '100%', height: '100%', display: 'block' }}
          aria-label={meta.title}
        />
      </div>
    </div>
  );
}
