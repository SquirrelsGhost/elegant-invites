import SparkBurst from "@/components/invite/signature/SparkBurst";

interface RsvpSuccessPanelProps {
  message: string;
  againLabel: string;
  onAgain: () => void;
}

export default function RsvpSuccessPanel({ message, againLabel, onAgain }: RsvpSuccessPanelProps) {
  return (
    <div role="status" className="flex flex-col items-center py-6 text-center">
      <span className="relative block h-20 w-20">
        <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
          <circle className="inv-check-ring" cx="40" cy="40" r="37" strokeWidth="1.25" pathLength={1} />
          <path className="inv-check-mark" d="M26 41.5 36 51 55 30" strokeWidth="2" pathLength={1} />
        </svg>
        <SparkBurst active count={16} radius={84} />
      </span>
      <p className="font-editorial mt-6 max-w-xs text-2xl leading-snug font-medium italic">{message}</p>
      <button
        type="button"
        onClick={onAgain}
        className="mt-6 cursor-pointer text-[10px] font-semibold uppercase tracking-[0.22em] underline-offset-4 opacity-60 transition-opacity hover:underline hover:opacity-100"
      >
        {againLabel}
      </button>
    </div>
  );
}
