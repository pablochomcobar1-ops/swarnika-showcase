import { ViewTransition, type ReactNode } from "react";

/**
 * Curtain transition. Wrap each page's content in this (not the layout: layouts persist across
 * navigations, so enter/exit would never fire there). The old page dims and lifts; the new one wipes up.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="curtain" exit="curtain" default="none">
      {children}
    </ViewTransition>
  );
}
