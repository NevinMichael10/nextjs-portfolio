"use client";

import { useSyncExternalStore } from "react";

function subscribe(onTick: () => void) {
  const timer = setInterval(onTick, 1000);
  return () => clearInterval(timer);
}

const getSecond = () => Math.floor(Date.now() / 1000) * 1000;

/** The current time, ticking once a second. Null in prerendered HTML and during hydration. */
export function useNow(): number | null {
  return useSyncExternalStore<number | null>(subscribe, getSecond, () => null);
}
