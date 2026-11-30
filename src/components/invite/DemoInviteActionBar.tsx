import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";

interface DemoInviteActionBarProps {
  templateSlug: string;
  templateName: string;
  locale: Locale;
  backLabel: string;
  useDesignLabel: string;
}

export default function DemoInviteActionBar({
  templateSlug,
  templateName,
  locale,
  backLabel,
  useDesignLabel,
}: DemoInviteActionBarProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div className="pointer-events-auto flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-[#14110e]/88 p-1.5 text-xs text-[#f6f1e7] shadow-[0_20px_50px_-14px_rgba(0,0,0,0.75)] backdrop-blur-xl">
        <Link
          href={buildLocalizedPath("/templates", locale)}
          className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-medium text-[#f6f1e7]/85 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.7} />
          <span>{backLabel}</span>
        </Link>

        <span className="hidden truncate px-1 text-[11px] font-medium text-[#d8b572] sm:inline">
          {templateName}
        </span>

        <Link
          href={`${buildLocalizedPath("/studio", locale)}?template=${templateSlug}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#d8b572] px-4 py-2 font-semibold text-[#14110e] transition-transform duration-200 hover:scale-[1.02]"
        >
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
          <span>{useDesignLabel}</span>
        </Link>
      </div>
    </div>
  );
}
