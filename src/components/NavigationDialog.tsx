"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Github, Linkedin, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { CANDIDATE, UI_COPY } from "@/data/portfolio";

interface NavigationDialogProps {
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

function SplitChars({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap">
        {Array.from(text).map((ch, idx) => (
          <span
            key={`${idx}-${ch}`}
            className="nav-menu-piece"
            style={{ "--char-index": idx } as React.CSSProperties}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
    </>
  );
}

export function NavigationDialog({ triggerRef }: NavigationDialogProps) {
  const { navOpen, setNavOpen, lang, setLang } = usePortfolio();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (navOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      window.requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
    } else if (dialog.open) {
      dialog.close();
      triggerRef.current?.focus();
    }
  }, [navOpen, triggerRef]);

  const handleClose = () => {
    setNavOpen(false);
  };

  const handleAnchorClick = () => {
    setNavOpen(false);
  };

  return (
    <dialog
      ref={dialogRef}
      id="navigation-panel"
      className="nav-dialog"
      aria-label={UI_COPY.nav.openMenuLabel[lang]}
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          handleClose();
        }
      }}
    >
      <div className="h-full flex flex-col justify-between p-6 sm:p-10">
        {/* Top bar: Language switch + Close */}
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 rounded-full border border-black/15 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-3 py-1 rounded-full cursor-pointer transition ${
                lang === "en" ? "bg-[#111] text-[#fafafa]" : "text-[#555]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("fr")}
              className={`px-3 py-1 rounded-full cursor-pointer transition ${
                lang === "fr" ? "bg-[#111] text-[#fafafa]" : "text-[#555]"
              }`}
            >
              FR
            </button>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            className="inline-flex items-center gap-2.5 text-sm font-medium text-[#111] cursor-pointer group"
          >
            <SplitChars text={UI_COPY.nav.closeLabel[lang]} />
            <span className="w-9 h-9 rounded-full bg-[#111] text-[#fafafa] inline-flex items-center justify-center transition-transform group-hover:rotate-90">
              <X size={16} />
            </span>
          </button>
        </div>

        {/* Primary & Secondary Navigation */}
        <div className="space-y-8 my-auto py-4">
          <nav className="nav-menu-primary flex flex-col gap-1" aria-label="Primary">
            {UI_COPY.nav.primaryLinks.map((item) => (
              <a key={item.href} href={item.href} onClick={handleAnchorClick}>
                <SplitChars text={item.label[lang]} />
              </a>
            ))}
          </nav>

          <nav className="nav-menu-secondary flex flex-wrap gap-x-6 gap-y-2" aria-label="Secondary">
            {UI_COPY.nav.secondaryLinks.map((item) => {
              if (item.href === "#cv-download") {
                return (
                  <a
                    key={item.href}
                    href={CANDIDATE.cvFiles[lang]}
                    download={CANDIDATE.cvDownloadNames[lang]}
                    onClick={handleAnchorClick}
                    className="inline-flex items-center gap-1 font-medium underline underline-offset-4"
                  >
                    {item.label[lang]}
                    <ArrowUpRight size={14} />
                  </a>
                );
              }
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  onClick={item.external ? undefined : handleAnchorClick}
                  className="inline-flex items-center gap-1"
                >
                  {item.label[lang]}
                  {item.external && <ArrowUpRight size={14} />}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom Contact & Socials */}
        <div className="pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
          <a
            href={`mailto:${CANDIDATE.email}`}
            className="text-sm sm:text-base font-medium text-[#111] hover:underline"
          >
            {CANDIDATE.email}
          </a>
          <div className="flex items-center gap-2.5">
            <a
              href={CANDIDATE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full bg-[#111] text-[#fafafa] inline-flex items-center justify-center hover:opacity-80 transition"
            >
              <Github size={17} />
            </a>
            <a
              href={CANDIDATE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-[#111] text-[#fafafa] inline-flex items-center justify-center hover:opacity-80 transition"
            >
              <Linkedin size={17} />
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
