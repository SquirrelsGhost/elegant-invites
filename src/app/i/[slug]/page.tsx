import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DemoInviteActionBar from "@/components/invite/DemoInviteActionBar";
import InviteStageBackdrop from "@/components/invite/InviteStageBackdrop";
import LuxuryInviteExperience from "@/components/invite/LuxuryInviteExperience";
import SignatureInviteExperience from "@/components/invite/signature/SignatureInviteExperience";
import { getLocalizedPreview } from "@/data/previews/getLocalizedPreview";
import { getTemplateBySlug } from "@/data/templatesCatalog";
import { TEMPLATE_SLUGS } from "@/lib/constants";
import { recordToExperienceData, sanitizeSlug, templateToExperienceData } from "@/lib/inviteUtils";
import type { Locale } from "@/lib/localeCatalog";
import { hasSignatureInvite } from "@/lib/signatureInvites";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

const DEMO_BAR_COPY: Record<Locale, { back: string; use: string }> = {
  EN: { back: "All Designs", use: "Use This Design" },
  DE: { back: "Alle Designs", use: "Design verwenden" },
  TR: { back: "Tüm Tasarımlar", use: "Bu Tasarımı Kullan" },
  AR: { back: "كل التصاميم", use: "استخدم هذا التصميم" },
  FR: { back: "Tous les modèles", use: "Utiliser ce modèle" },
  ES: { back: "Todos los diseños", use: "Usar este diseño" },
  IT: { back: "Tutti i modelli", use: "Usa questo design" },
  NL: { back: "Alle ontwerpen", use: "Gebruik dit ontwerp" },
  RU: { back: "Все дизайны", use: "Выбрать дизайн" },
  PL: { back: "Wszystkie wzory", use: "Użyj tego wzoru" },
  PT: { back: "Todos os modelos", use: "Usar este modelo" },
  SQ: { back: "Të gjitha modelet", use: "Përdor këtë model" },
};

export function generateStaticParams() {
  return TEMPLATE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/i/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const tpl = getTemplateBySlug(slug);
  const dbInvite = tpl ? null : await InvitationStore.findBySlug(slug);
  const { urlLocale, seoLocale } = await TranslationService.GetSeoTranslations();
  const localizedTpl = tpl ? getLocalizedPreview(tpl, seoLocale) : null;

  const ogImagePath = `/i/${slug}/opengraph-image`;
  const title = dbInvite?.published
    ? `${dbInvite.hostsLine} — ${dbInvite.dateLabel}`
    : tpl && localizedTpl
      ? `${localizedTpl.hostsLine} — ${tpl.name} | Elegant Invites`
      : "Invitation — Elegant Invites";
  const description = dbInvite?.published
    ? `${dbInvite.headline || dbInvite.venueName} · ${dbInvite.venueCity}`
    : tpl
      ? tpl.tagline[seoLocale]
      : "Digital luxury invitation.";

  const baseMeta = MetaTagService.CreateMetaTags(
    { title, description, tags: ["digital invitation", "rsvp"], url: `/i/${slug}` },
    urlLocale,
  );

  return {
    ...baseMeta,
    openGraph: {
      ...baseMeta.openGraph,
      images: [{ url: ogImagePath, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImagePath],
    },
  };
}

export default async function PublicInvitePage(props: PageProps<"/i/[slug]">) {
  const { slug } = await props.params;
  const sp = await props.searchParams;
  const embedded = sp.embed === "1";

  const tpl = getTemplateBySlug(slug);
  if (tpl) {
    const locale = await TranslationService.GetUserLocale();
    const experience = templateToExperienceData(tpl, locale);
    const barCopy = DEMO_BAR_COPY[locale] ?? DEMO_BAR_COPY.EN;

    return (
      <>
        {hasSignatureInvite(experience.templateSlug) ? (
          <main className="min-h-screen">
            <SignatureInviteExperience data={experience} />
          </main>
        ) : (
          <InviteStageBackdrop envelopeBg={experience.envelopeBg} accentColor={experience.palette.accent}>
            <LuxuryInviteExperience data={experience} />
          </InviteStageBackdrop>
        )}
        {!embedded && (
          <DemoInviteActionBar
            templateSlug={tpl.slug}
            templateName={tpl.name}
            locale={locale}
            backLabel={barCopy.back}
            useDesignLabel={barCopy.use}
          />
        )}
      </>
    );
  }

  const dbInvite = await InvitationStore.findBySlug(slug);
  if (!dbInvite || !dbInvite.published) notFound();

  const rawGuestCode = typeof sp.g === "string" ? sanitizeSlug(sp.g) : "";
  const matchedGuest = rawGuestCode
    ? dbInvite.extras?.guestList?.find((entry) => entry.code === rawGuestCode) ?? null
    : null;
  const vipGuest = matchedGuest
    ? {
        code: matchedGuest.code,
        name: matchedGuest.name,
        maxGuests: matchedGuest.maxGuests,
        tableLabel: matchedGuest.tableLabel,
        vipNote: matchedGuest.vipNote,
      }
    : null;

  const experience = recordToExperienceData(dbInvite, vipGuest);
  if (hasSignatureInvite(experience.templateSlug)) {
    return (
      <main className="min-h-screen">
        <SignatureInviteExperience data={experience} />
      </main>
    );
  }
  return (
    <InviteStageBackdrop envelopeBg={experience.envelopeBg} accentColor={experience.palette.accent}>
      <LuxuryInviteExperience data={experience} />
    </InviteStageBackdrop>
  );
}
