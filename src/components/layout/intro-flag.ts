export const INTRO_KEY = "swarnika-intro-seen";
export const INTRO_DONE_EVENT = "swarnika:intro-done";

/**
 * Runs inline in <head> before first paint. Decides once per browser whether the intro plays,
 * so repeat visitors (and no-JS visitors) never see a flash of it.
 *   data-intro="play"  → full intro
 *   data-intro="fade"  → reduced motion: quick fade only
 *   (absent)           → no intro
 */
export const INTRO_HEAD_SCRIPT = `(function(){try{if(localStorage.getItem("${INTRO_KEY}"))return;var r=matchMedia("(prefers-reduced-motion: reduce)").matches;document.documentElement.dataset.intro=r?"fade":"play";}catch(e){}})();`;

/** True while the intro is covering the page (hero animations wait for it). */
export function introIsPlaying(): boolean {
  return typeof document !== "undefined" && document.documentElement.dataset.intro === "play";
}
