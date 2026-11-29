import type { Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import AtelierScrollProgress from "@/components/motion/AtelierScrollProgress";
import MotionProvider from "@/components/motion/MotionProvider";
import { CANONICAL_ORIGIN, LOCALE_META } from "@/lib/seoLocales";
import { TranslationService } from "@/services/TranslationService";
import "@/styles/globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#f9f6f0",
};

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Reads request-time data (cookies/headers) via TranslationService for lang/dir.
export const instant = false;

export const metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  robots: { index: true, follow: true },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await TranslationService.GetUserLocale();
  const { lang, dir } = LOCALE_META[locale];

  return (
    <html
      lang={lang}
      dir={dir}
      suppressHydrationWarning
      className={`${cormorant.variable} ${jakarta.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
        <div
          aria-hidden="true"
          className="atelier-grain pointer-events-none fixed inset-0 z-40 opacity-[0.03]"
        />
        <MotionProvider>
          <AtelierScrollProgress />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
