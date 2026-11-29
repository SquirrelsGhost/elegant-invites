export interface FairyChimney {
  body: string;
  cap: string;
  window: string;
  x: number;
  layer: "back" | "front";
}

/** [centre x, base y, half width, height] for every chimney, back row first. */
const LAYOUT: readonly (readonly [number, number, number, number, "back" | "front"])[] = [
  [70, 236, 30, 96, "back"],
  [190, 232, 26, 122, "back"],
  [330, 238, 34, 88, "back"],
  [470, 232, 28, 132, "back"],
  [600, 236, 32, 100, "back"],
  [735, 234, 28, 116, "back"],
  [124, 272, 40, 132, "front"],
  [268, 276, 34, 104, "front"],
  [404, 274, 44, 150, "front"],
  [545, 278, 36, 112, "front"],
  [672, 274, 42, 138, "front"],
];

/** Cappadocia's fairy chimneys: a tuff cone with a darker basalt cap, and one carved window. */
export const FAIRY_CHIMNEYS: readonly FairyChimney[] = LAYOUT.map(([x, base, w, h, layer]) => {
  const top = base - h;
  return {
    x,
    layer,
    body: `M${x - w} ${base} C${x - w * 0.55} ${base - h * 0.45} ${x - w * 0.3} ${base - h * 0.75} ${x - w * 0.24} ${top} H${x + w * 0.24} C${x + w * 0.3} ${base - h * 0.75} ${x + w * 0.55} ${base - h * 0.45} ${x + w} ${base} Z`,
    cap: `M${x - w * 0.42} ${top + 3} Q${x} ${top - w * 1.05} ${x + w * 0.42} ${top + 3} Q${x} ${top + 10} ${x - w * 0.42} ${top + 3} Z`,
    window: `M${x - 4} ${base - h * 0.42} v-7 a4 4 0 0 1 8 0 v7 Z`,
  };
});

export const ROCK_RIDGE = "M0 214 C60 196 100 150 150 162 C200 172 232 124 290 134 C360 144 382 190 450 172 C520 152 560 112 620 132 C690 152 730 196 800 178 V300 H0 Z";
export const ROCK_GROUND = "M0 262 C120 244 260 268 400 256 C540 244 680 268 800 250 V300 H0 Z";
