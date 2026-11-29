import { TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { BRAND_NAME, BRAND_TAGLINE, PRICING_TIERS } from "@/lib/constants";
import { CANONICAL_ORIGIN } from "@/lib/seoLocales";

export function GET(): Response {
  const lines = [
    `# ${BRAND_NAME}`,
    `> ${BRAND_TAGLINE}`,
    "",
    `Canonical URL: ${CANONICAL_ORIGIN}`,
    "",
    "## One-Time Event Passes",
    ...PRICING_TIERS.map((t) => `- ${t.name}: €${t.priceEur} (White-Label: ${t.whiteLabel ? "Yes" : "No"})`),
    "",
    "## Curated Templates",
    ...TEMPLATES_CATALOG.map((tpl) => `- ${tpl.name} (${tpl.category}): ${CANONICAL_ORIGIN}/templates/${tpl.slug}`),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
