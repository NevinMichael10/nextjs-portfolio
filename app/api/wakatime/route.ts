import { NextResponse } from "next/server";
import { getIp } from "@/utils/get-ip";
import { RateLimiterMemory } from "rate-limiter-flexible";

// Successful responses are cached by the Vercel CDN, so most visitors never reach this function.
// The per-instance rate limiter below is a backstop against cache-busting abuse, not the primary control.
const CACHE_OK = "public, max-age=0, s-maxage=600, stale-while-revalidate=86400";
const NO_STORE = { "Cache-Control": "no-store" };

// Rate limiter (5 requests per minute per IP)
const rateLimiter = new RateLimiterMemory({
  points: 5, // 5 requests
  duration: 60, // per 60 seconds
});

type WakaTimeShareResponse = {
  data?: {
    grand_total?: {
      human_readable_total_including_other_language?: string;
      total_seconds_including_other_language?: number;
    };
    best_day?: {
      date?: string; // yyyy-mm-dd
      text?: string;
      total_seconds?: number;
    };
  };
};

// WakaTime no longer accepts secret API keys for REST calls ("API Keys are only for plugins"),
// so we read the public "All Time" share JSON instead. Create it at
// https://wakatime.com/share/embed (format: JSON, chart: Coding Activity / All Time).
export async function GET(req: Request) {
  const ip = getIp(req.headers) || "global";
  const shareUrl = process.env.WAKATIME_SHARE_URL?.trim();

  if (!shareUrl) {
    return NextResponse.json(
      { WakaTimeResponse: null, errorMsg: "Counting" },
      { status: 200, headers: NO_STORE }
    );
  }

  try {
    await rateLimiter.consume(ip);
  } catch {
    return NextResponse.json(
      { WakaTimeResponse: null, errorMsg: "Maximum Limit Reached" },
      { status: 429, headers: { ...NO_STORE, "Retry-After": "60" } }
    );
  }

  try {
    const res = await fetch(shareUrl, {
      next: { revalidate: 600 }, // Server-side caching (10 mins)
    });

    if (!res.ok) {
      console.error(`WakaTime request failed (${res.status}):`, await res.text());
      return NextResponse.json(
        { WakaTimeResponse: null, errorMsg: "Failed to fetch" },
        { status: 502, headers: NO_STORE }
      );
    }

    const json = (await res.json()) as WakaTimeShareResponse;
    const total = json.data?.grand_total;
    const bestDay = json.data?.best_day;

    if (!total?.human_readable_total_including_other_language) {
      console.error("Unexpected WakaTime share response:", JSON.stringify(json).slice(0, 500));
      return NextResponse.json(
        { WakaTimeResponse: null, errorMsg: "Failed to fetch" },
        { status: 502, headers: NO_STORE }
      );
    }

    return NextResponse.json({
      WakaTimeResponse: {
        data: {
          text: total.human_readable_total_including_other_language,
          total_seconds: total.total_seconds_including_other_language,
          best_day: bestDay && { date: bestDay.date, text: bestDay.text, total_seconds: bestDay.total_seconds },
        },
      },
      errorMsg: null,
    }, { headers: { "Cache-Control": CACHE_OK } });
  } catch {
    return NextResponse.json(
      { WakaTimeResponse: null, errorMsg: "Failed to fetch" },
      { status: 500, headers: NO_STORE }
    );
  }
}
