"use client";

import { useEffect, useState } from "react";

type WakaTimeApiResponse = {
  WakaTimeResponse: {
    data?: {
      text?: string;
      best_day?: { date?: string; text?: string; total_seconds?: number };
    };
  } | null;
  errorMsg: string | null;
};

export type CodingHours = {
  total: string;
  bestDay?: { date: string; text: string; seconds: number };
};

let request: Promise<CodingHours> | undefined;

async function fetchCodingHours(): Promise<CodingHours> {
  const res = await fetch("/api/wakatime");
  const json = (await res.json()) as WakaTimeApiResponse;
  if (json.errorMsg) request = undefined;
  const data = json.WakaTimeResponse?.data;
  const best = data?.best_day;
  return {
    total: json.errorMsg ?? data?.text ?? "Unavailable",
    bestDay: best?.date && best.text ? { date: best.date, text: best.text, seconds: best.total_seconds ?? 0 } : undefined,
  };
}

export function useCodingHours(): CodingHours {
  const [hours, setHours] = useState<CodingHours>({ total: "Counting..." });

  useEffect(() => {
    let cancelled = false;

    request ??= fetchCodingHours();
    request
      .then((value) => {
        if (!cancelled) setHours(value);
      })
      .catch(() => {
        request = undefined;
        if (!cancelled) setHours({ total: "Unavailable" });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return hours;
}
