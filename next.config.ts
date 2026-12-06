import type { NextConfig } from "next";
import { FOREIGN_SEO_LANGS, UNINDEXED_FOREIGN_SEO_LANGS } from "./src/lib/localeCatalog";

const isDev = process.env.NODE_ENV !== "production";

const isStagingBuild =
  isDev ||
  process.env.VERCEL_ENV === "preview" ||
  process.env.VERCEL_ENV === "development" ||
  process.env.VERCEL_GIT_COMMIT_REF === "staging";

/**
 * Targeted bot regex for Next.js 16 blocking <head> metadata rendering:
 * Covers Googlebot, Bingbot, AI Search bots (OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot, Google-Extended)
 * and social crawlers WITHOUT matching normal browsers — preserving X-Vercel-Cache: HIT on Vercel Edge CDN.
 */
const SEO_AND_AI_BOT_UA_RE =
  /Googlebot|GoogleOther|Google-Extended|[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|OAI-SearchBot|GPTBot|ChatGPT-User|PerplexityBot|ClaudeBot|Applebot|Bingbot|BingPreview|DuckDuckBot|Slurp|baiduspider|yandex|sogou|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|TelegramBot|SkypeUriPreview|redditbot|bitlybot|tumblr|vkShare|quora link preview|ia_archiver|Yeti|googleweblight|AhrefsBot|SemrushBot|Screaming Frog/i;

function buildCsp(frameAncestors: "'self'" | "'none'"): string {
  const directives = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://elegant-invites.com https://www.elegant-invites.com",
    "font-src 'self' data:",
    "connect-src 'self' https:",
    "frame-src 'self' https://checkout.stripe.com https://js.stripe.com",
    "worker-src 'self'",
    "manifest-src 'self'",
    "form-action 'self' https://checkout.stripe.com",
    "object-src 'none'",
    "base-uri 'self'",
    `frame-ancestors ${frameAncestors}`,
  ];
  if (!isDev) directives.push("upgrade-insecure-requests");
  return directives.join("; ");
}

const nextConfig: NextConfig = {
  htmlLimitedBots: SEO_AND_AI_BOT_UA_RE,
  env: {
    NEXT_PUBLIC_IS_STAGING: isStagingBuild ? "true" : "false",
  },
  cacheComponents: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [70, 85] },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
    turbopackFileSystemCacheForDev: false,
    staleTimes: {
      dynamic: 180,
      static: 300,
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const internal = [
      { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Content-Security-Policy", value: buildCsp("'none'") },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "Cache-Control", value: "private, no-store, no-cache, must-revalidate" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
      { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
    ];
    const internalEmbed = [
      { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Content-Security-Policy", value: buildCsp("'self'") },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "Cache-Control", value: "private, no-store, no-cache, must-revalidate" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
      { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
    ];
    const securityBase = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-DNS-Prefetch-Control", value: "off" },
      { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value:
          "camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), hid=(), bluetooth=(), browsing-topics=()",
      },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Content-Security-Policy", value: buildCsp("'self'") },
    ];

    const unindexedPattern = UNINDEXED_FOREIGN_SEO_LANGS.join("|");
    const foreignPattern = FOREIGN_SEO_LANGS.join("|");
    const unindexedForeignHeaders = unindexedPattern
      ? [
          { source: `/:lang(${unindexedPattern})`, headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] },
          { source: `/:lang(${unindexedPattern})/:path*`, headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] },
        ]
      : [];

    return [
      { source: "/:path*", headers: securityBase },
      ...unindexedForeignHeaders,
      { source: "/login", headers: internal },
      { source: "/forgot-password", headers: internal },
      { source: "/reset-password", headers: internal },
      { source: "/verify-email", headers: internal },
      { source: "/account", headers: internal },
      { source: "/studio", headers: internal },
      { source: "/studio/preview", headers: internalEmbed },
      { source: "/cockpit", headers: internal },
      { source: "/cockpit/:path*", headers: internal },
      { source: `/:lang(${foreignPattern})/login`, headers: internal },
      { source: `/:lang(${foreignPattern})/forgot-password`, headers: internal },
      { source: `/:lang(${foreignPattern})/reset-password`, headers: internal },
      { source: `/:lang(${foreignPattern})/verify-email`, headers: internal },
      { source: `/:lang(${foreignPattern})/account`, headers: internal },
      { source: `/:lang(${foreignPattern})/studio`, headers: internal },
      { source: "/api/:path*", headers: internal },
      {
        source: "/api/photos/file/:id",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
        ],
      },
    ];
  },
  async redirects() {
    const foreignPattern = FOREIGN_SEO_LANGS.join("|");
    return [
      { source: "/impressum", destination: "/legal", permanent: true },
      { source: "/datenschutz", destination: "/privacy", permanent: true },
      { source: "/agb", destination: "/terms", permanent: true },
      { source: "/gizlilik", destination: "/privacy", permanent: true },
      { source: "/category/:slug", destination: "/templates", permanent: true },
      { source: `/:lang(${foreignPattern})/impressum`, destination: "/:lang/legal", permanent: true },
      { source: `/:lang(${foreignPattern})/datenschutz`, destination: "/:lang/privacy", permanent: true },
      { source: `/:lang(${foreignPattern})/agb`, destination: "/:lang/terms", permanent: true },
      { source: `/:lang(${foreignPattern})/gizlilik`, destination: "/:lang/privacy", permanent: true },
      { source: `/:lang(${foreignPattern})/category/:slug`, destination: "/:lang/templates", permanent: true },
    ];
  },
};

export default nextConfig;
