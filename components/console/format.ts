export function formatTime(now: number | null, timeZone: string, hour12: boolean) {
  if (now === null) return "--:--";
  return new Intl.DateTimeFormat(hour12 ? "en-US" : "en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12,
  }).format(now);
}

export function formatDate(now: number | null, timeZone: string) {
  if (now === null) return "";
  return new Intl.DateTimeFormat("en-US", { timeZone, weekday: "short", month: "short", day: "numeric" }).format(now);
}

export function formatDay(day: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${day}T00:00:00Z`));
}
