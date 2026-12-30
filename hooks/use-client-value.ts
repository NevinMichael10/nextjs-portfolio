"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => { };

export function useClientValue<T extends string | number | boolean>(getValue: () => T, serverValue: T): T {
  return useSyncExternalStore(subscribe, getValue, () => serverValue);
}
