// Needs the scroll position to warm the aura from morning pastels to a sunset glow
"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

interface AuraBackdropProps {
  /** Page scroll progress, 0 to 1. */
  progress: MotionValue<number>;
}

/** The fixed backdrop: large soft fields of colour drifting slowly; --p lets a warmer dusk layer fade in while the guest scrolls. */
export default function AuraBackdrop({ progress }: AuraBackdropProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const aura = ref.current;
    if (!aura) return;
    const apply = () => aura.style.setProperty("--p", progress.get().toFixed(3));
    apply();
    return progress.on("change", apply);
  }, [progress]);

  return (
    <div ref={ref} className="oa-aura" aria-hidden="true">
      <span className="oa-aura-blob oa-aura-lilac" />
      <span className="oa-aura-blob oa-aura-peach" />
      <span className="oa-aura-blob oa-aura-sky" />
      <span className="oa-aura-blob oa-aura-pink" />
      <span className="oa-aura-dusk" />
    </div>
  );
}
