import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Inter, Noto_Sans_Devanagari } from "next/font/google";
import Script from "next/script";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import MonasticSoundscape from "@/components/MonasticSoundscape";
import PWAProvider from "@/components/pwa/PWAProvider";
import JsonLd from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/seo/schema";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo/site";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "Western Philosophy: Thinkers, Ideas & Courses | PHILOSOPHY Φ",
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Western philosophy",
    "René Descartes",
    "Friedrich Nietzsche",
    "Socrates",
    "Machiavelli",
    "philosophy courses",
    "history of philosophy",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title: "Western Philosophy: Thinkers, Ideas & Courses",
    description: SITE_DESCRIPTION,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE_NAME} — Western philosophy knowledge platform` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Western Philosophy: Thinkers, Ideas & Courses",
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "education",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${cinzel.variable} ${cormorant.variable} ${inter.variable} ${notoDevanagari.variable} bg-black text-white antialiased min-h-screen selection:bg-white selection:text-black overflow-x-hidden`}
      >
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            try {
              var savedTheme = localStorage.getItem('preferred_theme');
              var mode = savedTheme === 'light' ? 'light' : 'dark';
              var root = document.documentElement;
              root.dataset.theme = mode;
              root.classList.toggle('dark', mode === 'dark');
              root.classList.toggle('light', mode === 'light');
              root.style.colorScheme = mode;
            } catch (e) {}
          `}
        </Script>
        <JsonLd data={websiteSchema()} />
        {/* Hidden Google Translate Element Anchor (offscreen so script initializes combo) */}
        <div
          id="google_translate_element"
          className="fixed -top-[9999px] -left-[9999px] opacity-0 pointer-events-none w-0 h-0 overflow-hidden"
        />

        {/* Google Translate Init Script */}
        <Script id="google-translate-init" strategy="afterInteractive">
          {`
            window.googleTranslateElementInit = function() {
              try {
                if (window.google && window.google.translate) {
                  new window.google.translate.TranslateElement({
                    pageLanguage: 'en',
                    includedLanguages: 'en,hi',
                    autoDisplay: false
                  }, 'google_translate_element');
                }
              } catch (e) {
                console.warn('Google translate init error:', e);
              }
            };
          `}
        </Script>
        <Script
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />

        <ThemeProvider>
          <LanguageProvider>
            {children}
            <MonasticSoundscape />
            <PWAProvider />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}


