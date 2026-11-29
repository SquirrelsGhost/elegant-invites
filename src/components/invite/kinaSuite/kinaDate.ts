export interface KinaDateParts {
  day: string;
  month: string;
  year: string;
  weekday: string;
}

export const KINA_LOCALE_TAG: Record<string, string> = { EN: "en-GB", DE: "de-DE", TR: "tr-TR" };

/** Splits an ISO date into display parts without shifting the calendar day across time zones. */
export function getKinaDateParts(eventDateIso: string, locale: string): KinaDateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(eventDateIso);
  if (!match) return null;
  const tag = KINA_LOCALE_TAG[locale] ?? "en-GB";
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return {
    day: match[3],
    year: match[1],
    month: new Intl.DateTimeFormat(tag, { month: "long", timeZone: "UTC" }).format(utc),
    weekday: new Intl.DateTimeFormat(tag, { weekday: "long", timeZone: "UTC" }).format(utc),
  };
}

export interface KinaHostNames {
  /** Two hosts joined by "&". */
  pair: [string, string] | null;
  /** "Zeynep'in Kına Gecesi" → the name set large, the occasion as a second line. */
  lead: string;
  rest: string;
}

export function splitKinaHosts(hostsLine: string): KinaHostNames {
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  if (names.length === 2) return { pair: [names[0], names[1]], lead: hostsLine, rest: "" };
  const [lead, ...rest] = hostsLine.trim().split(/\s+/);
  return rest.length > 0 && lead.length <= 11 ? { pair: null, lead, rest: rest.join(" ") } : { pair: null, lead: hostsLine, rest: "" };
}
