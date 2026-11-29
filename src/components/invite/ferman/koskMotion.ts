import type { Variants } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Shared entrance variants for the pavilion miniature; `custom` is the element's place in the order. */
export const KOSK_RISE: Variants = {
  hidden: { y: 46, opacity: 0 },
  shown: (order: number) => ({ y: 0, opacity: 1, transition: { duration: 1.3, ease: EASE, delay: order * 0.16 } }),
};

export const KOSK_GROW: Variants = {
  hidden: { scaleY: 0, opacity: 0 },
  shown: (order: number) => ({ scaleY: 1, opacity: 1, transition: { type: "spring", stiffness: 90, damping: 12, delay: 0.7 + order * 0.07 } }),
};

export const KOSK_POP: Variants = {
  hidden: { scale: 0, opacity: 0 },
  shown: (order: number) => ({ scale: 1, opacity: 1, transition: { type: "spring", stiffness: 170, damping: 12, delay: 1 + order * 0.13 } }),
};
