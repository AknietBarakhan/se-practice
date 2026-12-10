import type { Booking } from "./availability";

/** Fictional, fixed data from §3.1. Frozen so a check cannot change it. */
export const FIXED_BOOKINGS: readonly Booking[] = Object.freeze([
  Object.freeze({ id: "B1", start: "10:00", end: "11:00" }),
  Object.freeze({ id: "B2", start: "14:00", end: "15:00" }),
]);

export const DEFAULT_NOW = "09:00";
