"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Language } from "@/data/portfolio";

export type ThemeMode = "light" | "dark";

interface PortfolioContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  lang: Language;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  navOpen: boolean;
  setNavOpen: (open: boolean) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [lang, setLangState] = useState<Language>("en");
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    try {
      const domTheme = document.documentElement.dataset.theme;
      if (domTheme === "dark" || domTheme === "light") {
        setTheme(domTheme);
      } else {
        const storedTheme = window.localStorage.getItem("portfolio-theme");
        if (storedTheme === "dark" || storedTheme === "light") {
          setTheme(storedTheme);
          document.documentElement.dataset.theme = storedTheme;
        }
      }

      const storedLang = window.localStorage.getItem("portfolio-lang");
      if (storedLang === "fr" || storedLang === "en") {
        setLangState(storedLang);
        document.documentElement.lang = storedLang;
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem("portfolio-theme", next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("portfolio-lang", next);
    } catch {
      // ignore
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "fr" : "en");
  }, [lang, setLang]);

  return (
    <PortfolioContext.Provider
      value={{ theme, toggleTheme, lang, setLang, toggleLang, navOpen, setNavOpen }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
