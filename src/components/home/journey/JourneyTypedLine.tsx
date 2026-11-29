// Needs a timer to type the hosts' names one letter at a time
"use client";

import { useEffect, useState } from "react";

interface JourneyTypedLineProps {
  text: string;
  playing: boolean;
  caretColor: string;
}

export default function JourneyTypedLine({ text, playing, caretColor }: JourneyTypedLineProps) {
  const [count, setCount] = useState(0);
  const shown = playing ? text.slice(0, count) : text;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setCount((c) => (c >= text.length ? c : c + 1));
    }, 75);
    return () => window.clearInterval(timer);
  }, [playing, text]);

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{shown}</span>
      {playing && (
        <span
          aria-hidden="true"
          className="hx-caret ml-px inline-block h-[0.9em] w-px translate-y-[0.12em]"
          style={{ backgroundColor: caretColor }}
        />
      )}
    </span>
  );
}
