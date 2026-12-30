"use client";

import { useNow } from "@/hooks/use-now";
import { introText } from "@/lib/constants";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: introText.timeZone,
  hour: "2-digit",
  minute: "2-digit",
});

export function LocalTime() {
  const now = useNow();

  return (
    <span className="whitespace-nowrap" title={`Local time in ${introText.city}`}>
      <span className="sr-only">Local time in {introText.city}: </span>
      {now === null ? "--:--" : formatter.format(now)}
    </span>
  );
}
