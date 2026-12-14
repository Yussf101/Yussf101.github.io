"use client";

import React, { useCallback, useRef, useState } from "react";
import { ContactSection } from "@/components/ContactSection";
import { DeployIntro } from "@/components/DeployIntro";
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
  const { wordmarkAngle, footerOverlapTucked } = useScrollCraft();
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [introActive, setIntroActive] = useState(true);
  const [scrambleTrigger, setScrambleTrigger] = useState(0);

  const handleIntroComplete = useCallback(() => {
    setIntroActive(false);
    setScrambleTrigger((n) => n + 1);
  }, []);

  return (
    <>
      <DeployIntro active={introActive} onComplete={handleIntroComplete} />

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
        <HeroBioComposite scrambleTrigger={scrambleTrigger} />
        <TechStackSection />
        <FeaturedProjectsSection />
        <ExperienceTimelineSection />
        <ContactSection />
      </main>

      <InteractiveFooter />
    </>
  );
}
