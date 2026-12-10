/**
 * Deterministic booking rules for the Smart Campus contract (§3 of the lab).
 *
 * This module has NO React, NO DOM, NO Date/clock, NO randomness and never
 * mutates its input. Same input -> same output, always.
 *
 * Field names and reason codes are spelled exactly as in the contract.
 */

export type ReasonCode =
  | "invalid_time"
  | "past_time"
  | "too_long"
  | "room_blocked"
  | "overlap"
  | "available";

export interface Booking {
  readonly id: string;
  /** "HH:MM", same day as the request */
  readonly start: string;
  /** "HH:MM", same day as the request */
  readonly end: string;
}

export interface AvailabilityRequest {
  /** a time "HH:MM", the same day */
  readonly start: string;
  /** a whole number of minutes */
  readonly durationMinutes: number;
  readonly roomBlocked: boolean;
  /** a time "HH:MM" (09:00 in the tests) */
  readonly now: string;
  /** the fixed list; never changed by a check */
  readonly bookings: readonly Booking[];
}

export interface AvailabilityResult {
  readonly isAvailable: boolean;
  readonly reasonCode: ReasonCode;
  readonly message: string;
}

export const MAX_DURATION_MINUTES = 120;
export const END_OF_DAY_MINUTES = 24 * 60;
export const ROOM_NAME = "Room A-101";

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** "HH:MM" -> minutes after midnight, or null if not a valid time. */
export function parseTime(value: string): number | null {
  const match = TIME_PATTERN.exec(value);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

/** minutes after midnight -> "HH:MM" (1440 renders as "24:00"). */
export function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function result(
  isAvailable: boolean,
  reasonCode: ReasonCode,
  message: string,
): AvailabilityResult {
  return { isAvailable, reasonCode, message };
}

/**
 * Rules are evaluated in the contract's order; the first match wins.
 *  1 invalid_time  2 past_time  3 too_long  4 room_blocked  5 overlap  6 available
 */
export function checkAvailability(req: AvailabilityRequest): AvailabilityResult {
  const startMin = parseTime(req.start);
  const nowMin = parseTime(req.now);
  const duration = req.durationMinutes;

  // Rule 1: invalid_time
  // (Assumption: an unparseable start or now is also "invalid_time"; the contract
  //  lists only duration problems, but there is no other code that fits.)
  if (startMin === null || nowMin === null) {
    return result(false, "invalid_time", "Enter times as HH:MM, for example 11:30.");
  }
  if (!Number.isInteger(duration) || duration <= 0) {
    return result(false, "invalid_time", "Enter a duration from 1 to 120 minutes.");
  }
  const endMin = startMin + duration;
  if (endMin > END_OF_DAY_MINUTES) {
    return result(
      false,
      "invalid_time",
      "The booking must end by 24:00. Choose an earlier start or a shorter duration.",
    );
  }

  // Rule 2: past_time (start must be strictly after now)
  if (startMin <= nowMin) {
    return result(false, "past_time", "Choose a start time later than now.");
  }

  // Rule 3: too_long
  if (duration > MAX_DURATION_MINUTES) {
    return result(false, "too_long", "A booking can last at most 120 minutes.");
  }

  // Rule 4: room_blocked
  if (req.roomBlocked) {
    return result(false, "room_blocked", `${ROOM_NAME} is blocked.`);
  }

  // Rule 5: overlap  (start < booking.end && end > booking.start; touching is fine)
  for (const booking of req.bookings) {
    const bStart = parseTime(booking.start);
    const bEnd = parseTime(booking.end);
    if (bStart === null || bEnd === null) continue; // malformed fixed data is ignored, not mutated
    if (startMin < bEnd && endMin > bStart) {
      return result(
        false,
        "overlap",
        `Overlaps the booking ${booking.start}-${booking.end}.`,
      );
    }
  }

  // Rule 6: available
  return result(
    true,
    "available",
    `${ROOM_NAME} is available ${formatTime(startMin)}-${formatTime(endMin)}.`,
  );
}
