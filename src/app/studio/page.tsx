import type { Metadata } from "next";
import { headers } from "next/headers";
import SiteFooter from "@/components/footer/SiteFooter";
import SiteHeader from "@/components/navigation/SiteHeader";
import StudioWorkspace from "@/components/studio/StudioWorkspace";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(
    { ...t.LoginMeta, title: `${t.Studio.title} — Elegant Invites`, description: t.Studio.subtitle, url: "/studio" },
    urlLocale,
  );
}

export default async function StudioPage(props: PageProps<"/studio">) {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);
  const hdrs = await headers();
  const userName = decodeURIComponent(hdrs.get("x-user-name") ?? "Host");
  const sp = await props.searchParams;
  const rawTemplate = typeof sp.template === "string" ? sp.template.trim() : undefined;
  const checkoutState = typeof sp.checkout === "string" ? sp.checkout.trim() : undefined;
  const checkoutSessionId = typeof sp.session_id === "string" ? sp.session_id.trim() : undefined;

  return (
    <>
      <SiteHeader locale={locale} currentPath="/studio" nav={t.Nav} />
      <main className="flex-1 px-5 py-10 sm:py-14">
        <StudioWorkspace
          userName={userName}
          locale={locale}
          initialTemplateSlug={rawTemplate}
          checkoutState={checkoutState}
          checkoutSessionId={checkoutSessionId}
          copy={t.Studio}
        />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
