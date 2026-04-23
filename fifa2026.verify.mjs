import { getFifa2026TextForDate } from "./fifa2026.mjs";

const cases = [
  ["2026-06-01T12:00:00Z", "10 days till FIFA"],
  ["2026-06-11T00:00:00Z", "Dallas is off limits, abandon all hope ye who enter"],
  ["2026-07-01T10:00:00Z", "Dallas is off limits, abandon all hope ye who enter"],
  ["2026-07-19T23:59:59Z", "Dallas is off limits, abandon all hope ye who enter"],
  ["2026-07-20T00:00:00Z", ""],
];

let failed = false;

for (const [iso, expected] of cases) {
  const actual = getFifa2026TextForDate(new Date(iso));
  const ok = actual === expected;
  if (!ok) failed = true;
  console.log(`${ok ? "PASS" : "FAIL"} ${iso} -> ${JSON.stringify(actual)}`);
}

if (failed) {
  process.exit(1);
}
