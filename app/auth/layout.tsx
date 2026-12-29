import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Enter the Academy — Sign In & Sign Up",
  description:
    "Sign in or create your Philosophy Φ scholar account to save reading progress, bookmarks, and dialectical reflections.",
  path: "/auth",
  noIndex: true,
});

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
