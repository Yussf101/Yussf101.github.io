"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { TIMELINE_STOPS, UI_COPY } from "@/data/portfolio";
import { buildJourneyRoadPath, type Point2D } from "@/lib/motionMath";
import { BrandText } from "./BrandText";

function getDesktopOffsetClass(index: number): string {
  if (index === 1 || index === 3) return "journey-stop-trough";
  if (index === 2 || index === 4) return "journey-stop-crest-low";
  return "";
}

export function ExperienceTimelineSection() {
  const { lang } = usePortfolio();
  const roadmapRef = useRef<HTMLDivElement | null>(null);
  const markerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [drawn, setDrawn] = useState(false);
  const [roadGeo, setRoadGeo] = useState<{ w: number; h: number; d: string }>({
    w: 1200,
    h: 240,
    d: "",
  });

  // Trigger 1.8s pathLength="1" draw + pin arrive bounce once roadmap enters viewport
  useEffect(() => {
    const el = roadmapRef.current;
    if (!el) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDrawn(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    obs.observe(el);

    return () => obs.disconnect();
  }, []);

  // Dynamically measure exact center coordinates of all 5 marker circles
  useEffect(() => {
    const roadmap = roadmapRef.current;
    if (!roadmap) return;

    const measure = () => {
      const rRect = roadmap.getBoundingClientRect();
      if (rRect.width <= 0 || rRect.height <= 0) return;

      const points: Point2D[] = [];
      for (let i = 0; i < TIMELINE_STOPS.length; i++) {
        const marker = markerRefs.current[i];
        if (!marker) continue;
        const mRect = marker.getBoundingClientRect();
        points.push({
          x: mRect.left - rRect.left + mRect.width / 2,
          y: mRect.top - rRect.top + mRect.height / 2,
        });
      }

      const d = buildJourneyRoadPath(points);
      setRoadGeo({ w: rRect.width, h: rRect.height, d });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(roadmap);
    markerRefs.current.forEach((m) => {
      if (m) ro.observe(m);
    });
    window.addEventListener("resize", measure, { passive: true });
    document.fonts?.ready?.then(measure).catch(() => {});

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [lang]);

  return (
    <section id="experience" data-sc-section className="section-wrap">
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12"
        data-sc-cue
      >
        <h2 className="section-h2">
          <span className="block">{UI_COPY.experience.headingLine1[lang]}</span>
          <span className="block">{UI_COPY.experience.headingLine2[lang]}</span>
        </h2>

        <p
          className="text-[19px] leading-[1.45] text-left sm:text-right m-0"
          style={{ color: "var(--sc-ink-soft)" }}
        >
          <span className="block">
            <BrandText text={UI_COPY.experience.captionLine1[lang]} />
          </span>
          <span className="block">
            <BrandText text={UI_COPY.experience.captionLine2[lang]} />
          </span>
        </p>
      </div>

      <div
        ref={roadmapRef}
        className="journey-roadmap"
        data-drawn={drawn ? "true" : "false"}
        data-sc-cue
      >
        {roadGeo.d && (
          <svg
            className="journey-road"
            viewBox={`0 0 ${roadGeo.w} ${roadGeo.h}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path className="journey-road-base" d={roadGeo.d} />
            <path className="journey-road-ink" d={roadGeo.d} pathLength={1} />
          </svg>
        )}

        {TIMELINE_STOPS.map((stop, idx) => (
          <article
            key={stop.id}
            className={`journey-stop ${idx === 0 ? "journey-now" : ""} ${getDesktopOffsetClass(idx)}`}
          >
            <div
              ref={(node) => {
                markerRefs.current[idx] = node;
              }}
              className="journey-stop-marker"
              aria-hidden="true"
            >
              <span />
            </div>

            <div className="journey-stop-content">
              <p className="journey-date">
                {stop.isHighlighted ? (
                  <span className="journey-current">{stop.badgeText[lang]}</span>
                ) : (
                  <span>{stop.badgeText[lang]}</span>
                )}
              </p>

              <h3>{stop.role[lang]}</h3>

              <p className="journey-place">
                <BrandText text={stop.organization} />
                <span>{stop.location[lang]}</span>
              </p>

              <p className="journey-description">{stop.description[lang]}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
