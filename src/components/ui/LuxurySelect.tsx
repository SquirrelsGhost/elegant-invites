// Needs portal placement, outside-click dismissal, keyboard navigation, and Framer Motion open transitions
"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { computeDropdownRect, type DropdownRect } from "@/components/ui/luxurySelectPosition";
import { cn } from "@/lib/utils";

export interface LuxurySelectOption {
  value: string;
  label: string;
  badge?: string;
  disabled?: boolean;
}

interface LuxurySelectProps {
  value: string;
  options: readonly LuxurySelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  disabled?: boolean;
  variant?: "field" | "pill" | "compact";
  align?: "start" | "end";
  className?: string;
}

const emptySubscribe = () => () => {};
const TRIGGER_VARIANTS: Record<NonNullable<LuxurySelectProps["variant"]>, string> = {
  field: "w-full rounded-xl px-3.5 py-2.5 text-sm",
  pill: "rounded-full px-4 py-2 text-xs font-semibold",
  compact: "rounded-full px-3 py-1 text-[11px] font-semibold",
};

export default function LuxurySelect({
  value, options, onChange, placeholder = "Select…", ariaLabel, disabled = false, variant = "field", align = "start", className,
}: LuxurySelectProps) {
  const [open, setOpen] = useState(false);
  const [rect, setRect] = useState<DropdownRect | null>(null);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const selected = options.find((o) => o.value === value);

  const syncRect = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    setRect(computeDropdownRect(el.getBoundingClientRect(), align, variant === "field" ? 0 : 210));
  }, [align, variant]);

  function toggleMenu() {
    if (disabled) return;
    if (open) { setOpen(false); return; }
    syncRect();
    setHighlightIdx(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  }

  function pickOption(opt: LuxurySelectOption) {
    if (opt.disabled) return;
    onChange(opt.value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!triggerRef.current?.contains(target) && !menuRef.current?.contains(target)) setOpen(false);
    };
    const onScroll = (e: Event) => { if (!menuRef.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent | globalThis.KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); triggerRef.current?.focus(); } };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", syncRect);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", syncRect);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, syncRect]);

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) { syncRect(); setOpen(true); }
      setHighlightIdx((i) => Math.min(options.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) { syncRect(); setOpen(true); }
      setHighlightIdx((i) => Math.max(0, i - 1));
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      const target = options[highlightIdx];
      if (target) pickOption(target);
    }
  }

  const menu = (
    <AnimatePresence>
      {open && rect && (
        <motion.div
          ref={menuRef} id={listboxId} role="listbox" aria-label={ariaLabel}
          initial={{ opacity: 0, y: rect.flipUp ? 6 : -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: rect.flipUp ? 4 : -4, scale: 0.98 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          style={{ top: rect.top, bottom: rect.bottom, left: rect.left, width: rect.width, maxHeight: rect.maxHeight }}
          className="fixed z-[90] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)]/96 p-1.5 shadow-[0_24px_60px_-18px_rgba(20,16,12,0.34)] ring-1 ring-[var(--accent)]/15 backdrop-blur-xl"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value} type="button" role="option" aria-selected={isSelected} disabled={opt.disabled}
                onMouseEnter={() => setHighlightIdx(idx)} onClick={() => pickOption(opt)}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition-colors sm:text-[13px]",
                  isSelected ? "bg-[var(--ink)] font-semibold text-[var(--bg)] shadow-xs"
                    : idx === highlightIdx ? "bg-[var(--surface-muted)] text-[var(--ink)]"
                      : "text-[var(--ink)] hover:bg-[var(--surface-muted)]",
                  opt.disabled && "cursor-not-allowed opacity-45",
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="truncate">{opt.label}</span>
                  {opt.badge && <span className={cn("shrink-0 text-[10px] font-bold uppercase tracking-wider", isSelected ? "text-[var(--accent)]" : "opacity-60")}>{opt.badge}</span>}
                </span>
                {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" strokeWidth={2.2} />}
              </button>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        ref={triggerRef} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={listboxId}
        aria-label={ariaLabel} disabled={disabled} onClick={toggleMenu} onKeyDown={handleKeyDown}
        className={cn(
          "flex cursor-pointer items-center justify-between gap-2 border bg-[var(--surface)] text-left text-[var(--ink)] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-55",
          open ? "border-[var(--accent)] ring-1 ring-[var(--accent)]/35" : "border-[var(--border)] hover:border-[var(--accent)]/60",
          TRIGGER_VARIANTS[variant], className,
        )}
      >
        <span className={cn("min-w-0 truncate", !selected && "text-[var(--ink-muted)]")}>{selected?.label ?? placeholder}</span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform duration-200", open ? "rotate-180 text-[var(--accent)]" : "text-[var(--ink-muted)]")} strokeWidth={1.75} />
      </button>
      {mounted ? createPortal(menu, document.body) : null}
    </>
  );
}
