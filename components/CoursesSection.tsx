"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PHILOSOPHER_COURSES } from "@/data/philosophers";
import { useLanguage } from "@/context/LanguageContext";
import { cleanPhilosopherName } from "@/lib/seo/site";

type EraFilter = "all" | "antiquity" | "early_modern" | "enlightenment" | "contemporary";

interface FilterTab {
  id: EraFilter;
  labelKey: "all" | "antiquity" | "earlyModern" | "enlightenment" | "contemporary";
  count: number;
}

const EPOCH_MAP: Record<string, EraFilter> = {
  socrates: "antiquity",
  plato: "antiquity",
  aristotle: "antiquity",
  machiavelli: "early_modern",
  descartes: "early_modern",
  spinoza: "early_modern",
  hume: "enlightenment",
  kant: "enlightenment",
  hegel: "enlightenment",
  schopenhauer: "contemporary",
  marx: "contemporary",
  nietzsche: "contemporary",
  russell: "contemporary",
  camus: "contemporary",
};

export default function CoursesSection() {
  const { t, language, getPhilosopherData } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<EraFilter>("all");

  const filterTabs: FilterTab[] = useMemo(
    () => [
      { id: "all", labelKey: "all", count: PHILOSOPHER_COURSES.length },
      { id: "antiquity", labelKey: "antiquity", count: 3 },
      { id: "early_modern", labelKey: "earlyModern", count: 3 },
      { id: "enlightenment", labelKey: "enlightenment", count: 3 },
      { id: "contemporary", labelKey: "contemporary", count: 5 },
    ],
    []
  );

  const displayedPhilosophers = useMemo(() => {
    if (activeFilter === "all") return PHILOSOPHER_COURSES;
    return PHILOSOPHER_COURSES.filter((p) => EPOCH_MAP[p.id] === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="courses"
      className="w-full bg-black text-white py-24 sm:py-32 px-5 sm:px-10 lg:px-16 xl:px-20 2xl:px-28 border-b border-neutral-900 relative"
    >
      {/* Precision Corner Crosshairs */}
      <span className="absolute top-4 left-6 sm:left-12 font-mono text-neutral-400 text-xs select-none pointer-events-none">+</span>
      <span className="absolute top-4 right-6 sm:right-12 font-mono text-neutral-400 text-xs select-none pointer-events-none">+</span>

      <div className="max-w-7xl w-full mx-auto space-y-12 sm:space-y-16">
        {/* Section Heading */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-neutral-800" />
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-400 font-semibold">
              {t.canon.tag}
            </span>
            <span className="w-8 h-px bg-neutral-800" />
          </div>

          <h2 className="font-serif-classic text-3xl sm:text-5xl font-normal tracking-[0.16em] text-white uppercase">
            {t.canon.title}
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 max-w-prose mx-auto leading-relaxed">
            {t.canon.subtitle}
          </p>
        </div>

        {/* Era Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 border-y border-neutral-900/80 py-4 max-w-4xl mx-auto">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 sm:px-5 py-2 text-xs sm:text-sm tracking-[0.06em] font-medium transition-all duration-300 cursor-pointer flex items-center gap-2 rounded-full ${
                  isActive
                    ? "bg-white text-black font-semibold shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                    : "text-neutral-300 hover:text-white hover:bg-neutral-950 border border-neutral-900 hover:border-neutral-700"
                }`}
              >
                <span>{t.canon[tab.labelKey]}</span>
                <span
                  className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-black text-white" : "text-neutral-400"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Philosophical Canon Cards: Small Avatar, Single Name, Era Tag & Punchy 1-Line Tagline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {displayedPhilosophers.map((item) => {
            const pData = getPhilosopherData(item);
            const displayName = language === "hi" ? pData.name : cleanPhilosopherName(pData.name);
            const eraLabel = pData.era.split("(")[0].trim();

            return (
              <Link
                key={item.id}
                href={`/course/${item.id}`}
                className="group flex flex-col justify-between gap-4 p-5 sm:p-6 bg-neutral-950/70 hover:bg-neutral-900/70 border border-neutral-800/90 hover:border-neutral-500 transition-all duration-300 cursor-pointer rounded-sm"
              >
                {/* Header: Small Portrait Avatar + Single Thinker Name + Era Tag */}
                <div className="flex items-start gap-4">
                  <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-neutral-700 bg-black shrink-0">
                    <Image
                      src={item.image}
                      alt={displayName}
                      fill
                      sizes="56px"
                      className="object-cover object-top grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <h3 className="font-serif-classic text-base sm:text-lg font-semibold tracking-wide text-white group-hover:text-neutral-100 leading-snug">
                      {displayName}
                    </h3>
                    <span className="inline-block font-mono text-[11px] text-neutral-400 bg-black/80 border border-neutral-800 px-2 py-0.5 rounded">
                      {eraLabel}
                    </span>
                  </div>
                </div>

                {/* Punchy 1-Line Real-World Tagline */}
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-prose">
                  {pData.tagline}
                </p>

                {/* Subtle Action Cue */}
                <div className="pt-2 border-t border-neutral-900 flex items-center justify-between text-xs text-neutral-400 group-hover:text-white transition-colors">
                  <span className="font-mono tracking-wider">{t.canon.openDossier}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

