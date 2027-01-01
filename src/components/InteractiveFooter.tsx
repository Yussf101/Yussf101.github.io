"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { CANDIDATE, UI_COPY } from "@/data/portfolio";
import { withBasePath } from "@/lib/basePath";
import { createGitOpsFooterRenderer } from "@/lib/footerScenes";
import { WaveIcon } from "./WaveIcon";

export function InteractiveFooter() {
  const { lang } = usePortfolio();
  const stageRef = useRef<HTMLButtonElement | null>(null);
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const elapsedRef = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) setPaused(true);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!stage || !backCanvas || !frontCanvas) return;

    const backCtx = backCanvas.getContext("2d");
    const frontCtx = frontCanvas.getContext("2d");
    if (!backCtx || !frontCtx) return;

    const renderer = createGitOpsFooterRenderer();
    let rafId = 0;
    let last = performance.now();
    let inView = true;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cssW = Math.max(1, stage.clientWidth);
    let cssH = Math.max(1, stage.clientHeight);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssW = Math.max(1, stage.clientWidth);
      cssH = Math.max(1, stage.clientHeight);
      const pw = Math.floor(cssW * dpr);
      const ph = Math.floor(cssH * dpr);
      if (backCanvas.width !== pw || backCanvas.height !== ph) {
        backCanvas.width = pw;
        backCanvas.height = ph;
        frontCanvas.width = pw;
        frontCanvas.height = ph;
      }
    };
    resize();

    const drawFrame = () => {
      backCtx.setTransform(1, 0, 0, 1, 0, 0);
      backCtx.clearRect(0, 0, backCanvas.width, backCanvas.height);
      frontCtx.setTransform(1, 0, 0, 1, 0, 0);
      frontCtx.clearRect(0, 0, frontCanvas.width, frontCanvas.height);

      backCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderer.draw(backCtx, frontCtx, cssW, cssH, elapsedRef.current);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!paused && inView && document.visibilityState === "visible") {
        elapsedRef.current += dt;
      }
      drawFrame();
      if (!paused && inView && document.visibilityState === "visible") {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const syncLoop = () => {
      drawFrame();
      const shouldRun = !paused && inView && document.visibilityState === "visible";
      if (shouldRun && rafId === 0) {
        last = performance.now();
        rafId = window.requestAnimationFrame(tick);
      } else if (!shouldRun && rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
              syncLoop();
            },
            { threshold: 0.01 }
          )
        : null;
    observer?.observe(stage);

    const onResize = () => {
      resize();
      drawFrame();
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", syncLoop);
    syncLoop();

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", syncLoop);
    };
  }, [paused]);

  return (
    <footer className="site-footer">
      {/* Top 3-Column Dark Footer Info */}
      <div className="footer-top">
        <div>
          <p className="text-[34px] sm:text-[38px] leading-none font-bold tracking-[-0.04em] m-0">
            {CANDIDATE.shortName}.
          </p>
          <p className="mt-4 text-[14.5px] leading-[1.55] max-w-[26ch] m-0" style={{ color: "#a8a8a8" }}>
            {UI_COPY.footer.role[lang]}
          </p>
        </div>

        <div>
          <p className="text-[14px] font-medium m-0" style={{ color: "#a8a8a8" }}>
            {UI_COPY.footer.exploreTitle[lang]}
          </p>
          <nav className="mt-6 flex flex-wrap gap-x-7 gap-y-4 text-[15px] font-medium max-w-[360px]">
            <a href="#biography" className="transition hover:opacity-70">
              {UI_COPY.nav.primaryLinks[1].label[lang]}
            </a>
            <a href="#skills" className="transition hover:opacity-70">
              {UI_COPY.nav.secondaryLinks[0].label[lang]}
            </a>
            <a href="#projects" className="transition hover:opacity-70">
              {UI_COPY.nav.primaryLinks[0].label[lang]}
            </a>
            <a href="#experience" className="transition hover:opacity-70">
              {UI_COPY.nav.secondaryLinks[1].label[lang]}
            </a>
            <a
              href={withBasePath(CANDIDATE.cvFiles[lang])}
              download={CANDIDATE.cvDownloadNames[lang]}
              className="transition hover:opacity-70"
            >
              CV (PDF)
            </a>
            <a href={CANDIDATE.github} target="_blank" rel="noreferrer" className="transition hover:opacity-70">
              GitHub
            </a>
            <a href="#contact" className="transition hover:opacity-70">
              {UI_COPY.nav.primaryLinks[2].label[lang]}
            </a>
          </nav>
        </div>

        <div className="footer-contact-col">
          <p className="text-[14px] font-medium m-0" style={{ color: "#a8a8a8" }}>
            {UI_COPY.footer.touchTitle[lang]}
          </p>
          <a
            href={`mailto:${CANDIDATE.email}`}
            className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium transition hover:opacity-70"
          >
            <span>{CANDIDATE.email}</span>
            <ArrowUpRight size={17} />
          </a>
          <p className="mt-7 text-[12.5px] m-0" style={{ color: "#9a9a9a" }}>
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
            className="wave-target inline-flex items-center gap-2 text-base font-medium shrink-0 transition hover:opacity-75"
            style={{ color: "#f8f7f4" }}
          >
            <span>{UI_COPY.footer.backToTop[lang]}</span>
            <WaveIcon size={16}>
              <ArrowUp size={16} />
            </WaveIcon>
          </a>
        </div>

        {/* Clean full-bleed white interactive depth scene (clickable to pause/resume, no Pause pill) */}
        <button
          ref={stageRef}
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

          <canvas
            ref={backCanvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 1 }}
          />

          <canvas
            ref={frontCanvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 3 }}
          />

          <span
            aria-hidden="true"
            className={`footer-scene-hint${paused ? " is-paused" : ""}`}
          >
            {paused
              ? lang === "fr"
                ? "En pause · Cliquer pour reprendre"
                : "Paused · Click to resume"
              : lang === "fr"
                ? "Cliquer pour mettre en pause"
                : "Click to pause"}
          </span>
        </button>

        <span id="footer-scene-desc" className="sr-only">
          {UI_COPY.footer.sceneDescription[lang]}
        </span>

        {/* Clean single-line bottom strip */}
        <div className="footer-scene-bottom">
          <div className="footer-scene-bottom-inner">
            <small className="text-sm">{UI_COPY.footer.thanks[lang]}</small>
          </div>
        </div>
      </div>
    </footer>
  );
}
