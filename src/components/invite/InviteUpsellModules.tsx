import GiftRegistrySection from "@/components/invite/GiftRegistrySection";
import MultiEventTabsSection from "@/components/invite/MultiEventTabsSection";
import SeatingLookupSection from "@/components/invite/SeatingLookupSection";
import type { Locale } from "@/lib/localeCatalog";
import type { InviteExperienceData } from "@/types/invite.types";

interface InviteUpsellModulesProps {
  data: InviteExperienceData;
  locale: Locale;
}

export default function InviteUpsellModules({ data, locale }: InviteUpsellModulesProps) {
  const hasAny =
    Boolean(data.subEvents && data.subEvents.length > 0) ||
    Boolean(data.seatingLookupEnabled && !data.isDemo) ||
    Boolean(data.giftRegistry?.enabled);

  if (!hasAny) return null;

  return (
    <div className="px-4 pb-6">
      {data.subEvents && data.subEvents.length > 0 && (
        <MultiEventTabsSection subEvents={data.subEvents} locale={locale} palette={data.palette} />
      )}
      {data.seatingLookupEnabled && !data.isDemo && (
        <SeatingLookupSection inviteSlug={data.slug} locale={locale} palette={data.palette} />
      )}
      {data.giftRegistry?.enabled && (
        <GiftRegistrySection registry={data.giftRegistry} locale={locale} palette={data.palette} />
      )}
    </div>
  );
}
