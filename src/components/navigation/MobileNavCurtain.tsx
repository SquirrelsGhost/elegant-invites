// Needs Framer Motion state and keyboard listener for the full-screen editorial mobile nav curtain
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import SparkGlyph from "@/components/home/SparkGlyph";
import HeaderAuthAction from "@/components/navigation/HeaderAuthAction";

interface NavItem {
  href: string;
  label: string;
  active: boolean;
}

interface MobileNavCurtainProps {
  items: readonly NavItem[];
  loginHref: string;
  accountHref: string;
  loginLabel: string;
  accountLabel: string;
  languageSwitcherSlot: ReactNode;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function MobileNavCurtain({
  items,
  loginHref,
  accountHref,
  loginLabel,
  accountLabel,
  languageSwitcherSlot,
}: MobileNavCurtainProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="relative z-50 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
      >
        <span className="relative h-3.5 w-4">
          <span
            className={`absolute left-0 h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              open ? "top-1.5 rotate-45" : "top-0.5 rotate-0"
            }`}
          />
          <span
            className={`absolute left-0 h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              open ? "top-1.5 -rotate-45" : "top-2.5 rotate-0"
            }`}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg)]/95 px-6 pb-10 pt-24 backdrop-blur-3xl"
          >
            <div className="space-y-2">
              {items.map((item, idx) => (
                <div key={item.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: 36, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ duration: 0.48, delay: 0.05 + idx * 0.06, ease: EDITORIAL_EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between border-b border-[var(--border)]/70 py-4"
                    >
                      <span className="font-editorial text-4xl font-medium tracking-tight text-[var(--ink)]">
                        {item.label}
                      </span>
                      <SparkGlyph
                        className={
                          item.active
                            ? "h-3.5 w-3.5 text-[var(--accent)]"
                            : "h-3 w-3 text-[var(--border)] transition-colors group-hover:text-[var(--accent)]"
                        }
                      />
                    </Link>
                  </motion.div>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EDITORIAL_EASE }}
              className="space-y-4"
            >
              <div className="flex justify-center">{languageSwitcherSlot}</div>
              <HeaderAuthAction
                loginHref={loginHref}
                accountHref={accountHref}
                loginLabel={loginLabel}
                accountLabel={accountLabel}
                variant="mobile"
                onNavigate={() => setOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
