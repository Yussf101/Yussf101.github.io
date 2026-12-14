"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { CANDIDATE, UI_COPY } from "@/data/portfolio";
import { buildMailtoHref } from "@/lib/motionMath";
import { WaveIcon } from "./WaveIcon";

export function ContactSection() {
  const { lang } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formStatus, setFormStatus] = useState<string>("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE.email);
    } catch {
      // Fallback ignored if clipboard blocked
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !isValidEmail || !message.trim()) {
      setFormStatus(UI_COPY.contact.formMissingError[lang]);
      return;
    }

    const href = buildMailtoHref({
      to: CANDIDATE.email,
      name,
      email,
      message,
      lang,
    });
    setFormStatus(UI_COPY.contact.formOpenedStatus[lang]);
    window.location.href = href;
  };

  return (
    <section id="contact" data-sc-section className="section-wrap">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-6" data-sc-cue>
          <h2 className="section-h2">{UI_COPY.contact.heading[lang]}</h2>

          <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--sc-ink-soft)" }}>
            {UI_COPY.contact.subtitle[lang]}
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CANDIDATE.email}`}
                className="inline-flex items-center gap-1.5 text-lg sm:text-xl font-semibold tracking-[-0.02em] hover:underline"
                style={{ color: "var(--sc-ink)" }}
              >
                <span>{CANDIDATE.email}</span>
                <ArrowUpRight size={18} />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={UI_COPY.contact.copyEmailAria[lang]}
                className="wave-target w-11 h-11 rounded-lg border inline-flex items-center justify-center cursor-pointer transition"
                style={{
                  borderColor: "var(--line)",
                  backgroundColor: "var(--sc-surface)",
                  color: "var(--sc-ink)",
                }}
              >
                <WaveIcon size={18}>
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </WaveIcon>
              </button>
            </div>

            <span
              role="status"
              aria-live="polite"
              className="block min-h-[20px] text-xs font-medium"
              style={{ color: "var(--sc-ink-soft)" }}
            >
              {copied ? UI_COPY.contact.copiedMessage[lang] : ""}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <a
              href={CANDIDATE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="wave-target inline-flex items-center gap-2 text-sm font-medium hover:underline"
              style={{ color: "var(--sc-ink)" }}
            >
              <Linkedin size={17} />
              <span>LinkedIn</span>
              <WaveIcon size={15}>
                <ArrowUpRight size={15} />
              </WaveIcon>
            </a>

            <a
              href={CANDIDATE.github}
              target="_blank"
              rel="noreferrer"
              className="wave-target inline-flex items-center gap-2 text-sm font-medium hover:underline"
              style={{ color: "var(--sc-ink)" }}
            >
              <Github size={17} />
              <span>GitHub</span>
              <WaveIcon size={15}>
                <ArrowUpRight size={15} />
              </WaveIcon>
            </a>
          </div>
        </div>

        {/* Right Column: Underline-only Draft Form */}
        <form onSubmit={handleSubmit} className="contact-form lg:col-span-7 space-y-8" data-sc-cue noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <label className="block space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sc-ink-soft)" }}>
                {UI_COPY.contact.formNameLabel[lang]}
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={UI_COPY.contact.formNamePlaceholder[lang]}
                className="contact-input"
                required
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sc-ink-soft)" }}>
                {UI_COPY.contact.formEmailLabel[lang]}
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={UI_COPY.contact.formEmailPlaceholder[lang]}
                className="contact-input"
                required
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sc-ink-soft)" }}>
              {UI_COPY.contact.formMsgLabel[lang]}
            </span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={UI_COPY.contact.formMsgPlaceholder[lang]}
              className="contact-input resize-y"
              required
            />
          </label>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="draft-button wave-target inline-flex items-center gap-2.5 min-h-[56px] px-[22px] py-4 rounded-[6px] text-[15px] font-semibold tracking-[-0.015em] cursor-pointer transition hover:opacity-90"
              style={{ backgroundColor: "var(--sc-ink)", color: "var(--sc-canvas)" }}
            >
              <span>{UI_COPY.contact.formSubmit[lang]}</span>
              <WaveIcon size={17}>
                <ArrowUpRight size={17} />
              </WaveIcon>
            </button>

            {formStatus && (
              <p role="status" aria-live="polite" className="text-xs sm:text-sm" style={{ color: "var(--sc-ink-soft)" }}>
                {formStatus}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
