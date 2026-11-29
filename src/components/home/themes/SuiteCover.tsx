import SuiteCoverClassic from "@/components/home/themes/SuiteCoverClassic";
import SuiteCoverScene from "@/components/home/themes/SuiteCoverScene";
import { isCoverScene } from "@/components/home/themes/suiteCoverScenes";
import type { SuiteFaceKind } from "@/components/home/themes/suiteFaces";

interface SuiteCoverProps {
  kind: SuiteFaceKind;
  delay?: number;
}

/** The cover a signature suite card opens with, the way its real invitation opens. */
export default function SuiteCover({ kind, delay = 0 }: SuiteCoverProps) {
  if (isCoverScene(kind)) return <SuiteCoverScene kind={kind} delay={delay} />;
  return <SuiteCoverClassic kind={kind} delay={delay} />;
}
