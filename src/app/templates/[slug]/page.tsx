import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/footer/SiteFooter";
import PricingSection from "@/components/home/PricingSection";
import TemplateDetailShowcase from "@/components/home/TemplateDetailShowcase";
import SiteHeader from "@/components/navigation/SiteHeader";
import JsonLdScript from "@/components/seo/JsonLdScript";
import { getTemplateBySlug } from "@/data/templatesCatalog";
import { TEMPLATE_SLUGS } from "@/lib/constants";
import { buildTemplateProductJsonLd } from "@/lib/seo/jsonLd";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export function generateStaticParams() {
  return TEMPLATE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/templates/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const tpl = getTemplateBySlug(slug);
  const { urlLocale, seoLocale } = await TranslationService.GetSeoTranslations();
  if (!tpl) {
    return MetaTagService.CreateMetaTags(
      { title: "Template Not Found — Elegant Invites", description: "Digital invitation suite.", tags: [], url: "/templates" },
      urlLocale,
    );
  }
  return MetaTagService.CreateMetaTags(
    {
      title: `${tpl.name} — Digital Invitation Suite | Elegant Invites`,
      description: tpl.tagline[seoLocale],
      tags: [tpl.category, tpl.name.toLowerCase(), "digital invitation"],
      url: `/templates/${tpl.slug}`,
    },
    urlLocale,
  );
}

export default async function TemplateDetailPage(props: PageProps<"/templates/[slug]">) {
  const { slug } = await props.params;
  const tpl = getTemplateBySlug(slug);
  if (!tpl) notFound();

  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);

  return (
    <>
      <JsonLdScript data={buildTemplateProductJsonLd(tpl, locale)} />
      <SiteHeader locale={locale} currentPath={`/templates/${tpl.slug}`} nav={t.Nav} />
      <main className="flex-1">
        <TemplateDetailShowcase template={tpl} locale={locale} showcaseCopy={t.Showcase} />
        <PricingSection copy={t.Pricing} locale={locale} templateSlug={tpl.slug} />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
