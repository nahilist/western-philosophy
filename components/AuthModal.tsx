"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  Lock,
  User as UserIcon,
  Mail,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
  emailSchema,
  fullNameSchema,
  loginSchema,
  passwordSchema,
  resetPasswordEmailSchema,
  signupSchema,
} from "@/lib/validations/auth";

interface AuthModalProps {
  onSuccess?: () => void;
}

type AuthView = "login" | "signup" | "forgot";
type FieldErrors = Partial<Record<"name" | "email" | "password", string>>;

export default function AuthModal({ onSuccess }: AuthModalProps) {
  const router = useRouter();
  const {
    isAuthModalOpen,
    closeAuthModal,
    login,
    signUp,
    signInWithOAuth,
    resetPassword,
    resendConfirmation,
    pendingCourseId,
    isSupabaseConnected,
  } = useAuth();

  const [view, setView] = useState<AuthView>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [pendingConfirmEmail, setPendingConfirmEmail] = useState<string | null>(null);
  const [unconfiguredProvider, setUnconfiguredProvider] = useState<"google" | "github" | null>(null);
  const [loading, setLoading] = useState(false);

  const showDemoControls = !isSupabaseConnected && process.env.NODE_ENV !== "production";

  useEffect(() => {
    if (!isAuthModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAuthModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isAuthModalOpen, closeAuthModal]);

  if (!isAuthModalOpen) return null;

  const resetMessages = () => {
    setFieldErrors({});
    setFormError(null);
    setInfoMsg(null);
    setUnconfiguredProvider(null);
  };

  const switchView = (nextView: AuthView) => {
    setView(nextView);
    setPassword("");
    setShowPassword(false);
    setPendingConfirmEmail(null);
    resetMessages();
  };

  const handleComplete = () => {
    setPassword("");
    setShowPassword(false);
    resetMessages();
    if (pendingCourseId) {
      router.push(`/course/${pendingCourseId}`);
    }
    onSuccess?.();
  };

  const validateSingleField = (field: "name" | "email" | "password", value: string) => {
    const schema =
      field === "name" ? fullNameSchema : field === "email" ? emailSchema : passwordSchema;
    const parsed = schema.safeParse(value);
    setFieldErrors((prev) => ({
      ...prev,
      [field]: parsed.success ? undefined : parsed.error.issues[0]?.message,
    }));
  };

  const handleFieldChange = (field: "name" | "email" | "password", value: string) => {
    if (field === "name") setName(value);
    else if (field === "email") setEmail(value);
    else setPassword(value);

    if (fieldErrors[field]) {
      validateSingleField(field, value);
    }
    if (formError) setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setInfoMsg(null);
    setUnconfiguredProvider(null);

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
          `If an account exists for ${parsed.data.email}, a password reset link has been sent.`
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
    if (!parsed.success) {
      const errs: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "full_name") errs.name ??= issue.message;
        else if (key === "email" || key === "password") errs[key] ??= issue.message;
      }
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
        if (res.providerNotConfigured) {
          setUnconfiguredProvider(provider);
        }
        setFormError(res.error || `Failed to continue with ${provider}.`);
      } else if (!isSupabaseConnected) {
        handleComplete();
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
      setInfoMsg(`Confirmation link resent to ${pendingConfirmEmail}.`);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    resetMessages();
    setLoading(true);
    try {
      const res = await login("scholar@philosophy-phi.org", "demo12345");
      if (!res.success) {
        setFormError(res.error || "Demo login failed.");
        return;
      }
      handleComplete();
    } finally {
      setLoading(false);
    }
  };

  const title =
    pendingConfirmEmail
      ? "Check your email"
      : view === "login"
      ? "Sign in"
      : view === "signup"
      ? "Create account"
      : "Reset password";

  const subtitle =
    pendingConfirmEmail
      ? `We sent a confirmation link to ${pendingConfirmEmail}.`
      : view === "forgot"
      ? "Enter your account email and we will send a reset link."
      : pendingCourseId
      ? "Sign in to continue to your course dossier and saved notes."
      : "Save your reading progress, bookmarks, and reflections.";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={closeAuthModal}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 theme-modal-backdrop backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-md bg-neutral-950 border border-neutral-800 p-7 sm:p-9 text-white theme-elevation"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Close sign in dialog"
          className="absolute top-5 right-5 p-2 text-neutral-400 hover:text-white border border-neutral-800 hover:border-neutral-600 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-1.5 mb-6 pr-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-400 font-mono">
            Philosophy Φ
          </p>
          <h3
            id="auth-modal-title"
            className="font-serif-classic text-2xl font-bold tracking-[0.06em] text-white"
          >
            {title}
          </h3>
          <p className="text-sm text-neutral-300 leading-relaxed">{subtitle}</p>
        </div>

        {/* Info Banner */}
        {infoMsg && (
          <div
            role="status"
            className="mb-5 p-3.5 border border-emerald-800/80 bg-emerald-950/60 text-emerald-200 text-xs flex items-start gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400 mt-0.5" />
            <span className="leading-relaxed">{infoMsg}</span>
          </div>
        )}

        {/* Form-level Error Banner */}
        {formError && (
          <div
            role="alert"
            className="mb-5 p-3.5 border border-red-900/80 bg-red-950/60 text-red-200 text-xs space-y-3"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400 mt-0.5" />
              <span className="leading-relaxed">{formError}</span>
            </div>

            {unconfiguredProvider && showDemoControls && (
              <button
                type="button"
                onClick={async () => {
                  setLoading(true);
                  try {
                    const res = await signInWithOAuth(unconfiguredProvider, true);
                    if (!res.success) {
                      setFormError(res.error || "Demo login failed.");
                      return;
                    }
                    handleComplete();
                  } finally {
                    setLoading(false);
                  }
                }}
                className="w-full py-2 px-3 bg-red-900/70 hover:bg-red-800 border border-red-600 text-white font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Continue with {unconfiguredProvider === "google" ? "Google" : "GitHub"} (Demo)</span>
              </button>
            )}
          </div>
        )}

        {/* Email Confirmation Pending View */}
        {pendingConfirmEmail ? (
          <div className="space-y-4">
            <div className="p-4 border border-neutral-800 bg-neutral-900/60 text-xs text-neutral-300 leading-relaxed">
              Open the verification link in your inbox to activate your account, then sign in.
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={handleResendConfirmation}
              className="w-full py-2.5 border border-neutral-700 hover:border-white text-xs uppercase tracking-[0.18em] font-semibold text-white transition-colors cursor-pointer disabled:opacity-50"
            >
              {loading ? "Sending..." : "Resend confirmation email"}
            </button>
            <button
              type="button"
              onClick={() => switchView("login")}
              className="w-full py-2 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              Back to sign in
            </button>
          </div>
        ) : (
          <>
            {/* Google / Meta Pattern: 1-Click OAuth First */}
            {view !== "forgot" && (
              <>
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleOAuth("google")}
                    disabled={loading}
                    className="w-full py-2.5 px-4 border border-neutral-700 hover:border-neutral-400 text-white text-sm font-medium flex items-center justify-center gap-3 transition-colors cursor-pointer bg-neutral-900/70 disabled:opacity-50"
                  >
                    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
                    <span>Continue with Google</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOAuth("github")}
                    disabled={loading}
                    className="w-full py-2.5 px-4 border border-neutral-800 hover:border-neutral-500 text-neutral-200 hover:text-white text-sm font-medium flex items-center justify-center gap-3 transition-colors cursor-pointer bg-neutral-900/40 disabled:opacity-50"
                  >
                    <svg className="w-4 h-4 fill-current flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    <span>Continue with GitHub</span>
                  </button>
                </div>

                <div className="relative my-5 flex items-center">
                  <div className="flex-grow border-t border-neutral-800" />
                  <span className="px-3 text-xs uppercase tracking-widest text-neutral-400">or</span>
                  <div className="flex-grow border-t border-neutral-800" />
                </div>
              </>
            )}

            {/* Back link for Forgot Password view */}
            {view === "forgot" && (
              <button
                type="button"
                onClick={() => switchView("login")}
                className="mb-4 inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to sign in</span>
              </button>
            )}

            {/* Email / Password Form with Zod Inline Validation */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {view === "signup" && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-medium text-neutral-300 mb-1.5"
                  >
                    Full name
                  </label>
                  <div className="relative flex items-center">
                    <UserIcon className="w-4 h-4 text-neutral-400 absolute left-3.5 pointer-events-none" />
                    <input
                      id="auth-name"
                      type="text"
                      autoComplete="name"
                      maxLength={100}
                      placeholder="Marcus Aurelius"
                      value={name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      onBlur={() => validateSingleField("name", name)}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "auth-name-error" : undefined}
                      className={`w-full bg-neutral-900/90 border pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none transition-colors ${
                        fieldErrors.name
                          ? "border-red-500 focus:border-red-400"
                          : "border-neutral-800 focus:border-neutral-400"
                      }`}
                    />
                  </div>
                  {fieldErrors.name && (
                    <p id="auth-name-error" role="alert" className="mt-1.5 text-xs text-red-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-medium text-neutral-300 mb-1.5"
                >
                  Email
                </label>
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 pointer-events-none" />
                  <input
                    id="auth-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    maxLength={255}
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    onBlur={() => validateSingleField("email", email)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "auth-email-error" : undefined}
                    className={`w-full bg-neutral-900/90 border pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none transition-colors ${
                      fieldErrors.email
                        ? "border-red-500 focus:border-red-400"
                        : "border-neutral-800 focus:border-neutral-400"
                    }`}
                  />
                </div>
                {fieldErrors.email && (
                  <p id="auth-email-error" role="alert" className="mt-1.5 text-xs text-red-400">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {view !== "forgot" && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="auth-password"
                      className="block text-xs font-medium text-neutral-300"
                    >
                      Password
                    </label>
                    {view === "login" && (
                      <button
                        type="button"
                        onClick={() => switchView("forgot")}
                        className="text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 pointer-events-none" />
                    <input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={view === "login" ? "current-password" : "new-password"}
                      maxLength={128}
                      placeholder="At least 8 characters"
                      value={password}
                      onChange={(e) => handleFieldChange("password", e.target.value)}
                      onBlur={() => validateSingleField("password", password)}
                      aria-invalid={Boolean(fieldErrors.password)}
                      aria-describedby={
                        fieldErrors.password
                          ? "auth-password-error"
                          : view === "signup"
                          ? "auth-password-hint"
                          : undefined
                      }
                      className={`w-full bg-neutral-900/90 border pl-10 pr-11 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none transition-colors ${
                        fieldErrors.password
                          ? "border-red-500 focus:border-red-400"
                          : "border-neutral-800 focus:border-neutral-400"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 p-1 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {fieldErrors.password ? (
                    <p id="auth-password-error" role="alert" className="mt-1.5 text-xs text-red-400">
                      {fieldErrors.password}
                    </p>
                  ) : (
                    view === "signup" && (
                      <p
                        id="auth-password-hint"
                        className={`mt-1.5 text-xs ${
                          password.length >= 8 ? "text-emerald-400" : "text-neutral-400"
                        }`}
                      >
                        {password.length >= 8
                          ? "Minimum 8 characters met."
                          : "Use at least 8 characters."}
                      </p>
                    )
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-white text-black font-serif-classic text-xs uppercase tracking-[0.22em] font-bold hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Please wait...</span>
                ) : (
                  <>
                    <span>
                      {view === "login"
                        ? "Continue"
                        : view === "signup"
                        ? "Create account"
                        : "Send reset link"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Footer View Switcher (Google / Meta style) */}
            {view !== "forgot" && (
              <div className="mt-6 pt-4 border-t border-neutral-900 text-center text-xs text-neutral-400 space-y-2.5">
                {view === "login" ? (
                  <p>
                    New to Philosophy Φ?{" "}
                    <button
                      type="button"
                      onClick={() => switchView("signup")}
                      className="text-white underline underline-offset-4 hover:text-neutral-300 cursor-pointer"
                    >
                      Create an account
                    </button>
                  </p>
                ) : (
                  <p>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => switchView("login")}
                      className="text-white underline underline-offset-4 hover:text-neutral-300 cursor-pointer"
                    >
                      Sign in
                    </button>
                  </p>
                )}

                {showDemoControls && (
                  <button
                    type="button"
                    onClick={handleDemoLogin}
                    className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Use local dev demo account</span>
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
