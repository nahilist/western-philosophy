"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import AuthSplitCard, { AuthView } from "@/components/AuthSplitCard";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

function AuthPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";

  const modeParam = searchParams.get("mode");
  const initialView: AuthView =
    modeParam === "login" || modeParam === "signup" || modeParam === "forgot"
      ? modeParam
      : "signup";

  const nextParam = searchParams.get("next");
  const nextPath =
    nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//")
      ? nextParam
      : "/account";

  useEffect(() => {
    if (user) {
      router.replace(nextPath);
    }
  }, [user, nextPath, router]);

  return (
    <main className="theme-preserve-dark relative min-h-screen bg-[#0b0f17] text-white flex flex-col justify-between px-4 py-6 sm:px-8 sm:py-10 overflow-hidden">
      {/* Atmospheric Backdrop Gradient & Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(74,143,231,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.05),transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15 [background-image:linear-gradient(to_right,#263042_1px,transparent_1px),linear-gradient(to_bottom,#263042_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_60%,transparent_100%)]"
      />

      {/* Minimal Top Bar */}
      <header className="relative z-10 max-w-[980px] w-full mx-auto flex items-center justify-between pb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-neutral-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          <span>{isHi ? "अकादमी पर लौटें" : "Return to Academy"}</span>
        </Link>

        <Link
          href="/"
          className="flex items-center gap-1.5 tracking-[0.25em] text-xs sm:text-sm font-serif-classic font-bold text-white/90 hover:text-white transition-opacity"
        >
          <span>PHILOSOPHY</span>
          <span className="text-sky-400 font-light">Φ</span>
        </Link>
      </header>

      {/* Centered Animated Split-Card */}
      <section className="relative z-10 flex-1 flex items-center justify-center py-2">
        <AuthSplitCard key={initialView} initialView={initialView} redirectTo={nextPath} />
      </section>

      {/* Subtle Footer Tag */}
      <footer className="relative z-10 max-w-[980px] w-full mx-auto pt-4 text-center text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-500">
        {isHi
          ? "पाश्चात्य दर्शन अकादमी • सुरक्षित विद्वान अभिलेख"
          : "Western Philosophy Academy • Encrypted Scholar Codex"}
      </footer>
    </main>
  );
}

export default function AuthPage() {
  return (
    <AuthProvider>
      <Suspense fallback={<div className="min-h-screen bg-[#0b0f17]" />}>
        <AuthPageContent />
      </Suspense>
    </AuthProvider>
  );
}
