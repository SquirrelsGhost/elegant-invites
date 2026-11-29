// Needs Framer Motion presence to dissolve between the three scenes on the velvet stage
"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import JourneyScenePersonalize from "@/components/home/journey/JourneyScenePersonalize";
import JourneyScenePick from "@/components/home/journey/JourneyScenePick";
import JourneySceneShare from "@/components/home/journey/JourneySceneShare";

interface JourneyStageProps {
  active: number;
  total: number;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function renderScene(index: number, playing: boolean) {
  if (index === 1) return <JourneyScenePersonalize playing={playing} />;
  if (index === 2) return <JourneySceneShare playing={playing} />;
  return <JourneyScenePick playing={playing} />;
}

export default function JourneyStage({ active, total }: JourneyStageProps) {
  const playing = !useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="hx-stage relative h-[42svh] min-h-[300px] overflow-hidden rounded-[2rem] md:h-[min(72vh,640px)]"
    >
      <span className="atelier-grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      <span className="hx-stage-frame" />

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 0.92, filter: "blur(14px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.06, filter: "blur(14px)" }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="scale-[0.82] md:scale-100 lg:scale-[1.38]">{renderScene(active, playing)}</div>
        </motion.div>
      </AnimatePresence>

      <div className="font-editorial absolute left-6 top-5 h-10 overflow-hidden text-4xl font-light italic leading-10 text-[#e6cb95] md:left-8 md:top-7">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={active}
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="block"
          >
            0{active + 1}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2.5 md:bottom-8">
        {Array.from({ length: total }, (_, i) => (
          <motion.span
            key={i}
            animate={{ width: i === active ? 28 : 6, opacity: i === active ? 1 : 0.4 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="h-px bg-[#e6cb95]"
          />
        ))}
      </div>
    </div>
  );
}
