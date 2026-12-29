"use client";

import React, { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import AuthSplitCard from "@/components/AuthSplitCard";

interface AuthModalProps {
  onSuccess?: () => void;
}

export default function AuthModal({ onSuccess }: AuthModalProps) {
  const { isAuthModalOpen, closeAuthModal } = useAuth();

  useEffect(() => {
    if (!isAuthModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAuthModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isAuthModalOpen, closeAuthModal]);

  if (!isAuthModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={closeAuthModal}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 theme-modal-backdrop backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="w-full max-w-[980px] my-auto" onClick={(e) => e.stopPropagation()}>
        <AuthSplitCard
          initialView="login"
          isModal
          onClose={closeAuthModal}
          onSuccess={onSuccess}
        />
      </div>
    </div>
  );
}
