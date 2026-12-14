"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, FileText, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { CANDIDATE, PROJECTS, UI_COPY, type ProjectItem } from "@/data/portfolio";
import { BrandText } from "./BrandText";
import { InteractiveArchDiagram } from "./InteractiveArchDiagram";
import { ProjectCoverArtwork } from "./ProjectCoverSvgs";
import { WaveIcon } from "./WaveIcon";

function ProjectDetailsBody({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const { lang } = usePortfolio();

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider mb-1" style={{ color: "var(--sc-ink-soft)" }}>
            <BrandText text={project.roleOrContext[lang]} />
          </p>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] m-0">
            {project.title[lang]}
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={UI_COPY.projects.closePanelLabel[lang]}
          className="w-10 h-10 rounded-full border inline-flex items-center justify-center shrink-0 cursor-pointer transition hover:opacity-75"
          style={{ borderColor: "var(--sc-hairline-strong)", color: "var(--sc-ink)" }}
        >
          <X size={18} />
        </button>
      </div>

      {project.caseStudy ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-[120px] space-y-6">
            <p
              className="text-[clamp(18px,1.7vw,23px)] leading-[1.5] tracking-[-0.02em] m-0"
              style={{ color: "var(--sc-ink)" }}
            >
              {project.caseStudy.summary[lang]}
            </p>

            <dl className="divide-y border-y" style={{ borderColor: "var(--line)" }}>
              {project.caseStudy.metadata.map((row) => (
                <div
                  key={row.label.en}
                  className="py-3 flex items-baseline justify-between gap-4 text-sm"
                  style={{ borderColor: "var(--line)" }}
                >
                  <dt style={{ color: "var(--sc-ink-soft)" }}>{row.label[lang]}</dt>
                  <dd className="font-medium text-right">{row.value[lang]}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="wave-target inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] text-sm font-semibold"
                style={{ backgroundColor: "var(--sc-accent)", color: "var(--sc-accent-ink)" }}
              >
                <span>{UI_COPY.projects.repoButtonLabel[lang]}</span>
                <WaveIcon size={16}>
                  <ArrowUpRight size={16} />
                </WaveIcon>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="case-study-section pb-6 border-b" style={{ borderColor: "var(--line)" }}>
              <h4 className="text-[23px] font-semibold tracking-[-0.02em] leading-[1.2] mb-2 mt-0">
                {project.caseStudy.challengeTitle[lang]}
              </h4>
              <p className="leading-relaxed m-0" style={{ color: "var(--sc-ink-soft)" }}>
                {project.caseStudy.challengeBody[lang]}
              </p>
            </div>

            <div className="case-study-section pb-6 border-b space-y-5" style={{ borderColor: "var(--line)" }}>
              <h4 className="text-[23px] font-semibold tracking-[-0.02em] leading-[1.2] m-0">
                {project.caseStudy.designTitle[lang]}
              </h4>
              {project.caseStudy.designSteps.map((step) => (
                <div key={step.title.en} className="space-y-1">
                  <h5 className="text-base font-semibold leading-[1.4] m-0">{step.title[lang]}</h5>
                  <p className="text-sm sm:text-base leading-relaxed m-0" style={{ color: "var(--sc-ink-soft)" }}>
                    {step.body[lang]}
                  </p>
                </div>
              ))}
            </div>

            {project.diagram && (
              <InteractiveArchDiagram
                title={project.diagram.title}
                branches={project.diagram.branches}
              />
            )}

            <div
              className="rounded-xl p-4 border"
              style={{
                borderColor: "var(--sc-hairline-strong)",
                backgroundColor: "var(--sc-surface)",
              }}
            >
              <p className="text-xs uppercase tracking-wider mb-1 mt-0" style={{ color: "var(--sc-ink-soft)" }}>
                {project.caseStudy.componentsTitle[lang]}
              </p>
              <p className="text-sm sm:text-base font-semibold m-0">
                {project.caseStudy.componentsMetric[lang]}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="block">
              <ProjectCoverArtwork variant={project.coverVariant} />
            </a>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-lg leading-relaxed m-0" style={{ color: "var(--sc-ink-soft)" }}>
              {project.shortDescription[lang]}
            </p>

            <details
              open
              className="rounded-xl border p-4"
              style={{ borderColor: "var(--sc-hairline-strong)", backgroundColor: "var(--sc-surface)" }}
            >
              <summary className="cursor-pointer font-semibold text-sm sm:text-base list-none flex items-center justify-between">
                <span>{project.detailsToggleLabel[lang]}</span>
                <span className="text-xs" style={{ color: "var(--sc-ink-soft)" }}>
                  {project.stackSummary}
                </span>
              </summary>
              <ul className="mt-4 space-y-2 text-sm list-none p-0 m-0" style={{ color: "var(--sc-ink-soft)" }}>
                {project.highlights.map((h) => (
                  <li key={h.en}>• {h[lang]}</li>
                ))}
              </ul>
            </details>

            {project.diagram && (
              <InteractiveArchDiagram
                title={project.diagram.title}
                branches={project.diagram.branches}
              />
            )}

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="wave-target inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] text-sm font-semibold"
                style={{ backgroundColor: "var(--sc-accent)", color: "var(--sc-accent-ink)" }}
              >
                <span>{UI_COPY.projects.sourceButtonLabel[lang]}</span>
                <WaveIcon size={16}>
                  <ArrowUpRight size={16} />
                </WaveIcon>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function FeaturedProjectsSection() {
  const { lang } = usePortfolio();
  const [activeId, setActiveId] = useState<string | null>(null);
  const desktopPanelRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const activeProject = PROJECTS.find((p) => p.id === activeId) ?? null;

  useEffect(() => {
    if (!activeId) return;
    if (window.innerWidth >= 701 && desktopPanelRef.current) {
      desktopPanelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
      desktopPanelRef.current.focus({ preventScroll: true });
    }
  }, [activeId]);

  const toggleProject = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = ((e.clientX - rect.left) / Math.max(1, rect.width)) - 0.5;
    const scene = e.currentTarget.querySelector<HTMLElement>(".folder-scene");
    if (scene) {
      scene.style.setProperty("--folder-lean", `${(xRatio * 7).toFixed(2)}deg`);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    const scene = e.currentTarget.querySelector<HTMLElement>(".folder-scene");
    if (scene) {
      scene.style.setProperty("--folder-lean", "0deg");
    }
  };

  return (
    <section id="projects" data-sc-section className="section-wrap">
      <div className="space-y-4 mb-10 sm:mb-12" data-sc-cue>
        <div className="flex items-end justify-between gap-4">
          <h2 className="section-h2">
            <span className="block">{UI_COPY.projects.headingLine1[lang]}</span>
            <span className="block">{UI_COPY.projects.headingLine2[lang]}</span>
          </h2>

          <a
            href={CANDIDATE.github}
            target="_blank"
            rel="noreferrer"
            className="wave-target inline-flex items-center gap-2.5 text-base font-medium pb-1 transition hover:opacity-75"
            style={{ color: "var(--sc-ink)" }}
          >
            <span>{UI_COPY.projects.githubLabel}</span>
            <span
              className="w-8 h-8 rounded-[6px] border inline-flex items-center justify-center shrink-0"
              style={{ borderColor: "var(--sc-hairline-strong)" }}
            >
              <WaveIcon size={16}>
                <ArrowUpRight size={16} />
              </WaveIcon>
            </span>
          </a>
        </div>

        <p className="text-lg max-w-xl m-0" style={{ color: "var(--sc-ink-soft)" }}>
          {UI_COPY.projects.subtitle[lang]}
        </p>
      </div>

      <div className="project-folder-grid" data-sc-cue>
        {PROJECTS.map((project) => {
          const isOpen = activeId === project.id;
          return (
            <div key={project.id} className="project-folder-card">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls="project-details-panel"
                onClick={() => toggleProject(project.id)}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                className="project-folder"
              >
                <span className="sr-only">{project.title[lang]}</span>

                <span className="folder-scene" aria-hidden="true">
                  <span className="folder-back" />

                  {/* Paper 1: Back overview */}
                  <span className="folder-paper folder-paper-back">
                    <FileText size={16} strokeWidth={2} />
                    <span>{lang === "fr" ? "Vue d'ensemble" : "Case study overview"}</span>
                    <span className="folder-paper-lines" />
                  </span>

                  {/* Paper 2: Middle mini preview card */}
                  <span className="folder-paper folder-paper-preview">
                    <span className="folder-case-preview">
                      <span>{project.folderPreviewLines[0]}</span>
                      <strong>{project.title[lang]}</strong>
                      <span>{project.folderPreviewLines[1]}</span>
                    </span>
                  </span>

                  {/* Paper 3: Front role/impact */}
                  <span className="folder-paper folder-paper-front">
                    <FileText size={16} strokeWidth={2} />
                    <span>{lang === "fr" ? "Architecture & impact" : "Role, process & impact"}</span>
                    <span className="folder-paper-lines" />
                  </span>

                  {/* Frosted translucent front pocket */}
                  <span className="folder-front">
                    <span className="folder-front-title">{project.title[lang]}</span>
                    <span className="folder-open-icon">
                      <ArrowUpRight size={19} strokeWidth={2} />
                    </span>
                  </span>
                </span>
              </button>

              <div className="folder-caption">
                <span className="truncate">{project.stackSummary}</span>
                <button
                  type="button"
                  onClick={() => toggleProject(project.id)}
                  className="folder-caption-action shrink-0 transition hover:opacity-70"
                >
                  <span>{project.ctaLabel[lang]}</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>

              {/* Mobile inline expansion directly underneath the tapped folder */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`panel-${project.id}-mobile`}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="md:hidden project-details-panel !mt-2 !pt-5"
                  >
                    <ProjectDetailsBody project={project} onClose={() => setActiveId(null)} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Desktop/Tablet Inline Expand Panel with Motion */}
      <AnimatePresence mode="wait">
        {activeProject && (
          <motion.div
            key={activeProject.id}
            ref={desktopPanelRef}
            id="project-details-panel"
            tabIndex={-1}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block project-details-panel outline-none"
          >
            <ProjectDetailsBody project={activeProject} onClose={() => setActiveId(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
