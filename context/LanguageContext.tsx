"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Language, UI_TRANSLATIONS, PHILOSOPHER_TRANSLATIONS, PhilosopherTranslation } from "@/data/translations";
import { PhilosopherCourse, SimpleWordsGuide } from "@/data/philosophers";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: typeof UI_TRANSLATIONS.en;
  getPhilosopherData: (course: PhilosopherCourse) => {
    name: string;
    title: string;
    tagline: string;
    era: string;
    school: string;
    quote: string;
    overview: string;
    simpleWords: SimpleWordsGuide;
  };
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  // Read saved preference on mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedLang = localStorage.getItem("preferred_language") as Language | null;
        if (savedLang === "hi" || savedLang === "en") {
          setLanguageState(savedLang);
          document.documentElement.lang = savedLang;
        }
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      document.documentElement.lang = lang;
      localStorage.setItem("preferred_language", lang);

      // Set cookie for both client and potential server/Google hooks
      document.cookie = `preferred_lang=${lang}; path=/; max-age=31536000; SameSite=Lax`;
      document.cookie = `googtrans=/en/${lang}; path=/; SameSite=Lax`;

      // Trigger Google Translate dropdown if available in DOM
      const selectElem = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (selectElem && selectElem.value !== lang) {
        selectElem.value = lang;
        selectElem.dispatchEvent(new Event("change"));
      }
    } catch {
      // Ignore cookie errors
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "en" ? "hi" : "en");
  }, [language, setLanguage]);

  // Translate helper for philosopher
  const getPhilosopherData = useCallback(
    (course: PhilosopherCourse) => {
      if (language === "hi") {
        const hiTrans: PhilosopherTranslation | undefined = PHILOSOPHER_TRANSLATIONS[course.id];
        if (hiTrans) {
          return {
            name: hiTrans.name,
            title: hiTrans.title,
            tagline: hiTrans.tagline,
            era: hiTrans.era,
            school: hiTrans.school,
            quote: hiTrans.quote,
            overview: hiTrans.overview,
            simpleWords: hiTrans.simpleWords,
          };
        }
      }
      return {
        name: course.name,
        title: course.title,
        tagline: course.tagline,
        era: course.era,
        school: course.school,
        quote: course.quote,
        overview: course.overview,
        simpleWords: course.simpleWords,
      };
    },
    [language]
  );

  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        getPhilosopherData,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

