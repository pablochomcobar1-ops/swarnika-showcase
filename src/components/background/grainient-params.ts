export type GrainParams = { sindoor: number; gold: number; flow: number };

/** Approved tunings (Task 5): C · Rich on the home hero, B · Medium everywhere else. */
export const RICH: GrainParams = { sindoor: 1.8, gold: 0.5, flow: 1.4 };
export const MEDIUM: GrainParams = { sindoor: 1.1, gold: 0.32, flow: 1.0 };

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Blend from `a` to `b` by `t` (clamped to 0..1). */
export function mixParams(a: GrainParams, b: GrainParams, t: number): GrainParams {
  const k = clamp01(t);
  return { sindoor: a.sindoor + (b.sindoor - a.sindoor) * k, gold: a.gold + (b.gold - a.gold) * k, flow: a.flow + (b.flow - a.flow) * k };
}

/** On the home page the background is Rich at the top and reaches Medium after ~90% of one screen of scroll. */
export function paramsForScroll(scrollY: number, viewportH: number, heroBoost: boolean): GrainParams {
  if (!heroBoost) return MEDIUM;
  return mixParams(RICH, MEDIUM, scrollY / Math.max(1, viewportH * 0.9));
}
