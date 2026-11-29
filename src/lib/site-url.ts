/**
 * The live web address, in one place. Used for the sitemap, robots.txt, share links and search data.
 * If Vercel gives the site a different address, change it here (or set NEXT_PUBLIC_SITE_URL in Vercel).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://swarnika-showcase.vercel.app").replace(/\/$/, "");
