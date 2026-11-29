import type { InputHTMLAttributes } from "react";

interface RsvpFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "placeholder"> {
  label: string;
  value: string;
  onValueChange: (next: string) => void;
  multiline?: boolean;
}

/** Underlined field with a floating label (CSS :placeholder-shown, no JS state). */
export default function RsvpField({ label, value, onValueChange, multiline = false, ...rest }: RsvpFieldProps) {
  return (
    <label className="inv-field">
      {multiline ? (
        <textarea
          rows={2}
          maxLength={rest.maxLength}
          value={value}
          placeholder=" "
          onChange={(e) => onValueChange(e.target.value)}
        />
      ) : (
        <input {...rest} value={value} placeholder=" " onChange={(e) => onValueChange(e.target.value)} />
      )}
      <span>{label}</span>
    </label>
  );
}
