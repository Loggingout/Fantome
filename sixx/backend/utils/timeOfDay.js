export const DAYPARTS = [
  { key: "night", label: "Night", range: "00:00-06:00", start: 0, end: 6 },
  { key: "morning", label: "Morning", range: "06:00-12:00", start: 6, end: 12 },
  { key: "afternoon", label: "Afternoon", range: "12:00-18:00", start: 12, end: 18 },
  { key: "evening", label: "Evening", range: "18:00-24:00", start: 18, end: 24 },
];

// Hourly rows are indexed by UTC hour (0-23).
export function buildDayparts(hourly, valueKey) {
  const total = hourly.reduce((sum, row) => sum + row[valueKey], 0);
  return DAYPARTS.map(({ key, label, range, start, end }) => {
    const value = hourly.slice(start, end).reduce((sum, row) => sum + row[valueKey], 0);
    return {
      key,
      label,
      range: `${range} UTC`,
      value,
      share: total ? Math.round((value / total) * 1000) / 10 : 0,
    };
  });
}

export function lastUtcDays(count, now = new Date()) {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - (count - 1 - index)));
    return date.toISOString().slice(0, 10);
  });
}
