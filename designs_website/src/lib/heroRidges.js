import { ridgePath, ridgeLine } from './ridges';

/**
 * Single source of truth for the hero mountain range. The hero fills these paths;
 * the page loader traces their crest lines with the exact same geometry.
 *
 * Layer stack, back → front. The name sits between `mid` and `near`,
 * so the two front ridges mask it (Foreground Masking Parallax).
 * depth: mouse parallax strength · scroll: yPercent travelled while the hero scrolls out.
 */
export const RIDGE_VIEWBOX = '0 0 1600 1000';
export const RIDGE_ASPECT = 'xMidYMax slice';

const BACK = [
  { id: 'far', top: '#c4643a', bottom: '#7a3a22', depth: 0.12, scroll: 22,
    opts: { seed: 11, base: 0.64, amp: 0.16, roughness: 0.6, peaks: [{ x: 0.22, h: 0.14, w: 0.1 }, { x: 0.76, h: 0.12, w: 0.12 }] } },
  { id: 'mid', top: '#6e3420', bottom: '#3a1d14', depth: 0.25, scroll: 14,
    opts: { seed: 4, base: 0.74, amp: 0.15, roughness: 0.6, peaks: [{ x: 0.66, h: 0.2, w: 0.08 }, { x: 0.06, h: 0.12, w: 0.08 }] } },
];
const FRONT = [
  { id: 'near', top: '#3a2016', bottom: '#1d120d', depth: 0.55, scroll: -6,
    opts: { seed: 23, base: 0.84, amp: 0.12, roughness: 0.62, peaks: [{ x: 0.35, h: 0.32, w: 0.075 }, { x: 0.9, h: 0.16, w: 0.08 }] } },
  { id: 'front', top: '#141110', bottom: '#0c0c0b', depth: 0.85, scroll: -34,
    opts: { seed: 7, base: 0.95, amp: 0.09, roughness: 0.62, peaks: [{ x: 0.61, h: 0.46, w: 0.07 }, { x: 0.14, h: 0.16, w: 0.07 }, { x: 0.86, h: 0.1, w: 0.06 }] } },
];

const withPaths = (l) => ({ ...l, fill: ridgePath(l.opts), crest: ridgeLine(l.opts) });

export const RIDGES_BACK = BACK.map(withPaths);
export const RIDGES_FRONT = FRONT.map(withPaths);
/** Back → front: the order the loader draws them in. */
export const RIDGES = [...RIDGES_BACK, ...RIDGES_FRONT];
