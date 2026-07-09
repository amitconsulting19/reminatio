// Utilities for parsing and validating Monte Carlo input strings.
// MC inputs are display strings like "$42M", "9%", "18 mo".

export function parseMCVal(s: string): number {
  if (!s) return NaN;
  const cleaned = s
    .replace(/[$,\s]/g, "")
    .replace(/%$/, "")
    .replace(/\s*mo$/i, "");
  if (cleaned.toLowerCase().endsWith("m")) {
    const n = parseFloat(cleaned.slice(0, -1));
    return isNaN(n) ? NaN : n;
  }
  return parseFloat(cleaned);
}

export function validateMCRange(min: string, ml: string, max: string): string | null {
  const mn = parseMCVal(min);
  const most = parseMCVal(ml);
  const mx = parseMCVal(max);
  if (isNaN(mn) || isNaN(most) || isNaN(mx)) return "All fields must contain valid numbers.";
  if (mn >= most) return "Min must be less than Most Likely for all variables.";
  if (most >= mx) return "Most Likely must be less than Max for all variables.";
  return null;
}
