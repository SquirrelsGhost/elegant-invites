import { Minus, Plus } from "lucide-react";

interface RsvpGuestStepperProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
}

export default function RsvpGuestStepper({ label, value, min = 1, max = 12, onChange }: RsvpGuestStepperProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="inv-eyebrow">{label}</span>
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="inv-step"
          aria-label={`${label} −1`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <output className="font-editorial w-8 text-center text-3xl font-semibold tabular-nums" aria-live="polite">
          {value}
        </output>
        <button
          type="button"
          className="inv-step"
          aria-label={`${label} +1`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
