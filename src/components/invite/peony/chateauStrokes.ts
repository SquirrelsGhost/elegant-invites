export interface InkStroke {
  d: string;
  from: number;
  to: number;
  faint?: boolean;
}

export interface Wash {
  d: string;
  fill: string;
  at: number;
}

const blot = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;

const windowAt = (x: number, y: number, w = 22, h = 34) => `M${x} ${y}h${w}v${h}h${-w}ZM${x + w / 2} ${y}v${h}`;
const dormer = (x: number) => `M${x} 178V158l12-11l12 11V178`;
const tree = (x: number, flip: 1 | -1) =>
  `M${x} 330V268M${x} 286c${-44 * flip} -2 ${-58 * flip} -44 ${-32 * flip} -66c${-8 * flip} -36 ${40 * flip} -52 ${60 * flip} -28c${32 * flip} -8 ${48 * flip} 30 ${26 * flip} 54c${16 * flip} 28 ${-22 * flip} 48 ${-54 * flip} 40`;

/** The château in plum ink, in the order a hand would draw it. */
export const CHATEAU_STROKES: readonly InkStroke[] = [
  { d: "M36 330H764", from: 0, to: 0.3 },
  { d: "M250 330V200H550V330", from: 0.08, to: 0.42 },
  { d: "M240 200L272 140H528L560 200Z", from: 0.16, to: 0.5 },
  { d: "M190 330V170H250M550 170H610V330", from: 0.2, to: 0.52 },
  { d: "M180 170L220 84L260 170ZM540 170L580 84L620 170Z", from: 0.26, to: 0.58 },
  { d: "M220 84V62l15 6l-15 6M580 84V62l15 6l-15 6M302 140V112h18V140M480 140V112h18V140", from: 0.34, to: 0.62 },
  { d: [330, 388, 446].map(dormer).join(""), from: 0.36, to: 0.66 },
  { d: "M374 330V266a26 26 0 0 1 52 0V330M400 240V330M358 330h84M350 338h100", from: 0.4, to: 0.7 },
  { d: [272, 316, 462, 506].map((x) => windowAt(x, 216)).join(""), from: 0.44, to: 0.76 },
  { d: [272, 316, 462, 506].map((x) => windowAt(x, 274, 22, 38)).join(""), from: 0.5, to: 0.8 },
  { d: `${windowAt(211, 196, 18, 30)}${windowAt(571, 196, 18, 30)}${windowAt(211, 256, 18, 34)}${windowAt(571, 256, 18, 34)}`, from: 0.52, to: 0.82 },
  { d: `${tree(118, 1)}${tree(682, -1)}`, from: 0.3, to: 0.8, faint: true },
  { d: "M296 330l11-28l11 28M482 330l11-28l11 28M380 340L318 394M420 340L482 394", from: 0.6, to: 0.9, faint: true },
  { d: "M628 66q9-9 18 0q9-9 18 0M676 96q7-7 14 0q7-7 14 0", from: 0.7, to: 0.95, faint: true },
];

/** Loose watercolour washes that flow in behind the ink once the drawing stands; deliberately a little off the lines. */
export const CHATEAU_WASHES: readonly Wash[] = [
  { d: blot(400, 112, 300, 72), fill: "#dbe8ee", at: 0.3 },
  { d: "M244 206H556V334H244Z", fill: "#f8e6d6", at: 0.44 },
  { d: "M186 174H254V334H186ZM546 174H614V334H546Z", fill: "#f3dcc9", at: 0.48 },
  { d: "M236 204L268 144H534L564 204Z", fill: "#b3c0d4", at: 0.52 },
  { d: "M176 174L221 90L264 174ZM536 174L581 90L624 174Z", fill: "#a7b6cd", at: 0.56 },
  { d: `${blot(116, 250, 60, 58)}${blot(684, 250, 60, 58)}`, fill: "#b5cdae", at: 0.6 },
  { d: blot(400, 366, 340, 26), fill: "#cbddba", at: 0.66 },
  { d: "M376 332V266a25 25 0 0 1 50 0V332Z", fill: "#dfa0ae", at: 0.72 },
  { d: `${blot(307, 316, 20, 15)}${blot(493, 316, 20, 15)}`, fill: "#eba9b6", at: 0.76 },
];
