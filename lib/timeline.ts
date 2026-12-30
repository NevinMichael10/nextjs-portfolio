import { education, experiences } from "@/lib/constants";

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

function toYear(text: string, isEnd: boolean) {
  const year = Number(text.match(/\d{4}/)?.[0]);
  if (!year) return undefined;

  const month = MONTHS.findIndex((name) => text.toLowerCase().includes(name));
  if (month === -1) return year + 0.5;
  return year + (month + (isEnd ? 1 : 0)) / 12;
}

export function parsePeriod(period: string) {
  const [start = "", end = ""] = period.split(" - ");
  return { start: toYear(start, false) ?? 0, end: toYear(end, true) };
}

export const JOURNEY_TRACKS = [
  ...experiences.map((item) => ({ id: `work-${item.id}`, label: item.title, period: item.date, work: true })),
  ...education.map((item) => ({ id: `study-${item.id}`, label: item.course, period: item.period, work: false })),
].map((track) => ({ ...track, ...parsePeriod(track.period) }));

export function journeyYears() {
  const first = Math.floor(Math.min(...JOURNEY_TRACKS.map((track) => track.start)));
  const last = Math.max(new Date().getFullYear() + 1, ...JOURNEY_TRACKS.map((track) => Math.ceil(track.end ?? 0)));
  return { first, last };
}
