// Pure availability rules. No I/O, no mutation, no dependency on Room data.

export type Interval = { start: number; end: number };

const MAX_MINUTES = 120;
const DAY_END = 1440;

// AC1: a well-formed range inside the day.
const hasValidRange = (start: number, end: number): boolean =>
  0 <= start && start < end && end <= DAY_END;

// AC1: requests that start now or earlier are in the past.
const startsInFuture = (start: number, now: number): boolean => start > now;

// AC2
const withinMaxDuration = (start: number, end: number): boolean =>
  end - start <= MAX_MINUTES;

// AC4: touching at an endpoint is NOT an overlap (current behavior).
const overlapsAny = (start: number, end: number, bookings: Interval[]): boolean =>
  bookings.some((b) => start < b.end && end > b.start);

export function canBook({
  start,
  end,
  now,
  blocked,
  bookings,
}: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
}): boolean {
  if (!hasValidRange(start, end)) return false;
  if (!startsInFuture(start, now)) return false;
  if (!withinMaxDuration(start, end)) return false;
  if (blocked) return false; // AC3
  if (overlapsAny(start, end, bookings)) return false;
  return true;
}