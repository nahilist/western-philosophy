"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface CreationBannerProps {
  onJoinClick?: () => void;
}

export default function CreationBanner({ onJoinClick }: CreationBannerProps) {
  const { t, language } = useLanguage();
  const isHi = language === "hi";

  return (
    <section className="relative w-full bg-black text-white py-20 sm:py-28 px-6 sm:px-12 lg:px-20 border-b border-neutral-900 overflow-hidden">
      {/* Subtle Minimalist Geometric Background Rings */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="w-[340px] sm:w-[480px] h-[340px] sm:h-[480px] rounded-full border border-white/[0.06]" />
        <div className="absolute w-[240px] sm:w-[340px] h-[240px] sm:h-[340px] rounded-full border border-dashed border-white/[0.08]" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center space-y-8">
        {/* Authentic Kant Portrait in Minimalist Geometric Frame */}
        <Link
          href="/course/kant"
          className="group relative flex items-center justify-center"
          title="Explore Immanuel Kant"
        >
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full p-2 border border-white/25 group-hover:border-white/60 transition-colors">
            <div className="relative w-full h-full rounded-full overflow-hidden border border-neutral-800 bg-neutral-950">
              <Image
                src="/images/kant.webp"
                alt="Portrait of Immanuel Kant"
                fill
                sizes="(max-width: 640px) 128px, 160px"
                className="object-cover object-top grayscale contrast-125 brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
            </div>
          </div>
        </Link>

        {/* Kant's Authentic Enlightenment Motto */}
        <div className="space-y-4 max-w-prose">
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-400 block">
            {isHi ? "प्रबोधन का आदर्श वाक्य • 1784" : "The Enlightenment Motto • 1784"}
          </span>

          <h2 className="font-serif-classic text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[0.06em] text-white leading-snug">
            &ldquo;{t.creation.quote}&rdquo;
          </h2>

          <p className="font-serif-classic text-sm sm:text-base tracking-[0.18em] text-neutral-300 font-medium">
            — {t.creation.author}
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-1">
          <button
            type="button"
            onClick={onJoinClick}
            className="px-9 py-3 bg-white text-black font-serif-classic text-xs sm:text-sm font-bold tracking-[0.2em] uppercase hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
          >
            {t.creation.joinBtn}
          </button>

          <Link
            href="/course/kant"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-neutral-300 hover:text-white tracking-wider transition-colors"
          >
            <span>{isHi ? "कांट का दर्शन पढ़ें" : "Read Kant in Simple Words"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
