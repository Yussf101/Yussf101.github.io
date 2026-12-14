"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { computeScrambleText } from "@/lib/motionMath";

interface ScrambleTitleProps {
  text: string;
  triggerKey: number;
}

const DECODE_DURATION_MS = 480;

export function ScrambleTitle({ text, triggerKey }: ScrambleTitleProps) {
  const prefersReduced = useReducedMotion();
  const [rendered, setRendered] = useState(text);

  useEffect(() => {
    if (triggerKey <= 0 || prefersReduced) {
      setRendered(text);
      return;
    }

    const start = performance.now();
    let rafId = 0;
    let tick = 0;

    const step = (now: number) => {
      const p = Math.min(1, (now - start) / DECODE_DURATION_MS);
      tick += 1;
      setRendered(computeScrambleText(text, p, tick));
      if (p < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setRendered(text);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [text, triggerKey, prefersReduced]);

  return <>{rendered}</>;
}
