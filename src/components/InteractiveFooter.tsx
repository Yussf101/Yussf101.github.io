"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Pause, Play } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { CANDIDATE, UI_COPY } from "@/data/portfolio";
import { WaveIcon } from "./WaveIcon";

interface Walker {
  x: number;
  speed: number;
  scale: number;
  phase: number;
  dir: 1 | -1;
  shade: string;
}

function createWalkers(count: number, scaleMin: number, scaleMax: number, shades: string[]): Walker[] {
  const list: Walker[] = [];
  for (let i = 0; i < count; i++) {
    const dir: 1 | -1 = i % 2 === 0 ? 1 : -1;
    list.push({
      x: (i / count) * 1.1 - 0.05,
      speed: (0.028 + (i % 4) * 0.008) * dir,
      scale: scaleMin + ((i * 37) % 100) / 100 * (scaleMax - scaleMin),
      phase: i * 1.3,
      dir,
      shade: shades[i % shades.length],
    });
  }
  return list;
}

function drawSilhouette(
  ctx: CanvasRenderingContext2D,
  xPx: number,
  groundY: number,
  h: number,
  stride: number,
  shade: string
) {
  const headR = h * 0.095;
  const torsoH = h * 0.36;
  const legH = h * 0.42;
  const swing = Math.sin(stride) * h * 0.1;

  ctx.save();
  ctx.fillStyle = shade;
  ctx.strokeStyle = shade;
  ctx.lineCap = "round";

  // Head
  ctx.beginPath();
  ctx.arc(xPx, groundY - legH - torsoH - headR * 1.15, headR, 0, Math.PI * 2);
  ctx.fill();

  // Torso
  ctx.lineWidth = Math.max(4, h * 0.12);
  ctx.beginPath();
  ctx.moveTo(xPx, groundY - legH - torsoH + headR * 0.2);
  ctx.lineTo(xPx, groundY - legH);
  ctx.stroke();

  // Legs
  ctx.lineWidth = Math.max(3, h * 0.065);
  ctx.beginPath();
  ctx.moveTo(xPx, groundY - legH);
  ctx.lineTo(xPx - swing, groundY);
  ctx.moveTo(xPx, groundY - legH);
  ctx.lineTo(xPx + swing, groundY);
  ctx.stroke();

  // Arms
  ctx.lineWidth = Math.max(2.5, h * 0.05);
  ctx.beginPath();
  ctx.moveTo(xPx, groundY - legH - torsoH * 0.8);
  ctx.lineTo(xPx + swing * 0.8, groundY - legH - torsoH * 0.2);
  ctx.moveTo(xPx, groundY - legH - torsoH * 0.8);
  ctx.lineTo(xPx - swing * 0.8, groundY - legH - torsoH * 0.2);
  ctx.stroke();

  ctx.restore();
}

export function InteractiveFooter() {
  const { lang } = usePortfolio();
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) setPaused(true);
  }, []);

  useEffect(() => {
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!backCanvas || !frontCanvas) return;

    const backCtx = backCanvas.getContext("2d");
    const frontCtx = frontCanvas.getContext("2d");
    if (!backCtx || !frontCtx) return;

    const backWalkers = createWalkers(7, 0.34, 0.44, ["#c9c9c6", "#d4d4d0", "#bdbdb8"]);
    const frontWalkers = createWalkers(4, 0.52, 0.64, ["#141414", "#292927"]);

    let rafId = 0;
    let last = performance.now();

    const resize = () => {
      const parent = backCanvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(parent.clientWidth * dpr));
      const h = Math.max(1, Math.floor(parent.clientHeight * dpr));
      if (backCanvas.width !== w || backCanvas.height !== h) {
        backCanvas.width = w;
        backCanvas.height = h;
        frontCanvas.width = w;
        frontCanvas.height = h;
      }
    };
    resize();

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      const w = backCanvas.width;
      const h = backCanvas.height;
      backCtx.clearRect(0, 0, w, h);
      frontCtx.clearRect(0, 0, w, h);

      const groundY = h * 0.94;

      backWalkers.forEach((wk) => {
        if (!paused) {
          wk.x += wk.speed * dt;
          wk.phase += Math.abs(wk.speed) * dt * 110;
          if (wk.x > 1.08) wk.x = -0.08;
          if (wk.x < -0.08) wk.x = 1.08;
        }
        drawSilhouette(backCtx, wk.x * w, groundY, h * wk.scale, wk.phase, wk.shade);
      });

      frontWalkers.forEach((wk) => {
        if (!paused) {
          wk.x += wk.speed * dt;
          wk.phase += Math.abs(wk.speed) * dt * 100;
          if (wk.x > 1.1) wk.x = -0.1;
          if (wk.x < -0.1) wk.x = 1.1;
        }
        drawSilhouette(frontCtx, wk.x * w, groundY + h * 0.03, h * wk.scale, wk.phase, wk.shade);
      });

      if (!paused) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener("resize", resize);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [paused]);

  return (
    <footer className="site-footer">
      {/* Top 3-Column Dark Footer Info */}
      <div className="footer-top">
        <div className="space-y-2">
          <p className="text-2xl font-bold tracking-[-0.04em] m-0">{CANDIDATE.shortName}.</p>
          <p className="text-sm" style={{ color: "#b5b5b5" }}>
            {UI_COPY.footer.role[lang]}
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs uppercase tracking-wider font-semibold" style={{ color: "#b5b5b5" }}>
            {UI_COPY.footer.exploreTitle[lang]}
          </p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a href="#projects" className="hover:underline">
              {UI_COPY.nav.primaryLinks[0].label[lang]}
            </a>
            <a href="#biography" className="hover:underline">
              {UI_COPY.nav.primaryLinks[1].label[lang]}
            </a>
            <a href="#skills" className="hover:underline">
              {UI_COPY.nav.secondaryLinks[0].label[lang]}
            </a>
            <a href="#experience" className="hover:underline">
              {UI_COPY.nav.secondaryLinks[1].label[lang]}
            </a>
            <a href="#contact" className="hover:underline">
              {UI_COPY.nav.primaryLinks[2].label[lang]}
            </a>
            <a
              href={CANDIDATE.cvFiles[lang]}
              download={CANDIDATE.cvDownloadNames[lang]}
              className="hover:underline"
            >
              CV (PDF)
            </a>
            <a href={CANDIDATE.github} target="_blank" rel="noreferrer" className="hover:underline">
              GitHub
            </a>
          </nav>
        </div>

        <div className="footer-contact-col space-y-2">
          <p className="text-xs uppercase tracking-wider font-semibold" style={{ color: "#b5b5b5" }}>
            {UI_COPY.footer.touchTitle[lang]}
          </p>
          <a
            href={`mailto:${CANDIDATE.email}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          >
            <span>{CANDIDATE.email}</span>
            <ArrowUpRight size={14} />
          </a>
          <p className="text-xs" style={{ color: "#b5b5b5" }}>
            {UI_COPY.footer.copyright}
          </p>
        </div>
      </div>

      {/* Finale Stage */}
      <div className="footer-finale">
        <div className="footer-finale-heading">
          <p>{UI_COPY.footer.finaleHeading[lang]}</p>
          <a
            href="#top"
            className="wave-target inline-flex items-center gap-2 text-xs sm:text-sm font-medium shrink-0 hover:underline"
            style={{ color: "#f8f7f4" }}
          >
            <span>{UI_COPY.footer.backToTop[lang]}</span>
            <WaveIcon size={15}>
              <ArrowUp size={15} />
            </WaveIcon>
          </a>
        </div>

        {/* Full-bleed white interactive depth scene */}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? UI_COPY.footer.sceneResumeLabel[lang] : UI_COPY.footer.scenePauseLabel[lang]}
          aria-describedby="footer-scene-desc"
          className="footer-crowd-scene"
        >
          <span className="footer-crowd-name" aria-hidden="true">
            {CANDIDATE.watermark}
          </span>

          {/* z-index 1: Background walkers */}
          <canvas
            ref={backCanvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 1 }}
          />

          {/* z-index 2: Centered crisp editorial standing figure */}
          <svg
            viewBox="0 0 180 260"
            aria-hidden="true"
            className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{ height: "min(300px, calc(100% - 24px))", width: "auto", zIndex: 2 }}
          >
            <circle cx="90" cy="46" r="22" fill="#141414" />
            <path d="M 52 146 C 52 96 68 78 90 78 C 112 78 128 96 128 146 L 120 250 L 96 250 L 92 174 L 88 174 L 84 250 L 60 250 Z" fill="#141414" />
            <rect x="76" y="102" width="28" height="22" rx="4" fill="#f7f4f0" />
            <circle cx="90" cy="113" r="4" fill="#141414" />
          </svg>

          {/* z-index 3: Foreground walkers */}
          <canvas
            ref={frontCanvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 3 }}
          />

          {/* Subtle Pause / Resume affordance pill */}
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-4 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border"
            style={{
              backgroundColor: "rgba(255,255,255,0.92)",
              color: "#141414",
              borderColor: "rgba(20,20,20,0.2)",
            }}
          >
            {paused ? <Play size={12} /> : <Pause size={12} />}
            <span>{paused ? (lang === "fr" ? "Reprendre" : "Resume") : lang === "fr" ? "Pause" : "Pause"}</span>
          </span>
        </button>

        <span id="footer-scene-desc" className="sr-only">
          {UI_COPY.footer.sceneDescription[lang]}
        </span>

        <div className="footer-scene-bottom">
          <small className="text-xs">{UI_COPY.footer.thanks[lang]}</small>
          <a href="#top" className="text-xs hover:underline" style={{ color: "#f8f7f4" }}>
            {UI_COPY.footer.backToTop[lang]} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
