"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { SKILL_GROUPS, UI_COPY } from "@/data/portfolio";

export function TechStackSection() {
  const { lang } = usePortfolio();

  return (
    <section id="skills" data-sc-section className="section-wrap">
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16"
        data-sc-cue
      >
        <h2 className="section-h2">{UI_COPY.skills.heading[lang]}</h2>
        <p className="text-sm sm:text-base leading-snug text-left sm:text-right" style={{ color: "var(--sc-ink-soft)" }}>
          <span className="block">{UI_COPY.skills.captionLine1[lang]}</span>
          <span className="block">{UI_COPY.skills.captionLine2[lang]}</span>
        </p>
      </div>

      <div className="skills-grid">
        {SKILL_GROUPS.map((group, index) => (
          <article
            key={group.id}
            data-sc-cue
            className={`skills-specimen skills-specimen-step-${index + 1}`}
          >
            <h3>{group.title[lang]}</h3>
            <p className="text-sm mb-6" style={{ color: "var(--sc-ink-soft)" }}>
              {group.subtitle[lang]}
            </p>

            <div className="flex flex-wrap gap-2">
              {group.coreTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-[5px] text-xs font-semibold tracking-[-0.01em]"
                  style={{
                    backgroundColor: "var(--sc-ink)",
                    color: "var(--sc-canvas)",
                    border: "1px solid var(--sc-ink)",
                  }}
                >
                  {tag}
                </span>
              ))}

              {group.secondaryTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-[5px] text-xs font-medium tracking-[-0.01em]"
                  style={{
                    backgroundColor: "var(--sc-surface)",
                    color: "var(--sc-ink)",
                    border: "1px solid var(--sc-hairline-strong)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
