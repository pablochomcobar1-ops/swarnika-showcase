/**
 * One shared, passive scroll listener. `isScrolling()` is true while the page is moving
 * and for 160 ms after it stops. Heavy GPU work checks it to stay out of the way of scrolling.
 */
let active = false;
let timer = 0;
let started = false;
const listeners = new Set<(scrolling: boolean) => void>();

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  window.addEventListener(
    "scroll",
    () => {
      if (!active) {
        active = true;
        listeners.forEach((l) => l(true));
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        active = false;
        listeners.forEach((l) => l(false));
      }, 160);
    },
    { passive: true },
  );
}

export function isScrolling() {
  start();
  return active;
}

export function onScrollActivity(fn: (scrolling: boolean) => void) {
  start();
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
