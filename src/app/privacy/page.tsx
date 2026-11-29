import type { Metadata } from "next";
import SiteFooter from "@/components/footer/SiteFooter";
import LegalDocumentCard from "@/components/legal/LegalDocumentCard";
import SiteHeader from "@/components/navigation/SiteHeader";
import { SUPPORT_EMAIL } from "@/lib/constants";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.PrivacyMeta, urlLocale);
}

export default async function PrivacyPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);

  return (
    <>
      <SiteHeader locale={locale} currentPath="/privacy" nav={t.Nav} />
      <main className="flex-1 px-5 py-16">
        <LegalDocumentCard
          title={t.Footer.privacy}
          paragraphs={[
            "We process account credentials, invitation metadata, and guest RSVP submissions strictly to operate your digital invitation.",
            "Authentication cookies use httpOnly, SameSite=Lax, and rotating server-side session tokens.",
            `Privacy inquiries: ${SUPPORT_EMAIL}.`,
          ]}
        />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
