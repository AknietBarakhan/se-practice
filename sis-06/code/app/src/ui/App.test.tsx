import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App";

async function run(start: string, duration: string, blocked = false) {
  const user = userEvent.setup();
  const startInput = screen.getByLabelText(/start time/i);
  const durInput = screen.getByLabelText(/duration/i);
  await user.clear(startInput);
  await user.type(startInput, start);
  await user.clear(durInput);
  if (duration !== "") await user.type(durInput, duration);
  const box = screen.getByLabelText(/room is blocked/i) as HTMLInputElement;
  if (box.checked !== blocked) await user.click(box);
  await user.click(screen.getByRole("button", { name: /check availability/i }));
  return screen.getByTestId("result");
}

describe("App (presentation)", () => {
  it("shows B1 and B2 and the 09:00 current time", () => {
    render(<App />);
    const list = screen.getByTestId("bookings");
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    expect(list).toHaveTextContent("B1 10:00-11:00");
    expect(list).toHaveTextContent("B2 14:00-15:00");
    expect((screen.getByLabelText(/current time/i) as HTMLInputElement).value).toBe("09:00");
  });

  it("T1 shows Available with the available code", async () => {
    render(<App />);
    const r = await run("11:30", "60");
    expect(r).toHaveTextContent("Available");
    expect(r).toHaveAttribute("data-reason-code", "available");
  });

  it("T2 shows Unavailable with a reason", async () => {
    render(<App />);
    const r = await run("10:30", "60");
    expect(r).toHaveTextContent("Unavailable");
    expect(r).toHaveTextContent("Overlaps the booking 10:00-11:00.");
  });

  it("T4 empty duration gives understandable feedback", async () => {
    render(<App />);
    const r = await run("11:30", "");
    expect(r).toHaveAttribute("data-reason-code", "invalid_time");
    expect(r).toHaveTextContent("Enter a duration from 1 to 120 minutes.");
  });

  it("T8 bookings on the page are unchanged after several checks", async () => {
    render(<App />);
    await run("11:30", "60");
    await run("10:30", "60");
    await run("13:00", "60");
    const list = screen.getByTestId("bookings");
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    expect(list).toHaveTextContent("B1 10:00-11:00");
    expect(list).toHaveTextContent("B2 14:00-15:00");
  });
});
