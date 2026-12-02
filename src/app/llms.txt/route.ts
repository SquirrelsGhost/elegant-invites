import { TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { BRAND_NAME, BRAND_TAGLINE, PRICING_TIERS } from "@/lib/constants";
import { getElegantBlogArticles } from "@/lib/seo/elegantBlogFeed";
import { CANONICAL_ORIGIN } from "@/lib/seoLocales";

export async function GET(): Promise<Response> {
  const articles = await getElegantBlogArticles("EN").catch(() => []);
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
    "",
    "## Editorial Guides & Journal",
    `- Journal Index: ${CANONICAL_ORIGIN}/blog`,
    ...articles.slice(0, 20).map((a) => `- ${a.title}: ${CANONICAL_ORIGIN}/blog/${a.slug}`),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
