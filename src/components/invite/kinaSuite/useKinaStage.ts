import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

interface KinaStage {
  rootRef: RefObject<HTMLDivElement | null>;
  /** True once the opening act has started to uncover the invitation. */
  revealed: boolean;
  /** True once the opening act has left the screen. */
  preludeDone: boolean;
  reveal: () => void;
  finish: () => void;
  replay: () => void;
}

/** Opening-act state shared by the kına experiences: locks scrolling until the prelude ends and feeds `--mx/--my` to the root. */
export function useKinaStage(): KinaStage {
  const [revealed, setRevealed] = useState(false);
  const [preludeDone, setPreludeDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reveal = useCallback(() => setRevealed(true), []);
  const finish = useCallback(() => setPreludeDone(true), []);
  const replay = useCallback(() => {
    setRevealed(false);
    setPreludeDone(false);
  }, []);

  useEffect(() => {
    if (preludeDone) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      html.style.overflow = previous;
    };
  }, [preludeDone]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia("(pointer: fine)").matches) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>(".vc-spotlight, .og-gloss, .am-cross, .oa-card"));
    if (targets.length === 0) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mx = (e.clientX / window.innerWidth).toFixed(4);
        const my = (e.clientY / window.innerHeight).toFixed(4);
        for (const el of targets) {
          el.style.setProperty("--mx", mx);
          el.style.setProperty("--my", my);
        }
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return { rootRef, revealed, preludeDone, reveal, finish, replay };
}
