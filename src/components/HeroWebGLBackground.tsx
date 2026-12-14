"use client";

import React, { useEffect, useRef } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { UI_COPY } from "@/data/portfolio";

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform vec2 u_resolution;
uniform vec2 u_texScale;
uniform float u_time;
uniform float u_isDark;
uniform vec2 u_pointer;
uniform float u_hover;
uniform vec3 u_waves[12];
uniform vec3 u_trail[8];

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float clouds(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.04;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 aspect = vec2(u_resolution.x / max(1.0, u_resolution.y), 1.0);
  vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);

  vec2 drift = vec2(u_time * 0.014, -u_time * 0.008);
  float c = clouds(uv * 3.2 * aspect + drift);

  vec2 rippleOffset = vec2(0.0);
  float rippleHighlight = 0.0;

  for (int i = 0; i < 12; i++) {
    vec3 w = u_waves[i];
    if (w.z > 0.0) {
      float age = u_time - w.z;
      if (age >= 0.0 && age < 2.2) {
        vec2 diff = (uv - w.xy) * aspect;
        float dist = length(diff);
        float ring = exp(-abs(dist - age * 0.38) * 18.0) * exp(-age * 1.4);
        rippleOffset += normalize(diff + 0.0001) * sin(dist * 40.0 - age * 12.0) * ring * 0.012;
        rippleHighlight += ring;
      }
    }
  }

  float trailGlow = 0.0;
  for (int i = 0; i < 8; i++) {
    vec3 tr = u_trail[i];
    if (tr.z > 0.0) {
      float age = u_time - tr.z;
      if (age >= 0.0 && age < 1.2) {
        float d = length((uv - tr.xy) * aspect);
        trailGlow += exp(-d * 14.0) * (1.0 - age / 1.2) * 0.45;
      }
    }
  }

  float hoverDist = length((uv - u_pointer) * aspect);
  float hoverInk = u_hover * exp(-hoverDist * 8.0);

  vec2 tiledUv = (uv + rippleOffset) * u_texScale + vec2(u_time * 0.018, 0.0);
  float glyph = texture2D(u_tex, tiledUv).a;

  float baseAlpha = mix(0.055, 0.145, c) + rippleHighlight * 0.18 + trailGlow * 0.14 + hoverInk * 0.16;
  float alpha = glyph * clamp(baseAlpha, 0.03, 0.42);

  vec3 canvasCol = u_isDark > 0.5 ? vec3(0.090, 0.090, 0.086) : vec3(0.969, 0.957, 0.941);
  vec3 inkCol = u_isDark > 0.5 ? vec3(0.961, 0.957, 0.941) : vec3(0.078, 0.078, 0.078);

  vec3 col = mix(canvasCol, inkCol, alpha);
  gl_FragColor = vec4(col, 1.0);
}
`;

function buildTextAtlasCanvas(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d");
  if (!ctx) return c;

  ctx.clearRect(0, 0, c.width, c.height);
  ctx.fillStyle = "#ffffff";
  ctx.font = '500 13px "Space Grotesk", Arial, sans-serif';
  ctx.textBaseline = "middle";

  const label = `${UI_COPY.hero.matrixText}   ·   `;
  for (let row = 0; row < 4; row++) {
    const y = 16 + row * 32;
    const offset = row % 2 === 0 ? 0 : -90;
    ctx.fillText(label + label, offset, y);
  }
  return c;
}

export function HeroWebGLBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = usePortfolio();
  const isDarkRef = useRef(theme === "dark");

  useEffect(() => {
    isDarkRef.current = theme === "dark";
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) {
      // Lightweight 2D fallback if WebGL is unavailable
      const ctx2d = canvas.getContext("2d");
      if (!ctx2d) return;
      const drawFallback = () => {
        const w = canvas.clientWidth || window.innerWidth;
        const h = canvas.clientHeight || window.innerHeight;
        canvas.width = w;
        canvas.height = h;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = isDarkRef.current ? "rgba(245,244,240,0.06)" : "rgba(20,20,20,0.05)";
        ctx2d.font = '500 13px "Space Grotesk", Arial, sans-serif';
        const step = w < 700 ? 1 : 2;
        const line = `${UI_COPY.hero.matrixText}  ·  `.repeat(4);
        for (let y = 24; y < h; y += 34) {
          ctx2d.fillText(line, step === 1 ? -20 : 0, y);
        }
      };
      drawFallback();
      window.addEventListener("resize", drawFallback);
      return () => window.removeEventListener("resize", drawFallback);
    }

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const atlas = buildTextAtlasCanvas();
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);

    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uTexScale = gl.getUniformLocation(prog, "u_texScale");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uDark = gl.getUniformLocation(prog, "u_isDark");
    const uPointer = gl.getUniformLocation(prog, "u_pointer");
    const uHover = gl.getUniformLocation(prog, "u_hover");
    const uWaves = gl.getUniformLocation(prog, "u_waves");
    const uTrail = gl.getUniformLocation(prog, "u_trail");

    const waves = new Float32Array(12 * 3);
    const trail = new Float32Array(8 * 3);
    let waveIdx = 0;
    let trailIdx = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let hover = 0;
    let startTime = performance.now();
    let rafId = 0;
    let inView = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.floor((canvas.clientWidth || window.innerWidth) * dpr));
      const h = Math.max(1, Math.floor((canvas.clientHeight || window.innerHeight) * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };
    resize();

    const nowSec = () => (performance.now() - startTime) / 1000;

    const onPointerMove = (e: PointerEvent) => {
      if (!isFinePointer) return;
      const rect = canvas.getBoundingClientRect();
      pointerX = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointerY = (e.clientY - rect.top) / Math.max(1, rect.height);
      hover = 1;
      const t = nowSec();
      trail[trailIdx * 3] = pointerX;
      trail[trailIdx * 3 + 1] = pointerY;
      trail[trailIdx * 3 + 2] = t;
      trailIdx = (trailIdx + 1) % 8;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!isFinePointer) return;
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / Math.max(1, rect.width);
      const y = (e.clientY - rect.top) / Math.max(1, rect.height);
      waves[waveIdx * 3] = x;
      waves[waveIdx * 3 + 1] = y;
      waves[waveIdx * 3 + 2] = nowSec();
      waveIdx = (waveIdx + 1) % 12;
    };

    const render = () => {
      if (!inView) return;
      const t = reducedMotion ? 0 : nowSec();
      const cssW = canvas.clientWidth || window.innerWidth;
      const cssH = canvas.clientHeight || window.innerHeight;
      const cols = cssW < 700 ? 1.15 : cssW / 440;
      const rows = cssH / 128;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uTexScale, cols, rows);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uDark, isDarkRef.current ? 1 : 0);
      gl.uniform2f(uPointer, pointerX, pointerY);
      gl.uniform1f(uHover, hover);
      gl.uniform3fv(uWaves, waves);
      gl.uniform3fv(uTrail, trail);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      hover *= 0.96;

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && !reducedMotion) {
          window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    render();

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
