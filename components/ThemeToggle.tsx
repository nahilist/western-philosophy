"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const { language } = useLanguage();
  const isHi = language === "hi";
  const isDay = theme === "light";

  return (
    <div
      role="group"
      aria-label={isHi ? "थीम मोड बदलें" : "Color theme switcher"}
      className={`inline-flex items-center rounded-full border border-neutral-800 bg-neutral-950 p-0.5 text-xs font-sans transition-all duration-300 hover:border-neutral-600 ${className}`}
      title={
        isDay
          ? isHi
            ? "नाइट मोड (काला पृष्ठ) चालू करें"
            : "Day Mode active — click Night for dark background"
          : isHi
          ? "डे मोड (सफ़ेद पृष्ठ) चालू करें"
          : "Night Mode active — click Day for white background"
      }
    >
      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-pressed={!isDay}
        aria-label={isHi ? "नाइट मोड" : "Night mode"}
        className="theme-btn-night flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs transition-all duration-300 cursor-pointer"
      >
        <Moon className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">{isHi ? "नाइट" : "Night"}</span>
      </button>

      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-pressed={isDay}
        aria-label={isHi ? "डे मोड" : "Day mode"}
        className="theme-btn-day flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs transition-all duration-300 cursor-pointer"
      >
        <Sun className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">{isHi ? "डे" : "Day"}</span>
      </button>
    </div>
  );
}
