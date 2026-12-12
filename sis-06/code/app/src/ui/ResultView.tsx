import type { AvailabilityResult } from "../domain/availability";

export function ResultView({ result }: { result: AvailabilityResult | null }) {
  if (result === null) {
    return (
      <p className="result result-empty" role="status">
        Enter a start time and duration, then choose Check availability.
      </p>
    );
  }
  const kind = result.isAvailable
    ? "Available"
    : result.reasonCode === "invalid_time" ||
        result.reasonCode === "past_time" ||
        result.reasonCode === "too_long"
      ? "Check your input"
      : "Unavailable";
  return (
    <div
      className={`result ${result.isAvailable ? "result-yes" : "result-no"}`}
      role="status"
      data-testid="result"
      data-reason-code={result.reasonCode}
    >
      <strong className="result-title">{kind}</strong>
      <p className="result-message">{result.message}</p>
      <p className="result-code">
        reasonCode: <code>{result.reasonCode}</code>
      </p>
    </div>
  );
}
