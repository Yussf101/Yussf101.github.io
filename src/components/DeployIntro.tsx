"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { UI_COPY } from "@/data/portfolio";

interface DeployIntroProps {
  active: boolean;
  onComplete: () => void;
}

const TOTAL_DURATION_MS = 1480;
const HOLD_AT_100_MS = 240;

export function DeployIntro({ active, onComplete }: DeployIntroProps) {
  const { lang } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);
  const skipBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!active) {
      completedRef.current = false;
      setProgress(0);
      return;
    }

    if (prefersReduced) {
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    completedRef.current = false;
    setProgress(0);
    skipBtnRef.current?.focus({ preventScroll: true });
    const start = performance.now();
    let rafId = 0;
    let holdTimer: number | undefined;

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onComplete();
      window.requestAnimationFrame(() => {
        document.getElementById("top")?.focus({ preventScroll: true });
      });
    };

    const step = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / TOTAL_DURATION_MS);
      setProgress(p);

      if (p < 1) {
        rafId = window.requestAnimationFrame(step);
      } else if (!completedRef.current) {
        holdTimer = window.setTimeout(finish, HOLD_AT_100_MS);
      }
    };

    rafId = window.requestAnimationFrame(step);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        e.preventDefault();
        skipBtnRef.current?.focus();
        return;
      }
      if (e.key === "Escape" || e.key === "Enter") {
        e.preventDefault();
        window.cancelAnimationFrame(rafId);
        if (holdTimer) window.clearTimeout(holdTimer);
        finish();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.cancelAnimationFrame(rafId);
      if (holdTimer) window.clearTimeout(holdTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, prefersReduced, onComplete]);

  const percent = Math.round(progress * 100);
  const activeStageIndex =
    percent >= 100 ? 4 : percent >= 66 ? 2 : percent >= 33 ? 1 : 0;
  const logIndex = (percent >= 100 ? 3 : activeStageIndex) as 0 | 1 | 2 | 3;

  return (
    <AnimatePresence>
      {active && !prefersReduced && (
        <motion.div
          key="deploy-intro"
          role="dialog"
          aria-modal="true"
          aria-label={lang === "fr" ? "Séquence de déploiement" : "Deployment sequence"}
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[150] flex flex-col justify-between p-6 sm:p-10"
          style={{
            backgroundColor: "var(--sc-canvas)",
            color: "var(--sc-ink)",
            backgroundImage:
              "radial-gradient(circle at 50% 44%, color-mix(in srgb, var(--sc-ink) 5%, transparent), transparent 52%)",
          }}
        >
          {/* Top-right Skip action */}
          <div className="flex justify-end">
            <button
              ref={skipBtnRef}
              type="button"
              onClick={onComplete}
              className="px-3.5 py-1.5 rounded-full border text-xs font-semibold cursor-pointer transition hover:opacity-75"
              style={{
                borderColor: "var(--sc-hairline-strong)",
                color: "var(--sc-ink-soft)",
              }}
            >
              {UI_COPY.intro.skip[lang]} ↵
            </button>
          </div>

          {/* Center CI/CD Stepper */}
          <div className="w-full max-w-[660px] mx-auto space-y-8">
            <p className="text-xs sm:text-base font-medium tracking-[-0.015em] m-0 whitespace-nowrap overflow-x-auto pb-1">
              <span style={{ color: "var(--sc-ink)" }} className="font-semibold">
                youssef@insea
              </span>
              <span style={{ color: "var(--sc-ink-soft)" }}>:~$ </span>
              <span>deploy --env production --portfolio</span>
              <span
                aria-hidden="true"
                className="terminal-caret ml-1"
                data-running="true"
              />
            </p>

            {/* 4-Node Horizontal Stepper with GPU scaleX Rail */}
            <div className="relative pt-1">
              <div
                aria-hidden="true"
                className="absolute top-[22px] left-[10%] right-[10%] h-[2px]"
                style={{ backgroundColor: "var(--line)" }}
              />
              <motion.div
                aria-hidden="true"
                className="absolute top-[22px] left-[10%] right-[10%] h-[2px]"
                style={{
                  backgroundColor: "var(--sc-ink)",
                  transformOrigin: "left center",
                  scaleX: progress,
                }}
              />

              <ol className="relative z-10 grid grid-cols-4 gap-2 list-none p-0 m-0">
                {UI_COPY.intro.stages.map((stage, idx) => {
                  const isCompleted = idx < activeStageIndex || percent >= 100;
                  const isCurrent = idx === activeStageIndex && percent < 100;
                  return (
                    <li key={stage} className="flex flex-col items-center gap-3 text-center">
                      <span
                        className="w-9 h-9 rounded-full border-2 flex items-center justify-center transition-colors duration-200"
                        style={{
                          backgroundColor: isCompleted
                            ? "var(--sc-ink)"
                            : "var(--sc-canvas)",
                          borderColor:
                            isCompleted || isCurrent ? "var(--sc-ink)" : "var(--line)",
                          color: isCompleted ? "var(--sc-canvas)" : "var(--sc-ink)",
                        }}
                      >
                        {isCompleted ? (
                          <Check size={16} strokeWidth={2.5} />
                        ) : (
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{
                              backgroundColor: isCurrent
                                ? "var(--sc-ink)"
                                : "var(--sc-hairline-strong)",
                            }}
                          />
                        )}
                      </span>
                      <span
                        className="text-xs font-semibold tracking-wider"
                        style={{
                          color:
                            isCompleted || isCurrent
                              ? "var(--sc-ink)"
                              : "var(--sc-ink-soft)",
                        }}
                      >
                        {stage}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Bottom Status & Percentage Row */}
            <div
              className="flex items-center justify-between gap-4 pt-2 border-t"
              style={{ borderColor: "var(--line)" }}
            >
              <p
                className="text-sm font-medium m-0 flex items-center gap-2"
                style={{ color: percent >= 100 ? "var(--sc-ink)" : "var(--sc-ink-soft)" }}
              >
                {percent >= 100 && <Check size={15} strokeWidth={2.5} />}
                <span>{UI_COPY.intro.statusLogs[logIndex][lang]}</span>
              </p>

              <span
                className="text-sm sm:text-base font-bold tabular-nums shrink-0"
                style={{ color: "var(--sc-ink)" }}
              >
                {percent}%
              </span>
            </div>
          </div>

          <div aria-hidden="true" className="h-4" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
