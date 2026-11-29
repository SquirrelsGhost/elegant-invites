import { BRAND_NAME, BRAND_TAGLINE, PRICING_TIERS } from "@/lib/constants";
import { CANONICAL_ORIGIN, localizedUrl, type Locale } from "@/lib/seoLocales";
import type { InvitationTemplate } from "@/types/invite.types";

export function buildOrganizationAndWebsiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${CANONICAL_ORIGIN}/#organization`,
        name: BRAND_NAME,
        url: CANONICAL_ORIGIN,
        description: BRAND_TAGLINE,
      },
      {
        "@type": "WebSite",
        "@id": `${CANONICAL_ORIGIN}/#website`,
        url: localizedUrl("/", locale),
        name: BRAND_NAME,
        publisher: { "@id": `${CANONICAL_ORIGIN}/#organization` },
      },
    ],
  };
}

export function buildTemplateProductJsonLd(template: InvitationTemplate, locale: Locale) {
  const tier = PRICING_TIERS.find((t) => t.id === template.recommendedTier) ?? PRICING_TIERS[1];
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${template.name} — Digital Invitation`,
    description: template.tagline[locale],
    brand: { "@type": "Brand", name: BRAND_NAME },
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: String(tier.priceEur),
      availability: "https://schema.org/InStock",
      url: localizedUrl(`/templates/${template.slug}`, locale),
    },
  };
}

export function buildPricingFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How quickly can I publish my digital invitation?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Choose a luxury template, customize names, date, venue, and dress code in minutes, and publish immediately after checkout.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any recurring subscription fee?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Essential (€29), Signature (€49), and Royal (€79) are one-time event passes with no hidden monthly charges.",
        },
      },
    ],
  };
}
