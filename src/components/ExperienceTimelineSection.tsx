"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { TIMELINE_STOPS, UI_COPY } from "@/data/portfolio";

interface ExperienceTimelineSectionProps {
  timelineProgress: number;
}

// 5-stop horizontal sine-wave path across 1200x110 viewBox (3 crests, 2 troughs)
const DESKTOP_WAVE_PATH =
  "M 120 34 C 240 34, 240 84, 360 84 C 480 84, 480 34, 600 34 C 720 34, 720 84, 840 84 C 960 84, 960 34, 1080 34";
const DESKTOP_PATH_LEN = 1040;
const DESKTOP_NODES = [
  { x: 120, y: 34, isCrest: true },
  { x: 360, y: 84, isCrest: false },
  { x: 600, y: 34, isCrest: true },
  { x: 840, y: 84, isCrest: false },
  { x: 1080, y: 34, isCrest: true },
];

// Vertical left-gutter S-curve rail for mobile (<900px)
const MOBILE_WAVE_PATH =
  "M 24 28 C 44 100, 4 170, 24 240 C 44 310, 4 380, 24 450 C 44 520, 4 590, 24 660 C 44 730, 4 800, 24 860";
const MOBILE_PATH_LEN = 900;

export function ExperienceTimelineSection({ timelineProgress }: ExperienceTimelineSectionProps) {
  const { lang } = usePortfolio();
  const dashOffsetDesktop = DESKTOP_PATH_LEN * (1 - timelineProgress);
  const dashOffsetMobile = MOBILE_PATH_LEN * (1 - timelineProgress);

  return (
    <section id="experience" data-sc-section className="section-wrap">
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16"
        data-sc-cue
      >
        <h2 className="section-h2">
          <span className="block">{UI_COPY.experience.headingLine1[lang]}</span>
          <span className="block">{UI_COPY.experience.headingLine2[lang]}</span>
        </h2>

        <p
          className="text-sm sm:text-base leading-snug text-left sm:text-right"
          style={{ color: "var(--sc-ink-soft)" }}
        >
          <span className="block">{UI_COPY.experience.captionLine1[lang]}</span>
          <span className="block">{UI_COPY.experience.captionLine2[lang]}</span>
        </p>
      </div>

      {/* Desktop 5-Column Horizontal Wavy SVG Timeline */}
      <div className="hidden lg:block space-y-6" data-sc-cue>
        <svg viewBox="0 0 1200 110" className="w-full h-auto block" aria-hidden="true">
          {/* Dashed background rail */}
          <path
            d={DESKTOP_WAVE_PATH}
            fill="none"
            stroke="var(--sc-hairline-strong)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          {/* Scroll-drawn solid ink stroke */}
          <path
            d={DESKTOP_WAVE_PATH}
            fill="none"
            stroke="var(--sc-ink)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={DESKTOP_PATH_LEN}
            strokeDashoffset={dashOffsetDesktop}
          />
          {/* Node Markers */}
          {DESKTOP_NODES.map((pt, idx) =>
            idx === 0 ? (
              <g key={idx}>
                <circle cx={pt.x} cy={pt.y} r="10" fill="var(--sc-ink)" />
                <circle cx={pt.x} cy={pt.y} r="3.5" fill="var(--sc-canvas)" />
              </g>
            ) : (
              <g key={idx}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="9"
                  fill="var(--sc-canvas)"
                  stroke="var(--sc-ink)"
                  strokeWidth="2.5"
                />
                <circle cx={pt.x} cy={pt.y} r="3" fill="var(--sc-ink)" />
              </g>
            )
          )}
        </svg>

        <div className="grid grid-cols-5 gap-6 items-start">
          {TIMELINE_STOPS.map((stop, idx) => {
            const isTrough = !DESKTOP_NODES[idx]?.isCrest;
            return (
              <article
                key={stop.id}
                className="journey-stop space-y-3"
                style={{ marginTop: isTrough ? "28px" : "0px" }}
              >
                {stop.isHighlighted ? (
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: "var(--sc-ink)", color: "var(--sc-canvas)" }}
                  >
                    {stop.badgeText[lang]}
                  </span>
                ) : (
                  <span className="inline-block text-xs font-medium" style={{ color: "var(--sc-ink-soft)" }}>
                    {stop.badgeText[lang]}
                  </span>
                )}

                <h3 className="text-[clamp(22px,1.9vw,28px)] font-semibold leading-[1.12] tracking-[-0.03em] m-0">
                  {stop.organization}
                </h3>

                <p className="text-xs font-semibold" style={{ color: "var(--sc-ink)" }}>
                  {stop.role[lang]}
                </p>

                <p className="text-xs" style={{ color: "var(--sc-ink-soft)" }}>
                  {stop.location[lang]}
                </p>

                <p className="text-sm leading-relaxed" style={{ color: "var(--sc-ink-soft)" }}>
                  {stop.description[lang]}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {stop.stack.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-xs border"
                      style={{
                        borderColor: "var(--sc-hairline-strong)",
                        backgroundColor: "var(--sc-surface)",
                        color: "var(--sc-ink)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet Vertical Left-Gutter S-Curve Rail */}
      <div className="lg:hidden relative pl-12 space-y-8" data-sc-cue>
        <svg
          viewBox="0 0 48 890"
          preserveAspectRatio="none"
          className="absolute left-0 top-0 bottom-0 w-10 h-full pointer-events-none"
          aria-hidden="true"
        >
          <path
            d={MOBILE_WAVE_PATH}
            fill="none"
            stroke="var(--sc-hairline-strong)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <path
            d={MOBILE_WAVE_PATH}
            fill="none"
            stroke="var(--sc-ink)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={MOBILE_PATH_LEN}
            strokeDashoffset={dashOffsetMobile}
          />
        </svg>

        {TIMELINE_STOPS.map((stop, idx) => (
          <article key={stop.id} className="journey-stop relative space-y-2 pb-4 border-b last:border-b-0" style={{ borderColor: "var(--line)" }}>
            <span
              aria-hidden="true"
              className="absolute -left-[34px] top-1.5 w-4 h-4 rounded-full border-2 flex items-center justify-center"
              style={{
                backgroundColor: idx === 0 ? "var(--sc-ink)" : "var(--sc-canvas)",
                borderColor: "var(--sc-ink)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: idx === 0 ? "var(--sc-canvas)" : "var(--sc-ink)" }}
              />
            </span>

            {stop.isHighlighted ? (
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                style={{ backgroundColor: "var(--sc-ink)", color: "var(--sc-canvas)" }}
              >
                {stop.badgeText[lang]}
              </span>
            ) : (
              <span className="inline-block text-xs font-medium" style={{ color: "var(--sc-ink-soft)" }}>
                {stop.badgeText[lang]}
              </span>
            )}

            <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em] m-0">
              {stop.organization}
            </h3>

            <p className="text-sm font-semibold">{stop.role[lang]}</p>
            <p className="text-xs" style={{ color: "var(--sc-ink-soft)" }}>
              {stop.location[lang]}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--sc-ink-soft)" }}>
              {stop.description[lang]}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
