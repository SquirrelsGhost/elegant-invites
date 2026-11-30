import LanguageSwitcher from "@/components/navigation/LanguageSwitcher";
import SiteHeaderIsland from "@/components/navigation/SiteHeaderIsland";
import type { Locale } from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";

interface SiteHeaderProps {
  locale: Locale;
  currentPath: string;
  nav: ITranslation["Nav"];
}

export default function SiteHeader({ locale, currentPath, nav }: SiteHeaderProps) {
  return (
    <SiteHeaderIsland
      locale={locale}
      currentPath={currentPath}
      nav={nav}
      languageSwitcherSlot={<LanguageSwitcher currentLocale={locale} currentPath={currentPath} variant="dropdown" />}
      mobileLanguageSwitcherSlot={<LanguageSwitcher currentLocale={locale} currentPath={currentPath} variant="grid" />}
    />
  );
}
