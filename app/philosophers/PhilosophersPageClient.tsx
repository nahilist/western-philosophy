"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Home, Search, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import { AuthProvider } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { PHILOSOPHER_COURSES } from "@/data/philosophers";
import { cleanPhilosopherName } from "@/lib/seo/site";

type EraFilter = "all" | "antiquity" | "early_modern" | "enlightenment" | "contemporary";

const ERA_BY_ID: Record<string, Exclude<EraFilter, "all">> = {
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

function PhilosophersContent() {
  const { t, language, getPhilosopherData } = useLanguage();
  const isHi = language === "hi";
  const [query, setQuery] = useState("");
  const [activeEra, setActiveEra] = useState<EraFilter>("all");

  const eraTabs: { id: EraFilter; label: string; count: number }[] = useMemo(
    () => [
      { id: "all", label: t.canon.all, count: PHILOSOPHER_COURSES.length },
      {
        id: "antiquity",
        label: t.canon.antiquity,
        count: PHILOSOPHER_COURSES.filter((c) => ERA_BY_ID[c.id] === "antiquity").length,
      },
      {
        id: "early_modern",
        label: t.canon.earlyModern,
        count: PHILOSOPHER_COURSES.filter((c) => ERA_BY_ID[c.id] === "early_modern").length,
      },
      {
        id: "enlightenment",
        label: t.canon.enlightenment,
        count: PHILOSOPHER_COURSES.filter((c) => ERA_BY_ID[c.id] === "enlightenment").length,
      },
      {
        id: "contemporary",
        label: t.canon.contemporary,
        count: PHILOSOPHER_COURSES.filter((c) => ERA_BY_ID[c.id] === "contemporary").length,
      },
    ],
    [t.canon]
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return PHILOSOPHER_COURSES.filter((course) => {
      if (activeEra !== "all" && ERA_BY_ID[course.id] !== activeEra) return false;
      if (!normalizedQuery) return true;
      const pData = getPhilosopherData(course);
      const haystack = [
        course.name,
        pData.name,
        pData.title,
        pData.school,
        pData.tagline,
        pData.era,
        ...course.keyConcepts.map((c) => c.name),
        ...course.seminalWorks.map((w) => w.title),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activeEra, normalizedQuery, getPhilosopherData]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 pt-22 sm:pt-24 pb-20 px-4 sm:px-6 lg:px-8 w-full max-w-6xl mx-auto space-y-6">
        {/* Compact Editorial Header + Integrated Search */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-white/[0.08]">
          <div className="space-y-2.5">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-neutral-400">
              <Link href="/" className="inline-flex items-center gap-1 hover:text-white transition-colors">
                <Home className="w-3.5 h-3.5" />
                <span>{isHi ? "होम" : "Home"}</span>
              </Link>
              <ChevronRight className="w-3 h-3 text-neutral-600" />
              <span className="text-neutral-200 font-medium">
                {isHi ? "दार्शनिक" : "Philosophers"}
              </span>
            </nav>

            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
              {isHi ? "पाश्चात्य दार्शनिक" : "Western Philosophers"}
            </h1>

            <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
              {isHi
                ? "2,500 वर्षों के 14 प्रमुख चिंतक — जीवनियां, मुख्य विचार और मूल ग्रंथ।"
                : "14 canonical thinkers across 2,500 years — biographies, core ideas, and primary texts."}
            </p>
          </div>

          <div className="relative flex items-center w-full md:w-80 shrink-0">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              role="searchbox"
              inputMode="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isHi ? "नाम, विचार या ग्रंथ खोजें..." : "Search thinker, school, or work..."
              }
              aria-label={isHi ? "दार्शनिक खोजें" : "Search philosophers"}
              className="w-full rounded-full bg-white/[0.04] border border-white/[0.1] pl-10 pr-9 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/[0.3] focus:bg-white/[0.06] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={isHi ? "खोज साफ़ करें" : "Clear search"}
                className="absolute right-2.5 p-1 rounded-full text-neutral-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </header>

        {/* Single-Row Era Filter Chips & Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={isHi ? "कालखंड के अनुसार फ़िल्टर" : "Filter by philosophical era"}
            className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5"
          >
            {eraTabs.map((tab) => {
              const selected = activeEra === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveEra(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                    selected
                      ? "bg-white text-black font-medium"
                      : "bg-white/[0.04] text-neutral-300 border border-white/[0.08] hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[11px] tabular-nums ${selected ? "opacity-75" : "text-neutral-500"}`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-neutral-400 tabular-nums shrink-0">
            {isHi
              ? `${filtered.length} / ${PHILOSOPHER_COURSES.length} चिंतक`
              : `${filtered.length} of ${PHILOSOPHER_COURSES.length} thinkers`}
          </p>
        </div>

        {/* Google / Meta Horizontal Profile Directory Cards (Uncropped 3:4 Portraits) */}
        <section aria-labelledby="philosopher-directory">
          <h2 id="philosopher-directory" className="sr-only">
            {isHi ? "दार्शनिक निर्देशिका" : "Philosopher directory"}
          </h2>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.015] p-12 text-center space-y-3">
              <p className="text-sm text-neutral-300">
                {isHi
                  ? `“${query}” के लिए कोई दार्शनिक नहीं मिला।`
                  : `No thinkers matched “${query}”.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveEra("all");
                }}
                className="px-4 py-2 rounded-full bg-white text-black text-xs font-medium hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                {isHi ? "फ़िल्टर हटाएं" : "Reset filters"}
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((course) => {
                const pData = getPhilosopherData(course);
                const displayName =
                  language === "hi" ? pData.name : cleanPhilosopherName(pData.name);
                const eraDates = pData.era.split("(")[0].trim();
                const primaryConcept = course.keyConcepts[0]?.name;

                return (
                  <li key={course.id}>
                    <Link
                      href={`/course/${course.id}`}
                      className="group h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.045] hover:border-white/[0.18] transition-all duration-200 p-4 sm:p-5 flex items-stretch gap-4 sm:gap-5"
                    >
                      {/* Natural 3:4 Portrait Frame — never slices heads/beards */}
                      <div className="theme-preserve-dark relative w-24 sm:w-28 aspect-[3/4] rounded-xl overflow-hidden bg-neutral-950 ring-1 ring-white/[0.1] shrink-0 self-center">
                        <Image
                          src={course.image}
                          alt={`Portrait of ${displayName}`}
                          fill
                          sizes="(max-width: 640px) 96px, 112px"
                          className="object-cover object-[50%_18%] group-hover:scale-[1.04] transition-transform duration-300"
                        />
                      </div>

                      {/* Scannable Editorial Content */}
                      <div className="min-w-0 flex-1 flex flex-col justify-between gap-3 py-0.5">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-400">
                            <span className="font-medium tabular-nums truncate">{eraDates}</span>
                            <span className="shrink-0">{pData.simpleWords.readTime}</span>
                          </div>

                          <h3 className="text-base sm:text-lg font-semibold tracking-tight text-white leading-snug">
                            {displayName}
                          </h3>

                          <p className="text-xs font-medium text-neutral-400 truncate">
                            {pData.school}
                          </p>

                          <p className="text-[13.5px] text-neutral-300 leading-relaxed line-clamp-2 pt-0.5">
                            {pData.tagline}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2 text-xs">
                          {primaryConcept ? (
                            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] text-[11px] font-medium text-neutral-300 truncate max-w-[190px]">
                              {primaryConcept}
                            </span>
                          ) : (
                            <span className="text-neutral-400">
                              {course.modules.length} {isHi ? "अध्याय" : "modules"}
                            </span>
                          )}

                          <span className="inline-flex items-center gap-1 font-medium text-neutral-300 group-hover:text-white transition-colors shrink-0">
                            <span>{isHi ? "गाइड पढ़ें" : "Read guide"}</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>

      <Footer />
      <AuthModal />
    </div>
  );
}

export default function PhilosophersPageClient() {
  return (
    <AuthProvider>
      <PhilosophersContent />
    </AuthProvider>
  );
}
