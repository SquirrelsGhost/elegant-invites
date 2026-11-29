import type { OrnamentStyle } from "@/types/invite.types";

interface TemplateOrnamentSvgProps {
  style: OrnamentStyle;
  accent: string;
  className?: string;
  animated?: boolean;
}

export default function TemplateOrnamentSvg({
  style,
  accent,
  className = "h-10 w-24",
  animated = false,
}: TemplateOrnamentSvgProps) {
  const animCls = animated ? `ornament-draw ${className}` : className;

  switch (style) {
    case "botanical":
      return (
        <svg viewBox="0 0 120 44" fill="none" className={animCls} aria-hidden="true">
          <path d="M10 22c19-10 35-10 50 0 15-10 31-10 50 0" stroke={accent} strokeWidth="1.05" />
          <path d="M22 25c12-4 24-4 38-3 14-1 26-1 38 3" stroke={accent} strokeWidth="0.7" opacity="0.55" />
          <path d="M40 16c-2-7-9-11-15-9 2 7 8 11 15 9Zm40 0c2-7 9-11 15-9-2 7-8 11-15 9Z" stroke={accent} strokeWidth="1" />
          <circle cx="60" cy="22" r="2.6" fill={accent} />
          <circle cx="60" cy="22" r="5.5" stroke={accent} strokeWidth="0.7" opacity="0.55" />
        </svg>
      );
    case "crest":
      return (
        <svg viewBox="0 0 120 44" fill="none" className={animCls} aria-hidden="true">
          <path d="M60 4L77 15v13c0 8.5-7.5 12.5-17 14.5-9.5-2-17-6-17-14.5V15L60 4Z" stroke={accent} strokeWidth="1.15" />
          <path d="M60 8.5L72.5 16.5v10c0 6-5.5 9-12.5 10.8-7-1.8-12.5-4.8-12.5-10.8v-10L60 8.5Z" stroke={accent} strokeWidth="0.7" opacity="0.65" />
          <path d="M12 22h24M84 22h24" stroke={accent} strokeWidth="0.9" opacity="0.7" />
          <circle cx="60" cy="22" r="3.5" stroke={accent} strokeWidth="1" />
        </svg>
      );
    case "arch":
      return (
        <svg viewBox="0 0 120 44" fill="none" className={animCls} aria-hidden="true">
          <path d="M16 35h88M34 35V22a26 26 0 0 1 52 0v13" stroke={accent} strokeWidth="1.1" />
          <path d="M40 35V22.5a20 20 0 0 1 40 0V35" stroke={accent} strokeWidth="0.7" opacity="0.6" />
          <rect x="57.5" y="7.5" width="5" height="5" transform="rotate(45 60 10)" fill={accent} />
        </svg>
      );
    case "starburst":
      return (
        <svg viewBox="0 0 120 44" fill="none" className={animCls} aria-hidden="true">
          <path d="M60 3v38M41 22h38M47 9l26 26M73 9L47 35" stroke={accent} strokeWidth="1" />
          <path d="M10 22h23M87 22h23" stroke={accent} strokeWidth="0.8" opacity="0.65" />
          <circle cx="60" cy="22" r="7" stroke={accent} strokeWidth="0.7" opacity="0.5" />
          <circle cx="60" cy="22" r="3" fill={accent} />
        </svg>
      );
    case "filigree":
      return (
        <svg viewBox="0 0 120 44" fill="none" className={animCls} aria-hidden="true">
          <path d="M14 22c11-15 26-15 36 0 5 7.5 15 7.5 20 0 10-15 25-15 36 0" stroke={accent} strokeWidth="1.1" />
          <path d="M60 5l6.5 11-6.5 11-6.5-11L60 5Z" stroke={accent} strokeWidth="1" />
          <circle cx="29" cy="22" r="1.8" fill={accent} opacity="0.65" />
          <circle cx="91" cy="22" r="1.8" fill={accent} opacity="0.65" />
        </svg>
      );
    case "pearl":
      return (
        <svg viewBox="0 0 120 44" fill="none" className={animCls} aria-hidden="true">
          <path d="M12 22h30M78 22h30" stroke={accent} strokeWidth="0.9" opacity="0.7" />
          <circle cx="49" cy="22" r="2" fill={accent} opacity="0.65" />
          <circle cx="60" cy="22" r="5" stroke={accent} strokeWidth="1.1" />
          <circle cx="60" cy="22" r="2.1" fill={accent} />
          <circle cx="71" cy="22" r="2" fill={accent} opacity="0.65" />
        </svg>
      );
    case "monogram":
      return (
        <svg viewBox="0 0 120 44" fill="none" className={animCls} aria-hidden="true">
          <rect x="43" y="5" width="34" height="34" rx="17" stroke={accent} strokeWidth="1.1" />
          <rect x="47" y="9" width="26" height="26" rx="13" stroke={accent} strokeWidth="0.65" opacity="0.55" />
          <path d="M12 22h24M84 22h24" stroke={accent} strokeWidth="0.9" opacity="0.65" />
          <path d="M53 22h14" stroke={accent} strokeWidth="1.1" />
        </svg>
      );
    case "minimal":
    default:
      return (
        <svg viewBox="0 0 120 44" fill="none" className={animCls} aria-hidden="true">
          <path d="M16 22h34M70 22h34" stroke={accent} strokeWidth="0.95" opacity="0.7" />
          <rect x="56.5" y="18.5" width="7" height="7" transform="rotate(45 60 22)" stroke={accent} strokeWidth="1.05" />
          <circle cx="60" cy="22" r="1.7" fill={accent} />
        </svg>
      );
  }
}
