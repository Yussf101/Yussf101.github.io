"use client";

import { useEffect, useState } from "react";
import { computeSectionProgress } from "@/lib/motionMath";

export interface ScrollCraftState {
  wordmarkAngle: number;
  footerOverlapTucked: boolean;
}

/**
 * Single rAF scroll-choreography runtime:
 * - Publishes normalized --sc-p on [data-sc-section]
 * - Reveals [data-sc-cue] elements cleanly (earlier threshold on mobile)
 * - Drives wordmark rotation and footer anti-overlap tucking
 */
export function useScrollCraft(): ScrollCraftState {
  const [state, setState] = useState<ScrollCraftState>({
    wordmarkAngle: 0,
    footerOverlapTucked: false,
  });

  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 900;
      const vw = window.innerWidth || 1440;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const docRatio = Math.min(1, Math.max(0, scrollY / maxScroll));

      // Publish --sc-p per section
      const sections = document.querySelectorAll<HTMLElement>("[data-sc-section]");
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        const p = computeSectionProgress(vh, rect.top, rect.height);
        sec.style.setProperty("--sc-p", p.toFixed(4));
      });

      // Reveal cues earlier on mobile so sections stay crisp at 390x844
      const triggerLine = vw <= 768 ? vh * 0.94 : vh * 0.88;
      const cues = document.querySelectorAll<HTMLElement>("[data-sc-cue]");
      cues.forEach((cue) => {
        const rect = cue.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          cue.dataset.scVisible = "true";
        }
      });

      // Prevent floating navbar pill from overlapping footer top row
      let footerOverlapTucked = false;
      const footerEl = document.querySelector<HTMLElement>(".site-footer");
      if (footerEl) {
        const fRect = footerEl.getBoundingClientRect();
        footerOverlapTucked = fRect.top < 102;
      }

      setState({
        wordmarkAngle: -12 * docRatio,
        footerOverlapTucked,
      });
    };

    const schedule = () => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return state;
}
