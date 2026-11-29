import { NextResponse, type NextRequest } from "next/server";
import { site } from "@/content/site.config";

/**
 * Pieces are all known at build time. A made-up piece address gets the styled not-found page
 * with a real 404 status on the very first visit (the page alone would answer 200, then stream the not-found).
 */
const PIECES = new Set(site.products.map((p) => p.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  // slugs are plain a-z0-9 and "-", so the raw path segment is compared as-is (no decoding: a malformed
  // escape like "%E0" would make decodeURIComponent throw and turn a bad link into a 500)
  if (slug && !PIECES.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: "/products/:slug" };
