import type { CSSProperties, ReactNode } from "react";

export function ScrollStackItem(props: { children?: ReactNode; itemClassName?: string; style?: CSSProperties }): ReactNode;

declare function ScrollStack(props: {
  children?: ReactNode;
  className?: string;
  itemDistance?: number;
  itemStackDistance?: number;
  stackPosition?: string | number;
  itemScale?: number;
  baseScale?: number;
  dimAmount?: number;
  blurAmount?: number;
  tiltAmount?: number;
  rotationAmount?: number;
  holdDistance?: number;
  smoothScroll?: boolean;
  snap?: boolean;
  useWindowScroll?: boolean;
  onStackComplete?: () => void;
}): ReactNode;
export default ScrollStack;
