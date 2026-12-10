import { describe, expect, it } from "vitest";
import {
  checkAvailability,
  formatTime,
  parseTime,
  type AvailabilityRequest,
  type ReasonCode,
} from "./availability";
import { DEFAULT_NOW, FIXED_BOOKINGS } from "./fixedData";

const req = (over: Partial<AvailabilityRequest> = {}): AvailabilityRequest => ({
  start: "11:30",
  durationMinutes: 60,
  roomBlocked: false,
  now: DEFAULT_NOW,
  bookings: FIXED_BOOKINGS,
  ...over,
});

describe("§3.5 the eight cases (now 09:00, B1 + B2)", () => {
  const cases: Array<{
    id: string;
    name: string;
    input: Partial<AvailabilityRequest>;
    isAvailable: boolean;
    code: ReasonCode;
  }> = [
    { id: "T1", name: "valid free interval", input: { start: "11:30", durationMinutes: 60 }, isAvailable: true, code: "available" },
    { id: "T2", name: "overlap with existing booking", input: { start: "10:30", durationMinutes: 60 }, isAvailable: false, code: "overlap" },
    { id: "T3", name: "blocked room", input: { start: "11:30", durationMinutes: 60, roomBlocked: true }, isAvailable: false, code: "room_blocked" },
    { id: "T4", name: "duration = 0", input: { start: "11:30", durationMinutes: 0 }, isAvailable: false, code: "invalid_time" },
    { id: "T5", name: "duration = 121", input: { start: "11:30", durationMinutes: 121 }, isAvailable: false, code: "too_long" },
    { id: "T6", name: "past start time", input: { start: "08:00", durationMinutes: 30 }, isAvailable: false, code: "past_time" },
    { id: "T7", name: "adjacent, non-overlapping", input: { start: "13:00", durationMinutes: 60 }, isAvailable: true, code: "available" },
  ];

  it.each(cases)("$id $name", ({ input, isAvailable, code }) => {
    const r = checkAvailability(req(input));
    expect(r.isAvailable).toBe(isAvailable);
    expect(r.reasonCode).toBe(code);
    expect(r.message.length).toBeGreaterThan(0);
  });

  it("T8 booking data unchanged after checks (T1-T7 run, then bookings compared)", () => {
    const before = JSON.stringify(FIXED_BOOKINGS);
    for (const c of cases) checkAvailability(req(c.input));
    expect(JSON.stringify(FIXED_BOOKINGS)).toBe(before);
    expect(FIXED_BOOKINGS).toEqual([
      { id: "B1", start: "10:00", end: "11:00" },
      { id: "B2", start: "14:00", end: "15:00" },
    ]);
    expect(Object.isFrozen(FIXED_BOOKINGS)).toBe(true);
  });

  it("T8 also holds for a fresh mutable copy (the function itself does not mutate)", () => {
    const copy = FIXED_BOOKINGS.map((b) => ({ ...b }));
    const snapshot = JSON.parse(JSON.stringify(copy));
    for (const c of cases) checkAvailability(req({ ...c.input, bookings: copy }));
    expect(copy).toEqual(snapshot);
  });
});

describe("messages (SC6)", () => {
  it("overlap names the clashing booking", () => {
    expect(checkAvailability(req({ start: "10:30" })).message).toBe("Overlaps the booking 10:00-11:00.");
  });
  it("available states the interval", () => {
    expect(checkAvailability(req()).message).toBe("Room A-101 is available 11:30-12:30.");
  });
});

describe("rule order", () => {
  it("invalid_time beats past_time", () => {
    expect(checkAvailability(req({ start: "08:00", durationMinutes: 0 })).reasonCode).toBe("invalid_time");
  });
  it("past_time beats too_long", () => {
    expect(checkAvailability(req({ start: "08:00", durationMinutes: 121 })).reasonCode).toBe("past_time");
  });
  it("too_long beats room_blocked", () => {
    expect(checkAvailability(req({ durationMinutes: 121, roomBlocked: true })).reasonCode).toBe("too_long");
  });
  it("room_blocked beats overlap", () => {
    expect(checkAvailability(req({ start: "10:30", roomBlocked: true })).reasonCode).toBe("room_blocked");
  });
});

describe("boundaries", () => {
  it("start equal to now is past_time (must be strictly after)", () => {
    expect(checkAvailability(req({ start: "09:00" })).reasonCode).toBe("past_time");
  });
  it("one minute after now is allowed", () => {
    expect(checkAvailability(req({ start: "09:01", durationMinutes: 30 })).reasonCode).toBe("available");
  });
  it("duration 120 is allowed, 121 is too_long", () => {
    expect(checkAvailability(req({ start: "11:00", durationMinutes: 120 })).reasonCode).toBe("available");
    expect(checkAvailability(req({ start: "11:00", durationMinutes: 121 })).reasonCode).toBe("too_long");
  });
  it("duration 1 is allowed", () => {
    expect(checkAvailability(req({ durationMinutes: 1 })).reasonCode).toBe("available");
  });
  it("touching the end of B1 and the start of B1 is not an overlap", () => {
    expect(checkAvailability(req({ start: "11:00", durationMinutes: 30 })).reasonCode).toBe("available");
    expect(checkAvailability(req({ start: "09:30", durationMinutes: 30 })).reasonCode).toBe("available");
  });
  it("one minute into B2 is an overlap", () => {
    expect(checkAvailability(req({ start: "13:00", durationMinutes: 61 })).reasonCode).toBe("overlap");
  });
  it("a request that fully contains a booking overlaps", () => {
    expect(checkAvailability(req({ start: "09:30", durationMinutes: 120 })).reasonCode).toBe("overlap");
  });
  it("ending exactly at 24:00 is allowed; one minute past is invalid_time", () => {
    expect(checkAvailability(req({ start: "23:00", durationMinutes: 60 })).reasonCode).toBe("available");
    expect(checkAvailability(req({ start: "23:00", durationMinutes: 61 })).reasonCode).toBe("invalid_time");
  });
  it("end after 24:00 is invalid_time even if the duration is also > 120 (rule 1 first)", () => {
    expect(checkAvailability(req({ start: "23:00", durationMinutes: 500 })).reasonCode).toBe("invalid_time");
  });
});

describe("invalid input (SC6)", () => {
  it.each([-5, 1.5, Number.NaN, Number.POSITIVE_INFINITY])("duration %s is invalid_time", (d) => {
    const r = checkAvailability(req({ durationMinutes: d }));
    expect(r.reasonCode).toBe("invalid_time");
    expect(r.isAvailable).toBe(false);
  });
  it.each(["", "9:5", "25:00", "11:60", "abc"])("start %j is invalid_time", (s) => {
    expect(checkAvailability(req({ start: s })).reasonCode).toBe("invalid_time");
  });
  it("invalid now is invalid_time", () => {
    expect(checkAvailability(req({ now: "nope" })).reasonCode).toBe("invalid_time");
  });
});

describe("determinism and helpers", () => {
  it("same input gives identical output", () => {
    expect(checkAvailability(req())).toEqual(checkAvailability(req()));
  });
  it("parseTime / formatTime", () => {
    expect(parseTime("00:00")).toBe(0);
    expect(parseTime("23:59")).toBe(1439);
    expect(parseTime("24:00")).toBeNull();
    expect(formatTime(1440)).toBe("24:00");
    expect(formatTime(690)).toBe("11:30");
  });
});
