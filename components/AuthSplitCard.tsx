"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User as UserIcon,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  emailSchema,
  fullNameSchema,
  loginSchema,
  passwordSchema,
  resetPasswordEmailSchema,
  signupSchema,
} from "@/lib/validations/auth";

export type AuthView = "login" | "signup" | "forgot";

interface AuthSplitCardProps {
  initialView?: AuthView;
  isModal?: boolean;
  redirectTo?: string;
  onClose?: () => void;
  onSuccess?: () => void;
}

type FieldErrors = Partial<
  Record<"name" | "email" | "password" | "confirmPassword", string>
>;

interface ThinkerScene {
  id: string;
  image: string;
  name: string;
  nameHi: string;
  archive: string;
  quote: string;
  quoteHi: string;
  auraPos: string;
}

const THINKER_SCENES: Record<AuthView, ThinkerScene> = {
  signup: {
    id: "socrates",
    image: "/images/socrates_bust.webp",
    name: "SOCRATES",
    nameHi: "सुकरात",
    archive: "ATHENS • 399 BCE",
    quote: "The unexamined life is not worth living.",
    quoteHi: "परीक्षणहीन जीवन जीने योग्य नहीं है।",
    auraPos: "top-[32%] left-[44%]",
  },
  login: {
    id: "descartes",
    image: "/images/descartes.webp",
    name: "RENÉ DESCARTES",
    nameHi: "रेने देकार्त",
    archive: "PARIS • 1637",
    quote: "Cogito, ergo sum — I think, therefore I am.",
    quoteHi: "मैं सोचता हूँ, इसलिए मैं हूँ।",
    auraPos: "top-[28%] left-[48%]",
  },
  forgot: {
    id: "nietzsche",
    image: "/images/nietzsche.webp",
    name: "FRIEDRICH NIETZSCHE",
    nameHi: "फ्रेडरिक नीत्शे",
    archive: "SILS-MARIA • 1882",
    quote: "Become who you are.",
    quoteHi: "वह बनो जो तुम वास्तव में हो।",
    auraPos: "top-[30%] left-[46%]",
  },
};

const FLOATING_MOTES = [
  { left: "14%", bottom: "12%", size: "w-1 h-1", dur: "7.5s", delay: "0s" },
  { left: "28%", bottom: "6%", size: "w-1.5 h-1.5", dur: "9.2s", delay: "1.4s" },
  { left: "44%", bottom: "18%", size: "w-1 h-1", dur: "6.8s", delay: "2.6s" },
  { left: "62%", bottom: "8%", size: "w-1.5 h-1.5", dur: "10.4s", delay: "0.7s" },
  { left: "76%", bottom: "14%", size: "w-1 h-1", dur: "8.1s", delay: "3.1s" },
  { left: "86%", bottom: "22%", size: "w-1 h-1", dur: "7.2s", delay: "1.9s" },
];

export default function AuthSplitCard({
  initialView = "signup",
  isModal = false,
  redirectTo,
  onClose,
  onSuccess,
}: AuthSplitCardProps) {
  const router = useRouter();
  const { language } = useLanguage();
  const isHi = language === "hi";

  const {
    login,
    signUp,
    signInWithOAuth,
    resetPassword,
    resendConfirmation,
    pendingCourseId,
  } = useAuth();

  const [view, setView] = useState<AuthView>(initialView);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [pendingConfirmEmail, setPendingConfirmEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Pointer parallax without React re-renders
  const portraitLayerRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = portraitLayerRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--px", `${(nx * -16).toFixed(2)}px`);
    el.style.setProperty("--py", `${(ny * -12).toFixed(2)}px`);
  };

  const handlePointerLeave = () => {
    const el = portraitLayerRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0px");
    el.style.setProperty("--py", "0px");
  };

  const resetMessages = () => {
    setFieldErrors({});
    setFormError(null);
    setInfoMsg(null);
  };

  const switchView = (nextView: AuthView) => {
    setView(nextView);
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setPendingConfirmEmail(null);
    resetMessages();
  };

  const handleComplete = () => {
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    resetMessages();
    if (pendingCourseId) {
      router.push(`/course/${pendingCourseId}`);
    } else if (redirectTo) {
      router.push(redirectTo);
    } else if (!isModal) {
      router.push("/account");
    }
    onSuccess?.();
  };

  const validateSingleField = (
    field: "name" | "email" | "password" | "confirmPassword",
    value: string
  ) => {
    if (field === "confirmPassword") {
      setFieldErrors((prev) => ({
        ...prev,
        confirmPassword:
          value && value !== password
            ? isHi
              ? "पासवर्ड मेल नहीं खाते।"
              : "Passwords do not match."
            : undefined,
      }));
      return;
    }

    const schema =
      field === "name" ? fullNameSchema : field === "email" ? emailSchema : passwordSchema;
    const parsed = schema.safeParse(value);
    setFieldErrors((prev) => ({
      ...prev,
      [field]: parsed.success ? undefined : parsed.error.issues[0]?.message,
    }));
  };

  const handleFieldChange = (
    field: "name" | "email" | "password" | "confirmPassword",
    value: string
  ) => {
    if (field === "name") setName(value);
    else if (field === "email") setEmail(value);
    else if (field === "password") setPassword(value);
    else setConfirmPassword(value);

    if (fieldErrors[field]) {
      validateSingleField(field, value);
    }
    if (formError) setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setInfoMsg(null);

    if (view === "forgot") {
      const parsed = resetPasswordEmailSchema.safeParse({ email });
      if (!parsed.success) {
        setFieldErrors({ email: parsed.error.issues[0]?.message });
        return;
      }
      setFieldErrors({});
      setLoading(true);
      try {
        const res = await resetPassword(parsed.data.email);
        if (!res.success) {
          setFormError(res.error || "Unable to send reset link.");
          return;
        }
        setInfoMsg(
          isHi
            ? `यदि ${parsed.data.email} से खाता मौजूद है, तो रीसेट लिंक भेज दिया गया है।`
            : `If an account exists for ${parsed.data.email}, a password reset link has been sent.`
        );
      } finally {
        setLoading(false);
      }
      return;
    }

    if (view === "login") {
      const parsed = loginSchema.safeParse({ email, password });
      if (!parsed.success) {
        const errs: FieldErrors = {};
        for (const issue of parsed.error.issues) {
          const key = issue.path[0];
          if (key === "email" || key === "password") errs[key] ??= issue.message;
        }
        setFieldErrors(errs);
        return;
      }
      setFieldErrors({});
      setLoading(true);
      try {
        const res = await login(parsed.data.email, parsed.data.password);
        if (!res.success) {
          setFormError(res.error || "Incorrect email or password.");
          return;
        }
        handleComplete();
      } catch {
        setFormError("Unable to sign in right now. Please try again.");
      } finally {
        setLoading(false);
      }
      return;
    }

    // view === "signup"
    const parsed = signupSchema.safeParse({ full_name: name, email, password });
    const errs: FieldErrors = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "full_name") errs.name ??= issue.message;
        else if (key === "email" || key === "password") errs[key] ??= issue.message;
      }
    }
    if (confirmPassword !== password) {
      errs.confirmPassword = isHi ? "पासवर्ड मेल नहीं खाते।" : "Passwords do not match.";
    }
    if (Object.keys(errs).length > 0 || !parsed.success) {
      setFieldErrors(errs);
      return;
    }

    setFieldErrors({});
    setLoading(true);
    try {
      const res = await signUp(parsed.data.full_name, parsed.data.email, parsed.data.password);
      if (!res.success) {
        setFormError(res.error || "Unable to create account.");
        return;
      }
      if (res.needsEmailConfirmation) {
        setPendingConfirmEmail(parsed.data.email);
        setPassword("");
        setConfirmPassword("");
        return;
      }
      handleComplete();
    } catch {
      setFormError("Unable to create account right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = async (provider: "google" | "github") => {
    resetMessages();
    setLoading(true);
    try {
      const res = await signInWithOAuth(provider);
      if (!res.success) {
        setFormError(res.error || `Failed to continue with ${provider}.`);
      }
    } catch {
      setFormError(`Failed to connect with ${provider}.`);
    } finally {
      setLoading(false);
    }
  };

  const handleResendConfirmation = async () => {
    if (!pendingConfirmEmail) return;
    setFormError(null);
    setInfoMsg(null);
    setLoading(true);
    try {
      const res = await resendConfirmation(pendingConfirmEmail);
      if (!res.success) {
        setFormError(res.error || "Unable to resend confirmation email.");
        return;
      }
      setInfoMsg(
        isHi
          ? `पुष्टिकरण लिंक ${pendingConfirmEmail} पर पुनः भेजा गया।`
          : `Confirmation link resent to ${pendingConfirmEmail}.`
      );
    } finally {
      setLoading(false);
    }
  };

  const scene = THINKER_SCENES[view];

  const headlinePrefix = pendingConfirmEmail
    ? isHi
      ? "सत्यापित करें"
      : "VERIFY YOUR"
    : view === "signup"
    ? isHi
      ? "जुड़ें महान"
      : "JOIN THE"
    : view === "login"
    ? isHi
      ? "प्रवेश करें"
      : "ENTER THE"
    : isHi
    ? "पुनः प्राप्त करें"
    : "RESTORE";

  const headlineAccent = pendingConfirmEmail
    ? isHi
      ? "अकादमी"
      : "CODEX"
    : view === "signup"
    ? isHi
      ? "चिंतकों से"
      : "THINKERS"
    : view === "login"
    ? isHi
      ? "अकादमी में"
      : "ACADEMY"
    : isHi
    ? "प्रवेश"
    : "ACCESS";

  const subtitle = pendingConfirmEmail
    ? isHi
      ? `${pendingConfirmEmail} पर पुष्टिकरण लिंक भेजा गया है।`
      : `We sent a verification link to ${pendingConfirmEmail}`
    : view === "signup"
    ? isHi
      ? "अपना दार्शनिक खाता बनाएं"
      : "Create your scholar account"
    : view === "login"
    ? isHi
      ? "अपनी दार्शनिक यात्रा जारी रखें"
      : pendingCourseId
      ? "Sign in to open your course dossier"
      : "Sign in to your account"
    : isHi
    ? "रीसेट लिंक प्राप्त करने के लिए ईमेल दर्ज करें"
    : "Enter your email to recover access";

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="theme-preserve-dark auth-card-enter relative w-full max-w-[980px] rounded-2xl overflow-hidden bg-[#06080c] text-white border border-white/10 shadow-[0_32px_90px_rgba(0,0,0,0.85)] grid grid-cols-1 md:grid-cols-12"
    >
      {/* Modal Close Button */}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication dialog"
          className="absolute top-4 right-4 z-30 p-2 rounded-lg bg-black/50 backdrop-blur-md text-neutral-300 hover:text-white border border-white/15 hover:border-white/40 transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      {/* ================================================================
          LEFT PANE: OBSIDIAN FORM SANCTUARY
         ================================================================ */}
      <div className="relative md:col-span-7 px-7 py-9 sm:px-12 sm:py-11 flex flex-col justify-center bg-[#06080c] overflow-hidden">
        {/* Subtle Animated Celestial Watermark Geometry */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.045]"
        >
          <div className="w-[460px] h-[460px] rounded-full border border-sky-300 animate-spin-slow flex items-center justify-center">
            <div className="w-[330px] h-[330px] rounded-full border border-dashed border-white animate-reverse-spin flex items-center justify-center">
              <span className="font-serif-classic text-[120px] text-white select-none">Φ</span>
            </div>
          </div>
        </div>

        {/* Soft Ambient Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl"
        />

        <div key={`${view}-${Boolean(pendingConfirmEmail)}`} className="relative z-10 max-w-[390px] w-full mx-auto">
          {/* Two-Tone Classical Serif Header */}
          <div className="text-center mb-7 space-y-1.5 auth-field-enter">
            <h1
              id={isModal ? "auth-modal-title" : undefined}
              className="font-serif-classic text-2xl sm:text-[28px] font-bold tracking-[0.14em] uppercase text-white leading-tight"
            >
              {headlinePrefix}{" "}
              <span className="text-[#4a8fe7] drop-shadow-[0_0_18px_rgba(74,143,231,0.45)]">
                {headlineAccent}
              </span>
            </h1>
            <p className="text-xs sm:text-[13px] text-neutral-400 tracking-wide">{subtitle}</p>
          </div>

          {/* Info & Error Banners */}
          {infoMsg && (
            <div
              role="status"
              className="mb-5 p-3 rounded-md border border-emerald-500/35 bg-emerald-950/50 text-emerald-200 text-xs flex items-start gap-2.5 auth-field-enter"
            >
              <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400 mt-0.5" />
              <span className="leading-relaxed">{infoMsg}</span>
            </div>
          )}

          {formError && (
            <div
              role="alert"
              className="mb-5 p-3 rounded-md border border-red-500/40 bg-red-950/50 text-red-200 text-xs flex items-start gap-2.5 auth-field-enter"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400 mt-0.5" />
              <span className="leading-relaxed">{formError}</span>
            </div>
          )}

          {/* Confirmation Pending View */}
          {pendingConfirmEmail ? (
            <div className="space-y-4 auth-field-enter">
              <div className="p-4 rounded-md border border-white/10 bg-white/[0.03] text-xs text-neutral-300 leading-relaxed text-center">
                {isHi
                  ? "अपना खाता सक्रिय करने के लिए अपने इनबॉक्स में भेजे गए सत्यापन लिंक पर क्लिक करें।"
                  : "Open the verification link in your inbox to activate your scholar codex, then sign in."}
              </div>
              <button
                type="button"
                disabled={loading}
                onClick={handleResendConfirmation}
                className="w-full py-3 rounded-md border border-sky-500/35 bg-gradient-to-r from-[#0e1b2e] via-[#132640] to-[#0e1b2e] hover:border-sky-400/60 text-xs uppercase tracking-[0.2em] font-semibold text-white transition-all cursor-pointer disabled:opacity-50"
              >
                {loading
                  ? isHi
                    ? "भेजा जा रहा है..."
                    : "Sending..."
                  : isHi
                  ? "पुष्टिकरण ईमेल पुनः भेजें"
                  : "Resend Confirmation"}
              </button>
              <button
                type="button"
                onClick={() => switchView("login")}
                className="w-full py-2 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                {isHi ? "लॉगिन पर वापस जाएं" : "Back to sign in"}
              </button>
            </div>
          ) : (
            <>
              {view === "forgot" && (
                <button
                  type="button"
                  onClick={() => switchView("login")}
                  className="mb-4 inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer auth-field-enter"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{isHi ? "लॉगिन पर लौटें" : "Back to sign in"}</span>
                </button>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {view === "signup" && (
                  <div className="auth-field-enter" style={{ animationDelay: "40ms" }}>
                    <label
                      htmlFor="auth-name"
                      className="block text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-400 mb-1.5"
                    >
                      {isHi ? "पूरा नाम" : "Full Name"}
                    </label>
                    <div className="relative flex items-center group">
                      <UserIcon className="w-4 h-4 text-neutral-500 group-focus-within:text-sky-400 transition-colors absolute left-3.5 pointer-events-none" />
                      <input
                        id="auth-name"
                        type="text"
                        autoComplete="name"
                        maxLength={100}
                        placeholder={isHi ? "मार्कस ऑरेलियस" : "Enter your full name"}
                        value={name}
                        onChange={(e) => handleFieldChange("name", e.target.value)}
                        onBlur={() => validateSingleField("name", name)}
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "auth-name-error" : undefined}
                        className={`w-full rounded-[4px] bg-[#0b0e14]/90 border pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-all ${
                          fieldErrors.name
                            ? "border-red-500/80 focus:border-red-400"
                            : "border-white/10 focus:border-[#4a8fe7]/70 focus:shadow-[0_0_0_1px_rgba(74,143,231,0.35)]"
                        }`}
                      />
                    </div>
                    {fieldErrors.name && (
                      <p id="auth-name-error" role="alert" className="mt-1 text-xs text-red-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                )}

                <div className="auth-field-enter" style={{ animationDelay: "80ms" }}>
                  <label
                    htmlFor="auth-email"
                    className="block text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-400 mb-1.5"
                  >
                    {isHi ? "ईमेल" : "Email"}
                  </label>
                  <div className="relative flex items-center group">
                    <Mail className="w-4 h-4 text-neutral-500 group-focus-within:text-sky-400 transition-colors absolute left-3.5 pointer-events-none" />
                    <input
                      id="auth-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      maxLength={255}
                      placeholder={isHi ? "अपना ईमेल दर्ज करें" : "Enter your email"}
                      value={email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      onBlur={() => validateSingleField("email", email)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "auth-email-error" : undefined}
                      className={`w-full rounded-[4px] bg-[#0b0e14]/90 border pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-all ${
                        fieldErrors.email
                          ? "border-red-500/80 focus:border-red-400"
                          : "border-white/10 focus:border-[#4a8fe7]/70 focus:shadow-[0_0_0_1px_rgba(74,143,231,0.35)]"
                      }`}
                    />
                  </div>
                  {fieldErrors.email && (
                    <p id="auth-email-error" role="alert" className="mt-1 text-xs text-red-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                {view !== "forgot" && (
                  <div className="auth-field-enter" style={{ animationDelay: "120ms" }}>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="auth-password"
                        className="block text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-400"
                      >
                        {isHi ? "पासवर्ड" : "Password"}
                      </label>
                      {view === "login" && (
                        <button
                          type="button"
                          onClick={() => switchView("forgot")}
                          className="text-[11px] text-[#4a8fe7] hover:text-sky-300 transition-colors cursor-pointer"
                        >
                          {isHi ? "पासवर्ड भूल गए?" : "Forgot password?"}
                        </button>
                      )}
                    </div>
                    <div className="relative flex items-center group">
                      <Lock className="w-4 h-4 text-neutral-500 group-focus-within:text-sky-400 transition-colors absolute left-3.5 pointer-events-none" />
                      <input
                        id="auth-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete={view === "login" ? "current-password" : "new-password"}
                        maxLength={128}
                        placeholder={
                          view === "login"
                            ? isHi
                              ? "अपना पासवर्ड दर्ज करें"
                              : "Enter your password"
                            : isHi
                            ? "कम से कम 8 अक्षर"
                            : "Create a password"
                        }
                        value={password}
                        onChange={(e) => handleFieldChange("password", e.target.value)}
                        onBlur={() => validateSingleField("password", password)}
                        aria-invalid={Boolean(fieldErrors.password)}
                        aria-describedby={fieldErrors.password ? "auth-password-error" : undefined}
                        className={`w-full rounded-[4px] bg-[#0b0e14]/90 border pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-all ${
                          fieldErrors.password
                            ? "border-red-500/80 focus:border-red-400"
                            : "border-white/10 focus:border-[#4a8fe7]/70 focus:shadow-[0_0_0_1px_rgba(74,143,231,0.35)]"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 p-1 text-neutral-500 hover:text-neutral-200 transition-colors cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {fieldErrors.password && (
                      <p id="auth-password-error" role="alert" className="mt-1 text-xs text-red-400">
                        {fieldErrors.password}
                      </p>
                    )}
                  </div>
                )}

                {view === "signup" && (
                  <div className="auth-field-enter" style={{ animationDelay: "160ms" }}>
                    <label
                      htmlFor="auth-confirm-password"
                      className="block text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-400 mb-1.5"
                    >
                      {isHi ? "पासवर्ड की पुष्टि करें" : "Confirm Password"}
                    </label>
                    <div className="relative flex items-center group">
                      <Lock className="w-4 h-4 text-neutral-500 group-focus-within:text-sky-400 transition-colors absolute left-3.5 pointer-events-none" />
                      <input
                        id="auth-confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        maxLength={128}
                        placeholder={isHi ? "पासवर्ड दोबारा लिखें" : "Confirm your password"}
                        value={confirmPassword}
                        onChange={(e) => handleFieldChange("confirmPassword", e.target.value)}
                        onBlur={() => validateSingleField("confirmPassword", confirmPassword)}
                        aria-invalid={Boolean(fieldErrors.confirmPassword)}
                        aria-describedby={
                          fieldErrors.confirmPassword ? "auth-confirm-error" : undefined
                        }
                        className={`w-full rounded-[4px] bg-[#0b0e14]/90 border pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-all ${
                          fieldErrors.confirmPassword
                            ? "border-red-500/80 focus:border-red-400"
                            : "border-white/10 focus:border-[#4a8fe7]/70 focus:shadow-[0_0_0_1px_rgba(74,143,231,0.35)]"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                        className="absolute right-3 p-1 text-neutral-500 hover:text-neutral-200 transition-colors cursor-pointer"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {fieldErrors.confirmPassword && (
                      <p id="auth-confirm-error" role="alert" className="mt-1 text-xs text-red-400">
                        {fieldErrors.confirmPassword}
                      </p>
                    )}
                  </div>
                )}

                {/* Luminous Gradient Submit Button */}
                <div className="pt-2 auth-field-enter" style={{ animationDelay: "200ms" }}>
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative w-full py-3 rounded-[4px] overflow-hidden border border-[#4a8fe7]/35 bg-gradient-to-r from-[#0d192a] via-[#172b47] to-[#0d192a] hover:border-[#6daaf7]/70 text-xs font-serif-classic uppercase tracking-[0.22em] font-bold text-white shadow-[0_6px_26px_rgba(32,96,184,0.28)] hover:shadow-[0_8px_32px_rgba(74,143,231,0.42)] transition-all cursor-pointer disabled:opacity-50"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                    />
                    <span className="relative z-10">
                      {loading
                        ? isHi
                          ? "कृपया प्रतीक्षा करें..."
                          : "Please wait..."
                        : view === "signup"
                        ? isHi
                          ? "खाता बनाएं"
                          : "Sign Up"
                        : view === "login"
                        ? isHi
                          ? "प्रवेश करें"
                          : "Sign In"
                        : isHi
                        ? "रीसेट लिंक भेजें"
                        : "Send Reset Link"}
                    </span>
                  </button>
                </div>
              </form>

              {/* OR Divider & Square OAuth Buttons */}
              {view !== "forgot" && (
                <div className="mt-5 space-y-4 auth-field-enter" style={{ animationDelay: "240ms" }}>
                  <div className="relative flex items-center">
                    <div className="flex-grow border-t border-white/10" />
                    <span className="px-3 text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                      {isHi ? "या" : "OR"}
                    </span>
                    <div className="flex-grow border-t border-white/10" />
                  </div>

                  <div className="flex items-center justify-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => handleOAuth("google")}
                      disabled={loading}
                      aria-label="Continue with Google"
                      title="Continue with Google"
                      className="w-11 h-11 rounded-[4px] border border-white/10 bg-[#0d1118] hover:border-white/35 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(74,143,231,0.25)] flex items-center justify-center transition-all cursor-pointer disabled:opacity-50"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#EA4335"
                          d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
                        />
                        <path
                          fill="#4285F4"
                          d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 12s.7 2.3 1.9 4.7l3.7-1.9z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                        />
                      </svg>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOAuth("github")}
                      disabled={loading}
                      aria-label="Continue with GitHub"
                      title="Continue with GitHub"
                      className="w-11 h-11 rounded-[4px] border border-white/10 bg-[#0d1118] hover:border-white/35 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(255,255,255,0.16)] text-white flex items-center justify-center transition-all cursor-pointer disabled:opacity-50"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </button>
                  </div>

                  <p className="text-center text-xs text-neutral-500 pt-1">
                    {view === "signup" ? (
                      <>
                        {isHi ? "क्या आपका पहले से खाता है? " : "Already have an account? "}
                        <button
                          type="button"
                          onClick={() => switchView("login")}
                          className="text-[#4a8fe7] hover:text-sky-300 font-medium transition-colors cursor-pointer"
                        >
                          {isHi ? "लॉगिन करें" : "Sign in"}
                        </button>
                      </>
                    ) : (
                      <>
                        {isHi ? "Philosophy Φ में नए हैं? " : "New to Philosophy Φ? "}
                        <button
                          type="button"
                          onClick={() => switchView("signup")}
                          className="text-[#4a8fe7] hover:text-sky-300 font-medium transition-colors cursor-pointer"
                        >
                          {isHi ? "खाता बनाएं" : "Create an account"}
                        </button>
                      </>
                    )}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* ================================================================
          RIGHT PANE: ANIMATED CHIAROSCURO PHILOSOPHER PORTRAIT
         ================================================================ */}
      <div className="relative hidden md:block md:col-span-5 min-h-[560px] bg-black overflow-hidden">
        {/* Pointer Parallax Container */}
        <div
          ref={portraitLayerRef}
          className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: "translate3d(var(--px, 0px), var(--py, 0px), 0) scale(1.06)",
          }}
        >
          {/* Portrait with Slow Ken Burns Motion */}
          <div key={scene.id} className="absolute inset-0 auth-kenburns">
            <Image
              src={scene.image}
              alt={scene.name}
              fill
              priority
              sizes="(min-width: 768px) 42vw, 100vw"
              className="object-cover object-center grayscale contrast-125 brightness-[0.86] transition-opacity duration-700"
            />
          </div>

          {/* Cool Steel-Marble Chiaroscuro Tint */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#060a10] via-[#132944]/25 to-transparent mix-blend-color"
          />

          {/* Pulsing Celestial Blue Gaze / Aura Glow */}
          <div
            aria-hidden="true"
            className={`auth-eye-pulse absolute ${scene.auraPos} w-28 h-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4a8fe7]/35 blur-2xl mix-blend-screen pointer-events-none`}
          />
        </div>

        {/* Sweeping Chiaroscuro Light Beam */}
        <div
          aria-hidden="true"
          className="auth-beam-sweep pointer-events-none absolute -top-1/2 bottom-0 w-36 bg-gradient-to-r from-transparent via-sky-200/15 to-transparent blur-xl"
        />

        {/* Subtle Rotating Platonic Geometry Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full border border-white/10 animate-spin-slow"
        >
          <div className="absolute inset-8 rounded-full border border-dashed border-sky-300/15 animate-reverse-spin" />
        </div>

        {/* Floating Philosophical Dust Motes */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {FLOATING_MOTES.map((m, idx) => (
            <span
              key={idx}
              className={`auth-mote absolute rounded-full bg-sky-200/70 blur-[0.5px] ${m.size}`}
              style={
                {
                  left: m.left,
                  bottom: m.bottom,
                  "--mote-dur": m.dur,
                  "--mote-delay": m.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Edge Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06080c] via-transparent to-black/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/70 to-transparent"
        />

        {/* Jagged Torn-Marble Vertical Divider Seam (SVG) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 48 800"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 bottom-0 -left-px h-full w-10 z-20"
        >
          <path
            d="M0,0 L18,0 L14,34 L24,62 L12,95 L26,128 L15,164 L22,198 L10,234 L27,270 L14,308 L25,342 L11,384 L23,418 L13,456 L28,494 L15,532 L24,572 L12,612 L25,650 L14,692 L22,732 L13,768 L18,800 L0,800 Z"
            fill="#06080c"
          />
          <path
            d="M18,0 L14,34 L24,62 L12,95 L26,128 L15,164 L22,198 L10,234 L27,270 L14,308 L25,342 L11,384 L23,418 L13,456 L28,494 L15,532 L24,572 L12,612 L25,650 L14,692 L22,732 L13,768 L18,800"
            fill="none"
            stroke="rgba(120, 178, 255, 0.35)"
            strokeWidth="1.5"
            className="auth-seam-glow"
          />
        </svg>

        {/* Bottom Archival Philosophical Inscription */}
        <div className="relative z-20 h-full flex flex-col justify-end p-7 pl-10">
          <div key={`quote-${scene.id}`} className="space-y-2 auth-field-enter">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.24em] text-sky-300/80">
              <span className="w-4 h-px bg-sky-400/50" />
              <span>{scene.archive}</span>
            </div>
            <blockquote className="font-garamond italic text-lg text-neutral-100 leading-snug">
              &ldquo;{isHi ? scene.quoteHi : scene.quote}&rdquo;
            </blockquote>
            <p className="font-serif-classic text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              — {isHi ? scene.nameHi : scene.name}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
