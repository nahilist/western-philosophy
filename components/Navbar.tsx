"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  ChevronDown,
  User,
  BookOpen,
  Bookmark,
  PenLine,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { NavbarLanguageTranslator } from "@/components/LanguageTranslator";
import ScrollGauge from "@/components/ScrollGauge";

interface NavbarProps {
  onOpenAbout?: () => void;
  onOpenDailyWisdom?: () => void;
  onOpenDilemma?: () => void;
}

export default function Navbar({
  onOpenAbout: _onOpenAbout,
  onOpenDailyWisdom: _onOpenDailyWisdom,
  onOpenDilemma: _onOpenDilemma,
}: NavbarProps) {
  void _onOpenAbout;
  void _onOpenDailyWisdom;
  void _onOpenDilemma;

  const pathname = usePathname();
  const { user, openAuthModal, logout } = useAuth();
  const { t, language } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const isHi = language === "hi";
  const isDay = theme === "light";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const accountMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen && !accountMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setAccountMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [mobileMenuOpen, accountMenuOpen]);

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  const toggleSound = () => {
    if (audioPlaying) {
      audioCtxRef.current?.close().catch(() => {});
      audioCtxRef.current = null;
      setAudioPlaying(false);
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(108, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      audioCtxRef.current = audioCtx;
      setAudioPlaying(true);
    } catch {
      setAudioPlaying(false);
    }
  };

  const navItems = [
    { href: "/#home", label: t.nav.home, active: pathname === "/" },
    {
      href: "/philosophers",
      label: t.nav.thinkers,
      active: pathname.startsWith("/philosophers") || pathname.startsWith("/course"),
    },
    { href: "/#matrix", label: t.nav.mindMap, active: false },
    { href: "/about", label: t.nav.about, active: pathname === "/about" },
    { href: "/contact", label: t.nav.contact, active: pathname === "/contact" },
  ];

  const userInitial = (user?.name?.trim().charAt(0) || "A").toUpperCase();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-14 sm:h-16 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled ? "ios-glass-nav-scrolled" : "ios-glass-nav"
      }`}
    >
      <ScrollGauge />
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-white hover:opacity-80 transition-opacity shrink-0"
        >
          <span className="font-serif-classic text-[15px] font-semibold tracking-[0.2em]">
            PHILOSOPHY
          </span>
          <span className="text-neutral-400 group-hover:text-white transition-colors text-base font-light">
            Φ
          </span>
        </Link>

        {/* Desktop Primary Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`px-3.5 py-1.5 rounded-full text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                item.active
                  ? "text-white bg-white/[0.09]"
                  : "text-neutral-400 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Utility Cluster + Identity CTA */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            title={audioPlaying ? "Silence Ambience" : "Enable Ambient Resonance"}
            aria-label={audioPlaying ? "Silence Ambience" : "Enable Ambient Resonance"}
            aria-pressed={audioPlaying}
            className={`hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors cursor-pointer ${
              audioPlaying
                ? "text-white bg-white/[0.1]"
                : "text-neutral-400 hover:text-white hover:bg-white/[0.07]"
            }`}
          >
            {audioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            title={
              isDay
                ? isHi
                  ? "नाइट मोड चालू करें"
                  : "Switch to Night Mode"
                : isHi
                ? "डे मोड चालू करें"
                : "Switch to Day Mode"
            }
            aria-label={
              isDay
                ? isHi
                  ? "नाइट मोड चालू करें"
                  : "Switch to Night Mode"
                : isHi
                ? "डे मोड चालू करें"
                : "Switch to Day Mode"
            }
            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-neutral-400 hover:text-white hover:bg-white/[0.07] transition-colors cursor-pointer"
          >
            {isDay ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <NavbarLanguageTranslator />

          <span aria-hidden="true" className="hidden sm:block h-4 w-px bg-white/[0.12] mx-1" />

          {user ? (
            <div ref={accountMenuRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setAccountMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={accountMenuOpen}
                className={`inline-flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full border text-[13px] font-medium transition-colors cursor-pointer ${
                  pathname === "/account" || accountMenuOpen
                    ? "bg-white/[0.12] border-white/[0.2] text-white"
                    : "bg-white/[0.06] border-white/[0.1] text-white hover:bg-white/[0.11]"
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-white text-black text-[11px] font-semibold flex items-center justify-center">
                  {userInitial}
                </span>
                <span>{isHi ? "खाता" : "Account"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${
                    accountMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {accountMenuOpen && (
                <div
                  role="menu"
                  aria-label="Account menu"
                  className="absolute right-0 top-full mt-2 w-60 rounded-2xl border border-white/[0.1] bg-black/95 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.22)] py-1.5 z-50"
                >
                  <div className="px-3.5 py-2.5 border-b border-white/[0.08] flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-white text-black text-xs font-semibold flex items-center justify-center shrink-0">
                      {userInitial}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                      <p className="text-[11px] text-neutral-400 truncate">{user.email}</p>
                    </div>
                  </div>

                  <div className="py-1 px-1.5 space-y-0.5">
                    {[
                      { href: "/account", label: isHi ? "सारांश" : "Overview", icon: User },
                      {
                        href: "/account?tab=progress",
                        label: isHi ? "पाठ्यक्रम प्रगति" : "Course Progress",
                        icon: BookOpen,
                      },
                      {
                        href: "/account?tab=bookmarks",
                        label: isHi ? "बुकमार्क" : "Bookmarks",
                        icon: Bookmark,
                      },
                      {
                        href: "/account?tab=reflections",
                        label: isHi ? "चिंतन" : "Reflections",
                        icon: PenLine,
                      },
                    ].map(({ href, label, icon: Icon }) => (
                      <Link
                        key={href}
                        href={href}
                        role="menuitem"
                        onClick={() => setAccountMenuOpen(false)}
                        className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] text-neutral-300 hover:text-white hover:bg-white/[0.07] transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{label}</span>
                      </Link>
                    ))}
                  </div>

                  <div className="my-1 border-t border-white/[0.08]" />

                  <div className="py-0.5 px-1.5 space-y-0.5">
                    <Link
                      href="/account?tab=settings"
                      role="menuitem"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] text-neutral-300 hover:text-white hover:bg-white/[0.07] transition-colors"
                    >
                      <Settings className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{isHi ? "सेटिंग्स" : "Settings"}</span>
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        void logout();
                      }}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] text-neutral-300 hover:text-red-400 hover:bg-red-400/[0.08] transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{isHi ? "लॉग आउट" : "Sign out"}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal()}
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-white text-black hover:bg-neutral-200 text-[13px] font-medium transition-colors cursor-pointer"
            >
              {isHi ? "प्रवेश" : "Sign In"}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full text-neutral-300 hover:text-white hover:bg-white/[0.07] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden absolute inset-x-0 top-full ios-glass-drawer px-4 py-4 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                item.active
                  ? "text-white bg-white/[0.09]"
                  : "text-neutral-300 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-2 pt-3 border-t border-white/[0.08] flex flex-col gap-2">
            <button
              type="button"
              onClick={toggleSound}
              className="flex items-center justify-between px-3.5 py-2 rounded-xl text-sm text-neutral-300 hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                {audioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                <span>
                  {isHi
                    ? audioPlaying
                      ? "पार्श्व ध्वनि बंद करें"
                      : "शांत ध्वनि चालू करें"
                    : audioPlaying
                    ? "Ambient Sound On"
                    : "Ambient Sound Off"}
                </span>
              </span>
              <span className="text-xs text-neutral-400">
                {audioPlaying ? (isHi ? "चालू" : "On") : isHi ? "बंद" : "Off"}
              </span>
            </button>

            {user ? (
              <Link
                href="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.07] text-sm font-medium text-white hover:bg-white/[0.12] transition-colors"
              >
                <span className="w-6 h-6 rounded-full bg-white text-black text-[11px] font-semibold flex items-center justify-center">
                  {userInitial}
                </span>
                <span>{isHi ? "मेरा खाता" : "Account"}</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAuthModal();
                }}
                className="w-full py-2.5 rounded-full bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                {isHi ? "अकादमी में प्रवेश करें" : "Sign In"}
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
