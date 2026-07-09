// Session ID generator — used on wizard launch.
export function generateSessionId(): string {
  return `SES-${Math.floor(Math.random() * 9000) + 1000}`;
}
