import type { Metadata } from "next";
import { headers } from "next/headers";
import WorkspaceSessionCard from "@/components/auth/WorkspaceSessionCard";
import SiteFooter from "@/components/footer/SiteFooter";
import SiteHeader from "@/components/navigation/SiteHeader";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.LoginMeta, urlLocale);
}

export default async function CockpitPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);
  const hdrs = await headers();
  const userId = hdrs.get("x-user-id") ?? "cockpit-admin";
  const userName = decodeURIComponent(hdrs.get("x-user-name") ?? "Admin");
  const permissions = (hdrs.get("x-user-permissions") ?? "").split(",").filter(Boolean);

  return (
    <>
      <SiteHeader locale={locale} currentPath="/cockpit" nav={t.Nav} />
      <main className="flex-1 px-5 py-16">
        <WorkspaceSessionCard
          title="Owner Cockpit"
          subtitle="Zero-Trust operations console protected by capability `cockpit:*`."
          userId={userId}
          userName={userName}
          permissions={permissions}
          primaryLink={{ href: "/api/cockpit/overview", label: "Inspect Overview JSON" }}
        />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
