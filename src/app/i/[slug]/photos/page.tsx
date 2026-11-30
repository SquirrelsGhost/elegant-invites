import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PhotoWallExperience from "@/components/invite/PhotoWallExperience";
import { getLocalizedPreview } from "@/data/previews/getLocalizedPreview";
import { getTemplateBySlug } from "@/data/templatesCatalog";
import { getPricingTier } from "@/lib/constants";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { PhotoStore } from "@/services/invites/PhotoStore";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";
import { getPhotoWallCopy } from "@/translations/photoWallCopy";

export const instant = false;

export async function generateMetadata(props: PageProps<"/i/[slug]/photos">): Promise<Metadata> {
  const { slug } = await props.params;
  const tpl = getTemplateBySlug(slug);
  const inv = tpl ? null : await InvitationStore.findBySlug(slug);
  const { urlLocale, seoLocale } = await TranslationService.GetSeoTranslations();
  const preview = tpl ? getLocalizedPreview(tpl, seoLocale) : null;
  const copy = getPhotoWallCopy(seoLocale);

  const hosts = inv?.published ? inv.hostsLine : preview?.hostsLine ?? "Event";
  return MetaTagService.CreateMetaTags(
    {
      title: `${hosts} — ${copy.eyebrow} | Elegant Invites`,
      description: copy.subtitle,
      tags: ["guest photo wall", "digital invitation"],
      url: `/i/${slug}/photos`,
    },
    urlLocale,
  );
}

export default async function InvitePhotosPage(props: PageProps<"/i/[slug]/photos">) {
  const { slug } = await props.params;
  const tpl = getTemplateBySlug(slug);

  if (tpl) {
    const locale = await TranslationService.GetUserLocale();
    const preview = getLocalizedPreview(tpl, locale);
    const copy = getPhotoWallCopy(locale);
    return (
      <PhotoWallExperience
        slug={tpl.slug}
        hostsLine={preview.hostsLine}
        dateLabel={preview.dateLabel}
        locale={locale}
        palette={tpl.palette}
        isDemo
        photoLimit={500}
        initialPhotos={[]}
        copy={copy}
      />
    );
  }

  const inv = await InvitationStore.findBySlug(slug);
  if (!inv || !inv.published) notFound();

  const tplMeta = getTemplateBySlug(inv.templateSlug);
  const palette = tplMeta?.palette ?? { surface: "#FAF7F2", ink: "#1B1815", accent: "#B89352", border: "#E5DDD0" };
  const photoLimit = getPricingTier(inv.tier)?.photoLimit ?? 0;
  const photos = photoLimit === 0 ? [] : await PhotoStore.listBySlug(slug);
  const copy = getPhotoWallCopy(inv.locale);

  return (
    <PhotoWallExperience
      slug={inv.slug}
      hostsLine={inv.hostsLine}
      dateLabel={inv.dateLabel}
      locale={inv.locale}
      palette={palette}
      isDemo={false}
      photoLimit={photoLimit}
      initialPhotos={photos}
      copy={copy}
    />
  );
}
