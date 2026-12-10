import { describe, expect, it } from "vitest";
import { parseDurationInput } from "./parseDuration";

describe("parseDurationInput", () => {
  it("accepts plain digits", () => expect(parseDurationInput(" 60 ")).toBe(60));
  it.each(["1e2", "0x3C", "+60", "60.0", "-5", "abc", ""])("rejects %j", (s) => {
    expect(parseDurationInput(s)).toBeNaN();
  });
});