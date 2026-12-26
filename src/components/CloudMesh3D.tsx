'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from './ThemeProvider';

const MESH_NODES = [
  { name: 'AWS EKS · us-east-1', lat: 38, lon: -77, color: 0xf59e0b },
  { name: 'GCP GKE · us-central1', lat: 41, lon: -95, color: 0x10b981 },
  { name: 'EU Edge · eu-west-1', lat: 53, lon: -6, color: 0xf59e0b },
  { name: 'APAC · ap-south-1', lat: 19, lon: 73, color: 0x10b981 },
  { name: 'KEDA Surge Gate', lat: 35, lon: 139, color: 0xf59e0b },
  { name: 'CSPM Sentinel', lat: -23, lon: -46, color: 0x10b981 },
];

const ARC_PAIRS: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 5],
  [2, 3],
  [3, 4],
  [1, 4],
  [0, 3],
];

function latLonToVec3(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export function CloudMesh3D() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = wrapRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 360;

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
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 5.1);

    const globeGroup = new THREE.Group();
    const radius = 1.72;

    // Inner subtle sphere
    const coreMat = new THREE.MeshBasicMaterial({
      color: themeRef.current === 'dark' ? 0x0d131c : 0xe9e6de,
      transparent: true,
      opacity: 0.78,
    });
    const core = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.985, 32, 32), coreMat);
    globeGroup.add(core);

    // Latitude / longitude architectural wireframe
    const wireMat = new THREE.MeshBasicMaterial({
      color: themeRef.current === 'dark' ? 0x334155 : 0x94a3b8,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const wire = new THREE.Mesh(new THREE.SphereGeometry(radius, 22, 16), wireMat);
    globeGroup.add(wire);

    // Orbital ring
    const ringGeo = new THREE.RingGeometry(radius * 1.24, radius * 1.255, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.28,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.35;
    ring.rotation.y = 0.25;
    globeGroup.add(ring);

    // Region nodes
    const nodePositions = MESH_NODES.map((n) => latLonToVec3(n.lat, n.lon, radius * 1.015));
    nodePositions.forEach((pos, i) => {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.068, 16, 16),
        new THREE.MeshBasicMaterial({ color: MESH_NODES[i].color })
      );
      dot.position.copy(pos);
      globeGroup.add(dot);

      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.095, 0.125, 24),
        new THREE.MeshBasicMaterial({
          color: MESH_NODES[i].color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.5,
        })
      );
      halo.position.copy(pos);
      halo.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(halo);
    });

    // Cross-cloud replication & routing arcs + animated packets
    const curves: THREE.QuadraticBezierCurve3[] = [];
    const packets: { mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; speed: number; offset: number }[] = [];

    ARC_PAIRS.forEach(([a, b], idx) => {
      const p1 = nodePositions[a];
      const p2 = nodePositions[b];
      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      const lift = 1.24 + (idx % 3) * 0.08;
      mid.normalize().multiplyScalar(radius * lift);

      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      curves.push(curve);

      const pts = curve.getPoints(36);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: idx % 2 === 0 ? 0xf59e0b : 0x10b981,
        transparent: true,
        opacity: 0.52,
      });
      globeGroup.add(new THREE.Line(lineGeo, lineMat));

      const packet = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 10, 10),
        new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? 0xfbbf24 : 0x34d399 })
      );
      globeGroup.add(packet);
      packets.push({ mesh: packet, curve, speed: 0.24 + (idx % 3) * 0.07, offset: idx * 0.19 });
    });

    globeGroup.rotation.y = 1.85;
    globeGroup.rotation.x = 0.22;
    scene.add(globeGroup);

    // Drag to orbit
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let velY = 0;
    let targetX = 0.22;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      globeGroup.rotation.y += dx * 0.007;
      targetX = Math.max(-0.7, Math.min(0.85, targetX + dy * 0.005));
      velY = dx * 0.0009;
    };

    const onUp = () => {
      dragging = false;
    };

    const onResize = () => {
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 360;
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

      const isDark = themeRef.current === 'dark';
      coreMat.color.setHex(isDark ? 0x0d131c : 0xebe8df);
      wireMat.color.setHex(isDark ? 0x334155 : 0x94a3b8);

      if (!dragging) {
        globeGroup.rotation.y += 0.0028 + velY;
        velY *= 0.94;
      }
      globeGroup.rotation.x += (targetX - globeGroup.rotation.x) * 0.08;

      packets.forEach((p) => {
        const u = (t * p.speed + p.offset) % 1;
        p.mesh.position.copy(p.curve.getPoint(u));
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="mesh-panel">
      <div className="mesh-header font-mono">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span className="status-dot" />
          GLOBAL CONTROL PLANE · MESH TOPOLOGY
        </span>
        <span style={{ color: 'var(--text-muted)' }}>DRAG TO ORBIT</span>
      </div>

      <div
        ref={wrapRef}
        className="mesh-canvas-wrap"
        role="img"
        aria-label="Interactive 3D multi-cloud network topology connecting AWS EKS, GCP GKE, KEDA, and CSPM nodes"
      />

      <div className="mesh-footer font-mono">
        <div className="mesh-stat">
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>EKS ↔ GKE REPL</div>
          <div style={{ fontSize: '0.92rem', color: 'var(--emerald)', fontWeight: 600 }}>~25 ms</div>
        </div>
        <div className="mesh-stat">
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>POLICY GATES</div>
          <div style={{ fontSize: '0.92rem', color: 'var(--amber)', fontWeight: 600 }}>21 / 21 PASS</div>
        </div>
        <div className="mesh-stat">
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>UPSTREAM OSS</div>
          <div style={{ fontSize: '0.92rem', color: 'var(--text-primary)', fontWeight: 600 }}>8 CNCF REPOS</div>
        </div>
      </div>
    </div>
  );
}
