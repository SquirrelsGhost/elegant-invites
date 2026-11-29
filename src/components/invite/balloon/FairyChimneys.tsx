import type { CSSProperties } from "react";
import { FAIRY_CHIMNEYS, ROCK_GROUND, ROCK_RIDGE } from "@/components/invite/balloon/rockShapes";

interface FairyChimneysProps {
  /** night: one dark silhouette. dawn: pastel rock. lit: pastel rock with glowing windows. */
  tone: "night" | "dawn" | "lit";
  className?: string;
}

/** The valley floor: a far ridge, two rows of fairy chimneys and a rolling foreground. */
export default function FairyChimneys({ tone, className }: FairyChimneysProps) {
  return (
    <svg className={className ? `kb-rocks ${className}` : "kb-rocks"} data-tone={tone} viewBox="0 0 800 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path className="kb-rock-ridge" d={ROCK_RIDGE} />
      {FAIRY_CHIMNEYS.map((rock, i) => (
        <g key={rock.x} className={`kb-rock kb-rock-${rock.layer}`}>
          <path className="kb-rock-body" d={rock.body} />
          <path className="kb-rock-cap" d={rock.cap} />
          {tone !== "night" && <path className="kb-rock-window" d={rock.window} style={{ "--tw": `${(i * 0.37) % 2.4}s` } as CSSProperties} />}
        </g>
      ))}
      <path className="kb-rock-ground" d={ROCK_GROUND} />
    </svg>
  );
}
