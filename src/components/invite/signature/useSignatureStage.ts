import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Shared stage logic of a signature invitation: the prelude state, scroll lock while it plays,
 * and the pointer position exposed as --mx / --my on the root element.
 */
export function useSignatureStage() {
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
    window.scrollTo(0, 0);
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
