import type { Metadata } from "next";
import StudioLivePreviewFrame from "@/components/studio/StudioLivePreviewFrame";
import { getTemplateBySlug, TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { templateToExperienceData } from "@/lib/inviteUtils";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Studio Preview — Elegant Invites",
    robots: { index: false, follow: false },
  };
}

export default async function StudioPreviewPage(props: PageProps<"/studio/preview">) {
  const sp = await props.searchParams;
  const rawTemplate = typeof sp.template === "string" ? sp.template.trim() : "";
  const tpl = (rawTemplate ? getTemplateBySlug(rawTemplate) : null) ?? TEMPLATES_CATALOG[0];
  const locale = await TranslationService.GetUserLocale();
  const initialData = { ...templateToExperienceData(tpl, locale), isDemo: true };

  return (
    <main className="min-h-screen">
      <StudioLivePreviewFrame initialData={initialData} />
    </main>
  );
}
