// Needs Framer Motion state, body scroll lock, and React portal to escape Fluid Island header backdrop-filter
"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import BrandSealMark from "@/components/brand/BrandSealMark";
import SparkGlyph from "@/components/home/SparkGlyph";
import HeaderAuthAction from "@/components/navigation/HeaderAuthAction";
import { BRAND_NAME } from "@/lib/constants";

interface NavItem {
  href: string;
  label: string;
  active: boolean;
}

interface MobileNavCurtainProps {
  items: readonly NavItem[];
  homeHref?: string;
  loginHref: string;
  accountHref: string;
  loginLabel: string;
  accountLabel: string;
  languageSwitcherSlot: ReactNode;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const emptySubscribe = () => () => {};

export default function MobileNavCurtain({
  items,
  homeHref = "/",
  loginHref,
  accountHref,
  loginLabel,
  accountLabel,
  languageSwitcherSlot,
}: MobileNavCurtainProps) {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const overlay = (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-y-auto bg-[var(--bg)] px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-5"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border)]/70 pb-4">
              <Link
                href={homeHref}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-full"
              >
                <BrandSealMark className="h-9 w-9" />
                <span className="font-editorial text-xl font-semibold tracking-tight text-[var(--ink)]">
                  {BRAND_NAME}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-1">
              {items.map((item, idx) => (
                <div key={item.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 16, opacity: 0 }}
                    transition={{ duration: 0.42, delay: 0.04 + idx * 0.05, ease: EDITORIAL_EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between border-b border-[var(--border)]/70 py-3.5"
                    >
                      <span className="font-editorial text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl">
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
          </div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.18, ease: EDITORIAL_EASE }}
            className="space-y-4 pt-6"
          >
            <div className="flex justify-center" onClick={() => setOpen(false)}>
              {languageSwitcherSlot}
            </div>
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
  );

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

      {mounted ? createPortal(overlay, document.body) : null}
    </div>
  );
}
