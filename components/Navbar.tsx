"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Volume2, VolumeX, Sun, Moon, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { NavbarLanguageTranslator } from "@/components/LanguageTranslator";
import ThemeToggle from "@/components/ThemeToggle";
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

  const { user, openAuthModal } = useAuth();
  const { t, language } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const isHi = language === "hi";
  const isDay = theme === "light";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleSound = () => {
    if (audioPlaying) {
      setAudioPlaying(false);
    } else {
      try {
        const audioCtx = new (window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(108, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        setAudioPlaying(true);
      } catch {
        setAudioPlaying(false);
      }
    }
  };

  const navItems = [
    { href: "/#home", label: t.nav.home },
    { href: "/philosophers", label: t.nav.thinkers },
    { href: "/#matrix", label: t.nav.mindMap },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 w-full ${
        scrolled ? "ios-glass-nav-scrolled py-3.5" : "ios-glass-nav py-4 sm:py-5"
      }`}
    >
      <ScrollGauge />
      <div className="w-full px-4 sm:px-10 lg:px-20 xl:px-28 2xl:px-36 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-1.5 sm:gap-2 tracking-[0.2em] sm:tracking-[0.25em] text-sm sm:text-base font-semibold text-white transition-opacity hover:opacity-80 shrink-0"
        >
          <span className="font-serif-classic font-bold tracking-[0.22em] sm:tracking-[0.3em]">
            PHILOSOPHY
          </span>
          <span className="text-neutral-400 group-hover:text-white transition-colors text-lg font-light">
            Φ
          </span>
        </Link>

        {/* Desktop Navigation — Title Case */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-2 lg:gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full text-sm font-medium tracking-[0.04em] text-neutral-300 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              {item.label}
            </Link>
          ))}
          {user ? (
            <Link
              href="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 text-sm text-neutral-200 hover:text-white py-2 border-t border-neutral-900/70"
            >
              <User className="w-4 h-4 text-neutral-300" />
              <span>{isHi ? "मेरा खाता" : "Account"}</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openAuthModal();
              }}
              className="flex items-center gap-2.5 text-sm text-neutral-200 hover:text-white py-2 border-t border-neutral-900/70 cursor-pointer"
            >
              <User className="w-4 h-4 text-neutral-300" />
              <span>{isHi ? "अकादमी में प्रवेश करें" : "Sign In"}</span>
            </button>
          )}
        </nav>

        {/* Right Controls: Theme Toggle + Language Switcher + Ambience + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            title={audioPlaying ? "Silence Ambience" : "Enable Ambient Resonance"}
            aria-label={audioPlaying ? "Silence Ambience" : "Enable Ambient Resonance"}
            className="hidden sm:inline-flex p-2 rounded-full ios-glass-pill text-neutral-300 hover:text-white transition-all cursor-pointer"
          >
            {audioPlaying ? (
              <Volume2 className="w-3.5 h-3.5 text-neutral-200" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Night / Day Mode Switcher */}
          <ThemeToggle />

          {/* Single EN | हिंदी Switcher shared across Desktop & Mobile */}
          <NavbarLanguageTranslator />

          {user ? (
            <Link
              href="/account"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ios-glass-pill text-xs font-medium tracking-wider text-neutral-200 hover:text-white transition-all"
            >
              <User className="w-3.5 h-3.5" />
              <span>{isHi ? "खाता" : "Account"}</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ios-glass-pill text-xs font-medium tracking-wider text-neutral-200 hover:text-white transition-all cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>{isHi ? "प्रवेश" : "Sign In"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full ios-glass-pill text-neutral-200 hover:text-white focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer — Frosted iOS Glass */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden absolute inset-x-0 top-full ios-glass-drawer px-6 py-6 flex flex-col gap-3"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium tracking-[0.06em] text-neutral-200 hover:text-white py-1.5 border-b border-neutral-900/70 last:border-b-0 transition-colors"
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={toggleTheme}
            className="mt-1 flex items-center gap-2.5 text-sm text-neutral-300 hover:text-white py-2 cursor-pointer"
          >
            {isDay ? (
              <Moon className="w-4 h-4 text-neutral-300" />
            ) : (
              <Sun className="w-4 h-4 text-neutral-300" />
            )}
            <span>
              {isHi
                ? isDay
                  ? "नाइट मोड (काला पृष्ठ) चालू करें"
                  : "डे मोड (सफ़ेद पृष्ठ) चालू करें"
                : isDay
                ? "Switch to Night Mode"
                : "Switch to Day Mode"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            className="flex items-center gap-2.5 text-sm text-neutral-300 hover:text-white py-2 cursor-pointer"
          >
            {audioPlaying ? (
              <Volume2 className="w-4 h-4 text-neutral-200" />
            ) : (
              <VolumeX className="w-4 h-4 text-neutral-400" />
            )}
            <span>
              {isHi
                ? audioPlaying
                  ? "पार्श्व ध्वनि बंद करें"
                  : "शांत परिवेश ध्वनि चालू करें"
                : audioPlaying
                ? "Mute Ambient Sound"
                : "Play Ambient Sound"}
            </span>
          </button>
          {user ? (
            <Link
              href="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 text-sm text-neutral-200 hover:text-white py-2 border-t border-neutral-900/70"
            >
              <User className="w-4 h-4 text-neutral-300" />
              <span>{isHi ? "मेरा खाता" : "Account"}</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openAuthModal();
              }}
              className="flex items-center gap-2.5 text-sm text-neutral-200 hover:text-white py-2 border-t border-neutral-900/70 cursor-pointer"
            >
              <User className="w-4 h-4 text-neutral-300" />
              <span>{isHi ? "अकादमी में प्रवेश करें" : "Sign In"}</span>
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
