/**
 * Presentation helper: turns what the student typed into a number.
 * It does not decide validity. "", "abc" and "1.5" become NaN / 1.5 and the
 * domain returns invalid_time for them.
 */
export function parseDurationInput(text: string): number {
  const trimmed = text.trim();
  if (trimmed === "") return Number.NaN;
  return Number(trimmed);
}
