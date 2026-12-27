'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Ashima Arts 3D Simplex Noise (github.com/ashima/webgl-noise)
// Gradient-normalized hairline topographic contours over deep smoked graphite.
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
    float amp = 0.56;
    float freq = 1.0;
    for (int i = 0; i < 3; i++) {
      val += amp * snoise(p * freq);
      freq *= 2.0;
      amp *= 0.46;
    }
    return val;
  }

  float elevation(vec2 p, float t, float scroll) {
    vec3 q = vec3(p * 1.18, t + scroll * 0.28);
    float warp = fbm(q);
    return fbm(q + vec3(warp * 0.48, -warp * 0.36, t * 0.35)) * 0.5 + 0.5;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Subtle pointer ripple
    vec2 mouseP = (u_mouse - 0.5) * vec2(aspect, 1.0);
    float dist = length(p - mouseP);
    float influence = exp(-dist * 2.5) * 0.16;
    vec2 wp = p + (p - mouseP) * influence;

    float t = u_time * 0.11;
    float elev = elevation(wp, t, u_scroll);

    // Finite-difference gradient so contour lines stay crisp & uniform width (zero fuzzy blobs)
    float eps = 0.004;
    float gx = (elevation(wp + vec2(eps, 0.0), t, u_scroll) - elev) / eps;
    float gy = (elevation(wp + vec2(0.0, eps), t, u_scroll) - elev) / eps;
    float grad = max(length(vec2(gx, gy)), 0.15);

    float bands = 11.0;
    float dMinor = abs(fract(elev * bands) - 0.5) / (grad * bands);
    float minorLine = 1.0 - smoothstep(0.0007, 0.0024, dMinor);

    float majorBands = 2.75;
    float dMajor = abs(fract(elev * majorBands) - 0.5) / (grad * majorBands);
    float majorLine = 1.0 - smoothstep(0.001, 0.0032, dMajor);

    float cursorGlow = exp(-dist * 2.8);
    float topRightGlow = exp(-length(p - vec2(0.42, 0.24)) * 1.45);
    float bottomLeftGlow = exp(-length(p - vec2(-0.55, -0.32)) * 1.6);

    // Refined Dark Palette: Velvety Smoked Graphite + Platinum Lines + Soft Glacial Teal
    vec3 darkBase = vec3(0.072, 0.076, 0.086);      // #121316 deep graphite
    vec3 darkWarm = vec3(0.105, 0.112, 0.128);      // soft elevated slate sheen
    vec3 darkAccent = vec3(0.22, 0.78, 0.72);       // refined glacial teal (#38c7b8)
    vec3 darkSilver = vec3(0.74, 0.78, 0.82);       // crisp platinum contour ink

    // Refined Light Palette: Warm Studio Stone Paper + Slate Ink + Deep Teal
    vec3 lightBase = vec3(0.955, 0.948, 0.934);
    vec3 lightWarm = vec3(0.918, 0.912, 0.896);
    vec3 lightAccent = vec3(0.06, 0.52, 0.48);
    vec3 lightSilver = vec3(0.22, 0.25, 0.29);

    vec3 bg = mix(darkBase, lightBase, u_light);
    vec3 sheen = mix(darkWarm, lightWarm, u_light);
    vec3 accent = mix(darkAccent, lightAccent, u_light);
    vec3 ink = mix(darkSilver, lightSilver, u_light);

    // Soft atmospheric backdrop depth
    vec3 col = mix(bg, sheen, topRightGlow * 0.65 + bottomLeftGlow * 0.35);
    col = mix(col, accent, topRightGlow * (0.045 - u_light * 0.015) + cursorGlow * 0.04);

    if (u_mode < 0.5) {
      // Hairline Topographic Contours
      col = mix(col, ink, minorLine * (0.085 + cursorGlow * 0.09));
      col = mix(col, accent, majorLine * (0.16 + topRightGlow * 0.12 + cursorGlow * 0.18));
    } else {
      // Calm Silk Flow Field
      float band = smoothstep(0.46, 0.54, elev) - smoothstep(0.54, 0.64, elev);
      col = mix(col, accent, band * (0.12 + cursorGlow * 0.1));
      col = mix(col, ink, minorLine * 0.045);
    }

    // Subtle film dither
    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    col += (grain - 0.5) * 0.01;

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

    let mx = 0.68;
    let my = 0.58;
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
