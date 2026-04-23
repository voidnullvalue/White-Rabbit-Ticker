// fifa2026.mjs - FIFA World Cup 2026 countdown/status module

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const FIFA_START_UTC = Date.UTC(2026, 5, 11);
const FIFA_END_UTC = Date.UTC(2026, 6, 19);

const ACTIVE_TEXT = "Dallas is off limits, abandon all hope ye who enter";

function toUtcMidnightMs(date) {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

function formatCountdown(daysRemaining) {
  const dayLabel = daysRemaining === 1 ? "day" : "days";
  return `${daysRemaining} ${dayLabel} till FIFA`;
}

export function getFifa2026TextForDate(date) {
  const todayUtc = toUtcMidnightMs(date);

  if (todayUtc < FIFA_START_UTC) {
    const daysRemaining = Math.floor((FIFA_START_UTC - todayUtc) / MS_PER_DAY);
    return formatCountdown(daysRemaining);
  }

  if (todayUtc <= FIFA_END_UTC) {
    return ACTIVE_TEXT;
  }

  return "";
}

export default {
  id: "fifa2026",
  getText: async () => getFifa2026TextForDate(new Date()),
};
