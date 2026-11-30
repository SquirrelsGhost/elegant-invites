// Needs scroll position to pick the active chapter and fill the gold rail beside the steps
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import JourneyStage from "@/components/home/journey/JourneyStage";
import JourneyStepItem from "@/components/home/journey/JourneyStepItem";
import type { ITranslation } from "@/translations/ITranslation";

interface HowItWorksJourneyProps {
  steps: ITranslation["HowItWorks"]["steps"];
}

export default function HowItWorksJourney({ steps }: HowItWorksJourneyProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const inViewRef = useRef(false);
  const [active, setActive] = useState(0);
  const { scrollY } = useScroll();
  const rail = useMotionValue(0);
  const railFill = useSpring(rail, { stiffness: 120, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { rootMargin: "240px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useMotionValueEvent(scrollY, "change", () => {
    if (!inViewRef.current) return;
    const stage = stageRef.current?.getBoundingClientRect();
    const list = listRef.current?.getBoundingClientRect();
    if (!stage || !list || list.height === 0) return;
    const viewport = window.innerHeight;
    // Side by side the reading line is mid-screen; stacked it is the middle of the space under the stage.
    const stacked = stage.left < list.right && stage.right > list.left;
    const readingLine = stacked ? (Math.min(viewport, Math.max(0, stage.bottom)) + viewport) / 2 : viewport / 2;
    const progress = Math.min(1, Math.max(0, (readingLine - list.top) / list.height));
    rail.set(progress);
    const next = Math.min(steps.length - 1, Math.floor(progress * steps.length));
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <div ref={rootRef} className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-16">
      <div ref={stageRef} className="hx-journey-sticky sticky top-[4.9rem] z-10 self-start md:top-[14vh]">
        <JourneyStage active={active} total={steps.length} />
      </div>

      <ol ref={listRef} className="relative">
        <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-0 w-px bg-[var(--border)]" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: railFill }}
          className="absolute bottom-0 left-[5px] top-0 w-px origin-top bg-gradient-to-b from-[var(--accent-soft)] to-[var(--accent)]"
        />
        {steps.map((step, i) => (
          <JourneyStepItem
            key={step.num}
            num={step.num}
            title={step.title}
            desc={step.desc}
            active={i === active}
            reached={i <= active}
          />
        ))}
      </ol>
    </div>
  );
}
