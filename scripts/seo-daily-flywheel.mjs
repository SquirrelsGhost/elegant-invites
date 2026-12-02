// Autonomous Daily Self-Improving SEO & GEO Flywheel for Elegant Invites (elegant-invites.com)
// Run: npm run seo:flywheel [-- --push-indexnow]
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runGscTelemetry } from "./seo-gsc-client.mjs";
import { pingIndexNow } from "./seo-ping.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BOOSTS_FILE = path.join(ROOT, "src", "data", "seoLearnedBoosts.json");
const DATA_DIR = path.join(ROOT, "data", "seo-flywheel");
mkdirSync(DATA_DIR, { recursive: true });

const PILLAR_SEEDS = {
  "digital-wedding-rsvp": [
    "digital wedding invitation with live rsvp",
    "online wedding invitation seating chart lookup",
    "luxury digital wedding invite no subscription",
  ],
  "kina-henna-night": [
    "digital henna night kina invitation",
    "bilingual turkish english wedding invitation",
    "online kina gecesi davetiye",
  ],
  "sunnet-celebration": [
    "digital sunnet invitation card online rsvp",
    "online sunnet davetiyesi",
    "luxury sunnet celebration digital invite",
  ],
  "qr-guest-photo-wall": [
    "wedding guest photo wall qr code",
    "collect wedding guest photos without app",
    "qr code wedding photo album live",
  ],
  "one-time-pass-pricing": [
    "digital wedding invitation one time payment",
    "wedding website without monthly subscription",
    "multilingual digital invitation rtl arabic",
  ],
};

const FILTER_NOISE_RE = /https?:|www\.|\b(jobs?|careers?|vacancy|hiring|salary|login|crack|torrent|porn|casino)\b/i;

async function fetchAutocomplete(query, hl = "en") {
  try {
    const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=${hl}&q=${encodeURIComponent(query)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(5_000) });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json[1])
      ? json[1].filter(
          (s) => typeof s === "string" && s.length >= 8 && s.length <= 75 && !FILTER_NOISE_RE.test(s),
        )
      : [];
  } catch {
    return [];
  }
}

const boosts = existsSync(BOOSTS_FILE)
  ? JSON.parse(readFileSync(BOOSTS_FILE, "utf8"))
  : {
      updatedAt: "",
      source: "elegant-invites-seo-flywheel-v1",
      templates: {},
      blog: {},
      ctrBoosts: {},
      cannibalization: [],
    };

boosts.source = "elegant-invites-seo-flywheel-v1";
boosts.templates ??= {};
boosts.blog ??= {};
boosts.ctrBoosts ??= {};
boosts.cannibalization ??= [];

const snapshotBefore = JSON.stringify({
  templates: boosts.templates,
  blog: boosts.blog,
  ctrBoosts: boosts.ctrBoosts,
});

let newlyLearnedCount = 0;

for (const [pillar, seeds] of Object.entries(PILLAR_SEEDS)) {
  const existing = new Set(boosts.blog[pillar] ?? []);
  if (existing.size < 10) {
    for (const q of seeds) {
      const hl = q.includes("davetiye") ? "tr" : "en";
      const suggestions = await fetchAutocomplete(q, hl);
      for (const s of suggestions.slice(0, 3)) {
        if (existing.size < 10 && !existing.has(s)) {
          existing.add(s);
          newlyLearnedCount++;
        }
      }
    }
  }
  if (existing.size > 0) {
    boosts.blog[pillar] = Array.from(existing).slice(0, 10);
  }
}

const gsc = await runGscTelemetry();

for (const hit of gsc.strikingDistance ?? []) {
  if (!hit.query || hit.query.length < 6 || hit.query.length > 75 || FILTER_NOISE_RE.test(hit.query)) continue;
  const page = hit.page ?? "";
  if (page.includes("/templates/")) {
    const slug = page.split("/templates/")[1]?.split(/[?#]/)[0];
    if (slug) {
      const cur = boosts.templates[slug] ?? [];
      if (cur.length < 12 && !cur.includes(hit.query)) {
        boosts.templates[slug] = [...cur, hit.query];
        newlyLearnedCount++;
      }
    }
  } else if (page.includes("/blog/")) {
    const slug = page.split("/blog/")[1]?.split(/[?#]/)[0];
    if (slug) {
      const cur = boosts.blog[slug] ?? [];
      if (cur.length < 12 && !cur.includes(hit.query)) {
        boosts.blog[slug] = [...cur, hit.query];
        newlyLearnedCount++;
      }
    }
  }
}

if (gsc.ctrStrikers && typeof gsc.ctrStrikers === "object") {
  for (const [pathname, st] of Object.entries(gsc.ctrStrikers)) {
    if (boosts.ctrBoosts?.[pathname]?.topQuery !== st.topQuery) {
      newlyLearnedCount++;
    }
  }
  boosts.ctrBoosts = { ...(boosts.ctrBoosts ?? {}), ...gsc.ctrStrikers };
}

if (Array.isArray(gsc.queryPageRows) && gsc.queryPageRows.length > 0) {
  const byQuery = new Map();
  for (const row of gsc.queryPageRows) {
    if (!row.query || !row.page) continue;
    const entry = byQuery.get(row.query) ?? { pages: new Set(), impressions: 0 };
    entry.pages.add(row.page);
    entry.impressions += row.impressions ?? 0;
    byQuery.set(row.query, entry);
  }
  boosts.cannibalization = Array.from(byQuery.entries())
    .filter(([, val]) => val.pages.size > 1 && val.impressions >= 5)
    .sort((a, b) => b[1].impressions - a[1].impressions)
    .slice(0, 10)
    .map(([query, val]) => ({ query, pages: Array.from(val.pages), impressions: val.impressions }));
}

const snapshotAfter = JSON.stringify({
  templates: boosts.templates,
  blog: boosts.blog,
  ctrBoosts: boosts.ctrBoosts,
});

const contentChanged = snapshotBefore !== snapshotAfter;
const ranIso = new Date().toISOString();

if (contentChanged) {
  boosts.updatedAt = ranIso;
  writeFileSync(BOOSTS_FILE, `${JSON.stringify(boosts, null, 2)}\n`, "utf8");
}

let indexNowStatus = "skipped_dry";
let canonicalUrlCount = 0;
try {
  const smRes = await fetch("https://elegant-invites.com/sitemap.xml", { signal: AbortSignal.timeout(8_000) });
  if (smRes.ok) {
    const xml = await smRes.text();
    canonicalUrlCount = (xml.match(/<loc>/g) || []).length;
  }
} catch {
  // ignore
}

if (process.argv.includes("--push-indexnow")) {
  try {
    const pingRes = await pingIndexNow();
    indexNowStatus = pingRes.status;
    canonicalUrlCount = Math.max(canonicalUrlCount, pingRes.submittedCount);
  } catch (e) {
    indexNowStatus = `failed_${e?.message ?? "network"}`;
  }
}

const coveredPillars = Object.keys(boosts.blog).length;
const score = Math.min(
  100,
  (canonicalUrlCount >= 24 ? 35 : 20) +
    (gsc.status === "ok" ? 25 : 5) +
    (indexNowStatus === "http_200" || indexNowStatus === "http_202" ? 15 : 5) +
    Math.min(25, coveredPillars * 5),
);

const lessonsMd = [
  "# Elegant Invites (`elegant-invites.com`) — Autonomous SEO & GEO Flywheel Ledger",
  "",
  `- **Last Updated:** ${ranIso}`,
  `- **SEO & GEO Rubric Score:** ${score}/100 | **Canonical Sitemap URLs:** ${canonicalUrlCount}`,
  `- **Learned Pillars:** ${coveredPillars}/${Object.keys(PILLAR_SEEDS).length} (+${newlyLearnedCount} fresh queries)`,
  `- **GSC Status:** ${gsc.status}${gsc.actionRequired ? ` — ${gsc.actionRequired}` : ""}`,
  `- **IndexNow Status:** ${indexNowStatus}`,
  "",
  "## Conditional Self-Improvement Rules",
  "1. **Stage-1 EN Focus:** Keep `INDEXED_FOREIGN_SEO_LANGS = []` until core English `/templates`, `/pricing`, and `/blog/*` guides build Top-10 traction; 11 foreign locales remain live with `X-Robots-Tag: noindex, follow`.",
  "2. **Zero-Trust Route Policy:** Every new public SEO route or verification file MUST be registered in `src/lib/routePolicies.ts` and `src/lib/seoLocales.ts`.",
  "3. **Striking-Distance & Low-CTR Triggers:** When GSC reports Position 4–25 (>= 2 impressions) or Position <= 20 with CTR < 3%, incorporate exact query phrasing into `seoLearnedBoosts.json` and Editorial Journal guides.",
  "",
].join("\n");
writeFileSync(path.join(DATA_DIR, "lessons-learned.md"), lessonsMd, "utf8");

const report = {
  ranAt: ranIso,
  seoScore: score,
  canonicalUrlCount,
  newlyLearnedKeywords: newlyLearnedCount,
  contentChanged,
  indexNowStatus,
  gsc,
};

writeFileSync(path.join(DATA_DIR, "latest-report.json"), `${JSON.stringify(report, null, 2)}\n`, "utf8");
appendFileSync(
  path.join(DATA_DIR, "history.jsonl"),
  `${JSON.stringify({
    ranAt: ranIso,
    seoScore: score,
    canonicalUrlCount,
    newlyLearnedKeywords: newlyLearnedCount,
    contentChanged,
    indexNowStatus,
    gscStatus: gsc.status,
  })}\n`,
  "utf8",
);

console.log(
  `elegant-invites-seo-flywheel: score=${score}/100 | urls=${canonicalUrlCount} | +${newlyLearnedCount} new keywords | indexnow=${indexNowStatus} | gsc=${gsc.status}`,
);
