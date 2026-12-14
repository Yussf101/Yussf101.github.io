"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { SKILL_GROUPS, UI_COPY } from "@/data/portfolio";

/**
 * Interleaves core and secondary skills so indices 0, 4, 8... align cleanly
 * with `.skills-type-mosaic li:nth-child(4n + 1)` inverted blocks.
 */
function buildMosaicTags(coreTags: string[], secondaryTags: string[]): string[] {
  const result: string[] = [];
  let c = 0;
  let s = 0;
  while (c < coreTags.length || s < secondaryTags.length) {
    if (result.length % 4 === 0 && c < coreTags.length) {
      result.push(coreTags[c++]);
    } else if (s < secondaryTags.length) {
      result.push(secondaryTags[s++]);
    } else if (c < coreTags.length) {
      result.push(coreTags[c++]);
    }
  }
  return result;
}

export function TechStackSection() {
  const { lang } = usePortfolio();

  return (
    <section id="skills" data-sc-section className="section-wrap">
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-16"
        data-sc-cue
      >
        <h2 className="section-h2">{UI_COPY.skills.heading[lang]}</h2>
        <p
          className="text-[19px] leading-[1.45] text-left sm:text-right m-0"
          style={{ color: "var(--sc-ink-soft)" }}
        >
          <span className="block">{UI_COPY.skills.captionLine1[lang]}</span>
          <span className="block">{UI_COPY.skills.captionLine2[lang]}</span>
        </p>
      </div>

      <div className="skills-specimens">
        {SKILL_GROUPS.map((group) => {
          const tags = buildMosaicTags(group.coreTags, group.secondaryTags);
          return (
            <article key={group.id} data-sc-cue className="skills-specimen">
              <h3>{group.title[lang]}</h3>
              <p className="skills-specimen-note">{group.subtitle[lang]}</p>

              <ul className="skills-type-mosaic">
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
