'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useTheme } from './ThemeProvider';

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [live, setLive] = useState(false);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    // Organic displaced icosahedron wireframe + subtle glowing nodes
    const geo = new THREE.IcosahedronGeometry(2.35, 24);
    const basePositions = new Float32Array(geo.attributes.position.array);

    const mat = new THREE.MeshStandardMaterial({
      color: themeRef.current === 'dark' ? 0x162229 : 0xd8eef2,
      emissive: 0x00a8ba,
      emissiveIntensity: themeRef.current === 'dark' ? 0.16 : 0.08,
      roughness: 0.42,
      metalness: 0.55,
      wireframe: false,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: themeRef.current === 'dark' ? 0.11 : 0.16,
    });

    const sphere = new THREE.Mesh(geo, mat);
    const wire = new THREE.Mesh(geo, wireMat);
    wire.scale.setScalar(1.004);

    const group = new THREE.Group();
    group.add(sphere);
    group.add(wire);
    group.position.set(1.65, 0.25, -0.8);
    scene.add(group);

    const dirLight1 = new THREE.DirectionalLight(0x00e5ff, 2.2);
    dirLight1.position.set(5, 4, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xf28c33, 1.3);
    dirLight2.position.set(-5, -3, 2);
    scene.add(dirLight2);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);

    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    setLive(true);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointerX += (targetX - pointerX) * 0.04;
      pointerY += (targetY - pointerY) * 0.04;

      const scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight * 2.5, 1), 1.4);

      if (!prefersReduced) {
        const pos = geo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          const ix = i * 3;
          const bx = basePositions[ix];
          const by = basePositions[ix + 1];
          const bz = basePositions[ix + 2];

          const wave =
            Math.sin(bx * 1.6 + t * 0.55) * 0.14 +
            Math.cos(by * 1.8 - t * 0.45) * 0.14 +
            Math.sin(bz * 1.4 + t * 0.35) * 0.1;

          const scale = 1 + wave * 0.28;
          pos.setXYZ(i, bx * scale, by * scale, bz * scale);
        }
        pos.needsUpdate = true;
        geo.computeVertexNormals();
      }

      const isDark = themeRef.current === 'dark';
      mat.color.setHex(isDark ? 0x162229 : 0xd8eef2);
      mat.emissiveIntensity = isDark ? 0.18 : 0.06;
      wireMat.opacity = isDark ? 0.1 : 0.14;

      group.rotation.y = t * 0.09 + pointerX * 0.35;
      group.rotation.x = t * 0.05 + pointerY * 0.25;
      group.position.x = 1.65 - scrollRatio * 0.7;
      group.position.y = 0.25 - scrollRatio * 0.55;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      wireMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="ambient-wrap" aria-hidden="true">
      <canvas ref={canvasRef} className="ambient-canvas" data-live={live ? 'true' : 'false'} />
      <div className="ambient-grain" />
    </div>
  );
}
