import { useEffect, useState } from "react";
import { checkAvailability, type AvailabilityResult, ROOM_NAME } from "../domain/availability";
import { DEFAULT_NOW, FIXED_BOOKINGS } from "../domain/fixedData";
import { parseDurationInput } from "./parseDuration";
import { ResultView } from "./ResultView";

export function App() {
  const [start, setStart] = useState("11:30");
  const [duration, setDuration] = useState("60");
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [now, setNow] = useState(DEFAULT_NOW);
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  useEffect(() => {
  setResult(null);
  }, [start, duration, now, roomBlocked]);

  function onCheck() {
    // A check only reads FIXED_BOOKINGS; it never writes to it (SC5).
    setResult(
      checkAvailability({
        start: start.trim(),
        durationMinutes: parseDurationInput(duration),
        roomBlocked,
        now: now.trim(),
        bookings: FIXED_BOOKINGS,
      }),
    );
  }

  return (
    <main className="page">
      <h1>{ROOM_NAME} availability</h1>
      <p className="note">Fictional room and bookings. No login, no payment, no saved data.</p>

      <section aria-labelledby="bookings-h">
        <h2 id="bookings-h">Existing bookings (same day)</h2>
        <ul className="bookings" data-testid="bookings">
          {FIXED_BOOKINGS.map((b) => (
            <li key={b.id}>
              <span className="b-id">{b.id}</span> {b.start}-{b.end}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="check-h">
        <h2 id="check-h">Check a time</h2>
        <div className="fields">
          <label>
            Start time (HH:MM)
            <input value={start} onChange={(e) => setStart(e.target.value)} autoComplete="off" />
          </label>
          <label>
            Duration (minutes)
            <input value={duration} onChange={(e) => setDuration(e.target.value)} inputMode="numeric" autoComplete="off" />
          </label>
          <label>
            Current time (HH:MM)
            <input value={now} onChange={(e) => setNow(e.target.value)} autoComplete="off" />
          </label>
          <label className="check">
            <input type="checkbox" checked={roomBlocked} onChange={(e) => setRoomBlocked(e.target.checked)} />
            Room is blocked
          </label>
        </div>
        <button type="button" onClick={onCheck}>
          Check availability
        </button>
        <ResultView result={result} />
      </section>
    </main>
  );
}
