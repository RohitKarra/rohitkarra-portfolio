'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Authentic Ashima Arts 3D Simplex Noise (github.com/ashima/webgl-noise)
// driving a living architectural topographic contour field.
const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_scroll;
  uniform float u_light;
  uniform float u_mode; // 0 = Contours, 1 = Flow Field

  vec4 permute(vec4 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }
  vec4 taylorInvSqrt(vec4 r) {
    return 1.79284291400159 - 0.85373472095314 * r;
  }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float fbm(vec3 p) {
    float val = 0.0;
    float amp = 0.55;
    float freq = 1.0;
    for (int i = 0; i < 4; i++) {
      val += amp * snoise(p * freq);
      freq *= 2.02;
      amp *= 0.48;
    }
    return val;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Subtle cursor gravity warp
    vec2 mouseP = (u_mouse - 0.5) * vec2(aspect, 1.0);
    float dist = length(p - mouseP);
    float influence = exp(-dist * 2.4) * 0.24;

    float t = u_time * 0.14;
    vec3 q = vec3(p * 1.35 + (p - mouseP) * influence, t + u_scroll * 0.35);

    // Domain-warped Ashima simplex field
    float n1 = fbm(q);
    float n2 = fbm(q + vec3(n1 * 0.65, -n1 * 0.45, t * 0.5));
    float elev = n2 * 0.5 + 0.5;

    // Fine architectural contour isolines
    float freq = 14.0;
    float linePhase = fract(elev * freq);
    float line = smoothstep(0.0, 0.045, linePhase) * (1.0 - smoothstep(0.955, 1.0, linePhase));
    float contour = 1.0 - line;

    // Major index contours every 4th band
    float majorPhase = fract(elev * (freq * 0.25));
    float majorLine = 1.0 - smoothstep(0.0, 0.025, majorPhase) * (1.0 - smoothstep(0.975, 1.0, majorPhase));

    // Focus vignette so upper-right artwork shines without cluttering text
    float glowMask = exp(-length(p - vec2(0.32, 0.18)) * 1.45);
    float cursorGlow = exp(-dist * 3.1);

    // Dark studio palette: Obsidian + Cobalt + Warm Alabaster contours
    vec3 darkBg = vec3(0.043, 0.047, 0.055);
    vec3 darkCobalt = vec3(0.29, 0.48, 1.0);
    vec3 darkMist = vec3(0.76, 0.80, 0.86);

    // Light gallery palette: Warm Bone Paper + Klein Blue + Ink contours
    vec3 lightBg = vec3(0.953, 0.937, 0.906);
    vec3 lightCobalt = vec3(0.12, 0.29, 0.96);
    vec3 lightInk = vec3(0.14, 0.16, 0.20);

    vec3 bg = mix(darkBg, lightBg, u_light);
    vec3 accent = mix(darkCobalt, lightCobalt, u_light);
    vec3 ink = mix(darkMist, lightInk, u_light);

    vec3 col = bg;

    if (u_mode < 0.5) {
      // Topographic Contours Mode
      float baseField = smoothstep(0.32, 0.82, elev);
      col = mix(col, mix(col, accent, 0.11), baseField * (0.55 + glowMask * 0.65));
      col = mix(col, ink, contour * (0.065 + glowMask * 0.09 + cursorGlow * 0.11));
      col = mix(col, accent, majorLine * (0.14 + glowMask * 0.22 + cursorGlow * 0.26));
    } else {
      // Liquid Atmospheric Field Mode
      float ribbon = smoothstep(0.42, 0.58, elev) - smoothstep(0.58, 0.74, elev);
      col = mix(col, accent, ribbon * (0.18 + glowMask * 0.16 + cursorGlow * 0.14));
      col = mix(col, ink, contour * 0.045);
    }

    // Subtle film dither to prevent gradient banding
    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    col += (grain - 0.5) * 0.012;

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface TopographicShaderProps {
  mode: 'contours' | 'flow' | 'still';
}

export function TopographicShader({ mode }: TopographicShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const modeRef = useRef(mode);
  themeRef.current = theme;
  modeRef.current = mode;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uScroll = gl.getUniformLocation(prog, 'u_scroll');
    const uLight = gl.getUniformLocation(prog, 'u_light');
    const uMode = gl.getUniformLocation(prog, 'u_mode');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();

    let mx = 0.65;
    let my = 0.55;
    let tmx = mx;
    let tmy = my;
    let scrollVal = 0;
    let lightVal = themeRef.current === 'light' ? 1 : 0;
    let modeVal = modeRef.current === 'flow' ? 1 : 0;

    const onMove = (e: PointerEvent) => {
      tmx = e.clientX / Math.max(window.innerWidth, 1);
      tmy = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollVal = window.scrollY / maxScroll;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let elapsed = 0;
    let last = performance.now();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!prefersReduced && modeRef.current !== 'still') {
        elapsed += dt;
      }

      mx += (tmx - mx) * 0.045;
      my += (tmy - my) * 0.045;

      const targetLight = themeRef.current === 'light' ? 1 : 0;
      lightVal += (targetLight - lightVal) * 0.08;

      const targetMode = modeRef.current === 'flow' ? 1 : 0;
      modeVal += (targetMode - modeVal) * 0.08;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uScroll, scrollVal);
      gl.uniform1f(uLight, lightVal);
      gl.uniform1f(uMode, modeVal);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvasRef} className="shader-backdrop" aria-hidden="true" />;
}
