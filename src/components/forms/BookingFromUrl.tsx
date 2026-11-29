"use client";

import { useSearchParams } from "next/navigation";
import { interests, type Interest } from "@/lib/booking";
import { BookingForm } from "./BookingForm";

/** Reads ?piece= and ?interest= (from piece pages and service cards) and pre-fills the booking form. Unknown values are ignored. */
export function BookingFromUrl() {
  const params = useSearchParams();
  const piece = params.get("piece") ?? undefined;
  const raw = params.get("interest");
  const interest = (interests as readonly string[]).includes(raw ?? "") ? (raw as Interest) : undefined;
  // key: a new link (e.g. another piece) starts a fresh form with its own pre-fill
  return <BookingForm key={`${piece}|${interest}`} pieceSlug={piece} interest={interest} />;
}
