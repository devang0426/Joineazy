export const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

// A datetime-local input needs local time as "2026-12-22T22:00", but the API sends UTC.
export function toInputValue(isoDate) {
  const date = new Date(isoDate);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}
