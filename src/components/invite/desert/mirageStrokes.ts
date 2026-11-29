export interface MirageStroke {
  d: string;
  from: number;
  to: number;
  faint?: boolean;
}

/** A pointed Arabian arch standing on `base`, springing at `spring` and meeting at `apex`. */
export function pointedArch(x: number, width: number, base: number, spring: number, apex: number): string {
  const right = x + width;
  return `M${x} ${base} V${spring} C${x} ${spring - 14} ${x + width * 0.3} ${apex + 8} ${x + width / 2} ${apex} C${x + width * 0.7} ${apex + 8} ${right} ${spring - 14} ${right} ${spring} V${base}`;
}

function merlons(from: number, to: number, y: number): string {
  let d = "";
  for (let x = from; x + 7 <= to; x += 13) d += `M${x} ${y} v-8 h7 v8 `;
  return d.trim();
}

const WING_ARCHES = [212, 259, 306, 353] as const;

/** Arcade openings of one wing; reused as the lit windows once night falls. */
export const WING_ARCH_PATHS: readonly string[] = WING_ARCHES.map((x) => pointedArch(x, 34, 250, 212, 184));
export const GATE_ARCH_PATH = pointedArch(452, 96, 250, 198, 142);

/** Left half of the palace; the drawing mirrors it for the right half. */
export const WING_STROKES: readonly MirageStroke[] = [
  {
    d: "M98 250 C94 214 102 176 90 132 M90 132 C72 108 48 102 28 114 M90 132 C76 100 54 84 32 86 M90 132 C88 100 98 78 116 68 M90 132 C106 108 130 100 150 110 M90 132 C110 120 132 126 144 142 M90 132 C70 124 52 132 40 148",
    from: 0.04,
    to: 0.46,
  },
  { d: "M22 250 C40 240 60 240 76 250 M120 250 C132 242 144 242 152 250", from: 0.1, to: 0.4, faint: true },
  { d: `M156 250 V92 H200 V172 M156 142 H200 M167 102 V132 M178 102 V132 M189 102 V132 ${merlons(156, 200, 92)}`, from: 0.16, to: 0.58 },
  { d: `M200 172 H400 M200 250 V172 ${merlons(206, 398, 172)} M200 196 H400`, from: 0.26, to: 0.66 },
  { d: WING_ARCH_PATHS.join(" "), from: 0.36, to: 0.78 },
];

/** The gatehouse, its dome and the night sky above it. */
export const CENTRE_STROKES: readonly MirageStroke[] = [
  { d: "M20 250 H980", from: 0, to: 0.3 },
  { d: `M400 250 V124 H600 V250 ${merlons(404, 598, 124)} M400 148 H440 M560 148 H600`, from: 0.3, to: 0.7 },
  { d: `${GATE_ARCH_PATH} ${pointedArch(466, 68, 250, 202, 160)}`, from: 0.44, to: 0.82 },
  { d: "M438 124 V110 H562 V124 M448 110 C434 72 474 60 500 32 C526 60 566 72 552 110", from: 0.54, to: 0.9 },
  { d: "M500 32 V16 M499 3 a6.5 6.5 0 1 0 7 9 a5 5 0 1 1 -7 -9 M500 160 V178 M494 178 h12 l-2.5 13 h-7 z", from: 0.7, to: 1 },
  {
    d: "M806 34 a25 25 0 1 0 22 39 a19.5 19.5 0 1 1 -22 -39 M240 44 v10 M235 49 h10 M660 70 v8 M656 74 h8 M130 28 v6 M127 31 h6 M356 96 v6 M353 99 h6 M930 96 v6 M927 99 h6",
    from: 0.66,
    to: 1,
    faint: true,
  },
];

/** Still water in front of the palace. */
export const WATER_STROKES: readonly MirageStroke[] = [
  { d: "M250 272 H420 M580 272 H750 M310 296 H690 M380 322 H470 M530 322 H620 M430 350 H570", from: 0.62, to: 1, faint: true },
];
