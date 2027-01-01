"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download, Github, Linkedin, Menu, Moon, Sun, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { CANDIDATE, UI_COPY } from "@/data/portfolio";
import { withBasePath } from "@/lib/basePath";
import { WaveIcon } from "./WaveIcon";

interface FloatingHeaderProps {
  wordmarkAngle: number;
  tucked: boolean;
}

export function FloatingHeader({ wordmarkAngle, tucked }: FloatingHeaderProps) {
  const { theme, toggleTheme, lang, toggleLang } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const headerRef = useRef<HTMLElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);

  const navLinks = [
    { href: "#biography", label: UI_COPY.nav.primaryLinks[1].label[lang] },
    { href: "#skills", label: UI_COPY.nav.secondaryLinks[0].label[lang] },
    { href: "#projects", label: UI_COPY.nav.primaryLinks[0].label[lang] },
    { href: "#experience", label: UI_COPY.nav.secondaryLinks[1].label[lang] },
    { href: "#contact", label: UI_COPY.nav.primaryLinks[2].label[lang] },
  ];

  const cvLabel = UI_COPY.nav.secondaryLinks[2].label[lang];

  useEffect(() => {
    const ids = ["top", "biography", "skills", "projects", "experience", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id;
        if (topId === "top") {
          setActiveHref("");
        } else if (topId) {
          setActiveHref(`#${topId}`);
        }
      },
      { rootMargin: "-24% 0px -52% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        mobileTriggerRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (tucked && mobileOpen) setMobileOpen(false);
  }, [tucked, mobileOpen]);

  const cvButton = (
    <a
      href={withBasePath(CANDIDATE.cvFiles[lang])}
      download={CANDIDATE.cvDownloadNames[lang]}
      className="header-cv-btn"
      aria-label={cvLabel}
      title={cvLabel}
    >
      <Download size={13} strokeWidth={2.2} aria-hidden="true" />
      <span>CV</span>
    </a>
  );

  const langButton = (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={lang === "en" ? "Passer en français" : "Switch to English"}
      className="header-lang-btn"
    >
      {lang.toUpperCase()}
    </button>
  );

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle wave-target"
      aria-pressed={theme === "dark"}
      aria-label={
        theme === "dark"
          ? UI_COPY.nav.themeDarkLabel[lang]
          : UI_COPY.nav.themeLightLabel[lang]
      }
    >
      <WaveIcon size={18}>
        {theme === "dark" ? <Sun size={18} strokeWidth={2} /> : <Moon size={18} strokeWidth={2} />}
      </WaveIcon>
    </button>
  );

  const mobileTrigger = (
    <button
      ref={mobileTriggerRef}
      type="button"
      onClick={() => setMobileOpen((open) => !open)}
      className="header-mobile-trigger"
      aria-expanded={mobileOpen}
      aria-controls="header-mobile-nav"
      aria-label={mobileOpen ? UI_COPY.nav.closeLabel[lang] : UI_COPY.nav.openMenuLabel[lang]}
    >
      {mobileOpen ? <X size={18} strokeWidth={2.2} /> : <Menu size={18} strokeWidth={2.2} />}
    </button>
  );

  return (
    <header ref={headerRef} className={`site-header site-header--dual${tucked ? " is-tucked" : ""}`}>
      <div className="header-dual-wrap">
        {/* Left island: Identity + Navigation + CV CTA */}
        <div className="header-inner header-pill-nav">
          <a href="#top" className="wordmark" aria-label={CANDIDATE.fullName}>
            <span
              className="wordmark-text"
              style={{ transform: `rotate(${wordmarkAngle.toFixed(2)}deg)` }}
            >
              {CANDIDATE.shortName}
            </span>
          </a>

          <nav
            className="header-nav"
            aria-label={lang === "fr" ? "Navigation principale" : "Primary navigation"}
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`header-nav-link${activeHref === item.href ? " is-active" : ""}`}
                aria-current={activeHref === item.href ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}

            <span className="header-divider" aria-hidden="true" />
            {cvButton}
          </nav>

          {/* Shown only on narrow/mobile viewports where the right utility island hides */}
          <div className="header-controls header-mobile-only-controls">
            {langButton}
            {themeButton}
            {mobileTrigger}
          </div>
        </div>

        {/* Right island (desktop): Language & Theme preferences only */}
        <div className="header-inner header-pill-utility">
          {langButton}
          {themeButton}
        </div>
      </div>

      {/* Compact inline dropdown tray for narrow / mobile viewports (<= 860px) */}
      {mobileOpen ? (
        <nav
          id="header-mobile-nav"
          className="header-mobile-tray"
          aria-label={lang === "fr" ? "Navigation mobile" : "Mobile navigation"}
        >
          <div className="header-mobile-links">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`header-mobile-link${activeHref === item.href ? " is-active" : ""}`}
                aria-current={activeHref === item.href ? "location" : undefined}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="header-mobile-actions">
            <a
              href={withBasePath(CANDIDATE.cvFiles[lang])}
              download={CANDIDATE.cvDownloadNames[lang]}
              className="header-cv-btn"
              onClick={() => setMobileOpen(false)}
            >
              <Download size={13} strokeWidth={2.2} aria-hidden="true" />
              <span>{cvLabel}</span>
            </a>

            <div className="flex items-center gap-2">
              <a
                href={CANDIDATE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="header-social-link"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href={CANDIDATE.github}
                target="_blank"
                rel="noreferrer"
                className="header-social-link"
                aria-label="GitHub"
              >
                <Github size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
