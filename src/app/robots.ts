import type { MetadataRoute } from "next";
import { CANONICAL_ORIGIN, FOREIGN_SEO_LANGS } from "@/lib/seoLocales";

const DISALLOWED = [
  "/login",
  "/account",
  "/studio",
  "/cockpit",
  "/api/auth",
  "/api/cockpit",
  ...FOREIGN_SEO_LANGS.flatMap((lang) => [`/${lang}/login`, `/${lang}/account`, `/${lang}/studio`]),
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "*",
          "Googlebot",
          "Google-Extended",
          "Bingbot",
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot",
        ],
        allow: "/",
        disallow: DISALLOWED,
      },
    ],
    sitemap: `${CANONICAL_ORIGIN}/sitemap.xml`,
  };
}
