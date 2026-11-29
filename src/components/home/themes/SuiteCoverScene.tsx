// Needs Framer Motion variants so each newer signature suite preview opens the way its real invitation does
"use client";

import { motion, type Variants } from "framer-motion";
import { COVER_SCENES, type CoverPiece, type CoverSceneKind } from "@/components/home/themes/suiteCoverScenes";

interface SuiteCoverSceneProps {
  kind: CoverSceneKind;
  delay?: number;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function pieceVariants(piece: CoverPiece): Variants {
  return {
    hidden: piece.from,
    shown: (delay: number) => ({
      ...piece.to,
      transition: { duration: piece.dur, delay: delay + piece.at, ease: EDITORIAL_EASE, times: piece.times },
    }),
  };
}

/** Veil, sand, bundle, rose, scroll, balloon and the other covers, each built from a few moving pieces. */
export default function SuiteCoverScene({ kind, delay = 0 }: SuiteCoverSceneProps) {
  return (
    <span aria-hidden="true" className={`hx-cover hx-sc-${kind}`}>
      {COVER_SCENES[kind].map((piece) => (
        <motion.span key={piece.cls} variants={pieceVariants(piece)} custom={delay} className={`hx-sc-piece hx-sc-${kind}-${piece.cls}`} />
      ))}
    </span>
  );
}
