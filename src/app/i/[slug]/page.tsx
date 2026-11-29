import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InviteStageBackdrop from "@/components/invite/InviteStageBackdrop";
import LuxuryInviteExperience from "@/components/invite/LuxuryInviteExperience";
import SignatureInviteExperience from "@/components/invite/signature/SignatureInviteExperience";
import { getTemplateBySlug } from "@/data/templatesCatalog";
import { TEMPLATE_SLUGS } from "@/lib/constants";
import { hasSignatureInvite } from "@/lib/signatureInvites";
import { recordToExperienceData, templateToExperienceData } from "@/lib/inviteUtils";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export function generateStaticParams() {
  return TEMPLATE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/i/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const dbInvite = await InvitationStore.findBySlug(slug);
  const tpl = dbInvite?.published ? null : getTemplateBySlug(slug);
  const { urlLocale, seoLocale } = await TranslationService.GetSeoTranslations();

  const ogImagePath = `/i/${slug}/opengraph-image`;
  const title = dbInvite?.published
    ? `${dbInvite.hostsLine} — ${dbInvite.dateLabel}`
    : tpl
      ? `${tpl.preview.hostsLine} — ${tpl.name} | Elegant Invites`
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
  const dbInvite = await InvitationStore.findBySlug(slug);
  if (dbInvite && dbInvite.published) {
    const experience = recordToExperienceData(dbInvite);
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

  const tpl = getTemplateBySlug(slug);
  if (!tpl) notFound();

  const locale = await TranslationService.GetUserLocale();
  const experience = templateToExperienceData(tpl, locale);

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
