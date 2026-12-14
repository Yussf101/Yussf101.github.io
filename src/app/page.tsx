"use client";

import React, { useRef } from "react";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceTimelineSection } from "@/components/ExperienceTimelineSection";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { FloatingHeader } from "@/components/FloatingHeader";
import { HeroBioComposite } from "@/components/HeroBioComposite";
import { InteractiveFooter } from "@/components/InteractiveFooter";
import { NavigationDialog } from "@/components/NavigationDialog";
import { TechStackSection } from "@/components/TechStackSection";
import { usePortfolio } from "@/context/PortfolioContext";
import { UI_COPY } from "@/data/portfolio";
import { useScrollCraft } from "@/hooks/useScrollCraft";

export default function HomePage() {
  const { lang } = usePortfolio();
  const { wordmarkAngle, footerOverlapTucked, timelineProgress } = useScrollCraft();
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <a href="#main" className="skip-link">
        {UI_COPY.skipToMain[lang]}
      </a>

      <FloatingHeader
        wordmarkAngle={wordmarkAngle}
        tucked={footerOverlapTucked}
        triggerRef={menuTriggerRef}
      />

      <NavigationDialog triggerRef={menuTriggerRef} />

      <main id="main">
        <HeroBioComposite />
        <TechStackSection />
        <FeaturedProjectsSection />
        <ExperienceTimelineSection timelineProgress={timelineProgress} />
        <ContactSection />
      </main>

      <InteractiveFooter />
    </>
  );
}
