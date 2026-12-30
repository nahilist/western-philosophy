"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { emailSchema, loginSchema, passwordSchema, signupSchema } from "@/lib/validations/auth";

export interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthModalOpen: boolean;
  pendingCourseId: string | null;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (name: string, email: string, pass: string) => Promise<{ success: boolean; error?: string; needsEmailConfirmation?: boolean }>;
  signInWithOAuth: (provider: "google" | "github") => Promise<{ success: boolean; error?: string }>;
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  updatePassword: (password: string) => Promise<{ success: boolean; error?: string }>;
  syncUserName: (name: string) => Promise<void>;
  resendConfirmation: (email: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  openAuthModal: (pendingCourseId?: string) => void;
  closeAuthModal: () => void;
  isSupabaseConnected: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [pendingCourseId, setPendingCourseId] = useState<string | null>(null);
  const [isSupabaseConnected] = useState(() => createClient().isConfigured);

  // Initialize Supabase Client
  useEffect(() => {
    const { isConfigured, client: supabase } = createClient();
    if (!isConfigured || !supabase) return;

    // 1. Get current active session safely
    supabase.auth
      .getUser()
      .then(({ data, error }) => {
        if (!error && data?.user) {
          setUser({
            id: data.user.id,
            name: data.user.user_metadata?.full_name || data.user.email?.split("@")[0] || "Philosopher",
            email: data.user.email || "",
          });
        }
      })
      .catch((err) => {
        console.warn("Supabase auth session fetch warning:", err?.message || err);
      });

    // 2. Listen to real-time auth changes (Sign in, Sign out, Token Refresh)
    try {
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setUser({
            id: session.user.id,
            name: session.user.user_metadata?.full_name || session.user.email?.split("@")[0] || "Philosopher",
            email: session.user.email || "",
          });
        } else {
          setUser(null);
        }
      });

      return () => {
        subscription.unsubscribe();
      };
    } catch (err) {
      console.warn("Supabase auth listener warning:", err);
    }
  }, []);

  const login = async (email: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    const validation = loginSchema.safeParse({ email, password: pass });
    if (!validation.success) {
      return { success: false, error: validation.error.issues[0]?.message ?? "Invalid credentials." };
    }
    const { isConfigured, client: supabase } = createClient();

    if (!isConfigured || !supabase) {
      return { success: false, error: "Authentication service is not configured." };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: validation.data.email,
        password: validation.data.password,
      });

      if (error) {
        return { success: false, error: error.message };
      }

      if (data.user) {
        setUser({
          id: data.user.id,
          name: data.user.user_metadata?.full_name || data.user.email?.split("@")[0] || "Philosopher",
          email: data.user.email || "",
        });
      }
      setIsAuthModalOpen(false);
      return { success: true };
    } catch (networkErr: unknown) {
      return {
        success: false,
        error:
          networkErr instanceof Error
            ? networkErr.message
            : "Network error connecting to authentication service",
      };
    }
  };

  const signUp = async (
    name: string,
    email: string,
    pass: string
  ): Promise<{ success: boolean; error?: string; needsEmailConfirmation?: boolean }> => {
    const validation = signupSchema.safeParse({ full_name: name, email, password: pass });
    if (!validation.success) {
      return { success: false, error: validation.error.issues[0]?.message ?? "Invalid registration." };
    }
    const { isConfigured, client: supabase } = createClient();

    if (!isConfigured || !supabase) {
      return { success: false, error: "Registration service is not configured." };
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email: validation.data.email,
        password: validation.data.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            full_name: validation.data.full_name,
          },
        },
      });

      if (error) {
        return { success: false, error: error.message };
      }

      if (data.session?.user) {
        setUser({
          id: data.session.user.id,
          name: validation.data.full_name,
          email: data.session.user.email || "",
        });
        setIsAuthModalOpen(false);
        return { success: true };
      }

      return { success: true, needsEmailConfirmation: true };
    } catch (networkErr: unknown) {
      return {
        success: false,
        error:
          networkErr instanceof Error
            ? networkErr.message
            : "Network error connecting to registration service",
      };
    }
  };

  const signInWithOAuth = async (
    provider: "google" | "github"
  ): Promise<{ success: boolean; error?: string }> => {
    const { isConfigured, client: supabase } = createClient();

    if (!isConfigured || !supabase) {
      return { success: false, error: "OAuth service is not configured." };
    }

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: unknown) {
      return {
        success: false,
        error:
          err instanceof Error
            ? err.message
            : `Failed to initiate ${provider} authentication.`,
      };
    }
  };

  const resetPassword = async (email: string): Promise<{ success: boolean; error?: string }> => {
    const validation = emailSchema.safeParse(email);
    if (!validation.success) {
      return { success: false, error: validation.error.issues[0]?.message ?? "Enter a valid email address." };
    }
    const { isConfigured, client: supabase } = createClient();
    if (!isConfigured || !supabase) {
      return { success: false, error: "Password reset requires Supabase Auth configuration." };
    }
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(validation.data, {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent("/account?reset=1")}`,
      });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err: unknown) {
      return {
        success: false,
        error: err instanceof Error ? err.message : "Unable to send reset link.",
      };
    }
  };

  const updatePassword = async (password: string): Promise<{ success: boolean; error?: string }> => {
    const validation = passwordSchema.safeParse(password);
    if (!validation.success) {
      return { success: false, error: validation.error.issues[0]?.message ?? "Invalid password." };
    }
    const { isConfigured, client: supabase } = createClient();
    if (!isConfigured || !supabase) {
      return { success: false, error: "Authentication service is not configured." };
    }
    try {
      const { error } = await supabase.auth.updateUser({ password: validation.data });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err: unknown) {
      return {
        success: false,
        error: err instanceof Error ? err.message : "Unable to update password.",
      };
    }
  };

  const syncUserName = async (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setUser((prev) => (prev ? { ...prev, name: trimmed } : null));
    const { isConfigured, client: supabase } = createClient();
    if (!isConfigured || !supabase) return;
    try {
      await supabase.auth.updateUser({ data: { full_name: trimmed } });
    } catch {
      // Best-effort metadata sync; profiles table remains the saved source of truth.
    }
  };

  const resendConfirmation = async (email: string): Promise<{ success: boolean; error?: string }> => {
    const validation = emailSchema.safeParse(email);
    if (!validation.success) {
      return { success: false, error: validation.error.issues[0]?.message ?? "Enter a valid email address." };
    }
    const { isConfigured, client: supabase } = createClient();
    if (!isConfigured || !supabase) {
      return { success: false, error: "Authentication service is not configured." };
    }
    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: validation.data,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err: unknown) {
      return {
        success: false,
        error: err instanceof Error ? err.message : "Unable to resend confirmation email.",
      };
    }
  };

  const logout = async () => {
    const { isConfigured, client: supabase } = createClient();
    if (isConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
  };

  const openAuthModal = (courseId?: string) => {
    if (courseId) setPendingCourseId(courseId);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthModalOpen,
        pendingCourseId,
        login,
        signUp,
        signInWithOAuth,
        resetPassword,
        updatePassword,
        syncUserName,
        resendConfirmation,
        logout,
        openAuthModal,
        closeAuthModal,
        isSupabaseConnected,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
