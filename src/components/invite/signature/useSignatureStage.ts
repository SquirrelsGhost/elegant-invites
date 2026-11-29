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
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--mx", (e.clientX / window.innerWidth).toFixed(3));
        root.style.setProperty("--my", (e.clientY / window.innerHeight).toFixed(3));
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
