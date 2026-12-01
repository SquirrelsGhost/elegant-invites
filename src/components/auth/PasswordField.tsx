// Needs client visibility state to toggle password masking with an accessible eye button
"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordFieldProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  className: string;
  required?: boolean;
  minLength?: number;
  autoComplete?: string;
  name?: string;
}

export default function PasswordField({
  value,
  onValueChange,
  placeholder,
  className,
  required = false,
  minLength,
  autoComplete,
  name,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        required={required}
        type={visible ? "text" : "password"}
        minLength={minLength}
        autoComplete={autoComplete}
        name={name}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={placeholder}
        className={`${className} pr-11`}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
      >
        {visible ? <EyeOff className="h-4 w-4" strokeWidth={1.7} /> : <Eye className="h-4 w-4" strokeWidth={1.7} />}
      </button>
    </div>
  );
}
