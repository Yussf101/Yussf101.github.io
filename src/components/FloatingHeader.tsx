"use client";

import React from "react";
import { Ellipsis, Moon, Sun } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { CANDIDATE, UI_COPY } from "@/data/portfolio";
import { WaveIcon } from "./WaveIcon";

interface FloatingHeaderProps {
  wordmarkAngle: number;
  tucked: boolean;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function FloatingHeader({ wordmarkAngle, tucked, triggerRef }: FloatingHeaderProps) {
  const { theme, toggleTheme, lang, toggleLang, navOpen, setNavOpen } = usePortfolio();

  return (
    <header className={`site-header${tucked ? " is-tucked" : ""}`}>
      <div className="header-inner">
        <a href="#top" className="wordmark" aria-label={CANDIDATE.fullName}>
          <span
            className="wordmark-text"
            style={{ transform: `rotate(${wordmarkAngle.toFixed(2)}deg)` }}
          >
            {CANDIDATE.shortName}
          </span>
        </a>

        <div className="flex items-center gap-1.5">
          {/* Compact EN / FR toggle inside the floating capsule */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === "en" ? "Passer en français" : "Switch to English"}
            className="px-2.5 py-1.5 rounded-md text-xs font-semibold tracking-wide cursor-pointer border border-white/15 text-[#f8f7f4] hover:bg-white/10 transition"
          >
            {lang.toUpperCase()}
          </button>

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

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setNavOpen(true)}
            className="nav-menu-trigger wave-target"
            aria-expanded={navOpen}
            aria-controls="navigation-panel"
            aria-label={UI_COPY.nav.openMenuLabel[lang]}
          >
            <WaveIcon size={20}>
              <Ellipsis size={20} strokeWidth={2.2} />
            </WaveIcon>
          </button>
        </div>
      </div>
    </header>
  );
}
