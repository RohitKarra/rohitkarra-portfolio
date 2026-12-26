'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ProjectItem } from '@/data/portfolio';

function drawProjectScreen(theme: ProjectItem['screenTheme']): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  const isPhone = theme === 'quarantine';
  canvas.width = isPhone ? 540 : 1024;
  canvas.height = isPhone ? 1024 : 640;
  const ctx = canvas.getContext('2d')!;

  // Base dark terminal/console background
  const bg = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  bg.addColorStop(0, '#0a1014');
  bg.addColorStop(1, '#111a21');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle grid lines
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.06)';
  ctx.lineWidth = 1;
  const step = 32;
  for (let x = 0; x < canvas.width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Top chrome bar
  ctx.fillStyle = '#152028';
  ctx.fillRect(0, 0, canvas.width, 44);
  const dotColors = ['#ff5f56', '#ffbd2e', '#27c93f'];
  dotColors.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 20, 22, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  const roundRect = (x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  };

  if (theme === 'multicloud') {
    ctx.fillStyle = '#8ba3b5';
    ctx.font = '500 15px monospace';
    ctx.fillText('flux-system // multicloud-gitops-resiliency-blueprint', 100, 27);

    // Header KPIs
    const kpis = [
      { label: 'FAILOVER P99', val: '607.5 ms', color: '#00e5ff' },
      { label: '30D AVAILABILITY', val: '99.999976%', color: '#27c93f' },
      { label: 'OPA POLICIES', val: '21 / 21 PASS', color: '#00e5ff' },
      { label: 'LOST WRITES', val: '0 / 20,000', color: '#27c93f' },
    ];
    kpis.forEach((k, i) => {
      const x = 36 + i * 242;
      roundRect(x, 72, 224, 92, 10, 'rgba(20, 31, 39, 0.92)', 'rgba(0, 229, 255, 0.25)');
      ctx.fillStyle = '#7e97a8';
      ctx.font = '600 13px sans-serif';
      ctx.fillText(k.label, x + 18, 102);
      ctx.fillStyle = k.color;
      ctx.font = '700 28px monospace';
      ctx.fillText(k.val, x + 18, 144);
    });

    // Topology diagram
    roundRect(36, 188, 952, 272, 12, 'rgba(13, 21, 27, 0.92)', 'rgba(255,255,255,0.1)');
    // Global L7
    roundRect(382, 208, 260, 56, 8, 'rgba(0, 229, 255, 0.14)', '#00e5ff');
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 18px sans-serif';
    ctx.fillText('Global L7 Load Balancer', 410, 242);

    // EKS
    roundRect(88, 316, 340, 114, 10, 'rgba(242, 140, 51, 0.12)', '#f28c33');
    ctx.fillStyle = '#f28c33';
    ctx.font = '700 18px monospace';
    ctx.fillText('AWS EKS · us-east-1', 112, 350);
    ctx.fillStyle = '#d3e1eb';
    ctx.font = '400 15px monospace';
    ctx.fillText('Flux CD: Reconciled (rev a84f2c)', 112, 380);
    ctx.fillText('Redis Primary · Linux + Win Nodes', 112, 408);

    // GKE
    roundRect(596, 316, 340, 114, 10, 'rgba(0, 229, 255, 0.12)', '#00e5ff');
    ctx.fillStyle = '#00e5ff';
    ctx.font = '700 18px monospace';
    ctx.fillText('GCP GKE · us-central1', 620, 350);
    ctx.fillStyle = '#d3e1eb';
    ctx.font = '400 15px monospace';
    ctx.fillText('Flux CD: Warm Standby (0 drift)', 620, 380);
    ctx.fillText('Redis Geo-Replica (~25 ms lag)', 620, 408);

    // Connectors
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(450, 264);
    ctx.lineTo(258, 316);
    ctx.moveTo(574, 264);
    ctx.lineTo(766, 316);
    ctx.stroke();

    ctx.setLineDash([7, 6]);
    ctx.strokeStyle = '#27c93f';
    ctx.beginPath();
    ctx.moveTo(428, 374);
    ctx.lineTo(596, 374);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#27c93f';
    ctx.font = '600 13px monospace';
    ctx.fillText('ASYNC 25ms', 470, 362);

    // Chaos log footer
    roundRect(36, 480, 952, 126, 10, '#090f13', 'rgba(255,255,255,0.08)');
    ctx.fillStyle = '#00e5ff';
    ctx.font = '600 15px monospace';
    ctx.fillText('$ bash scripts/failover-check.sh --trials 20 --writes 1000', 58, 514);
    ctx.fillStyle = '#9bb2c2';
    ctx.fillText('[OPA]   21/21 Rego gates passed (labels · PDB · NetPol · non-root)', 58, 544);
    ctx.fillStyle = '#27c93f';
    ctx.fillText('[CHAOS] PASS — p99=607.5ms (<1000ms) | availability=0.99999976 | lost=0', 58, 574);
  } else if (theme === 'surge') {
    ctx.fillStyle = '#8ba3b5';
    ctx.font = '500 15px monospace';
    ctx.fillText('kube-surge-gate // predictive-keda vs reactive-cpu-hpa (100k ramp)', 100, 27);

    // Chart card
    roundRect(36, 72, 620, 360, 12, 'rgba(13, 21, 27, 0.94)', 'rgba(0, 229, 255, 0.25)');
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 18px sans-serif';
    ctx.fillText('Error Rate & Latency Under 0 → 100k Ramp', 60, 108);

    // Reactive spike curve (red/amber)
    ctx.strokeStyle = '#ff5f56';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(64, 385);
    ctx.bezierCurveTo(160, 380, 200, 145, 310, 150);
    ctx.bezierCurveTo(420, 155, 450, 365, 620, 372);
    ctx.stroke();

    // Predictive KEDA flat low curve (cyan)
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(64, 388);
    ctx.bezierCurveTo(170, 384, 220, 342, 300, 355);
    ctx.bezierCurveTo(380, 368, 480, 382, 620, 384);
    ctx.stroke();

    ctx.fillStyle = '#ff5f56';
    ctx.font = '600 14px monospace';
    ctx.fillText('■ Reactive CPU HPA: 13.72% errors (1.36M failed)', 64, 142);
    ctx.fillStyle = '#00e5ff';
    ctx.fillText('■ Predictive KEDA:   0.25% errors (−98.2%)', 64, 168);

    // Right stats column
    const stats = [
      { k: 'FAILED REQUESTS', v: '−98.2%', sub: '24,996 vs 1,358,720' },
      { k: 'HTTP 504 TIMEOUTS', v: '−98.6%', sub: '10,622 vs 738,973' },
      { k: 'ERROR-FREE TIME', v: '45 sec', sub: 'vs 255s reactive CPU' },
    ];
    stats.forEach((s, i) => {
      const y = 72 + i * 124;
      roundRect(680, y, 308, 112, 10, 'rgba(20, 31, 39, 0.92)', 'rgba(0, 229, 255, 0.22)');
      ctx.fillStyle = '#7e97a8';
      ctx.font = '600 13px sans-serif';
      ctx.fillText(s.k, 700, y + 30);
      ctx.fillStyle = '#00e5ff';
      ctx.font = '700 32px monospace';
      ctx.fillText(s.v, 700, y + 68);
      ctx.fillStyle = '#a4bac9';
      ctx.font = '400 13px monospace';
      ctx.fillText(s.sub, 700, y + 94);
    });

    roundRect(36, 456, 952, 148, 10, '#090f13', 'rgba(255,255,255,0.08)');
    ctx.fillStyle = '#00e5ff';
    ctx.font = '600 15px monospace';
    ctx.fillText('$ python scripts/quality-gate.py --max-error-rate 1.0 --max-p95-ms 500', 58, 492);
    ctx.fillStyle = '#d4e2ec';
    ctx.fillText('KEDA ScaledObject: poll=5s | RabbitMQ depth > 250 | 3 → 64 replicas', 58, 526);
    ctx.fillStyle = '#27c93f';
    ctx.fillText('RELEASE GATE: PASSED (error_rate=0.25%, headroom=+6.4% replica-sec)', 58, 560);
  } else if (theme === 'cspm') {
    ctx.fillStyle = '#8ba3b5';
    ctx.font = '500 15px monospace';
    ctx.fillText('cspm-drift-sentinel // CIS v1.5 auditor + k8s webhook + self-healing', 100, 27);

    // Compliance gauges
    roundRect(36, 72, 464, 150, 12, 'rgba(20, 31, 39, 0.92)', 'rgba(242, 140, 51, 0.35)');
    ctx.fillStyle = '#f28c33';
    ctx.font = '700 16px monospace';
    ctx.fillText('AWS POSTURE · LIVE AUDIT', 60, 106);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 42px monospace';
    ctx.fillText('64.29%', 60, 162);
    ctx.fillStyle = '#9db4c4';
    ctx.font = '400 15px monospace';
    ctx.fillText('3 Critical · 5 High → Auto-PR Ready', 60, 198);

    roundRect(524, 72, 464, 150, 12, 'rgba(20, 31, 39, 0.92)', 'rgba(0, 229, 255, 0.35)');
    ctx.fillStyle = '#00e5ff';
    ctx.font = '700 16px monospace';
    ctx.fillText('GCP POSTURE · LIVE AUDIT', 548, 106);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 42px monospace';
    ctx.fillText('66.67%', 548, 162);
    ctx.fillStyle = '#9db4c4';
    ctx.font = '400 15px monospace';
    ctx.fillText('Idempotent SHA-12 Findings + Flux Sync', 548, 198);

    // Findings table
    roundRect(36, 246, 952, 358, 12, 'rgba(13, 21, 27, 0.95)', 'rgba(255,255,255,0.1)');
    ctx.fillStyle = '#7e97a8';
    ctx.font = '600 14px monospace';
    ctx.fillText('CHECK ID            SEVERITY     TARGET RESOURCE                   ACTION', 62, 286);

    const rows = [
      ['CSPM-STORAGE-04', 'CRITICAL', 's3://prod-ledger-exports', 'Terraform PR #41 (dry-run)'],
      ['CSPM-IAM-01', 'CRITICAL', 'iam::role/ci-deployer-wildcard', 'Least-privilege patch'],
      ['CSPM-STORAGE-02', 'HIGH', 'gs://analytics-raw-staging', 'Enforce CMK KMS key'],
      ['K8S-ADMISSION', 'DENIED', 'pod/debug-root:latest', 'Blocked at /validate'],
      ['CSPM-STORAGE-01', 'RESOLVED', 's3://audit-archive-v2', 'Auto-closed via GitOps'],
    ];
    rows.forEach((r, idx) => {
      const y = 334 + idx * 54;
      ctx.fillStyle = '#00e5ff';
      ctx.font = '600 15px monospace';
      ctx.fillText(r[0], 62, y);
      ctx.fillStyle =
        r[1] === 'CRITICAL' || r[1] === 'DENIED'
          ? '#ff5f56'
          : r[1] === 'HIGH'
          ? '#f28c33'
          : '#27c93f';
      ctx.fillText(r[1], 244, y);
      ctx.fillStyle = '#e0ebf2';
      ctx.fillText(r[2], 370, y);
      ctx.fillStyle = '#8fb0c4';
      ctx.fillText(r[3], 695, y);
    });
  } else if (theme === 'quarantine') {
    // Vertical smartphone layout (540 x 1024)
    ctx.fillStyle = '#8ba3b5';
    ctx.font = '600 16px monospace';
    ctx.fillText('PERIMETER QUARANTINE', 110, 28);

    roundRect(28, 76, 484, 152, 16, 'rgba(0, 229, 255, 0.12)', '#00e5ff');
    ctx.fillStyle = '#8ba3b5';
    ctx.font = '600 15px sans-serif';
    ctx.fillText('SINGLE-WORKER THROUGHPUT', 52, 114);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 44px monospace';
    ctx.fillText('2,596 / s', 52, 174);
    ctx.fillStyle = '#00e5ff';
    ctx.font = '500 16px monospace';
    ctx.fillText('Mean dual-engine scan: 0.09 ms', 52, 206);

    const stages = [
      { s: '01 · STAGED', d: 'Presigned S3 upload · KMS encrypted', c: '#00e5ff' },
      { s: '02 · SCANNING', d: 'YARA heuristics + ClamAV signatures', c: '#f28c33' },
      { s: '03 · CLEAN', d: 'HMAC-SHA256 signed promotion tags', c: '#27c93f' },
      { s: '04 · QUARANTINED', d: 'Deny-all vault + SIEM JSON alert', c: '#ff5f56' },
    ];
    stages.forEach((st, idx) => {
      const y = 258 + idx * 142;
      roundRect(28, y, 484, 118, 14, 'rgba(18, 28, 36, 0.94)', st.c);
      ctx.fillStyle = st.c;
      ctx.font = '700 20px monospace';
      ctx.fillText(st.s, 52, y + 46);
      ctx.fillStyle = '#d3e1eb';
      ctx.font = '400 17px sans-serif';
      ctx.fillText(st.d, 52, y + 84);
    });

    roundRect(28, 840, 484, 148, 14, '#090f13', 'rgba(255,255,255,0.12)');
    ctx.fillStyle = '#27c93f';
    ctx.font = '600 16px monospace';
    ctx.fillText('✓ EICAR detection: 100%', 52, 886);
    ctx.fillStyle = '#00e5ff';
    ctx.fillText('✓ Cosign keyless image signing', 52, 922);
    ctx.fillText('✓ Zero-trust downstream verify', 52, 958);
  } else {
    // Open Source CNCF contributions
    ctx.fillStyle = '#8ba3b5';
    ctx.font = '500 15px monospace';
    ctx.fillText('github.com/RohitKarra // upstream cloud-native pull requests', 100, 27);

    const prs = [
      ['argoproj/argo-rollouts', '#5340', 'Wait for terminating AnalysisRuns before Experiment complete'],
      ['crossplane/crossplane', '#8210', 'Invert restrict-namespaced-events filter predicate'],
      ['fluxcd/kustomize-controller', '#1831', 'Serialize post-build OpenAPI schema reads w/ SecureBuild'],
      ['open-telemetry/otel-contrib', '#54989', 'Fix duplicate scopes in prometheusremotewrite receiver'],
      ['open-policy-agent/gatekeeper', '#4989', 'Migrate otel aws ec2 detector to AWS SDK v2'],
      ['akuity/kargo', '#8486', 'Support matching Argo CD Application sources by name'],
      ['prometheus-community/pyrra', '#2093', 'Add --listen-addr flag across server commands'],
      ['Checkmarx/kics', '#8260', 'Recognize actions.lock + AWS provider v6 Rego fixes (3 PRs)'],
    ];

    roundRect(36, 72, 952, 534, 12, 'rgba(13, 21, 27, 0.94)', 'rgba(0, 229, 255, 0.25)');
    prs.forEach((pr, idx) => {
      const y = 118 + idx * 60;
      if (idx > 0) {
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.beginPath();
        ctx.moveTo(58, y - 34);
        ctx.lineTo(964, y - 34);
        ctx.stroke();
      }
      ctx.fillStyle = '#00e5ff';
      ctx.font = '700 16px monospace';
      ctx.fillText(pr[0], 60, y);
      ctx.fillStyle = '#27c93f';
      ctx.fillText(pr[1], 360, y);
      ctx.fillStyle = '#d9e5ee';
      ctx.font = '400 15px sans-serif';
      ctx.fillText(pr[2], 446, y);
    });
  }

  return canvas;
}

interface DevicePreview3DProps {
  device: 'laptop' | 'phone';
  screenTheme: ProjectItem['screenTheme'];
  title: string;
}

export function DevicePreview3D({ device, screenTheme, title }: DevicePreview3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 440;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.25, device === 'phone' ? 6.2 : 6.6);

    const screenCanvas = drawProjectScreen(screenTheme);
    const texture = new THREE.CanvasTexture(screenCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const root = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x222830,
      metalness: 0.78,
      roughness: 0.26,
    });
    const darkMetal = new THREE.MeshStandardMaterial({
      color: 0x111519,
      metalness: 0.6,
      roughness: 0.35,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.45,
      metalness: 0.5,
      roughness: 0.3,
    });
    const screenMat = new THREE.MeshBasicMaterial({ map: texture });

    if (device === 'laptop') {
      // Base deck
      const base = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.14, 2.75), bodyMat);
      base.position.set(0, -1.08, 0.45);
      root.add(base);

      // Keyboard recess
      const keys = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.02, 1.35), darkMetal);
      keys.position.set(0, -1.0, 0.22);
      root.add(keys);

      // Trackpad
      const pad = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.02, 0.72), darkMetal);
      pad.position.set(0, -1.0, 1.28);
      root.add(pad);

      // Lid group hinged at rear
      const lid = new THREE.Group();
      lid.position.set(0, -1.01, -0.88);
      lid.rotation.x = -0.16;

      const lidShell = new THREE.Mesh(new THREE.BoxGeometry(4.08, 2.58, 0.1), bodyMat);
      lidShell.position.set(0, 1.3, 0);
      lid.add(lidShell);

      const bezel = new THREE.Mesh(new THREE.BoxGeometry(3.92, 2.42, 0.02), darkMetal);
      bezel.position.set(0, 1.3, 0.05);
      lid.add(bezel);

      const display = new THREE.Mesh(new THREE.PlaneGeometry(3.72, 2.3), screenMat);
      display.position.set(0, 1.32, 0.065);
      lid.add(display);

      // Subtle cyan accent strip along lid edge
      const accentBar = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.025, 0.02), trimMat);
      accentBar.position.set(0, 0.08, 0.06);
      lid.add(accentBar);

      root.add(lid);
      root.rotation.set(0.14, -0.34, 0.02);
    } else {
      // Sleek 3D smartphone
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.92, 3.72, 0.18), bodyMat);
      root.add(chassis);

      const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.58, 0.02), darkMetal);
      bezel.position.set(0, 0, 0.09);
      root.add(bezel);

      const display = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 3.32), screenMat);
      display.position.set(0, -0.02, 0.106);
      root.add(display);

      const sideStrip = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.65, 0.05), trimMat);
      sideStrip.position.set(0.97, 0.6, 0);
      root.add(sideStrip);

      root.rotation.set(0.12, 0.36, -0.04);
    }

    scene.add(root);

    // Lighting
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4, 6, 7);
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight(0x00e5ff, 1.8);
    rimCyan.position.set(-5, 2, -4);
    scene.add(rimCyan);

    const rimWarm = new THREE.DirectionalLight(0xf28c33, 0.9);
    rimWarm.position.set(5, -3, -2);
    scene.add(rimWarm);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));

    // Drag to rotate with smooth inertia
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    const restY = device === 'phone' ? 0.36 : -0.32;
    const restX = 0.14;
    let targetRotY = restY;
    let targetRotX = restX;
    let currentRotY = restY;
    let currentRotX = restX;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY = Math.max(-1.35, Math.min(1.35, targetRotY + dx * 0.008));
      targetRotX = Math.max(-0.55, Math.min(0.65, targetRotX + dy * 0.006));
    };

    const onUp = () => {
      isDragging = false;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', onResize);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentRotY += (targetRotY - currentRotY) * 0.09;
      currentRotX += (targetRotX - currentRotX) * 0.09;

      root.rotation.y = currentRotY + Math.sin(t * 0.8) * 0.045;
      root.rotation.x = currentRotX + Math.cos(t * 0.6) * 0.025;
      root.position.y = Math.sin(t * 1.1) * 0.06;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      texture.dispose();
      bodyMat.dispose();
      darkMetal.dispose();
      trimMat.dispose();
      screenMat.dispose();
      renderer.dispose();
    };
  }, [device, screenTheme]);

  return (
    <div
      ref={containerRef}
      className="device-stage"
      role="img"
      aria-label={`Interactive 3D ${device} preview of ${title}`}
    />
  );
}
