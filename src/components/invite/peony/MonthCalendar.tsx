// Needs a scroll-driven motion value to draw the brush ring around the wedding day
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface MonthCalendarProps {
  year: number;
  /** 1 to 12. */
  month: number;
  day: number;
  localeTag: string;
  progress: MotionValue<number>;
}

/** 1 January 2024 was a Monday: used to read the weekday initials in the guest's language. */
const MONDAY = Date.UTC(2024, 0, 1);

/** The month of the wedding as a calendar leaf; a rose brush stroke circles the day. */
export default function MonthCalendar({ year, month, day, localeTag, progress }: MonthCalendarProps) {
  const ring = useTransform(progress, [0.35, 1], [0, 1], { clamp: true });
  const first = new Date(Date.UTC(year, month - 1, 1));
  const lead = (first.getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const monthName = new Intl.DateTimeFormat(localeTag, { month: "long", timeZone: "UTC" }).format(first);
  const initials = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(localeTag, { weekday: "narrow", timeZone: "UTC" }).format(new Date(MONDAY + i * 86_400_000)));
  const cells: (number | null)[] = [...Array.from({ length: lead }, () => null), ...Array.from({ length: total }, (_, i) => i + 1)];

  return (
    <div className="pa-cal">
      <p className="pa-cal-head font-editorial">
        <span className="pa-cal-month vc-foil">{monthName}</span>
        <span className="pa-cal-year">{year}</span>
      </p>
      <div className="pa-cal-grid" role="img" aria-label={`${day} ${monthName} ${year}`}>
        {initials.map((initial, i) => (
          <span key={`w${i}`} className="pa-cal-weekday" aria-hidden="true">
            {initial}
          </span>
        ))}
        {cells.map((value, i) =>
          value === day ? (
            <span key={i} className="pa-cal-day pa-cal-day-on font-editorial" aria-hidden="true">
              {value}
              <svg viewBox="0 0 100 100" className="pa-cal-ring">
                <motion.path d="M60 9C82 12 96 32 92 54C88 79 62 95 38 89C14 83 3 58 11 36C19 15 43 3 70 12" filter="url(#pa-dry-brush)" style={{ pathLength: ring }} />
              </svg>
            </span>
          ) : (
            <span key={i} className="pa-cal-day font-editorial" aria-hidden="true">
              {value}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
