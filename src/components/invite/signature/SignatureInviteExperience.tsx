// Needs client state for the bilingual guest switcher shared by all signature experiences
"use client";

import { useState } from "react";
import ZumrutBohcaExperience from "@/components/invite/bohca/ZumrutBohcaExperience";
import GulBahcesiExperience from "@/components/invite/gul/GulBahcesiExperience";
import TerracottaHennaExperience from "@/components/invite/henna/TerracottaHennaExperience";
import AmalfiBotanicalExperience from "@/components/invite/amalfi/AmalfiBotanicalExperience";
import AtelierMinimalExperience from "@/components/invite/atelier/AtelierMinimalExperience";
import BosphorusImperialExperience from "@/components/invite/bosphorus/BosphorusImperialExperience";
import DesertPearlExperience from "@/components/invite/desert/DesertPearlExperience";
import InviteLocaleSwitch from "@/components/invite/signature/InviteLocaleSwitch";
import InviteUpsellModules from "@/components/invite/InviteUpsellModules";
import PhotoWallLinkBanner from "@/components/invite/PhotoWallLinkBanner";
import VipGuestBanner from "@/components/invite/VipGuestBanner";
import VipGuestProvider from "@/components/invite/VipGuestContext";
import SultanahmetKinaExperience from "@/components/invite/kina/SultanahmetKinaExperience";
import ObsidianGoldExperience from "@/components/invite/obsidian/ObsidianGoldExperience";
import SoireeNoirExperience from "@/components/invite/soiree/SoireeNoirExperience";
import VelvetChampagneExperience from "@/components/invite/velvet/VelvetChampagneExperience";
import SehzadeFermanExperience from "@/components/invite/ferman/SehzadeFermanExperience";
import CappadociaDawnExperience from "@/components/invite/balloon/CappadociaDawnExperience";
import HayalPerdesiExperience from "@/components/invite/perde/HayalPerdesiExperience";
import AlhambraSapphireExperience from "@/components/invite/alhambra/AlhambraSapphireExperience";
import PeonyAquarelleExperience from "@/components/invite/peony/PeonyAquarelleExperience";
import OpalineAuraExperience from "@/components/invite/opaline/OpalineAuraExperience";
import InviteLegalStrip from "@/components/legal/InviteLegalStrip";
import { LOCALE_META, type Locale } from "@/lib/localeCatalog";
import { TRANSLATIONS } from "@/translations/Translations";
import type { InviteExperienceData } from "@/types/invite.types";

interface SignatureInviteExperienceProps {
  data: InviteExperienceData;
  previewMode?: boolean;
}

/** Keep in sync with SIGNATURE_INVITE_SLUGS in lib/signatureInvites.ts. */
const EXPERIENCES: Record<string, typeof VelvetChampagneExperience | undefined> = {
  "velvet-champagne-wedding": VelvetChampagneExperience,
  "istanbul-imperial-sunnet": BosphorusImperialExperience,
  "amalfi-botanical-wedding": AmalfiBotanicalExperience,
  "obsidian-gold-engagement": ObsidianGoldExperience,
  "atelier-minimal-wedding": AtelierMinimalExperience,
  "soiree-noir-vip": SoireeNoirExperience,
  "bosphorus-kina-ruby": SultanahmetKinaExperience,
  "desert-pearl-wedding": DesertPearlExperience,
  "zumrut-bohca-kina": ZumrutBohcaExperience,
  "gul-bahcesi-kina": GulBahcesiExperience,
  "terracotta-henna-kina": TerracottaHennaExperience,
  "sehzade-ferman-sunnet": SehzadeFermanExperience,
  "cappadocia-dawn-sunnet": CappadociaDawnExperience,
  "hayal-perdesi-sunnet": HayalPerdesiExperience,
  "alhambra-sapphire-wedding": AlhambraSapphireExperience,
  "peony-aquarelle-wedding": PeonyAquarelleExperience,
  "opaline-aura-wedding": OpalineAuraExperience,
};

export default function SignatureInviteExperience({ data, previewMode = false }: SignatureInviteExperienceProps) {
  const [overrideLocale, setOverrideLocale] = useState<{ base: Locale; active: Locale } | null>(null);
  const guestLocale = overrideLocale && overrideLocale.base === data.locale ? overrideLocale.active : data.locale;
  const copy = TRANSLATIONS[guestLocale]?.InvitePreview ?? TRANSLATIONS.EN.InvitePreview;
  const locales = Array.from(
    new Set([data.locale, ...(data.secondaryLocale ? [data.secondaryLocale] : []), ...(data.extraLocales ?? [])]),
  );
  const Experience = EXPERIENCES[data.templateSlug];
  if (!Experience) return null;

  const { lang, dir } = LOCALE_META[guestLocale] ?? LOCALE_META.EN;

  return (
    <VipGuestProvider value={data.vipGuest}>
      <div dir={dir} lang={lang}>
        {data.vipGuest && (
          <div className="px-4 pt-6" style={{ backgroundColor: data.palette.surface }}>
            <VipGuestBanner guest={data.vipGuest} locale={guestLocale} palette={data.palette} />
          </div>
        )}
        <Experience
          data={data}
          copy={copy}
          locale={guestLocale}
          previewMode={previewMode}
          localeSwitch={
            locales.length > 1 ? (
              <InviteLocaleSwitch
                locales={locales}
                active={guestLocale}
                onChange={(loc) => setOverrideLocale({ base: data.locale, active: loc })}
              />
            ) : null
          }
        />
        <div style={{ backgroundColor: data.palette.surface, color: data.palette.ink }}>
          <InviteUpsellModules data={data} locale={guestLocale} />
          {data.photoLimit !== 0 && !previewMode && (
            <div className="pb-10 pt-4">
              <PhotoWallLinkBanner slug={data.slug} locale={guestLocale} palette={data.palette} />
            </div>
          )}
          <InviteLegalStrip locale={guestLocale} className="pb-8 pt-4" />
        </div>
      </div>
    </VipGuestProvider>
  );
}
