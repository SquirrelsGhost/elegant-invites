"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Computes the farthest viewport corner distance from a trigger center so a
 * circular View Transition clip-path expands cleanly across the entire screen.
 */
export function computeMaxRevealRadius(
  originX: number,
  originY: number,
  viewportWidth: number,
  viewportHeight: number,
): number {
  return Math.hypot(
    Math.max(originX, viewportWidth - originX),
    Math.max(originY, viewportHeight - originY),
  );
}

function subscribeDocumentDark(onStoreChange: () => void): () => void {
  if (typeof document === "undefined" || typeof MutationObserver === "undefined") {
    return () => {};
  }
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getDocumentDarkSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

function getServerDarkSnapshot(): boolean {
  return false;
}

export type AnimatedThemeTogglerProps = {
  className?: string;
  isDark?: boolean;
  onToggleTheme?: (nextDark: boolean) => void;
  ariaLabel?: string;
  title?: string;
  duration?: number;
  iconClassName?: string;
  sunClassName?: string;
  moonClassName?: string;
};

/**
 * Animated dark/light theme switcher using `framer-motion` icon morphing
 * and a circular View Transitions `clipPath` reveal when supported.
 */
export const AnimatedThemeToggler = ({
  className,
  isDark,
  onToggleTheme,
  ariaLabel = "Switch theme",
  title,
  duration = 700,
  iconClassName,
  sunClassName = "text-[var(--accent)]",
  moonClassName = "text-[var(--ink)]",
}: AnimatedThemeTogglerProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const documentDark = useSyncExternalStore(
    subscribeDocumentDark,
    getDocumentDarkSnapshot,
    getServerDarkSnapshot,
  );
  const darkMode = isDark ?? documentDark;

  const applyToggle = useCallback(
    (nextDark: boolean) => {
      if (onToggleTheme) {
        onToggleTheme(nextDark);
        return;
      }
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", nextDark);
      }
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem("theme", nextDark ? "dark" : "light");
        } catch {
          // Ignore storage quota / private mode restrictions
        }
      }
    },
    [onToggleTheme],
  );

  const onToggle = useCallback(async () => {
    const nextDark = !darkMode;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const canStartViewTransition =
      typeof document !== "undefined" &&
      typeof document.startViewTransition === "function" &&
      !reducedMotion;

    if (!buttonRef.current || !canStartViewTransition) {
      applyToggle(nextDark);
      return;
    }

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        applyToggle(nextDark);
      });
    });

    try {
      await transition.ready;
    } catch {
      return;
    }

    if (!buttonRef.current) return;

    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const maxDistance = computeMaxRevealRadius(
      centerX,
      centerY,
      window.innerWidth,
      window.innerHeight,
    );

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${centerX}px ${centerY}px)`,
          `circle(${maxDistance}px at ${centerX}px ${centerY}px)`,
        ],
      },
      {
        duration,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      },
    );
  }, [applyToggle, darkMode, duration]);

  return (
    <button
      ref={buttonRef}
      onClick={() => void onToggle()}
      aria-label={ariaLabel}
      title={title}
      className={cn(
        "flex items-center justify-center p-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 cursor-pointer",
        className,
      )}
      type="button"
    >
      <AnimatePresence mode="wait" initial={false}>
        {darkMode ? (
          <motion.span
            key="sun-icon"
            initial={{ opacity: 0, scale: 0.55, rotate: 25 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.33 }}
            aria-hidden="true"
            className={cn("inline-flex items-center justify-center", sunClassName)}
          >
            <Sun className={iconClassName ?? "h-4 w-4"} />
          </motion.span>
        ) : (
          <motion.span
            key="moon-icon"
            initial={{ opacity: 0, scale: 0.55, rotate: -25 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.33 }}
            aria-hidden="true"
            className={cn("inline-flex items-center justify-center", moonClassName)}
          >
            <Moon className={iconClassName ?? "h-4 w-4"} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};
