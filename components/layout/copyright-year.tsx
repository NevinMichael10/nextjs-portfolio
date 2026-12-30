"use client";

import { useClientValue } from "@/hooks/use-client-value";

const getYear = () => new Date().getFullYear();

export function CopyrightYear({ buildYear }: { buildYear: number }) {
  return useClientValue(getYear, buildYear);
}
