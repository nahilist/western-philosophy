"use client";

import React, { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronRight,
  Home,
  LayoutGrid,
  User,
  BookOpen,
  Bookmark,
  PenLine,
  Settings,
  LogOut,
  Check,
  ArrowRight,
  Trash2,
  Lock,
  ExternalLink,
  RefreshCw,
  Eye,
  EyeOff,
  Sparkles,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { PHILOSOPHER_COURSES } from "@/data/philosophers";
import {
  getUserFullProfile,
  updateUserProfile,
  getAllUserProgress,
  getAllUserBookmarks,
  getAllUserReflections,
  deleteUserReflection,
  UserProfileData,
  CourseProgressData,
  BookmarkData,
  ReflectionData,
} from "@/lib/supabase/queries";

type TabType = "overview" | "progress" | "bookmarks" | "reflections" | "settings";

const VALID_TABS: readonly TabType[] = [
  "overview",
  "progress",
  "bookmarks",
  "reflections",
  "settings",
];

function AccountContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, openAuthModal, logout, updatePassword, isSupabaseConnected } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";

  const rawTab = searchParams.get("reset") === "1" ? "settings" : searchParams.get("tab");
  const activeTab: TabType = VALID_TABS.includes(rawTab as TabType)
    ? (rawTab as TabType)
    : "overview";

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [progressList, setProgressList] = useState<CourseProgressData[]>([]);
  const [bookmarksList, setBookmarksList] = useState<BookmarkData[]>([]);
  const [reflectionsList, setReflectionsList] = useState<ReflectionData[]>([]);
  const [tipDismissed, setTipDismissed] = useState(false);

  const [editName, setEditName] = useState("");
  const [editTradition, setEditTradition] = useState("Rationalism");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileStatus, setProfileStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );
  const [savingPassword, setSavingPassword] = useState(false);

  const selectTab = (tab: TabType) => {
    router.replace(tab === "overview" ? "/account" : `/account?tab=${tab}`, { scroll: false });
  };

  const loadUserData = async () => {
    setLoading(true);
    try {
      const [profRes, progRes, bkmkRes, reflRes] = await Promise.all([
        getUserFullProfile(),
        getAllUserProgress(),
        getAllUserBookmarks(),
        getAllUserReflections(),
      ]);

      if (profRes.data) {
        setProfile(profRes.data);
        setEditName(profRes.data.full_name || "");
        setEditTradition(profRes.data.favorite_tradition || "Rationalism");
      }
      setProgressList(progRes.data || []);
      setBookmarksList(bkmkRes.data || []);
      setReflectionsList(reflRes.data || []);
    } catch (err) {
      console.error("Failed to load user account:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (user) {
        setEditName((prev) => prev || user.name || "");
        void loadUserData();
      } else {
        setLoading(false);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [user]);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordStatus(null);
    if (newPassword !== confirmPassword) {
      setPasswordStatus({
        type: "err",
        msg: isHi ? "दोनों पासवर्ड मेल नहीं खाते।" : "Passwords do not match.",
      });
      return;
    }

    setSavingPassword(true);
    const res = await updatePassword(newPassword);
    setSavingPassword(false);
    if (res.success) {
      setNewPassword("");
      setConfirmPassword("");
      setPasswordStatus({
        type: "ok",
        msg: isHi ? "पासवर्ड अपडेट हो गया।" : "Password updated successfully.",
      });
    } else {
      setPasswordStatus({
        type: "err",
        msg: res.error || "Unable to update password.",
      });
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileStatus(null);

    const res = await updateUserProfile({
      full_name: editName,
      favorite_tradition: editTradition,
    });
    setSavingProfile(false);

    if (res.success) {
      setProfile((prev) =>
        prev
          ? {
              ...prev,
              full_name: editName,
              favorite_tradition: editTradition,
            }
          : null
      );
      setProfileStatus({
        type: "ok",
        msg: isHi ? "प्रोफ़ाइल अपडेट हो गई।" : "Changes saved.",
      });
      setTimeout(() => setProfileStatus(null), 3500);
    } else {
      setProfileStatus({
        type: "err",
        msg: res.error || (isHi ? "प्रोफ़ाइल अपडेट नहीं हो सकी।" : "Unable to update profile."),
      });
    }
  };

  const handleResetProfileForm = () => {
    setEditName(profile?.full_name || user?.name || "");
    setEditTradition(profile?.favorite_tradition || "Rationalism");
    setProfileStatus(null);
  };

  const handleDeleteReflection = async (id: string) => {
    const res = await deleteUserReflection(id);
    if (res.success) {
      setReflectionsList((prev) => prev.filter((r) => r.id !== id));
    }
  };

  if (!user && !loading) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col justify-between">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-20">
          <div className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 sm:p-10 text-center space-y-5">
            <div className="w-12 h-12 rounded-full bg-white/[0.06] border border-white/[0.08] mx-auto flex items-center justify-center">
              <User className="w-5 h-5 text-neutral-300" />
            </div>
            <div className="space-y-2">
              <h1 className="text-xl font-semibold tracking-tight text-white">
                {isHi ? "अपने खाते में प्रवेश करें" : "Sign in to your account"}
              </h1>
              <p className="text-sm text-neutral-400 leading-relaxed">
                {isHi
                  ? "अपनी अध्ययन प्रगति, सहेजे गए उद्धरण और व्यक्तिगत चिंतन देखने के लिए लॉगिन करें।"
                  : "Access your synced course progress, saved quotes, and personal reflections."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openAuthModal()}
              className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              {isHi ? "अकादमी में प्रवेश करें" : "Sign In"}
            </button>
          </div>
        </main>
        <Footer />
        <AuthModal />
      </div>
    );
  }

  const displayName = profile?.full_name || user?.name || (isHi ? "विद्वान" : "Scholar");
  const displayEmail = profile?.email || user?.email || "";
  const displayTradition = profile?.favorite_tradition || "Rationalism";
  const avatarInitial = displayName.trim().charAt(0).toUpperCase() || "Φ";
  const memberSince = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString(undefined, {
        month: "short",
        year: "numeric",
      })
    : "—";

  const navItems: { id: TabType; label: string; count?: number; icon: React.ReactNode }[] = [
    { id: "overview", label: isHi ? "सारांश" : "Overview", icon: <LayoutGrid className="w-4 h-4" /> },
    {
      id: "progress",
      label: isHi ? "प्रगति" : "Course Progress",
      count: progressList.length,
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: "bookmarks",
      label: isHi ? "बुकमार्क" : "Bookmarks",
      count: bookmarksList.length,
      icon: <Bookmark className="w-4 h-4" />,
    },
    {
      id: "reflections",
      label: isHi ? "चिंतन" : "Reflections",
      count: reflectionsList.length,
      icon: <PenLine className="w-4 h-4" />,
    },
    { id: "settings", label: isHi ? "सेटिंग्स" : "Settings", icon: <Settings className="w-4 h-4" /> },
  ];

  const activeLabel = navItems.find((item) => item.id === activeTab)?.label ?? "Overview";

  const renderProgressCards = (detailed: boolean) => {
    if (progressList.length === 0) {
      return (
        <div className="rounded-xl border border-dashed border-white/[0.1] bg-white/[0.015] p-10 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-white/[0.06] mx-auto flex items-center justify-center text-neutral-400">
            <BookOpen className="w-4 h-4" />
          </div>
          <p className="text-sm text-neutral-400">
            {isHi ? "आपने अभी तक कोई पाठ्यक्रम शुरू नहीं किया है।" : "No courses started yet."}
          </p>
          <Link
            href="/philosophers"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white text-black text-[13px] font-medium hover:bg-neutral-200 transition-colors"
          >
            <span>{isHi ? "दार्शनिक देखें" : "Explore Thinkers"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      );
    }

    return (
      <div className={detailed ? "space-y-3" : "grid grid-cols-1 md:grid-cols-2 gap-3.5"}>
        {progressList.map((item) => {
          const course = PHILOSOPHER_COURSES.find((c) => c.id === item.course_id);
          if (!course) return null;
          const pct = item.progress_percent || 0;

          return (
            <div
              key={item.course_id}
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] hover:border-white/[0.16] p-4 sm:p-5 transition-colors space-y-3.5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-11 h-11 rounded-lg bg-white/[0.06] border border-white/[0.08] shrink-0 overflow-hidden">
                    <Image
                      src={course.image}
                      alt={course.name}
                      fill
                      sizes="44px"
                      className="object-cover grayscale"
                    />
                  </div>
                  <div className="min-w-0">
                    {detailed && (
                      <p className="text-[11px] font-medium text-neutral-400 truncate">
                        {course.school}
                      </p>
                    )}
                    <h4 className="text-sm font-semibold text-white truncate">{course.name}</h4>
                    <p className="text-xs text-neutral-400 truncate">
                      {detailed ? course.title : `${pct}% ${isHi ? "पूर्ण" : "completed"}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  {detailed && (
                    <span className="text-xs font-semibold tabular-nums text-white">{pct}%</span>
                  )}
                  <Link
                    href={`/course/${course.id}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.07] hover:bg-white/[0.13] text-xs font-medium text-white transition-colors"
                  >
                    <span>
                      {detailed ? (isHi ? "जारी रखें" : "Continue") : isHi ? "खोलें" : "Resume"}
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="w-full h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                <div
                  className="h-full rounded-full bg-white transition-[width] duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 w-full max-w-6xl mx-auto space-y-6">
        {/* Top Breadcrumb + Page Title */}
        <div className="space-y-2">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-neutral-400">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-white transition-colors">
              <Home className="w-3.5 h-3.5" />
              <span>{isHi ? "होम" : "Home"}</span>
            </Link>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <button
              type="button"
              onClick={() => selectTab("overview")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {isHi ? "खाता" : "Account"}
            </button>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <span className="text-neutral-200 font-medium">{activeLabel}</span>
          </nav>

          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              {isHi ? "मेरा खाता" : "My Account"}
            </h1>

            <div className="flex items-center gap-2">
              <span
                title={isSupabaseConnected ? "PostgreSQL Active" : "Supabase Offline"}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] text-xs font-medium text-neutral-300"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isSupabaseConnected ? "bg-emerald-400" : "bg-neutral-500"
                  }`}
                />
                <span>
                  {isSupabaseConnected
                    ? isHi
                      ? "सिंक सक्रिय"
                      : "Synced"
                    : isHi
                    ? "ऑफ़लाइन"
                    : "Offline"}
                </span>
              </span>

              <button
                type="button"
                onClick={loadUserData}
                disabled={loading}
                title={isHi ? "रीफ्रेश करें" : "Refresh account data"}
                aria-label={isHi ? "रीफ्रेश करें" : "Refresh account data"}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-neutral-400 hover:text-white hover:bg-white/[0.07] transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Two-Column Google / Meta Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 items-start">
          {/* Left Navigation Rail */}
          <aside
            aria-label="Account sections"
            className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-2.5 lg:sticky lg:top-24 flex flex-col gap-3"
          >
            <div
              role="tablist"
              aria-label="Account navigation"
              className="flex lg:flex-col gap-1 overflow-x-auto scrollbar-none"
            >
              {navItems.slice(0, 4).map((item) => {
                const selected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => selectTab(item.id)}
                    className={`flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-[13.5px] whitespace-nowrap transition-colors cursor-pointer shrink-0 lg:w-full ${
                      selected
                        ? "bg-white/[0.09] text-white font-medium"
                        : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    {typeof item.count === "number" && (
                      <span
                        className={`text-xs tabular-nums ${
                          selected ? "text-neutral-200" : "text-neutral-500"
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="hidden lg:block my-1.5 border-t border-white/[0.07]" />

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "settings"}
                onClick={() => selectTab("settings")}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13.5px] whitespace-nowrap transition-colors cursor-pointer shrink-0 lg:w-full ${
                  activeTab === "settings"
                    ? "bg-white/[0.09] text-white font-medium"
                    : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>{isHi ? "सेटिंग्स" : "Settings"}</span>
              </button>

              <button
                type="button"
                onClick={() => logout()}
                className="hidden lg:flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13.5px] text-neutral-400 hover:text-red-400 hover:bg-red-400/[0.07] transition-colors cursor-pointer w-full"
              >
                <LogOut className="w-4 h-4" />
                <span>{isHi ? "लॉग आउट" : "Sign out"}</span>
              </button>
            </div>

            {!loading && progressList.length === 0 && !tipDismissed && (
              <div className="hidden lg:block rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-200">
                    <Sparkles className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                    <span>{isHi ? "शुरुआत करें" : "Start learning"}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTipDismissed(true)}
                    aria-label="Dismiss notice"
                    className="text-neutral-500 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {isHi
                    ? "प्रगति सहेजने के लिए 14 दार्शनिक मार्गदर्शक देखें।"
                    : "Open any of the 14 thinker guides to track progress."}
                </p>
                <Link
                  href="/philosophers"
                  className="inline-flex items-center gap-1 text-xs font-medium text-white hover:underline underline-offset-4"
                >
                  <span>{isHi ? "दार्शनिक देखें" : "Browse thinkers"}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            )}
          </aside>

          {/* Right Workspace Content */}
          <section
            role="tabpanel"
            aria-label={activeLabel}
            className="min-w-0 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-8"
          >
            {loading && !profile ? (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-white/[0.06] animate-pulse" />
                  <div className="space-y-2">
                    <div className="w-40 h-5 rounded-md bg-white/[0.06] animate-pulse" />
                    <div className="w-56 h-3.5 rounded-md bg-white/[0.04] animate-pulse" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[0, 1, 2].map((n) => (
                    <div key={n} className="h-24 rounded-xl bg-white/[0.04] animate-pulse" />
                  ))}
                </div>
                <div className="h-44 rounded-xl bg-white/[0.03] animate-pulse" />
              </div>
            ) : (
              <>
                {/* TAB 1: OVERVIEW */}
                {activeTab === "overview" && (
                  <div className="space-y-7 animate-in fade-in duration-200">
                    {/* Inline Profile Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-14 h-14 rounded-full bg-white text-black font-semibold text-xl flex items-center justify-center shrink-0">
                          {avatarInitial}
                        </div>
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white truncate">
                              {displayName}
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.07] text-xs font-medium text-neutral-300">
                              {displayTradition}
                            </span>
                          </div>
                          {displayEmail && (
                            <p className="text-sm text-neutral-400 truncate">{displayEmail}</p>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => selectTab("settings")}
                        className="self-start sm:self-center px-3.5 py-1.5 rounded-full border border-white/[0.1] hover:bg-white/[0.06] text-xs font-medium text-neutral-200 transition-colors cursor-pointer shrink-0"
                      >
                        {isHi ? "प्रोफ़ाइल संपादित करें" : "Edit profile"}
                      </button>
                    </div>

                    {/* KPI Metrics */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div className="rounded-xl border border-white/[0.08] bg-white/[0.015] p-4 space-y-2.5">
                        <div className="flex items-center justify-between text-xs font-medium text-neutral-400">
                          <span>{isHi ? "अध्ययन पाठ्यक्रम" : "Courses"}</span>
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div className="flex items-baseline justify-between">
                          <span className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums text-white">
                            {progressList.length}
                          </span>
                          <span className="text-xs text-neutral-400">
                            {isHi ? "14 में से" : "of 14 thinkers"}
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/[0.08] bg-white/[0.015] p-4 space-y-2.5">
                        <div className="flex items-center justify-between text-xs font-medium text-neutral-400">
                          <span>{isHi ? "सहेजे गए सूत्र" : "Bookmarks"}</span>
                          <Bookmark className="w-4 h-4" />
                        </div>
                        <div className="flex items-baseline justify-between">
                          <span className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums text-white">
                            {bookmarksList.length}
                          </span>
                          <span className="text-xs text-neutral-400">
                            {isHi ? "उद्धरण" : "saved quotes"}
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/[0.08] bg-white/[0.015] p-4 space-y-2.5">
                        <div className="flex items-center justify-between text-xs font-medium text-neutral-400">
                          <span>{isHi ? "लिखित चिंतन" : "Reflections"}</span>
                          <PenLine className="w-4 h-4" />
                        </div>
                        <div className="flex items-baseline justify-between">
                          <span className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums text-white">
                            {reflectionsList.length}
                          </span>
                          <span className="text-xs text-neutral-400">
                            {isHi ? "टिप्पणियाँ" : "journal entries"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Active Courses */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-white">
                          {isHi ? "सक्रिय दार्शनिक अध्ययन" : "Active Inquiries"}
                        </h3>
                        {progressList.length > 0 && (
                          <Link
                            href="/philosophers"
                            className="text-xs font-medium text-neutral-400 hover:text-white transition-colors"
                          >
                            {isHi ? "सभी देखें →" : "Browse all →"}
                          </Link>
                        )}
                      </div>
                      {renderProgressCards(false)}
                    </div>
                  </div>
                )}

                {/* TAB 2: PROGRESS */}
                {activeTab === "progress" && (
                  <div className="space-y-5 animate-in fade-in duration-200">
                    <div className="space-y-1 pb-4 border-b border-white/[0.08]">
                      <h2 className="text-lg font-semibold text-white">
                        {isHi ? "पाठ्यक्रम प्रगति" : "Course Progress"}
                      </h2>
                      <p className="text-xs text-neutral-400">
                        {isHi
                          ? "सभी 14 दार्शनिक मार्गदर्शिकाओं में आपकी अध्ययन प्रगति।"
                          : "Track your reading progress across all 14 philosopher guides."}
                      </p>
                    </div>
                    {renderProgressCards(true)}
                  </div>
                )}

                {/* TAB 3: BOOKMARKS */}
                {activeTab === "bookmarks" && (
                  <div className="space-y-5 animate-in fade-in duration-200">
                    <div className="space-y-1 pb-4 border-b border-white/[0.08]">
                      <h2 className="text-lg font-semibold text-white">
                        {isHi ? "सहेजे गए ग्रंथ एवं उद्धरण" : "Bookmarks"}
                      </h2>
                      <p className="text-xs text-neutral-400">
                        {isHi
                          ? "अध्ययन के दौरान सहेजे गए दार्शनिक उद्धरण।"
                          : "Philosophical quotes and works saved from your reading."}
                      </p>
                    </div>

                    {bookmarksList.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-white/[0.1] bg-white/[0.015] p-10 text-center space-y-3">
                        <div className="w-10 h-10 rounded-full bg-white/[0.06] mx-auto flex items-center justify-center text-neutral-400">
                          <Bookmark className="w-4 h-4" />
                        </div>
                        <p className="text-sm text-neutral-400">
                          {isHi ? "अभी तक कोई उद्धरण सहेजा नहीं गया है।" : "No bookmarks saved yet."}
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {bookmarksList.map((bkmk) => {
                          const course = PHILOSOPHER_COURSES.find((c) => c.id === bkmk.course_id);
                          return (
                            <div
                              key={bkmk.id}
                              className="rounded-xl border border-white/[0.08] bg-white/[0.015] p-5 flex flex-col justify-between gap-4"
                            >
                              <div className="space-y-3">
                                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/[0.06] text-xs font-medium text-neutral-300">
                                  {course?.name || bkmk.course_id}
                                </span>
                                <blockquote className="font-garamond text-lg text-neutral-200 italic leading-relaxed border-l-2 border-white/[0.14] pl-3.5">
                                  &ldquo;{bkmk.quote_text || course?.quote}&rdquo;
                                </blockquote>
                              </div>
                              <div className="pt-3 border-t border-white/[0.06]">
                                <Link
                                  href={`/course/${bkmk.course_id}`}
                                  className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-300 hover:text-white transition-colors"
                                >
                                  <span>{isHi ? "ग्रंथ खोलें" : "Open treatise"}</span>
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </Link>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 4: REFLECTIONS */}
                {activeTab === "reflections" && (
                  <div className="space-y-5 animate-in fade-in duration-200">
                    <div className="space-y-1 pb-4 border-b border-white/[0.08]">
                      <h2 className="text-lg font-semibold text-white">
                        {isHi ? "दार्शनिक चिंतन" : "Reflections"}
                      </h2>
                      <p className="text-xs text-neutral-400">
                        {isHi
                          ? "अध्ययन के दौरान लिखे गए आपके निजी और सार्वजनिक नोट्स।"
                          : "Personal notes and philosophical reflections written during study."}
                      </p>
                    </div>

                    {reflectionsList.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-white/[0.1] bg-white/[0.015] p-10 text-center space-y-3">
                        <div className="w-10 h-10 rounded-full bg-white/[0.06] mx-auto flex items-center justify-center text-neutral-400">
                          <PenLine className="w-4 h-4" />
                        </div>
                        <p className="text-sm text-neutral-400">
                          {isHi ? "अभी तक कोई चिंतन नहीं लिखा गया है।" : "No reflections recorded yet."}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {reflectionsList.map((refl) => {
                          const course = PHILOSOPHER_COURSES.find((c) => c.id === refl.course_id);
                          return (
                            <div
                              key={refl.id}
                              className="rounded-xl border border-white/[0.08] bg-white/[0.015] p-5 space-y-3"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
                                  <span className="font-semibold text-white">
                                    {course?.name || refl.course_id}
                                  </span>
                                  <span>•</span>
                                  <span>{new Date(refl.created_at).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] text-xs text-neutral-300">
                                    {refl.is_private && <Lock className="w-3 h-3 text-neutral-400" />}
                                    <span>
                                      {refl.is_private
                                        ? isHi
                                          ? "निजी"
                                          : "Private"
                                        : isHi
                                        ? "सार्वजनिक"
                                        : "Public"}
                                    </span>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteReflection(refl.id)}
                                    aria-label={isHi ? "चिंतन हटाएं" : "Delete reflection"}
                                    className="w-8 h-8 rounded-full inline-flex items-center justify-center text-neutral-500 hover:text-red-400 hover:bg-red-400/10 transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                              <p className="text-[15px] text-neutral-200 leading-relaxed">
                                {refl.reflection_text}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 5: SETTINGS (Two-column form matching Google/Meta Settings) */}
                {activeTab === "settings" && (
                  <div className="space-y-8 animate-in fade-in duration-200">
                    {/* Profile Header inside Settings */}
                    <div className="flex items-center gap-4 pb-6 border-b border-white/[0.08]">
                      <div className="w-14 h-14 rounded-full bg-white text-black font-semibold text-xl flex items-center justify-center shrink-0">
                        {avatarInitial}
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <h2 className="text-lg font-semibold text-white truncate">{displayName}</h2>
                        <p className="text-xs text-neutral-400 truncate">
                          {displayEmail} • {displayTradition}
                        </p>
                      </div>
                    </div>

                    {/* Profile Form */}
                    <form onSubmit={handleSaveProfile} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="account-full-name"
                            className="block text-xs font-medium text-neutral-300 mb-1.5"
                          >
                            {isHi ? "पूरा नाम" : "Full name"}
                          </label>
                          <input
                            id="account-full-name"
                            type="text"
                            maxLength={100}
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            required
                            className="w-full rounded-xl bg-white/[0.03] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white/[0.35] transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="account-tradition"
                            className="block text-xs font-medium text-neutral-300 mb-1.5"
                          >
                            {isHi ? "प्राथमिक परंपरा" : "Primary tradition"}
                          </label>
                          <select
                            id="account-tradition"
                            value={editTradition}
                            onChange={(e) => setEditTradition(e.target.value)}
                            className="w-full rounded-xl bg-black border border-white/[0.1] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white/[0.35] transition-colors cursor-pointer"
                          >
                            <option value="Rationalism">Cartesian Rationalism</option>
                            <option value="Existentialism">Existentialism &amp; Nihilism</option>
                            <option value="Socratic">Socratic Dialectics</option>
                            <option value="Kantian Idealism">Kantian Idealism</option>
                            <option value="Dialectical Materialism">Dialectical Materialism</option>
                            <option value="Stoicism">Stoicism</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="account-email"
                            className="block text-xs font-medium text-neutral-300 mb-1.5"
                          >
                            {isHi ? "ईमेल पता" : "Email"}
                          </label>
                          <input
                            id="account-email"
                            type="email"
                            value={displayEmail}
                            disabled
                            className="w-full rounded-xl bg-white/[0.02] border border-white/[0.06] px-3.5 py-2.5 text-sm text-neutral-500 cursor-not-allowed"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="account-member-since"
                            className="block text-xs font-medium text-neutral-300 mb-1.5"
                          >
                            {isHi ? "सदस्यता प्रारंभ" : "Member since"}
                          </label>
                          <input
                            id="account-member-since"
                            type="text"
                            value={memberSince}
                            disabled
                            className="w-full rounded-xl bg-white/[0.02] border border-white/[0.06] px-3.5 py-2.5 text-sm text-neutral-500 cursor-not-allowed"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div>
                          {profileStatus && (
                            <p
                              role="status"
                              className={`text-xs flex items-center gap-1.5 ${
                                profileStatus.type === "ok" ? "text-emerald-400" : "text-red-400"
                              }`}
                            >
                              {profileStatus.type === "ok" && <Check className="w-3.5 h-3.5" />}
                              <span>{profileStatus.msg}</span>
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-2.5 ml-auto">
                          <button
                            type="button"
                            onClick={handleResetProfileForm}
                            className="px-4 py-2 rounded-full text-[13px] font-medium text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                          >
                            {isHi ? "रद्द करें" : "Cancel"}
                          </button>
                          <button
                            type="submit"
                            disabled={savingProfile}
                            className="px-5 py-2 rounded-full bg-white text-black text-[13px] font-medium hover:bg-neutral-200 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            {savingProfile
                              ? isHi
                                ? "सहेजा जा रहा है..."
                                : "Saving..."
                              : isHi
                              ? "बदलाव सहेजें"
                              : "Save Changes"}
                          </button>
                        </div>
                      </div>
                    </form>

                    {/* Password Form */}
                    {isSupabaseConnected && (
                      <form
                        onSubmit={handleUpdatePassword}
                        className="pt-7 border-t border-white/[0.08] space-y-4"
                      >
                        <div className="space-y-0.5">
                          <h3 className="text-base font-semibold text-white">
                            {isHi ? "पासवर्ड बदलें" : "Password"}
                          </h3>
                          <p className="text-xs text-neutral-400">
                            {isHi
                              ? "अपने खाते की सुरक्षा के लिए कम से कम 8 अक्षरों का पासवर्ड रखें।"
                              : "Use at least 8 characters to keep your account secure."}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="account-new-password"
                              className="block text-xs font-medium text-neutral-300 mb-1.5"
                            >
                              {isHi ? "नया पासवर्ड" : "Password"}
                            </label>
                            <div className="relative flex items-center">
                              <input
                                id="account-new-password"
                                type={showNewPassword ? "text" : "password"}
                                minLength={8}
                                maxLength={128}
                                required
                                autoComplete="new-password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full rounded-xl bg-white/[0.03] border border-white/[0.1] pl-3.5 pr-11 py-2.5 text-sm text-white focus:outline-none focus:border-white/[0.35] transition-colors"
                              />
                              <button
                                type="button"
                                onClick={() => setShowNewPassword((prev) => !prev)}
                                aria-label={showNewPassword ? "Hide password" : "Show password"}
                                className="absolute right-3 p-1 text-neutral-400 hover:text-white cursor-pointer"
                              >
                                {showNewPassword ? (
                                  <EyeOff className="w-4 h-4" />
                                ) : (
                                  <Eye className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="account-confirm-password"
                              className="block text-xs font-medium text-neutral-300 mb-1.5"
                            >
                              {isHi ? "पासवर्ड दोबारा लिखें" : "Re-enter Password"}
                            </label>
                            <div className="relative flex items-center">
                              <input
                                id="account-confirm-password"
                                type={showConfirmPassword ? "text" : "password"}
                                minLength={8}
                                maxLength={128}
                                required
                                autoComplete="new-password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full rounded-xl bg-white/[0.03] border border-white/[0.1] pl-3.5 pr-11 py-2.5 text-sm text-white focus:outline-none focus:border-white/[0.35] transition-colors"
                              />
                              <button
                                type="button"
                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                className="absolute right-3 p-1 text-neutral-400 hover:text-white cursor-pointer"
                              >
                                {showConfirmPassword ? (
                                  <EyeOff className="w-4 h-4" />
                                ) : (
                                  <Eye className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <div>
                            {passwordStatus && (
                              <p
                                role="alert"
                                className={`text-xs ${
                                  passwordStatus.type === "ok" ? "text-emerald-400" : "text-red-400"
                                }`}
                              >
                                {passwordStatus.msg}
                              </p>
                            )}
                          </div>
                          <button
                            type="submit"
                            disabled={savingPassword}
                            className="ml-auto px-5 py-2 rounded-full border border-white/[0.14] hover:bg-white/[0.07] text-[13px] font-medium text-white transition-colors cursor-pointer disabled:opacity-50"
                          >
                            {savingPassword
                              ? isHi
                                ? "सहेजा जा रहा है..."
                                : "Updating..."
                              : isHi
                              ? "पासवर्ड अपडेट करें"
                              : "Update Password"}
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Mobile Sign Out */}
                    <div className="pt-6 border-t border-white/[0.08] lg:hidden">
                      <button
                        type="button"
                        onClick={() => logout()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.1] text-xs font-medium text-neutral-300 hover:text-red-400 hover:border-red-400/40 hover:bg-red-400/[0.07] transition-colors cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>{isHi ? "लॉग आउट" : "Sign out"}</span>
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </main>

      <Footer />
      <AuthModal />
    </div>
  );
}

export default function AccountPage() {
  return (
    <AuthProvider>
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <AccountContent />
      </Suspense>
    </AuthProvider>
  );
}

