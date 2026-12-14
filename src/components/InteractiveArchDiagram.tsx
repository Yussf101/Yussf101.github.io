"use client";

import React, { useState } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import type { DiagramBranch, LocalizedText } from "@/data/portfolio";

interface InteractiveArchDiagramProps {
  title: LocalizedText;
  branches: [DiagramBranch, DiagramBranch];
}

export function InteractiveArchDiagram({ title, branches }: InteractiveArchDiagramProps) {
  const { lang } = usePortfolio();
  const [selectedId, setSelectedId] = useState(branches[0].id);

  const active = branches.find((b) => b.id === selectedId) ?? branches[0];
  const isLeft = active.activeBranch === "left";

  return (
    <div
      className="rounded-xl border p-4 sm:p-5 space-y-4"
      style={{
        borderColor: "var(--sc-hairline-strong)",
        backgroundColor: "var(--sc-surface)",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sc-ink-soft)" }}>
          {title[lang]}
        </p>

        <div
          className="inline-flex rounded-lg border p-0.5 gap-1"
          style={{ borderColor: "var(--sc-hairline-strong)", backgroundColor: "var(--sc-canvas)" }}
          role="group"
          aria-label={title[lang]}
        >
          {branches.map((branch) => {
            const pressed = branch.id === active.id;
            return (
              <button
                key={branch.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => setSelectedId(branch.id)}
                className="px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition"
                style={{
                  backgroundColor: pressed ? "var(--sc-ink)" : "transparent",
                  color: pressed ? "var(--sc-canvas)" : "var(--sc-ink-soft)",
                }}
              >
                {branch.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Data Pill */}
      <div className="flex justify-center">
        <span
          className="px-3.5 py-1.5 rounded-full text-xs font-semibold border"
          style={{
            backgroundColor: "var(--sc-canvas)",
            color: "var(--sc-ink)",
            borderColor: "var(--sc-ink)",
          }}
        >
          {active.topPill[lang]}
        </span>
      </div>

      {/* SVG 2-Branch Connector (fits 390px cleanly) */}
      <svg viewBox="0 0 360 44" className="w-full max-w-[360px] mx-auto h-auto block" aria-hidden="true">
        <path
          d="M 180 0 L 180 18 L 90 18 L 90 42"
          fill="none"
          stroke={isLeft ? "var(--sc-ink)" : "var(--sc-hairline-strong)"}
          strokeWidth={isLeft ? 2.5 : 1.5}
          strokeDasharray={isLeft ? undefined : "4 4"}
        />
        <path
          d="M 180 0 L 180 18 L 270 18 L 270 42"
          fill="none"
          stroke={!isLeft ? "var(--sc-ink)" : "var(--sc-hairline-strong)"}
          strokeWidth={!isLeft ? 2.5 : 1.5}
          strokeDasharray={!isLeft ? undefined : "4 4"}
        />
      </svg>

      {/* Two Target Nodes */}
      <div className="grid grid-cols-2 gap-3">
        <div
          className="rounded-lg p-3 border transition"
          style={{
            backgroundColor: "var(--sc-canvas)",
            borderColor: isLeft ? "var(--sc-ink)" : "var(--sc-hairline)",
            borderWidth: isLeft ? "2px" : "1px",
            opacity: isLeft ? 1 : 0.62,
          }}
        >
          <p className="text-xs sm:text-sm font-semibold leading-snug">{active.leftNode.title}</p>
          <p className="text-xs mt-1" style={{ color: "var(--sc-ink-soft)" }}>
            {active.leftNode.subtitle[lang]}
          </p>
        </div>

        <div
          className="rounded-lg p-3 border transition"
          style={{
            backgroundColor: "var(--sc-canvas)",
            borderColor: !isLeft ? "var(--sc-ink)" : "var(--sc-hairline)",
            borderWidth: !isLeft ? "2px" : "1px",
            opacity: !isLeft ? 1 : 0.62,
          }}
        >
          <p className="text-xs sm:text-sm font-semibold leading-snug">{active.rightNode.title}</p>
          <p className="text-xs mt-1" style={{ color: "var(--sc-ink-soft)" }}>
            {active.rightNode.subtitle[lang]}
          </p>
        </div>
      </div>

      {/* Aria-live explanatory caption */}
      <p
        aria-live="polite"
        className="text-xs sm:text-sm leading-relaxed pt-1"
        style={{ color: "var(--sc-ink-soft)" }}
      >
        {active.caption[lang]}
      </p>
    </div>
  );
}
