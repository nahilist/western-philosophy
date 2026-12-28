"use client";

import React, { useState } from "react";
import Link from "next/link";
import { joinWaitlist } from "@/lib/supabase/queries";

interface FooterProps {
  onOpenAbout?: () => void;
}

export default function Footer({ onOpenAbout }: FooterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "submitted" | "error">("idle");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === "loading") return;
    setStatus("loading");
    setFeedback(null);

    const res = await joinWaitlist(email, "footer_newsletter");
    if (res.success) {
      setStatus("submitted");
      setEmail("");
      setTimeout(() => setStatus("idle"), 4000);
    } else {
      setStatus("error");
      setFeedback(res.error ?? "Unable to subscribe right now.");
    }
  };

  return (
    <footer id="contact" className="w-full bg-black text-white pt-20 pb-28 px-6 sm:px-12 lg:px-20 xl:px-28 2xl:px-36 border-t border-neutral-900">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-start">
        {/* Column 1: PHILOSOPHY */}
        <div className="md:col-span-3 space-y-2">
          <h4 className="font-serif-classic text-base sm:text-lg font-bold tracking-[0.3em] text-white uppercase">
            PHILOSOPHY
          </h4>
          <p className="font-garamond text-sm sm:text-base text-neutral-300 leading-relaxed max-w-prose">
            Clear, accessible explorations of history&apos;s sharpest questions about truth, meaning, and how to live.
          </p>
        </div>

        {/* Column 2: Explore links (Title Case, no unbuilt policy links) */}
        <div className="md:col-span-2 space-y-3">
          <h5 className="font-serif-classic text-xs font-semibold tracking-[0.2em] text-neutral-200 uppercase">
            Explore
          </h5>
          <ul className="space-y-2.5 text-sm tracking-wide text-neutral-300">
            <li>
              <Link href="/#home" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/philosophers" className="hover:text-white transition-colors">
                Thinkers
              </Link>
            </li>
            <li>
              <Link href="/#matrix" className="hover:text-white transition-colors">
                Mind Map
              </Link>
            </li>
            <li>
              <Link href="/arena" className="hover:text-white transition-colors flex items-center gap-1.5 group">
                <span className="group-hover:text-white">Dialectical Arena</span>
                <span className="text-[9px] font-mono px-1 py-0.5 border border-zinc-700 bg-zinc-900 text-zinc-300">
                  NEW
                </span>
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact links */}
        <div className="md:col-span-2 space-y-3">
          <h5 className="font-serif-classic text-xs font-semibold tracking-[0.2em] text-neutral-200 uppercase">
            Contact
          </h5>
          <ul className="space-y-2.5 text-xs tracking-wider text-neutral-300">
            <li>
              <a
                href="mailto:himanshukx64@gmail.com"
                className="hover:text-white transition-colors"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Twitter
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Join Our Newsletter */}
        <div className="md:col-span-5 space-y-3">
          <h5 className="font-serif-classic text-xs font-semibold tracking-[0.2em] text-neutral-200 uppercase">
            Join Our Newsletter
          </h5>

          {/* Pill-shaped Newsletter Input matching Screenshot 1 */}
          <form onSubmit={handleSubmit} className="relative w-full max-w-md">
            <div className="relative flex items-center rounded-full bg-gradient-to-b from-[var(--footer-pill-from)] to-[var(--footer-pill-to)] border border-neutral-700/80 p-1.5 shadow-inner">
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-4 py-2 text-xs text-white placeholder:text-neutral-400 focus:outline-none tracking-wide"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="rounded-full bg-black/90 border border-neutral-700 px-6 py-2 text-xs font-serif-classic tracking-[0.16em] uppercase font-semibold text-white hover:bg-white hover:text-black transition-all cursor-pointer flex-shrink-0 disabled:opacity-50"
              >
                {status === "submitted" ? "DONE" : status === "loading" ? "..." : "SUBMIT"}
              </button>
            </div>
            {status === "submitted" && (
              <p className="text-xs text-neutral-200 mt-2 pl-2 font-garamond">
                Thank you for subscribing to the weekly dialectic.
              </p>
            )}
            {status === "error" && feedback && (
              <p className="text-xs text-red-400 mt-2 pl-2 font-garamond">
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </footer>
  );
}
