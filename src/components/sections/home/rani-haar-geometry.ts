/** Geometry for the Craft Story illustration: a Rani Haar on a quadratic chain curve. */
export const CHAIN = { x0: 90, y0: 90, cx: 300, cy: 520, x1: 510, y1: 90 };

export function onChain(t: number) {
  const { x0, y0, cx, cy, x1, y1 } = CHAIN;
  const u = 1 - t;
  return { x: u * u * x0 + 2 * u * t * cx + t * t * x1, y: u * u * y0 + 2 * u * t * cy + t * t * y1 };
}

export type Pendant = { x: number; y: number; size: number; drop: number; centre: boolean };

/** 13 kite pendants; the centre one is larger and carries the emerald. Pearl drops get longer toward the centre. */
export const PENDANTS: Pendant[] = Array.from({ length: 13 }, (_, i) => {
  const t = 0.1 + (i * 0.8) / 12;
  const { x, y } = onChain(t);
  const centre = i === 6;
  return { x, y, centre, size: centre ? 26 : 13, drop: centre ? 0 : 26 + (6 - Math.abs(i - 6)) * 5 };
});

export const kite = (p: Pendant) => `M${p.x} ${p.y - 2}l${p.size * 0.8} ${p.size}l${-p.size * 0.8} ${p.size * 1.3}l${-p.size * 0.8} ${-p.size * 1.3}z`;
export const CHAIN_PATH = `M${CHAIN.x0} ${CHAIN.y0}Q${CHAIN.cx} ${CHAIN.cy} ${CHAIN.x1} ${CHAIN.y1}`;
export const GUIDE_PATH = `M${CHAIN.x0 + 26} ${CHAIN.y0 + 14}Q${CHAIN.cx} ${CHAIN.cy - 46} ${CHAIN.x1 - 26} ${CHAIN.y1 + 14}`;
