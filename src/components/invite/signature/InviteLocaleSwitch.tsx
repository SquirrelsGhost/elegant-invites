import type { Locale } from "@/lib/localeCatalog";

interface InviteLocaleSwitchProps {
  locales: readonly Locale[];
  active: Locale;
  onChange: (locale: Locale) => void;
  className?: string;
}

export default function InviteLocaleSwitch({ locales, active, onChange, className = "" }: InviteLocaleSwitchProps) {
  return (
    <div className={`flex gap-1.5 ${className}`}>
      {locales.map((loc) => (
        <button
          key={loc}
          type="button"
          aria-pressed={active === loc}
          onClick={() => onChange(loc)}
          className="cursor-pointer rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.18em] transition-colors duration-300"
          style={{
            borderColor: active === loc ? "var(--inv-accent)" : "var(--inv-line)",
            backgroundColor: active === loc ? "var(--inv-accent)" : "transparent",
            color: active === loc ? "var(--inv-on-accent)" : "var(--inv-ink)",
          }}
        >
          {loc}
        </button>
      ))}
    </div>
  );
}
