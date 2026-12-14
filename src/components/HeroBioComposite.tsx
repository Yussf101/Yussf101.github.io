"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { CANDIDATE, UI_COPY } from "@/data/portfolio";
import { clamp, computePortraitFrame, damp } from "@/lib/motionMath";
import { BrandText } from "./BrandText";
import { HeroWebGLBackground } from "./HeroWebGLBackground";
import { ScrambleTitle } from "./ScrambleTitle";
import { WaveIcon } from "./WaveIcon";

interface HeroBioCompositeProps {
  scrambleTrigger: number;
}

export function HeroBioComposite({ scrambleTrigger }: HeroBioCompositeProps) {
  const { lang } = usePortfolio();
  const heroPortraitRef = useRef<HTMLAnchorElement | null>(null);
  const bioPortraitRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const caretRef = useRef<HTMLSpanElement | null>(null);

  const [motionActive, setMotionActive] = useState(false);

  // Blinking terminal caret gated by IntersectionObserver + visibilitychange + reduced motion
  useEffect(() => {
    const caret = caretRef.current;
    if (!caret) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      caret.dataset.running = "false";
      return;
    }

    let inViewport = true;
    const syncCaret = () => {
      caret.dataset.running = inViewport && !document.hidden ? "true" : "false";
    };

    const obs = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? false;
        syncCaret();
      },
      { threshold: 0.1 }
    );
    obs.observe(caret);
    document.addEventListener("visibilitychange", syncCaret);
    syncCaret();

    return () => {
      obs.disconnect();
      document.removeEventListener("visibilitychange", syncCaret);
    };
  }, []);

  // 3D Portrait Journey: Hero (B&W 9px) -> Biography (Color 16px) with exponential rAF damping
  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setMotionActive(false);
      return;
    }

    let startY = 0;
    let travelDist = 1;
    let targetLeft = 0;
    let targetTop = 0;
    let targetW = 320;
    let targetH = 368;

    let currentH = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const measure = () => {
      const heroEl = heroPortraitRef.current;
      const bioEl = bioPortraitRef.current;
      if (!heroEl || !bioEl) return;

      const scrollY = window.scrollY || window.pageYOffset || 0;
      const hRect = heroEl.getBoundingClientRect();
      const bRect = bioEl.getBoundingClientRect();

      const heroDocTop = hRect.top + scrollY;
      const bioDocTop = bRect.top + scrollY;

      startY = Math.max(0, heroDocTop - (window.innerHeight - hRect.height) + 24);
      const endY = Math.max(startY + 120, bioDocTop - (window.innerHeight - bRect.height) * 0.5);
      travelDist = Math.max(120, endY - startY);
    };

    const tick = (now: number) => {
      const dt = Math.min(64, Math.max(1, now - lastTime));
      lastTime = now;

      const heroEl = heroPortraitRef.current;
      const bioEl = bioPortraitRef.current;
      const cardEl = cardRef.current;

      if (heroEl && bioEl && cardEl) {
        const scrollY = window.scrollY || window.pageYOffset || 0;
        const bRect = bioEl.getBoundingClientRect();
        const u = clamp((scrollY - startY) / travelDist, 0, 1);

        const isCoarseMobile = window.matchMedia?.("(max-width: 700px) and (pointer: coarse)").matches;
        const tau = isCoarseMobile ? 100 : 65;
        currentH = damp(currentH, u, dt, tau);

        const active = currentH > 0.008 && currentH < 0.992;
        setMotionActive(active);

        if (active) {
          const hRect = heroEl.getBoundingClientRect();
          const heroCenterX = hRect.left + hRect.width / 2;
          const heroCenterY = hRect.top + hRect.height / 2;
          const bioCenterX = bRect.left + bRect.width / 2;
          const bioCenterY = bRect.top + bRect.height / 2;

          targetLeft = bRect.left;
          targetTop = bRect.top;
          targetW = bRect.width;
          targetH = bRect.height;

          const frame = computePortraitFrame({
            progress: currentH,
            dx: heroCenterX - bioCenterX,
            dy: heroCenterY - bioCenterY,
            startScaleX: hRect.width / Math.max(1, bRect.width),
            startScaleY: hRect.height / Math.max(1, bRect.height),
            startRadius: 9,
            endRadius: 16,
          });

          cardEl.style.left = `${targetLeft}px`;
          cardEl.style.top = `${targetTop}px`;
          cardEl.style.width = `${targetW}px`;
          cardEl.style.height = `${targetH}px`;
          cardEl.style.transform = frame.transform;
          cardEl.style.borderRadius = frame.borderRadius;
          cardEl.style.willChange = frame.willChange;
          cardEl.style.opacity = "1";

          heroEl.style.opacity = "0";
          bioEl.style.opacity = "0";
        } else {
          cardEl.style.opacity = "0";
          heroEl.style.opacity = currentH >= 0.992 ? "0" : "1";
          bioEl.style.opacity = currentH >= 0.992 ? "1" : "0";
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (heroPortraitRef.current) ro.observe(heroPortraitRef.current);
    if (bioPortraitRef.current) ro.observe(bioPortraitRef.current);
    window.addEventListener("resize", measure, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="about" data-sc-section className="relative">
      {/* 1a. Hero Stage */}
      <div id="top" className="hero-wrap">
        <HeroWebGLBackground />

        <h1 className="hero-display-title">
          <span className="block">
            <ScrambleTitle text={UI_COPY.hero.line1} triggerKey={scrambleTrigger} />
          </span>
          <span className="block">
            <ScrambleTitle text={UI_COPY.hero.line2} triggerKey={scrambleTrigger} />
          </span>
        </h1>

        <a
          ref={heroPortraitRef}
          href="#biography"
          className="hero-portrait-anchor"
          aria-label={UI_COPY.hero.portraitAria[lang]}
        >
          <img
            src="/portrait-placeholder.svg"
            alt={`${CANDIDATE.fullName} monochrome portrait`}
            className="w-full h-full object-cover grayscale"
          />
        </a>

        <div className="hero-footer">
          <span className="hero-year">{UI_COPY.hero.yearBadge}</span>
          <span className="hero-focus">
            {"{{ "}
            {UI_COPY.hero.terminalTag}
            <span ref={caretRef} className="terminal-caret" data-running="true" aria-hidden="true" />
            {" }}"}
          </span>
        </div>
      </div>

      {/* 1b. Sticky 3D Portrait Journey Overlay */}
      <div
        className="portrait-sticky-stage"
        aria-hidden="true"
        style={{ visibility: motionActive ? "visible" : "hidden" }}
      >
        <div ref={cardRef} className="portrait-card" style={{ opacity: 0 }}>
          <div className="portrait-face portrait-face-front">
            <img
              src="/portrait-placeholder.svg"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="portrait-face portrait-face-back">
            <img
              src="/portrait-placeholder-color.svg"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* 1c. Biography 3-Column Section */}
      <div id="biography" data-sc-section className="bio-section">
        <div className="bio-grid">
          <div className="bio-introduction" data-sc-cue>
            <h2>
              <span className="block">{UI_COPY.biography.greetingLine1[lang]}</span>
              <span className="block">{UI_COPY.biography.greetingLine2[lang]}</span>
            </h2>
            <p className="bio-role">{UI_COPY.biography.subtitle[lang]}</p>
            <div className="bio-current">
              <span className="bio-current-label">{UI_COPY.biography.studyingLabel[lang]}</span>
              <p>
                <strong className="block">
                  <BrandText text={UI_COPY.biography.institution} />
                </strong>
                <span className="block">{UI_COPY.biography.major[lang]}</span>
                <span className="block">{CANDIDATE.location[lang]}</span>
              </p>
            </div>
          </div>

          <figure ref={bioPortraitRef} className="bio-portrait-target">
            <img
              src="/portrait-placeholder-color.svg"
              alt={`${CANDIDATE.fullName} portrait`}
              className="w-full h-full object-cover"
            />
          </figure>

          <div className="bio-description" data-sc-cue>
            <p className="bio-lead">
              {UI_COPY.biography.leadBeforeStrong1[lang]}
              <strong>{UI_COPY.biography.leadStrong1[lang]}</strong>
              {UI_COPY.biography.leadMiddle[lang]}
              <strong>{UI_COPY.biography.leadStrong2[lang]}</strong>
              {UI_COPY.biography.leadAfter[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="wave-target inline-flex items-center gap-3 px-4 min-h-[52px] rounded-[6px] text-base font-semibold tracking-[-0.025em] transition hover:opacity-85"
                style={{ backgroundColor: "var(--sc-accent)", color: "var(--sc-accent-ink)" }}
              >
                <span>{UI_COPY.biography.exploreCta[lang]}</span>
                <WaveIcon size={18}>
                  <ArrowUpRight size={18} />
                </WaveIcon>
              </a>

              <a
                href={CANDIDATE.cvFiles[lang]}
                download={CANDIDATE.cvDownloadNames[lang]}
                className="wave-target inline-flex items-center gap-3 px-4 min-h-[52px] rounded-[6px] text-base font-semibold tracking-[-0.025em] border transition hover:opacity-75"
                style={{
                  borderColor: "var(--sc-ink)",
                  backgroundColor: "transparent",
                  color: "var(--sc-ink)",
                }}
              >
                <span>{UI_COPY.biography.downloadCvCta[lang]}</span>
                <WaveIcon size={18}>
                  <Download size={18} />
                </WaveIcon>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
