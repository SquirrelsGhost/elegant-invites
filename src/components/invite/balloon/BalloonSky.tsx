// Needs the page scroll progress to turn dawn into day and float the balloon fleet upward
"use client";

import { useRef, type CSSProperties } from "react";
import { useMotionValueEvent, type MotionValue } from "framer-motion";
import type { BalloonSchemeName } from "@/components/invite/balloon/balloonPalette";
import HotAirBalloon from "@/components/invite/balloon/HotAirBalloon";
import SkyCloud from "@/components/invite/balloon/SkyCloud";

interface BalloonSkyProps {
  progress: MotionValue<number>;
}

interface FleetBalloon {
  scheme: BalloonSchemeName;
  left: string;
  top: string;
  width: string;
  depth: number;
  bob: number;
}

const FLEET: readonly FleetBalloon[] = [
  { scheme: "mustard", left: "7%", top: "16vh", width: "2.4rem", depth: 0.5, bob: 7 },
  { scheme: "teal", left: "80%", top: "10vh", width: "3rem", depth: 0.8, bob: 9 },
  { scheme: "indigo", left: "72%", top: "66vh", width: "4.2rem", depth: 1.5, bob: 8 },
  { scheme: "sky", left: "5%", top: "104vh", width: "5rem", depth: 2.2, bob: 10 },
  { scheme: "coral", left: "76%", top: "168vh", width: "4.6rem", depth: 2.6, bob: 7.5 },
  { scheme: "teal", left: "8%", top: "236vh", width: "3.6rem", depth: 2.5, bob: 9.5 },
  { scheme: "mustard", left: "78%", top: "318vh", width: "5.4rem", depth: 3.4, bob: 8.5 },
  { scheme: "blush", left: "6%", top: "380vh", width: "4.4rem", depth: 3.8, bob: 9 },
];

/** Fixed sky behind the invitation. It writes --p (page progress, 0 to 1) on itself; CSS does the rest. */
export default function BalloonSky({ progress }: BalloonSkyProps) {
  const ref = useRef<HTMLDivElement>(null);
  useMotionValueEvent(progress, "change", (value) => {
    ref.current?.style.setProperty("--p", value.toFixed(4));
  });

  return (
    <div ref={ref} className="kb-sky" aria-hidden="true">
      <span className="kb-sky-layer kb-sky-day" />
      <span className="kb-sun" />
      <SkyCloud className="kb-drift kb-drift-a" />
      <SkyCloud className="kb-drift kb-drift-b" />
      <SkyCloud className="kb-drift kb-drift-c" />
      {FLEET.map((balloon) => (
        <span
          key={balloon.top}
          className="kb-fleet"
          style={{ left: balloon.left, top: balloon.top, width: balloon.width, "--d": balloon.depth, "--bob": `${balloon.bob}s` } as CSSProperties}
        >
          <HotAirBalloon scheme={balloon.scheme} className="kb-bob" />
        </span>
      ))}
    </div>
  );
}
