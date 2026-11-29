import type { ComponentType } from "react";
import AlhambraFaceArt from "@/components/home/themes/AlhambraFaceArt";
import AmalfiFaceArt from "@/components/home/themes/AmalfiFaceArt";
import AtelierFaceArt from "@/components/home/themes/AtelierFaceArt";
import BalloonFaceArt from "@/components/home/themes/BalloonFaceArt";
import BohcaFaceArt from "@/components/home/themes/BohcaFaceArt";
import BosphorusFaceArt from "@/components/home/themes/BosphorusFaceArt";
import DesertFaceArt from "@/components/home/themes/DesertFaceArt";
import FermanFaceArt from "@/components/home/themes/FermanFaceArt";
import GulFaceArt from "@/components/home/themes/GulFaceArt";
import HennaFaceArt from "@/components/home/themes/HennaFaceArt";
import KinaFaceArt from "@/components/home/themes/KinaFaceArt";
import ObsidianFaceArt from "@/components/home/themes/ObsidianFaceArt";
import OpalineFaceArt from "@/components/home/themes/OpalineFaceArt";
import PeonyFaceArt from "@/components/home/themes/PeonyFaceArt";
import PerdeFaceArt from "@/components/home/themes/PerdeFaceArt";
import SoireeFaceArt from "@/components/home/themes/SoireeFaceArt";
import type { SuiteFaceKind } from "@/components/home/themes/suiteFaces";
import VelvetFaceArt from "@/components/home/themes/VelvetFaceArt";

interface SuiteFaceArtProps {
  kind: SuiteFaceKind;
}

const FACE_ART: Record<SuiteFaceKind, ComponentType> = {
  velvet: VelvetFaceArt,
  bosphorus: BosphorusFaceArt,
  amalfi: AmalfiFaceArt,
  obsidian: ObsidianFaceArt,
  atelier: AtelierFaceArt,
  soiree: SoireeFaceArt,
  kina: KinaFaceArt,
  desert: DesertFaceArt,
  bohca: BohcaFaceArt,
  gul: GulFaceArt,
  henna: HennaFaceArt,
  ferman: FermanFaceArt,
  balloon: BalloonFaceArt,
  perde: PerdeFaceArt,
  alhambra: AlhambraFaceArt,
  peony: PeonyFaceArt,
  opaline: OpalineFaceArt,
};

/** Backdrop art for a card in the look of its signature invitation theme. */
export default function SuiteFaceArt({ kind }: SuiteFaceArtProps) {
  const Art = FACE_ART[kind];
  return <Art />;
}
